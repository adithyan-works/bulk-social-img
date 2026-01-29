# Stitchflow Social Media Content Engine - PRD

## Overview

Build an AI-powered social media content creation system that generates LinkedIn and Twitter/X posts for Stitchflow, leveraging the existing content library (blog-writer repo) and ABM contact data (company-apps-list repo).

---

## Goals

1. **Generate a steady stream of social content** for LinkedIn and Twitter/X
2. **Support multiple author personalities** (real team members + parody/bot accounts)
3. **Optimize for engagement/reach** leading to website visits and demo bookings
4. **Enable team amplification** of posts via coordinated engagement

---

## Content Foundation (Already Exists)

### From blog-writer repo:
- 40 published blogs with proven messaging
- 6 content pillars: SCIM Tax, Identity Automation Gap, SaaS Visibility Gap, Imperfect World, No SCIM, Cost of Manual
- 552-app SCIM database with cost data
- Key stats: $12K/app/year cost, 98.7% apps block automation, only 7 apps do SCIM right
- 30 customer quotes + 714 community feedback quotes
- Clear writing style: direct, provocative but professional, data-driven, anti-corporate

### From company-apps-list repo:
- 9,995 contacts across 755 companies
- 10 personas with buying authority mapping
- Identity Practitioners (7%) = highest-value audience
- 1,826 trigger hooks for personalized content angles
- Tech stack detection from 5,929 job postings

---

## Platform-Specific Best Practices (January 2026 Deep Research)

### LinkedIn (2026 Algorithm) - COMPREHENSIVE

**Resource Allocation:** 65-75% of social resources should go to LinkedIn (drives 80% of B2B leads)

#### The Algorithm Mechanics

**Golden Window: 30-90 minutes**
- Initial test with small audience subset
- Algorithm measures engagement QUALITY, not just quantity
- Comments from industry experts = 5-7x more algorithmic weight than random connections
- Posts that generate back-and-forth discussions get 5.2x more amplification

**Dwell Time is Critical**
- Posts where users spend 61+ seconds reading = 15.6% engagement
- Posts skimmed in <3 seconds = 1.2% engagement
- Design content to arrest the scroll - carousels force swiping = accumulated dwell time

**Post Lifespan Extended**
- Quality posts now circulate for 2-3 weeks (not just 24-48 hours)
- LinkedIn resurfaces relevant older posts to users who missed them
- Evergreen content > time-sensitive announcements

#### Format Performance (Ranked)

| Format | Engagement Rate | Best Use |
|--------|----------------|----------|
| Multi-image (up to 9) | 6.60% | Data visualization, step-by-step |
| PDF Carousels | 5.85% | Educational frameworks, 552-app data |
| Native Video | 5.60% | Product demos, founder commentary |
| Text + Image | ~4% | Personal stories, case studies |
| Polls | 1.64x reach multiplier | Market research, lead identification |
| External Link | 25-40% PENALTY | Avoid in body; use link-in-comments |

**Carousel Best Practices:**
- Optimal: 8-10 slides with 25-50 words per slide
- 1080x1080 pixel dimensions
- First slide = compelling hook (large font, high contrast)
- Last slide = conversation starter (ask a question)

**Video Best Practices:**
- Optimal: 30-90 seconds (under 30s = 200% higher completion)
- Portrait format (9:16) outperforms landscape by 62%
- 85% watch on mute = CAPTIONS MANDATORY
- First 3 seconds determine 70% of viewer retention

#### Links Strategy (Updated)

Links are less penalized than before (~5% better reach than previous years):
- **Deliver VALUE FIRST** - summarize key insight in post, then link
- Put URL at END of post, not beginning
- Multiple links (3 resources) perform 20% better than single link
- "Link in comments" hack is NOW DISCOURAGED by LinkedIn - put in post with good framing
- If post gets strong early engagement (10+ in first 30 min), link penalty is minimal (~2%)

#### Hashtags

- **Optimal: 3-5 hashtags** (LinkedIn's recommendation)
- Fewer than 2 = negative impact
- More than 5 = triggers spam signals (68% reach reduction)
- Place at END of post, not top
- Mix broad (#Cybersecurity, #Technology) with niche (#IAM, #ZeroTrust, #IdentityManagement)

#### Cadence & Timing

- **3-4 posts per week** for small B2B (sweet spot)
- **48-72 hours apart** for max per-post performance
- Back-to-back posts (same day) can suppress both by ~20%
- **Best days:** Tuesday, Wednesday, Thursday
- **Best times:** 8-10 AM in audience's timezone
- **Worst days:** Saturday, Sunday

#### Personal vs Company Pages

- Company page reach: **1.6-4% of followers**
- Personal profiles get **2.75x more impressions** and **5x more engagement**
- Employee-shared content gets **8x more engagement** than company page
- **CEO content gets 4x more engagement** than company page content
- Company page = "credibility anchor" for formal presence
- Personal profiles = primary content distribution

#### AI Content Detection (REAL)

- AI-patterned posts see **~30% less reach** and **55% less engagement**
- LinkedIn uses C2PA partnership for image detection + pattern recognition for text
- Red flags: over-polished language, lack of personal anecdotes, generic advice
- **Solution:** Use AI for drafts, heavily edit with personal voice, add specific experiences

#### Engagement Pod Crackdown (OFFICIAL)

LinkedIn VP Gyanda Sachdeva (November 2025): Goal is making pods "entirely ineffective"

Detection looks for:
- Same people engaging on same posts in similar order
- Engagement from non-connections
- Repetitive timing patterns
- Generic comments ("Great post!")

**Risk:** Algorithmic suppression of entire account

#### What to Avoid

- Engagement bait phrases ("Comment YES if you agree") - explicitly detected and down-ranked
- More than 5 hashtags (68% reach reduction)
- Daily low-quality posting (3 excellent > 7 mediocre)
- Link posts without value-first content
- Viral-chasing (LinkedIn prevents virality, rewards RELEVANCE to specific audiences)
- AI-generated content without human editing
- Tagging irrelevant people

---

### Twitter/X (2026 Algorithm) - COMPREHENSIVE

**Resource Allocation:** 15-20% of social resources (only 12.73% of B2B leads vs LinkedIn's 80%)

#### CRITICAL: X Premium is MANDATORY

**Since March 2025:** Non-Premium accounts posting links receive **ZERO median engagement**

| Tier | Price | What You Get |
|------|-------|--------------|
| Premium | $8/month | Blue check, edit posts, longer posts |
| Premium+ | $16/month | No ads, higher Grok limits, articles |
| Business Basic | $200/month | Gold checkmark, priority support |

- Premium accounts get **~10x reach** of free accounts
- 4x visibility boost for in-network content
- 2x boost for out-of-network content
- **Recommendation:** $8-16/month for 2-3 key content creators minimum

#### Grok AI Algorithm (Late 2025)

X's algorithm is now **fully powered by Grok AI**:
- Analyzes 100M+ posts daily using semantic understanding
- Even "Following" feed is algorithmically ranked (chronological not default)

**Engagement Point System:**
| Action | Points | Relative Value |
|--------|--------|----------------|
| Reply that author engages with | +75 | 150x a like |
| User replies to tweet | +13.5 | 27x a like |
| Profile clicks | +12 | 24x a like |
| Link clicks | +11 | 22x a like |
| Bookmarks | +10 | 20x a like |
| Likes | +0.5 | baseline |

**Takeaway:** Conversation is king. Optimize for sparking discussions, not accumulating likes.

#### Critical Engagement Window: 5-30 minutes

- Much faster than LinkedIn
- Early engagement determines most reach in first 2 hours
- Posts peak within 24-36 hours unless viral

#### Link Penalty (Severe)

- Without Premium: Links = effectively invisible
- With Premium: ~0.25-0.3% engagement on link posts (reduced but viable)
- **Workarounds:**
  - Post native content first, add links in reply tweets
  - Include compelling description + image with links (Premium only)
  - Quote tweet a link post with new hook for full reach
  - Use pinned tweet for important links

#### Content Format Performance

**Threads:**
- 54% more engagement than single tweets
- 63% more impressions
- 3.2x increase in conversion rates
- Optimal length: 5-15 tweets
- Structure: Hook tweet → Middle takeaways → Final CTA with link

**Media:**
- Native video: ~10x engagement vs text-only
- Optimal video: 15-60 seconds, vertical, with captions
- Images, GIFs, polls all get automatic advantages

**Hashtags:**
- 1-2 targeted hashtags maximum
- Mid-tweet placement (28% more engagement than start)
- Niche community hashtags work (#InfoSec, #ZeroTrust, #DevSecOps)

#### InfoSec Community Fragmentation

Many security professionals migrated to:
- **Mastodon** (infosec.exchange) - deep technical discussions
- **Bluesky** - middle ground, policy/culture focus

X remains for:
- Broadcasting and news
- CISOs tracking trends
- Real-time thought leadership

**Strategy:** X = primary for reach/Grok presence; consider infosec.exchange for technical credibility

#### What to Avoid

- External links without Premium (invisible)
- Heavy hashtag use
- Posting without engaging with others (triggers suppression)
- "Engagement debt" - accounts that only post without engaging get suppressed

---

### Cross-Platform Strategy

| Factor | LinkedIn | Twitter/X |
|--------|----------|-----------|
| Primary goal | Lead generation, demos | Brand awareness, credibility |
| Content style | In-depth frameworks, carousels | Hot takes, real-time commentary |
| Optimal length | 700-1000 chars, 8-10 slide carousels | Single tweets or 5-15 tweet threads |
| Posting frequency | 3-4x weekly | 1-2x daily if resources allow |
| Link handling | Link in comments or end of post | Link in final tweet or reply |
| Engagement window | 30-90 minutes | 5-30 minutes |

---

### Emerging Tactics That Work

**Data Journalism**
- Use 552-app data to create "Stat of the Week" series
- Positions Stitchflow as market intelligence source, not just vendor
- "Did you know 40% of [App Name] accounts are never logged into?"

**"Anti-Marketing" Aesthetic**
- Screenshots of "ugly" spreadsheets or messy workflow diagrams
- MS Paint-style explanations
- Feels REAL to IT practitioners, validates pain viscerally
- Stops scroll because it looks like content, not ads

**"Build in Public"**
- Most effective for technical audiences
- "We spent 3 weeks reverse-engineering [App]'s auth flow. Here's what we found."
- Vulnerability builds trust - shows you're "one of us" (engineers)

---

### Measurement & Attribution

**Metrics That Actually Matter:**
| Metric | Business Impact Correlation |
|--------|---------------------------|
| Conversation completion rate | 0.58 |
| Content-qualified leads | 0.54 |
| Share rate | 0.48 |
| Click-through rate | 0.44 |
| Engagement rate | 0.31 (weakest) |

**Dark Funnel Reality:**
- 84% of social shares happen in private channels (DMs, Slack, email)
- Shows as "direct" traffic in analytics
- **Solution:** Self-reported attribution ("How did you hear about us?" open text field)

**Timeline Expectations:**
- 60-90 days: First measurable results (reach, engagement, followers)
- 6-12 months: Meaningful organic results for B2B
- 12-18 months: Clear revenue attribution

**LinkedIn now requires ~894 impressions and 71 touchpoints to generate 1 MQL** (up from 723/54 in 2023)

---

## Author Personalities

### Real People
| Person | Role | Voice Characteristics | Primary Platform |
|--------|------|----------------------|------------------|
| Jay (You) | CEO | Strategic, big-picture, provocative thought leadership | LinkedIn |
| Shankar | Chief Customer Officer | Customer stories, operational insights, empathy | LinkedIn |
| AE/SDR 1 | TBD | Prospect-focused, tactical, day-in-the-life | Both |
| AE/SDR 2 | TBD | Prospect-focused, tactical, day-in-the-life | Both |

### Parody/Bot Accounts (TBD)
- Character profiles to be defined
- Potential angles: "Frustrated IT Admin", "The SCIM Tax Watchdog", "Identity Automation Bot"

---

## Content Types by Platform

### LinkedIn
1. **Thought leadership posts** - Industry POV, SCIM Tax commentary, vendor accountability
2. **Data posts** - Stats from the 552-app database, cost breakdowns
3. **Story posts** - Customer pain points, IT reality stories
4. **Carousel posts** - Educational content, "X things about Y" format
5. **Poll posts** - Engagement drivers, market research
6. **Repurposed blog content** - TL;DRs, key insights from 40 blogs

### Twitter/X
1. **Thread adaptations** - Blog content broken into threads
2. **Hot takes** - Shorter, punchier versions of LinkedIn content
3. **Data drops** - Single stat with commentary
4. **Engagement tweets** - Replies to relevant industry conversations
5. **Quote tweets** - Commentary on industry news/competitor content

---

## Content Calendar Approach

### Frequency (Hybrid Strategy)

**Quality-focused accounts (CEO, CCO):**
- LinkedIn: 3-4 posts/week (48-72hr spacing for max per-post reach)
- Twitter/X: 4-5 posts/week
- Focus: Thought leadership, data insights, industry POV

**Volume-focused accounts (Parody/Bot accounts):**
- LinkedIn: Daily or near-daily
- Twitter/X: Multiple per day
- Focus: Engagement, hot takes, reactions to industry news

**AE/SDR accounts:**
- LinkedIn: 2-3 posts/week
- Twitter/X: 3-4 posts/week
- Focus: Day-in-the-life, prospect pain points, tactical insights

### Content Mix
- 40% Pillar content (SCIM Tax, Identity Gap, Cost of Manual)
- 30% Engagement/conversation posts
- 20% Data/proof point posts
- 10% Product/solution posts (earned after building credibility)

---

## Team Amplification System

### Goal
Get ~20 team members to engage with posts quickly to boost initial engagement signals.

### CRITICAL: Pod Detection is Real (Official LinkedIn Statement)

LinkedIn VP Gyanda Sachdeva (November 2025): Goal is making engagement pods "entirely ineffective"

**Detection patterns:**
- Same people engaging on same posts in similar order
- Engagement from non-connections
- Repetitive timing patterns
- Generic comments ("Great post!", "Nice!", "Agree!")
- All engagement happening within first 2 minutes

**Risk:** Algorithmic suppression of ENTIRE account

### Mitigation Strategies (From Deep Research)

1. **Stagger engagement over 2-4 hours** (not everyone in first 5 minutes)
2. **Require actual comments** with substantive content (even brief perspective)
3. **Vary engagement types** - some like, some comment, some share with added thoughts
4. **Allow personal voice** in shares (not identical copy)
5. **Focus on relevant team members** - HR person commenting on identity management looks fake
6. **Quality over quantity** - A few thoughtful comments > 10 generic likes

### Chosen Approach: Slack Bot with Personalized DMs

**Implementation:**
- Slack bot sends direct messages to team members (not a shared channel)
- Each DM is personalized with:
  1. **The link** to the post
  2. **The ask** - personalized suggested comment based on their role/expertise
  3. **Periodic reminder** if they haven't engaged yet

**Per-Person Suggested Notes:**
- Craft role-appropriate comment suggestions for each team member
- Example for engineer: "You could mention that reverse-engineering auth flows is what you do day-to-day"
- Example for customer success: "You could share a pattern you've seen with clients struggling with this"
- Makes engagement feel natural (because it IS relevant to their work)

**Bot Logic:**
- When post goes live → bot DMs rotating subset of team
- Include 1-2 suggested comment angles tailored to that person
- If no engagement after X hours → gentle reminder
- Track who engaged to ensure rotation and avoid pod patterns

**What GOOD engagement looks like:**
- "We've seen this with clients too - MFA fatigue is real"
- "I actually disagree with point 3, here's why..."
- "This reminds me of a project we did last quarter..."
- Adding a sentence of genuine perspective

**What BAD engagement looks like (triggers detection):**
- "Great post!"
- "Nice article!"
- "So true!"
- "Agree 100%"
- 10 people commenting identical phrases at 9:00 AM

### Timing Strategy

- **Golden window:** 30-90 minutes (not just first 15)
- Notify team when post goes live
- Encourage engagement spread over first 2-4 hours
- Some engage in first hour, others later in day
- Author must be available to REPLY to all comments (extends reach)

### Alternative: Multiple Employee Voices

Even more effective than boosting one post:
- Have multiple team members posting their own content
- Customer success lead: "Top 3 identity challenges I see clients struggle with"
- Engineer: "Spent my weekend automating Azure AD provisioning - here's before/after"
- Diverse voices = collective brand awareness + natural amplification

---

## Workflow

### Content Generation
1. I review weekly themes/calendar
2. Generate draft posts for each personality
3. Output to staging area for review
4. Human reviews/approves/edits
5. Approved content goes to scheduling tool (Buffer)

### Iteration/Tuning
1. Track post performance (reach, engagement, clicks)
2. Feed back learnings to improve future content
3. A/B test messaging angles, formats, hooks
4. Adjust personality voices based on what resonates

---

## Technical Implementation

### Slack Bot for Team Amplification

**Purpose:** Automate personalized engagement requests to team members

**Core Features:**
1. **Post notification** - When new content goes live, bot DMs selected team members
2. **Personalized suggestions** - Each DM includes role-specific comment angles
3. **Reminder system** - Follow-up if no engagement after configurable time (e.g., 2 hours)
4. **Rotation tracking** - Ensures different people are asked for different posts (avoids pod detection)
5. **Engagement logging** - Track who engaged on what for analytics

**DM Template:**
```
Hey [Name]! Jay just posted on LinkedIn about [topic].

Link: [URL]

💡 Suggested angle for you:
"[Personalized suggestion based on their role]"

No pressure - only if you have a moment and it resonates!
```

**Reminder Template (after X hours):**
```
Quick reminder about Jay's post on [topic] if you get a chance today.

Link: [URL]
```

**Tech Stack Options:**
- **Simple:** Bolt for Python/JavaScript (Slack's official SDK)
- **Data storage:** SQLite or simple JSON for tracking rotation/engagement
- **Trigger:** Manual (paste link + topic) or webhook from Buffer

**Team Member Config:**
```json
{
  "name": "Alice",
  "slack_id": "U12345",
  "role": "Engineer",
  "expertise": ["SCIM", "API integrations", "Azure AD"],
  "suggested_angles": [
    "Technical implementation perspective",
    "Day-to-day engineering reality",
    "What you've seen building integrations"
  ]
}
```

**Location:** `~/code/social-writer/slack-bot/`

---

### Directory Structure
```
~/code/social-writer/
├── PRD.md                       # This file
├── CLAUDE.md                    # Agent instructions
├── config/
│   ├── personalities/           # Character profiles for each author
│   │   ├── jay-ceo.md
│   │   ├── shankar-cco.md
│   │   └── ...
│   ├── team-members.json        # Slack bot team config (roles, expertise, angles)
│   └── platform-guidelines.md   # Platform-specific rules
├── content/
│   ├── calendar/                # Weekly content calendars
│   ├── drafts/                  # Generated content awaiting review
│   ├── approved/                # Ready to schedule
│   └── published/               # Archive of posted content
├── templates/
│   ├── linkedin/
│   │   ├── thought-leadership.md
│   │   ├── data-post.md
│   │   ├── carousel.md
│   │   └── ...
│   └── twitter/
│       ├── thread.md
│       ├── hot-take.md
│       └── ...
├── slack-bot/                   # Team amplification bot
│   ├── bot.py                   # Main bot logic (Bolt SDK)
│   ├── rotation.py              # Rotation/tracking logic
│   └── data/
│       └── engagement-log.json  # Who engaged on what
├── research/
│   └── linkedin-algorithm-guide-2025.md  # LinkedIn best practices
└── performance/
    └── tracking.md              # Performance data and learnings
```

---

## Open Questions (Can Iterate Later)

### Team & Personas
- **AEs/SDRs:** Names and personality characteristics (TBD)
- **Parody accounts:** Character ideas and tone (TBD)

### Technical (Nice to Know)
- **Twitter/X Premium:** Do posting accounts have Premium? (Critical for reach)
- **LinkedIn verification:** Are accounts verified? (8x suspension risk if not)
- **Content approval:** Who reviews/approves before scheduling?
- **Performance tracking:** What metrics matter? Analytics access to share back?

### Decisions Made
- **Cadence:** Hybrid (quality accounts = 48-72hr spacing, parody = volume)
- **Amplification:** Slack channel with team rotation

---

## Next Steps (After PRD Approval)

1. Set up directory structure
2. Create personality profiles for Jay and Shankar
3. Build content templates for each post type
4. Generate first batch of sample posts for review
5. Build Slack bot for team amplification
   - Set up Bolt SDK project
   - Configure team members (roles, expertise, suggested angles)
   - Implement rotation logic
   - Deploy to Slack workspace
6. Establish feedback loop for tuning
7. (Later) Expand to AEs/SDRs and parody accounts

---

## Sources

### Primary Sources
- **James Hanzimanolis: The 2025 LinkedIn Algorithm Guide** - `research/linkedin-algorithm-guide-2025.md`
- **Deep Research Results (January 2026)** - `research/deep-research-results.md` - Comprehensive 50+ source analysis

### Key Data Sources (from Deep Research)
- Richard van der Blom's 2025 Algorithm Insights Report (1.8M+ posts analyzed)
- Socialinsider 2025 Study (1M posts)
- Buffer analysis of 18.8M X posts
- AuthoredUp analysis of 621,833 LinkedIn posts
- LinkedIn VP Gyanda Sachdeva statements (November 2025)

### LinkedIn Research
- [Agorapulse: LinkedIn Algorithm 2026](https://www.agorapulse.com/blog/linkedin/linkedin-algorithm-2025/)
- [Mercer-MacKay: Leader's Guide to LinkedIn Algorithm](https://mercermackay.com/thinking/blog/a-leaders-guide-to-the-linkedin-algorithm-what-the-data-says/)
- [Growth Terminal: LinkedIn Algorithm Explained](https://growthterminal.ai/blog/linkedin-algorithm-explained)
- [DowSocial: LinkedIn Algorithm 2026 - 7 Shifts](https://www.dowsocial.com/linkedin-algorithm-2026/)
- [AuthoredUp: LinkedIn Algorithm Data-Backed Facts](https://authoredup.com/blog/linkedin-algorithm)
- [SocialBee: LinkedIn Algorithm 2026 Guide](https://socialbee.com/blog/linkedin-algorithm/)
- [Buffer: LinkedIn Marketing 2026](https://buffer.com/resources/linkedin-marketing/)

### Twitter/X Research
- [WebProNews: X Algorithm Open-Sourcing 2026](https://www.webpronews.com/elon-musk-announces-xs-algorithm-open-sourcing-in-2026/)
- [WhiteHat SEO: X for B2B Marketing 2026](https://whitehat-seo.co.uk/blog/social-media-spotlight-twitter-inbound-marketing)
- [Metricool: 8 Ways to Leverage Grok AI](https://metricool.com/8-ways-to-leverage-twitter-ai-grok-for-more-reach/)
- [1Digital Agency: Grok AI SEO Services](https://www.1digitalagency.com/grok-ai-seo-services/)

### B2B & Measurement
- [Elevation Marketing: Employee Advocacy Best Practices](https://elevationb2b.com/blog/employee-advocacy-best-practices/)
- [GrowthOptix: B2B Marketing Attribution Models](https://www.growthoptix.com/blog/marketing-attribution-models)
- [Martal Group: LinkedIn Statistics 2026](https://martal.ca/linkedin-statistics-lb/)
- [Factors.ai: B2B Benchmark Report 2026](https://www.factors.ai/blog/b2b-benchmark-report)
