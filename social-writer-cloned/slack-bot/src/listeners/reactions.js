/**
 * Reactions Listener
 *
 * Tracks reactions on canonical boost messages to measure engagement.
 * Emoji mapping: ✅ = liked, 💬 = commented, 🔁 = reshared
 */

const store = require('../data/store');
const roster = require('../data/roster');

// Emoji to reaction type mapping
const REACTION_MAP = {
  'white_check_mark': 'liked',      // ✅
  'speech_balloon': 'commented',     // 💬
  'repeat': 'reshared'               // 🔁
};

/**
 * Register reaction listeners
 * @param {object} app - Slack Bolt app
 * @param {object} options
 * @param {string} options.boostChannel - Channel ID for #social-boost
 */
function register(app, { boostChannel }) {
  app.event('reaction_added', async ({ event, client }) => {
    try {
      await handleReactionAdded(event, boostChannel);
    } catch (error) {
      console.error('[Reactions] Error handling reaction_added:', error.message);
    }
  });

  app.event('reaction_removed', async ({ event, client }) => {
    try {
      await handleReactionRemoved(event, boostChannel);
    } catch (error) {
      console.error('[Reactions] Error handling reaction_removed:', error.message);
    }
  });
}

/**
 * Handle reaction_added event
 * @param {object} event - Slack reaction_added event
 * @param {string} boostChannel - Expected channel ID
 */
async function handleReactionAdded(event, boostChannel) {
  const { reaction, user, item } = event;

  // Only track reactions in the boost channel
  if (boostChannel && item.channel !== boostChannel) {
    return;
  }

  // Only track mapped reactions
  const reactionType = REACTION_MAP[reaction];
  if (!reactionType) {
    return;
  }

  // Find the job by canonical message timestamp
  const job = store.findJobByCanonicalTs(item.ts);
  if (!job) {
    return;
  }

  // Get member info
  const member = roster.getMember(user);
  const memberName = member?.name || user;

  // Update reaction count
  const reactions = job.reactions || { liked: 0, commented: 0, reshared: 0 };
  reactions[reactionType] = (reactions[reactionType] || 0) + 1;
  store.updateBoostJob(job.id, { reactions });

  console.log(`[Reactions] ${memberName} reacted ${reaction} (${reactionType}) on job ${job.id}`);
  console.log(`[Reactions] Current counts: ✅${reactions.liked} 💬${reactions.commented} 🔁${reactions.reshared}`);
}

/**
 * Handle reaction_removed event
 * @param {object} event - Slack reaction_removed event
 * @param {string} boostChannel - Expected channel ID
 */
async function handleReactionRemoved(event, boostChannel) {
  const { reaction, user, item } = event;

  // Only track reactions in the boost channel
  if (boostChannel && item.channel !== boostChannel) {
    return;
  }

  // Only track mapped reactions
  const reactionType = REACTION_MAP[reaction];
  if (!reactionType) {
    return;
  }

  // Find the job by canonical message timestamp
  const job = store.findJobByCanonicalTs(item.ts);
  if (!job) {
    return;
  }

  // Get member info
  const member = roster.getMember(user);
  const memberName = member?.name || user;

  // Decrement reaction count (don't go below 0)
  const reactions = job.reactions || { liked: 0, commented: 0, reshared: 0 };
  reactions[reactionType] = Math.max(0, (reactions[reactionType] || 0) - 1);
  store.updateBoostJob(job.id, { reactions });

  console.log(`[Reactions] ${memberName} removed ${reaction} (${reactionType}) from job ${job.id}`);
  console.log(`[Reactions] Current counts: ✅${reactions.liked} 💬${reactions.commented} 🔁${reactions.reshared}`);
}

module.exports = {
  register,
  REACTION_MAP
};
