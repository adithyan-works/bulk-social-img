/**
 * /boost_snooze Command
 *
 * Temporarily opt out of boost assignments.
 * Usage: /boost_snooze <duration>
 * Examples: /boost_snooze 2h, /boost_snooze 1d, /boost_snooze off
 */

const roster = require('../data/roster');

/**
 * Parse duration string into milliseconds
 * @param {string} duration - e.g., '2h', '1d', '30m'
 * @returns {number|null} Milliseconds or null if invalid
 */
function parseDuration(duration) {
  const match = duration.match(/^(\d+)\s*(m|min|h|hr|hour|d|day)s?$/i);
  if (!match) return null;

  const value = parseInt(match[1], 10);
  const unit = match[2].toLowerCase();

  const multipliers = {
    'm': 60 * 1000,
    'min': 60 * 1000,
    'h': 60 * 60 * 1000,
    'hr': 60 * 60 * 1000,
    'hour': 60 * 60 * 1000,
    'd': 24 * 60 * 60 * 1000,
    'day': 24 * 60 * 60 * 1000
  };

  return value * multipliers[unit];
}

/**
 * Format milliseconds as human-readable duration
 * @param {number} ms
 * @returns {string}
 */
function formatDuration(ms) {
  if (ms < 60 * 60 * 1000) {
    return `${Math.round(ms / (60 * 1000))} minutes`;
  }
  if (ms < 24 * 60 * 60 * 1000) {
    return `${Math.round(ms / (60 * 60 * 1000))} hours`;
  }
  return `${Math.round(ms / (24 * 60 * 60 * 1000))} days`;
}

/**
 * Register /boost_snooze command
 * @param {object} app - Slack Bolt app
 */
function register(app) {
  app.command('/boost_snooze', async ({ command, ack, respond }) => {
    await ack();

    const userId = command.user_id;
    const text = command.text.trim().toLowerCase();
    const member = roster.getMember(userId);

    if (!member) {
      await respond({
        response_type: 'ephemeral',
        text: '❌ You\'re not in the boost roster. Contact an admin if you should be.'
      });
      return;
    }

    // Check current status
    if (!text || text === 'status') {
      const snoozeUntil = member.snooze_until;
      if (snoozeUntil && new Date(snoozeUntil) > new Date()) {
        const remaining = new Date(snoozeUntil) - new Date();
        await respond({
          response_type: 'ephemeral',
          text: `*Snooze Status:* Active\n*Remaining:* ${formatDuration(remaining)}\n*Ends:* ${new Date(snoozeUntil).toLocaleString()}\n\nUse \`/boost_snooze off\` to end snooze early.`
        });
      } else {
        await respond({
          response_type: 'ephemeral',
          text: `*Snooze Status:* Not snoozed\n\n*Usage:*\n• \`/boost_snooze 2h\` - Snooze for 2 hours\n• \`/boost_snooze 1d\` - Snooze for 1 day\n• \`/boost_snooze off\` - End snooze`
        });
      }
      return;
    }

    // Turn off snooze
    if (text === 'off' || text === 'cancel' || text === 'end') {
      roster.setSnooze(userId, new Date(0)); // Set to past date to clear snooze
      await respond({
        response_type: 'ephemeral',
        text: '✅ Snooze ended. You\'re back in the rotation!'
      });
      console.log(`[/boost_snooze] ${member.name} ended snooze`);
      return;
    }

    // Parse and set snooze duration
    const durationMs = parseDuration(text);
    if (!durationMs) {
      await respond({
        response_type: 'ephemeral',
        text: '❌ Invalid duration. Use formats like `2h`, `30m`, or `1d`.'
      });
      return;
    }

    // Cap at 7 days
    const maxDuration = 7 * 24 * 60 * 60 * 1000;
    if (durationMs > maxDuration) {
      await respond({
        response_type: 'ephemeral',
        text: '❌ Maximum snooze duration is 7 days. Use `/boost_optout` for longer breaks.'
      });
      return;
    }

    const snoozeUntil = new Date(Date.now() + durationMs);
    roster.setSnooze(userId, snoozeUntil);

    await respond({
      response_type: 'ephemeral',
      text: `✅ Snoozed for ${formatDuration(durationMs)}.\n\nYou won't receive boost DMs until ${snoozeUntil.toLocaleString()}.\n\nUse \`/boost_snooze off\` to end early.`
    });

    console.log(`[/boost_snooze] ${member.name} snoozed for ${formatDuration(durationMs)}`);
  });
}

module.exports = { register };
