/**
 * Message Listener
 *
 * Listens for messages in #marketing-feed and detects social media URLs.
 * Only triggers for configured accounts in config/accounts.json.
 */

const path = require('path');
const fs = require('fs');

// Load accounts config
const accountsPath = path.join(__dirname, '../../config/accounts.json');
let accountsConfig = { accounts: [] };

function loadAccounts() {
  try {
    const data = fs.readFileSync(accountsPath, 'utf8');
    accountsConfig = JSON.parse(data);
    console.log(`[Accounts] Loaded ${accountsConfig.accounts.length} tracked accounts`);
  } catch (error) {
    console.error('[Accounts] Failed to load accounts.json:', error.message);
  }
}

// Load on startup
loadAccounts();

// URL patterns for social platforms
const URL_PATTERNS = {
  linkedin: /https?:\/\/(?:www\.)?linkedin\.com\/(?:posts|feed\/update|pulse)\/[^\s>]+/gi,
  x: /https?:\/\/(?:www\.)?(?:twitter|x)\.com\/\w+\/status\/\d+[^\s>]*/gi
};

/**
 * Find matching account from message text
 * @param {string} text - Message text
 * @param {string} platform - Platform to match ('linkedin' or 'x')
 * @returns {object|null} Matched account config or null
 */
/**
 * Find matching account by checking if ANY keyword appears in the text
 * Much simpler than exact pattern matching - just looks for "Jay" + linkedin URL
 */
function findMatchingAccount(text, platform) {
  console.log(`[Match] Looking for ${platform} account in: "${text.substring(0, 80)}..."`);

  for (const account of accountsConfig.accounts) {
    // Must match platform
    if (account.platform !== platform) continue;

    // Must be enabled for boosting
    if (!account.boost) continue;

    // Check if any keyword appears in the text (case-insensitive)
    const keywords = account.keywords || [];
    for (const keyword of keywords) {
      if (text.toLowerCase().includes(keyword.toLowerCase())) {
        console.log(`[Match] Found "${keyword}" -> matched ${account.name}`);
        return account;
      }
    }
  }
  return null;
}

/**
 * Extract post content from the Slack message
 * The Zap format is:
 *   [Header line like "Jay's LinkedIn post is live!"]
 *   [Actual post content...]
 *   [URL]
 *
 * @param {string} text - Full message text
 * @param {string} url - The detected URL
 * @returns {string} Extracted post content
 */
function extractPostContent(text, url) {
  // Remove the URL from the text
  let content = text.replace(url, '').trim();

  // Remove common header patterns
  const headerPatterns = [
    /^.*just posted on LinkedIn!?\s*/i,
    /^.*'s LinkedIn post is live!?\s*/i,
    /^.*just posted on X!?\s*/i,
    /^.*'s X post is live!?\s*/i,
    /^New Post Live.*?[-—]\s*/i,
    /^New LinkedIn Social Post is Live!?\s*/i,
    /^New X Social Post is Live!?\s*/i,
  ];

  for (const pattern of headerPatterns) {
    content = content.replace(pattern, '');
  }

  // Clean up any trailing/leading whitespace
  content = content.trim();

  return content;
}

/**
 * Extract social media URLs and match to tracked accounts
 * @param {string} text - Message text
 * @returns {Array<{url: string, platform: string, account: object|null, shouldBoost: boolean}>}
 */
function extractSocialUrls(text) {
  const results = [];

  // Check LinkedIn
  const linkedinMatches = text.match(URL_PATTERNS.linkedin);
  if (linkedinMatches) {
    for (const url of linkedinMatches) {
      const account = findMatchingAccount(text, 'linkedin');
      results.push({
        url: url.replace(/>$/, ''),
        platform: 'linkedin',
        account: account,
        shouldBoost: account !== null
      });
    }
  }

  // Check X/Twitter
  const xMatches = text.match(URL_PATTERNS.x);
  if (xMatches) {
    for (const url of xMatches) {
      const account = findMatchingAccount(text, 'x');
      results.push({
        url: url.replace(/>$/, ''),
        platform: 'x',
        account: account,
        shouldBoost: account !== null
      });
    }
  }

  return results;
}

/**
 * Register message listener on the Slack app
 * @param {import('@slack/bolt').App} app - Bolt app instance
 * @param {object} options - Configuration options
 * @param {string} options.marketingFeedChannel - Channel ID to listen to
 * @param {function} options.onUrlDetected - Callback when boostable URL is detected
 */
function register(app, options = {}) {
  const { marketingFeedChannel, onUrlDetected } = options;

  app.message(async ({ message, client, logger }) => {
    // Debug: log ALL incoming messages
    console.log(`[MSG] Channel: ${message.channel}, Subtype: ${message.subtype || 'none'}, Text: ${(message.text || '').substring(0, 50)}...`);

    // Skip edits, deletions, and other non-content subtypes
    // BUT allow bot_message (Zap posts come through as bot messages)
    const skipSubtypes = ['message_changed', 'message_deleted', 'channel_join', 'channel_leave', 'file_share'];
    if (message.subtype && skipSubtypes.includes(message.subtype)) {
      console.log(`[MSG] Skipping - has subtype: ${message.subtype}`);
      return;
    }

    // Only process messages from marketing-feed channel (if configured)
    if (marketingFeedChannel && message.channel !== marketingFeedChannel) {
      console.log(`[MSG] Skipping - wrong channel (expected ${marketingFeedChannel})`);
      return;
    }

    // Extract social URLs
    const urls = extractSocialUrls(message.text || '');

    if (urls.length === 0) return;

    for (const detected of urls) {
      if (detected.shouldBoost) {
        logger.info(`[Boost] ${detected.account.name}'s ${detected.platform} post detected`);

        // Extract post content from the Zap message
        const postContent = extractPostContent(message.text || '', detected.url);
        if (postContent) {
          logger.info(`[Boost] Extracted post content (${postContent.length} chars)`);
        }

        // Call the handler
        if (onUrlDetected) {
          await onUrlDetected({
            url: detected.url,
            platform: detected.platform,
            account: detected.account,
            postContent: postContent,
            sourceMessage: {
              ts: message.ts,
              channel: message.channel,
              user: message.user,
              text: message.text
            }
          });
        }
      } else {
        logger.info(`[Skip] ${detected.platform} URL found but no matching account: ${detected.url.substring(0, 50)}...`);
      }
    }
  });
}

/**
 * Reload accounts config (for admin commands)
 */
function reloadAccounts() {
  loadAccounts();
  return accountsConfig;
}

/**
 * Get current accounts config
 */
function getAccounts() {
  return accountsConfig;
}

module.exports = { register, extractSocialUrls, reloadAccounts, getAccounts };
