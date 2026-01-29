/**
 * Stitchflow Social Amplification Bot
 *
 * Coordinates team engagement on social media posts via personalized DMs.
 * Implements rotation logic to avoid pod detection patterns.
 */

require('dotenv').config();
const { App } = require('@slack/bolt');
const cron = require('node-cron');
const { loadTeamConfig, selectEngagers, generateSuggestedComment } = require('./rotation');
const { trackEngagement, getEngagementHistory } = require('./tracking');

// Initialize the Slack app
const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN
});

// Load team configuration
const teamConfig = loadTeamConfig();

/**
 * Command: /amplify <linkedin_url> <pillar>
 * Triggers amplification workflow for a new post
 */
app.command('/amplify', async ({ command, ack, client, logger }) => {
  await ack();

  const [postUrl, ...pillarParts] = command.text.split(' ');
  const pillar = pillarParts.join(' ') || 'General';

  if (!postUrl || !postUrl.includes('linkedin.com')) {
    await client.chat.postEphemeral({
      channel: command.channel_id,
      user: command.user_id,
      text: 'Usage: /amplify <linkedin_url> <pillar>\nExample: /amplify https://linkedin.com/posts/... SCIM Tax'
    });
    return;
  }

  try {
    // Select team members for engagement
    const engagers = selectEngagers(teamConfig, pillar);

    // Send personalized DMs to selected engagers
    for (const engager of engagers) {
      const suggestedComment = generateSuggestedComment(engager, pillar);
      const staggerMinutes = Math.floor(
        Math.random() * (teamConfig.rotation_rules.stagger_minutes_max - teamConfig.rotation_rules.stagger_minutes_min)
        + teamConfig.rotation_rules.stagger_minutes_min
      );

      await client.chat.postMessage({
        channel: engager.slack_id,
        blocks: buildEngagementDMBlocks(postUrl, pillar, suggestedComment, staggerMinutes, engager)
      });

      logger.info(`Sent amplification request to ${engager.name}`);
    }

    // Confirm to requester
    await client.chat.postEphemeral({
      channel: command.channel_id,
      user: command.user_id,
      text: `Amplification requests sent to ${engagers.length} team members for post about "${pillar}".`
    });

    // Track the post
    trackEngagement({
      postUrl,
      pillar,
      requestedBy: command.user_id,
      engagers: engagers.map(e => e.id),
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    logger.error('Error in /amplify command:', error);
    await client.chat.postEphemeral({
      channel: command.channel_id,
      user: command.user_id,
      text: 'Something went wrong. Please try again.'
    });
  }
});

/**
 * Build the DM blocks for engagement request
 */
function buildEngagementDMBlocks(postUrl, pillar, suggestedComment, staggerMinutes, engager) {
  return [
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: `*New post needs engagement* (${pillar})`
      }
    },
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: `<${postUrl}|View Post on LinkedIn>`
      }
    },
    {
      type: 'divider'
    },
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: `*Suggested comment for you (${engager.role}):*\n>${suggestedComment}`
      }
    },
    {
      type: 'context',
      elements: [
        {
          type: 'mrkdwn',
          text: `Suggested engagement time: *${staggerMinutes} minutes from now*\nFeel free to personalize the comment or engage in your own way.`
        }
      ]
    },
    {
      type: 'divider'
    },
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: '*Reminders:*\n- Add your genuine perspective\n- Reference personal experience if possible\n- Avoid generic comments like "Great post!"\n- Mix up engagement types (like, comment, share)'
      }
    },
    {
      type: 'actions',
      elements: [
        {
          type: 'button',
          text: {
            type: 'plain_text',
            text: 'Mark as Done'
          },
          action_id: 'engagement_done',
          value: JSON.stringify({ postUrl, engagerId: engager.id })
        },
        {
          type: 'button',
          text: {
            type: 'plain_text',
            text: 'Skip This One'
          },
          action_id: 'engagement_skip',
          value: JSON.stringify({ postUrl, engagerId: engager.id })
        }
      ]
    }
  ];
}

/**
 * Handle "Mark as Done" button click
 */
app.action('engagement_done', async ({ body, ack, client, logger }) => {
  await ack();

  const { postUrl, engagerId } = JSON.parse(body.actions[0].value);

  trackEngagement({
    postUrl,
    engagerId,
    action: 'completed',
    timestamp: new Date().toISOString()
  });

  await client.chat.update({
    channel: body.channel.id,
    ts: body.message.ts,
    text: 'Thanks for engaging! Your participation helps extend the post\'s reach.',
    blocks: [
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: 'Thanks for engaging! Your participation helps extend the post\'s reach.'
        }
      }
    ]
  });
});

/**
 * Handle "Skip This One" button click
 */
app.action('engagement_skip', async ({ body, ack, client, logger }) => {
  await ack();

  const { postUrl, engagerId } = JSON.parse(body.actions[0].value);

  trackEngagement({
    postUrl,
    engagerId,
    action: 'skipped',
    timestamp: new Date().toISOString()
  });

  await client.chat.update({
    channel: body.channel.id,
    ts: body.message.ts,
    text: 'No problem - skipped this one.',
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
});

/**
 * Command: /engagement-stats
 * Shows engagement statistics
 */
app.command('/engagement-stats', async ({ command, ack, client }) => {
  await ack();

  const history = getEngagementHistory();

  await client.chat.postEphemeral({
    channel: command.channel_id,
    user: command.user_id,
    blocks: [
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: '*Engagement Statistics (Last 30 Days)*'
        }
      },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `Posts amplified: ${history.totalPosts}\nTotal engagements: ${history.totalEngagements}\nCompletion rate: ${history.completionRate}%`
        }
      }
    ]
  });
});

// Start the app
(async () => {
  const port = process.env.PORT || 3000;
  await app.start(port);
  console.log(`Stitchflow Social Amplification Bot is running on port ${port}`);
})();
