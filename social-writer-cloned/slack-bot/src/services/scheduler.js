/**
 * Scheduler Service
 *
 * Schedules wave notifications using setTimeout.
 * Platform-specific timing for LinkedIn vs X.
 */

// Timing configuration (in milliseconds)
const TIMING = {
  linkedin: {
    wave1: 2 * 60 * 1000,        // 2 minutes
    wave2: 15 * 60 * 1000,       // 15 minutes
    summary: 2 * 60 * 60 * 1000  // 2 hours
  },
  x: {
    wave1: 0,                     // Immediate
    wave2: 5 * 60 * 1000,        // 5 minutes
    summary: 30 * 60 * 1000      // 30 minutes
  }
};

// Store active timeouts for potential cancellation
const activeTimeouts = new Map();

/**
 * Get timing config for a platform
 * @param {string} platform - 'linkedin' or 'x'
 * @returns {object} Timing configuration
 */
function getTimingForPlatform(platform) {
  return TIMING[platform] || TIMING.linkedin;
}

/**
 * Format delay for human-readable display
 * @param {number} ms - Milliseconds
 * @returns {string}
 */
function formatDelay(ms) {
  if (ms === 0) return 'now';
  if (ms < 60000) return `${Math.round(ms / 1000)}s`;
  if (ms < 3600000) return `${Math.round(ms / 60000)}min`;
  return `${Math.round(ms / 3600000)}h`;
}

/**
 * Schedule all waves for a boost job
 * @param {object} options
 * @param {object} options.job - Boost job
 * @param {object} options.assignment - Assignment from assigner
 * @param {function} options.onWave1 - Callback for wave 1
 * @param {function} options.onWave2 - Callback for wave 2
 * @param {function} options.onSummary - Callback for summary
 * @returns {object} Schedule info with timeout IDs
 */
function scheduleWaves({ job, assignment, onWave1, onWave2, onSummary }) {
  const timing = getTimingForPlatform(job.platform);
  const jobId = job.id;
  const now = Date.now();

  // Calculate scheduled times
  const wave1Time = now + timing.wave1;
  const wave2Time = now + timing.wave2;
  const summaryTime = now + timing.summary;

  const timeouts = [];

  // Schedule Wave 1
  if (assignment.commenters.length > 0 || assignment.wave1Reactors.length > 0) {
    const wave1Timeout = setTimeout(() => {
      console.log(`[Scheduler] Wave 1 firing for job ${jobId}`);
      if (onWave1) {
        onWave1({
          job,
          commenters: assignment.commenters,
          reactors: assignment.wave1Reactors
        });
      }
    }, timing.wave1);

    timeouts.push({ type: 'wave1', handle: wave1Timeout });
  }

  // Schedule Wave 2
  if (assignment.wave2Reactors.length > 0) {
    const wave2Timeout = setTimeout(() => {
      console.log(`[Scheduler] Wave 2 firing for job ${jobId}`);
      if (onWave2) {
        onWave2({
          job,
          reactors: assignment.wave2Reactors
        });
      }
    }, timing.wave2);

    timeouts.push({ type: 'wave2', handle: wave2Timeout });
  }

  // Schedule Summary
  const summaryTimeout = setTimeout(() => {
    console.log(`[Scheduler] Summary firing for job ${jobId}`);
    if (onSummary) {
      onSummary({
        job,
        assignment
      });
    }
    // Clean up timeouts for this job
    activeTimeouts.delete(jobId);
  }, timing.summary);

  timeouts.push({ type: 'summary', handle: summaryTimeout });

  // Store timeouts for potential cancellation
  activeTimeouts.set(jobId, timeouts);

  const schedule = {
    jobId,
    platform: job.platform,
    wave1: {
      at: new Date(wave1Time).toISOString(),
      delay: formatDelay(timing.wave1),
      count: assignment.commenters.length + assignment.wave1Reactors.length
    },
    wave2: {
      at: new Date(wave2Time).toISOString(),
      delay: formatDelay(timing.wave2),
      count: assignment.wave2Reactors.length
    },
    summary: {
      at: new Date(summaryTime).toISOString(),
      delay: formatDelay(timing.summary)
    }
  };

  console.log(`[Scheduler] Scheduled for ${job.platform}:`);
  console.log(`  Wave 1: ${schedule.wave1.delay} (${schedule.wave1.count} people)`);
  console.log(`  Wave 2: ${schedule.wave2.delay} (${schedule.wave2.count} people)`);
  console.log(`  Summary: ${schedule.summary.delay}`);

  return schedule;
}

/**
 * Cancel all scheduled waves for a job
 * @param {string} jobId
 * @returns {boolean} True if cancelled, false if not found
 */
function cancelWaves(jobId) {
  const timeouts = activeTimeouts.get(jobId);
  if (!timeouts) return false;

  for (const { handle } of timeouts) {
    clearTimeout(handle);
  }

  activeTimeouts.delete(jobId);
  console.log(`[Scheduler] Cancelled waves for job ${jobId}`);
  return true;
}

/**
 * Get count of active scheduled jobs
 * @returns {number}
 */
function getActiveCount() {
  return activeTimeouts.size;
}

/**
 * Get list of active job IDs
 * @returns {Array<string>}
 */
function getActiveJobIds() {
  return Array.from(activeTimeouts.keys());
}

module.exports = {
  scheduleWaves,
  cancelWaves,
  getActiveCount,
  getActiveJobIds,
  getTimingForPlatform,
  formatDelay,
  TIMING
};
