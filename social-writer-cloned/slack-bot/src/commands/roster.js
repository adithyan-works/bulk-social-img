/**
 * /boost_roster Command
 *
 * Admin command to view and manage the boost roster.
 * Usage:
 *   /boost_roster          - Show roster status
 *   /boost_roster reload   - Reload from config
 *   /boost_roster add @user - Add a new member
 *   /boost_roster remove @user - Remove a member
 *   /boost_roster edit @user - Edit member settings
 */

const roster = require('../data/roster');

// Common timezone options
const TIMEZONE_OPTIONS = [
  { text: { type: 'plain_text', text: 'India (Asia/Kolkata)' }, value: 'Asia/Kolkata' },
  { text: { type: 'plain_text', text: 'US East (America/New_York)' }, value: 'America/New_York' },
  { text: { type: 'plain_text', text: 'US West (America/Los_Angeles)' }, value: 'America/Los_Angeles' },
  { text: { type: 'plain_text', text: 'UK (Europe/London)' }, value: 'Europe/London' },
  { text: { type: 'plain_text', text: 'Spain (Europe/Madrid)' }, value: 'Europe/Madrid' },
  { text: { type: 'plain_text', text: 'Singapore (Asia/Singapore)' }, value: 'Asia/Singapore' },
];

// Common role options
const ROLE_OPTIONS = [
  { text: { type: 'plain_text', text: 'Engineering' }, value: 'Engineering' },
  { text: { type: 'plain_text', text: 'Product Manager' }, value: 'Product Manager' },
  { text: { type: 'plain_text', text: 'Design' }, value: 'Design' },
  { text: { type: 'plain_text', text: 'Marketing' }, value: 'Marketing' },
  { text: { type: 'plain_text', text: 'Sales' }, value: 'Sales' },
  { text: { type: 'plain_text', text: 'Customer Success' }, value: 'Customer Success' },
  { text: { type: 'plain_text', text: 'QA' }, value: 'QA' },
  { text: { type: 'plain_text', text: 'CEO' }, value: 'CEO' },
  { text: { type: 'plain_text', text: 'CCO' }, value: 'CCO' },
  { text: { type: 'plain_text', text: 'Other' }, value: 'Team Member' },
];

/**
 * Extract user ID from Slack mention format
 * @param {string} text - Text like "<@U12345>" or "U12345"
 * @returns {string|null}
 */
function extractUserId(text) {
  // Handle <@U12345|username> format
  const mentionMatch = text.match(/<@([A-Z0-9]+)(\|[^>]+)?>/);
  if (mentionMatch) return mentionMatch[1];

  // Handle raw ID format
  const rawMatch = text.match(/^[A-Z0-9]{9,12}$/);
  if (rawMatch) return text;

  return null;
}

/**
 * Register /boost_roster command
 * @param {object} app - Slack Bolt app
 */
function register(app) {
  // Main command handler
  app.command('/boost_roster', async ({ command, ack, respond, client }) => {
    await ack();

    const text = command.text.trim();
    const parts = text.split(/\s+/);
    const subcommand = parts[0]?.toLowerCase() || '';

    // Subcommand: reload
    if (subcommand === 'reload') {
      roster.reloadRoster();
      const summary = roster.getSummary();
      await respond({
        response_type: 'ephemeral',
        text: `✅ Roster reloaded.\n\n*Summary:*\n• Total: ${summary.total}\n• Eligible: ${summary.eligible}\n• Commenters: ${summary.can_comment}\n• React-only: ${summary.react_only}`
      });
      return;
    }

    // Subcommand: add @user
    if (subcommand === 'add') {
      const userId = extractUserId(parts.slice(1).join(' '));
      if (!userId) {
        await respond({
          response_type: 'ephemeral',
          text: '❌ Usage: `/boost_roster add @user`\nMention the user you want to add.'
        });
        return;
      }

      // Check if already exists
      if (roster.getMember(userId)) {
        await respond({
          response_type: 'ephemeral',
          text: `❌ <@${userId}> is already in the roster. Use \`/boost_roster edit @user\` to modify.`
        });
        return;
      }

      // Get user info
      try {
        const userInfo = await client.users.info({ user: userId });
        const userName = userInfo.user.real_name || userInfo.user.name;

        // Open modal
        await client.views.open({
          trigger_id: command.trigger_id,
          view: buildAddModal(userId, userName)
        });
      } catch (error) {
        console.error('[Roster] Error fetching user info:', error.message);
        await respond({
          response_type: 'ephemeral',
          text: `❌ Could not find user <@${userId}>. Make sure they're in the workspace.`
        });
      }
      return;
    }

    // Subcommand: remove @user
    if (subcommand === 'remove') {
      const userId = extractUserId(parts.slice(1).join(' '));
      if (!userId) {
        await respond({
          response_type: 'ephemeral',
          text: '❌ Usage: `/boost_roster remove @user`\nMention the user you want to remove.'
        });
        return;
      }

      const member = roster.getMember(userId);
      if (!member) {
        await respond({
          response_type: 'ephemeral',
          text: `❌ <@${userId}> is not in the roster.`
        });
        return;
      }

      // Open confirmation modal
      await client.views.open({
        trigger_id: command.trigger_id,
        view: buildRemoveConfirmModal(userId, member.name)
      });
      return;
    }

    // Subcommand: edit @user
    if (subcommand === 'edit') {
      const userId = extractUserId(parts.slice(1).join(' '));
      if (!userId) {
        await respond({
          response_type: 'ephemeral',
          text: '❌ Usage: `/boost_roster edit @user`\nMention the user you want to edit.'
        });
        return;
      }

      const member = roster.getMember(userId);
      if (!member) {
        await respond({
          response_type: 'ephemeral',
          text: `❌ <@${userId}> is not in the roster. Use \`/boost_roster add @user\` first.`
        });
        return;
      }

      // Open edit modal
      await client.views.open({
        trigger_id: command.trigger_id,
        view: buildEditModal(member)
      });
      return;
    }

    // Default: show roster status
    await showRosterStatus(respond);
  });

  // Handle modal submissions
  app.view('roster_add_member', async ({ ack, body, view }) => {
    await ack();

    const values = view.state.values;
    const userId = view.private_metadata;

    try {
      const newMember = roster.addMember({
        slack_id: userId,
        name: values.name_block.name_input.value,
        role: values.role_block.role_select.selected_option.value,
        timezone: values.timezone_block.timezone_select.selected_option.value,
        can_comment: values.can_comment_block.can_comment_select.selected_option.value === 'true'
      });

      console.log(`[Roster] Added via modal: ${newMember.name}`);
    } catch (error) {
      console.error('[Roster] Error adding member:', error.message);
    }
  });

  app.view('roster_remove_member', async ({ ack, body, view }) => {
    await ack();

    const userId = view.private_metadata;
    const removed = roster.removeMember(userId);

    if (removed) {
      console.log(`[Roster] Removed via modal: ${removed.name}`);
    }
  });

  app.view('roster_edit_member', async ({ ack, body, view }) => {
    await ack();

    const values = view.state.values;
    const userId = view.private_metadata;

    try {
      roster.updateMember(userId, {
        name: values.name_block.name_input.value,
        role: values.role_block.role_select.selected_option.value,
        timezone: values.timezone_block.timezone_select.selected_option.value,
        can_comment: values.can_comment_block.can_comment_select.selected_option.value === 'true'
      });

      console.log(`[Roster] Updated via modal: ${userId}`);
    } catch (error) {
      console.error('[Roster] Error updating member:', error.message);
    }
  });
}

/**
 * Show roster status
 */
async function showRosterStatus(respond) {
  const summary = roster.getSummary();
  const members = roster.getAllMembers();

  // Group members by status
  const snoozed = members.filter(m => m.snooze_until && new Date(m.snooze_until) > new Date());
  const optedOut = members.filter(m => m.opted_out);
  const onCooldown = members.filter(m => m.cooldown_until && new Date(m.cooldown_until) > new Date());
  const commenters = members.filter(m => m.can_comment && !m.opted_out);
  const reactOnly = members.filter(m => !m.can_comment && !m.opted_out);

  // Build response blocks
  const blocks = [
    {
      type: 'header',
      text: {
        type: 'plain_text',
        text: 'Boost Roster',
        emoji: true
      }
    },
    {
      type: 'section',
      fields: [
        { type: 'mrkdwn', text: `*Total Members:* ${summary.total}` },
        { type: 'mrkdwn', text: `*Eligible Now:* ${summary.eligible}` },
        { type: 'mrkdwn', text: `*Commenters:* ${summary.can_comment}` },
        { type: 'mrkdwn', text: `*React-only:* ${summary.react_only}` }
      ]
    },
    {
      type: 'divider'
    }
  ];

  // Commenters section
  if (commenters.length > 0) {
    blocks.push({
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: `*💬 Commenters (${commenters.length}):*\n${commenters.map(m => formatMemberStatus(m)).join('\n')}`
      }
    });
  }

  // React-only section
  if (reactOnly.length > 0) {
    blocks.push({
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: `*👍 React-only (${reactOnly.length}):*\n${reactOnly.map(m => formatMemberStatus(m)).join('\n')}`
      }
    });
  }

  // Status indicators
  if (snoozed.length > 0 || optedOut.length > 0 || onCooldown.length > 0) {
    blocks.push({
      type: 'divider'
    });

    let statusText = '*Current Status:*\n';
    if (snoozed.length > 0) {
      statusText += `\n😴 *Snoozed (${snoozed.length}):* ${snoozed.map(m => m.name).join(', ')}`;
    }
    if (optedOut.length > 0) {
      statusText += `\n🚫 *Opted Out (${optedOut.length}):* ${optedOut.map(m => m.name).join(', ')}`;
    }
    if (onCooldown.length > 0) {
      statusText += `\n⏳ *On Cooldown (${onCooldown.length}):* ${onCooldown.map(m => m.name).join(', ')}`;
    }

    blocks.push({
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: statusText
      }
    });
  }

  // Help footer
  blocks.push({
    type: 'context',
    elements: [
      {
        type: 'mrkdwn',
        text: '`/boost_roster add @user` · `/boost_roster edit @user` · `/boost_roster remove @user` · `/boost_roster reload`'
      }
    ]
  });

  await respond({
    response_type: 'ephemeral',
    blocks
  });
}

/**
 * Format member status line
 * @param {object} member
 * @returns {string}
 */
function formatMemberStatus(member) {
  const indicators = [];

  if (member.snooze_until && new Date(member.snooze_until) > new Date()) {
    indicators.push('😴');
  }
  if (member.cooldown_until && new Date(member.cooldown_until) > new Date()) {
    indicators.push('⏳');
  }
  if (member.opted_out) {
    indicators.push('🚫');
  }

  const status = indicators.length > 0 ? ` ${indicators.join('')}` : '';
  return `• ${member.name} (${member.role})${status}`;
}

/**
 * Build modal for adding a new member
 */
function buildAddModal(userId, userName) {
  return {
    type: 'modal',
    callback_id: 'roster_add_member',
    private_metadata: userId,
    title: {
      type: 'plain_text',
      text: 'Add to Roster'
    },
    submit: {
      type: 'plain_text',
      text: 'Add'
    },
    close: {
      type: 'plain_text',
      text: 'Cancel'
    },
    blocks: [
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `Adding <@${userId}> to the boost roster.`
        }
      },
      {
        type: 'input',
        block_id: 'name_block',
        label: { type: 'plain_text', text: 'Display Name' },
        element: {
          type: 'plain_text_input',
          action_id: 'name_input',
          initial_value: userName,
          placeholder: { type: 'plain_text', text: 'Name shown in assignments' }
        }
      },
      {
        type: 'input',
        block_id: 'role_block',
        label: { type: 'plain_text', text: 'Role' },
        element: {
          type: 'static_select',
          action_id: 'role_select',
          initial_option: ROLE_OPTIONS[0],
          options: ROLE_OPTIONS
        }
      },
      {
        type: 'input',
        block_id: 'timezone_block',
        label: { type: 'plain_text', text: 'Timezone' },
        element: {
          type: 'static_select',
          action_id: 'timezone_select',
          initial_option: TIMEZONE_OPTIONS[0],
          options: TIMEZONE_OPTIONS
        }
      },
      {
        type: 'input',
        block_id: 'can_comment_block',
        label: { type: 'plain_text', text: 'Can Comment?' },
        element: {
          type: 'static_select',
          action_id: 'can_comment_select',
          initial_option: { text: { type: 'plain_text', text: 'No (React only)' }, value: 'false' },
          options: [
            { text: { type: 'plain_text', text: 'Yes (Comment duty eligible)' }, value: 'true' },
            { text: { type: 'plain_text', text: 'No (React only)' }, value: 'false' }
          ]
        }
      }
    ]
  };
}

/**
 * Build confirmation modal for removing a member
 */
function buildRemoveConfirmModal(userId, name) {
  return {
    type: 'modal',
    callback_id: 'roster_remove_member',
    private_metadata: userId,
    title: {
      type: 'plain_text',
      text: 'Remove from Roster'
    },
    submit: {
      type: 'plain_text',
      text: 'Remove'
    },
    close: {
      type: 'plain_text',
      text: 'Cancel'
    },
    blocks: [
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `Are you sure you want to remove *${name}* (<@${userId}>) from the boost roster?\n\nThey will no longer receive boost notifications.`
        }
      }
    ]
  };
}

/**
 * Build modal for editing a member
 */
function buildEditModal(member) {
  // Find current selections
  const currentRole = ROLE_OPTIONS.find(o => o.value === member.role) || ROLE_OPTIONS[ROLE_OPTIONS.length - 1];
  const currentTimezone = TIMEZONE_OPTIONS.find(o => o.value === member.timezone) || TIMEZONE_OPTIONS[0];
  const currentCanComment = member.can_comment
    ? { text: { type: 'plain_text', text: 'Yes (Comment duty eligible)' }, value: 'true' }
    : { text: { type: 'plain_text', text: 'No (React only)' }, value: 'false' };

  return {
    type: 'modal',
    callback_id: 'roster_edit_member',
    private_metadata: member.slack_id,
    title: {
      type: 'plain_text',
      text: 'Edit Roster Member'
    },
    submit: {
      type: 'plain_text',
      text: 'Save'
    },
    close: {
      type: 'plain_text',
      text: 'Cancel'
    },
    blocks: [
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `Editing <@${member.slack_id}>`
        }
      },
      {
        type: 'input',
        block_id: 'name_block',
        label: { type: 'plain_text', text: 'Display Name' },
        element: {
          type: 'plain_text_input',
          action_id: 'name_input',
          initial_value: member.name,
          placeholder: { type: 'plain_text', text: 'Name shown in assignments' }
        }
      },
      {
        type: 'input',
        block_id: 'role_block',
        label: { type: 'plain_text', text: 'Role' },
        element: {
          type: 'static_select',
          action_id: 'role_select',
          initial_option: currentRole,
          options: ROLE_OPTIONS
        }
      },
      {
        type: 'input',
        block_id: 'timezone_block',
        label: { type: 'plain_text', text: 'Timezone' },
        element: {
          type: 'static_select',
          action_id: 'timezone_select',
          initial_option: currentTimezone,
          options: TIMEZONE_OPTIONS
        }
      },
      {
        type: 'input',
        block_id: 'can_comment_block',
        label: { type: 'plain_text', text: 'Can Comment?' },
        element: {
          type: 'static_select',
          action_id: 'can_comment_select',
          initial_option: currentCanComment,
          options: [
            { text: { type: 'plain_text', text: 'Yes (Comment duty eligible)' }, value: 'true' },
            { text: { type: 'plain_text', text: 'No (React only)' }, value: 'false' }
          ]
        }
      }
    ]
  };
}

module.exports = { register };
