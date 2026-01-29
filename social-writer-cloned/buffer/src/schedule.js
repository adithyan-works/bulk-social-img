import 'dotenv/config';
import fetch from 'node-fetch';
import fs from 'fs/promises';
import path from 'path';
import { program } from 'commander';

const BUFFER_API = 'https://api.bufferapp.com/1';

program
  .option('-f, --file <path>', 'Content file to schedule (markdown)')
  .option('-p, --platform <platform>', 'Platform: linkedin or twitter', 'twitter')
  .option('--preview', 'Preview posts without scheduling')
  .option('--posts <numbers>', 'Specific post numbers to schedule (comma-separated)', '')
  .option('--start-date <date>', 'Start scheduling from this date (YYYY-MM-DD)')
  .parse();

const opts = program.opts();

async function parseContentFile(filePath) {
  const content = await fs.readFile(filePath, 'utf-8');
  const posts = [];

  const lines = content.split('\n');
  let currentPost = null;
  let inThread = false;
  let threadTweets = [];
  let skipMetadata = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Format 1: "### Mon 1/20 [THREAD]" or "### Mon 1/20 [HOT TAKE]" (Jay's Twitter)
    const headerMatch1 = line.match(/^### (\w+ \d+\/\d+) \[([^\]]+)\]/);

    // Format 2: "### Mon 1/20" without type tag (Company LinkedIn/Twitter)
    const headerMatch2 = line.match(/^### (\w+ \d+\/\d+)$/);

    // Format 3: "## Post N: Title" (Jay's LinkedIn batch format)
    const headerMatch3 = line.match(/^## Post (\d+): (.+)/);

    // Check for any header match
    const headerMatch = headerMatch1 || headerMatch2 || headerMatch3;

    if (headerMatch) {
      // Save previous post if exists
      if (currentPost) {
        if (inThread && threadTweets.length > 0) {
          currentPost.tweets = threadTweets;
          currentPost.isThread = true;
        }
        if (currentPost.content.trim() || (currentPost.tweets && currentPost.tweets.length > 0)) {
          posts.push(currentPost);
        }
      }

      if (headerMatch1) {
        // Format 1: "### Mon 1/20 [THREAD]"
        currentPost = {
          date: headerMatch1[1],
          type: headerMatch1[2],
          content: '',
          tweets: [],
          isThread: false
        };
        inThread = headerMatch1[2] === 'THREAD';
      } else if (headerMatch2) {
        // Format 2: "### Mon 1/20" (no type tag)
        currentPost = {
          date: headerMatch2[1],
          type: 'POST',
          content: '',
          tweets: [],
          isThread: false
        };
        inThread = false;
      } else if (headerMatch3) {
        // Format 3: "## Post N: Title"
        currentPost = {
          date: `Post ${headerMatch3[1]}`,
          type: headerMatch3[2],
          content: '',
          tweets: [],
          isThread: false
        };
        inThread = false;
        skipMetadata = true; // Next few lines might be metadata
      }

      threadTweets = [];
      continue;
    }

    // Skip metadata lines for LinkedIn batch format
    if (skipMetadata) {
      if (line.startsWith('**Template:**') ||
          line.startsWith('**Pillar:**') ||
          line.startsWith('**Target:**')) {
        continue;
      }
      if (line === '---') {
        skipMetadata = false;
        continue;
      }
    }

    // Skip week headers like "## WEEK 1 (Jan 20-26)"
    if (line.match(/^## WEEK \d+/)) {
      continue;
    }

    // Skip theme lines like "*Theme:*"
    if (line.match(/^\*Theme:/)) {
      continue;
    }

    // Detect tweet markers in threads like "Tweet 1:" or just content
    if (currentPost) {
      const tweetMatch = line.match(/^Tweet \d+:/);

      if (inThread) {
        if (tweetMatch) {
          // Start new tweet in thread
          threadTweets.push('');
        } else if (line.trim() && !line.startsWith('---') && !line.startsWith('#')) {
          // Add content to current tweet
          if (threadTweets.length > 0) {
            threadTweets[threadTweets.length - 1] += (threadTweets[threadTweets.length - 1] ? '\n' : '') + line;
          }
        }
      } else {
        // Single post - accumulate content
        if (line.trim() && !line.startsWith('---') && !line.startsWith('#') && !line.startsWith('**AM') && !line.startsWith('**PM')) {
          currentPost.content += (currentPost.content ? '\n' : '') + line;
        }
      }
    }
  }

  // Don't forget the last post
  if (currentPost) {
    if (inThread && threadTweets.length > 0) {
      currentPost.tweets = threadTweets;
      currentPost.isThread = true;
    }
    if (currentPost.content.trim() || (currentPost.tweets && currentPost.tweets.length > 0)) {
      posts.push(currentPost);
    }
  }

  return posts;
}

async function scheduleToBuffer(profileId, text, scheduledAt = null) {
  const token = process.env.BUFFER_ACCESS_TOKEN;

  const params = new URLSearchParams({
    access_token: token,
    profile_ids: profileId,
    text: text,
    ...(scheduledAt && { scheduled_at: Math.floor(scheduledAt.getTime() / 1000) })
  });

  const response = await fetch(`${BUFFER_API}/updates/create.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString()
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Buffer API error: ${error}`);
  }

  return response.json();
}

async function main() {
  const token = process.env.BUFFER_ACCESS_TOKEN;

  // Only require token if actually scheduling (not in preview mode)
  if (!token && !opts.preview) {
    console.error('Error: BUFFER_ACCESS_TOKEN not set');
    console.log('Run: cp .env.example .env and add your token');
    process.exit(1);
  }

  const platform = opts.platform.toLowerCase();
  const profileId = platform === 'linkedin'
    ? process.env.BUFFER_LINKEDIN_PROFILE_ID
    : process.env.BUFFER_TWITTER_PROFILE_ID;

  if (!profileId && !opts.preview) {
    console.error(`Error: BUFFER_${platform.toUpperCase()}_PROFILE_ID not set`);
    console.log('Run: npm run list-profiles to get your profile IDs');
    process.exit(1);
  }

  // Require explicit file path
  if (!opts.file) {
    console.error('Error: --file <path> required');
    console.log('\nExamples:');
    console.log('  npm run preview -- --platform linkedin --file ../content/drafts/company-linkedin-6-weeks.md');
    console.log('  npm run preview -- --platform twitter --file ../content/drafts/jay-twitter-combined-2x-daily.md');
    process.exit(1);
  }

  const contentFile = opts.file.startsWith('/')
    ? opts.file
    : path.join(process.cwd(), opts.file);

  console.log(`\nReading content from: ${contentFile}`);

  let posts;
  try {
    posts = await parseContentFile(contentFile);
  } catch (error) {
    console.error(`Error reading file: ${error.message}`);
    process.exit(1);
  }

  console.log(`Found ${posts.length} posts\n`);

  if (posts.length === 0) {
    console.log('No posts found. Check the file format.');
    console.log('Expected formats:');
    console.log('  - ### Mon 1/20 [THREAD] or ### Mon 1/20 (company format)');
    console.log('  - ## Post 1: Title (LinkedIn batch format)');
    process.exit(1);
  }

  // Filter posts if specific numbers requested
  let selectedPosts = posts;
  if (opts.posts) {
    const numbers = opts.posts.split(',').map(n => parseInt(n.trim()) - 1);
    selectedPosts = numbers.map(n => posts[n]).filter(Boolean);
  }

  if (opts.preview) {
    console.log('=== PREVIEW MODE ===\n');

    selectedPosts.forEach((post, i) => {
      console.log(`--- Post ${i + 1}: ${post.date} [${post.type}] ---`);

      if (post.isThread) {
        post.tweets.forEach((tweet, j) => {
          const preview = tweet.trim().substring(0, 100);
          console.log(`  Tweet ${j + 1}: ${preview}${tweet.length > 100 ? '...' : ''}`);
        });
      } else {
        const preview = post.content.trim().substring(0, 150);
        console.log(`  ${preview}${post.content.length > 150 ? '...' : ''}`);
      }
      console.log('');
    });

    console.log(`\nTotal: ${selectedPosts.length} posts ready to schedule`);
    console.log('Run without --preview to schedule these posts');
    return;
  }

  // Schedule posts
  console.log(`Scheduling ${selectedPosts.length} posts to Buffer (${platform})...\n`);

  let scheduled = 0;

  for (const post of selectedPosts) {
    try {
      if (post.isThread) {
        // For threads, schedule each tweet
        for (let j = 0; j < post.tweets.length; j++) {
          const tweet = post.tweets[j].trim();
          if (tweet) {
            await scheduleToBuffer(profileId, tweet);
            scheduled++;
            console.log(`✓ Scheduled: Thread tweet ${j + 1} for ${post.date}`);
          }
        }
      } else {
        // Single post
        const text = post.content.trim();
        if (text) {
          await scheduleToBuffer(profileId, text);
          scheduled++;
          console.log(`✓ Scheduled: ${post.date} [${post.type}]`);
        }
      }
    } catch (error) {
      console.error(`✗ Error scheduling ${post.date}: ${error.message}`);
    }
  }

  console.log(`\nDone! Scheduled ${scheduled} posts to Buffer.`);
  console.log('Posts are now in your Buffer queue - review and adjust times in the Buffer dashboard.');
}

main().catch(console.error);
