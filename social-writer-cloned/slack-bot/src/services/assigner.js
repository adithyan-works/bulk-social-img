/**
 * Assigner Service
 *
 * Selects team members for boost assignments with rotation and entropy.
 */

const roster = require('../data/roster');
const timezone = require('./timezone');

/**
 * Shuffle array using Fisher-Yates algorithm
 * @param {Array} array
 * @returns {Array} Shuffled copy
 */
function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Apply entropy - randomly skip some members
 * @param {Array} members
 * @param {number} skipRate - Probability of skipping (0-1)
 * @returns {Array} Filtered members
 */
function applyEntropy(members, skipRate) {
  return members.filter(() => Math.random() > skipRate);
}

/**
 * Filter members to only those available for assignment
 * Filters: in working hours, not on cooldown
 * @param {Array} members - Members to filter
 * @returns {Array}
 */
function filterAvailable(members) {
  // Filter to working hours
  const available = timezone.getAvailableMembers(members);

  // Filter out those on cooldown
  return available.filter(m => !roster.isOnCooldown(m.slack_id));
}

/**
 * Select commenters for a boost job
 * @param {object} options
 * @param {Array} [options.exclude] - Slack IDs to exclude
 * @returns {Array} Selected commenters (1-2 people)
 */
function selectCommenters(options = {}) {
  const { exclude = [] } = options;
  const settings = roster.getSettings();
  const count = settings.comment_duty_count || 2;
  const skipRate = settings.entropy_skip_rate || 0.12;

  // TEST MODE: Always include test user as first commenter
  const testUserOnly = process.env.TEST_USER_ONLY;
  if (testUserOnly) {
    const testUser = roster.getMember(testUserOnly);
    if (testUser) {
      console.log(`[TEST MODE] Forcing ${testUser.name} as commenter`);
      return [testUser];
    }
  }

  // Get eligible commenters
  let commenters = roster.getCommenters();

  // Filter to available (timezone + cooldown)
  commenters = filterAvailable(commenters);

  // Exclude specified IDs
  commenters = commenters.filter(m => !exclude.includes(m.slack_id));

  // Apply entropy
  commenters = applyEntropy(commenters, skipRate);

  // Shuffle and take up to count
  const shuffled = shuffle(commenters);
  return shuffled.slice(0, count);
}

/**
 * Select reactors for a wave
 * @param {object} options
 * @param {number} options.wave - Wave number (1 or 2)
 * @param {Array} [options.exclude] - Slack IDs to exclude (commenters, previous wave)
 * @returns {Array} Selected reactors
 */
function selectReactors(options = {}) {
  const { wave = 1, exclude = [] } = options;
  const settings = roster.getSettings();
  const minCount = settings.reactor_count_min || 5;
  const maxCount = settings.reactor_count_max || 8;
  const skipRate = settings.entropy_skip_rate || 0.12;

  // Get all eligible members (commenters can also react)
  let reactors = roster.getEligibleMembers();

  // Filter to available (timezone + cooldown)
  reactors = filterAvailable(reactors);

  // Exclude specified IDs
  reactors = reactors.filter(m => !exclude.includes(m.slack_id));

  // Apply entropy
  reactors = applyEntropy(reactors, skipRate);

  // Shuffle
  const shuffled = shuffle(reactors);

  // Pick random count between min and max
  const count = Math.floor(Math.random() * (maxCount - minCount + 1)) + minCount;

  return shuffled.slice(0, count);
}

/**
 * Create full assignment for a boost job
 * @param {object} job - Boost job
 * @returns {object} { commenters, wave1Reactors, wave2Reactors, summary }
 */
function createAssignment(job) {
  const settings = roster.getSettings();
  const cooldownHours = settings.cooldown_hours || 24;

  // Select commenters first
  const commenters = selectCommenters();
  const commenterIds = commenters.map(m => m.slack_id);

  // Wave 1 reactors (exclude commenters)
  const wave1Reactors = selectReactors({
    wave: 1,
    exclude: commenterIds
  });
  const wave1Ids = wave1Reactors.map(m => m.slack_id);

  // Wave 2 reactors (exclude commenters and wave 1)
  const wave2Reactors = selectReactors({
    wave: 2,
    exclude: [...commenterIds, ...wave1Ids]
  });

  // Set cooldowns for all assigned members
  const cooldownUntil = new Date(Date.now() + cooldownHours * 60 * 60 * 1000);

  for (const member of [...commenters, ...wave1Reactors, ...wave2Reactors]) {
    roster.setCooldown(member.slack_id, cooldownUntil);
  }

  const assignment = {
    commenters,
    wave1Reactors,
    wave2Reactors,
    summary: {
      totalAssigned: commenters.length + wave1Reactors.length + wave2Reactors.length,
      commentersCount: commenters.length,
      wave1Count: wave1Reactors.length,
      wave2Count: wave2Reactors.length
    }
  };

  return assignment;
}

/**
 * Get assignment summary for logging
 * @param {object} assignment
 * @returns {string}
 */
function formatAssignmentSummary(assignment) {
  const lines = [
    `Comment duty (${assignment.commenters.length}): ${assignment.commenters.map(m => m.name).join(', ') || 'none'}`,
    `Wave 1 reactors (${assignment.wave1Reactors.length}): ${assignment.wave1Reactors.map(m => m.name).join(', ') || 'none'}`,
    `Wave 2 reactors (${assignment.wave2Reactors.length}): ${assignment.wave2Reactors.map(m => m.name).join(', ') || 'none'}`,
    `Total: ${assignment.summary.totalAssigned} people`
  ];
  return lines.join('\n');
}

module.exports = {
  selectCommenters,
  selectReactors,
  createAssignment,
  formatAssignmentSummary
};
