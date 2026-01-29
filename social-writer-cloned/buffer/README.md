# Buffer Scheduler

Schedule social media content from markdown drafts to Buffer.

## Setup

### 1. Get Buffer Access Token

1. Go to [Buffer Developers](https://buffer.com/developers/apps)
2. Create a new app (or use existing)
3. Copy your access token

### 2. Configure Environment

```bash
cd buffer
cp .env.example .env
# Edit .env and add your BUFFER_ACCESS_TOKEN
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Get Your Profile IDs

```bash
npm run list-profiles
```

This will show your connected social profiles and their IDs. Add these to `.env`:

```
BUFFER_LINKEDIN_PROFILE_ID=xxx
BUFFER_TWITTER_PROFILE_ID=xxx
```

## Usage

### Preview Posts

See what will be scheduled without actually scheduling:

```bash
# Preview Twitter content
npm run preview

# Preview LinkedIn content
npm run preview -- --platform linkedin
```

### Schedule Posts

```bash
# Schedule all Twitter posts
npm run schedule

# Schedule LinkedIn posts
npm run schedule -- --platform linkedin

# Schedule specific posts (by number)
npm run schedule -- --posts 1,2,3

# Schedule from a specific file
npm run schedule -- --file ../content/drafts/jay-twitter-6-weeks.md
```

### Options

- `--platform <linkedin|twitter>` - Which platform to schedule for (default: twitter)
- `--preview` - Preview posts without scheduling
- `--posts <numbers>` - Schedule specific post numbers (comma-separated)
- `--file <path>` - Path to content markdown file

## Content Format

The scheduler reads our standard markdown format:

```markdown
### Mon 1/20 [THREAD] - Title

Tweet 1:
First tweet content here...

Tweet 2:
Second tweet content...

---

### Tue 1/21 [HOT TAKE]

Single post content here...
```

## Notes

- Posts are added to your Buffer queue - review times in Buffer dashboard
- Threads are scheduled as individual tweets (Buffer doesn't support native threads)
- For Twitter threads, consider using Twitter's native thread feature instead
- Buffer Free plan: 10 scheduled posts per channel
- Buffer Essentials: Unlimited scheduling

## Files

- `src/list-profiles.js` - List connected Buffer profiles
- `src/schedule.js` - Main scheduling script
