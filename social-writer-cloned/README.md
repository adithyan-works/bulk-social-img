# Social Writer - Stitchflow Content Engine

Generates and schedules LinkedIn and Twitter/X content for Stitchflow.

**Total: 250 posts across 7 accounts, ready for Buffer upload**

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

| Person | Platform | File | Posts | Time (ET) |
|--------|----------|------|-------|-----------|
| Company | LinkedIn | `company-linkedin-6-weeks.md` | 42 | 9:00 AM |
| Company | Twitter | `company-twitter-6-weeks.md` | 42 | 9:00 AM |
| Jay (CEO) | LinkedIn | `all-weeks-combined-v2.md` | 37 | 9:00 AM |
| Jay (CEO) | Twitter | `jay-twitter-combined-2x-daily.md` | 74 | 8:00 AM / 12:30 PM |
| Shankar (CCO) | LinkedIn | `shankar-weeks-combined.md` | 19 | 10:00 AM |
| Jayanth | LinkedIn | `jayanth-linkedin-6-weeks.md` | 18 | 9:30 AM |
| Valli | LinkedIn | `valli-linkedin-6-weeks.md` | 18 | 10:30 AM |

All content files in `content/drafts/`. All CSVs ready in `TO_SCHEDULE/`.

---

## Author Voices

| Author | Voice | Focus |
|--------|-------|-------|
| **Jay** | Provocative, strategic | Calls out vendors, SCIM Tax |
| **Shankar** | Empathetic, operational | Customer stories, team relief |
| **Company** | Factual, data-forward | Product + proof |
| **Jayanth** | Field reporter | Cost/hours, pattern observations |
| **Valli** | Field reporter | Gap/compliance, pattern observations |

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
│       ├── jay-ceo.md
│       ├── shankar-cco.md
│       ├── jayanth.md
│       └── valli.md
├── templates/           # Post templates by format
├── buffer/              # CSV export scripts
├── TO_SCHEDULE/         # Generated CSVs ready for Buffer
└── research/            # Algorithm research, best practices
```

---

## Content Sources

Content is generated from data in the `blog-writer` repo:

| Source | Purpose |
|--------|---------|
| `2-positioning/golden-messaging.md` | Core messaging, two villains framework |
| `3-pov/writing-style-guide.md` | Voice, tone, DO's and DON'Ts |
| `4-data/app-scim-database/*.md` | 721 individual app SCIM reports |
| `5-proof/key-statistics.md` | All stats (721 apps, $12K/app, 101 hours) |
| `5-proof/community-feedback.md` | 714 organic quotes |
| `5-proof/core-insights.md` | 110 ready-made content angles |

---

## Posting Schedule

**All times are Eastern Time (ET / America/New_York)**

| Account | Platform | Time (ET) | IST Equivalent |
|---------|----------|-----------|----------------|
| Jay | Twitter AM | 8:00 AM | 6:30 PM |
| Company | LinkedIn | 9:00 AM | 7:30 PM |
| Company | Twitter | 9:00 AM | 7:30 PM |
| Jay | LinkedIn | 9:00 AM | 7:30 PM |
| Jayanth | LinkedIn | 9:30 AM | 8:00 PM |
| Shankar | LinkedIn | 10:00 AM | 8:30 PM |
| Valli | LinkedIn | 10:30 AM | 9:00 PM |
| Jay | Twitter PM | 12:30 PM | 11:00 PM |

Times chosen so India team can engage immediately after posting (US morning = India evening).

---

## See Also

- `CLAUDE.md` - AI agent instructions and content rules
- `SESSION-CONTEXT.md` - Current project state
- `TO_SCHEDULE/README.md` - Details on generated CSVs
