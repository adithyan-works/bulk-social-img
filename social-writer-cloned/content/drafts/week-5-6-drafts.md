# Week 5-6 Drafts (Revised)

**For Review - January 2026**

---

## WEEK 5 (Feb 17-23)

---

### Mon 2/17 [LONG] - The 15-Tab Morning

1 new hire + 15 apps without SCIM = 47 permission screens and 2+ hours of clicking.

SAP alone: 340 permission flags across 12 modules, 25 minutes. Industry-specific CRM: 20 minutes, 47 record types. Finance system: 15 minutes, nested hierarchies. And 12 other apps: 60 minutes total.

By the time you're done, you've touched 15-20 different systems. You'll find out what you missed later when the new hire messages you asking why they can't access something.

You went into IT to build things. Instead, you're translating HR events into clicks across fifteen browser tabs.

This is what Stitchflow fixes. We turn that 2-hour morning into a single sync from your IdP. Same result, no clicking.

---

### Mon 2/17 [SHORT] - RingCentral's Pre-Purchase Trap

RingCentral's SCIM fails if you don't have pre-purchased licenses sitting unused.

So you can't actually automate provisioning. You have to manually buy licenses first, then SCIM assigns them. More manual than automated.

---

### Tue 2/18 [SHORT] - Malwarebytes Has No SCIM

Malwarebytes is endpoint protection. Security software.

No SCIM. Users get created via JIT on first login, but deprovisioning is entirely manual. Your endpoint security requires manual user management.

---

### Wed 2/19 [MEDIUM] - The $1.34 Million Company

Worst example of non-SCIM chaos we've seen - a ~1000 person retail company:

43 apps without automation. 1,008 identity gaps. 8,895 IT hours per year on manual provisioning. $565,000 in unused licenses.

Total annual impact: $1.34 million.

---

### Thu 2/20 [SHORT] - Perplexity's 50-Seat Cliff

Perplexity Pro: $20/month.
Perplexity Business (50+ users): $40/month.
Perplexity Enterprise Max: $325/month.

Teams under 50 who need SCIM? No option. You either hit 50 users or pay $3,250/year for Enterprise Max.

---

### Sat 2/22 [SHORT] - Linear 20x

Even Linear does it.

Linear Business: $9.60/user/year.
Linear Enterprise (for SCIM): ~$192-240/user/year.

20x increase. And you can't see Enterprise pricing on their website - you have to call sales.

---

### Sun 2/23 [LONG] - Why Vendors Don't Build SCIM

It's not technical. SCIM is a 15-year-old standard. Any team that can build SSO can build SCIM in a few weeks.

It's segmentation.

Free and mid-tier plans are for individuals and small teams who don't care about provisioning. Enterprise plans are for companies with IT departments who do.

SCIM is the perfect feature to draw that line. It costs nothing to withhold. It creates obvious pain at scale. It gives sales a reason to call.

The 55% that never built SCIM? They decided enterprise isn't worth the engineering investment. The 43% that paywall it? They decided it's worth more as leverage than as a feature.

---

## WEEK 6 (Feb 24 - Mar 2)

---

### Mon 2/24 [SHORT] - Gusto's Half-Measure

Gusto knows exactly when people join and leave - it's an HR system.

JIT provisioning creates users on first login. But deprovisioning? Manual. The system that knows when people leave won't act on it.

---

### Wed 2/26 [MEDIUM] - 422 Identity Gaps (With Okta)

We looked at orgs with Okta fully deployed. Average: 422 identity gaps.

That's 422 places where offboarding is manual. Where access reviews need spreadsheets. Where the "single source of truth" isn't.

Okta handles authentication. Lifecycle management across your whole stack? That's a different problem. That's what we solve.

---

### Thu 2/27 [SHORT] - Ahrefs 6x

Ahrefs Advanced: $208/month.
Ahrefs Enterprise (for SCIM): $1,249/month.

6x jump. $15,000/year for an SEO tool just to automate user provisioning.

Even then, workspace owners retain email/password backdoors despite "SSO-only mode."

---

### Fri 2/28 [MEDIUM] - Healthcare's HIPAA Problem

In healthcare, an orphaned account isn't just waste - it's a HIPAA finding.

One company we worked with: ~800 employees, healthcare. 129 identity gaps across 23 apps. 539 unused licenses. 4,550 IT hours per year.

When auditors asked for access records, the apps without SCIM meant manual exports, cross-referencing, scrambles.

Same-day offboarding isn't optional in healthcare. Most apps make it impossible.

---

### Sun 3/2 [SHORT] - The Part-Time IT Person Math

"We ran the numbers on upgrading to Enterprise. For what we'd pay in a year, we could hire a part-time IT person." - Infrastructure Lead, IT Slack group

This is the math IT teams are doing. And often, hiring wins.

---

## Killed Posts

- ~~68% Worked the Holidays~~ (stat was fabricated - doesn't exist in proof files)
- ~~Salesforce Admin Quote~~ (junk)
- ~~"That's Extortion" quote~~ (sounds fake even though it's real)
- ~~Atlassian Key Rotation~~ (cut by user)

---

## Notes

**Stitchflow mentions (3 posts):**
- 15-Tab Morning: "This is what Stitchflow fixes..."
- 422 Identity Gaps: "That's what we solve."
- Healthcare: Implied through "One company we worked with"

**Changes from previous draft:**
- Cut 68% Holidays (I made up the stat - bad)
- Cut Salesforce Admin Quote
- Cut "That's Extortion" quote
- Cut Atlassian
- Rewrote Gusto to not sound like LinkedIn slop
- Rewrote 422 Identity Gaps with cleaner prose
- Added clear Stitchflow mention to 15-Tab Morning
- Applied all user edits to $1.34M, Perplexity, Linear, Healthcare

---

*Ready for feedback.*
