# Buffer CSV Files - Stitchflow Social Content

**Generated:** January 19, 2026
**Schedule Start:** January 20, 2026

---

## Files

| File | Account | Platform | Posts | Schedule | Post Time (ET) |
|------|---------|----------|-------|----------|----------------|
| company-linkedin.csv | Stitchflow | LinkedIn | 42 | Jan 20 - Mar 2 | 9:00 AM |
| company-twitter.csv | Stitchflow | Twitter/X | 42 | Jan 20 - Mar 2 | 9:00 AM |
| jay-twitter.csv | Jay (CEO) | Twitter/X | 74 | Jan 20 - Feb 25 | 8:00 AM + 12:30 PM |
| jay-linkedin.csv | Jay (CEO) | LinkedIn | 6 | Jan 20 - Jan 25 | 9:00 AM |
| shankar-linkedin.csv | Shankar (CCO) | LinkedIn | 19 | Jan 20 - Feb 7 | 10:00 AM |

**Total: 183 posts**

---

## CSV Format

```
Text,Date,Link
"Post content here",2026-01-20 09:00,
```

- **Text**: Post content (quoted, with escaped quotes)
- **Date**: `YYYY-MM-DD HH:mm` format (24-hour time)
- **Link**: Optional URL (left empty for most posts)

---

## How to Upload to Buffer

1. Go to [Buffer](https://publish.buffer.com)
2. Select the channel (LinkedIn or Twitter)
3. Click the "..." menu → **Bulk Upload**
4. Upload the corresponding CSV file
5. Review posts in the queue
6. Confirm scheduling

---

## Source Files

CSVs were generated from these markdown drafts:

| CSV | Source Markdown |
|-----|-----------------|
| company-linkedin.csv | `content/drafts/company-linkedin-6-weeks.md` |
| company-twitter.csv | `content/drafts/company-twitter-6-weeks.md` |
| jay-twitter.csv | `content/drafts/jay-twitter-combined-2x-daily.md` |
| jay-linkedin.csv | `content/drafts/jay-linkedin-batch-01.md` |
| shankar-linkedin.csv | `content/drafts/shankar-weeks-combined.md` |

---

## Generation Script

CSVs were generated using `buffer/src/export-csv.js`:

```bash
# From the buffer/ directory:

# Company LinkedIn
npm run export-csv -- --file ../content/drafts/company-linkedin-6-weeks.md \
  -o ../TO_SCHEDULE/company-linkedin.csv --start-date 2026-01-20 --time 09:00

# Company Twitter
npm run export-csv -- --file ../content/drafts/company-twitter-6-weeks.md \
  -o ../TO_SCHEDULE/company-twitter.csv --start-date 2026-01-20 --time 09:00

# Jay Twitter (2x daily)
npm run export-csv -- --file ../content/drafts/jay-twitter-combined-2x-daily.md \
  -o ../TO_SCHEDULE/jay-twitter.csv --start-date 2026-01-20 --time 08:00 --time-pm 12:30

# Jay LinkedIn
npm run export-csv -- --file ../content/drafts/jay-linkedin-batch-01.md \
  -o ../TO_SCHEDULE/jay-linkedin.csv --start-date 2026-01-20 --time 09:00

# Shankar LinkedIn
npm run export-csv -- --file ../content/drafts/shankar-weeks-combined.md \
  -o ../TO_SCHEDULE/shankar-linkedin.csv --start-date 2026-01-20 --time 10:00
```

---

## Script Options

| Option | Description | Default |
|--------|-------------|---------|
| `-f, --file <path>` | Source markdown file | Required |
| `-o, --output <path>` | Output CSV path | `[input]-buffer.csv` |
| `--start-date <date>` | First post date (YYYY-MM-DD) | Tomorrow |
| `--time <time>` | Post time (HH:mm) | 08:00 |
| `--time-pm <time>` | PM time for 2x daily content | 12:30 |
| `--posts <numbers>` | Export specific posts only | All |
| `--weekdays-only` | Skip Sat/Sun | false |

---

## Posting Schedule Rationale

Times optimized for US audience with India-based team engagement:

- **8:00 AM ET** = 6:30 PM IST (India team can engage immediately)
- **9:00 AM ET** = LinkedIn golden hour for US business
- **10:00 AM ET** = Staggered to avoid same-time posts
- **12:30 PM ET** = Lunch engagement window for 2x daily

---

## Timezone

**All times in CSVs are Eastern Time (ET / America/New_York)**

Buffer interprets CSV times based on the channel's timezone setting. Ensure your Buffer channels are set to Eastern Time, or adjust the CSV times accordingly.

---

## Notes

- Jay's Twitter uses 2x daily format (AM insight + PM data post)
- Posts are scheduled daily (no weekend skipping by default)
- Company accounts tag @stitchflowHQ / @StitchflowHQ where appropriate
