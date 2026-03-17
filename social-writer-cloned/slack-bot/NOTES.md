# Slack Social Boost Bot - Build Notes

Running notes file for decisions, learnings, and mistakes during implementation.

---

## Project Context

**Goal:** Automate team amplification of social media posts while avoiding LinkedIn/X pod detection.

**Architecture:** Fresh build (not reusing old slack-bot code). Zap posts to #marketing-feed -> Bot detects -> Posts to #social-boost -> Schedules wave DMs -> Tracks reactions -> Posts summary.

---

## Build Progress

### Step 1: Project Setup (Complete)
- Created new file structure under `src/`
- Using Socket Mode (no public webhook needed)
- Removed node-cron dependency (using setTimeout for waves instead)
- Env validation on startup

### Step 2: Channel Listener (Complete - Enhanced)
- `src/listeners/messages.js` - detects LinkedIn and X URLs
- `config/accounts.json` - tracked accounts with trigger patterns
- Matches message text against patterns (e.g., "Jay just posted on X!")
- Only triggers boosts for configured accounts
- Skips parody/category accounts unless explicitly added
- Tested against real #marketing-feed messages - works correctly

### Step 3: Canonical Message (Complete)
- `src/templates/messages.js` - all Slack message templates
- `src/data/store.js` - in-memory boost job storage
- `src/services/notifier.js` - posting messages to Slack
- Creates boost job when URL detected
- Posts formatted message to #social-boost with wave schedule and reaction legend
- Platform-aware (LinkedIn vs X have different wave timings)
- Stores message timestamp for threading

### Step 4: Team Roster (Complete)
- `src/data/roster.js` - roster management service
- `config/roster.json` - 20 real team members loaded
- 10 commenters, 10 react-only
- Timezones: 18 Chennai, 1 Madrid (Javier), 1 Boston (Ted)
- Cooldown/snooze/opt-out support

### Step 5: Timezone + Quiet Hours (Complete)
- `src/services/timezone.js` - timezone-aware availability
- Uses native `Intl.DateTimeFormat` (no external deps)
- Chennai: work 10am-11pm IST (quiet 23:00-10:00)
- Others: work 8am-8pm local (quiet 20:00-08:00)
- Handles overnight quiet hour ranges correctly
- Tested with simulated times across all timezones

### Step 6: Team Assignment (Complete)
- `src/services/assigner.js` - team selection with rotation
- `selectCommenters()` - picks 1-2 from can_comment pool
- `selectReactors(wave)` - picks 5-8 per wave, excludes prior assignments
- `createAssignment()` - full assignment with both waves
- Cooldown enforcement (24h between assignments per person)
- Entropy (12% random skip rate to vary patterns)
- Verified: commenters are actual commenters, cooldowns work

### Step 7: Wave Scheduling (Complete)
- `src/services/scheduler.js` - setTimeout-based wave scheduling
- LinkedIn: Wave 1 at T+2min, Wave 2 at T+15min, Summary at T+2h
- X: Wave 1 immediate, Wave 2 at T+5min, Summary at T+30min
- `scheduleWaves()` - schedules all three callbacks
- `cancelWaves()` - cancel pending timeouts for a job
- Tracks active jobs, tested callback timing

### Step 8: DM Notifications (Complete)
- `src/services/promptGenerator.js` - Claude API-based comment prompts
- Uses claude-3-5-haiku-20241022 for fast, cheap prompt generation
- Falls back to role-based template prompts if no API key
- `handleWave1()` - sends commenter DMs with personalized prompts + reactor DMs
- `handleWave2()` - sends second wave reactor DMs
- Button actions: `boost_done` (tracks reaction) and `boost_skip` (skips gracefully)
- Full integration in app.js wiring URL detection → job → assignment → scheduling → DMs

### Step 9: Reaction Tracking (Complete)
- `src/listeners/reactions.js` - tracks reactions on canonical messages
- Emoji mapping: ✅ = liked, 💬 = commented, 🔁 = reshared
- Handles both reaction_added and reaction_removed events
- Updates job reaction counts in real-time
- Only tracks reactions in #social-boost channel on canonical messages
- Uses `store.findJobByCanonicalTs()` to match reactions to jobs

### Step 10: T+2h Summary (Complete)
- Summary already wired in scheduler callbacks via `handleSummary()`
- Posts as threaded reply to canonical message
- Shows reaction counts (✅/💬/🔁) and participation rate
- Marks job status as 'complete' after posting

### Step 11: Commands (Complete)
- `src/commands/boost.js` - `/boost <url>` manual trigger
  - Detects platform from URL, creates job, runs same flow as auto-detection
  - Ephemeral responses for feedback
- `src/commands/snooze.js` - `/boost_snooze <duration>` temporary opt-out
  - Supports: 2h, 1d, 30m format
  - Max 7 days, `off` to cancel early
  - Shows status if no args
- `src/commands/roster.js` - `/boost_roster` admin view
  - Shows member counts, commenters, react-only
  - Lists snoozed/opted-out/on-cooldown
  - `reload` subcommand to refresh from config

### Step 12: Persistence (Complete)
- `src/data/store.js` updated with JSON file persistence
  - Saves to `data/jobs.json` after every create/update
  - Loads on startup
- `getJobsNeedingReschedule()` finds active jobs missing summary
- `cleanupOldJobs()` keeps only last 100 completed jobs
- `rescheduleJob()` in app.js recalculates remaining wave times
- Roster changes (snooze/optout) already persisted via `saveRoster()`
- `.gitignore` excludes `data/` directory from version control

---

## Decisions Made

| Decision | Rationale |
|----------|-----------|
| Socket Mode vs HTTP | Simpler setup, no ngrok/public URL needed |
| setTimeout vs node-cron | Waves are relative to post time, not absolute schedules |
| Channel ID in env | Flexible for testing vs production channels |
| Message-text pattern matching | Zap messages have consistent patterns like "Jay just posted on X!" - more reliable than URL parsing |
| accounts.json config | Easy to add new accounts by adding trigger patterns, enable/disable boosting per account |
| Only boost tracked accounts | Parody/category accounts (IT_Standup, IT Comics) skip by default unless added to config |

---

## Open Questions

- [x] ~~Full team roster with Slack IDs~~ - Done, loaded from CSV export
- [ ] Channel IDs (#marketing-feed, #social-boost) needed for live testing
- [ ] What suggested comment prompts should look like per role

---

## Mistakes / Learnings

1. **Step 6 bug:** `getAssignableMembers(members)` ignored its input and returned all eligible members. Fixed by renaming to `filterAvailable(members)` and actually filtering the passed array. Always test that filter functions use their inputs!

---

## Files Created

```
slack-bot/
├── src/
│   ├── app.js                    # Main Bolt app + wave handlers + restart recovery
│   ├── listeners/
│   │   ├── messages.js           # URL detection + account matching
│   │   └── reactions.js          # Reaction tracking (✅💬🔁)
│   ├── commands/
│   │   ├── boost.js              # /boost <url> manual trigger
│   │   ├── snooze.js             # /boost_snooze <duration>
│   │   └── roster.js             # /boost_roster admin view
│   ├── services/
│   │   ├── notifier.js           # Post messages to Slack
│   │   ├── timezone.js           # Timezone-aware availability
│   │   ├── assigner.js           # Team selection + rotation
│   │   ├── scheduler.js          # Wave timing with setTimeout
│   │   └── promptGenerator.js    # Claude API comment prompts
│   ├── templates/
│   │   └── messages.js           # All Slack message blocks
│   └── data/
│       ├── store.js              # Persisted job storage (JSON file)
│       └── roster.js             # Team roster management
├── config/
│   ├── accounts.json             # Tracked accounts + trigger patterns
│   ├── channels.json             # Channel config template
│   └── roster.json               # Team roster (20 members)
├── knowledge/                    # Knowledge base for comment generation
│   ├── key-statistics.md         # Verified stats (98.7%, $12K, etc.)
│   ├── community-feedback.md     # 714 organic quotes from Reddit/HN
│   └── customer-quotes.md        # 30 customer quotes
├── data/                         # Runtime data (gitignored)
│   └── jobs.json                 # Persisted boost jobs
├── package.json
├── .env.example                  # Required env vars
├── .gitignore
└── NOTES.md                      # This file
```

---

## Next Steps

- ~~Step 3: Canonical Message~~ ✅
- ~~Step 4: Team Roster~~ ✅
- ~~Step 5: Timezone + Quiet Hours~~ ✅
- ~~Step 6: Team Assignment~~ ✅
- ~~Step 7: Wave Scheduling~~ ✅
- ~~Step 8: DM Notifications~~ ✅
- ~~Step 9: Reaction Tracking~~ ✅
- ~~Step 10: T+2h Summary~~ ✅
- ~~Step 11: Commands~~ ✅
- ~~Step 12: Persistence~~ ✅

**ALL STEPS COMPLETE** - Ready for live testing

---

## Session End: January 29, 2026

### What We Did Today
1. Completed all 12 implementation steps
2. Set up .env with real Slack credentials
3. Bot connects successfully to Slack via Socket Mode
4. DRY_RUN mode enabled for safe testing

### Tomorrow's Agenda

#### 1. Deployment Strategy (Run 24/7 Without Laptop)
Options to evaluate:
- **Railway/Render** - Free tier, easy deploy from GitHub
- **Fly.io** - Free tier, good for small Node apps
- **AWS EC2/Lightsail** - More control, ~$5/month
- **Heroku** - Easy but costs after free tier changes
- **PM2 on existing server** - If you have one already

Recommendation: Start with Railway or Render for simplicity.

#### 2. Testing Strategy

**A. Historical Post Replay**
- Pull recent posts from #marketing-feed
- Feed them through bot in DRY_RUN mode
- Verify correct account detection, platform identification
- Check wave timing calculations

**B. Comment Prompt Quality Assessment**
- Generate prompts for 5-10 test posts
- Review for: authenticity, role-relevance, avoiding LLM-isms
- Compare Claude-generated vs fallback prompts
- Tune the system prompt if needed

**C. Message Template Review**
- Screenshot all message types (canonical, DMs, summary)
- Review formatting, clarity, tone
- Check button functionality
- Verify thread structure

**D. End-to-End Test (with real team)**
- Use a test post (not production)
- Send DMs to 2-3 willing team members
- Verify full flow: detection → canonical → DMs → reactions → summary

#### 3. Quality Checklist Before Go-Live
- [ ] Comment prompts feel authentic, not AI-generated
- [ ] Wave timing appropriate for each platform
- [ ] Roster cooldowns working (no one gets DM'd twice in 24h)
- [ ] Reactions tracked correctly
- [ ] Summary posts accurate counts
- [ ] Slash commands all working
- [ ] Error handling graceful (no crashes)

#### 4. Open Items
- Add ANTHROPIC_API_KEY for Claude-generated prompts (currently using fallbacks)
- Consider adding `/boost_optout` command for permanent opt-out
- May want admin notification when boosts start
- Consider Slack app home tab for status dashboard

### Commands to Resume Tomorrow
```bash
cd /Users/jaysrinivasan/code/social-writer/slack-bot
npm start
```

Then test with:
```
/boost https://linkedin.com/posts/test-123
/boost_roster
/boost_snooze status
```

---

## Session: January 30, 2026

### What We Did Today

#### 1. Fixed Bot Not Receiving Messages
**Problem:** Bot wasn't detecting posts in #marketing-feed.

**Root Cause:** Bot must be INVITED to channels it wants to LISTEN to, not just channels it posts to.

**Fix:** `/invite @Stitchflow Social Boost` in #marketing-feed

**Learning:** Slack bots need to be members of channels to receive `message` events. This is separate from having permission to post.

#### 2. Fixed Curly Apostrophe Pattern Matching Issue
**Problem:** Pattern `"Jay's LinkedIn post is live"` wasn't matching messages.

**Root Cause:** Slack uses curly/smart apostrophe (`'` U+2019, hex `e2 80 99`) but our patterns had straight apostrophe (`'` 0x27).

**How we debugged:**
```bash
cat /tmp/bot-output.log | grep "Jay" | head -1 | xxd | head -10
# Showed: e2 80 99 = curly apostrophe
```

**Fix (Better):** Instead of adding curly apostrophe patterns, simplified matching to just look for keywords:
- Old: `"patterns": ["Jay's LinkedIn post is live"]`
- New: `"keywords": ["Jay"]`

Now matching just checks if "Jay" appears in the message + a LinkedIn URL was detected.

#### 3. Post Content Extraction from Zap Messages
**Problem:** Claude was generating generic comments because it didn't know what the post was about.

**Original approach tried:** Fetch content from LinkedIn URL. Failed because LinkedIn blocks scraping.

**Better solution discovered:** The Zap message in #marketing-feed ALREADY contains the post content!

Zap format:
```
Jay's LinkedIn post is live!
[Actual post content here...]
https://linkedin.com/...
```

**Implementation:**
- Added `extractPostContent(text, url)` function in `messages.js`
- Strips header line ("Jay's LinkedIn post is live!")
- Strips the URL
- Passes remaining content to comment generator

#### 4. Knowledge Base Integration for Comments
**Problem:** Comments were generic or fabricated facts.

**Fix:** Load Stitchflow's knowledge base at startup from `~/code/blog-writer/`:
- `5-proof/key-statistics.md` - Real stats (98.7%, $12K, 101 hours, etc.)
- `5-proof/community-feedback.md` - 714 real quotes from Reddit/HN
- `5-proof/customer-quotes.md` - 30 customer quotes

Comments now ground themselves in REAL data. Claude is instructed to ONLY use these sources.

#### 5. Batch Comment Generation for Uniqueness
**Problem:** When generating comments for multiple people, they were similar.

**Fix:** Generate ALL commenters' drafts in ONE API call so Claude can ensure uniqueness across the batch.

`generateBatchPrompts()` in `promptGenerator.js`:
- Takes all commenters at once
- Single Claude call with instruction to make each person's options distinct
- Returns Map of slack_id → comment options

#### 6. Updated Canonical Message with Assignment Details
**Problem:** #social-boost message didn't show who was assigned or what comments they'd get.

**Fix:** `updateCanonicalMessage()` - After generating comments, update the canonical message to show:
- Commenters list with their generated comment drafts
- Wave 1 and Wave 2 reactor lists
- Wave schedule

Flow:
1. Post initial canonical message
2. Create assignment
3. Generate comments
4. UPDATE canonical message with full details

#### 7. Added All Personal Accounts to Config
Updated `accounts.json` to include:
- Jay (LinkedIn + X)
- Shankar (LinkedIn)
- Valli (LinkedIn)
- Jayanth (LinkedIn)
- Stitchflow company (LinkedIn + X)

Each uses simple `keywords` matching instead of exact phrase patterns.

---

### Debugging Techniques Used

1. **Add debug logging to trace flow:**
   ```javascript
   console.log(`[MSG] Channel: ${message.channel}, Subtype: ${message.subtype}, Text: ${text.substring(0,50)}...`);
   ```

2. **Check character encoding with xxd:**
   ```bash
   cat /tmp/bot-output.log | grep "pattern" | xxd | head -10
   ```

3. **Log to file and tail:**
   ```bash
   node src/app.js > /tmp/bot-output.log 2>&1 &
   cat /tmp/bot-output.log | tail -50
   ```

4. **Check timezone filtering:**
   ```bash
   echo "Current time in Kolkata: $(TZ=Asia/Kolkata date '+%H:%M')"
   ```

---

### Current Status

**WORKING:**
- ✅ Bot detects posts in #marketing-feed (keyword matching)
- ✅ Extracts post content from Zap message
- ✅ Generates relevant, grounded comments using knowledge base
- ✅ Posts canonical message to #social-boost with full assignment details
- ✅ Shows generated comments in canonical message
- ✅ Respects quiet hours (correctly filtered team at 11:30pm IST)
- ✅ Wave scheduling (2min/15min/2h for LinkedIn)
- ✅ DRY_RUN mode prevents actual DMs

**DONE:**
- [x] Test with real DMs (turn off DRY_RUN)
- [x] Verify DM formatting looks good
- [x] Deploy to 24/7 hosting (Railway)
- [x] Add knowledge base to Railway for better comments

**TODO Before Full Go-Live:**
- [ ] Test reaction tracking end-to-end
- [ ] Test summary posting at T+2h
- [ ] Build roster management commands (`/boost_roster add/remove/edit`)
- [ ] Remove TEST_USER_ONLY when ready for full team
- [ ] Monitor first real week of operation

**Nice to Have:**
- [ ] Add X (Twitter) accounts for Jay/Shankar
- [ ] Add poster nudge (DM the author to stay active)
- [ ] Admin dashboard in Slack home tab
- [ ] Analytics/reporting on boost effectiveness

---

### Deployment (Run 24/7 Without Laptop)

**Current State:** Bot runs locally with `node src/app.js`. Stops when laptop sleeps/closes.

**Options Evaluated:**

| Platform | Pros | Cons | Cost |
|----------|------|------|------|
| **Railway** | Easy GitHub deploy, auto-restart, good free tier | Limited free hours (500/month) | Free → $5/mo |
| **Render** | Similar to Railway, good docs | Sleep after 15min inactivity on free | Free → $7/mo |
| **Fly.io** | Fast, global, good free tier | Slightly more complex setup | Free → $5/mo |
| **Heroku** | Familiar, easy | No more free tier | $7/mo minimum |
| **DigitalOcean Droplet** | Full control, reliable | Manual setup, maintenance | $4-6/mo |
| **AWS EC2/Lightsail** | Enterprise-grade | Overkill for this, complex | $3.50-5/mo |

**Recommended: Railway or Render**

Both are dead simple:
1. Connect GitHub repo
2. Set environment variables
3. Deploy

**Railway Deployment Steps:**
```bash
# 1. Install Railway CLI (optional, can use web UI)
npm install -g @railway/cli

# 2. Login
railway login

# 3. Initialize project
cd /Users/jaysrinivasan/code/social-writer/slack-bot
railway init

# 4. Set environment variables (via web UI or CLI)
railway variables set SLACK_BOT_TOKEN=xoxb-...
railway variables set SLACK_SIGNING_SECRET=...
railway variables set SLACK_APP_TOKEN=xapp-...
railway variables set MARKETING_FEED_CHANNEL=C07QEFC3TN3
railway variables set SOCIAL_BOOST_CHANNEL=C0ABQRL7SBG
railway variables set ANTHROPIC_API_KEY=sk-ant-...
railway variables set DRY_RUN=false
railway variables set DEBUG=true

# 5. Deploy
railway up

# Or just push to GitHub and Railway auto-deploys
```

**Render Deployment Steps:**
1. Go to render.com → New → Web Service
2. Connect GitHub repo
3. Settings:
   - Build Command: `npm install`
   - Start Command: `node src/app.js`
4. Add all env vars in Environment tab
5. Deploy

**Environment Variables Needed:**
```
SLACK_BOT_TOKEN=xoxb-...
SLACK_SIGNING_SECRET=...
SLACK_APP_TOKEN=xapp-...
MARKETING_FEED_CHANNEL=C07QEFC3TN3
SOCIAL_BOOST_CHANNEL=C0ABQRL7SBG
ANTHROPIC_API_KEY=sk-ant-api03-...
DRY_RUN=false
DEBUG=true
```

**Important for Deployment:**
- Socket Mode works fine (no incoming webhooks needed)
- Data persistence: `data/jobs.json` will reset on redeploy unless you add a volume
- For Railway: Add a volume mounted at `/app/data` to persist jobs
- For Render: Use their disk feature or accept jobs reset on redeploy
- Logs: Both platforms have log viewers in dashboard

**Monitoring:**
- Railway/Render both show logs in real-time
- Set up Slack alerts for errors (future enhancement)
- Check #social-boost for activity

**Deployment Status: COMPLETE ✅**
- [x] Code pushed to GitHub (social-writer/slack-bot subfolder)
- [x] Railway project created and connected
- [x] All env vars configured
- [x] Bot deployed and running 24/7
- [x] DRY_RUN=false, TEST_USER_ONLY for safe testing
- [ ] Add volume for job persistence (optional, future)

---

## SESSION STATUS: January 31, 2026

### CURRENT STATE
- **Railway deployment is LIVE** - Bot is running on Railway 24/7
- **Bot connects to Slack successfully** - Logs show "Now connected to Slack"
- **DRY_RUN=false** - Real DMs are being sent
- **TEST_USER_ONLY=U04FX4W3D51** - Only Jay receives DMs (safety mode)
- **Knowledge base on Railway** - Full knowledge base now deployed (see below)

### KNOWLEDGE BASE ON RAILWAY (COMPLETE - TESTED ✅)

**Problem:** Claude was using fallback prompts on Railway because knowledge base files lived at `~/code/blog-writer/` which doesn't exist on Railway.

**Solution:** Copied FULL knowledge base from blog-writer to `slack-bot/knowledge/`:

```
knowledge/
├── 1-product/           # Product knowledge (6 files)
│   ├── platform-one-pager.md
│   ├── scim-one-pager.md
│   ├── technical-whitepaper.md
│   ├── security-whitepaper.md
│   ├── hitl-whitepaper.md
│   └── build-and-acceptance-plan.md
├── 2-positioning/       # Messaging (1 file, 50KB)
│   └── golden-messaging.md    # Personas, competitors, value props
├── 3-pov/               # Voice & style (3 files)
│   ├── writing-style-guide.md
│   ├── content-pillars.md
│   └── blog-templates.md
└── 5-proof/             # Data & proof (7 files)
    ├── key-statistics.md
    ├── core-insights.md
    ├── customer-quotes.md
    ├── community-feedback.md
    ├── 200-social-insights.md
    ├── approved-customer-names.md
    └── case-studies/anonymized-aggregated.md
```

**Total: 17 files, ~207KB of grounded knowledge**

Updated `promptGenerator.js` to recursively load all files with priority ordering.

**Status: TESTED AND WORKING** - Comments are now grounded in real Stitchflow data.

### WHAT WE DID THIS SESSION (January 31, 2026)

**From Previous Session (Jan 30):**
1. Fixed curly apostrophe issue - Slack uses `'` (U+2019), simplified to keyword matching
2. Fixed bot not receiving messages - Bot needs to be INVITED to #marketing-feed
3. Added post content extraction from Zap messages
4. Added TEST_USER_ONLY mode for safe testing
5. Fixed .gitignore issue (`/data/` not `data/`)
6. Deployed to Railway

**This Session (Jan 31):**
7. **Fixed DRY_RUN on Railway** - Changed to false so real DMs are sent
8. **Added full knowledge base to Railway** - 17 files, 207KB from blog-writer:
   - 1-product/ (6 files) - whitepapers, one-pagers
   - 2-positioning/ (1 file) - golden-messaging.md (personas, competitors)
   - 3-pov/ (3 files) - writing style, content pillars
   - 5-proof/ (7 files) - stats, quotes, community feedback, case studies
9. **Updated promptGenerator.js** - Recursively loads all knowledge files with priority ordering
10. **Tested full flow** - Post detected, comments grounded in real data, DM received
11. **Built roster management commands** - `/boost_roster add/edit/remove @user` with modals
12. **Updated roster** - 17 members (removed Javier, Ted, Ram)

### ENV VARS ON RAILWAY (Current)
```
SLACK_BOT_TOKEN=xoxb-...
SLACK_SIGNING_SECRET=...
SLACK_APP_TOKEN=xapp-...
MARKETING_FEED_CHANNEL=C07QEFC3TN3
SOCIAL_BOOST_CHANNEL=C0ABQRL7SBG
ANTHROPIC_API_KEY=sk-ant-...
DEBUG=true
DRY_RUN=false              # Real DMs are sent
TEST_USER_ONLY=U04FX4W3D51 # DELETE THIS TO GO LIVE WITH FULL TEAM
```

### GO-LIVE CHECKLIST
- [x] Bot deployed on Railway 24/7
- [x] Full knowledge base (17 files, 207KB)
- [x] DRY_RUN=false (real DMs)
- [x] TEST_USER_ONLY=Jay (safe testing)
- [x] Roster management commands working
- [x] Roster updated (17 members)
- [ ] **Give team a heads up**
- [ ] **Delete TEST_USER_ONLY in Railway** → Full team go-live

### WHAT'S LEFT
**ONE STEP:** Delete `TEST_USER_ONLY` from Railway variables after notifying team.

### FILES MODIFIED THIS SESSION
- `src/listeners/messages.js` - keyword matching, post content extraction, debug logging
- `src/services/assigner.js` - TEST_USER_ONLY forces test user as commenter
- `src/services/notifier.js` - TEST_USER_ONLY skips DMs to other users
- `config/accounts.json` - simplified to keyword matching
- `.gitignore` - fixed to not ignore src/data/
- `.env` - added TEST_USER_ONLY

---

## MASTER TODO LIST (Updated January 31, 2026)

### Phase 1-3: COMPLETE ✅

**All done:**
- [x] Local testing with real DMs
- [x] DM formatting verified
- [x] Comment suggestions working with full knowledge base
- [x] Done button works
- [x] Deployed to Railway (24/7)
- [x] DRY_RUN=false, TEST_USER_ONLY=Jay
- [x] Full knowledge base (17 files, 207KB) deployed and tested

### Phase 4: Soft Launch (Current)

**4.1 Testing in TEST_USER_ONLY Mode**
- [x] Post detected on Railway
- [x] Canonical message posted to #social-boost
- [x] DM received with grounded comments
- [ ] Test reaction tracking (✅💬🔁 on canonical message)
- [ ] Test T+2h summary posting
- [ ] Monitor for a few days in test mode

**4.2 Roster Management (Next Priority)**
- [ ] `/boost_roster add @user` - Add new team member
- [ ] `/boost_roster remove @user` - Remove team member
- [ ] `/boost_roster edit @user` - Edit settings via modal
- [ ] Changes persist to roster.json

**4.3 Full Team Go-Live**
- [ ] Remove TEST_USER_ONLY env var on Railway
- [ ] Monitor first real boost with full team
- [ ] Gather feedback on DM experience
- [ ] Check cooldowns work (no double-DMs in 24h)

### Phase 5: Polish & Enhancements (Future)

- [ ] Poster nudge DM (remind author to stay active)
- [ ] Add more accounts (Shankar X, company X)
- [ ] Analytics/reporting (weekly summary)
- [ ] Admin dashboard in Slack App Home
- [ ] Error alerts to admin
- [ ] Persistent storage volume on Railway

### Phase 5: Polish & Enhancements (Future)

**5.1 Poster Nudge Feature**
- [ ] When boost starts, DM the post author
- [ ] Remind them to stay active on LinkedIn/X
- [ ] Tell them to reply to comments (algorithm boost)
- [ ] Include timing guidance (stay active 30-60 min)

**5.2 More Accounts**
- [ ] Add Shankar's X account to config
- [ ] Add any other team members who post
- [ ] Add company X account if not already

**5.3 Analytics & Reporting**
- [ ] Track: posts boosted, DMs sent, participation rate
- [ ] Weekly summary posted to #social-boost or #marketing
- [ ] Dashboard showing boost effectiveness over time

**5.4 Admin Features**
- [ ] Slack App Home tab with status dashboard
- [ ] Show active boosts, recent completions
- [ ] Quick actions (cancel boost, re-send DMs)

**5.5 Error Handling & Alerts**
- [ ] Catch and log all errors gracefully
- [ ] DM admin (Jay?) when errors occur
- [ ] Auto-retry failed DMs once

---

## Quick Reference

**Start bot locally:**
```bash
cd /Users/jaysrinivasan/code/social-writer/slack-bot
node src/app.js > /tmp/bot-output.log 2>&1 &
tail -f /tmp/bot-output.log
```

**Stop bot:**
```bash
pkill -f "node src/app.js"
```

**Test post format for #marketing-feed:**
```
Jay's LinkedIn post is live!
[Your post content here]
https://www.linkedin.com/posts/jaysrinivasan1_test
```

**Check job status:**
```bash
cat data/jobs.json | jq '.jobs[-1]'
```

**Check who's available now:**
```bash
echo "Kolkata: $(TZ=Asia/Kolkata date '+%H:%M')"
# Available if between 10:00-23:00
```

---

## Files to Know

| File | Purpose |
|------|---------|
| `src/app.js` | Main entry point, wires everything together |
| `src/listeners/messages.js` | Detects posts, extracts content |
| `src/services/promptGenerator.js` | Generates comments via Claude |
| `src/services/assigner.js` | Picks who gets DM'd |
| `src/services/scheduler.js` | Wave timing |
| `src/templates/messages.js` | All Slack message formats |
| `config/roster.json` | Team members (edit to add/remove people) |
| `config/accounts.json` | Which accounts trigger boosts |
| `.env` | Secrets (never commit!) |
| `data/jobs.json` | Active/completed boost jobs |

---

## Watched Accounts (config/accounts.json)

**Current accounts that trigger boosts when detected in #marketing-feed:**

| Account | Platform | Keywords | Status |
|---------|----------|----------|--------|
| Jay | LinkedIn | "Jay" | ✅ Active |
| Jay | X/Twitter | "Jay" | ✅ Active |
| Shankar | LinkedIn | "Shankar" | ✅ Active |
| Valli | LinkedIn | "Valli" | ✅ Active |
| Jayanth | LinkedIn | "Jayanth" | ✅ Active |
| Stitchflow | LinkedIn | "Stitchflow", "New LinkedIn Social Post" | ✅ Active |
| Stitchflow | X/Twitter | "Stitchflow", "New X Social Post" | ✅ Active |

**How detection works:**
1. Zap posts to #marketing-feed with message like "Jay's LinkedIn post is live!"
2. Bot checks if message contains a keyword (e.g., "Jay") AND a LinkedIn/X URL
3. If match found, boost is triggered

**To add a new account:**
```json
{
  "id": "newperson_linkedin",
  "name": "New Person",
  "platform": "linkedin",
  "keywords": ["New Person", "NewPerson"],
  "boost": true
}
```

**To disable an account:** Set `"boost": false`

**After editing:** Push to GitHub → Railway auto-deploys

---

### Architecture Summary

```
#marketing-feed (Zap posts here)
        │
        ▼
┌─────────────────────────────────────────┐
│  messages.js                            │
│  - Detects LinkedIn/X URLs              │
│  - Matches keywords (Jay, Shankar...)   │
│  - Extracts post content from message   │
└─────────────────────────────────────────┘
        │
        ▼
┌─────────────────────────────────────────┐
│  app.js onUrlDetected                   │
│  - Creates boost job (store.js)         │
│  - Posts canonical to #social-boost     │
│  - Creates assignment (assigner.js)     │
│  - Generates batch comments (Claude)    │
│  - Updates canonical with details       │
│  - Schedules waves (scheduler.js)       │
└─────────────────────────────────────────┘
        │
        ├── T+2min: Wave 1 DMs (commenters + first reactors)
        ├── T+15min: Wave 2 DMs (remaining reactors)
        └── T+2h: Summary posted as thread reply
```

**Key Files Changed Today:**
- `src/listeners/messages.js` - keyword matching, post content extraction
- `src/services/promptGenerator.js` - knowledge base loading, batch generation
- `src/services/notifier.js` - updateCanonicalMessage()
- `src/templates/messages.js` - canonical message with assignment details
- `config/accounts.json` - keyword-based matching for all accounts
- `src/app.js` - post content flow, canonical message update

---

### Commands to Run

**Start bot:**
```bash
cd /Users/jaysrinivasan/code/social-writer/slack-bot
node src/app.js > /tmp/bot-output.log 2>&1 &
```

**Watch logs:**
```bash
tail -f /tmp/bot-output.log
```

**Test detection (post to #marketing-feed):**
```
Jay's LinkedIn post is live!
ADP serves 1 in 6 American workers. No SCIM.
https://www.linkedin.com/posts/jaysrinivasan1_test
```

**Check current assignments:**
```bash
cat data/jobs.json | jq '.jobs[-1] | {id, postContent, generatedComments}'
```

**Check who's available:**
```bash
echo "Kolkata: $(TZ=Asia/Kolkata date '+%H:%M')"
# If 10:00-23:00, India team is available (all 17 members)
# If 23:00-10:00, quiet hours - no one available
```

---

## Session: February 2, 2026

### Bug Fixed: Bot Not Processing Zap Messages

**Problem:** Bot was running on Railway but never sent DMs. Posts were going out but no notifications.

**Investigation:**
1. Checked Railway logs - bot was online and receiving messages
2. Every message showed: `[MSG] Skipping - has subtype: bot_message`
3. Root cause: Zapier posts to Slack as `bot_message` subtype, but code was filtering ALL subtypes

**The Bug (src/listeners/messages.js):**
```javascript
// This filtered out ALL messages with any subtype - including Zap posts
if (message.subtype) {
  console.log(`[MSG] Skipping - has subtype: ${message.subtype}`);
  return;
}
```

**The Fix:**
```javascript
// Only skip specific subtypes, allow bot_message through
const skipSubtypes = ['message_changed', 'message_deleted', 'channel_join', 'channel_leave', 'file_share'];
if (message.subtype && skipSubtypes.includes(message.subtype)) {
  console.log(`[MSG] Skipping - has subtype: ${message.subtype}`);
  return;
}
```

**Commit:** `d015141` - "Fix: Allow bot_message subtype for Zap posts"

**Skill Extracted:** `slack-bot-message-subtype-filtering` - Documents this pattern for future Slack bots that need to react to Zapier/webhook messages.

### Bug #2 Fixed: Comment Generation Using Fallback Instead of API

**Problem:** Comments were generic (same CEO fallback prompts) instead of relating to the actual post content.

**Investigation:**
1. API key was set and working
2. API was returning good, relevant comments
3. But final result was still fallback prompts

**The Bug (src/services/promptGenerator.js line 375):**
```javascript
// Regex only matched "Jay:" format
const personMatch = trimmed.match(/^([A-Za-z]+):/);

// But Claude API returns "Jay (CEO):" format - didn't match!
```

**The Fix:**
```javascript
// Updated regex to handle optional (role) suffix
const personMatch = trimmed.match(/^([A-Za-z]+)(?:\s*\([^)]+\))?:/);
```

**Commit:** `db9c3a3` - "Fix: Regex to parse API response with role in header"

**Verified:** Now generates relevant comments about the actual post content (JIT/offboarding).

### Current Status

- **Fix deployed to Railway** via GitHub push (auto-deploy)
- **Waiting for verification** - Next Zap post should trigger DM to Jay
- **Still in TEST_USER_ONLY mode** - Only Jay receives DMs until verified working

### Next Steps

1. **Wait for next Zap post** to confirm fix works
2. **Verify DM received** with comment suggestions
3. **If working:** Remove `TEST_USER_ONLY` env var from Railway → Full team go-live
4. **Monitor** first few real boosts with full team

### Go-Live Checklist (Updated)

- [x] Bot deployed on Railway 24/7
- [x] Full knowledge base (17 files, 207KB)
- [x] DRY_RUN=false (real DMs)
- [x] TEST_USER_ONLY=Jay (safe testing)
- [x] **Fixed bot_message subtype filtering** (Feb 2)
- [x] **Fixed comment parsing regex** (Feb 2) - API returns "Jay (CEO):" not "Jay:"
- [ ] **Verify both fixes work** (waiting for next Zap post)
- [ ] Give team a heads up
- [ ] Delete TEST_USER_ONLY in Railway → Full team go-live
