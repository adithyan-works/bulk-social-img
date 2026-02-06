## PRD: Stitchflow Social Engagement Orchestrator (Slack)

### Document purpose

Define a Slack-based system that reliably orchestrates early engagement (likes, comments, limited shares/RTs) across a 20–30 person team to improve distribution of Stitchflow social posts on LinkedIn (primary) and X (secondary), while remaining organic, policy-safe, timezone-aware, and measurable.

---

## 1) Context and goals

### Company context

Stitchflow sells a SCIM bridge to IT teams (200–5,000 employees). Content themes: SCIM Tax, manual provisioning pain, vendor call-outs, data insights. Platforms: LinkedIn primary, X secondary. Accounts: Jay, Shankar, Stitchflow brand, team members, parody accounts (SCIM Reaper, IT Confessionals).

### Primary goal

Increase meaningful early distribution and downstream GTM impact by coordinating **high-quality early comments + poster replies**, with staggered participation and minimal reshares, then measure impact on external engagement and pipeline proxies.

### Success metrics (first 30–60 days)

**Execution (controllable)**

* ≥80% of "comment duty" assignments completed within window
* Median time-to-first comment: LinkedIn <10 min; X <5 min
* Poster reply rate to early comments: ≥90% within first hour

**External response (most important leading indicator)**

* External comments within 2 hours: median improves vs baseline
* External engagement rate (external comments / total comments) improves vs baseline

**Downstream (proxy)**

* Increase in inbound DMs / profile views after high-performing posts
* Demo form "How did you hear about us?" includes social mentions more frequently
* Optional: uplift in visits to key pages during high-performing posts (UTM when used)

---

## 2) Key insights to encode in product behavior

### LinkedIn

* Early meaningful comments and threaded conversation matter most in first 60–90 minutes.
* Personal profiles outperform brand pages; founders are primary distribution.
* Over-coordination and repetitive patterns risk throttling; avoid employee-dominated threads.

### X

* Velocity in first 5–30 minutes matters.
* RT/QT + replies (and author responses) are more important than likes.
* Overly synchronized behavior risks spam detection.

Implication: the system must emphasize **comment duty + poster replies**, stagger engagement windows, and cap employee thread dominance.

---

## 3) Non-goals and constraints

### Non-goals (explicit)

* No automation of likes/comments/shares on platforms.
* No scraping LinkedIn or verifying engagement via LinkedIn APIs.
* No "shaming" lists or negative leaderboards.
* No cross-platform credential storage for employee accounts.

### Constraints

* Buffer API not available; publishing occurs via Buffer + Zap.
* Team distributed across US + India; quiet hours required.
* Must feel organic; avoid detectable engagement pod patterns.

---

## 4) Users and roles

### Roles

1. **Poster** (Jay/Shankar/team member): publishes post; must be responsive in first hour
2. **Comment duty** (small rotating group): 1–2 assigned per post; must leave a substantive comment
3. **Reactors** (larger group): leave a reaction/like in assigned window
4. **Amplifiers** (small group): optional reshare/RT/QT when appropriate
5. **Admins** (Marketing/RevOps): manage roster, assignments, reporting

### Participation model

* Program opt-in by default; individuals can opt out or snooze.
* Comment duty is rotational and expected, but with easy swap and backup.

---

## 5) Trigger and workflow

### Trigger source

**Primary trigger:** new post notifications in `#marketing-feed` (posted by Zap from Buffer). This is the source of truth that a post is live and includes the link.

**Fallback trigger:** manual Slack command `/boost <url>`.

### Workflow: from post-live to wrap-up

**Step 0: Detect new post**

* Bot listens to messages in `#marketing-feed`.
* If message contains a recognized LinkedIn or X URL and matches expected formatting, create a **Boost Job**.

**Step 1: Announce in `#social-boost`**
Bot posts a canonical message:

* Account + platform
* Direct URL
* Engagement timeline (waves)
* "Comment prompts" (not scripts)
* Reaction legend for self-report tracking:

  * ✅ = reacted/liked
  * 💬 = commented/replied
  * 🔁 = reshared/RT/QT

**Step 2: Targeted notifications (DM-first)**
Bot sends DMs to assigned users:

* Comment duty (1–2 people): includes 2–4 suggested comment prompts/options, with instruction to personalize
* Reactor Wave 1 and Wave 2: short "go now" message with link
* Amplifiers (optional): only if the post meets a threshold (see below), or for pre-designated high-priority posts

**Step 3: Poster presence nudge**
Bot DMs poster:

* "Be active for 60 min. Reply to early comments promptly."
* Optionally show a checklist: reply to each comment, ask one follow-up question.

**Step 4: Auto-summary**
At T+2h bot posts a summary in the thread:

* #✅ / #💬 / #🔁 reactions (Slack reactions, not platform-verified)
* Completion for comment duty
* Optional highlight: "Top comment duty completions this week" (positive-only)

---

## 6) Platform-specific orchestration rules

### A) LinkedIn playbook (default)

**Objective:** seed a real conversation without employee-only dominance.

**Timing**

* 0–2 min: no mass action; poster may add 1st comment (optional)
* 2–15 min: Wave 1

  * 1–2 comment duty comments (staggered)
  * 5–7 reactions
* 15–45 min: Wave 2

  * optional 1 additional comment if needed
  * 5–8 reactions
* 45–90 min: organic window; no extra pushes unless external engagement is strong
* 90–120 min: optional revive (1 comment) only if post is stalling

**Caps and guardrails**

* Internal comments in first hour: **max 2–3**
* Total internal comments: **max 5** (exception: if thread is dead and you choose to seed 1 more)
* Reshares: **default 0**; max **1–2** per post and only if the person can add a genuine perspective

**Comment quality minimum**

* 15+ words, references a specific point, asks a question or adds nuance.
* No generic praise as default.

### B) X playbook (default)

**Objective:** velocity + conversation in first 30 minutes.

**Timing**

* 0–5 min: 2–3 RT/QT + 1 reply
* 5–20 min: 2–4 more RT/QT + 1–2 replies
* Poster responds quickly to replies
* After 30 min: stop orchestrating unless external replies are active

**Caps**

* QT: 1–3 max per post (must be distinct)
* Replies: 2–4 early replies max (do not dominate thread with employees)

---

## 7) Parody accounts policy (encoded in system)

Default rule: parody accounts are **not included** in coordinated waves.

Allow limited participation only when explicitly flagged:

* Parody account engagement can occur on **≤20%** of corporate/founder posts
* If engaged, do it **after 2 hours** (to avoid obvious "owned by same team" patterns)
* No repetitive auto-boost behavior

Implementation:

* Parody accounts are a separate roster group with default "excluded from boost jobs."

---

## 8) Wave assignment, rotation, and timezones

### Roster fields

* slack_user_id
* timezone (IANA)
* eligibility: LinkedIn yes/no, X yes/no
* role preferences: can_comment yes/no, can_amplify yes/no
* quiet hours (default 08:00–18:00 local)
* opt-out status

### Rotation rules

* Weekly rotation for:

  * Comment duty group
  * Reactor wave membership
* Constraints:

  * No one on comment duty on consecutive posts
  * Max comment duty per person: **1/week** (configurable)
  * Bot randomly excludes ~10–15% eligible reactors per post to reduce pattern repetition ("entropy")

### Timezone behavior

* Bot only DMs users who are inside local quiet hours.
* If a post goes live outside a cohort's hours, that cohort is skipped for that post; wave sizes auto-rebalance.

---

## 9) Amplifier logic (when to reshare)

Default stance: reshares are rare on LinkedIn; selective on X.

Trigger rules for optional amplifiers:

* If within 45 minutes the post has:

  * at least X external comments (configurable; start with 1–2), OR
  * early engagement looks healthy (manual flag by admin), then:

    * bot pings 1–2 amplifiers to reshare with a real angle
* If no external engagement, do not "force" reshares.

---

## 10) Slack UX requirements

### Channels

* `#marketing-feed`: input trigger channel (Zap posts live links)
* `#social-boost`: canonical orchestration + summaries

Optional:

* `#social-ops` for admin-only logs and errors
* `#social-swaps` for comment duty swaps

### Commands

* `/boost <url> [platform] [account]` (manual trigger)
* `/boost_skip` (mark a feed message as non-post)
* `/boost_snooze <duration>` (user opt-out for period)
* `/boost_optout` (indefinite opt-out)
* `/boost_roster add|remove|set` (admin)
* `/boost_report week|month` (admin summary)

### Message templates (high-level)

* Canonical post message includes:

  * link
  * "What to do" per platform
  * comment prompts (2–4) + "personalize; don't copy/paste"
  * wave timing
  * reaction legend

### Tracking mechanism

* Slack reactions on the canonical message are the primary tracking.
* Optionally allow "comment duty completed" via DM button: "I commented" (still self-reported).

---

## 11) Data model (minimum)

**Post**

* id, platform, account, url, timestamp_detected
* poster_slack_user_id (if known)
* priority (normal/high)
* status (active/complete/cancelled)
* wave_plan (computed)

**User**

* slack_user_id, timezone, eligibility flags, role preferences, quiet hours, optout status

**Assignment**

* post_id, slack_user_id, role (comment/react/amplify), wave, due_time, completed (bool), completed_at

**Metrics (self-reported)**

* post_id, slack_reactions_count ✅/💬/🔁 at T+2h
* optional manual entry by poster: impressions_2h, impressions_24h, external_comments_2h, etc.

---

## 12) Measurement and reporting

### Automated weekly report (Slack)

* # posts boosted
* comment duty completion rate
* median time-to-first 💬 reaction
* top posts by internal participation (positive-only)
* optional: list of posts where poster did not respond within 60 minutes (admin-only)

### Manual capture (recommended)

* For high-priority posts only: poster logs impressions at 2h/24h using `/social-log` command (optional to implement early).

### Pipeline hooks (outside bot core, but required in GTM process)

* Demo form includes "How did you hear about us?" (mandatory)
* UTM conventions for any shared links in first comment/reply

---

## 13) Phased delivery plan

### Phase 1 (ship first)

* Trigger from `#marketing-feed` + `/boost` fallback
* Post canonical message to `#social-boost`
* DM comment duty + wave reactors
* Quiet hours enforcement
* Reaction-based tracking + T+2h summary
* Roster management commands

### Phase 2

* Rotation engine + entropy skip
* Amplifier gating logic based on early health signals
* Optional poster reminders and "reply checklist"
* Weekly report

### Phase 3

* Optional gamification (positive-only leaderboard)
* Post-type tagging (theme) to power better comment prompts
* Lightweight experimentation mode (A/B wave settings)

---

## 14) Risks and mitigations

### Risk: looks like an engagement pod

Mitigations:

* cap early internal comments
* rotate participants
* randomized delays and skip fraction
* avoid scripted comments; provide prompts only
* prioritize external engagement and external reply threads

### Risk: notification fatigue

Mitigations:

* quiet hours
* max pings per user per day
* opt-out/snooze commands
* keep waves DM-only; keep channel clean via threads

### Risk: insufficient external engagement (employee-only threads)

Mitigations:

* cap internal comments and stop pushing if post isn't attracting externals
* cultivate "friendly external" commenters over time (non-transactional)

---

## 15) Acceptance criteria (V1)

* Bot reliably detects posts from `#marketing-feed` and posts an orchestration message within 60 seconds.
* Comment duty DMs include link + prompts and are timezone-compliant.
* Waves are triggered with correct membership and timing.
* Bot posts T+2h summary with reaction counts.
* Admin can manage roster and users can snooze/opt out.

---

If you want the next step, I can translate this PRD into an implementation spec: Slack event subscriptions/scopes, the exact parsing rules for `#marketing-feed`, and concrete message/DM templates for LinkedIn vs X.
