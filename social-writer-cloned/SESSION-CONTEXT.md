# Session Context - Social Writer Project

**Last Updated:** January 20, 2026
**Status:** All CSVs verified clean and ready in TO_SCHEDULE/

---

## Project Summary

Building a social media content engine for Stitchflow that generates LinkedIn and Twitter/X content for:
- Jay (CEO) - LinkedIn + Twitter
- Shankar (CCO) - LinkedIn (Twitter backlogged)
- Company accounts - LinkedIn + Twitter
- Jayanth + Valli - Pending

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
| Jay's alternate Twitter | `jay-twitter-alternate-2x-daily.md` | - | Backup | - |

**Total content files: 214 posts across 5 accounts**

### Buffer CSVs Generated
All CSVs in `TO_SCHEDULE/` folder, ready for bulk upload:

| File | Posts | Schedule | Time (ET) | Source | Status |
|------|-------|----------|-----------|--------|--------|
| jay-linkedin.csv | 37 | Jan 20 - Feb 25 | 9:00 AM | all-weeks-combined-v2.md | ✓ Ready |
| jay-twitter.csv | 74 | Jan 20 - Feb 25 | 8:00 AM / 12:30 PM | jay-twitter-combined-2x-daily.md | ✓ Ready |
| company-linkedin.csv | 42 | Jan 20 - Mar 2 | 9:00 AM | company-linkedin-6-weeks.md | ✓ Ready |
| company-twitter.csv | 42 | Jan 20 - Mar 2 | 9:00 AM | company-twitter-6-weeks.md | ✓ Ready |
| shankar-linkedin.csv | 19 | Jan 20 - Feb 7 | 10:00 AM | shankar-weeks-combined.md | ✓ Ready |

**Total: 214 posts ready for scheduling**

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
| Persona files | `config/personalities/` | Complete |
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
1. **Choose scheduling tool** - User deciding on tool (Buffer bulk upload or alternative)
2. **Schedule posts** - Upload CSVs to chosen tool
3. **Build notification system** - Ping team to engage after posts go live (after scheduling tool decided)

### Content Backlog
4. **Create Jayanth's content** (LinkedIn + Twitter) - Need voice/themes
5. **Create Valli's content** (LinkedIn + Twitter) - Need voice/themes
6. **Shankar's Twitter content** - Backlogged (user request)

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

## Content Sources (Read These)

From `~/code/blog-writer/`:
- `1-product/` - Product positioning, features, differentiators
- `4-data/app-scim-database-summary.md` - Full app database
- `5-proof/key-statistics.md` - SINGLE SOURCE OF TRUTH for all stats
- `5-proof/community-feedback.md` - 714 organic quotes
- `5-proof/customer-quotes.md` - 30 ready-to-use quotes
- `3-pov/writing-style-guide.md` - Tone and language
- `blogs/published/` - 40+ blogs for repurposing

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
| Shankar | LinkedIn | 10:00 AM | 8:30 PM |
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
