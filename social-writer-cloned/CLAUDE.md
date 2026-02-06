# CLAUDE.md - Social Writer Agent Instructions

This file contains rules, patterns, and guidelines for generating social media content for Stitchflow.

---

## Project Overview

This repo generates LinkedIn and Twitter/X content for Stitchflow, leveraging:
- **blog-writer repo** (`~/code/blog-writer/`) - Content library, messaging, writing style
- **company-apps-list repo** (`~/code/company-apps-list/`) - ABM data, personas, targeting

---

## CRITICAL: Always Plan First, Then Execute

**Never run off and generate content or build features without explicit approval.**

### The Workflow

1. **Present the plan** - Before doing any work, explain:
   - What you're going to do
   - How you're going to do it
   - What the output will look like
   - Any decisions or tradeoffs

2. **Get approval** - Wait for explicit "go ahead" or feedback

3. **Execute step by step** - Work incrementally, checking in after each step

4. **Review together** - Show output for review before moving on

### Why This Matters

- You have made mistakes (fabricated stories, repeated apps, missing context)
- Large unsupervised batches create rework
- The user knows their business better than you do
- Iteration > perfection on first try

### What NOT To Do

- Generate 42 tweets without review
- Build integrations without testing together
- Assume you know what's right
- Batch up work and present it as "done"

---

## Content Sources (Read-Only)

Before generating content, always thoroughly read these repos:

### From blog-writer:
- `2-positioning/golden-messaging.md` - Personas, competitors, value props
- `3-pov/content-pillars.md` - 6 content themes + manifesto
- `3-pov/writing-style-guide.md` - Tone, language patterns, LLM-isms to avoid
- `5-proof/key-statistics.md` - **SINGLE SOURCE OF TRUTH for all stats**
- `5-proof/customer-quotes.md` - 30 ready-to-use quotes
- `5-proof/community-feedback.md` - 714 organic quotes from Reddit, HN, etc.
- `blogs/published/` - 40 blogs for content repurposing

### From company-apps-list:
- Persona data for targeting
- Trigger hooks for timely angles

---

## Writing Style Rules

### Voice
- **Direct and practical** - No fluff, get to the point
- **Provocative but professional** - Call out vendor practices without snark
- **Empathetic to IT** - Validate frustration, acknowledge messy reality
- **Anti-corporate** - Plain language, avoid jargon
- **Confident** - We have data and solutions

### Language DO's
- "Ransom economics," "SCIM Tax," "paywalled," "fraction of the cost"
- "20 browser tabs open 24/7," "master CSV you know is out of date"
- "We don't shame your spreadsheets - we automate them"
- Concrete specifics: "101 hours" not "lots of time"; "Figma 3.4x" not "expensive"

### Language DON'Ts
- Em-dashes (use regular dashes or restructure)
- "Unlock," "streamline," "cutting-edge," "revolutionary"
- LLM-isms: "Here's the uncomfortable truth," "Let's dive in," "It's worth noting"
- Passive voice when active is clearer
- Hedging: "might," "could potentially," "possibly"
- Corporate jargon: "leverage," "synergy," "robust solution"
- Listing table-stakes security features (SOC 2, AES-256, isolated containers) - these are expected, not differentiators
- Straw-man comparisons ("This isn't RPA on a laptop") - nobody was thinking that
- Over-explaining security architecture (VPC, IAM, audit trails) - sounds like reciting a compliance checklist

---

## Format Diversity Rules (CRITICAL - January 2026)

**The #1 content generation mistake: Every post using the same structure.**

### Banned Repetitive Openers

NEVER start posts with these patterns:
- "A pattern I keep seeing..."
- "A number that keeps coming up..."
- "A theme in my conversations..."
- "Something I've noticed..."
- "A recurring theme..."
- "A question that comes up..."
- "Heard this on a call..."
- "Every IT team I talk to..."
- Any variation of "I keep hearing/seeing/noticing X"

### Required Format Mix (for any batch of 6+ posts)

Each batch MUST include multiple formats:

1. **Provocative Question** - Start with a question that challenges assumptions
2. **Hot Take / Unpopular Opinion** - Make a bold claim, then back it up
3. **Myth Busting** - "Everyone thinks X. Actually, Y."
4. **Data Bomb** - Drop a stat. Let it sit. No explanation.
5. **Story (Vivid)** - Start in action, not "I talked to someone who..."
6. **Direct Challenge** - Challenge the reader directly
7. **Comparison/Contrast** - Side-by-side reality check
8. **Industry Observation** - Zoom out to the ecosystem

### Distribution for 18-post batch

- 3 Provocative Questions
- 3 Data Bombs
- 3 Myth Busters
- 3 Hot Takes
- 2 Direct Challenges
- 2 Stories (vivid, no "I heard" framing)
- 2 Industry Observations

**If every post sounds like "field reporter observing patterns from calls," the content has failed.**

---

## Platform Rules (Updated January 2026)

### LinkedIn

**Golden Window: 30-90 minutes**
- Algorithm tests with small audience first
- Comments from industry experts = 5-7x more weight
- Dwell time critical: 61+ seconds = 15.6% engagement vs 1.2% for quick skims

**Format Performance (Ranked):**
1. Multi-image (up to 9) = 6.60% engagement
2. PDF Carousels = 5.85% (8-10 slides, 25-50 words per slide)
3. Native Video = 5.60% (30-90 sec, vertical, CAPTIONS REQUIRED)
4. Text + Image = ~4%
5. External Link = 25-40% PENALTY

**Carousel Rules:**
- First slide = scroll-stopping hook (large font, high contrast)
- Last slide = question to spark conversation
- 1080x1080 pixels, under 100MB

**Links Strategy:**
- Deliver VALUE FIRST, then link at END
- Multiple links (3 resources) = 20% better than single link
- "Link in comments" hack is NOW DISCOURAGED
- If post gets strong early engagement (10+ in first 30 min), link penalty is minimal (~2%)

**Hashtags:**
- Optimal: 3-5 hashtags (at END of post)
- <2 = hurts reach
- >5 = triggers spam signals (68% reach reduction)

**Cadence:**
- Quality accounts: 3-4 posts/week, 48-72 hours apart
- Back-to-back same day = ~20% penalty to both
- Best days: Tuesday, Wednesday, Thursday (8-10 AM)
- Worst days: Saturday, Sunday

**AI Content Detection (REAL):**
- AI-patterned posts = ~30% less reach, 55% less engagement
- Use AI for drafts, heavily edit with personal voice
- Add specific experiences, personal anecdotes, non-generic tone

**What to Avoid:**
- Engagement bait phrases ("Comment YES if you agree") - explicitly detected
- More than 5 hashtags
- Tagging irrelevant people
- Generic comments from team ("Great post!")
- Daily low-quality posting (3 excellent > 7 mediocre)
- Pure AI content without human fingerprints

### Twitter/X

**CRITICAL: X Premium is MANDATORY**
- Non-Premium + links = ZERO median engagement (since March 2025)
- Premium = ~10x reach of free accounts
- Minimum: $8/month for key content creators

**Engagement Point System (How Algorithm Weights):**
- Reply author engages with: +75 points (150x a like!)
- User replies: +13.5 points
- Profile clicks: +12 points
- Likes: +0.5 points (baseline)
- **Takeaway:** Optimize for conversation, not likes

**Critical Window: 5-30 minutes** (faster than LinkedIn)

**Format:**
- Threads = 54% more engagement, 63% more impressions
- Optimal thread: 5-15 tweets
- Native video = ~10x engagement vs text
- 1-2 hashtags maximum (mid-tweet placement = 28% better)

**Links:**
- Without Premium: Links = invisible
- With Premium: Put in final tweet or reply
- Include compelling description + image

**What to Avoid:**
- Posting links without Premium
- Heavy hashtag use
- Only posting without engaging (triggers "engagement debt" suppression)
- Excessive quantity

---

## Statistics - ALWAYS USE EXACT NUMBERS

**Never estimate or make up stats. Always pull from `5-proof/key-statistics.md`.**

Key stats to use:
- 552 apps analyzed
- 98.7% of apps block automated provisioning
- Only 7 apps (1.3%) include SCIM without enterprise upgrade
- $12K per app per year (manual provisioning cost)
- 101 hours of IT time per app per year
- 295 identity gaps per organization (average)

Pricing multipliers:
- GitHub: 5.25x
- HubSpot: 4.0x
- Figma: 3.4x
- Dropbox: 3-5x
- Slack: 2.2x

---

## Author Personalities

### Jay (CEO)
- Voice: Strategic, big-picture, provocative thought leadership
- Primary platform: LinkedIn
- Cadence: 3-4 posts/week (48-72hr spacing)

### Shankar (CCO)
- Voice: Customer stories, operational insights, empathy
- Primary platform: LinkedIn
- Cadence: 3-4 posts/week (48-72hr spacing)
- **Tone:** Validating, warm but direct, "we've seen this before"
- **Angle:** Team relief, capacity freed, before/after stories
- **Energy:** "Finally, things can be normal" (vs Jay's "this is outrageous")
- **Focus:** The human cost of manual work, team morale/retention, operational patterns
- **Data lens:** Translates stats to human terms ("101 hours = 2.5 weeks of full-time work")
- **Stitchflow framing:** "Free your team" not "skip the ransom"
- **Key themes:**
  - The drudgery tax (morale, retention, team happiness)
  - Before/after operational wins
  - Customer patterns ("across 27 organizations...")
  - The 80/20 split (IdP handles 80%, Stitchflow handles the other 20%)
  - Confidence in compliance (not fear of audit)
- **What Shankar does NOT do:**
  - Attack vendors (that's Jay's job)
  - Lead with pricing/budget (that's Jay's lens)
  - Use provocative language ("ransom," "tax")
  - Be angry - he validates and solves

### AE/SDR accounts (TBD)
- Voice: Prospect-focused, tactical, day-in-the-life
- Platforms: Both
- Cadence: 2-3 posts/week LinkedIn, 3-4 posts/week X

### Parody/Bot accounts (TBD)
- Voice: TBD
- Platforms: Both
- Cadence: Daily or near-daily (volume play)

---

## Content Mix Target

- 40% Pillar content (SCIM Tax, Identity Gap, Cost of Manual)
- 30% Engagement/conversation posts
- 20% Data/proof point posts
- 10% Product/solution posts (earned after building credibility)

---

## Team Amplification Rules

**WARNING: Pod Detection is REAL and OFFICIAL**
LinkedIn VP stated goal is making pods "entirely ineffective" (November 2025)

**Detection Patterns (AVOID):**
- Same people engaging on same posts in similar order
- All engagement within first 2-5 minutes
- Generic comments: "Great post!", "Nice!", "Agree!"
- Engagement from non-connections/irrelevant team members

**Approach: Slack Bot with Personalized DMs**
- Bot sends direct messages to team members (not a shared channel)
- Each DM includes: link, personalized suggested comment based on their role, periodic reminder
- Bot handles rotation to avoid same people engaging on every post
- See `slack-bot/` for implementation

**Safe Amplification:**
- Stagger engagement over 2-4 HOURS (not all at once)
- Require substantive comments with actual perspective
- Vary engagement types (some like, some comment, some share with thoughts)
- Only relevant team members engage (HR commenting on identity = suspicious)
- Author MUST reply to all comments (extends reach significantly)

**GOOD Comments:**
- "We've seen this with clients too - MFA fatigue is real"
- "I actually disagree with point 3, here's why..."
- "This reminds me of a project last quarter..."

**BAD Comments (trigger detection):**
- "Great post!"
- "So true!"
- "Agree 100%"
- Any identical/templated responses

---

## Output Locations

- `content/drafts/` - Generated content awaiting review
- `content/approved/` - Ready for scheduling
- `content/published/` - Archive of posted content
- `content/calendar/` - Weekly content calendars

---

## Rules Log

*Add new rules/patterns here as we discover them through iteration:*

### January 2026 (Deep Research Update)
- Golden window is 30-90 minutes (not 15)
- Dwell time is critical metric (61+ sec = 15.6% engagement)
- Comments from industry experts = 5-7x more weight
- Pod detection is official and aggressive
- X Premium is MANDATORY for any link posting
- AI content detection is real (~30% less reach)
- Personal profiles get 2.75x more impressions than company pages
- 894 impressions + 71 touchpoints needed for 1 MQL (up from 723/54)
- Post lifespan extended to 2-3 weeks for quality content
- Resource allocation: 65-75% LinkedIn, 15-20% X
- Slack bot approach for team amplification (personalized DMs with rotation)

### January 2026 (Technical Post Learnings)
- Technical/explainer posts should be SHORT - 3 sentences beats 3 paragraphs
- Don't list table-stakes security (SOC 2, AES-256) - just say "fully secure"
- Avoid straw-man comparisons to weak alternatives nobody was considering
- Show authentic forward-thinking ("maybe we can relax this in the future") over confident marketing claims
- Keep security architecture explanations minimal - VPC/IAM/audit details bore readers
- The core technical differentiators to explain: browser automation, deterministic (not AI), 24/7 human-in-the-loop, 99.5% uptime SLA
- Position Stitchflow as complementary to Okta Workflows (70/30 split), not competitive

### January 2026 (Twitter Content Learnings)
- **2x Daily Format:** AM post = insight (credibility builder), PM post = calendar post (product connection)
- **Insights vs Calendar:** Insights are standalone thought leadership; calendar posts tie to specific data/product
- **Verify all claims:** Never assume SCIM/SSO facts - check our actual data sources
- **App selection:** Only mention apps people care about (no obscure tools like Docebo)
- **HR systems:** You don't provision TO HR systems (Gusto, ADP, BambooHR) - they're the source of truth
- **Notion SSO/SCIM:** Does NOT use same infrastructure - don't conflate them
- **70/30 split:** IdP handles 70%, Stitchflow handles 30% (not 80/20)
- **Community quotes:** Use the actual quotes from community-feedback.md - they're gold
- **Worst case stats:** $1.34M exposure, 1,008 identity gaps, 8,895 IT hours/year (retail company)

### January 2026 (Format Diversity Fix)
- **The #1 content mistake:** Every post using the same "field reporter" structure (e.g., "A pattern I keep seeing...", "Heard this on a call...")
- **Banned openers:** Never start posts with "A pattern I keep seeing", "A number that keeps coming up", "A theme in my conversations", etc.
- **Required format mix:** For any batch of 6+ posts, use multiple formats:
  - Provocative Questions (challenge assumptions)
  - Hot Takes / Unpopular Opinions (bold claims)
  - Myth Busters (everyone thinks X, actually Y)
  - Data Bombs (drop a stat, let it sit)
  - Stories (vivid, start in action, no "I heard on a call")
  - Direct Challenges (challenge the reader)
  - Comparison/Contrast (side-by-side reality check)
  - Industry Observations (zoom out to ecosystem)
- **Distribution for 18 posts:** 3 questions, 3 data bombs, 3 myth busters, 3 hot takes, 2 challenges, 2 stories, 2 observations
- **Updated personality files:** jayanth.md and valli.md now have Format Diversity Rules (CRITICAL) section

### Post Approval Workflow (IMPORTANT)
When posts in `content/drafts/` are approved or updated:
1. **Regenerate CSVs** - Run the export-csv script for each changed file
2. **Commit BOTH** - The markdown file AND the CSV in `TO_SCHEDULE/`
3. **Push to GitHub** - Both files go to the repo
4. **Upload to Buffer** - Use Buffer's Bulk Upload feature

Example commands:
```bash
cd buffer
npm run export-csv -- --file ../content/drafts/jayanth-linkedin-6-weeks.md \
  -o ../TO_SCHEDULE/jayanth-linkedin.csv --start-date 2026-01-30 --time 09:30
npm run export-csv -- --file ../content/drafts/valli-linkedin-6-weeks.md \
  -o ../TO_SCHEDULE/valli-linkedin.csv --start-date 2026-01-30 --time 10:30
```

---

## Twitter Content Strategy

### Jay's Twitter - 2x Daily Format

**Schedule:**
- AM post: Insight tweet (credibility builder, minimal product mention)
- PM post: Calendar post (data-driven, product connection where natural)

**Content Sources:**
- `content/drafts/jay-twitter-combined-2x-daily.md` - Final combined calendar
- `content/drafts/jay-twitter-insights-sequence.md` - 46 standalone insights (8 themes)
- `content/drafts/jay-twitter-6-weeks.md` - Original calendar posts

**Insight Themes (46 tweets):**
| Theme | Count | Focus |
|-------|-------|-------|
| SCIM Tax | 7 | Vendor extraction, pricing markups |
| Hidden Cost | 6 | Manual work costs ($12K/app, 101 hours) |
| Okta Gap | 6 | What IdP doesn't solve |
| 55% Without SCIM | 5 | Apps with no automation at any price |
| PLG Original Sin | 5 | How IT inherits the governance mess |
| Sales Stack Risk | 4 | High-churn, high-risk data exposure |
| DevOps & AI | 4 | Shadow AI, code security gaps |
| Counterintuitive | 4 | Unexpected patterns in the data |
| IT Experience | 5 | Day-in-the-life validation |

**Thread Format:**
- One thread per week (Monday)
- 4-5 tweets per thread
- Final tweet has @Stitchflow mention + value prop

---

## Content Verification Rules

**NEVER make claims without verification:**

1. **App-specific SCIM/SSO claims** - Check actual data before stating
2. **Pricing multipliers** - Only use verified numbers from key-statistics.md
3. **IdP integration claims** - Don't assume which apps are/aren't in Okta catalog
4. **Technical architecture** - SSO and SCIM are separate systems, don't conflate

**Apps that work well in content:**
- Salesforce, Figma, GitHub, HubSpot, Slack (everyone knows them)
- QuickBooks, ADP, Gusto (finance/HR everyone uses)
- Datadog, Linear (dev tools with known pricing issues)

**Apps to avoid:**
- Obscure vertical software nobody knows
- Apps where we don't have verified data
- HR systems in provisioning context (you provision FROM them, not TO them)

**Real quotes to use (from community-feedback.md):**
- "We built an entire internal tool just to track who has Figma access" - Platform Engineer, Reddit
- "Our auditor asked how we manage [App] access. I showed them our spreadsheet. They were not impressed."
- "We ran the numbers on upgrading to Enterprise. For what we'd pay in a year, we could hire a part-time IT person."

---

## Buffer Integration

**Location:** `buffer/` directory

**Scripts:**
- `npm run list-profiles` - Get profile IDs for Twitter/LinkedIn
- `npm run preview` - Preview posts without scheduling
- `npm run schedule` - Schedule posts to Buffer queue

**Configuration:**
- Add `BUFFER_ACCESS_TOKEN` to `buffer/.env`
- Add profile IDs after running list-profiles

**Content Format:** Reads standard markdown format from drafts

---

## Research Sources

- `research/linkedin-algorithm-guide-2025.md` - James Hanzimanolis guide
- `research/deep-research-results.md` - Comprehensive January 2026 deep research (50+ sources)
- `research/deep-research-prompt.md` - Prompt used for deep research
