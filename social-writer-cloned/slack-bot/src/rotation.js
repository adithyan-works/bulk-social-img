/**
 * Rotation Logic for Team Amplification
 *
 * Implements rotation to avoid LinkedIn pod detection:
 * - Different people engage on different posts
 * - Engagement is staggered over 2-4 hours
 * - Respects cooldown periods
 */

const fs = require('fs');
const path = require('path');

// In-memory cache of recent engagements (would use Redis/DB in production)
let recentEngagements = [];

/**
 * Load team configuration from JSON file
 */
function loadTeamConfig() {
  const configPath = path.join(__dirname, '../../config/team-members.json');
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  return config;
}

/**
 * Select team members for engagement based on:
 * - Post pillar/topic alignment
 * - Recent engagement history (cooldown)
 * - Rotation fairness
 */
function selectEngagers(config, pillar) {
  const { team_members, rotation_rules } = config;
  const now = new Date();

  // Filter to active members who can comment on this pillar
  const eligibleMembers = team_members.filter(member => {
    if (!member.active) return false;

    // Check if member has relevant expertise for this pillar
    const canComment = member.can_comment_on.some(topic =>
      pillar.toLowerCase().includes(topic.toLowerCase()) ||
      topic.toLowerCase().includes(pillar.toLowerCase()) ||
      topic === 'General'
    );

    if (!canComment) return false;

    // Check cooldown - has this person engaged recently?
    const recentForMember = recentEngagements.filter(e =>
      e.engagerId === member.id &&
      (now - new Date(e.timestamp)) < rotation_rules.cooldown_hours_same_person * 60 * 60 * 1000
    );

    return recentForMember.length === 0;
  });

  // Sort by engagement weight and shuffle for variety
  const shuffled = eligibleMembers
    .map(m => ({ member: m, sort: Math.random() * m.engagement_weight }))
    .sort((a, b) => b.sort - a.sort)
    .map(({ member }) => member);

  // Return up to max_engagements_per_post members
  return shuffled.slice(0, rotation_rules.max_engagements_per_post);
}

/**
 * Generate a suggested comment based on engager's role and post pillar
 */
function generateSuggestedComment(engager, pillar) {
  const commentTemplates = {
    CEO: {
      'SCIM Tax': [
        'We measured this across 27 customer organizations - the data backs this up.',
        'This is exactly why we built Stitchflow. The economics of this are broken.',
        'The pricing multipliers are even worse than most people realize.'
      ],
      'Identity Gap': [
        'The 70%/30% split is consistent across every organization we\'ve analyzed.',
        'This matches what we see - IdP investments are incomplete by design.',
        'The vision sold to boards vs. reality is a massive gap.'
      ],
      'Cost of Manual': [
        'We\'ve quantified this at $12K per app per year. Real data, not estimates.',
        'The hidden cost here is staggering when you multiply by 30+ apps.',
        '101 hours per app per year - that\'s real headcount being burned.'
      ],
      'General': [
        'This resonates with what we\'re seeing across the industry.',
        'The data supports this - happy to share what we\'ve measured.',
        'Important perspective. The ecosystem dynamics here are fascinating.'
      ]
    },
    CCO: {
      'No SCIM': [
        'We hear this from customers constantly. QuickBooks, Gusto, Mailchimp - all manual.',
        'This is the reality for 55% of apps. No tier to upgrade to.',
        'The operational burden this creates is massive.'
      ],
      'Cost of Manual': [
        'Talked to a customer last week dealing with exactly this.',
        'The Thanksgiving weekend access review story is painfully common.',
        'IT teams deserve better than this. The drudgery is real.'
      ],
      'Imperfect World': [
        'You didn\'t design this environment. You inherited it.',
        'This is the Monday morning reality for most IT teams.',
        'We see this pattern everywhere - the gap between dashboard and reality.'
      ],
      'Customer Stories': [
        'This matches stories we hear from customers daily.',
        'The human side of this is often overlooked. Important post.',
        'We\'ve seen teams handle this in creative ways - happy to share.'
      ],
      'General': [
        'This resonates with what customers tell us.',
        'Important perspective. IT teams need more visibility here.',
        'The operational reality is often different from the vendor promises.'
      ]
    }
  };

  const roleTemplates = commentTemplates[engager.role] || commentTemplates.CCO;
  const pillarTemplates = roleTemplates[pillar] || roleTemplates['General'];

  // Select a random template
  return pillarTemplates[Math.floor(Math.random() * pillarTemplates.length)];
}

/**
 * Record that an engagement was requested (for cooldown tracking)
 */
function recordEngagementRequest(engagerId, postUrl) {
  recentEngagements.push({
    engagerId,
    postUrl,
    timestamp: new Date().toISOString()
  });

  // Clean up old entries (older than 7 days)
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  recentEngagements = recentEngagements.filter(e => new Date(e.timestamp) > weekAgo);
}

module.exports = {
  loadTeamConfig,
  selectEngagers,
  generateSuggestedComment,
  recordEngagementRequest
};
