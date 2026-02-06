# Buffer CSV Files - Stitchflow Social Content

**Generated:** January 31, 2026
**Total: 250 posts across 7 accounts**

---

## Files

| File | Account | Platform | Posts | Schedule | Post Time (ET) |
|------|---------|----------|-------|----------|----------------|
| company-linkedin.csv | Stitchflow | LinkedIn | 42 | Jan 20 - Mar 2 | 9:00 AM |
| company-twitter.csv | Stitchflow | Twitter/X | 42 | Jan 20 - Mar 2 | 9:00 AM |
| jay-linkedin.csv | Jay (CEO) | LinkedIn | 37 | Jan 20 - Feb 25 | 9:00 AM |
| jay-twitter.csv | Jay (CEO) | Twitter/X | 74 | Jan 20 - Feb 25 | 8:00 AM + 12:30 PM |
| jayanth-linkedin.csv | Jayanth | LinkedIn | 18 | Jan 30 - Feb 16 | 9:30 AM |
| shankar-linkedin.csv | Shankar (CCO) | LinkedIn | 19 | Jan 20 - Feb 7 | 10:00 AM |
| valli-linkedin.csv | Valli | LinkedIn | 18 | Jan 30 - Feb 16 | 10:30 AM |

---

## How to Upload to Buffer

1. Go to [Buffer](https://publish.buffer.com)
2. Select the channel (LinkedIn or Twitter)
3. Click the "..." menu → **Bulk Upload**
4. Upload the corresponding CSV file
5. Review posts in the queue
6. Confirm scheduling

---

## Author Voices

| Account | Voice | Focus |
|---------|-------|-------|
| **Company** | Factual, data-forward | Product + proof points |
| **Jay** | Provocative, strategic | Calls out vendors, SCIM Tax |
| **Shankar** | Empathetic, operational | Customer stories, team relief |
| **Jayanth** | Field reporter | Cost/hours, pattern observations |
| **Valli** | Field reporter | Gap/compliance, pattern observations |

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

## Source Files

CSVs were generated from these markdown drafts:

| CSV | Source Markdown |
|-----|-----------------|
| company-linkedin.csv | `content/drafts/company-linkedin-6-weeks.md` |
| company-twitter.csv | `content/drafts/company-twitter-6-weeks.md` |
| jay-linkedin.csv | `content/drafts/all-weeks-combined-v2.md` |
| jay-twitter.csv | `content/drafts/jay-twitter-combined-2x-daily.md` |
| jayanth-linkedin.csv | `content/drafts/jayanth-linkedin-6-weeks.md` |
| shankar-linkedin.csv | `content/drafts/shankar-weeks-combined.md` |
| valli-linkedin.csv | `content/drafts/valli-linkedin-6-weeks.md` |

---

## Generation Commands

CSVs were generated using `buffer/src/export-csv.js`:

```bash
# From the buffer/ directory:

# Company LinkedIn
npm run export-csv -- --file ../content/drafts/company-linkedin-6-weeks.md \
  -o ../TO_SCHEDULE/company-linkedin.csv --start-date 2026-01-20 --time 09:00

# Company Twitter
npm run export-csv -- --file ../content/drafts/company-twitter-6-weeks.md \
  -o ../TO_SCHEDULE/company-twitter.csv --start-date 2026-01-20 --time 09:00

# Jay LinkedIn
npm run export-csv -- --file ../content/drafts/all-weeks-combined-v2.md \
  -o ../TO_SCHEDULE/jay-linkedin.csv --start-date 2026-01-20 --time 09:00

# Jay Twitter (2x daily)
npm run export-csv -- --file ../content/drafts/jay-twitter-combined-2x-daily.md \
  -o ../TO_SCHEDULE/jay-twitter.csv --start-date 2026-01-20 --time 08:00 --time-pm 12:30

# Jayanth LinkedIn
npm run export-csv -- --file ../content/drafts/jayanth-linkedin-6-weeks.md \
  -o ../TO_SCHEDULE/jayanth-linkedin.csv --start-date 2026-01-30 --time 09:30

# Shankar LinkedIn
npm run export-csv -- --file ../content/drafts/shankar-weeks-combined.md \
  -o ../TO_SCHEDULE/shankar-linkedin.csv --start-date 2026-01-20 --time 10:00

# Valli LinkedIn
npm run export-csv -- --file ../content/drafts/valli-linkedin-6-weeks.md \
  -o ../TO_SCHEDULE/valli-linkedin.csv --start-date 2026-01-30 --time 10:30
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

## Posting Schedule

**All times Eastern Time (ET)**

| Time (ET) | Account | Platform | IST |
|-----------|---------|----------|-----|
| 8:00 AM | Jay | Twitter AM | 6:30 PM |
| 9:00 AM | Company | LinkedIn | 7:30 PM |
| 9:00 AM | Company | Twitter | 7:30 PM |
| 9:00 AM | Jay | LinkedIn | 7:30 PM |
| 9:30 AM | Jayanth | LinkedIn | 8:00 PM |
| 10:00 AM | Shankar | LinkedIn | 8:30 PM |
| 10:30 AM | Valli | LinkedIn | 9:00 PM |
| 12:30 PM | Jay | Twitter PM | 11:00 PM |

**Rationale:** US morning = India evening, so team can engage immediately.

---

## Timezone

**All times in CSVs are Eastern Time (ET / America/New_York)**

Buffer interprets CSV times based on the channel's timezone setting. Ensure your Buffer channels are set to Eastern Time, or adjust the CSV times accordingly.

---

## Notes

- Jay's Twitter uses 2x daily format (AM insight + PM data post)
- Jayanth & Valli use diverse formats (data bombs, hot takes, myth busters, etc.)
- Posts are scheduled daily (no weekend skipping by default)
- Company account doesn't self-tag; personal accounts tag @stitchflowHQ / @StitchflowHQ

---

## Workflow: After Approving New/Updated Posts

When markdown files in `content/drafts/` are updated:

1. **Regenerate the CSV** using the export-csv script:
   ```bash
   cd buffer
   npm run export-csv -- --file ../content/drafts/<author>-linkedin-6-weeks.md \
     -o ../TO_SCHEDULE/<author>-linkedin.csv --start-date <date> --time <time>
   ```

2. **Commit and push both files**:
   - The markdown file in `content/drafts/`
   - The CSV file in `TO_SCHEDULE/`

3. **Upload to Buffer** using Bulk Upload

**Example for Jayanth:**
```bash
cd buffer
npm run export-csv -- --file ../content/drafts/jayanth-linkedin-6-weeks.md \
  -o ../TO_SCHEDULE/jayanth-linkedin.csv --start-date 2026-01-30 --time 09:30
```

**Example for Valli:**
```bash
cd buffer
npm run export-csv -- --file ../content/drafts/valli-linkedin-6-weeks.md \
  -o ../TO_SCHEDULE/valli-linkedin.csv --start-date 2026-01-30 --time 10:30
```
