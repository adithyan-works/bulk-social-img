import fs from 'fs/promises';
import path from 'path';
import { program } from 'commander';

program
  .option('-f, --file <path>', 'Content file to export (markdown)')
  .option('-o, --output <path>', 'Output CSV file path')
  .option('--start-date <date>', 'Start date for scheduling (YYYY-MM-DD)', getDefaultStartDate())
  .option('--time <time>', 'Post time in 24h format (HH:mm)', '08:00')
  .option('--time-pm <time>', 'PM post time for 2x daily content (HH:mm)', '12:30')
  .option('--posts <numbers>', 'Specific post numbers to export (comma-separated)', '')
  .option('--weekdays-only', 'Skip weekends (Sat/Sun)')
  .parse();

const opts = program.opts();

function getDefaultStartDate() {
  const today = new Date();
  today.setDate(today.getDate() + 1);
  return today.toISOString().split('T')[0];
}

// Parse standard format: Company content, Shankar LinkedIn
async function parseStandardFormat(content) {
  const posts = [];
  const lines = content.split('\n');
  let currentPost = null;
  let skipMetadata = false;
  let reachedSummary = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Stop parsing when we hit the Summary section (metadata, not content)
    if (line.match(/^## Summary/i)) {
      reachedSummary = true;
      if (currentPost && currentPost.content.trim()) {
        posts.push(currentPost);
        currentPost = null;
      }
      break;
    }

    // "### Mon 1/20 [TYPE]" or "### Mon 1/20" or "### Mon 1/20 [TYPE] - Title"
    const headerMatch1 = line.match(/^### (\w+ \d+\/\d+)(?: \[([^\]]+)\])?/);
    // "## Post N: Title" (LinkedIn batch)
    const headerMatch2 = line.match(/^## Post (\d+): (.+)/);

    if (headerMatch1 || headerMatch2) {
      if (currentPost && currentPost.content.trim()) {
        posts.push(currentPost);
      }

      if (headerMatch1) {
        currentPost = {
          date: headerMatch1[1],
          type: headerMatch1[2] || 'POST',
          content: '',
          slot: 'single'
        };
      } else {
        currentPost = {
          date: `Post ${headerMatch2[1]}`,
          type: headerMatch2[2],
          content: '',
          slot: 'single'
        };
        skipMetadata = true;
      }
      continue;
    }

    if (skipMetadata) {
      if (line.startsWith('**Template:**') || line.startsWith('**Pillar:**') || line.startsWith('**Target:**')) continue;
      if (line === '---') { skipMetadata = false; continue; }
    }

    if (line.match(/^## WEEK \d+/)) continue;
    if (line.match(/^\*Theme:/)) continue;

    if (currentPost) {
      if (line.trim() && !line.startsWith('---') && !line.startsWith('#')) {
        currentPost.content += (currentPost.content ? '\n' : '') + line;
      }
    }
  }

  // Only push if we didn't already (i.e., didn't hit Summary)
  if (!reachedSummary && currentPost && currentPost.content.trim()) {
    posts.push(currentPost);
  }

  return posts;
}

// Parse Jay's 2x daily Twitter format with AM/PM sections
async function parseJayTwitterFormat(content) {
  const posts = [];
  const lines = content.split('\n');
  let currentDay = null;
  let currentSlot = null; // 'am' or 'pm'
  let currentPost = null;
  let inThread = false;
  let threadTweets = [];
  let reachedSummary = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Stop parsing when we hit the Summary section (metadata, not content)
    if (line.match(/^## Summary/i)) {
      reachedSummary = true;
      if (currentPost) {
        if (inThread && threadTweets.length > 0) {
          currentPost.content = threadTweets.map(t => t.trim()).filter(t => t).join('\n\n---\n\n');
        }
        if (currentPost.content.trim()) posts.push(currentPost);
        currentPost = null;
      }
      break;
    }

    // Day header: "### Mon 1/20"
    const dayMatch = line.match(/^### (\w+ \d+\/\d+)$/);
    if (dayMatch) {
      // Save previous post
      if (currentPost) {
        if (inThread && threadTweets.length > 0) {
          currentPost.content = threadTweets.map(t => t.trim()).filter(t => t).join('\n\n---\n\n');
        }
        if (currentPost.content.trim()) posts.push(currentPost);
      }
      currentDay = dayMatch[1];
      currentSlot = null;
      currentPost = null;
      inThread = false;
      threadTweets = [];
      continue;
    }

    // AM section: "**AM [INSIGHT]**"
    const amMatch = line.match(/^\*\*AM \[([^\]]+)\]\*\*$/);
    if (amMatch && currentDay) {
      if (currentPost) {
        if (inThread && threadTweets.length > 0) {
          currentPost.content = threadTweets.map(t => t.trim()).filter(t => t).join('\n\n---\n\n');
        }
        if (currentPost.content.trim()) posts.push(currentPost);
      }
      currentSlot = 'am';
      currentPost = { date: currentDay, type: amMatch[1], content: '', slot: 'am' };
      inThread = false;
      threadTweets = [];
      continue;
    }

    // PM section: "**PM [THREAD] - Title**" or "**PM [HOT TAKE]**"
    const pmMatch = line.match(/^\*\*PM \[([^\]]+)\].*\*\*$/);
    if (pmMatch && currentDay) {
      if (currentPost) {
        if (inThread && threadTweets.length > 0) {
          currentPost.content = threadTweets.map(t => t.trim()).filter(t => t).join('\n\n---\n\n');
        }
        if (currentPost.content.trim()) posts.push(currentPost);
      }
      currentSlot = 'pm';
      currentPost = { date: currentDay, type: pmMatch[1], content: '', slot: 'pm' };
      inThread = pmMatch[1] === 'THREAD';
      threadTweets = [];
      continue;
    }

    // Thread tweet marker
    if (line.match(/^Tweet \d+:$/)) {
      if (inThread) threadTweets.push('');
      continue;
    }

    // Content lines
    if (currentPost && currentSlot) {
      if (line.trim() && !line.startsWith('---') && !line.startsWith('#') && !line.startsWith('**')) {
        if (inThread && threadTweets.length > 0) {
          threadTweets[threadTweets.length - 1] += (threadTweets[threadTweets.length - 1] ? '\n' : '') + line;
        } else {
          currentPost.content += (currentPost.content ? '\n' : '') + line;
        }
      }
    }
  }

  // Save last post (only if we didn't already due to Summary)
  if (!reachedSummary && currentPost) {
    if (inThread && threadTweets.length > 0) {
      currentPost.content = threadTweets.map(t => t.trim()).filter(t => t).join('\n\n---\n\n');
    }
    if (currentPost.content.trim()) posts.push(currentPost);
  }

  return posts;
}

// Strip markdown formatting for plain text platforms (LinkedIn, Twitter)
function stripMarkdown(text) {
  let result = text;

  // Remove bold/italic markers: **text** → text, *text* → text
  result = result.replace(/\*\*([^*]+)\*\*/g, '$1');
  result = result.replace(/\*([^*]+)\*/g, '$1');

  // Remove markdown links: [text](url) → text
  result = result.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

  // Convert markdown tables to plain text
  // First, detect table rows and extract content
  const lines = result.split('\n');
  const processedLines = [];
  let inTable = false;

  for (const line of lines) {
    // Skip table separator rows (|---|---|)
    if (line.match(/^\|[-:\s|]+\|$/)) {
      inTable = true;
      continue;
    }

    // Convert table rows to plain text
    if (line.match(/^\|.+\|$/)) {
      inTable = true;
      // Extract cell contents, clean up
      const cells = line.split('|').filter(c => c.trim());
      if (cells.length >= 2) {
        // Format as "Item: Value" or just list items
        const cleaned = cells.map(c => c.trim()).join(': ');
        processedLines.push(cleaned);
      }
      continue;
    }

    inTable = false;
    processedLines.push(line);
  }

  result = processedLines.join('\n');

  // Clean up bullet points: "- item" → "• item" (LinkedIn/Twitter friendly)
  result = result.replace(/^- /gm, '• ');

  // Remove any remaining markdown headers that slipped through
  result = result.replace(/^#{1,6}\s+/gm, '');

  // Clean up multiple blank lines
  result = result.replace(/\n{3,}/g, '\n\n');

  return result.trim();
}

function escapeCSV(text) {
  // Strip markdown first
  const plainText = stripMarkdown(text);

  if (plainText.includes(',') || plainText.includes('\n') || plainText.includes('"')) {
    return '"' + plainText.replace(/"/g, '""') + '"';
  }
  return plainText;
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function isWeekend(date) {
  const day = date.getDay();
  return day === 0 || day === 6; // Sunday or Saturday
}

async function main() {
  if (!opts.file) {
    console.error('Error: --file <path> required');
    console.log('\nExamples:');
    console.log('  node src/export-csv.js --file ../content/drafts/company-linkedin-6-weeks.md');
    console.log('  node src/export-csv.js --file ../content/drafts/jay-twitter-combined-2x-daily.md --time 08:00 --time-pm 12:30');
    process.exit(1);
  }

  const contentFile = opts.file.startsWith('/')
    ? opts.file
    : path.join(process.cwd(), opts.file);

  console.log(`\nReading content from: ${contentFile}`);

  const content = await fs.readFile(contentFile, 'utf-8');

  // Detect format
  const isJayTwitter = content.includes('**AM [') && content.includes('**PM [');

  let posts;
  if (isJayTwitter) {
    console.log('Detected: Jay Twitter 2x daily format');
    posts = await parseJayTwitterFormat(content);
  } else {
    console.log('Detected: Standard format');
    posts = await parseStandardFormat(content);
  }

  console.log(`Found ${posts.length} posts`);

  // Filter if requested
  if (opts.posts) {
    const numbers = opts.posts.split(',').map(n => parseInt(n.trim()) - 1);
    posts = numbers.map(n => posts[n]).filter(Boolean);
    console.log(`Filtered to ${posts.length} posts`);
  }

  // Generate CSV with proper scheduling
  const startDate = new Date(opts.startDate);
  const timeAM = opts.time;
  const timePM = opts.timePm;

  let csvLines = ['Text,Date,Link'];
  let currentDate = new Date(startDate);
  let lastDay = null;

  for (const post of posts) {
    // For 2x daily, AM and PM share the same day
    if (post.slot === 'am' || post.slot === 'single') {
      // Move to next day (unless it's the first post)
      if (lastDay !== null) {
        currentDate = addDays(currentDate, 1);
      }

      // Skip weekends if requested
      if (opts.weekdaysOnly) {
        while (isWeekend(currentDate)) {
          currentDate = addDays(currentDate, 1);
        }
      }

      lastDay = currentDate.toISOString().split('T')[0];
    }

    const time = post.slot === 'pm' ? timePM : timeAM;
    const dateStr = `${lastDay} ${time}`;
    const text = post.content.trim();

    if (text) {
      csvLines.push(`${escapeCSV(text)},${dateStr},`);
    }
  }

  const csv = csvLines.join('\n');

  // Output file
  const outputFile = opts.output || contentFile.replace('.md', '-buffer.csv');
  await fs.writeFile(outputFile, csv, 'utf-8');

  const endDate = lastDay;

  console.log(`\n✓ Exported ${csvLines.length - 1} posts to: ${outputFile}`);
  console.log(`\nSchedule: ${opts.startDate} to ${endDate}`);
  console.log(`AM time: ${timeAM} ET`);
  if (isJayTwitter) console.log(`PM time: ${timePM} ET`);
  if (opts.weekdaysOnly) console.log('Weekends: Skipped');
  console.log('\nNext steps:');
  console.log('1. Go to Buffer → Channel Settings → Bulk Upload');
  console.log('2. Upload this CSV file');
  console.log('3. Review and confirm');
}

main().catch(console.error);
