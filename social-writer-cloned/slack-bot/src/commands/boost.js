/**
 * /boost Command
 *
 * Manual trigger for boosting a social media post.
 * Usage: /boost <url>
 */

const https = require('https');
const store = require('../data/store');
const roster = require('../data/roster');
const notifier = require('../services/notifier');
const assigner = require('../services/assigner');
const scheduler = require('../services/scheduler');
const promptGenerator = require('../services/promptGenerator');

/**
 * Fetch post content from URL by extracting og:description meta tag
 * @param {string} url
 * @returns {Promise<string>} Post content or empty string
 */
async function fetchPostContent(url) {
  return new Promise((resolve) => {
    const timeout = setTimeout(() => resolve(''), 5000); // 5s timeout

    try {
      https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
        // Handle redirects
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          clearTimeout(timeout);
          fetchPostContent(res.headers.location).then(resolve);
          return;
        }

        let body = '';
        res.on('data', chunk => {
          body += chunk;
          // Stop early if we have enough to find meta tags
          if (body.length > 50000) res.destroy();
        });
        res.on('end', () => {
          clearTimeout(timeout);
          // Extract og:description
          const ogMatch = body.match(/<meta[^>]*property="og:description"[^>]*content="([^"]+)"/i) ||
                          body.match(/<meta[^>]*content="([^"]+)"[^>]*property="og:description"/i);
          if (ogMatch) {
            // Decode HTML entities
            const content = ogMatch[1]
              .replace(/&amp;/g, '&')
              .replace(/&lt;/g, '<')
              .replace(/&gt;/g, '>')
              .replace(/&quot;/g, '"')
              .replace(/&#39;/g, "'")
              .replace(/&#x27;/g, "'");
            console.log(`[/boost] Extracted post content: ${content.substring(0, 100)}...`);
            resolve(content);
          } else {
            console.log('[/boost] Could not extract og:description from URL');
            resolve('');
          }
        });
        res.on('error', () => {
          clearTimeout(timeout);
          resolve('');
        });
      }).on('error', () => {
        clearTimeout(timeout);
        resolve('');
      });
    } catch (e) {
      clearTimeout(timeout);
      resolve('');
    }
  });
}

/**
 * Detect platform from URL
 * @param {string} url
 * @returns {'linkedin'|'x'|null}
 */
function detectPlatform(url) {
  if (url.includes('linkedin.com')) return 'linkedin';
  if (url.includes('twitter.com') || url.includes('x.com')) return 'x';
  return null;
}

/**
 * Register /boost command
 * @param {object} app - Slack Bolt app
 * @param {object} options
 * @param {string} options.boostChannel - Channel ID for #social-boost
 * @param {function} options.onWave1 - Wave 1 callback
 * @param {function} options.onWave2 - Wave 2 callback
 * @param {function} options.onSummary - Summary callback
 */
function register(app, { boostChannel, onWave1, onWave2, onSummary }) {
  app.command('/boost', async ({ command, ack, respond, client }) => {
    await ack();

    const userId = command.user_id;
    const text = command.text.trim();

    // Validate input
    if (!text) {
      await respond({
        response_type: 'ephemeral',
        text: '*Usage:* `/boost <url>`\n\nExample: `/boost https://linkedin.com/posts/...`'
      });
      return;
    }

    // Check for post content provided after | separator
    let providedContent = '';
    let urlText = text;
    if (text.includes('|')) {
      const parts = text.split('|');
      urlText = parts[0].trim();
      providedContent = parts.slice(1).join('|').trim();
    }

    // Extract URL
    const urlMatch = urlText.match(/(https?:\/\/[^\s]+)/);
    if (!urlMatch) {
      await respond({
        response_type: 'ephemeral',
        text: '❌ No valid URL found.\n\n*Usage:* `/boost <url>` or `/boost <url> | <post content>`'
      });
      return;
    }

    const url = urlMatch[1];
    const platform = detectPlatform(url);

    if (!platform) {
      await respond({
        response_type: 'ephemeral',
        text: '❌ URL must be from LinkedIn or X/Twitter.'
      });
      return;
    }

    // Get user info for account attribution
    const member = roster.getMember(userId);
    const accountName = member?.name || 'Manual Boost';

    try {
      // Acknowledge the trigger
      await respond({
        response_type: 'ephemeral',
        text: `Starting boost for ${platform === 'linkedin' ? 'LinkedIn' : 'X'} post... (fetching content)`
      });

      // Use provided content if available, otherwise try to fetch from URL
      let postContent = providedContent;
      if (postContent) {
        console.log(`[/boost] Using provided post content (${postContent.length} chars)`);
      } else {
        postContent = await fetchPostContent(url);
        if (postContent) {
          console.log(`[/boost] Got post content from URL (${postContent.length} chars)`);
        } else {
          console.log('[/boost] No post content available, comments will be generic');
        }
      }

      // Create boost job
      const job = store.createBoostJob({
        url,
        platform,
        account: { name: accountName, type: 'manual' },
        sourceMessage: {
          channel: command.channel_id,
          user: userId,
          text: `Manual boost via /boost command`
        }
      });

      console.log(`[/boost] ${member?.name || userId} triggered boost: ${job.id}`);

      // Post canonical message to #social-boost
      if (!boostChannel) {
        console.error('[/boost] SOCIAL_BOOST_CHANNEL not configured');
        await respond({
          response_type: 'ephemeral',
          text: '❌ Bot not configured: SOCIAL_BOOST_CHANNEL missing.'
        });
        return;
      }

      const result = await notifier.postCanonicalMessage(client, job, boostChannel);

      // Update job with canonical message info
      store.updateBoostJob(job.id, {
        status: 'active',
        canonicalMessage: {
          channel: result.channel,
          ts: result.ts
        }
      });

      // Create team assignment
      const assignment = assigner.createAssignment(job);
      console.log(`[/boost] Assignment created:`);
      console.log(assigner.formatAssignmentSummary(assignment));

      // Pre-generate comments for all commenters in a SINGLE batch call
      // This ensures comments are unique across all commenters
      let generatedComments;
      try {
        generatedComments = await promptGenerator.generateBatchPrompts({
          postContent, // Now includes actual post content from URL
          platform,
          authorName: accountName,
          commenters: assignment.commenters
        });
        console.log(`[/boost] Generated unique comments for ${assignment.commenters.length} commenters`);
      } catch (error) {
        console.error(`[/boost] Failed to generate batch comments:`, error.message);
        generatedComments = new Map();
        for (const commenter of assignment.commenters) {
          generatedComments.set(commenter.slack_id, promptGenerator.getFallbackPrompt(commenter.role, platform));
        }
      }

      // Store assignment and pre-generated comments in job
      store.updateBoostJob(job.id, {
        assignment,
        generatedComments: Object.fromEntries(generatedComments)
      });

      // Schedule waves
      scheduler.scheduleWaves({
        job: store.getBoostJob(job.id),
        assignment,
        onWave1,
        onWave2,
        onSummary
      });

      // Format participant lists
      const wave1Names = assignment.wave1Reactors.map(r => r.name).join(', ');
      const wave2Names = assignment.wave2Reactors.map(r => r.name).join(', ');

      // Build blocks for confirmation
      const blocks = [
        {
          type: 'header',
          text: { type: 'plain_text', text: '✅ Boost Started', emoji: true }
        },
        {
          type: 'section',
          fields: [
            { type: 'mrkdwn', text: `*Job:* \`${job.id}\`` },
            { type: 'mrkdwn', text: `*Platform:* ${platform === 'linkedin' ? 'LinkedIn' : 'X'}` }
          ]
        },
        { type: 'divider' }
      ];

      // Add each commenter with their generated comments
      for (const commenter of assignment.commenters) {
        const comments = generatedComments.get(commenter.slack_id) || 'No comments generated';
        blocks.push({
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `*💬 ${commenter.name}* (${commenter.role}):\n${comments.substring(0, 2900)}`
          }
        });
      }

      blocks.push({ type: 'divider' });

      blocks.push({
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*⚡ Wave 1 - T+2min (${assignment.wave1Reactors.length}):*\n${wave1Names || 'None'}`
        }
      });

      blocks.push({
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*🕐 Wave 2 - T+15min (${assignment.wave2Reactors.length}):*\n${wave2Names || 'None'}`
        }
      });

      blocks.push({
        type: 'context',
        elements: [
          { type: 'mrkdwn', text: `Canonical message posted to <#${boostChannel}>` }
        ]
      });

      // Confirm to user with full details including comments
      await respond({
        response_type: 'ephemeral',
        blocks
      });

    } catch (error) {
      console.error('[/boost] Error:', error.message);
      await respond({
        response_type: 'ephemeral',
        text: `❌ Error starting boost: ${error.message}`
      });
    }
  });
}

module.exports = { register };
