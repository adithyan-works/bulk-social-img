# V1 Part 1 PRD: Reddit Research, Intelligence & Posting
## Process Document

---

# 1. OVERVIEW

## What We're Building
A system to research Reddit, understand how to post effectively, and publish thought leadership content from founder's account.

## Goals
- Understand r/ITManagers deeply before posting
- Learn founder's voice from his Reddit history
- Create authentic thought leadership posts
- Post safely without getting banned/shadowbanned
- Build founder's authority (transparent about owning Stitchflow)

## Target
- **Primary:** r/ITManagers
- **Future:** Expand to other IT subreddits

## Key Principle
Founder posts as himself - owns Stitchflow and doesn't hide it. Value-first, thought leadership style.

---

# 2. COMPONENTS

| # | Component | Purpose |
|---|-----------|---------|
| 1 | Subreddit Analyzer | Understand r/ITManagers deeply |
| 2 | Timing Analyzer | Know when and how often to post |
| 3 | Safety Analyzer | Avoid bans and shadowbans |
| 4 | Competitor Tracker | Learn from other SaaS founders |
| 5 | Knowledge Base | Store all reference material |
| 6 | Writing Engine | Generate posts in founder's voice |
| 7 | Scheduler & Publisher | Schedule and post content |

---

# 3. SUBREDDIT ANALYZER

## Purpose
One component to understand everything about r/ITManagers.

## What We'll Analyze

### Top Posts
- What topics get most engagement?
- What angles/hooks work?
- What formats perform best?
- What's the ideal post length?

### Language & Tone
- How do people talk here?
- Common phrases and jargon
- Formal vs casual tone
- Words to use and avoid

### Content Types
- Questions vs guides vs stories vs discussions
- Which type performs best?
- Best type for thought leadership
- What to avoid

### Title Patterns
- Question titles vs statements
- Short vs long titles
- What hooks get clicks
- Title templates that work

### Engagement Style
- How does the sub handle self-promotion?
- How do founders introduce themselves?
- What's the tolerance for company mentions?
- Examples of founders who do it well

## Process
1. Scrape top 100 posts from past month
2. Scrape top 100 posts from past year
3. Analyze all data points above
4. Generate insights report
5. Create style guide for r/ITManagers

## Output
- Subreddit profile document
- Language style guide
- Content recommendations
- Do's and don'ts list

---

# 4. TIMING ANALYZER

## Purpose
Know exactly when and how often to post.

## What We'll Analyze

### Best Posting Times
- What hour gets most engagement?
- What day of week works best?
- When is the sub most active?
- When to avoid posting?

### Posting Frequency
- How often can you post without being spammy?
- What's the safe limit per day?
- What's the safe limit per week?
- Minimum gap between posts?

### Post Velocity
- How fast do good posts get engagement?
- What's normal engagement curve?
- Warning signs (no engagement = problem)

## Process
1. Analyze posting times of top posts
2. Map activity patterns by hour/day
3. Study successful posters' frequency
4. Determine safe posting limits
5. Create posting schedule recommendations

## Output
- Optimal posting times (specific hours)
- Safe posting frequency (per day/week)
- Posting calendar template
- Warning thresholds

---

# 5. SAFETY ANALYZER

## Purpose
Everything to avoid getting banned or shadowbanned.

## What We'll Analyze

### Subreddit Rules
- What are the explicit rules?
- What are the unwritten rules?
- What gets posts removed?
- What triggers bans?

### Posting Limits
- Reddit-wide limits
- Subreddit-specific limits
- Account age requirements
- Karma requirements

### Flair Requirements
- Is flair required?
- What flairs are available?
- Best performing flairs?

### Shadowban Risks
- What triggers shadowbans?
- How to detect if shadowbanned?
- How to avoid shadowbans?

### Cross-Posting Rules
- Can you cross-post?
- Where can you cross-post to?
- Rules for cross-posting?

### Risk Assessment
- Rate subreddit risk level (1-10)
- Red lines to never cross
- Gray areas to be careful with
- Safe zones

## Process
1. Read and document all subreddit rules
2. Research common ban reasons
3. Check account requirements
4. Map flair system
5. Create risk assessment
6. Build safety checklist

## Output
- Rules summary
- Safety checklist (pre-post)
- Risk assessment score
- Shadowban detection process
- Account requirements checklist

---

# 6. COMPETITOR TRACKER

## Purpose
Learn how other SaaS founders post successfully in IT subreddits.

## What We'll Analyze

### Who's Posting
- Which SaaS founders are active?
- What companies do they run?
- How do they position themselves?

### What Works
- Their successful posts
- Topics they cover
- How they mention their company
- Engagement they get

### What Fails
- Posts that got downvoted
- Mistakes they made
- What to avoid

### Patterns
- Posting frequency
- Content types they use
- How they engage in comments

## Process
1. Identify SaaS founders in IT subreddits
2. Analyze their post history
3. Identify successful patterns
4. Note failures and mistakes
5. Extract learnings

## Output
- List of competitor founders to study
- Successful post examples
- Failed post examples
- Patterns to copy
- Mistakes to avoid

---

# 7. KNOWLEDGE BASE

## Purpose
Store all reference material for content creation.

## What We'll Store

### Founder's Reddit History
- All previous posts
- All previous comments
- His writing style
- Topics he covers
- Phrases he uses
- How he signs off

### Company Knowledge (from Jay)
- Github Repo

### Industry Sources
- Podcasts to follow
- Newsletters to read
- Blogs to reference
- News sources
- Trending topics

## Process
1. Import founder's Reddit history
2. Analyze his voice and style
3. Import company KB from Jay
4. Add industry sources
5. Organize for easy reference

## Output
- Founder voice profile
- Company messaging guide
- Industry source library
- Quick reference for writing

---

# 8. WRITING ENGINE

## Purpose
Generate posts that sound like the founder and fit the subreddit.

## How It Works

### Inputs
- Topic to write about
- Post type (thought leadership, discussion, story)
- Key points to cover
- Target subreddit

### What It Uses
- Founder's voice (from KB)
- Subreddit style (from Analyzer)
- Company knowledge (from KB)
- Industry context (from KB)

### Output
- Post title
- Post body
- Suggested flair
- Best posting time
- Risk check result

## Post Types

### Thought Leadership
Share insights and perspectives from building Stitchflow.

### Experience Sharing
Share specific experiences, problems solved, lessons learned.

### Discussion Starter
Ask questions, get community input, spark conversations.

## Key Rules
- Match founder's voice exactly
- Adapt to r/ITManagers style
- Value-first, not salesy
- Transparent about owning Stitchflow
- Pass safety check before posting

## Process
1. User inputs topic and type
2. Engine pulls relevant KB data
3. Generates draft post
4. Runs safety check
5. User reviews and edits
6. Final version ready for scheduling

## Output
- Draft post (title + body)
- Suggested edits
- Safety check results
- Posting recommendations

---

# 9. SCHEDULER & PUBLISHER

## Purpose
Schedule posts and publish them safely.

## Scheduler Features

### Scheduling
- Pick date and time
- Get optimal time suggestions
- Queue multiple posts
- Edit scheduled posts
- Cancel scheduled posts

### Safety Rules
- Max posts per day enforced
- Minimum gap between posts enforced
- Auto-suggest safe times
- Block risky times

## Publisher Features

### Publishing
- Auto-publish at scheduled time
- Add correct flair
- Retry if fails
- Log all attempts

### Post-Publish Checks
- Check if post is visible
- Detect shadowban
- Track initial engagement
- Alert if issues

### Tracking
- Monitor upvotes over time
- Monitor comments over time
- Track engagement velocity
- Flag problems

## Process
1. Post created in Writing Engine
2. User schedules post
3. System validates safety rules
4. Post queued
5. Auto-publish at scheduled time
6. Post-publish checks run
7. Performance tracked
8. Alerts if issues

## Output
- Scheduled post queue
- Publish confirmation
- Visibility status
- Performance tracking
- Alerts/warnings

---

# 10. WORKFLOW SUMMARY

## Step 1: Research Phase
1. Run Subreddit Analyzer on r/ITManagers
2. Run Timing Analyzer
3. Run Safety Analyzer
4. Run Competitor Tracker
5. Generate all reports

## Step 2: Knowledge Base Setup
1. Import founder's Reddit history
2. Import company KB from Jay
3. Add industry sources
4. Create founder voice profile

## Step 3: Writing Setup
1. Configure Writing Engine
2. Create post templates
3. Set up safety checks
4. Test with sample posts

## Step 4: Publishing Setup
1. Configure Scheduler
2. Set posting limits
3. Set up monitoring
4. Test with one post

## Step 5: Go Live
1. Create first real post
2. Schedule for optimal time
3. Publish
4. Monitor performance
5. Learn and iterate

---

# 11. SUCCESS CRITERIA

- [ ] r/ITManagers fully analyzed
- [ ] Founder's voice captured accurately
- [ ] Company KB imported
- [ ] Writing Engine produces good drafts
- [ ] Safety checks work
- [ ] First post scheduled and published
- [ ] No bans or shadowbans
- [ ] Post gets engagement

---

# 12. FUTURE PARTS

| Part | What |
|------|------|
| Part 2 | Auto Commenting |
| Part 3 | Auto Reply Management |
| Part 4 | Auto DM System |
| Part 5 | Content Calendar |
| Part 6 | Multi-Subreddit Expansion |

---

*Version: 1.1*
*Last Updated: January 2025*
*Target: r/ITManagers*
