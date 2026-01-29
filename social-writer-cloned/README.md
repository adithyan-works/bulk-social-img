# Social Writer - Stitchflow Content Engine

Generates and schedules LinkedIn and Twitter/X content for Stitchflow.

---

## Quick Start

```bash
# Generate CSVs for Buffer bulk upload
cd buffer
npm install
npm run export-csv -- --file ../content/drafts/company-linkedin-6-weeks.md -o ../TO_SCHEDULE/company-linkedin.csv
```

---

## Content

| Person | Platform | File | Posts |
|--------|----------|------|-------|
| Company | LinkedIn | `content/drafts/company-linkedin-6-weeks.md` | 42 |
| Company | Twitter | `content/drafts/company-twitter-6-weeks.md` | 42 |
| Jay (CEO) | Twitter | `content/drafts/jay-twitter-combined-2x-daily.md` | 74 |
| Jay (CEO) | LinkedIn | `content/drafts/jay-linkedin-batch-01.md` | 6 |
| Shankar (CCO) | LinkedIn | `content/drafts/shankar-weeks-combined.md` | 19 |

---

## Buffer CSV Export

The `buffer/` directory contains a script to convert markdown drafts to Buffer-compatible CSV files.

### Usage

```bash
cd buffer
npm install

# Basic export
npm run export-csv -- --file <markdown-file> -o <output.csv>

# With scheduling options
npm run export-csv -- \
  --file ../content/drafts/jay-twitter-combined-2x-daily.md \
  --start-date 2026-01-20 \
  --time 08:00 \
  --time-pm 12:30
```

### Options

| Option | Description | Default |
|--------|-------------|---------|
| `-f, --file` | Source markdown file | Required |
| `-o, --output` | Output CSV path | `[input]-buffer.csv` |
| `--start-date` | First post date (YYYY-MM-DD) | Tomorrow |
| `--time` | Post time (HH:mm, 24h) | 08:00 |
| `--time-pm` | PM time for 2x daily | 12:30 |
| `--weekdays-only` | Skip weekends | false |

### CSV Format

```
Text,Date,Link
"Post content",2026-01-20 09:00,
```

### Upload to Buffer

1. Go to Buffer → Publishing → Select channel
2. Click "..." → Bulk Upload
3. Upload CSV
4. Review and confirm

---

## Directory Structure

```
social-writer/
├── content/
│   ├── drafts/          # Content awaiting review
│   ├── approved/        # Ready for scheduling
│   └── published/       # Archive of posted content
├── config/
│   └── personalities/   # Voice/style guides per person
├── templates/           # Post templates by format
├── buffer/              # CSV export scripts
├── TO_SCHEDULE/         # Generated CSVs ready for Buffer
└── research/            # Algorithm research, best practices
```

---

## Content Sources

Content is generated from data in the `blog-writer` repo:
- `5-proof/key-statistics.md` - All stats and data points
- `5-proof/community-feedback.md` - 714 organic quotes
- `blogs/published/` - 40+ blogs for repurposing

---

## Posting Schedule

**All times are Eastern Time (ET / America/New_York)**

| Account | Platform | Time (ET) | IST Equivalent |
|---------|----------|-----------|----------------|
| Jay | Twitter AM | 8:00 AM | 6:30 PM |
| Company | LinkedIn | 9:00 AM | 7:30 PM |
| Company | Twitter | 9:00 AM | 7:30 PM |
| Jay | LinkedIn | 9:00 AM | 7:30 PM |
| Shankar | LinkedIn | 10:00 AM | 8:30 PM |
| Jay | Twitter PM | 12:30 PM | 11:00 PM |

Times chosen so India team can engage immediately after posting (US morning = India evening).

---

## See Also

- `CLAUDE.md` - AI agent instructions and content rules
- `SESSION-CONTEXT.md` - Current project state
- `TO_SCHEDULE/README.md` - Details on generated CSVs
