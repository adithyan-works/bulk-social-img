# Session Context - Social Writer Project

**Last Updated:** January 29, 2026
**Status:** All CSVs verified clean and ready in TO_SCHEDULE/ (250 posts across 7 accounts)

---

## Core Principle: Content Consistency

**All content across all accounts (Jay, Shankar, Company, Jayanth, Valli) must be consistent.**

This means:
- Same statistics (all from `5-proof/key-statistics.md`)
- Same messaging framework (two villains: SCIM Tax + Provisioning Hell)
- Same verified data (721 apps, $12K/app, 101 hours)
- Same voice patterns (empathetic to IT, angry at vendors)
- Same app examples (well-known apps with verified data only)

The voices differ (Jay = provocative, Shankar = empathetic, Company = factual), but the underlying data and messaging is IDENTICAL.

---

## Project Summary

Building a social media content engine for Stitchflow that generates LinkedIn and Twitter/X content for:
- Jay (CEO) - LinkedIn + Twitter
- Shankar (CCO) - LinkedIn (Twitter backlogged)
- Company accounts - LinkedIn + Twitter
- Jayanth - LinkedIn (COMPLETE)
- Valli - LinkedIn (COMPLETE)

---

## Completed Work

### Content Created

#### Jay's LinkedIn - VERSION HISTORY
| File | Posts | Description | @StitchflowHQ Tags | Status |
|------|-------|-------------|-------------------|--------|
| `all-weeks-combined.md` | 43 | Original version | NO | Archive |
| `all-weeks-combined-v2.md` | 37 | Softer Stitchflow mentions | YES (4 tags) | **CHOSEN** |
| `all-weeks-combined-v3.md` | 41 | With technical/explainer posts | NO | Archive |
| `jay-linkedin-batch-01.md` | 6 | Small test batch | YES (5 tags) | Archive |

**DECISION MADE:** Using V2 (softer Stitchflow mentions, 37 posts, 4 @StitchflowHQ tags)

#### Other Content
| Item | Location | Posts | Status | Tags |
|------|----------|-------|--------|------|
| Jay's Twitter (2x daily) | `jay-twitter-combined-2x-daily.md` | 74 | **READY** | YES (8x @stitchflowHQ) |
| Shankar's LinkedIn | `shankar-weeks-combined.md` | 19 | **READY** | YES (16x @StitchflowHQ) |
| Company LinkedIn | `company-linkedin-6-weeks.md` | 42 | **READY** | N/A (company account) |
| Company Twitter | `company-twitter-6-weeks.md` | 42 | **READY** | N/A (company account) |
| Jayanth's LinkedIn | `jayanth-linkedin-6-weeks.md` | 18 | **READY** | NO (field reporter voice) |
| Valli's LinkedIn | `valli-linkedin-6-weeks.md` | 18 | **READY** | NO (field reporter voice) |
| Jay's alternate Twitter | `jay-twitter-alternate-2x-daily.md` | - | Backup | - |

**Total content files: 250 posts across 7 accounts**

#### Jayanth & Valli - Field Reporter Voice
Both use the same "field reporter from IT trenches" persona:
- Pattern observation format (not fabricated stories)
- "A pattern I keep seeing..." / "A question I ask on every call..."
- Slightly sarcastic, humble confidence, direct
- No founder/CEO energy, no thought leader cliches

**Differentiation:**
| | Jayanth | Valli |
|---|---------|-------|
| Data emphasis | Cost/hours ($12K, 101 hours) | Gap/coverage (98.8%, 295 gaps) |
| Vendor examples | GitHub, HubSpot, Figma, 1Password | Salesforce, Slack, Zendesk, Linear |
| Persona tilt | IT Managers, Systems Engineers | Security/Compliance, IT Directors |
| Time | 9:30 AM ET | 10:30 AM ET |

### Buffer CSVs Generated
All CSVs in `TO_SCHEDULE/` folder, ready for bulk upload:

| File | Posts | Schedule | Time (ET) | Source | Status |
|------|-------|----------|-----------|--------|--------|
| jay-linkedin.csv | 37 | Jan 20 - Feb 25 | 9:00 AM | all-weeks-combined-v2.md | ✓ Ready |
| jay-twitter.csv | 74 | Jan 20 - Feb 25 | 8:00 AM / 12:30 PM | jay-twitter-combined-2x-daily.md | ✓ Ready |
| company-linkedin.csv | 42 | Jan 20 - Mar 2 | 9:00 AM | company-linkedin-6-weeks.md | ✓ Ready |
| company-twitter.csv | 42 | Jan 20 - Mar 2 | 9:00 AM | company-twitter-6-weeks.md | ✓ Ready |
| shankar-linkedin.csv | 19 | Jan 20 - Feb 7 | 10:00 AM | shankar-weeks-combined.md | ✓ Ready |
| jayanth-linkedin.csv | 18 | Jan 30 - Feb 16 | 9:30 AM | jayanth-linkedin-6-weeks.md | ✓ Ready |
| valli-linkedin.csv | 18 | Jan 30 - Feb 16 | 10:30 AM | valli-linkedin-6-weeks.md | ✓ Ready |

**Total: 250 posts ready for scheduling**

**All times are Eastern Time (ET / America/New_York)**

### Social Media Handles
- **Twitter/X:** @stitchflowHQ (https://x.com/stitchflowHQ)
- **LinkedIn:** @StitchflowHQ (linkedin.com/company/stitchflowhq/)

### Tagging Complete
All personal account content tags the company:
- Jay's Twitter: 8x `@stitchflowHQ`
- Jay's LinkedIn: 5x `@StitchflowHQ`
- Shankar's LinkedIn: 16x `@StitchflowHQ`

### Infrastructure Built
| Item | Location | Status |
|------|----------|--------|
| CSV export script | `buffer/src/export-csv.js` | Complete |
| Main README | `README.md` | Complete |
| CSV README | `TO_SCHEDULE/README.md` | Complete |
| Jay persona | `config/personalities/jay-ceo.md` | Complete |
| Shankar persona | `config/personalities/shankar-cco.md` | Complete |
| Jayanth persona | `config/personalities/jayanth.md` | Complete |
| Valli persona | `config/personalities/valli.md` | Complete |
| Content templates | `templates/` | Complete |
| CLAUDE.md with all rules | `CLAUDE.md` | Complete |

### Skills Created (Claudeception)
| Skill | Location | Purpose |
|-------|----------|---------|
| supervised-content-generation | `~/.claude/skills/supervised-content-generation/` | Always plan first, read sources, work step by step |
| company-content-product-integration | `~/.claude/skills/company-content-product-integration/` | 70/30 rule for Stitchflow mentions in company content |

---

## Pending Work

### Immediate Next Steps
1. **Upload CSVs to Buffer** - All 7 CSV files ready in TO_SCHEDULE/
2. **Build notification system** - Ping team to engage after posts go live

### Content Backlog
3. **Shankar's Twitter content** - Backlogged (user request)
4. **Jayanth's Twitter content** - Not yet created
5. **Valli's Twitter content** - Not yet created

---

## Key Learnings (Hard-Won)

These mistakes were made and corrected - don't repeat them:

### Content Rules
1. **HR systems** - You provision FROM them (Gusto, ADP, BambooHR), not TO them. They're the source of truth.
2. **Notion SSO/SCIM** - Do NOT share infrastructure. Don't conflate them.
3. **70/30 split** - IdP handles 70%, Stitchflow handles 30%. NOT 80/20.
4. **App selection** - Only mention apps people actually know and care about. No obscure tools.
5. **Verify all claims** - Never assume SCIM/SSO facts. Check `5-proof/key-statistics.md`.
6. **Community quotes are gold** - Use actual quotes from `community-feedback.md` in blog-writer repo.

### Process Rules
7. **Always plan first** - Never generate large batches without approval. Present plan → get approval → execute step by step.
8. **Read ALL source files** - Every time generating content, read ALL files in blog-writer, not just key-statistics.md.
9. **Read app-specific files** - The 721 app SCIM reports in `4-data/app-scim-database/` have unique insights not in summaries (EMU migration traps, SSO-before-SCIM requirements, Datadog Entra freeze, Linear 20x pricing, etc.)
10. **Pattern observations > fabricated stories** - Don't make up specific anecdotes ("Had a call yesterday, he said X"). Use pattern framing: "A pattern I keep seeing..." / "One of the most common things I hear..."

### Company Content Rules
9. **Confident but not mechanical** - Company accounts should mention Stitchflow where it adds value, not formulaically in every post.
10. **70/30 product mentions** - ~70% of company posts should connect to product naturally, ~30% can let powerful data stand alone.
11. **Don't bolt on** - If a Stitchflow mention feels forced, cut it. The data is sometimes the punchline.

### Tagging Rules
12. **Personal accounts tag company** - Jay and Shankar posts should tag @stitchflowHQ / @StitchflowHQ
13. **Company accounts don't self-tag** - Company posts don't need to tag themselves

### Buffer/Scheduling
14. **Buffer API deprecated** - Public API no longer available for new apps; use CSV bulk upload instead
15. **Timezone matters** - All CSVs use Eastern Time; Buffer interprets based on channel timezone setting
16. **Strip markdown** - LinkedIn/Twitter don't render markdown; CSV export strips **bold**, tables, etc.
17. **Verify last post** - Parser can include metadata if not stopped at `## Summary`; always check last post of each CSV

---

## Content Library (COMPREHENSIVE)

**CRITICAL:** All content across accounts (Jay, Shankar, Company) must be consistent with this library. Every post should feel like it comes from the same company with the same data, same voice, same messaging.

### Source Repository
`~/code/blog-writer/` - The master content library

---

### 1-PRODUCT/ (Technical Foundation)

| File | Use For |
|------|---------|
| `platform-one-pager.md` | Quick platform overview |
| `hitl-whitepaper.md` | Human-in-the-loop differentiator |
| `scim-one-pager.md` | SCIM technical context |
| `security-whitepaper.md` | Security architecture (don't over-explain) |
| `technical-whitepaper.md` | How browser automation works |

**When to use:** Deep-dive technical posts, responding to "how does it work" questions

---

### 2-POSITIONING/ (Core Messaging Bible)

**`golden-messaging.md` (1155 lines) - THE SINGLE SOURCE OF TRUTH**

Contains:
- **One-liner:** "Stitchflow delivers SCIM-level provisioning through resilient browser automation, backed by 24/7 human in the loop. <$5K/app/year."
- **Two Villains Framework:**
  - SCIM Tax (42% of apps) - Vendors lock SCIM behind 2-5x tier upgrades
  - Provisioning Hell (57% of apps) - No SCIM option at any price
- **Two Angles:**
  - SCIM Tax → IT Leadership (cost/budget focus)
  - Provisioning Hell → Systems Engineers (operational drudgery)
- **10 Fine-Grained Personas** with LinkedIn profile examples
- **Competitive Positioning** vs every alternative
- **Official Blurbs** (10-word to 150-word versions)

**When to use:** EVERY content generation session. Read this first.

---

### 3-POV/ (Editorial Voice)

**`content-pillars.md` (260 lines) - 6 Editorial Pillars**

| Pillar | Focus | When to Use |
|--------|-------|-------------|
| SCIM Tax | Vendor paywalling | Cost/budget conversations |
| Identity Automation Gap | IdP investment failure | "Why didn't Okta solve this?" |
| SaaS Visibility Gap | Can't see 30% of stack | Discovery, shadow IT |
| Imperfect World | Built for IT reality | Validation posts |
| No SCIM | 57% have no option | "Can't buy what doesn't exist" |
| Cost of Manual | $12K/app, burnout | ROI, team relief |

**`writing-style-guide.md` (418 lines) - Voice & Tone Rules**

**DO:**
- "Ransom economics," "SCIM Tax," "paywalled"
- Concrete specifics: "20 browser tabs open 24/7"
- Confident declarative voice
- Empathetic to IT, angry at vendors

**DON'T:**
- Em-dashes (use regular dashes)
- "Unlock," "streamline," "cutting-edge"
- LLM-isms: "Let's dive in," "It's worth noting"
- Hedge words: "might," "could potentially"
- Corporate jargon: "leverage," "synergy"

**`blog-templates.md` (377 lines)** - Templates for longer content

---

### 4-DATA/ (App Database)

**`app-scim-database-summary.md` (398 lines)**

721 apps analyzed:
- 411 (57%) - No SCIM at any price
- 301 (42%) - SCIM paywalled behind upgrades
- 9 (1.2%) - SCIM on base tier

**The 9 Accessible Apps:** 15Five, HiBob, Ramp, AWS IAM, Tableau, Netskope, Klaviyo, NinjaRMM, Meta Ads

**Category breakdowns, pricing multipliers, worst offenders by category**

---

### 5-PROOF/ (Data & Social Proof) - READ ALL OF THESE

**`key-statistics.md` (483 lines) - SINGLE SOURCE OF TRUTH FOR STATS**

| Stat | Value | Context |
|------|-------|---------|
| Apps analyzed | 721 | Full database |
| No SCIM | 57% (411) | Can't buy automation |
| SCIM paywalled | 42% (301) | Enterprise-only |
| SCIM accessible | 1.2% (9) | The exceptions |
| Cost per app | $12K/year | At 500 employees |
| IT hours per app | 101/year | 2.5 weeks FTE |
| Identity gaps avg | 295 | Per organization |
| Worst case exposure | $1.34M | Retail company |

**Scaling guide:**
- 250 employees: ~$6K/app
- 500 employees: ~$12K/app
- 1,000 employees: ~$24K/app

**SCIM Tax Multipliers:**
- GitHub: 5.25x ($4 → $21)
- HubSpot: 4.0x
- Figma: 3.4x
- Dropbox: 3-5x
- Slack: 2.2x (+ permanent lock-in)

---

**`community-feedback.md` (200+ lines) - 714 Real Quotes**

From Reddit, HN, LinkedIn, Spiceworks, Slack, vendor communities.

**Top Themes:**
1. "Enterprise Upgrade = Extortion" (40+ appearances)
2. "Still Doing Manual Work in 2026" (50+)
3. "Ex-Employees Still Have Access" (35+)
4. "Built Internal Tool Just to Track This" (40+)
5. "The Math Doesn't Work" (15+)

**Gold quotes:**
- "We built an entire internal tool just to track who has Figma access"
- "Our auditor asked how we manage access. I showed them our spreadsheet. They were not impressed."
- "We ran the numbers on upgrading to Enterprise. For what we'd pay in a year, we could hire a part-time IT person."

---

**`customer-quotes.md` (220 lines) - Voice Patterns**

Organized by use case:
- Time savings: "4 hours now takes 4 minutes"
- SCIM Tax frustration: "Slack wanted $12K more for SCIM"
- Discovery: "47 people with Salesforce access who left months ago"
- Audit/compliance: "Auditor asked for proof. I pulled report in 30 seconds."
- Team relief: "My team finally stopped dreading Mondays"

---

**`core-insights.md` (308 lines) - 110 Ready-Made Angles**

| Category | Insights | Example |
|----------|----------|---------|
| SCIM Tax | 11 | "Slack: upgrade to keep your tier. Forever." |
| Hidden Cost | 10 | "Salesforce costs $26K/year to manage manually" |
| IdP Reality | 9 | "You bought Okta. Manual work persists." |
| 55% Without SCIM | 8 | "QuickBooks, Gusto, ADP - leaders with no SCIM" |
| PLG Original Sin | 7 | "Figma beat Adobe, Slack beat email - IT cleans up" |
| Sales Stack Risk | 7 | "25-35% turnover + CRM access = dangerous" |
| DevOps & AI | 7 | "ChatGPT on compliance cleanup lists" |
| IT Experience | 7 | "Human API bridging HR and vendors" |
| Counterintuitive | 9 | "Partial SCIM worse than no SCIM" |

**Use these as starting points for posts.**

---

### Consistency Principles

**All accounts share:**
1. Same statistics (always from key-statistics.md)
2. Same villains (SCIM Tax + Provisioning Hell)
3. Same voice patterns (empathetic to IT, angry at vendors)
4. Same app examples (well-known apps only)
5. Same pricing data (verified multipliers only)

**Voice differentiation:**
- **Jay:** Provocative, strategic, calls out vendors directly
- **Shankar:** Empathetic, operational, customer stories
- **Company:** Factual, data-forward, confident about solution
- **Jayanth:** Field reporter, pattern observations, cost/hours focus
- **Valli:** Field reporter, pattern observations, gap/compliance focus

**But the underlying data and messaging is IDENTICAL across all accounts.**

---

## Key Stats to Use

- 552 apps analyzed
- 55% have no SCIM at any price
- 43% lock SCIM behind enterprise
- Only 7 apps (1.3%) include SCIM on base tier
- $12K per app per year (manual provisioning cost)
- 101 hours IT time per app per year
- 295 identity gaps per organization (average)
- 70/30 IdP coverage split
- Worst case: $1.34M exposure, 1,008 identity gaps, 8,895 IT hours/year

Pricing multipliers:
- GitHub: 5.25x
- HubSpot: 4.0x
- Figma: 3.4x
- Slack: 2.2x

---

## Posting Schedule

**All times Eastern Time (ET)**

| Account | Platform | Time (ET) | IST Equivalent |
|---------|----------|-----------|----------------|
| Jay | Twitter AM | 8:00 AM | 6:30 PM |
| Company | LinkedIn | 9:00 AM | 7:30 PM |
| Company | Twitter | 9:00 AM | 7:30 PM |
| Jay | LinkedIn | 9:00 AM | 7:30 PM |
| Jayanth | LinkedIn | 9:30 AM | 8:00 PM |
| Shankar | LinkedIn | 10:00 AM | 8:30 PM |
| Valli | LinkedIn | 10:30 AM | 9:00 PM |
| Jay | Twitter PM | 12:30 PM | 11:00 PM |

Rationale: US morning = India evening, so team can engage immediately.

---

## Twitter Content Strategy

**Format:** 2x daily
- AM post: Insight tweet (credibility builder, minimal product mention)
- PM post: Calendar post (data-driven, product connection)

**Threads:** One per week (Monday), 4-5 tweets, final tweet tags @stitchflowHQ

---

## Company Content Strategy

**Voice:** Factual, punchy, confident about solution
**Frequency:** 1x daily on each platform (LinkedIn + Twitter)
**Product mentions:** ~70% of posts (where natural), ~30% pure data

**6-Week Themes:**
1. Database Launch - The 552 app analysis
2. Cost Reality - $12K/app, worst cases
3. App-Specific Facts - Figma, GitHub, Slack, etc.
4. Customer Patterns - 295 gaps, IT quotes
5. PLG & Architecture - How we got here
6. How Stitchflow Works - Browser automation, HITL, pricing

---

## User Preferences

- **Always plan first** - Don't run off and build things unsupervised
- **Step by step** - Work incrementally, check in after each step
- **Direct feedback** - User gives inline edits, expects them applied exactly
- **Verify facts** - User caught multiple incorrect claims; now requires verification
- **Read everything** - Every content generation should start by reading ALL source files
- **Document file versions** - When multiple versions exist, document what each is and why
- **Update SESSION-CONTEXT.md** - Keep this file current after every significant change
- **Don't push without verification** - Verify files are correct before committing/pushing
- **Check for @tags** - Verify LinkedIn (@StitchflowHQ) and Twitter (@stitchflowHQ) tags before generating CSVs
- **Verify CSV content** - Check last post of each CSV for metadata garbage before committing
- **Parser stops at ## Summary** - Markdown files use `## Summary` to mark end of real content

---

## Team Engagement System (To Build)

After scheduling tool is decided, build notification system:
- Ping team members when posts go live
- Personalized engagement suggestions based on role
- Rotation to avoid pod detection
- Staggered timing (not all at once)

See `CLAUDE.md` for full team amplification rules.

---

*This file exists to preserve context across sessions.*
