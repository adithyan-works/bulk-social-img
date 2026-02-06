/**
 * Notifier Service
 *
 * Handles posting messages to channels and DMs.
 * Supports DRY_RUN mode for testing without sending real DMs.
 */

const templates = require('../templates/messages');

/**
 * Check if dry run mode is enabled
 */
function isDryRun() {
  return process.env.DRY_RUN === 'true';
}

/**
 * Check if we should skip this user due to TEST_USER_ONLY restriction
 * @param {string} userId - Slack user ID
 * @returns {boolean} True if should skip (not the test user)
 */
function shouldSkipUser(userId) {
  const testUserOnly = process.env.TEST_USER_ONLY;
  if (!testUserOnly) return false; // No restriction
  return userId !== testUserOnly;
}

/**
 * Post canonical boost message to #social-boost
 * @param {object} client - Slack WebClient
 * @param {object} job - Boost job
 * @param {string} channel - Channel ID to post to
 * @returns {object} { ok, ts, channel } - Slack response
 */
async function postCanonicalMessage(client, job, channel) {
  const message = templates.canonicalBoostMessage({
    url: job.url,
    platform: job.platform,
    account: job.account?.name || 'Unknown',
    jobId: job.id
  });

  const result = await client.chat.postMessage({
    channel,
    text: message.text,
    blocks: message.blocks
  });

  return {
    ok: result.ok,
    ts: result.ts,
    channel: result.channel
  };
}

/**
 * Update canonical message with assignment and comments
 * @param {object} client - Slack WebClient
 * @param {object} job - Boost job (with assignment and generatedComments)
 * @returns {object} Slack response
 */
async function updateCanonicalMessage(client, job) {
  if (!job.canonicalMessage) {
    throw new Error('Cannot update: no canonical message');
  }

  const message = templates.canonicalBoostMessage({
    url: job.url,
    platform: job.platform,
    account: job.account?.name || 'Unknown',
    jobId: job.id,
    assignment: job.assignment,
    generatedComments: job.generatedComments
  });

  return client.chat.update({
    channel: job.canonicalMessage.channel,
    ts: job.canonicalMessage.ts,
    text: message.text,
    blocks: message.blocks
  });
}

/**
 * Post summary as thread reply to canonical message
 * @param {object} client - Slack WebClient
 * @param {object} job - Boost job
 * @param {number} assigned - Total assigned count
 * @returns {object} Slack response
 */
async function postSummary(client, job, assigned) {
  if (!job.canonicalMessage) {
    throw new Error('Cannot post summary: no canonical message');
  }

  const message = templates.summaryMessage({
    url: job.url,
    platform: job.platform,
    liked: job.reactions.liked,
    commented: job.reactions.commented,
    reshared: job.reactions.reshared,
    assigned
  });

  return client.chat.postMessage({
    channel: job.canonicalMessage.channel,
    thread_ts: job.canonicalMessage.ts,
    text: message.text,
    blocks: message.blocks
  });
}

/**
 * Send comment duty DM to a team member
 * @param {object} client - Slack WebClient
 * @param {string} userId - Slack user ID
 * @param {object} job - Boost job
 * @param {string} suggestedPrompt - Role-based suggestion
 * @returns {object} Slack response or dry run mock
 */
async function sendCommentDutyDM(client, userId, job, suggestedPrompt) {
  const message = templates.commentDutyDM({
    url: job.url,
    platform: job.platform,
    account: job.account?.name || 'Unknown',
    suggestedPrompt,
    jobId: job.id
  });

  if (isDryRun()) {
    console.log(`[DRY RUN] Would send comment duty DM to ${userId}:`);
    console.log(`  URL: ${job.url}`);
    console.log(`  Prompt: ${suggestedPrompt}`);
    return { ok: true, ts: 'dry-run', channel: userId };
  }

  if (shouldSkipUser(userId)) {
    console.log(`[TEST MODE] Skipping DM to ${userId} (not test user)`);
    return { ok: true, ts: 'test-skip', channel: userId };
  }

  return client.chat.postMessage({
    channel: userId, // DM by user ID
    text: message.text,
    blocks: message.blocks
  });
}

/**
 * Send reactor DM to a team member
 * @param {object} client - Slack WebClient
 * @param {string} userId - Slack user ID
 * @param {object} job - Boost job
 * @returns {object} Slack response or dry run mock
 */
async function sendReactorDM(client, userId, job) {
  const message = templates.reactorDM({
    url: job.url,
    platform: job.platform,
    account: job.account?.name || 'Unknown',
    jobId: job.id
  });

  if (isDryRun()) {
    console.log(`[DRY RUN] Would send reactor DM to ${userId}:`);
    console.log(`  URL: ${job.url}`);
    return { ok: true, ts: 'dry-run', channel: userId };
  }

  if (shouldSkipUser(userId)) {
    console.log(`[TEST MODE] Skipping DM to ${userId} (not test user)`);
    return { ok: true, ts: 'test-skip', channel: userId };
  }

  return client.chat.postMessage({
    channel: userId,
    text: message.text,
    blocks: message.blocks
  });
}

/**
 * Send poster nudge DM to the post author
 * @param {object} client - Slack WebClient
 * @param {string} userId - Slack user ID of poster
 * @param {string} platform - 'linkedin' or 'x'
 * @returns {object} Slack response or dry run mock
 */
async function sendPosterNudge(client, userId, platform) {
  const stayActiveMinutes = platform === 'linkedin' ? 60 : 30;

  const message = templates.posterNudgeDM({
    platform,
    stayActiveMinutes
  });

  if (isDryRun()) {
    console.log(`[DRY RUN] Would send poster nudge DM to ${userId}:`);
    console.log(`  Platform: ${platform}, Stay active: ${stayActiveMinutes}min`);
    return { ok: true, ts: 'dry-run', channel: userId };
  }

  return client.chat.postMessage({
    channel: userId,
    text: message.text,
    blocks: message.blocks
  });
}

module.exports = {
  postCanonicalMessage,
  updateCanonicalMessage,
  postSummary,
  sendCommentDutyDM,
  sendReactorDM,
  sendPosterNudge
};
