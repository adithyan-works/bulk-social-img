# Stitchflow Social Amplification Bot

Slack bot for coordinating team engagement on social media posts. Uses personalized DMs and rotation logic to avoid LinkedIn pod detection.

## Setup

1. Create a Slack App at https://api.slack.com/apps
2. Enable Socket Mode
3. Add bot scopes: `chat:write`, `commands`, `im:write`
4. Create slash commands: `/amplify`, `/engagement-stats`
5. Copy `.env.example` to `.env` and fill in credentials
6. Run `npm install && npm start`

## Commands

- `/amplify <linkedin_url> <pillar>` - Request team engagement on a post
- `/engagement-stats` - View engagement statistics

## Configuration

Edit `config/team-members.json` to configure team members and rotation rules.

## Anti-Pod-Detection Features

- Staggers engagement over 2-4 hours (not all at once)
- Rotates who engages on which posts
- Enforces cooldown between engagements per person
- Requires substantive comments (no "Great post!")
