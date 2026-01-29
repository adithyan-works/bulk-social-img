# All Weeks Combined - V3 (With Technical/Explainer Posts)

**For Review - January 2026**
**6 Weeks: Jan 20 - Mar 2**

---

## WEEK 1 (Jan 20-26)

---

### Mon 1/20 [MEDIUM] - Pricing Multipliers

We've been compiling pricing data on SCIM (what you need to automate adding and removing users) across a bunch of apps and the multipliers over the non-SCIM plans are wild.

5.2x more per seat if you want SCIM in GitHub. 4x in HubSpot. 3.5x in Figma.

I mean this protocol has existed since 2011. It's not expensive to build or maintain. The markup is pure margin for the app vendors.

This is why we built Stitchflow. You shouldn't have to pay 4x just to automate user provisioning.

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

Or you could use Stitchflow for a fraction of that.

---

### Sun 1/26 [LONG] - What Manual Provisioning Actually Looks Like

Most apps don't support SCIM. We built a database of 552 apps and 61% don't support SCIM even if you pay for it.

When someone joins or leaves, IT has to manually create or remove their account in each app.

For a company with 30 apps, that's 30 admin panels, 30 sets of permissions to configure, 30 places to remember to revoke access when someone leaves.

This is why orphaned accounts pile up. It's not that IT teams are careless. It's that the process doesn't scale. You're going to miss things when you're manually managing access across dozens of apps.

A new hire starts Monday. You spend an hour or two clicking through admin consoles, creating accounts, setting the right permission levels. Some apps have different role structures. Some require email verification. Some you have to wait for an invite to go through.

By the time you're done, you've touched 15-20 different systems. And you'll find out what you missed later when the new hire messages you asking why they can't access something.

The apps that do support SCIM mostly lock it behind enterprise pricing. So even if you wanted to automate this, you'd need to pay 2-4x more per seat across your whole stack.

That's the problem Stitchflow solves. Automated provisioning without the enterprise tax.

---

## WEEK 2 (Jan 27 - Feb 2)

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

We were able to quantify exactly how much manual app management costs companies. It's about $12K per app per year, at a 500-person company. Real data across 1000s of apps we saw at our customers.

This is from orphaned licenses sitting around, investigating compliance gaps, and of course all the IT labor.

101 hours of IT time per app. 7 orphaned accounts on average. 12 unused licenses.

Multiply by however many apps you have.

Stitchflow costs less than $5K per app. The ROI math isn't complicated.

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

This is exactly the gap Stitchflow fills. We give you provisioning automation for the apps that don't have it or charge too much for it.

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

To fix this, you need automated deprovisioning through SCIM - which exists. Salesforce has SCIM. HubSpot has SCIM. Gong, ZoomInfo, Outreach all have SCIM.

But they all lock it behind enterprise pricing. Salesforce charges about 2x their standard tier. HubSpot around 4x. The pattern is consistent across the category.

So companies either pay significantly more across their entire sales stack to get automated offboarding, or they rely on manual processes and hope nothing falls through the cracks.

Or they use Stitchflow and get automated offboarding without the enterprise upgrade.

---

## WEEK 3 (Feb 3-9) - DATABASE LAUNCH WEEK

---

### Mon 2/3 [LONG] - Database Launch Announcement

We just published the SCIM Gap Database. 552 apps analyzed. 98.7% block automated provisioning.

55% have no SCIM at any price. Never built it. 43% have it but lock it behind enterprise tiers. Only 8 apps include it on their base tier.

We built this to be a useful resource for IT teams and to help with: "Does [app] support SCIM?" "What tier do I need?" "What's the catch?" The answers were scattered across vendor docs, Reddit threads, and tribal knowledge. So we built a single place to find it all.

Search any app. See exactly what you're dealing with. Free to use.

[Link to database]

---

### Mon 2/3 [SHORT] - Database Launch (Quick Version)

We researched 550+ apps. 98.7% block automated provisioning. See this and more at The Stitchflow SCIM database.

Search any app. See if it has SCIM, what tier, pricing and catches.

[Link]

---

### Wed 2/5 [MEDIUM] - How Stitchflow Actually Works

People ask how we automate apps that don't have SCIM or APIs. Short answer: browser automation.

We log into the app like a human would. Navigate to admin settings. Create users, assign permissions, remove accounts - the same clicks your IT team does manually, but automated and reliable.

When UI changes break the automation (it happens), our engineering team fixes it. Usually within 15 minutes. 24/7.

It's not RPA. RPA tools hand you a builder and say "good luck." We build the integration, maintain the integration, and guarantee it works. You configure it in Okta like any other SCIM app and forget about it.

---

### Thu 2/6 [SHORT] - Salesforce 7x

Salesforce Starter: $25/user/month.
Salesforce Enterprise (for SCIM): $175/user/month.

7x increase. $180,000 more per year for a 100-person team just to automate who has access to your CRM.

Stitchflow does it for less than $5K.

---

### Fri 2/7 [MEDIUM] - PayPal's One-Way Door

PayPal's SCIM is irreversible. Enable it and you can never go back to manual user management.

You also can't create or delete groups via SCIM - only update existing ones. And you have to pre-convert all non-SSO users before enabling.

Most lock-in is gradual. This one is explicit.

---

### Sat 2/8 [SHORT] - QuickBooks in 2026

QuickBooks handles sensitive financial data for millions of businesses. Most popular accounting software in America.

No SAML. No SCIM. In 2026. After years of customer requests. Your only option is Google OAuth or email/password.

---

### Sun 2/9 [LONG] - 101 Hours Per App

We measured how much time IT teams spend manually managing apps without SCIM. The answer: 101 hours per app per year, at a 500-person company.

That's 2.5 weeks of full-time work. Per app. Every year. And it scales with company size.

Where does it go? Provisioning new hires. Deprovisioning terminations. Access reviews for audits. Fixing errors from all of the above.

The labor-intensive outliers are worse:
- Gainsight: 242 hours
- ClickUp: 217 hours
- AWS: 195 hours
- Monday.com: 190 hours

For a 500-person company with 16 apps without SCIM automation (our average across customers), that's 1,616 hours per year. Nearly 1 full FTE spent clicking buttons.

The math: 101 hours × $60/hour = $6,088 in labor per app. Add license waste ($3,925) and compliance gaps ($1,741). Total: ~$12,000 per app per year (at a 500-person company).

That's real money disappearing into admin consoles. This is why we built Stitchflow - to give IT teams those 101 hours back, for less than $5K per app.

---

## WEEK 4 (Feb 10-16)

---

### Mon 2/10 [MEDIUM] - HubSpot's Tier Trap

HubSpot pricing is strange. They put SCIM on their Professional plan which is 6x(!) their Starter plan. But get this - no SSO on this plan. For SSO, you need to go to the Enterprise plan which is another 1.5x bump. Weird.

---

### Tue 2/11 [SHORT] - Proofpoint Has No SCIM

Proofpoint sells email security - protection against phishing, malware, account compromise.

Proofpoint has no SCIM. When someone leaves, their access to your email security platform is removed manually.

---

### Wed 2/12 [MEDIUM] - The Provisioning Hell Index

Did a deep dive on the most painful apps to provision manually:

SAP S/4HANA: 10/10 on the scale of pain. 2-4 hours per user. Thousands of authorization objects.
Workday: 9.5/10. 45-60 minutes. The activation trap.
Epic: 9.2/10. 1-2 hours. Requires certification training in Verona, Wisconsin.
Salesforce: 8.5/10. 15-30 minutes. Hours if custom roles.

The worse the provisioning pain, the more value Stitchflow delivers.

---

### Thu 2/13 [MEDIUM] - Why Not Okta Workflows?

Common question: "Can't Okta Workflows handle this?"

Okta Workflows is great - for apps with APIs. You build a workflow, it calls the API, done.

But 55% of apps don't have provisioning APIs. There's nothing for Workflows to call. QuickBooks, Gusto, Mailchimp, Pipedrive - no API means no workflow.

Stitchflow works differently. We automate through the browser - the same way your IT team would do it manually. No API required. When you disable a user in Okta, we log into the app and remove them.

Workflows gets you 80% of your apps. We handle the other 20%.

---

### Sat 2/15 [SHORT] - Adobe's Okta Gap

Adobe supports SSO with Okta. But not SCIM.

SCIM works with Microsoft Entra ID and Google Workspace. If you standardized on Okta - the most common enterprise IdP - you get authentication but not provisioning.

Thousands of community requests over years. Still waiting.

---

### Sun 2/16 [LONG] - The Sales Stack Ransom

Sales tools hold your most sensitive data. Customer lists, deal terms, recorded conversations, competitive intel. They also have the highest turnover - 25-35% annually.

Every major vendor paywalls SCIM:
- Salesforce: Enterprise (2.1x)
- HubSpot: Enterprise (after the tier trap above)
- Gong: Enterprise + platform fee
- ZoomInfo: Elite (2.7x)
- Outreach: Contact Sales
- Apollo: Contact Sales

For a 1,000-person company, enterprise upgrades across your sales stack would cost ~$1.1M/year. That's 14 sales reps you're not hiring.

The alternative - manual management - costs $235K/year in IT labor, orphaned licenses, and compliance gaps. Nearly 3 reps worth.

When a rep leaves for a competitor, they just need access for one more day. Export the customer list from Salesforce. Download prospects from ZoomInfo. Pull call recordings from Gong. By the time IT gets the offboarding ticket, the damage is done.

This is exactly the kind of stack Stitchflow was built for. Eight tools, less than $40K/year, automated provisioning without the enterprise ransom.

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

This is why we built Stitchflow. Nobody should be losing seven figures to manual provisioning.

---

### Thu 2/20 [SHORT] - Perplexity's 50-Seat Cliff

Perplexity Pro: $20/month.
Perplexity Business (50+ users): $40/month.
Perplexity Enterprise Max: $325/month.

Teams under 50 who need SCIM? No option. You either hit 50 users or pay $3,250/year for Enterprise Max.

---

### Fri 2/21 [MEDIUM] - "Isn't This Just RPA?"

People sometimes ask if Stitchflow is just RPA. Fair question.

RPA tools give you a builder and say "good luck." You record the clicks, you maintain the scripts, you fix it when the UI changes at 2am.

Stitchflow is different:
- We build it. You don't touch the automation.
- We maintain it. UI changes are our problem.
- 24/7 engineering team with a 15-minute fix SLA.
- You configure it in Okta like any SCIM app.

We're not selling you a tool. We're selling you the outcome: when you disable someone in Okta, they lose access everywhere. That's it.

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

Either way, you're stuck paying the tax or managing manually. Unless you use Stitchflow.

---

## WEEK 6 (Feb 24 - Mar 2)

---

### Mon 2/24 [SHORT] - Gusto's Half-Measure

Gusto knows exactly when people join and leave - it's an HR system.

JIT provisioning creates users on first login. But deprovisioning? Manual. The system that knows when people leave won't act on it.

---

### Tue 2/25 [MEDIUM] - What Stitchflow Looks Like in Okta

When you add a Stitchflow integration, it shows up in Okta like any other SCIM app.

You assign groups. You map attributes. You push changes. Standard stuff.

The difference is what happens on the backend. Instead of calling an API (which the app doesn't have), we automate through the browser. Log in, navigate to user management, create/update/delete the account.

When the app changes their UI - and they do - our team fixes the automation. Usually within 15 minutes. You don't see it. It just keeps working.

From your perspective as an Okta admin, it's just another app with provisioning. Configure it and forget it.

---

### Wed 2/26 [MEDIUM] - 422 Identity Gaps (With Okta)

We looked at orgs with Okta fully deployed. Average: 422 identity gaps.

That's 422 places where offboarding is manual. Where access reviews need spreadsheets. Where the "single source of truth" isn't.

Okta handles authentication. Lifecycle management across your whole stack? That's a different problem. That's what Stitchflow solves.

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

Same-day offboarding isn't optional in healthcare. Most apps make it impossible. Stitchflow makes it automatic.

---

### Sun 3/2 [SHORT] - The Part-Time IT Person Math

"We ran the numbers on upgrading to Enterprise across our apps. For what we'd pay in a year, we could hire another IT person."

This is the math IT teams are doing. And often, hiring wins.

There's a third option: Stitchflow. Less than the enterprise upgrade, less than the hire, and the work actually gets automated.

---

## Summary

**Technical/Explainer Posts Added:**
- Week 3: "How Stitchflow Actually Works" - browser automation, 24/7 monitoring, 15-min fix SLA
- Week 4: "Why Not Okta Workflows?" - API vs browser automation, the 80/20 split
- Week 5: "Isn't This Just RPA?" - the difference between tools and outcomes
- Week 6: "What Stitchflow Looks Like in Okta" - the admin experience

**What These Posts Explain:**
1. Stitchflow uses browser automation, not APIs
2. We build AND maintain the integrations
3. 24/7 engineering team with 15-min fix SLA
4. It shows up in Okta like any SCIM app
5. We sell the outcome, not a tool

---

*Ready for review.*
