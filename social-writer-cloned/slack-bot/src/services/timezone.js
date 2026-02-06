/**
 * Timezone Service
 *
 * Handles timezone-aware availability checking for team members.
 * Uses native Intl.DateTimeFormat - no external dependencies.
 */

/**
 * Get current hour in a specific timezone
 * @param {string} timezone - IANA timezone (e.g., 'Asia/Kolkata')
 * @param {Date} [now] - Optional date to check (defaults to now)
 * @returns {number} Hour in 24h format (0-23)
 */
function getCurrentHourInTimezone(timezone, now = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    hour: 'numeric',
    hour12: false
  });
  return parseInt(formatter.format(now), 10);
}

/**
 * Get current time string in a specific timezone
 * @param {string} timezone - IANA timezone
 * @param {Date} [now] - Optional date to check
 * @returns {string} Time in HH:MM format
 */
function getCurrentTimeInTimezone(timezone, now = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  return formatter.format(now);
}

/**
 * Parse time string to minutes since midnight
 * @param {string} timeStr - Time in HH:MM format
 * @returns {number} Minutes since midnight
 */
function parseTimeToMinutes(timeStr) {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
}

/**
 * Check if a member is currently in their quiet hours
 * @param {object} member - Roster member with timezone and quiet_hours
 * @param {Date} [now] - Optional date to check
 * @returns {boolean} True if in quiet hours (should NOT notify)
 */
function isInQuietHours(member, now = new Date()) {
  if (!member.quiet_hours || !member.timezone) {
    return false; // No quiet hours configured, always available
  }

  const currentTime = getCurrentTimeInTimezone(member.timezone, now);
  const currentMinutes = parseTimeToMinutes(currentTime);
  const startMinutes = parseTimeToMinutes(member.quiet_hours.start);
  const endMinutes = parseTimeToMinutes(member.quiet_hours.end);

  // Handle overnight quiet hours (e.g., 23:00 to 10:00)
  if (startMinutes > endMinutes) {
    // Quiet if current >= start OR current < end
    return currentMinutes >= startMinutes || currentMinutes < endMinutes;
  } else {
    // Normal range (e.g., 20:00 to 08:00 doesn't wrap)
    // Actually this case is also overnight - 20:00 to 08:00
    // Let's re-think: if start > end, it wraps midnight
    // 23:00 to 10:00: start=23*60=1380, end=10*60=600 -> start > end -> wraps
    // 20:00 to 08:00: start=20*60=1200, end=08*60=480 -> start > end -> wraps
    // Both our cases wrap midnight, so the else branch is for non-wrapping
    // e.g., 09:00 to 17:00 (lunch quiet hours? unlikely but possible)
    return currentMinutes >= startMinutes && currentMinutes < endMinutes;
  }
}

/**
 * Check if a member is currently available (not in quiet hours)
 * @param {object} member - Roster member
 * @param {Date} [now] - Optional date to check
 * @returns {boolean} True if available to notify
 */
function isAvailable(member, now = new Date()) {
  return !isInQuietHours(member, now);
}

/**
 * Filter members to only those currently available
 * @param {Array<object>} members - Array of roster members
 * @param {Date} [now] - Optional date to check
 * @returns {Array<object>} Members not in quiet hours
 */
function getAvailableMembers(members, now = new Date()) {
  return members.filter(m => isAvailable(m, now));
}

/**
 * Get availability summary for debugging
 * @param {Array<object>} members - Array of roster members
 * @param {Date} [now] - Optional date to check
 * @returns {object} Summary with available/unavailable counts and names
 */
function getAvailabilitySummary(members, now = new Date()) {
  const available = [];
  const inQuietHours = [];

  for (const member of members) {
    const currentTime = getCurrentTimeInTimezone(member.timezone, now);
    const status = {
      name: member.name,
      timezone: member.timezone,
      localTime: currentTime,
      quietHours: member.quiet_hours
    };

    if (isAvailable(member, now)) {
      available.push(status);
    } else {
      inQuietHours.push(status);
    }
  }

  return { available, inQuietHours };
}

module.exports = {
  getCurrentHourInTimezone,
  getCurrentTimeInTimezone,
  isInQuietHours,
  isAvailable,
  getAvailableMembers,
  getAvailabilitySummary
};
