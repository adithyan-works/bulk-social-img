# Jay's Twitter - Insights Sequence

**Source:** 200 Social Insights file
**Purpose:** Standalone tweets to intersperse with 6-week calendar

---

## SCIM Tax Theme (7 tweets)

---

### SCIM-1 [DATA DROP]

GitHub: 5.25x markup for SCIM.
HubSpot: 4x.
Figma: 3.4x.

The feature costs vendors almost nothing to provide.

The price difference is pure extraction.

---

### SCIM-2 [HOT TAKE]

The SSO Tax is dying because buyers pushed back.

The SCIM Tax is worse - and invisible - because only IT feels the pain.

End-users notice login friction. They don't notice offboarding friction.

---

### SCIM-3 [HOT TAKE]

Vendors exploit an asymmetry:

SSO affects login convenience (end-users notice).
SCIM affects security (only IT notices).

That's why they gate SCIM harder.

---

### SCIM-4 [HOT TAKE]

SCIM isn't technically difficult. It's been an open standard since 2011.

Vendors withhold it because it's profitable.

---

### SCIM-5 [DATA DROP]

"Ransom economics" - holding your security posture hostage until you pay.

That's not a bug in the SaaS ecosystem. It's the business model.

---

### SCIM-6 [HOT TAKE]

Vendors land cheap, expand usage across the company, lock in adoption.

Then monetize by gating security behind enterprise pricing.

The SCIM Tax is phase three.

---

### SCIM-7 [HOT TAKE]

Vendors aren't ignoring the provisioning problem.

They're monetizing it.

---

## Hidden Cost Theme (6 tweets)

---

### COST-1 [DATA DROP]

Salesforce costs more to manage manually ($26K/year) than many apps cost to license.

The management cost exceeds the software cost.

---

### COST-2 [DATA DROP]

Freshservice consumes 233 IT hours per year for manual provisioning.

That's nearly 6 weeks of full-time work. For one app.

---

### COST-3 [HOT TAKE]

"You're not architecting systems. You're a human API, bridging the gap between HR and vendors who refuse to build proper integrations."

---

### COST-4 [HOT TAKE]

Manual provisioning isn't free. It's $12K per app per year in hidden costs.

You're already paying for automation. You're just not getting it.

---

### COST-5 [DATA DROP]

A company with 16 apps outside SCIM dedicates nearly 1 FTE to manual user management.

A full-time employee doing data entry.

---

### COST-6 [HOT TAKE]

Every hour spent on manual provisioning is an hour not spent on security improvements, infrastructure work, or strategic projects.

The opportunity cost compounds.

---

## Okta Gap Theme (6 tweets)

---

### OKTA-1 [HOT TAKE]

"You bought Okta. What didn't disappear was the manual work."

SSO works. Provisioning doesn't.

---

### OKTA-2 [HOT TAKE]

The promise: "Disable in Okta, disabled everywhere."

The reality: 15 browser tabs and manual offboarding across apps that don't support SCIM.

---

### OKTA-3 [DATA DROP]

JIT provisioning solves onboarding. It doesn't solve offboarding.

When you disable someone in Okta, JIT doesn't remove them from the app - it just prevents new logins.

The account stays active.

---

### OKTA-4 [DATA DROP]

A 100-person Okta customer spent almost as much managing access as companies ten times their size.

Okta adoption exposes the ecosystem gap. It doesn't fix it.

---

### OKTA-5 [HOT TAKE]

Your multi-million dollar identity stack is failing 30% of the time.

You sold the Board on instant everywhere deprovisioning.

That promise breaks for non-SCIM apps.

---

### OKTA-6 [HOT TAKE]

Switching IdPs doesn't fix the SCIM gap. Okta and Entra face the same problem.

The bottleneck is vendors refusing to support the standard.

---

## 55% Without SCIM Theme (5 tweets)

---

### NOSCIM-1 [DATA DROP]

The apps without SCIM aren't niche tools.

QuickBooks. Gusto. ADP. Mailchimp. Pipedrive.

Category leaders with no provisioning automation.

---

### NOSCIM-2 [DATA DROP]

Finance and accounting tools have an 89% SCIM gap.

The apps managing your company's money have 2005-era identity management.

---

### NOSCIM-3 [HOT TAKE]

Password managers - meant to secure access - have a 75% SCIM gap.

The irony: security tools with the worst security posture.

---

### NOSCIM-4 [HOT TAKE]

HR tools know exactly when people leave. They're the source of truth for employment status.

But Gusto, ADP, and BambooHR can't automatically revoke access.

The systems that should trigger offboarding can't even participate in it.

---

### NOSCIM-5 [HOT TAKE]

No amount of budget can buy automation that doesn't exist.

You can't upgrade your way out of "they never built it."

---

## PLG Original Sin Theme (5 tweets)

---

### PLG-1 [HOT TAKE]

Product-led growth built a generation of tools that IT wasn't consulted on.

Figma, Notion, Slack were optimized for individual users - not for someone managing 500 accounts.

---

### PLG-2 [HOT TAKE]

Figma beat Adobe. Slack beat email. Notion became the default.

IT wasn't in the room when these decisions happened.

Now IT manages the consequences.

---

### PLG-3 [HOT TAKE]

PLG's original sin: building products that spread like wildfire through organizations, then making IT clean up the governance mess afterward.

---

### PLG-4 [HOT TAKE]

The same apps that spread through your company without IT approval are the apps that now need IT to manage 500 users manually.

---

### PLG-5 [HOT TAKE]

End-users don't notice if offboarding is manual. Sales doesn't care.

Only IT feels the pain.

That's why vendors can get away with it.

---

## Sales Stack Risk Theme (4 tweets)

---

### SALES-1 [DATA DROP]

Sales tools hold the most dangerous corner of your stack:

Recorded conversations. Prospect lists. Customer relationships. Pricing discussions.

---

### SALES-2 [DATA DROP]

Sales teams turn over at 25-35% annually.

When a rep leaves for a competitor, they only need access for one more day to export everything.

---

### SALES-3 [HOT TAKE]

When your top performer leaves for a competitor, how fast can you revoke their access to customer lists?

If the answer is "manually, whenever IT gets to it," you have a problem.

---

### SALES-4 [DATA DROP]

The apps with the highest churn and most sensitive data have the least automation.

That's not a coincidence. It's the business model.

---

## DevOps & AI Theme (4 tweets)

---

### DEVOPS-1 [HOT TAKE]

Snyk - a security scanning tool - has no automated user provisioning.

A tool designed to find vulnerabilities can't automate its own access.

---

### DEVOPS-2 [DATA DROP]

AI coding tools have access to source code, API keys, proprietary algorithms.

Most sensitive apps to govern. Hardest to automate.

100% of AI coding tools paywall SCIM behind Enterprise.

---

### DEVOPS-3 [HOT TAKE]

"Shadow AI" - engineers sign up with work email, use tools locally, accounts remain after they leave.

Your IdP can't see them.

---

### DEVOPS-4 [DATA DROP]

DevOps tools hold the keys to production. Source code, CI/CD secrets, deployment credentials.

Half the DevOps category has no SCIM: CircleCI, Jenkins, Terraform Cloud, Azure DevOps, Snyk.

---

## Counterintuitive Theme (4 tweets)

---

### COUNTER-1 [HOT TAKE]

The most expensive apps to manage aren't the most expensive to buy.

Salesforce costs more to manage ($26K/year) than many tools cost to license.

---

### COUNTER-2 [DATA DROP]

Headcount doesn't predict access gap costs.

A 100-person company can cost as much to manage as a 1,000-person company.

App mix matters, not scale.

---

### COUNTER-3 [HOT TAKE]

More Okta adoption exposes the problem - it doesn't fix it.

Better IdP coverage reveals how many apps can't participate.

---

### COUNTER-4 [HOT TAKE]

Security tools often have poor security posture.

Password managers: 75% SCIM gap.
Snyk (code security): No SCIM.
Malwarebytes (endpoint): No SCIM.

---

## IT Experience Theme (5 tweets)

---

### IT-1 [HOT TAKE]

"You get promoted into a job you never applied for."

The universal IT experience of "just automate this one app."

---

### IT-2 [HOT TAKE]

"It's the 20 browser tabs open 24/7."

The master CSV you know is out of date.

The offboarding spreadsheet you dread.

The 2am realization that someone still has access.

---

### IT-3 [HOT TAKE]

The Monday morning account cleanup ritual.

Every IT team knows it. Few talk about it.

---

### IT-4 [HOT TAKE]

Your IT team didn't sign up for data entry.

They signed up to build things, solve problems, make the organization effective.

---

### IT-5 [HOT TAKE]

"We don't shame your spreadsheets - we automate them."

Meeting IT where they actually are, not where vendors wish they were.

---

## Summary

**46 tweets total across 8 themes:**

| Theme | Count |
|-------|-------|
| SCIM Tax | 7 |
| Hidden Cost | 6 |
| Okta Gap | 6 |
| 55% Without SCIM | 5 |
| PLG Original Sin | 5 |
| Sales Stack Risk | 4 |
| DevOps & AI | 4 |
| Counterintuitive | 4 |
| IT Experience | 5 |

**Usage:** Intersperse with 6-week calendar. Can run as themed mini-series (e.g., "SCIM Tax week") or mix throughout.

**Stitchflow mentions:** Minimal in this set - these are insight/credibility builders. The 6-week calendar has the product mentions.

---

*Ready for review.*
