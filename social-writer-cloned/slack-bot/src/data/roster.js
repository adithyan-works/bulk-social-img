/**
 * Team Roster
 *
 * Manages team members for boost assignments.
 * Everyone is eligible for both LinkedIn and X.
 */

const path = require('path');
const fs = require('fs');

const rosterPath = path.join(__dirname, '../../config/roster.json');

let rosterData = {
  members: [],
  settings: {
    comment_duty_count: 2,
    reactor_count_min: 5,
    reactor_count_max: 8,
    cooldown_hours: 24,
    entropy_skip_rate: 0.12
  }
};

/**
 * Load roster from config file
 */
function loadRoster() {
  try {
    const data = fs.readFileSync(rosterPath, 'utf8');
    rosterData = JSON.parse(data);

    // Validate required fields
    const validMembers = rosterData.members.filter(m => {
      if (!m.slack_id || !m.name) {
        console.warn(`[Roster] Skipping invalid member: missing slack_id or name`);
        return false;
      }
      return true;
    });

    rosterData.members = validMembers;
    console.log(`[Roster] Loaded ${validMembers.length} team members`);

    // Log member summary
    const canComment = validMembers.filter(m => m.can_comment).length;
    const reactOnly = validMembers.length - canComment;
    console.log(`[Roster] ${canComment} commenters, ${reactOnly} react-only`);

  } catch (error) {
    console.error('[Roster] Failed to load roster.json:', error.message);
    console.error('[Roster] Using empty roster - configure config/roster.json');
  }
}

// Load on startup
loadRoster();

/**
 * Get all roster members
 * @returns {Array<object>}
 */
function getAllMembers() {
  return rosterData.members;
}

/**
 * Get roster settings
 * @returns {object}
 */
function getSettings() {
  return rosterData.settings;
}

/**
 * Get a member by Slack ID
 * @param {string} slackId
 * @returns {object|null}
 */
function getMember(slackId) {
  return rosterData.members.find(m => m.slack_id === slackId) || null;
}

/**
 * Get all eligible members (not opted out, not snoozed)
 * @returns {Array<object>}
 */
function getEligibleMembers() {
  return rosterData.members.filter(m => {
    // Must not be opted out
    if (m.opted_out) return false;
    // Must not be snoozed
    if (m.snooze_until && new Date(m.snooze_until) > new Date()) return false;
    return true;
  });
}

/**
 * Get members who can comment
 * @returns {Array<object>}
 */
function getCommenters() {
  return getEligibleMembers().filter(m => m.can_comment);
}

/**
 * Get members who can react (everyone eligible)
 * @returns {Array<object>}
 */
function getReactors() {
  return getEligibleMembers();
}

/**
 * Update a member's cooldown
 * @param {string} slackId
 * @param {Date} until
 */
function setCooldown(slackId, until) {
  const member = getMember(slackId);
  if (member) {
    member.cooldown_until = until.toISOString();
  }
}

/**
 * Check if a member is on cooldown
 * @param {string} slackId
 * @returns {boolean}
 */
function isOnCooldown(slackId) {
  const member = getMember(slackId);
  if (!member || !member.cooldown_until) return false;
  return new Date(member.cooldown_until) > new Date();
}

/**
 * Update a member's snooze
 * @param {string} slackId
 * @param {Date} until
 */
function setSnooze(slackId, until) {
  const member = getMember(slackId);
  if (member) {
    member.snooze_until = until.toISOString();
    saveRoster();
  }
}

/**
 * Set a member's opt-out status
 * @param {string} slackId
 * @param {boolean} optedOut
 */
function setOptOut(slackId, optedOut) {
  const member = getMember(slackId);
  if (member) {
    member.opted_out = optedOut;
    saveRoster();
  }
}

/**
 * Save roster back to file (for snooze/optout changes)
 */
function saveRoster() {
  try {
    fs.writeFileSync(rosterPath, JSON.stringify(rosterData, null, 2));
  } catch (error) {
    console.error('[Roster] Failed to save roster:', error.message);
  }
}

/**
 * Reload roster from file
 */
function reloadRoster() {
  loadRoster();
  return rosterData;
}

/**
 * Get roster summary for admin display
 * @returns {object}
 */
function getSummary() {
  const members = rosterData.members;
  const eligible = getEligibleMembers();
  return {
    total: members.length,
    eligible: eligible.length,
    can_comment: eligible.filter(m => m.can_comment).length,
    react_only: eligible.filter(m => !m.can_comment).length,
    opted_out: members.filter(m => m.opted_out).length,
    snoozed: members.filter(m => m.snooze_until && new Date(m.snooze_until) > new Date()).length,
    on_cooldown: members.filter(m => m.cooldown_until && new Date(m.cooldown_until) > new Date()).length
  };
}

/**
 * Add a new member to the roster
 * @param {object} member - Member data
 * @returns {object} The added member
 */
function addMember(member) {
  // Validate required fields
  if (!member.slack_id || !member.name) {
    throw new Error('slack_id and name are required');
  }

  // Check for duplicate
  if (getMember(member.slack_id)) {
    throw new Error('Member already exists');
  }

  // Set defaults
  const newMember = {
    slack_id: member.slack_id,
    name: member.name,
    role: member.role || 'Team Member',
    timezone: member.timezone || 'Asia/Kolkata',
    quiet_hours: member.quiet_hours || { start: '23:00', end: '10:00' },
    can_comment: member.can_comment || false,
    cooldown_until: null,
    snooze_until: null,
    opted_out: false
  };

  rosterData.members.push(newMember);
  saveRoster();
  console.log(`[Roster] Added member: ${newMember.name} (${newMember.slack_id})`);
  return newMember;
}

/**
 * Remove a member from the roster
 * @param {string} slackId
 * @returns {object|null} The removed member, or null if not found
 */
function removeMember(slackId) {
  const index = rosterData.members.findIndex(m => m.slack_id === slackId);
  if (index === -1) {
    return null;
  }

  const removed = rosterData.members.splice(index, 1)[0];
  saveRoster();
  console.log(`[Roster] Removed member: ${removed.name} (${removed.slack_id})`);
  return removed;
}

/**
 * Update a member's fields
 * @param {string} slackId
 * @param {object} updates - Fields to update
 * @returns {object|null} The updated member, or null if not found
 */
function updateMember(slackId, updates) {
  const member = getMember(slackId);
  if (!member) {
    return null;
  }

  // Only update allowed fields
  const allowedFields = ['name', 'role', 'timezone', 'quiet_hours', 'can_comment'];
  for (const field of allowedFields) {
    if (updates[field] !== undefined) {
      member[field] = updates[field];
    }
  }

  saveRoster();
  console.log(`[Roster] Updated member: ${member.name} (${member.slack_id})`);
  return member;
}

module.exports = {
  getAllMembers,
  getSettings,
  getMember,
  getEligibleMembers,
  getCommenters,
  getReactors,
  setCooldown,
  isOnCooldown,
  setSnooze,
  setOptOut,
  reloadRoster,
  getSummary,
  addMember,
  removeMember,
  updateMember,
  saveRoster
};
