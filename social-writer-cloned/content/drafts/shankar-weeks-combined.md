# Shankar's LinkedIn Content Calendar

**For Review - January 2026**
**6 Weeks: Jan 20 - Mar 2**

---

## WEEK 1 (Jan 20-26)

---

### Tue 1/21 [LONG] - Why We Built a Gap Database

At @StitchflowHQ, we've been cataloging every app's SCIM support - what tier, what catches, what actually works vs. what's just a checkbox.

We're up to 552 apps. The patterns:

55% have no SCIM at any price. Never built it.
43% have it but lock it behind enterprise tiers.
The apps that just include it? 8 total.

The pricing is interesting, but there's also these weird nuances. Slack Enterprise Grid is a one-way street - you can never downgrade. Notion Business has SSO but locks SCIM to Enterprise. Atlassian Jira requires a separate Guard subscription on top of your license - 33% cost increase just for provisioning.

We track all of this because it's what we work around. Browser automation means we don't care whether an app has SCIM, partial SCIM, or broken SCIM. We log into the admin console and do what needs to happen.

The database started as internal notes. Now it's a resource we're publishing because IT teams shouldn't have to discover these gotchas the hard way.

---

### Thu 1/23 [MEDIUM] - What 295 Identity Gaps Looks Like

Across @StitchflowHQ customers, the average organization has 295 identity gaps when we start working with them.

That's 295 places where access doesn't match what the IdP says it should be. Orphaned accounts from people who left. Missing accounts that should've been provisioned. Wrong permission levels.

295 gaps. With Okta or Entra fully deployed. The IdP handles authentication. It doesn't handle the apps that won't connect to it.

This is the work @StitchflowHQ does - closing those 295 gaps for the apps your IdP can't reach.

---

### Sat 1/26 [SHORT] - The 70/30 We See Everywhere

Every company we work with has the same pattern.

Okta or Entra handles about 70% of their apps. The other 30% - finance tools, vertical software, legacy systems, and popular tools they can't afford to upgrade for SCIM - is manual.

That 30% is where the 295 gaps live. That's where we operate.

---

## WEEK 2 (Jan 27 - Feb 2)

---

### Mon 1/27 [LONG] - How We Handle Apps Without SCIM

QuickBooks has no SCIM. ADP has no SCIM. Gusto, FreshBooks, Bill.com - no SCIM.

The apps handling your company's finances require manual user management. When someone leaves, someone on IT has to remember to remove them from each one.

Here's how @StitchflowHQ handles it:

Your IdP sends us a deprovisioning signal. We log into QuickBooks (or ADP, or whatever) through browser automation - the same admin console you'd use. We remove the user. We confirm it worked. We report back to your IdP.

The app doesn't know whether a human clicked or we clicked. It just sees the admin action.

This works for any app with an admin console. No API required. No SCIM required. We're doing what you'd do, just automated and monitored 24/7.

---

### Wed 1/29 [MEDIUM] - What Happens When Something Breaks

Browser automation breaks. UIs change. CAPTCHAs appear. MFA prompts show up unexpectedly.

At @StitchflowHQ, when our automation hits something unexpected, it halts immediately. Doesn't guess. Doesn't try to work around it.

Within 15 minutes, one of our engineers is in a secure environment fixing it. They never see your credentials - those are injected at runtime. They fix the issue, automation resumes from where it stopped, you never knew it happened.

We call this human-in-the-loop. It's why we can offer a 99.5% uptime SLA on something as inherently brittle as browser automation.

---

### Fri 1/31 [SHORT] - Why We Don't Use AI for This

@StitchflowHQ uses deterministic automation. Not AI.

"This looks like a delete button" is not acceptable for removing user accounts. We use pre-validated logic. If something unexpected happens, we halt and a human fixes it.

Maybe that changes as models improve. For now, we're not guessing with your access controls.

---

## WEEK 3 (Feb 3-9) - DATABASE LAUNCH WEEK

---

### Mon 2/3 [LONG] - The IdP Lock-Out Problem

At @StitchflowHQ, we've cataloged SCIM support across 552 apps - what tier you need, what actually works, what the catches are. One pattern that surprised us: apps that exclude specific IdPs entirely.

Marketo (owned by Adobe) only supports SCIM with Azure AD or Google Workspace. Okta users - despite Okta being the dominant enterprise IdP - are completely excluded. $112K+ annual contract, manual provisioning.

Azure DevOps uses native Entra integration only. No SCIM standard. Okta customers get SSO but provisioning? Manual.

Cloudflare Zero Trust only supports Okta and Entra for SCIM. Google Workspace, OneLogin? Excluded.

FreshBooks has no native SCIM at all. The only option is Okta's password-sync workaround, which requires Okta Enterprise licensing.

At @StitchflowHQ, we don't care which IdP you use. We receive the provisioning signal and execute against the app's UI. The app's IdP preferences don't affect us.

---

### Wed 2/5 [MEDIUM] - The Partial SCIM Problem

Some apps have SCIM that doesn't fully work.

Typeform: You can create users on first login, but you can't deprovision them. Security gap.

KnowBe4: One-way sync only. Changes in the training platform don't flow back to your IdP. You still manually sync.

Docebo: $25K+ annually, but manager hierarchies - critical for learning paths - are "not provisionable."

At @StitchflowHQ, partial SCIM is the same as no SCIM. We use browser automation either way. Delete actually deletes. All fields sync.

---

### Sat 2/8 [SHORT] - 101 Hours Per App

We measured how much time IT teams spend manually managing apps without SCIM: 101 hours per app per year, at a 500-person company.

That's 2.5 weeks of full-time work. Per app. Every year.

@StitchflowHQ costs less than $5K per app. We do the 101 hours instead of your team.

---

## WEEK 4 (Feb 10-16)

---

### Mon 2/10 [LONG] - What We See Across Customers

Patterns from 27 @StitchflowHQ customer organizations:

- 295 identity gaps per organization on average
- 7-19 orphaned accounts per app
- 10-12 unused licenses per app
- 101 hours of IT time per app per year

The worst case we've seen: a 1,000-person retail company with 43 apps without automation. 1,008 identity gaps. $565,000 in unused licenses. 8,895 IT hours per year.

Total annual exposure: $1.34 million.

These numbers are why @StitchflowHQ exists. Browser automation for the apps your IdP can't reach, at less than $5K per app per year.

---

### Wed 2/12 [MEDIUM] - The Pricing Traps

The SCIM paywall isn't just "upgrade to Enterprise." It's layered.

Wix: $36/month Business to $500/month Enterprise. 14x jump.

Jira: Base license + Atlassian Guard ($4/user/month). 33% increase just for provisioning.

Notion: Business plan ($20/user) has SSO. SCIM requires Enterprise. Pricing hidden.

Datadog: SCIM requires the Pro tier. At $15-23/host/month, that's $18K-30K+ annually for mid-sized teams.

At @StitchflowHQ, we automate all of these for less than $5K per app per year. No tier upgrades required.

---

### Fri 2/14 [SHORT] - Okta Gets You 70%

Okta Workflows is great for apps with APIs. Handles about 70% of a typical stack.

The other 30% - finance, vertical software, legacy systems, apps with partial SCIM, apps you can't afford to upgrade - is where @StitchflowHQ operates.

We're not replacing Okta. We're completing it.

---

## WEEK 5 (Feb 17-23)

---

### Tue 2/18 [LONG] - How Our On-Call Works

@StitchflowHQ runs 24/7. When something breaks, here's what happens:

Our automation is deterministic - pre-validated logic paths, hard-coded validation at every step. If anything unexpected happens (UI change, CAPTCHA, MFA prompt), it halts immediately. No guessing.

Within 15 minutes, an engineer is in a secure sandbox fixing it. The environment is isolated - private VPC, no public internet. Credentials are injected at runtime from encrypted vaults. Our engineers never see your passwords.

They fix the issue, automation resumes from exactly where it paused, and we log everything - operator ID, timestamp, video capture of the session.

This is how we guarantee 99.5% uptime on browser automation. Not because scripts never break - they do. But because we fix them before they matter.

---

### Thu 2/20 [MEDIUM] - The Backwards Architecture Problem

Some apps have SCIM, but the data flows the wrong direction.

HiBob and ADP are HR source systems. They push data OUT to your IdP, not receive it. So your IdP can authenticate users, but can't provision TO these apps.

This causes confusion. IT expects IdP → app. These apps are app → IdP. Result: 52 orphaned accounts in a typical 500-person org running ADP.

@StitchflowHQ handles both directions. Browser automation doesn't care about the architecture. We log into the admin console and do what needs to happen.

---

### Sat 2/22 [SHORT] - We Build and Maintain

@StitchflowHQ isn't a platform you configure. We build the automation for each app. We maintain it when UIs change. We fix it when something breaks.

You get provisioning. We handle everything else.

Less than $5K per app per year.

---

## WEEK 6 (Feb 24 - Mar 2)

---

### Mon 2/24 [LONG] - Why Managed Beats DIY

"Can't we just build browser automation ourselves?"

You can. Here's what maintaining it requires:

SAP SuccessFactors is deprecating basic auth in November 2026 - forced X.509 cert migration. Figma changed their billing model in March 2025. Palo Alto requires separate SSO configs for GlobalProtect, Prisma Access, and Admin UI. Opsgenie hits end-of-life April 2027.

Every app has quirks. The quirks change. Vendors update UIs without warning. Bot detection evolves. CAPTCHAs appear.

Building the initial automation is a week of work. Maintaining it across 20+ apps is a permanent headcount allocation. And when it breaks at 2 AM, your team gets paged.

@StitchflowHQ tracks 552 apps. We know when things change. We have engineers on call 24/7. When something breaks, we fix it in 15 minutes.

That's the difference between buying a tool and buying a result.

---

### Wed 2/26 [MEDIUM] - The 422 Number

We looked at companies with Okta fully deployed - Okta as primary IdP, SSO everywhere, Workflows in use.

Average identity gaps: 422.

Having an IdP doesn't mean having lifecycle automation. It means having authentication. The provisioning gaps are in the apps Okta can't reach.

@StitchflowHQ closes those 422 gaps. Browser automation for the 30% your IdP can't handle.

---

### Fri 2/28 [SHORT] - Security Tools Without Security

SentinelOne: Endpoint security. SCIM only works with Okta. Entra, Google, OneLogin? Manual.

Malwarebytes: Endpoint protection. No SCIM at all.

Snyk: Code security. No SCIM.

The tools protecting your security can't be protected by your IdP.

@StitchflowHQ automates all three.

---

### Sun 3/2 [MEDIUM] - What Stitchflow Does

We deliver SCIM-level provisioning for apps that don't have SCIM.

Browser automation - we log into admin consoles and do what you'd do. Backed by 24/7 human-in-the-loop when something unexpected happens.

We build the integration. We maintain it forever. When something breaks at 2 AM, our team fixes it, not yours.

Less than $5K per app per year. Flat pricing. Pay on delivery.

The 70% your IdP handles? Great. The other 30%? That's us.

---

## Summary

**20 posts total.** Diverse app examples throughout - not the same 4 apps repeated.

**Apps mentioned:** Slack, Notion, Atlassian Jira, QuickBooks, ADP, Gusto, FreshBooks, Bill.com, Marketo, Azure DevOps, Cloudflare, Typeform, KnowBe4, Docebo, Wix, Datadog, HiBob, SAP SuccessFactors, Figma, Palo Alto, Opsgenie, SentinelOne, Malwarebytes, Snyk

**Key data points:**
- 552 apps in database
- 295/422 identity gaps
- 101 hours per app
- 70/30 IdP coverage split
- $1.34M worst case
- Less than $5K per app pricing

---

*Ready for review.*
