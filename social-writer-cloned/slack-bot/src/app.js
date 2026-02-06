/**
 * Stitchflow Social Boost Bot
 *
 * Coordinates team engagement on social media posts via personalized DMs.
 * Implements wave-based scheduling and rotation to avoid pod detection.
 */

require('dotenv').config();
const { App } = require('@slack/bolt');

// Validate required environment variables
const requiredEnvVars = ['SLACK_BOT_TOKEN', 'SLACK_SIGNING_SECRET', 'SLACK_APP_TOKEN'];
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.error(`Missing required environment variable: ${envVar}`);
    console.error('Copy .env.example to .env and fill in your values');
    process.exit(1);
  }
}

// Initialize the Slack app with Socket Mode
const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN
});

// Debug logging helper
function debug(...args) {
  if (process.env.DEBUG === 'true') {
    console.log('[DEBUG]', ...args);
  }
}

// Services and data
const store = require('./data/store');
const roster = require('./data/roster');
const notifier = require('./services/notifier');
const assigner = require('./services/assigner');
const scheduler = require('./services/scheduler');
const promptGenerator = require('./services/promptGenerator');

// Wire up listeners
const messagesListener = require('./listeners/messages');
const reactionsListener = require('./listeners/reactions');

messagesListener.register(app, {
  marketingFeedChannel: process.env.MARKETING_FEED_CHANNEL,
  onUrlDetected: async (detected) => {
    const accountName = detected.account?.name || 'unknown';
    const accountType = detected.account?.type || 'unknown';
    console.log(`[Boost] Detected ${detected.platform} post from ${accountName} (${accountType})`);
    console.log(`        URL: ${detected.url}`);
    if (detected.postContent) {
      console.log(`        Content: ${detected.postContent.substring(0, 100)}...`);
    }

    // Create boost job with post content
    const job = store.createBoostJob({
      url: detected.url,
      platform: detected.platform,
      account: detected.account,
      postContent: detected.postContent,
      sourceMessage: detected.sourceMessage
    });
    console.log(`[Boost] Created job: ${job.id}`);

    // Post canonical message to #social-boost
    const boostChannel = process.env.SOCIAL_BOOST_CHANNEL;
    if (!boostChannel) {
      console.error('[Boost] SOCIAL_BOOST_CHANNEL not configured, skipping');
      return;
    }

    try {
      const result = await notifier.postCanonicalMessage(app.client, job, boostChannel);

      // Update job with canonical message info
      store.updateBoostJob(job.id, {
        status: 'active',
        canonicalMessage: {
          channel: result.channel,
          ts: result.ts
        }
      });
      console.log(`[Boost] Posted canonical message for job ${job.id}`);

      // Create team assignment
      const assignment = assigner.createAssignment(job);
      console.log(`[Boost] Assignment created:`);
      console.log(assigner.formatAssignmentSummary(assignment));

      // Pre-generate comments for all commenters in a SINGLE batch call
      const postContent = detected.postContent || '';
      let generatedComments;
      try {
        generatedComments = await promptGenerator.generateBatchPrompts({
          postContent,
          platform: detected.platform,
          authorName: accountName,
          commenters: assignment.commenters
        });
        console.log(`[Boost] Generated unique comments for ${assignment.commenters.length} commenters`);
      } catch (error) {
        console.error(`[Boost] Failed to generate batch comments:`, error.message);
        generatedComments = new Map();
        for (const commenter of assignment.commenters) {
          generatedComments.set(commenter.slack_id, promptGenerator.getFallbackPrompt(commenter.role, detected.platform));
        }
      }

      // Store assignment and pre-generated comments in job
      store.updateBoostJob(job.id, {
        assignment,
        generatedComments: Object.fromEntries(generatedComments)
      });

      // Update canonical message with assignment and comments
      const updatedJob = store.getBoostJob(job.id);
      await notifier.updateCanonicalMessage(app.client, updatedJob);
      console.log(`[Boost] Updated canonical message with assignment details`);

      // Schedule waves
      scheduler.scheduleWaves({
        job: store.getBoostJob(job.id), // Get updated job
        assignment,
        onWave1: (data) => handleWave1(data),
        onWave2: (data) => handleWave2(data),
        onSummary: (data) => handleSummary(data)
      });

    } catch (error) {
      console.error(`[Boost] Failed:`, error.message);
      debug(error.stack);
    }
  }
});

// Wire up reactions listener
reactionsListener.register(app, {
  boostChannel: process.env.SOCIAL_BOOST_CHANNEL
});

/**
 * Handle Wave 1 - Send DMs to commenters and first wave reactors
 */
async function handleWave1({ job, commenters, reactors }) {
  console.log(`[Wave1] Sending DMs for job ${job.id}`);

  // Get the latest job data (may have pre-generated comments)
  const updatedJob = store.getBoostJob(job.id) || job;
  const storedComments = updatedJob.generatedComments || {};

  // Send commenter DMs with pre-generated or fallback prompts
  for (const commenter of commenters) {
    try {
      // Use pre-generated comments if available, otherwise generate now
      let suggestedPrompt = storedComments[commenter.slack_id];

      if (!suggestedPrompt) {
        // Fallback: generate now if not pre-generated
        const postContent = job.postContent || job.sourceMessage?.text || '';
        const authorName = job.account?.name || 'Unknown';
        suggestedPrompt = await promptGenerator.generateCommentPrompt({
          postContent,
          platform: job.platform,
          authorName,
          commenterRole: commenter.role,
          commenterName: commenter.name
        });
      }

      await notifier.sendCommentDutyDM(app.client, commenter.slack_id, job, suggestedPrompt);
      console.log(`[Wave1] Sent comment duty DM to ${commenter.name}`);
    } catch (error) {
      console.error(`[Wave1] Failed to DM ${commenter.name}:`, error.message);
    }
  }

  // Send reactor DMs
  for (const reactor of reactors) {
    try {
      await notifier.sendReactorDM(app.client, reactor.slack_id, job);
      console.log(`[Wave1] Sent reactor DM to ${reactor.name}`);
    } catch (error) {
      console.error(`[Wave1] Failed to DM ${reactor.name}:`, error.message);
    }
  }

  console.log(`[Wave1] Complete: ${commenters.length} commenters, ${reactors.length} reactors`);
}

/**
 * Handle Wave 2 - Send DMs to second wave reactors
 */
async function handleWave2({ job, reactors }) {
  console.log(`[Wave2] Sending DMs for job ${job.id}`);

  for (const reactor of reactors) {
    try {
      await notifier.sendReactorDM(app.client, reactor.slack_id, job);
      console.log(`[Wave2] Sent reactor DM to ${reactor.name}`);
    } catch (error) {
      console.error(`[Wave2] Failed to DM ${reactor.name}:`, error.message);
    }
  }

  console.log(`[Wave2] Complete: ${reactors.length} reactors`);
}

/**
 * Handle Summary - Post summary in thread
 */
async function handleSummary({ job, assignment }) {
  console.log(`[Summary] Posting summary for job ${job.id}`);

  try {
    const updatedJob = store.getBoostJob(job.id);
    const totalAssigned = assignment.summary.totalAssigned;

    await notifier.postSummary(app.client, updatedJob, totalAssigned);
    console.log(`[Summary] Posted for job ${job.id}`);

    // Mark job complete
    store.updateBoostJob(job.id, { status: 'complete' });
  } catch (error) {
    console.error(`[Summary] Failed:`, error.message);
  }
}

// Wire up button actions
app.action('boost_done', async ({ body, ack, client }) => {
  await ack();

  try {
    const { jobId, action } = JSON.parse(body.actions[0].value);
    const userId = body.user.id;
    const member = roster.getMember(userId);

    console.log(`[Action] ${member?.name || userId} marked ${action} as done for ${jobId}`);

    // Update job reactions
    const job = store.getBoostJob(jobId);
    if (job) {
      if (action === 'comment') {
        job.reactions.commented = (job.reactions.commented || 0) + 1;
      } else {
        job.reactions.liked = (job.reactions.liked || 0) + 1;
      }
      store.updateBoostJob(jobId, { reactions: job.reactions });
    }

    // Update the DM
    await client.chat.update({
      channel: body.channel.id,
      ts: body.message.ts,
      text: 'Thanks for boosting!',
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: '*Thanks for boosting!* Your engagement helps extend the post\'s reach.'
          }
        }
      ]
    });
  } catch (error) {
    console.error('[Action] boost_done error:', error.message);
  }
});

app.action('boost_skip', async ({ body, ack, client }) => {
  await ack();

  try {
    const { jobId } = JSON.parse(body.actions[0].value);
    const userId = body.user.id;
    const member = roster.getMember(userId);

    console.log(`[Action] ${member?.name || userId} skipped ${jobId}`);

    // Update the DM
    await client.chat.update({
      channel: body.channel.id,
      ts: body.message.ts,
      text: 'Skipped this one.',
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: 'No problem - skipped this one. You\'ll be included in the next rotation.'
          }
        }
      ]
    });
  } catch (error) {
    console.error('[Action] boost_skip error:', error.message);
  }
});

// Wire up commands
const boostCommand = require('./commands/boost');
const snoozeCommand = require('./commands/snooze');
const rosterCommand = require('./commands/roster');

boostCommand.register(app, {
  boostChannel: process.env.SOCIAL_BOOST_CHANNEL,
  onWave1: (data) => handleWave1(data),
  onWave2: (data) => handleWave2(data),
  onSummary: (data) => handleSummary(data)
});
snoozeCommand.register(app);
rosterCommand.register(app);

// Start the app
(async () => {
  await app.start();
  console.log('Social Boost Bot is running!');
  console.log(`Listening for URLs in channel: ${process.env.MARKETING_FEED_CHANNEL || '(all channels)'}`);

  // Log roster summary
  const summary = roster.getSummary();
  console.log(`[Roster] ${summary.total} members (${summary.can_comment} commenters, ${summary.react_only} react-only)`);

  // Check for API key
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn('[Warning] ANTHROPIC_API_KEY not set - using fallback comment prompts');
  }

  // Check for dry run mode
  if (process.env.DRY_RUN === 'true') {
    console.log('[DRY RUN MODE] DMs will be logged, not sent');
  }

  // Check for test user mode
  if (process.env.TEST_USER_ONLY) {
    console.log(`[TEST MODE] DMs will only be sent to user: ${process.env.TEST_USER_ONLY}`);
  }

  // Reschedule pending jobs from disk
  const pendingJobs = store.getJobsNeedingReschedule();
  if (pendingJobs.length > 0) {
    console.log(`[Startup] Found ${pendingJobs.length} pending jobs to reschedule`);
    for (const job of pendingJobs) {
      rescheduleJob(job);
    }
  }

  // Cleanup old completed jobs
  store.cleanupOldJobs();

  debug('Socket Mode connection established');
})();

/**
 * Reschedule a job after restart
 * Calculates remaining time based on when job was detected
 */
function rescheduleJob(job) {
  if (!job.assignment) {
    console.log(`[Reschedule] Job ${job.id} has no assignment, marking complete`);
    store.updateBoostJob(job.id, { status: 'complete' });
    return;
  }

  const timing = scheduler.getTimingForPlatform(job.platform);
  const detectedAt = new Date(job.detectedAt).getTime();
  const now = Date.now();
  const elapsed = now - detectedAt;

  // Calculate what's still pending
  const wave1Due = detectedAt + timing.wave1;
  const wave2Due = detectedAt + timing.wave2;
  const summaryDue = detectedAt + timing.summary;

  // If summary is overdue, just post it now
  if (now > summaryDue) {
    console.log(`[Reschedule] Job ${job.id} summary overdue, posting now`);
    handleSummary({ job, assignment: job.assignment });
    return;
  }

  console.log(`[Reschedule] Rescheduling job ${job.id}:`);

  // Reschedule remaining waves
  const callbacks = {
    onWave1: (data) => handleWave1(data),
    onWave2: (data) => handleWave2(data),
    onSummary: (data) => handleSummary(data)
  };

  // Calculate remaining delays
  const wave1Remaining = Math.max(0, wave1Due - now);
  const wave2Remaining = Math.max(0, wave2Due - now);
  const summaryRemaining = Math.max(0, summaryDue - now);

  // Only schedule waves that haven't fired yet
  if (!job.waves?.wave1SentAt && wave1Remaining > 0) {
    console.log(`  Wave 1: ${scheduler.formatDelay(wave1Remaining)} remaining`);
    setTimeout(() => {
      callbacks.onWave1({
        job,
        commenters: job.assignment.commenters,
        reactors: job.assignment.wave1Reactors
      });
      store.updateBoostJob(job.id, { waves: { ...job.waves, wave1SentAt: new Date().toISOString() } });
    }, wave1Remaining);
  }

  if (!job.waves?.wave2SentAt && wave2Remaining > 0) {
    console.log(`  Wave 2: ${scheduler.formatDelay(wave2Remaining)} remaining`);
    setTimeout(() => {
      callbacks.onWave2({
        job,
        reactors: job.assignment.wave2Reactors
      });
      store.updateBoostJob(job.id, { waves: { ...job.waves, wave2SentAt: new Date().toISOString() } });
    }, wave2Remaining);
  }

  console.log(`  Summary: ${scheduler.formatDelay(summaryRemaining)} remaining`);
  setTimeout(() => {
    callbacks.onSummary({ job, assignment: job.assignment });
    store.updateBoostJob(job.id, { waves: { ...job.waves, summarySentAt: new Date().toISOString() } });
  }, summaryRemaining);
}

module.exports = { app, debug };
