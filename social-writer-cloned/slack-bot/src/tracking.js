/**
 * Engagement Tracking
 *
 * Tracks post amplification and engagement completion.
 * In production, this would use a database. For MVP, uses JSON file.
 */

const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/engagements.json');

/**
 * Initialize the data file if it doesn't exist
 */
function initDataFile() {
  if (!fs.existsSync(DATA_FILE)) {
    const initialData = {
      posts: [],
      engagements: []
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
  }
}

/**
 * Load engagement data from file
 */
function loadData() {
  initDataFile();
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

/**
 * Save engagement data to file
 */
function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

/**
 * Track a new engagement event
 */
function trackEngagement(event) {
  const data = loadData();

  if (event.requestedBy) {
    // This is a new post being tracked
    data.posts.push({
      postUrl: event.postUrl,
      pillar: event.pillar,
      requestedBy: event.requestedBy,
      engagers: event.engagers,
      timestamp: event.timestamp,
      status: 'active'
    });
  } else {
    // This is an engagement action (completed/skipped)
    data.engagements.push({
      postUrl: event.postUrl,
      engagerId: event.engagerId,
      action: event.action,
      timestamp: event.timestamp
    });

    // Update post status if all engagers have responded
    const post = data.posts.find(p => p.postUrl === event.postUrl);
    if (post) {
      const engagementCount = data.engagements.filter(
        e => e.postUrl === event.postUrl
      ).length;

      if (engagementCount >= post.engagers.length) {
        post.status = 'completed';
      }
    }
  }

  saveData(data);
}

/**
 * Get engagement history and statistics
 */
function getEngagementHistory(days = 30) {
  const data = loadData();
  const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const recentPosts = data.posts.filter(p => new Date(p.timestamp) > cutoff);
  const recentEngagements = data.engagements.filter(e => new Date(e.timestamp) > cutoff);

  const completedEngagements = recentEngagements.filter(e => e.action === 'completed');
  const skippedEngagements = recentEngagements.filter(e => e.action === 'skipped');

  const completionRate = recentEngagements.length > 0
    ? Math.round((completedEngagements.length / recentEngagements.length) * 100)
    : 0;

  return {
    totalPosts: recentPosts.length,
    totalEngagements: completedEngagements.length,
    skippedEngagements: skippedEngagements.length,
    completionRate,
    byPillar: getPillarBreakdown(recentPosts),
    byEngager: getEngagerBreakdown(recentEngagements)
  };
}

/**
 * Get breakdown of posts by pillar
 */
function getPillarBreakdown(posts) {
  const breakdown = {};
  posts.forEach(post => {
    breakdown[post.pillar] = (breakdown[post.pillar] || 0) + 1;
  });
  return breakdown;
}

/**
 * Get breakdown of engagements by person
 */
function getEngagerBreakdown(engagements) {
  const breakdown = {};
  engagements.forEach(eng => {
    if (!breakdown[eng.engagerId]) {
      breakdown[eng.engagerId] = { completed: 0, skipped: 0 };
    }
    if (eng.action === 'completed') {
      breakdown[eng.engagerId].completed++;
    } else {
      breakdown[eng.engagerId].skipped++;
    }
  });
  return breakdown;
}

/**
 * Get posts pending engagement for a specific user
 */
function getPendingForUser(userId) {
  const data = loadData();

  return data.posts.filter(post => {
    // Post is still active
    if (post.status !== 'active') return false;

    // User was selected as engager
    if (!post.engagers.includes(userId)) return false;

    // User hasn't responded yet
    const userEngagement = data.engagements.find(
      e => e.postUrl === post.postUrl && e.engagerId === userId
    );

    return !userEngagement;
  });
}

module.exports = {
  trackEngagement,
  getEngagementHistory,
  getPendingForUser
};
