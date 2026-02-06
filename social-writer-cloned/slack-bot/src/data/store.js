/**
 * Data Store
 *
 * Persisted store for boost jobs using JSON file.
 */

const fs = require('fs');
const path = require('path');

// Persistence file path
const DATA_DIR = path.join(__dirname, '../../data');
const JOBS_FILE = path.join(DATA_DIR, 'jobs.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// In-memory storage
const boostJobs = new Map();

/**
 * Load jobs from file on startup
 */
function loadJobs() {
  try {
    if (fs.existsSync(JOBS_FILE)) {
      const data = JSON.parse(fs.readFileSync(JOBS_FILE, 'utf8'));
      for (const job of data.jobs || []) {
        boostJobs.set(job.id, job);
      }
      console.log(`[Store] Loaded ${boostJobs.size} jobs from disk`);
    }
  } catch (error) {
    console.error('[Store] Failed to load jobs:', error.message);
  }
}

/**
 * Save jobs to file
 */
function saveJobs() {
  try {
    const data = {
      savedAt: new Date().toISOString(),
      jobs: Array.from(boostJobs.values())
    };
    fs.writeFileSync(JOBS_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('[Store] Failed to save jobs:', error.message);
  }
}

// Load on startup
loadJobs();

/**
 * Generate a unique job ID
 * @returns {string}
 */
function generateJobId() {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 6);
  return `job_${timestamp}_${random}`;
}

/**
 * Create a new boost job
 * @param {object} params
 * @param {string} params.url - Social media URL
 * @param {string} params.platform - 'linkedin' or 'x'
 * @param {string} params.account - Account/username
 * @param {string} params.postContent - Extracted post content (from Zap message)
 * @param {object} params.sourceMessage - Original Slack message info
 * @returns {object} The created job
 */
function createBoostJob({ url, platform, account, postContent, sourceMessage }) {
  const job = {
    id: generateJobId(),
    url,
    platform,
    account,
    postContent: postContent || '', // Extracted from Zap message
    detectedAt: new Date().toISOString(),
    status: 'pending', // pending -> active -> complete
    sourceMessage,
    canonicalMessage: null, // { channel, ts } - set after posting
    assignment: null, // Assignment from assigner
    generatedComments: null, // Pre-generated comments for commenters
    reactions: {
      liked: 0,
      commented: 0,
      reshared: 0
    },
    waves: {
      wave1ScheduledFor: null,
      wave1SentAt: null,
      wave2ScheduledFor: null,
      wave2SentAt: null,
      summarySentAt: null
    }
  };

  boostJobs.set(job.id, job);
  saveJobs();
  return job;
}

/**
 * Get a boost job by ID
 * @param {string} jobId
 * @returns {object|null}
 */
function getBoostJob(jobId) {
  return boostJobs.get(jobId) || null;
}

/**
 * Update a boost job
 * @param {string} jobId
 * @param {object} updates - Partial job updates
 * @returns {object|null} Updated job or null if not found
 */
function updateBoostJob(jobId, updates) {
  const job = boostJobs.get(jobId);
  if (!job) return null;

  // Merge updates
  Object.assign(job, updates);
  boostJobs.set(jobId, job);
  saveJobs();
  return job;
}

/**
 * Get all active boost jobs
 * @returns {Array<object>}
 */
function getActiveJobs() {
  return Array.from(boostJobs.values()).filter(j => j.status === 'active');
}

/**
 * Get all boost jobs (for debugging/admin)
 * @returns {Array<object>}
 */
function getAllJobs() {
  return Array.from(boostJobs.values());
}

/**
 * Find job by canonical message timestamp
 * @param {string} ts - Slack message timestamp
 * @returns {object|null}
 */
function findJobByCanonicalTs(ts) {
  for (const job of boostJobs.values()) {
    if (job.canonicalMessage?.ts === ts) {
      return job;
    }
  }
  return null;
}

/**
 * Get jobs that need rescheduling after restart
 * Returns active jobs where summary hasn't been sent yet
 * @returns {Array<object>}
 */
function getJobsNeedingReschedule() {
  return Array.from(boostJobs.values()).filter(job => {
    // Only active jobs
    if (job.status !== 'active') return false;
    // Summary not sent yet
    if (job.waves?.summarySentAt) return false;
    return true;
  });
}

/**
 * Clean up old completed jobs (keep last 100)
 */
function cleanupOldJobs() {
  const jobs = Array.from(boostJobs.values());
  const completed = jobs
    .filter(j => j.status === 'complete')
    .sort((a, b) => new Date(b.detectedAt) - new Date(a.detectedAt));

  if (completed.length > 100) {
    const toRemove = completed.slice(100);
    for (const job of toRemove) {
      boostJobs.delete(job.id);
    }
    saveJobs();
    console.log(`[Store] Cleaned up ${toRemove.length} old jobs`);
  }
}

module.exports = {
  createBoostJob,
  getBoostJob,
  updateBoostJob,
  getActiveJobs,
  getAllJobs,
  findJobByCanonicalTs,
  getJobsNeedingReschedule,
  cleanupOldJobs,
  loadJobs,
  saveJobs
};
