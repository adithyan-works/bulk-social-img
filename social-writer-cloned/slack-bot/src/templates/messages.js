/**
 * Slack Message Templates
 *
 * All message blocks for the bot in one place.
 */

/**
 * Build the canonical boost message for #social-boost
 * @param {object} params
 * @param {string} params.url - Social media URL
 * @param {string} params.platform - 'linkedin' or 'x'
 * @param {string} params.account - Account/username
 * @param {string} params.jobId - Boost job ID
 * @returns {object} Slack blocks
 */
function canonicalBoostMessage({ url, platform, account, jobId, assignment, generatedComments }) {
  const platformEmoji = platform === 'linkedin' ? ':linkedin:' : ':x-twitter:';
  const platformName = platform === 'linkedin' ? 'LinkedIn' : 'X';

  // Wave timing differs by platform
  const waves = platform === 'linkedin'
    ? { wave1: '~2 min', wave2: '~15 min', summary: '2 hours' }
    : { wave1: 'now', wave2: '~5 min', summary: '30 min' };

  const blocks = [
    {
      type: 'header',
      text: {
        type: 'plain_text',
        text: `${platform === 'linkedin' ? '🔗' : '𝕏'} New ${platformName} Post`,
        emoji: true
      }
    },
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: `*Author:* ${account || 'Unknown'}\n*Link:* <${url}|View Post>`
      }
    },
    {
      type: 'divider'
    }
  ];

  // Add assignment details if available
  if (assignment) {
    const commenterNames = assignment.commenters?.map(c => c.name).join(', ') || 'None';
    const wave1Names = assignment.wave1Reactors?.map(r => r.name).join(', ') || 'None';
    const wave2Names = assignment.wave2Reactors?.map(r => r.name).join(', ') || 'None';

    blocks.push({
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: `*📋 Assignment*\n• *Commenters:* ${commenterNames}\n• *Wave 1 Reactors:* ${wave1Names}\n• *Wave 2 Reactors:* ${wave2Names}`
      }
    });
    blocks.push({ type: 'divider' });
  }

  // Add generated comments if available
  if (generatedComments && assignment?.commenters) {
    let commentText = '*💬 Generated Comments*\n';
    for (const commenter of assignment.commenters) {
      const comments = generatedComments[commenter.slack_id];
      if (comments) {
        commentText += `\n*${commenter.name}:*\n${comments}\n`;
      }
    }
    blocks.push({
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: commentText
      }
    });
    blocks.push({ type: 'divider' });
  }

  // Add wave schedule
  blocks.push({
    type: 'section',
    text: {
      type: 'mrkdwn',
      text: `*⏱️ Wave Schedule*\n• Wave 1: ${waves.wave1}\n• Wave 2: ${waves.wave2}\n• Summary: ${waves.summary}`
    }
  });
  blocks.push({ type: 'divider' });

  // Add reaction tracking
  blocks.push({
    type: 'section',
    text: {
      type: 'mrkdwn',
      text: '*React here to confirm your engagement:*'
    }
  });
  blocks.push({
    type: 'context',
    elements: [
      {
        type: 'mrkdwn',
        text: '✅ = Liked  |  💬 = Commented  |  🔁 = Reshared'
      }
    ]
  });
  blocks.push({
    type: 'context',
    elements: [
      {
        type: 'mrkdwn',
        text: `Job ID: \`${jobId}\``
      }
    ]
  });

  return {
    text: `New ${platformName} post needs boost: ${url}`,
    blocks
  };
}

/**
 * Build summary message (posted as thread reply at T+2h)
 * @param {object} params
 * @param {string} params.url - Social media URL
 * @param {string} params.platform - 'linkedin' or 'x'
 * @param {number} params.liked - Count of likes confirmed
 * @param {number} params.commented - Count of comments confirmed
 * @param {number} params.reshared - Count of reshares confirmed
 * @param {number} params.assigned - Total assigned
 * @returns {object} Slack blocks
 */
function summaryMessage({ url, platform, liked, commented, reshared, assigned }) {
  const total = liked + commented + reshared;
  const rate = assigned > 0 ? Math.round((total / assigned) * 100) : 0;

  return {
    text: `Boost complete: ${total}/${assigned} confirmed`,
    blocks: [
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*Boost Summary*`
        }
      },
      {
        type: 'section',
        fields: [
          { type: 'mrkdwn', text: `*✅ Liked:* ${liked}` },
          { type: 'mrkdwn', text: `*💬 Commented:* ${commented}` },
          { type: 'mrkdwn', text: `*🔁 Reshared:* ${reshared}` },
          { type: 'mrkdwn', text: `*Participation:* ${rate}%` }
        ]
      },
      {
        type: 'context',
        elements: [
          {
            type: 'mrkdwn',
            text: `${total}/${assigned} team members confirmed engagement`
          }
        ]
      }
    ]
  };
}

/**
 * Build DM for comment duty assignment
 * @param {object} params
 * @param {string} params.url - Social media URL
 * @param {string} params.platform - 'linkedin' or 'x'
 * @param {string} params.account - Post author
 * @param {string} params.suggestedPrompt - Role-based comment suggestion
 * @param {string} params.jobId - Boost job ID
 * @returns {object} Slack blocks
 */
function commentDutyDM({ url, platform, account, suggestedPrompt, jobId }) {
  const platformName = platform === 'linkedin' ? 'LinkedIn' : 'X';

  return {
    text: `You're on comment duty for ${account}'s ${platformName} post`,
    blocks: [
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*You're on comment duty!* 💬\n\n<${url}|View ${account}'s ${platformName} post>`
        }
      },
      {
        type: 'divider'
      },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*Comment options for you:*\n${suggestedPrompt}`
        }
      },
      {
        type: 'context',
        elements: [
          {
            type: 'mrkdwn',
            text: '_Pick one and adapt it, or write your own. Make it sound like you!_'
          }
        ]
      },
      {
        type: 'actions',
        elements: [
          {
            type: 'button',
            text: { type: 'plain_text', text: '✅ Done', emoji: true },
            style: 'primary',
            action_id: 'boost_done',
            value: JSON.stringify({ jobId, action: 'comment' })
          },
          {
            type: 'button',
            text: { type: 'plain_text', text: '⏭️ Skip', emoji: true },
            action_id: 'boost_skip',
            value: JSON.stringify({ jobId, action: 'comment' })
          }
        ]
      }
    ]
  };
}

/**
 * Build DM for reactor assignment
 * @param {object} params
 * @param {string} params.url - Social media URL
 * @param {string} params.platform - 'linkedin' or 'x'
 * @param {string} params.account - Post author
 * @param {string} params.jobId - Boost job ID
 * @returns {object} Slack blocks
 */
function reactorDM({ url, platform, account, jobId }) {
  const platformName = platform === 'linkedin' ? 'LinkedIn' : 'X';

  return {
    text: `Quick boost needed for ${account}'s ${platformName} post`,
    blocks: [
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*Quick boost needed* 👍\n\n<${url}|View ${account}'s ${platformName} post>`
        }
      },
      {
        type: 'context',
        elements: [
          {
            type: 'mrkdwn',
            text: '_Like, comment, or reshare - whatever feels natural._'
          }
        ]
      },
      {
        type: 'actions',
        elements: [
          {
            type: 'button',
            text: { type: 'plain_text', text: '✅ Done', emoji: true },
            style: 'primary',
            action_id: 'boost_done',
            value: JSON.stringify({ jobId, action: 'react' })
          },
          {
            type: 'button',
            text: { type: 'plain_text', text: '⏭️ Skip', emoji: true },
            action_id: 'boost_skip',
            value: JSON.stringify({ jobId, action: 'react' })
          }
        ]
      }
    ]
  };
}

/**
 * Build poster nudge DM (sent to the post author)
 * @param {object} params
 * @param {string} params.platform - 'linkedin' or 'x'
 * @param {number} params.stayActiveMinutes - How long to stay active
 * @returns {object} Slack blocks
 */
function posterNudgeDM({ platform, stayActiveMinutes }) {
  const platformName = platform === 'linkedin' ? 'LinkedIn' : 'X';

  return {
    text: `Your ${platformName} post is being boosted - stay active!`,
    blocks: [
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*Your ${platformName} post is being boosted!*\n\nTeam engagement is rolling out now. For best results:`
        }
      },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `• Stay active on ${platformName} for ~${stayActiveMinutes} min\n• Reply to comments quickly\n• Engage with others' content too`
        }
      },
      {
        type: 'context',
        elements: [
          {
            type: 'mrkdwn',
            text: '_Author engagement with commenters = 75 algorithm points (150x a like!)_'
          }
        ]
      }
    ]
  };
}

module.exports = {
  canonicalBoostMessage,
  summaryMessage,
  commentDutyDM,
  reactorDM,
  posterNudgeDM
};
