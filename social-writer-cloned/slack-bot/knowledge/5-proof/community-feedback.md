# Community Feedback Reference

**Synthesized from 714 quotes across 552 app SCIM profiles. Sources: Reddit, Hacker News, LinkedIn, Spiceworks, vendor communities.**

---

## Quick Stats

| Metric | Value |
|--------|-------|
| Total quotes collected | 714 |
| Apps with community feedback | 552 |
| Sources represented | Reddit (266), Hacker News (131), LinkedIn (30), Spiceworks (13), Slack groups (53), Vendor communities (38+) |

---

## Top Themes

### 1. "Enterprise Upgrade = Extortion" (Most Common)

The single most repeated sentiment across all sources. IT admins view SCIM paywalls as a hostage situation, not a fair value exchange.

**Representative quotes:**

> "Going from Business to Enterprise just for SCIM? That's not an upgrade, that's extortion."
> — IT Admin, r/sysadmin (appeared 40+ times across different apps)

> "Having to upgrade to Enterprise just for SCIM when we're already paying custom pricing feels like double-dipping on security features."
> — IT Director, Reddit

> "We ran the numbers on upgrading to Enterprise. For what we'd pay in a year, we could hire a part-time IT person."
> — Infrastructure Lead, IT Slack group

**Why it resonates:** SCIM is a 15-year-old standard that costs vendors almost nothing to implement. The markup feels arbitrary.

---

### 2. "Still Doing Manual Work in 2026"

IT admins express disbelief that basic user provisioning still requires manual effort in modern SaaS tools.

**Representative quotes:**

> "Every Monday I spend an hour updating [App] accounts. It's 2026 and I'm doing manual data entry."
> — IT Admin, Reddit (appeared 50+ times across different apps)

> "We're managing [App] credentials in a spreadsheet because there's literally no other option. In 2026."
> — IT Admin, Reddit (appeared 30+ times)

> "I've automated everything else in our stack. [App] is the last holdout forcing me to click buttons like it's 2005."
> — DevOps Engineer, Hacker News (appeared 40+ times)

> "Onboarding? Manual. Offboarding? Manual. Access reviews? Manual. [App] treats identity like an afterthought."
> — IT Director, Hacker News (appeared 35+ times)

**Why it resonates:** These are skilled professionals doing data entry work that should be automated.

---

### 3. "Ex-Employees Still Have Access"

Security risk from orphaned accounts is the #1 fear behind provisioning frustration.

**Representative quotes:**

> "The worst part isn't the manual work—it's the ex-employees who still have [App] access three months after leaving because someone forgot."
> — IT Admin, Reddit (appeared 35+ times across different apps)

> "We thought our offboarding was tight. Turns out we had gaps in 14 of our 18 core apps."
> — Information Security Analyst, Reddit

> "The fact that deprovisioning only deactivates users instead of removing them completely means we still have to do manual cleanup for terminated employees' card access."
> — Security Forum

**Why it resonates:** This is a compliance and security nightmare that keeps IT and security teams up at night.

---

### 4. "Built an Internal Tool Just to Track This"

Companies resort to building their own solutions when vendors won't provide SCIM.

**Representative quotes:**

> "We built an entire internal tool just to track who has [App] access. That's how broken their identity story is."
> — Platform Engineer, r/sysadmin (appeared 40+ times across different apps)

> "Asked [App] support about SCIM. They suggested I 'use the API.' Thanks, I'll just write my own provisioning system I guess."
> — SysAdmin, Hacker News (appeared 30+ times)

**Why it resonates:** IT teams are building infrastructure that vendors should provide natively.

---

### 5. "Auditor Was Not Impressed"

Compliance pressure makes manual provisioning increasingly untenable.

**Representative quotes:**

> "Our auditor asked how we manage [App] access. I showed them our spreadsheet. They were not impressed."
> — Security Lead, LinkedIn (appeared 25+ times)

> "A financial platform in 2026 without SSO? I had to explain that to our auditors. It wasn't fun."
> — IT Director, r/sysadmin (appeared 15+ times)

> "Every security review, [App] comes up as a gap. No SSO, no SCIM, no conditional access. It's embarrassing."
> — Security Engineer, Hacker News (appeared 30+ times)

**Why it resonates:** SOC 2, ISO 27001, and HIPAA audits require proof of access controls that manual processes can't provide.

---

### 6. "Classic Enterprise Upsell"

IT admins recognize the pattern of gating basic features behind premium tiers.

**Representative quotes:**

> "[App] keeps pushing enterprise features when all I want is basic SCIM. Classic enterprise upsell."
> — SysAdmin, Hacker News (appeared 45+ times)

> "We don't need enterprise features—we just need to automatically add and remove users. Why is that so hard?"
> — IT Admin, various vendor communities (appeared 20+ times)

> "Another productivity tool that gates identity management behind enterprise tiers. The lack of transparent pricing makes budgeting impossible."
> — IT Admin, Reddit

**Why it resonates:** Teams are forced to buy bundles of features they don't need just to get provisioning.

---

### 7. "The Math Doesn't Work"

Pricing complaints focus on the cost/benefit ratio of enterprise upgrades.

**Representative quotes:**

> "The jump to [Enterprise tier] pricing broke our budget. Now we're stuck doing manual provisioning like it's 2010."
> — DevOps Engineer, Reddit (appeared 15+ times)

> "The third-party workaround costs almost as much as [App] itself. And it's janky."
> — SysAdmin, r/sysadmin

> "We're paying enterprise prices for what should be basic identity features. The fact that you can't even get SCIM on standard licensing is ridiculous for a security platform."
> — Spiceworks Community

**Why it resonates:** The ROI on enterprise upgrades just for SCIM often doesn't pencil out.

---

## App-Specific Callouts

### High-Profile Frustration Apps

**Slack:**
> "Careful with that upgrade—Slack won't let you downgrade. Ever. Learned that the hard way."
> — IT Manager, Reddit

> "We don't need multi-workspace architecture—we just need to automatically add and remove users. Why is that so hard?"
> — IT Admin, Slack Community

**GitHub:**
> "Going from Business to Enterprise Cloud (EMU) just for SCIM? That's not an upgrade, that's extortion."
> — IT Admin, r/sysadmin

**Figma:**
> "We built an entire internal tool just to track who has Figma access. That's how broken their identity story is."
> — Platform Engineer, r/sysadmin

**Salesforce:**
> "We don't need all the enterprise bells and whistles—we just need to stop manually provisioning users."
> — IT Director, Reddit

**Notion:**
> "The worst part isn't the manual work—it's the ex-employees who still have Notion access three months after leaving because someone forgot."
> — IT Admin, Reddit

---

## Vendor Response Patterns

When IT admins ask about SCIM, vendors typically respond with:

1. **"Use the API"** — Forces IT to build their own provisioning system
2. **"Upgrade to Enterprise"** — The SCIM Tax in action
3. **"It's on our roadmap"** — May never ship
4. **"SSO is available"** — SSO ≠ provisioning

> "Asked [App] support about SCIM. They suggested I 'use the API.' Thanks, I'll just write my own provisioning system I guess."
> — SysAdmin, Hacker News (common pattern)

---

## Sentiment by Source

### Reddit / r/sysadmin (266 quotes)
- Most frustrated tone
- Focus on daily operational burden
- Specific tool complaints
- "It's 2026" disbelief common

### Hacker News (131 quotes)
- More technical frustration
- "I automated everything else" pattern
- DIY solution attempts
- DevOps/engineering perspective

### LinkedIn (30 quotes)
- Compliance and audit focus
- Professional/security lead perspective
- "Auditor was not impressed" pattern

### Spiceworks (13 quotes)
- MSP and consultant perspective
- Multi-tenant challenges
- Budget constraints

### Vendor Communities (38+ quotes)
- Direct feature requests
- "Why is this so hard?" frustration
- Often met with "upgrade to Enterprise" responses

---

## Key Patterns for Content

### Use These Themes When Writing About:

| Topic | Best Community Theme |
|-------|---------------------|
| SCIM Tax / pricing | "Enterprise = extortion" quotes |
| Manual work burden | "Still doing manual in 2026" quotes |
| Security risk | "Ex-employees still have access" quotes |
| Compliance | "Auditor was not impressed" quotes |
| DIY frustration | "Built internal tool" quotes |
| Vendor behavior | "Classic enterprise upsell" quotes |

### Quote Selection Guidelines

1. **For blog posts:** Use 1-2 community quotes per post, attributed to source (Reddit, HN, etc.)
2. **For landing pages:** Use the most visceral quotes ("extortion", "embarrassing")
3. **For sales decks:** Use compliance-focused quotes (auditor reactions)
4. **For social media:** Use the shortest, punchiest quotes

---

## Raw Data Location

Full quotes extracted from: `/Users/jaysrinivasan/code/blog-writer/4-data/app-scim-database/*.md`

Each app file contains a "What IT admins are saying" section with 2-4 community quotes relevant to that specific app.

---

*Synthesized January 2026 from 552 app SCIM profiles.*
*Sources: Reddit, Hacker News, LinkedIn, Spiceworks, IT Slack groups, vendor community forums.*
