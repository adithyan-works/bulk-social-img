# Week 1-2 Drafts

**For Review - January 2026**

---

## WEEK 1

---

### Mon 1/20 [MEDIUM] - Pricing Multipliers

We've been compiling pricing data on SCIM (what you need to automate adding and removing users) across a bunch of apps and the multipliers over the non-SCIM plans are wild.

5.2x more per seat if you want SCIM in GitHub. 4x in HubSpot. 3.5x in Figma.

I mean this protocol has existed since 2011. It's not expensive to build or maintain. The markup is pure margin for the app vendors.

---

### Mon 1/20 [SHORT] - Snyk Irony

Snyk is a security scanning tool. Scans your code for vulnerabilities.

Snyk has no SCIM. You can't automate who has access to your security scanner.

---

### Tue 1/21 [SHORT] - Only 8

Been building a database of SCIM pricing. Up to 552 apps. So far only 8 include SCIM on their base tier. Eight.

---

### Wed 1/22 [MEDIUM] - Database Teaser

We've been building a database of which apps support SCIM, what tier you need, what the catches are (there are so many!).

The pattern so far: 55% of apps have no SCIM at any price. Never built it. 43% have it but lock it behind enterprise tiers. The apps that just include it by default? Single digits.

---

### Thu 1/23 [SHORT] - Slack Lock-in

Slack won't ever let you downgrade from Enterprise Grid. Once you upgrade for SCIM, you're locked in permanently.

I'd be nervous about lock-in on one hand and budget/security on the other.

---

### Fri 1/24 [MEDIUM] - AI Coding Tools

Every sales rep at AI coding tool companies like Claude/Anthropic and Cursor must be thrilled right now. Engg teams (and now every other team) are adopting these faster than any category in history, and before IT even knows they exist.

At some point, someone in IT is going to ask "wait, who has access to this thing that sees all our source code?" And the answer is going to be "upgrade to Enterprise for SCIM."

That's $40/user/month additional just to turn on SCIM in Claude.

---

### Sun 1/26 [LONG] - What Manual Provisioning Actually Looks Like

Most apps don't support SCIM. We built a database of 552 apps and 61% don't support SCIM even if you pay for it.

When someone joins or leaves, IT has to manually create or remove their account in each app.

For a company with 30 apps, that's 30 admin panels, 30 sets of permissions to configure, 30 places to remember to revoke access when someone leaves.

This is why orphaned accounts pile up. It's not that IT teams are careless. It's that the process doesn't scale. You're going to miss things when you're manually managing access across dozens of apps.

A new hire starts Monday. You spend an hour or two clicking through admin consoles, creating accounts, setting the right permission levels. Some apps have different role structures. Some require email verification. Some you have to wait for an invite to go through.

By the time you're done, you've touched 15-20 different systems. And you'll find out what you missed later when the new hire messages you asking why they can't access something.

The apps that do support SCIM mostly lock it behind enterprise pricing. So even if you wanted to automate this, you'd need to pay 2-4x more per seat across your whole stack.

---

## WEEK 2

---

### Mon 1/27 [MEDIUM] - Finance Tools

Easily the most ironic category of tools that lack SCIM: finance apps.

QuickBooks is the most widely used accounting software in America. No SAML. No SCIM. You authenticate with Google OAuth or email/password.

The tool handling your company's finances has 2005-era identity management.

Xero, FreshBooks, Bill.com - same story. The apps with access to your bank accounts all require manual user management.

---

### Mon 1/27 [SHORT] - 15 Years

SCIM has existed since 2011. 15 years. It's not new technology. It's not hard to build.

It's withheld as a vendor tactic.

---

### Tue 1/28 [MEDIUM] - Cost of Manual

We were able to quantify exactly how much manual app management costs companies. It's about $12K per app for every 500 employees. Real data across 1000s of apps we saw at our customers.

This is from orphaned licenses sitting around, investigating compliance gaps, and of course all the IT labor.

101 hours of IT time per app. 7 orphaned accounts on average. 12 unused licenses.

Multiply by however many apps you have.

---

### Wed 1/29 [SHORT] - ADP

ADP serves 1 in 6 American workers. No SCIM.

In our data, ADP environments have the highest orphan rate - 52 accounts that should've been deprovisioned per 500 employees.

---

### Thu 1/30 [LONG] - How PLG Created the SCIM Problem

PLG companies are optimized for adoption, and designed to screw IT.

These products were architected around individual accounts, not centralized identity management. By the time enterprises started asking about SCIM and automated provisioning, the core product was already built. Adding SCIM meant retrofitting something that was never part of the original design.

So most PLG companies did one of two things: build SCIM and charge a significant premium for it, or don't build it at all.

Figma charges 3.5x their base tier to unlock SCIM. Notion requires Enterprise. Slack locks it behind Enterprise Grid. The apps that spread through your company organically are the same apps that now charge the most for automated user management.

This isn't necessarily malicious - it's just the economics of building for consumers first and enterprises second. But the result is that IT teams end up manually managing user lifecycles in apps they didn't choose, that have millions of users, that clearly have the engineering resources to support SCIM.

55% of apps we've looked at have no SCIM at any price. 43% have it but lock it behind enterprise tiers. The apps that just include it by default are rare.

---

### Fri 1/31 [SHORT] - GitHub EMU

Heads up that GitHub won't let you add SCIM to an existing Enterprise account. You need to set up EMU (Enterprise Managed Users) from day one or rebuild everything.

GitHub's "SCIM" on standard Enterprise orgs doesn't actually provision users. It sends email invites. That's it.

Real SCIM requires EMU, which is a whole migration.

---

### Sat 2/1 [LONG] - The Sales Stack Access Problem

Sales teams turn over at 25-35% annually - higher than most other departments. They also have access to some of your most sensitive data: customer lists, deal terms, pricing, recorded calls, competitive intelligence.

When a sales rep leaves, there's a window between when they give notice and when they actually lose access to everything. In most companies, that window is measured in days, sometimes longer.

During that time, they can still log into Salesforce and export customer data. Still access ZoomInfo and download prospect lists. Still pull call recordings from Gong.

This isn't a hacking scenario. It's just normal access that hasn't been revoked yet.

The tools that would fix this - automated deprovisioning through SCIM - exist. Salesforce has SCIM. HubSpot has SCIM. Gong, ZoomInfo, Outreach all have SCIM.

But they all lock it behind enterprise pricing. Salesforce charges about 2x their standard tier. HubSpot around 4x. The pattern is consistent across the category.

So companies either pay significantly more across their entire sales stack to get automated offboarding, or they rely on manual processes and hope nothing falls through the cracks during the highest-turnover period in the highest-risk department.

---

## Killed Posts

- ~~Gusto one-way~~ (not interesting enough)
- ~~ClickUp IdP discrimination~~ (not interesting enough)
- ~~Sales stack short~~ (too obvious)
- ~~Datadog broken~~ (too niche)
- ~~Reddit quote "Every Monday..."~~ (just restates problem)
- ~~GitHub EMU duplicate~~ (combined into one post)

---

## Notes

**Jay's edits incorporated:**
- "We've been" not "Been" (company voice)
- AI Coding Tools: Named Claude/Anthropic and Cursor specifically, $40/user/month
- Manual Provisioning: Lead with "We built a database of 552 apps and 61%"
- PLG: Punchier opener "designed to screw IT"
- Combined GitHub posts into one
- Removed Reddit quote post

**Rules reminder:**
- NO fabricated customer stories or quotes
- Only use real quotes from Reddit/HN/community sources

---

*Ready for final review.*
