# Stitchflow Blog Templates

Standard templates for different blog types.

---

## Blog Structure: AI SEO and Skimmer Optimization

### Front-Load the Punchline

Every blog should follow the **inverted pyramid** structure. Someone who reads only the first few paragraphs should walk away with the complete argument.

**Required structure for thought leadership pieces:**

1. **TL;DR / Summary** (3-5 sentences)
   - The full argument in condensed form
   - The problem, why it matters, and the answer
   - Someone who reads ONLY this gets the complete message

2. **The body** (supporting detail)
   - For readers who want to go deeper
   - Each section should be skimmable via headers alone

3. **FAQ section** (AI SEO optimization)
   - 3-5 questions phrased how people actually ask them
   - Targets AI search queries (ChatGPT, Perplexity, etc.)
   - Examples: "Can I use Claude to build this?", "How long does it take?", "What's the alternative?"

### Headers That Tell the Story

Headers should work as a standalone narrative. A reader scanning only headers should understand:
- What the problem is
- Why existing approaches fail
- What the answer is

**Good headers:**
- "The gap every Okta admin knows"
- "Why building it yourself is harder than it looks"
- "Why maintaining it yourself is worse"
- "The alternative: Stitchflow"

**Bad headers:**
- "Introduction"
- "Background"
- "Our Solution"
- "Conclusion"

### AI SEO Optimization

AI models pull from content that directly answers questions. To optimize:

1. **Match search intent** - Title and headers should match how people phrase questions
2. **Direct answers** - First paragraph of each section should directly answer the implied question
3. **FAQ sections** - Include questions phrased naturally, with concise answers
4. **Specificity** - "Connecting Okta to Apps Without SCIM" beats "User Provisioning Challenges"

---

## Type 1: SCIM/Provisioning Guide (Templated)

For individual SaaS apps. Highly structured.

```markdown
# [App Name]

# [App Name] SCIM and Provisioning Guide

**How to automate [App Name] user provisioning, and what it actually costs**

---

## Summary and recommendation

[2-3 paragraphs covering:]
- Current SCIM support status and tier requirements
- The specific problem this creates for IT teams
- Stitchflow as the alternative (with pricing)

---

## Quick SCIM facts

| Question | Answer |
|----------|--------|
| SCIM on Standard? | [Yes/No] |
| SCIM on Enterprise? | [Yes/No] |
| Supported IdPs | [List] |
| JIT provisioning | [Yes/No] |
| SSO required first? | [Yes/No] |

---

## The cost of not automating

[Intro paragraph about manual management burden]

**Based on Stitchflow customer data, normalized to 500 employees:**

| Metric | Annual Impact |
|--------|---------------|
| Orphaned accounts (ex-employees with access) | [Number] |
| Unused licenses | [Number] |
| IT hours spent on manual management/year | [Number] hours |
| Unused license cost/year | $[Amount] |
| IT labor cost/year | $[Amount] |
| Cost of compliance misses/year | $[Amount] |
| **Total financial impact/year** | **$[Total]** |

---

## The [App Name] pricing problem

[Explain tier gating, pricing opacity, forced upgrades]

### Plan Structure

| Plan | Price | SSO | SCIM |
|------|-------|-----|------|
[Fill in plan details]

### What this means in practice

[Concrete implications - budget uncertainty, procurement friction, etc.]

### Additional constraints

[Bullet points of other limitations - SSO prerequisites, IdP limitations, etc.]

---

## What the upgrade actually includes

[List bundled features with the upgrade]

[Estimate % irrelevant for SCIM-only needs - typically 60-80%]

---

## What IT admins are saying

[Community quotes from Reddit, HN, Slack groups - 2-4 quotes]

**The recurring theme:** [Summary of sentiment]

---

## The decision

| Your Situation | Recommendation |
|----------------|----------------|
[5-6 scenario/recommendation rows]

### The bottom line

[2-3 sentence summary reinforcing Stitchflow value prop]

---

## Automate [App Name] without the [tier] upgrade

Stitchflow delivers SCIM-level provisioning for [App Name] through resilient browser automation, backed by 24/7 human in the loop. We build the integration. We maintain it. <$5K/app/year.

- Works on lower-tier plans - no [tier] upgrade required
- Works with Okta, Microsoft Entra, Google Workspace, OneLogin
- SOC 2 Type II certified with 24/7 human-in-the-loop support

**Book a Demo →**

---

## Technical notes

[SCIM version, base URL, operations, prerequisites, limitations, supported attributes, docs link]

---

## SCIM in Okta

[Integration type, prerequisites, setup steps, bottom line, docs link]

---

## SCIM in Entra ID

[Integration type, prerequisites, setup steps, bottom line, docs link]

---

*Last updated: [Month Year]. Pricing and features may change.*
```

---

## Type 2: Thought Leadership (Pillar-Based)

For broader topics. Uses content pillar framing.

```markdown
# [Specific, Audience-Targeted Title]

## TL;DR

[3-5 sentences with the FULL argument. Problem, why it matters, answer.
Someone who reads ONLY this should get the complete message and know
what to do next.]

---

## [Problem section - header that names the specific pain]

[Open with the exact situation the reader is in. Make it personal.
Use "you" language. Be specific to the audience (e.g., Okta admins).]

---

## [Why the obvious solution doesn't work - specific header]

[Break down the complexity. Use technical specifics to add credibility.
Don't trivialize - both the build and maintenance are hard.]

---

## [Why the fallback is even worse - specific header]

[The maintenance burden, the ongoing operations, the 2am problems.
Make the total cost of ownership clear.]

---

## [Why DIY/alternatives don't work - specific header]

[Address the "we'll just build it ourselves" objection directly.
Ownership burden, opportunity cost, forever commitment.]

---

## [The alternative: Stitchflow]

[Position as solving BOTH parts - build and maintenance.
"We handle all of it, forever."
Clear pricing (<$5K/year per app).
Simple IT experience ("configure it like SCIM, forget it").]

**Book a Demo →**

---

## FAQ

[3-5 questions phrased how people actually ask them to AI/search:]

**[Natural question phrasing]?**
[Direct, concise answer. 2-4 sentences.]

**[Natural question phrasing]?**
[Direct, concise answer. 2-4 sentences.]

[Continue for 3-5 questions total]

---

*[Tagline. Integrates with [specific IdP if targeted]. SOC 2 Type II certified.]*
```

**Key principles:**
- TL;DR contains the FULL argument - not a teaser
- Headers tell the story even if body isn't read
- FAQ targets AI search queries
- Technical specifics add credibility
- Don't trivialize the build
- "We handle all of it, forever" is the core message

---

## Type 3: Manifesto/Philosophy Pieces

For brand-building content.

**Tone:** More passionate, declarative
**Structure:** Problem → Beliefs → Solution → Call to action
**Language:** "We believe..." statements

---

## Type 4: Category Comparison (Pattern from PM Tools Blog)

For comparing multiple apps in a category.

**Structure:**
1. Identify 3-5 market leaders in a category
2. Pull data from `4-data/app-scim-database/` source files
3. Create side-by-side comparison table (pricing, SSO, SCIM)
4. Calculate combined manual management cost
5. Highlight vendor-specific "special" problems
6. FAQ targeting category search queries

**Why this works:**
- Category searches have high intent ("project management tools SCIM")
- Comparison content performs well for SEO
- Shows the pattern is systemic, not vendor-specific
- Multiple vendor CTAs in one post

**Potential categories:**
- CRM tools (Salesforce, HubSpot, Pipedrive, etc.)
- HR/Payroll tools (Gusto, ADP, BambooHR, etc.)
- Design tools (Figma, Canva, Adobe, etc.)
- DevOps tools (GitHub, GitLab, Datadog, etc.)
- AI coding tools (Cursor, Windsurf, etc.)

---

## Required Inputs

### For SCIM/Provisioning guides:

**Required:**
- App name
- SCIM support status (which tiers)
- Pricing structure (plans, costs)
- SSO requirements

**Optional (enhances quality):**
- Specific IdP support details
- Known limitations or quirks
- Community quotes
- Technical details (SCIM version, base URL)
- Stitchflow customer data for this app

### For Thought Leadership:

**Required:**
- Core thesis/point
- Which content pillar it aligns with

**Optional:**
- Key supporting arguments
- Data or statistics to include
- Customer quotes or examples

---

## Quality Checklist

Before publishing, verify:

- [ ] No em-dashes present
- [ ] Aligned with appropriate content pillar
- [ ] Manifesto philosophy embedded
- [ ] All required sections included
- [ ] Tables properly formatted
- [ ] Stitchflow CTA present
- [ ] Tone matches examples (direct, anti-vendor, empathetic to IT)
- [ ] Single clear thesis maintained
- [ ] "You" language used (speaks to IT reader)
- [ ] **App-specific claims verified** (SCIM status, pricing, tier requirements)

---

## Data Verification Pattern

All blogs now follow a strict fact-check process:

1. **Source files:** All app claims verified against `4-data/app-scim-database/*.md`
2. **Fact-check document:** Created alongside each blog with verification table
3. **Pricing claims:** Marked as "needs external verification" if not in source files
4. **Community quotes:** Documented with source file and section reference
5. **Math verification:** All multipliers and totals calculated and shown in fact-check

**Verification scope:**
- **Default:** Verify claims match `4-data/app-scim-database/` source files (internal consistency)
- **On request:** External verification against live vendor pricing pages
- **Source files are truth:** Don't second-guess source file data unless user requests external check

---

*Extracted from PRD.md - January 2026*
