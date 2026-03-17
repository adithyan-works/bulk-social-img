/**
 * Prompt Generator Service
 *
 * Generates authentic comment drafts using Claude API.
 * Uses real Stitchflow data from blog-writer knowledge base.
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const ANTHROPIC_API_URL = 'api.anthropic.com';

// Load knowledge base from local knowledge/ folder
let KNOWLEDGE_BASE = '';

/**
 * Recursively find all .md files in a directory
 */
function findMarkdownFiles(dir, files = []) {
  if (!fs.existsSync(dir)) return files;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      findMarkdownFiles(fullPath, files);
    } else if (entry.name.endsWith('.md')) {
      files.push(fullPath);
    }
  }
  return files;
}

function loadKnowledgeBase() {
  const knowledgePath = path.join(__dirname, '../../knowledge');

  if (!fs.existsSync(knowledgePath)) {
    console.warn('[PromptGenerator] No knowledge folder found, using fallback');
    KNOWLEDGE_BASE = getFallbackKnowledgeBase();
    return;
  }

  console.log(`[PromptGenerator] Loading knowledge from: ${knowledgePath}`);

  try {
    // Define loading order and sections
    const sections = [
      { dir: '5-proof', label: 'PROOF & DATA', priority: ['key-statistics.md', 'core-insights.md', 'customer-quotes.md', 'community-feedback.md'] },
      { dir: '2-positioning', label: 'POSITIONING & MESSAGING', priority: ['golden-messaging.md'] },
      { dir: '3-pov', label: 'VOICE & STYLE', priority: ['writing-style-guide.md', 'content-pillars.md'] },
      { dir: '1-product', label: 'PRODUCT KNOWLEDGE', priority: ['platform-one-pager.md', 'scim-one-pager.md', 'technical-whitepaper.md'] },
    ];

    let totalFiles = 0;

    for (const section of sections) {
      const sectionPath = path.join(knowledgePath, section.dir);
      if (!fs.existsSync(sectionPath)) continue;

      KNOWLEDGE_BASE += `\n\n========== ${section.label} ==========\n`;

      // Load priority files first (in order)
      for (const priorityFile of section.priority) {
        const filePath = path.join(sectionPath, priorityFile);
        if (fs.existsSync(filePath)) {
          const content = fs.readFileSync(filePath, 'utf8');
          KNOWLEDGE_BASE += `\n--- ${priorityFile} ---\n${content}\n`;
          console.log(`[PromptGenerator] Loaded ${section.dir}/${priorityFile}`);
          totalFiles++;
        }
      }

      // Load remaining files in directory
      const allFiles = findMarkdownFiles(sectionPath);
      for (const filePath of allFiles) {
        const fileName = path.basename(filePath);
        if (!section.priority.includes(fileName)) {
          const content = fs.readFileSync(filePath, 'utf8');
          const relativePath = path.relative(sectionPath, filePath);
          KNOWLEDGE_BASE += `\n--- ${relativePath} ---\n${content}\n`;
          console.log(`[PromptGenerator] Loaded ${section.dir}/${relativePath}`);
          totalFiles++;
        }
      }
    }

    if (totalFiles > 0) {
      console.log(`[PromptGenerator] Knowledge base loaded: ${totalFiles} files, ${KNOWLEDGE_BASE.length} chars`);
    } else {
      console.warn('[PromptGenerator] No knowledge files found, using fallback');
      KNOWLEDGE_BASE = getFallbackKnowledgeBase();
    }
  } catch (error) {
    console.error('[PromptGenerator] Error loading knowledge base:', error.message);
    KNOWLEDGE_BASE = getFallbackKnowledgeBase();
  }
}

function getFallbackKnowledgeBase() {
  return `
VERIFIED STITCHFLOW DATA (use only these numbers):
- 98.8% of apps either don't have SCIM or lock it behind enterprise tiers (712/721 apps)
- 57% of apps have no SCIM at any price (411/721)
- 42% paywall SCIM behind tier upgrades (301/721)
- Only 9 apps out of 721 include SCIM on base tier
- $12K per app per year = cost of manual provisioning (500 employee baseline)
- 101 IT hours per app per year spent on manual work
- 295 identity gaps = average per organization
- GitHub: 5.25x price markup for SCIM ($4 → $21/user)
- Figma: 3.4x markup ($16 → $55/user)
- Slack: 2.2x markup ($8.75 → $19/user)
- ADP: No SCIM at any price, 52 orphan accounts per 500 employees
- 27 organizations in our customer data
- Worst case: $1.34M annual impact (43 apps, 1,008 identity gaps)

REAL COMMUNITY QUOTES (can paraphrase these sentiments):
- "Going from Business to Enterprise just for SCIM? That's not an upgrade, that's extortion."
- "We built an entire internal tool just to track who has Figma access."
- "Our auditor asked how we manage access. I showed them our spreadsheet. They were not impressed."
- "We ran the numbers on upgrading to Enterprise. For what we'd pay in a year, we could hire a part-time IT person."
- "Every Monday I spend an hour updating accounts. It's 2026 and I'm doing manual data entry."
- "The worst part isn't the manual work—it's the ex-employees who still have access three months after leaving."
`;
}

// Load knowledge base on startup
loadKnowledgeBase();

/**
 * Call Claude API to generate comment drafts
 */
async function generateCommentPrompt({ postContent, platform, authorName, commenterRole, commenterName }) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    console.warn('[PromptGenerator] No ANTHROPIC_API_KEY, using fallback prompt');
    return getFallbackPrompt(commenterRole, platform);
  }

  const systemPrompt = `You generate LinkedIn/X comment drafts for Stitchflow employees supporting a colleague's post.

CRITICAL RULES:
1. NEVER make up numbers, statistics, or data points
2. NEVER fabricate conversations ("just talked to a customer who...")
3. NEVER claim specific deals, meetings, or interactions that didn't happen
4. Use ONLY the verified data provided below, or speak in general patterns
5. Sound like a real human, not a marketing bot
6. Keep it simple - 1-2 sentences max per option
7. Be conversational, not corporate

${KNOWLEDGE_BASE}

WHAT WORKS:
- Validating the pattern: "This matches what we see across the industry"
- Citing real stats: "The 98.8% number still surprises people"
- Asking genuine questions: "Curious how others are handling this"
- Adding perspective from their role (without fake specifics)
- Referencing community sentiment (paraphrased)

WHAT DOESN'T WORK:
- "Just had a conversation with..." (fake)
- "Helped a customer last week who..." (fake unless true)
- Made up dollar amounts or percentages
- Corporate jargon (leverage, synergy, unlock)
- Sycophantic praise
- Starting with the author's name

OUTPUT: 2-3 short comment options, numbered. No preamble.`;

  const userPrompt = `Post author: ${authorName} (Stitchflow ${authorName === 'Jay' ? 'CEO' : authorName === 'Shankar' ? 'CCO' : 'team'})
Platform: ${platform === 'linkedin' ? 'LinkedIn' : 'X'}
Commenter: ${commenterName}, works in ${commenterRole} at Stitchflow

Generate 2-3 authentic comment options. Keep them short and human.`;

  try {
    const response = await callClaudeAPI(apiKey, systemPrompt, userPrompt);
    return response.trim();
  } catch (error) {
    console.error('[PromptGenerator] API error:', error.message);
    return getFallbackPrompt(commenterRole, platform);
  }
}

/**
 * Call Claude API
 */
function callClaudeAPI(apiKey, systemPrompt, userPrompt) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      model: 'claude-3-5-haiku-20241022',
      max_tokens: 350,
      system: systemPrompt,
      messages: [
        { role: 'user', content: userPrompt }
      ]
    });

    const options = {
      hostname: ANTHROPIC_API_URL,
      port: 443,
      path: '/v1/messages',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'Content-Length': Buffer.byteLength(data)
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        if (res.statusCode !== 200) {
          reject(new Error(`API returned ${res.statusCode}: ${body}`));
          return;
        }
        try {
          const json = JSON.parse(body);
          const text = json.content?.[0]?.text || '';
          resolve(text);
        } catch (e) {
          reject(new Error('Failed to parse API response'));
        }
      });
    });

    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

/**
 * Fallback prompts - simple, authentic, no fabrication
 */
function getFallbackPrompt(role, platform) {
  const prompts = {
    'CEO': `1. "The 98.8% stat still catches people off guard. Most assume their IdP handles this."

2. "This is why we built what we built. The math just doesn't work any other way."`,

    'CCO': `1. "This pattern is remarkably consistent across company sizes. The gap is real."

2. "The before/after on operational burden is always the eye-opener."`,

    'Marketing': `1. "The community feedback on this is intense - clearly strikes a nerve."

2. "57% have no SCIM at any price. That number still surprises people."`,

    'Sales': `1. "The spreadsheet-and-prayer approach is more common than anyone admits publicly."

2. "The ROI math on this is usually pretty straightforward once you run the numbers."`,

    'Engineering': `1. "The 'just use the API' response from vendors is basically 'build your own SCIM.'"

2. "Browser automation that mimics human actions - very different reliability profile than brittle API integrations."`,

    'Customer Success': `1. "The discovery process is always illuminating. Most teams don't realize the scope until they see it."

2. "Team morale angle is underrated. Nobody signed up to do manual data entry."`,

    'Product Manager': `1. "The 80/20 split is real - IdPs handle the easy 80%, the last 20% is where pain concentrates."

2. "User research on this was eye-opening. The workarounds people build are creative but unsustainable."`,

    'QA': `1. "Testing access control edge cases is where you find the scary stuff - orphaned accounts, permission drift."

2. "Reliability requirements here are non-negotiable. Silent failures = security problems."`,

    'Design': `1. "The UX of most admin consoles is rough. IT teams deserve better tools."

2. "Information architecture matters - surfacing the right data at the right time is half the battle."`
  };

  return prompts[role] || `1. "This matches the pattern we see across the industry."

2. "The manual work adds up faster than people expect."`;
}

/**
 * Generate prompts for multiple commenters in a SINGLE API call
 * This ensures comments are unique and don't repeat phrases across commenters
 */
async function generateBatchPrompts({ postContent, platform, authorName, commenters }) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const prompts = new Map();

  if (!apiKey || commenters.length === 0) {
    console.log('[PromptGenerator] Using FALLBACK prompts (no API key or no commenters)');
    // Fallback to individual prompts
    for (const commenter of commenters) {
      prompts.set(commenter.slack_id, getFallbackPrompt(commenter.role, platform));
    }
    return prompts;
  }

  const commenterList = commenters.map(c => `- ${c.name} (${c.role})`).join('\n');

  const systemPrompt = `You generate LinkedIn/X comment drafts for multiple Stitchflow employees supporting a colleague's post.

CRITICAL RULES:
1. NEVER make up numbers, statistics, or data points
2. NEVER fabricate conversations ("just talked to a customer who...")
3. NEVER claim specific deals, meetings, or interactions that didn't happen
4. Use ONLY the verified data provided below, or speak in general patterns
5. Sound like a real human, not a marketing bot
6. Keep it simple - 1-2 sentences max per option
7. Be conversational, not corporate
8. IMPORTANT: Each person's comments must be COMPLETELY DIFFERENT - no repeated phrases, stats, or angles across people

${KNOWLEDGE_BASE}

WHAT WORKS:
- Validating the pattern: "This matches what we see across the industry"
- Citing real stats: "The 98.8% number still surprises people"
- Asking genuine questions: "Curious how others are handling this"
- Adding perspective from their role (without fake specifics)
- Referencing community sentiment (paraphrased)

WHAT DOESN'T WORK:
- "Just had a conversation with..." (fake)
- "Helped a customer last week who..." (fake unless true)
- Made up dollar amounts or percentages
- Corporate jargon (leverage, synergy, unlock)
- Sycophantic praise
- Starting with the author's name
- REPEATING THE SAME PHRASES OR ANGLES ACROSS DIFFERENT PEOPLE

OUTPUT FORMAT:
For each person, output their name followed by 2 comment options. Keep them distinct from other people's comments.`;

  const postSection = postContent
    ? `\n\nTHE POST CONTENT (comments should relate to THIS specific post):\n---\n${postContent.substring(0, 1500)}\n---\n`
    : '\n(No post content available - generate general comments about identity/provisioning)\n';

  const userPrompt = `Post author: ${authorName} (Stitchflow ${authorName === 'Jay' ? 'CEO' : authorName === 'Shankar' ? 'CCO' : 'team'})
Platform: ${platform === 'linkedin' ? 'LinkedIn' : 'X'}
${postSection}
Generate unique comments for these Stitchflow team members:
${commenterList}

IMPORTANT:
- Comments must DIRECTLY relate to the post content above
- Each person's comments must be completely different from everyone else's
- No repeated phrases or angles

Format as:
[Name]:
1. "comment one"
2. "comment two"`;

  try {
    const response = await callClaudeAPI(apiKey, systemPrompt, userPrompt);

    // Parse the response to extract each person's comments
    const lines = response.split('\n');
    let currentPerson = null;
    let currentComments = [];

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;

      // Check if this is a person header (handles "Jay:" or "Jay (CEO):" formats)
      const personMatch = trimmed.match(/^([A-Za-z]+)(?:\s*\([^)]+\))?:/);
      if (personMatch) {
        // Save previous person's comments
        if (currentPerson) {
          const commenter = commenters.find(c => c.name.toLowerCase() === currentPerson.toLowerCase());
          if (commenter) {
            prompts.set(commenter.slack_id, currentComments.join('\n\n'));
          }
        }
        currentPerson = personMatch[1];
        currentComments = [];
      } else if (trimmed.match(/^[0-9]+\./)) {
        // This is a numbered comment
        currentComments.push(trimmed);
      }
    }

    // Save last person's comments
    if (currentPerson) {
      const commenter = commenters.find(c => c.name.toLowerCase() === currentPerson.toLowerCase());
      if (commenter) {
        prompts.set(commenter.slack_id, currentComments.join('\n\n'));
      }
    }

    // Fill in any missing with fallbacks
    for (const commenter of commenters) {
      if (!prompts.has(commenter.slack_id)) {
        prompts.set(commenter.slack_id, getFallbackPrompt(commenter.role, platform));
      }
    }

    return prompts;
  } catch (error) {
    console.error('[PromptGenerator] Batch API error:', error.message);
    // Fallback to individual prompts
    for (const commenter of commenters) {
      prompts.set(commenter.slack_id, getFallbackPrompt(commenter.role, platform));
    }
    return prompts;
  }
}

module.exports = {
  generateCommentPrompt,
  generateBatchPrompts,
  getFallbackPrompt
};
