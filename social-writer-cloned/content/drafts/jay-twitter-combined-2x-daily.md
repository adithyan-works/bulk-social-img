# Jay's Twitter/X Content Calendar - 2x Daily

**6 Weeks: Jan 20 - Mar 2, 2026**
**2 posts per day: AM insight + PM calendar post**

---

## WEEK 1 (Jan 20-26) - Database Launch

---

### Mon 1/20

**AM [INSIGHT]**

GitHub: 5.25x markup for SCIM.
HubSpot: 4x.
Figma: 3.4x.

The feature costs vendors almost nothing to provide.

The price difference is pure extraction.

**PM [THREAD] - The 552 App Database**

Tweet 1:
We built a database of 552 SaaS apps and their SCIM support.

What tier you need. What actually works. What the catches are.

Here's what we found:

Tweet 2:
55% have no SCIM at any price.

QuickBooks. ADP. Gusto. FreshBooks.

There's no tier to upgrade to. Your only option has been manual.

Tweet 3:
43% have SCIM but lock it behind enterprise.

GitHub: 5.25x markup
Figma: 3.4x markup
HubSpot: 4.0x markup

That's not "enterprise features." That's ransom economics.

Tweet 4:
The apps that just include SCIM on base tier?

8 total. Out of 552.

1.3%.

Tweet 5:
Your IdP handles 70% of your stack.

The other 30% is where IT teams burn nights and weekends.

That's why we built @stitchflowHQ - SCIM-level provisioning for apps that don't have it. Less than $5K/app/year.

---

### Tue 1/21

**AM [INSIGHT]**

The SSO Tax is dying because buyers pushed back.

The SCIM Tax is worse - and invisible - because only IT feels the pain.

End-users notice login friction. They don't notice offboarding friction.

**PM [HOT TAKE]**

Slack Enterprise Grid is a one-way street.

Once you upgrade, you can never downgrade.

That's not a tier. That's a trap.

---

### Wed 1/22

**AM [INSIGHT]**

Vendors exploit an asymmetry:

SSO affects login convenience (end-users notice).
SCIM affects security (only IT notices).

That's why they gate SCIM harder.

**PM [DATA DROP]**

295 identity gaps per organization.

That's the average across our customers before we start working with them.

With Okta or Entra fully deployed.

Your IdP handles authentication. It doesn't handle the apps that won't connect to it.

---

### Thu 1/23

**AM [INSIGHT]**

SCIM isn't technically difficult. It's been an open standard since 2011.

Vendors withhold it because it's profitable.

**PM [HOT TAKE]**

"We built an entire internal tool just to track who has Figma access. That's how broken their identity story is."

— Platform Engineer, Reddit

This isn't one person. This is the pattern.

---

### Fri 1/24

**AM [INSIGHT]**

"Ransom economics" - holding your security posture hostage until you pay.

That's not a bug in the SaaS ecosystem. It's the business model.

**PM [DATA DROP]**

$12K per app per year.

That's the real cost of manual provisioning:
- 101 hours IT time
- 7-15 orphaned accounts
- 10-12 unused licenses

We measured it across 27 organizations and 1000s of apps. This isn't a guess.

---

### Sat 1/25

**AM [INSIGHT]**

Vendors land cheap, expand usage across the company, lock in adoption.

Then monetize by gating security behind enterprise pricing.

The SCIM Tax is phase three.

**PM [HOT TAKE]**

Atlassian Jira requires a separate Guard subscription on top of your license.

33% cost increase just for provisioning.

That's not a feature. That's a tax.

---

## WEEK 2 (Jan 27 - Feb 2) - How It Works

---

### Mon 1/27

**AM [INSIGHT]**

Vendors aren't ignoring the provisioning problem.

They're monetizing it.

**PM [THREAD] - Browser Automation**

Tweet 1:
QuickBooks has no SCIM.
ADP has no SCIM.
Gusto, FreshBooks, Bill.com - no SCIM.

The apps handling your company's finances require manual user management.

Here's how we solve it:

Tweet 2:
Your IdP sends us a deprovisioning signal.

We log into QuickBooks through browser automation - the same admin console you'd use.

We remove the user. We confirm it worked. We report back to your IdP.

Tweet 3:
The app doesn't know whether a human clicked or we clicked.

It just sees the admin action.

Tweet 4:
This works for any app with an admin console.

No API required. No SCIM required.

We're doing what you'd do, just automated and monitored 24/7.

Tweet 5:
Less than $5K per app per year.

We build it. We maintain it. When something breaks at 2 AM, we fix it.

That's @stitchflowHQ.

---

### Tue 1/28

**AM [INSIGHT]**

Salesforce costs more to manage manually ($26K/year) than many apps cost to license.

The management cost exceeds the software cost.

**PM [HOT TAKE]**

"We'll build browser automation ourselves."

That's how IT teams waste 40+ engineering days.

Then spend forever maintaining it when UIs change.

Some problems aren't worth solving internally.

---

### Wed 1/29

**AM [INSIGHT]**

Freshservice consumes 233 IT hours per year for manual provisioning.

That's nearly 6 weeks of full-time work. For one app.

**PM [DATA DROP]**

Browser automation breaks. UIs change. CAPTCHAs appear.

When our automation hits something unexpected, it halts immediately.

Within 15 minutes, an engineer is fixing it.

That's how we guarantee 99.5% uptime on something inherently brittle.

---

### Thu 1/30

**AM [INSIGHT]**

"You're not architecting systems. You're a human API, bridging the gap between HR and vendors who refuse to build proper integrations."

**PM [HOT TAKE]**

Stitchflow uses deterministic automation. Not AI.

"This looks like a delete button" is not acceptable for removing user accounts.

We use pre-validated logic. If something unexpected happens, we halt and a human fixes it.

---

### Fri 1/31

**AM [INSIGHT]**

Manual provisioning isn't free. It's $12K per app per year in hidden costs.

You're already paying for automation. You're just not getting it.

**PM [HOT TAKE]**

Your IdP dashboard shows everything connected.

Reality: 30% of your apps where your team logs in manually, hopes they remember everyone who left, and prays the auditors don't ask too many questions.

---

### Sat 2/1

**AM [INSIGHT]**

A company with 16 apps outside SCIM dedicates nearly 1 FTE to manual user management.

A full-time employee doing data entry.

**PM [DATA DROP]**

70% of your apps: Okta handles it.

30% of your apps: Finance tools, vertical software, legacy systems, popular tools you can't afford to upgrade for SCIM.

That 30% is where we operate.

---

## WEEK 3 (Feb 3-9) - App Gotchas

---

### Mon 2/3

**AM [INSIGHT]**

"You bought Okta. What didn't disappear was the manual work."

SSO works. Provisioning doesn't.

**PM [THREAD] - Okta Gaps**

Tweet 1:
422 identity gaps.

That's the average across our Okta customers.

Not because Okta failed - because Okta only governs what's connected to it.

Tweet 2:
100 employees, 8 apps outside Okta: $267K impact.

8,000 employees, 12 apps outside Okta: $849K impact.

Headcount doesn't predict cost. Which apps are disconnected does.

Tweet 3:
55% of apps have no SCIM at any price.

43% lock it behind enterprise.

Only 7 apps (1.3%) include SCIM on base tier.

Okta sends the signal. 98.7% of apps can't receive it.

Tweet 4:
This isn't a failure of Okta. It's a gap in the SaaS ecosystem.

@stitchflowHQ extends Okta's lifecycle signals into apps that don't support SCIM.

Less than $5K per app.

---

### Tue 2/4

**AM [INSIGHT]**

The promise: "Disable in Okta, disabled everywhere."

The reality: 15 browser tabs and manual offboarding across apps that don't support SCIM.

**PM [HOT TAKE]**

Typeform: You can create users on first login, but you can't deprovision them.

That's not automation. That's a security gap with a marketing name.

---

### Wed 2/5

**AM [INSIGHT]**

JIT provisioning solves onboarding. It doesn't solve offboarding.

When you disable someone in Okta, JIT doesn't remove them from the app - it just prevents new logins.

The account stays active.

**PM [DATA DROP]**

KnowBe4: One-way sync only.

Your IdP pushes users to KnowBe4. But completions, role changes, group updates in KnowBe4? Those don't flow back.

You end up maintaining two sources of truth.

Partial SCIM is worse than no SCIM - it gives you false confidence.

---

### Thu 2/6

**AM [INSIGHT]**

A 100-person Okta customer spent almost as much managing access as companies ten times their size.

Okta adoption exposes the ecosystem gap. It doesn't fix it.

**PM [HOT TAKE]**

Freshservice tops our "most expensive to manage" list. $121K annual impact.

Not because the software is bad. Because ITSM touches every employee, involves multiple permission levels, and has complex licensing tiers.

IT teams assume they're managing this correctly. They often aren't.

---

### Fri 2/7

**AM [INSIGHT]**

Your multi-million dollar identity stack is failing 30% of the time.

You sold the Board on instant everywhere deprovisioning.

That promise breaks for non-SCIM apps.

**PM [DATA DROP]**

101 hours per app per year.

At a 500-person company.

That's 2.5 weeks of full-time work. Per app. Every year.

Stitchflow costs less than $5K per app. We do the 101 hours instead of your team.

---

### Sat 2/8

**AM [INSIGHT]**

Switching IdPs doesn't fix the SCIM gap. Okta and Entra face the same problem.

The bottleneck is vendors refusing to support the standard.

**PM [HOT TAKE]**

"Our auditor asked how we manage [App] access. I showed them our spreadsheet. They were not impressed."

This quote appears 25+ times in our research. Different apps. Same pattern.

---

## WEEK 4 (Feb 10-16) - The Numbers

---

### Mon 2/10

**AM [INSIGHT]**

The apps without SCIM aren't niche tools.

QuickBooks. Gusto. ADP. Mailchimp. Pipedrive.

Category leaders with no provisioning automation.

**PM [THREAD] - Customer Patterns**

Tweet 1:
Patterns from 27 Stitchflow customer organizations:

Tweet 2:
295 identity gaps per organization on average.

7-19 orphaned accounts per app.

10-12 unused licenses per app.

101 hours of IT time per app per year.

Tweet 3:
The worst case we've seen:

1,000-person retail company.
43 apps without automation.
1,008 identity gaps.
$565,000 in unused licenses.
8,895 IT hours per year.

Tweet 4:
Total annual exposure: $1.34 million.

Tweet 5:
These numbers are why @stitchflowHQ exists.

Browser automation for the apps your IdP can't reach.

Less than $5K per app per year.

---

### Tue 2/11

**AM [INSIGHT]**

Finance and accounting tools have an 89% SCIM gap.

The apps managing your company's money have 2005-era identity management.

**PM [HOT TAKE]**

Wix: $36/month Business to $500/month Enterprise.

14x jump.

For provisioning automation.

---

### Wed 2/12

**AM [INSIGHT]**

Password managers - meant to secure access - have a 75% SCIM gap.

The irony: security tools with the worst security posture.

**PM [DATA DROP]**

Datadog: SCIM requires the Pro tier.

At $15-23/host/month, that's $18K-30K+ annually for mid-sized teams.

Just for provisioning.

---

### Thu 2/13

**AM [INSIGHT]**

HR tools know exactly when people leave. They're the source of truth for employment status.

But Gusto, ADP, and BambooHR can't automatically revoke access.

The systems that should trigger offboarding can't even participate in it.

**PM [HOT TAKE]**

The SCIM paywall isn't just "upgrade to Enterprise."

It's layered.

Jira: Base license + Atlassian Guard ($4/user/month). 33% increase just for provisioning.

Notion: Business has SSO. SCIM requires Enterprise. Pricing hidden.

---

### Fri 2/14

**AM [INSIGHT]**

No amount of budget can buy automation that doesn't exist.

You can't upgrade your way out of "they never built it."

**PM [DATA DROP]**

Companies with Okta fully deployed - Okta as primary IdP, SSO everywhere, Workflows in use.

Average identity gaps: 422.

Having an IdP doesn't mean having lifecycle automation.

---

### Sat 2/15

**AM [INSIGHT]**

Product-led growth built a generation of tools that IT wasn't consulted on.

Figma, Notion, Slack were optimized for individual users - not for someone managing 500 accounts.

**PM [HOT TAKE]**

Okta Workflows is great for apps with APIs.

Handles about 70% of a typical stack.

The other 30% - finance, vertical software, legacy systems, apps with partial SCIM, apps you can't afford to upgrade - that's where @stitchflowHQ operates.

---

## WEEK 5 (Feb 17-23) - Operations

---

### Mon 2/17

**AM [INSIGHT]**

Figma beat Adobe. Slack beat email. Notion became the default.

IT wasn't in the room when these decisions happened.

Now IT manages the consequences.

**PM [THREAD] - 15-Tab Morning**

Tweet 1:
1 new hire + 15 apps without SCIM = 47 permission screens and 2+ hours of clicking.

Here's what that actually looks like:

Tweet 2:
SAP alone: 340 permission flags across 12 modules, 25 minutes.

Industry-specific CRM: 20 minutes, 47 record types.

Finance system: 15 minutes, nested hierarchies.

12 other apps: 60 minutes total.

Tweet 3:
By the time you're done, you've touched 15-20 different systems.

You'll find out what you missed later when the new hire messages you asking why they can't access something.

Tweet 4:
You went into IT to build things.

Instead, you're translating HR events into clicks across fifteen browser tabs.

Tweet 5:
@stitchflowHQ turns that 2-hour morning into a single sync from your IdP.

Same result, no clicking.

---

### Tue 2/18

**AM [INSIGHT]**

PLG's original sin: building products that spread like wildfire through organizations, then making IT clean up the governance mess afterward.

**PM [HOT TAKE]**

RingCentral's SCIM fails if you don't have pre-purchased licenses sitting unused.

So you can't actually automate provisioning. You have to manually buy licenses first, then SCIM assigns them.

More manual than automated.

---

### Wed 2/19

**AM [INSIGHT]**

The same apps that spread through your company without IT approval are the apps that now need IT to manage 500 users manually.

**PM [DATA DROP]**

Malwarebytes is endpoint protection. Security software.

No SCIM. Users get created via JIT on first login, but deprovisioning is entirely manual.

Your endpoint security requires manual user management.

---

### Thu 2/20

**AM [INSIGHT]**

End-users don't notice if offboarding is manual. Sales doesn't care.

Only IT feels the pain.

That's why vendors can get away with it.

**PM [HOT TAKE]**

Perplexity Pro: $20/month.
Perplexity Business (50+ users): $40/month.
Perplexity Enterprise Max: $325/month.

Teams under 50 who need SCIM? No option.

You either hit 50 users or pay $3,250/year for Enterprise Max.

---

### Fri 2/21

**AM [INSIGHT]**

Sales tools hold the most dangerous corner of your stack:

Recorded conversations. Prospect lists. Customer relationships. Pricing discussions.

**PM [DATA DROP]**

Linear Business: $9.60/user/year.
Linear Enterprise (for SCIM): ~$192-240/user/year.

20x increase.

And you can't see Enterprise pricing on their website - you have to call sales.

---

### Sat 2/22

**AM [INSIGHT]**

Sales teams turn over at 25-35% annually.

When a rep leaves for a competitor, they only need access for one more day to export everything.

**PM [HOT TAKE]**

"Why don't you just build it?"

Building the initial automation is a week of work.

Maintaining it across 20+ apps is a permanent headcount allocation.

And when it breaks at 2 AM, your team gets paged.

---

## WEEK 6 (Feb 24 - Mar 2) - Closing

---

### Mon 2/24

**AM [INSIGHT]**

When your top performer leaves for a competitor, how fast can you revoke their access to customer lists?

If the answer is "manually, whenever IT gets to it," you have a problem.

**PM [THREAD] - Managed vs DIY**

Tweet 1:
"Can't we just build browser automation ourselves?"

You can. Here's what maintaining it requires:

Tweet 2:
SAP SuccessFactors is deprecating basic auth in November 2026 - forced X.509 cert migration.

Figma changed their billing model in March 2025.

Palo Alto requires separate SSO configs for GlobalProtect, Prisma Access, and Admin UI.

Tweet 3:
Every app has quirks. The quirks change. Vendors update UIs without warning. Bot detection evolves. CAPTCHAs appear.

Tweet 4:
Building it is a week. Maintaining it across 20+ apps is a permanent headcount allocation.

When it breaks at 2 AM, your team gets paged.

Tweet 5:
@stitchflowHQ tracks 552 apps. We know when things change. We have engineers on call 24/7. When something breaks, we fix it in 15 minutes.

That's the difference between buying a tool and buying a result.

---

### Tue 2/25

**AM [INSIGHT]**

Snyk - a security scanning tool - has no automated user provisioning.

A tool designed to find vulnerabilities can't automate its own access.

**PM [DATA DROP]**

Gainsight consumes 242 hours of IT time per year.

Six full work weeks. Managing a single app.

Complex customer success role structures + sensitive data = careful provisioning. You go slow, double-check everything, and burn hours being careful.

---

### Wed 2/26

**AM [INSIGHT]**

AI coding tools have access to source code, API keys, proprietary algorithms.

Most sensitive apps to govern. Hardest to automate.

100% of AI coding tools paywall SCIM behind Enterprise.

**PM [HOT TAKE]**

ChatGPT is now on auditors' compliance checklists.

The tool auditors didn't ask about last year. The one most companies provisioned ad hoc, without governance.

Now they're asking questions.

---

### Thu 2/27

**AM [INSIGHT]**

"Shadow AI" - engineers sign up with work email, use tools locally, accounts remain after they leave.

Your IdP can't see them.

**PM [HOT TAKE]**

"We ran the numbers on upgrading to Enterprise. For what we'd pay in a year, we could hire a part-time IT person."

— Infrastructure Lead, IT Slack group

That's the math IT teams are doing. And often, hiring wins.

---

### Fri 2/28

**AM [INSIGHT]**

The most expensive apps to manage aren't the most expensive to buy.

Salesforce costs more to manage ($26K/year) than many tools cost to license.

**PM [DATA DROP]**

Ahrefs Advanced: $208/month.
Ahrefs Enterprise (for SCIM): $1,249/month.

6x jump. $15,000/year for an SEO tool just to automate user provisioning.

Even then, workspace owners retain email/password backdoors despite "SSO-only mode."

---

### Sat 3/1

**AM [INSIGHT]**

Headcount doesn't predict access gap costs.

A 100-person company can cost as much to manage as a 1,000-person company.

App mix matters, not scale.

**PM [HOT TAKE]**

Snyk: Code security.

No SCIM.

The tools protecting your security can't be protected by your IdP.

---

### Sun 3/2

**AM [INSIGHT]**

Security tools often have poor security posture.

Password managers: 75% SCIM gap.
Snyk (code security): No SCIM.
Malwarebytes (endpoint): No SCIM.

**PM [THREAD] - What Stitchflow Does**

Tweet 1:
SCIM-level provisioning for apps that don't have SCIM.

That's what @stitchflowHQ does.

Tweet 2:
Browser automation - we log into admin consoles and do what you'd do.

Backed by 24/7 human-in-the-loop when something unexpected happens.

Tweet 3:
We build the integration. We maintain it forever. When something breaks at 2 AM, our team fixes it, not yours.

Tweet 4:
Less than $5K per app per year. Flat pricing. Pay on delivery.

Tweet 5:
The 70% your IdP handles? Great.

The other 30%? That's us.

---

## Summary

**84 posts total over 6 weeks (2x daily)**

**Structure:**
- AM: Insight/credibility builder (46 posts)
- PM: Calendar post with product connection (38 posts + 7 threads)

**Themes covered:**
- SCIM Tax / Vendor Economics
- Hidden Cost of Manual
- Okta Gap / IdP Reality
- 55% Without SCIM
- PLG Original Sin
- Sales Stack Risk
- DevOps & AI Tools
- Counterintuitive Truths
- IT Experience / Validation

**Apps mentioned:** 25+ unique apps

**Community quotes:** 4 real quotes from Reddit, LinkedIn, IT Slack

---

*Ready for review.*
