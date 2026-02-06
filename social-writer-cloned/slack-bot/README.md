# Stitchflow Social Boost Bot

Slack bot for coordinating team engagement on social media posts. Uses personalized DMs, wave scheduling, and rotation logic to avoid LinkedIn/X pod detection.

## How It Works

1. **Zap posts to #marketing-feed** when someone publishes on LinkedIn/X
2. **Bot detects the URL** and matches it to a tracked account
3. **Posts canonical message** to #social-boost with assignment details
4. **Sends personalized DMs** to assigned team members in waves
5. **Tracks reactions** (✅ liked, 💬 commented, 🔁 reshared)
6. **Posts summary** after 2 hours (LinkedIn) or 30 min (X)

## Watched Accounts

| Account | Platform | Keywords |
|---------|----------|----------|
| Jay | LinkedIn + X | "Jay" |
| Shankar | LinkedIn | "Shankar" |
| Valli | LinkedIn | "Valli" |
| Jayanth | LinkedIn | "Jayanth" |
| Stitchflow | LinkedIn + X | "Stitchflow" |

**To add/change accounts:** Edit `config/accounts.json`

## Team Roster

17 team members in `config/roster.json`:
- 8 commenters (can leave substantive comments)
- 9 react-only (like/reshare only)
- All in Asia/Kolkata timezone
- Quiet hours: 23:00-10:00 IST

**To add/change team:** Edit `config/roster.json` or use `/boost_roster` command

## Commands

| Command | Description |
|---------|-------------|
| `/boost <url>` | Manually trigger a boost for any URL |
| `/boost_snooze <duration>` | Temporarily opt out (e.g., `2h`, `1d`, `off`) |
| `/boost_roster` | View/manage team roster (admin) |

## Setup

### Prerequisites
- Node.js 18+
- Slack workspace with app installed
- Anthropic API key (for comment generation)

### Local Development
```bash
cp .env.example .env
# Fill in credentials
npm install
npm start
```

### Environment Variables
```
SLACK_BOT_TOKEN=xoxb-...
SLACK_SIGNING_SECRET=...
SLACK_APP_TOKEN=xapp-...
MARKETING_FEED_CHANNEL=C07QEFC3TN3
SOCIAL_BOOST_CHANNEL=C0ABQRL7SBG
ANTHROPIC_API_KEY=sk-ant-...
DRY_RUN=false
DEBUG=true
TEST_USER_ONLY=U04FX4W3D51  # Remove to enable full team
```

### Deployment (Railway)
Bot is deployed on Railway and auto-deploys on push to main.

To update env vars: Railway dashboard → Variables

## Configuration Files

| File | Purpose |
|------|---------|
| `config/accounts.json` | Which social accounts trigger boosts |
| `config/roster.json` | Team members and their settings |
| `knowledge/` | Stitchflow data for comment generation |

## Wave Timing

**LinkedIn:**
- Wave 1: T+2 min (commenters + first reactors)
- Wave 2: T+15 min (remaining reactors)
- Summary: T+2 hours

**X/Twitter:**
- Wave 1: Immediate
- Wave 2: T+5 min
- Summary: T+30 min

## Anti-Pod-Detection Features

- ✅ Staggers engagement over 2+ hours (not all at once)
- ✅ Rotates who engages (cooldown: 24h per person)
- ✅ 12% random skip rate (entropy)
- ✅ Personalized comment suggestions per role
- ✅ Respects quiet hours (no DMs at night)
- ✅ Varies engagement types (comment/like/reshare)

## Files

```
slack-bot/
├── src/
│   ├── app.js              # Main entry point
│   ├── listeners/          # Message & reaction handlers
│   ├── commands/           # Slash commands
│   ├── services/           # Business logic
│   ├── templates/          # Slack message formats
│   └── data/               # Store & roster management
├── config/
│   ├── accounts.json       # Tracked social accounts
│   └── roster.json         # Team members
├── knowledge/              # Stitchflow data for comments
└── data/                   # Runtime data (gitignored)
```

## More Details

See `NOTES.md` for full build notes, debugging tips, and session logs.
