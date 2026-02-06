# Stitchflow Writing Style Guide

Rules and patterns for all Stitchflow content.

**The published blogs in `blogs/published/` ARE the standard.** Read them to internalize the voice. This guide captures patterns, but the blogs themselves are the source of truth for "what good looks like."

---

## Writing Craft (Learn From the Blogs)

These aren't rules to apply mechanically. They're patterns to internalize from reading the published blogs.

### Sentence Variety Serves the Argument

Short sentences punch. Longer sentences explain. Mix them based on what the point needs.

**Good:** "This is ransom economics - holding your security posture hostage until you pay."

That's one sentence with multiple clauses working together. Not everything needs to be chopped into fragments. Choppy writing sounds childish. Varied writing sounds confident.

### Concrete Beats Abstract

The published blogs are specific. They name things. They paint pictures.

| Abstract (avoid) | Concrete (use) |
|------------------|----------------|
| "managing multiple systems" | "20 browser tabs open 24/7" |
| "time-sensitive work" | "2 AM offboarding scrambles" |
| "dealing with legacy issues" | "the master CSV of users you know is out of date" |
| "security challenges" | "orphaned accounts stay active for months" |

The specific details make it real. Don't strip them out in the name of brevity.

### Data Is Woven In, Not Dropped

Numbers land when they're contextualized.

**Dropped:** "101 hours per app per year."

**Woven:** "101 hours per app, per year. That's the equivalent of 2.5 weeks of full-time work per app, every year."

The second version tells you why the number matters.

### Lists Build to Something

When using bullets, create parallelism and escalation:

**Good:**
- It's the 20 browser tabs open 24/7.
- It's the master CSV of users you know is out of date.
- It's the 30% of your stack that your Identity Provider ignores.

Each line builds on the last. The structure creates rhythm.

### The Pitch Is Earned

In the published blogs, the problem is thoroughly established before Stitchflow is mentioned. The solution section is short - because by that point, the reader already understands why it matters.

Don't bolt the pitch on. Let the argument lead there naturally.

### Confident Declarative Voice

**Hedging (avoid):** "We believe this might be a business model issue..."

**Confident (use):** "This isn't a technical limitation. It's a business model."

State things directly. The published blogs don't hedge.

---

## Tone

- **Direct and practical:** No fluff, get to the point
- **Provocative but professional:** Take clear stances, call out vendor practices
- **Empathetic to IT:** Validate their frustration, acknowledge their reality
- **Anti-corporate speak:** Plain language, avoid jargon
- **Confident:** We have the solution

---

## How to Describe Stitchflow

**Standard description:**

> Stitchflow delivers SCIM-level provisioning through resilient browser automation, backed by 24/7 human in the loop. We build the integration. We maintain it. <$5K/app/year.

**Standard $12K phrasing:**

> Not automating costs $12K per app per year in IT labor, orphaned licenses, and compliance gaps.

**The pitch formula:**
1. **The cost:** $12K/app/year in IT labor, orphaned licenses, and compliance gaps (real data from 27 orgs)
2. **What we do:** Resilient browser automation + 24/7 human in the loop
3. **What you don't do:** Build or maintain - we handle both
4. **The price:** <$5K/app/year

**Avoid these phrases:**
| Don't Say | Say Instead |
|-----------|-------------|
| "managed provisioning automation" | "SCIM-level provisioning through resilient browser automation" |
| "human-powered browser automation" | "resilient browser automation, backed by 24/7 human in the loop" |
| "we handle everything else" | "We build the integration. We maintain it." |

---

## How to Write TL;DRs

A TL;DR is NOT a compressed summary of every paragraph. It's an intuitive explanation of the **single point** of the article.

### Structure

1. **The insight** (1-2 sentences) - What's the single point? Lead with it, often bolded.
2. **The proof/context** (1-2 sentences or bullets) - Why should they believe it?
3. **The implication** (1 sentence) - So what?

### Formatting

- Short paragraphs, not walls of text
- Bullets are fine for data or lists
- Bold the opening insight
- Contextualize numbers (e.g., "a 970-employee company" not just "$1.34M")

### Example

**Bad (data dump):**
> We analyzed 500 app deployments across 150+ unique SaaS applications. Key findings: $12K per app per year in combined license waste, IT labor, and compliance costs. 101 hours of IT labor per app per year. 422 identity gaps per organization on average...

**Good (single point with structure):**
> **We measured what manual provisioning actually costs. It's worse than you think.**
>
> Across 500 app deployments:
> - $12K per app per year in IT labor, orphaned licenses, and compliance gaps
> - 101 hours of IT time per app
> - 422 identity gaps per organization - even with Okta fully deployed
>
> The worst case: a 970-employee company with 43 unautomated apps had $1.34M in exposure. This isn't carelessness. It's vendors treating automation as a premium feature.

---

## Formatting Rules

1. **NO em-dashes (-):** Use regular dashes (-), commas, or restructure sentences
2. **Heavy use of tables:** Quick facts, pricing comparisons, decision matrices
3. **Short paragraphs:** 2-4 sentences max
4. **Clear section headers:** Use ## for main sections
5. **Horizontal rules (---):** Between major sections
6. **Bold for emphasis:** Key terms, product names, important numbers
7. **Colons for lists:** Use colons before introducing lists

---

## Language Patterns

### DO use:
- "locks SCIM behind Enterprise tier"
- "forces organizations to upgrade"
- "pricing opacity" / "opaque pricing"
- "ransom economics"
- "fraction of the cost"
- "without the tier upgrade"
- "transparent, flat-rate pricing"
- "paywalled" / "gated"
- "the real job" (referring to the 30% gap)
- "the mess" / "inherited chaos"

### DON'T use:
- Em-dashes (-)
- "Stitchflow is better" (instead: "Stitchflow delivers X at Y cost")
- Corporate jargon ("leverage", "synergy", "robust solution")
- Unnecessary qualifiers ("very", "really", "extremely")
- Passive voice when active is clearer
- Hedging language ("might", "could potentially")
- LLM-isms that sound artificial (see list below)

### LLM-isms to avoid:
These phrases scream "AI wrote this":
- "Here's the uncomfortable truth"
- "Let's dive in"
- "Here's the thing"
- "It's worth noting that"
- "At the end of the day"
- "In today's fast-paced world"
- "The reality is"
- "Simply put"
- Any phrase that feels like a dramatic setup - just state the point directly

### Quantifier guidance:
- Don't overclaim. If it's "a lot" say "a lot" - don't inflate to "most"
- Be precise when you have data ("68%") and vague when you don't ("many")
- "Some" and "often" are fine - they're honest

---

## Specific Phrasings

### When describing the problem:
- "This isn't a technical constraint; it's a deliberate revenue strategy"
- "You're paying to automate what should already be there"
- "Security is binary. You don't get credit for locking the front door if you leave the garage open."

### When positioning Stitchflow:
- "We didn't build to replace your IdP. We built to make it actually work."
- "We function as a managed SCIM bridge"
- "Click-for-click parity with SCIM-enabled apps"
- "Less than $5,000 per app. Flat."

### When addressing IT reality:
- "You didn't get to design your environment from scratch on a clean whiteboard. You inherited it."
- "The tech debt from the CTO three years ago"
- "The 'temporary' internal tool that is now mission-critical"

---

## Strategic Messaging: Pitfalls to Avoid

### Don't Trivialize the Build

**Wrong:** "Building a SCIM bridge isn't hard. You could spin up a Playwright script this afternoon."

**Why it's wrong:**
- Undermines Stitchflow's value on the build side
- Encourages readers to try it themselves first
- Positions Stitchflow as only solving maintenance, not the full problem

**Right:** "Building this requires OAuth infrastructure, SCIM protocol compliance, and eventual consistency handling. The maintenance never ends."

**The framing:** Both the build AND the maintenance are hard. We handle all of it.

### Don't Send Readers to Try Alternatives First

Any framing that says "you could do X, but..." risks losing the reader to X before they finish the article.

**Wrong:** "You could use AI coding tools to build this faster, but..."

**Right:** "AI coding tools can accelerate the initial build, but they don't change the fundamental problem..." (and only say this in FAQ, not the main body)

### Be Specific, Not Broad

Titles and angles should be specific to the exact problem.

**Too broad:** "Why Automating User Provisioning Is Harder Than It Looks"
- Could apply to anything
- Doesn't signal who this is for

**Too jargon-y:** "The DIY SCIM Bridge Trap"
- "SCIM bridge" is our language, not widely understood

**Just right:** "Connecting Okta to Apps That Don't Support SCIM: The DIY Trap"
- Specific to the problem (Okta + non-SCIM apps)
- Clear audience (Okta admins)
- Clear angle (DIY doesn't work)

### Audience Targeting

It's OK (often better) to be specific about the audience in the title and throughout:

- **Q1 2026:** Okta-specific content is fine - we're targeting Okta accounts
- Reference Okta by name, speak to Okta admin experience
- Other IdPs can be mentioned in the footer/CTA, but the body can be Okta-focused

### The Two Parts Framing

When discussing DIY vs. Stitchflow, always emphasize both parts:

1. **The Build** - OAuth infrastructure, SCIM compliance, read/write path logic, security, eventual consistency handling. This is weeks of careful engineering, not a weekend project.

2. **The Maintenance** - UI changes, bot detection evolution, MFA/CAPTCHA handling, silent failures, on-call burden. This never ends.

**Key message:** "We handle all of it, forever."

### Avoid Repetitive Data in Tables

When multiple rows would have the same value, it looks like made-up data. Consolidate into a single data point instead.

**Wrong:**
```
| App | Cost |
|-----|------|
| Tool A | $11,754 |
| Tool B | $11,754 |
| Tool C | $11,754 |
```

**Right:** Remove the column and state once: "The cost of manual provisioning? Over $12K per app per year for a 500-person company."

Only show per-row data when the values actually differ meaningfully.

### Technical Depth Adds Credibility

Don't shy away from technical specifics. They make the argument concrete:

- "40+ engineering days for the first two apps"
- "OAuth 2.0 infrastructure, read path logic, write path logic"
- "SCIM timing guarantees are nearly impossible to meet through browser automation"
- "Eventual consistency handling with background retries and state reconciliation"

Technical readers respect specificity. Non-technical readers skim past it but register that we know what we're talking about.

### Data Presentation: Make Numbers Connect Logically

When presenting statistics, ensure they tell a coherent story. Don't mix overlapping data sets that create confusion.

**Wrong:**
```
- 296 apps have Okta SSO docs
- 328 apps say provisioning doesn't work
```
This is confusing - how can 328 be a subset of 296?

**Right:**
```
- 57% of apps have no SCIM at all
- 42% paywall SCIM behind Enterprise
- That's 98.8% where provisioning fails
```
Numbers build on each other logically.

### App Examples: Show Both Sides of the Problem

When listing apps, include examples from both buckets:

1. **No SCIM** - no automation path at any price (Gusto, ADP, QuickBooks, Clay)
2. **SCIM Tax** - automation exists but paywalled (Slack, Figma, Notion, HubSpot, Zendesk, Canva)

This shows the full picture: some vendors never built SCIM, others hold it hostage. Both are problems. Both feed the thesis.

### IdP Sympathy: Blame Vendors, Not Infrastructure

When writing about Okta (or any IdP), be sympathetic to the IdP:

**Wrong:** "Okta doesn't provision most apps"

**Right:** "Okta can't provision apps that deliberately refuse to expose SCIM endpoints. The problem isn't your IdP - vendors broke the ecosystem."

This matters because:
- Okta admins are our audience - don't insult their tool choice
- The villain is SaaS vendors extracting the SCIM tax, not IdP limitations
- Stitchflow complements Okta, it doesn't replace it

### Ransom Economics: Sharpen the Villain

When the blog is about the SCIM tax, make the villain explicit:

- "Vendors withhold SCIM because it's profitable"
- "Ransom economics dressed up as premium features"
- "The SCIM feature itself costs vendors almost nothing. The price difference is pure extraction."
- "This isn't a technical limitation - it's a business model"

Don't soften this to "ecosystem challenges" or "market dynamics." Call it what it is: vendors holding security hostage for profit.

### Customer vs. Industry Framing

Be careful when referencing "our customers" in problem-focused content:

**The issue:** If we say "our customers spent holidays doing manual cleanup" but we help with provisioning automation, readers might wonder why our customers still have this problem.

**Solutions:**
1. **Industry framing:** "IT teams we talked to" or "IT teams across the industry" - positions us as observers, not implicated
2. **Before/after framing:** "The work that brought them to us" - acknowledges we're solving it
3. **Long-tail framing:** "Even with core apps automated, there's always more" - honest about scope

**When to use which:**
- Empathy/brand pieces: Industry framing ("IT teams we talked to")
- Case studies: Before/after framing
- Product-focused: Long-tail framing

---

## Two Key Differentiators (Use in Every Piece)

| Differentiator | What to Say |
|----------------|-------------|
| **SCIM at a fraction of the cost** | "Get SCIM-like automation for <$5K/app/year - not the $20K-$100K enterprise upgrade" |
| **First to quantify the cost** | "We're the first to actually measure what manual provisioning costs: ~$12K/app/year" |

*No one else has this data. No one else offers this price point. Hammer these.*

---

## Persona-Specific Language

Each persona uses different language. Match their vocabulary:

| Persona | Their Language | Example Hooks |
|---------|----------------|---------------|
| **Identity Practitioner** (7%) | SCIM, JML, lifecycle, provisioning gaps, "the 80% wall" | "You've hit the Okta Workflows wall" |
| **IT Operations** (41.5%) | Hours, tickets, headcount, SLAs, burnout | "101 hours per app per year" |
| **Security** (19.9%) | SOC 2, ISO 27001, evidence, access reviews, audit findings | "The auditors will find it" |
| **IT Leadership** (15.3%) | ROI, investment completion, board-level, budget | "Complete your Okta investment" |
| **IT Support** (16.3%) | Steps, apps, new hires, mistakes, onboarding | "3 hours per new hire" |

**Key insight:** Identity Practitioners are warmest - 21% mention Okta on LinkedIn. They've tried Okta Workflows, Workato, Tines and hit the wall. Speak their language.

*For full persona details, see `2-positioning/golden-messaging.md` Section 3.*

---

## Key Quotes for Reference

### On the SCIM Tax:
> "A feature that should be standard - automated onboarding/offboarding - is locked behind aggressive enterprise pricing."

### On IT Reality:
> "You didn't get to design your environment from scratch on a clean whiteboard. You inherited it."

### On Stitchflow's Approach:
> "We don't shame your spreadsheets - we automate them. We don't demand you migrate - we integrate."

### On the Identity Gap:
> "You are only as secure as your manual workflows. Security is binary."

### On Browser Automation:
> "We don't pretend browser automation is easy. It breaks. UIs change. CAPTCHA appears. Sessions expire at 2 AM. Every other solution pretends this doesn't happen. We built for it."

---

*Last updated: January 14, 2026. Added persona language, two differentiators.*
