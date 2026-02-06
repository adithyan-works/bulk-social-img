# Valli LinkedIn - 6 Weeks (18 Posts)

**Schedule:** 10:30 AM ET, 48-72 hour spacing
**Voice:** Direct, security-focused, slightly provocative
**Focus:** Gap/coverage, Salesforce/Slack/Workday/Zendesk examples, Security/Compliance/IT Directors

---

# WEEK 1

---

## Post 1: Data Bomb

295.

That's the average number of identity gaps per organization.

Accounts that should have been disabled. Access that should have been revoked. Gaps sitting there, waiting for an audit to find them.

Most IT leaders guess their gap count is in the tens. The actual number is usually in the hundreds.

The gaps don't cause problems until they do. An audit finding. A security incident. A compliance violation.

Until then, invisible.

---

## Post 2: Myth Buster

"JIT provisioning solves our onboarding problem."

Sure. JIT creates accounts when users first log in. Works great.

But JIT doesn't solve offboarding.

When you disable someone in your IdP, JIT doesn't remove their account in the app. It just blocks new logins. The account stays active. The data stays accessible. The license keeps billing.

JIT is half a solution. Vendors sell it like it's complete.

---

## Post 3: Provocative Question

Why do security tools have the worst security posture?

Password managers. SIEM platforms. Vulnerability scanners. The tools meant to secure your environment.

75% of password managers have no SCIM.

19 security/threat tools in our database have no provisioning at any price. Tenable. Qualys. Rapid7. Darktrace. Cribl.

When a SOC analyst leaves, their access to your threat feeds persists until someone remembers to revoke it manually.

Who's watching the watchmen's access?

---

# WEEK 2

---

## Post 4: Hot Take

Unpopular opinion: Your IdP investment isn't broken. It's unfinished.

Okta works. Entra works. Google Workspace works.

For 60-70% of your apps.

The other 30-40%? Browser tabs. Spreadsheets. Calendar blocks labeled "manual offboarding."

Nobody sold you on "automate 70% of your identity problem." They sold you on "single pane of glass for identity."

The glass has a 30% blind spot.

---

## Post 5: Story (Vivid)

Audit day. The question: "Show us when this Salesforce account was disabled."

The answer: a folder on someone's desktop called "Offboarding Evidence."

Inside: 47 screenshots. Each one a different admin console. Each one timestamped manually.

The auditor asks about March 15th. Takes 6 minutes to find the right screenshot.

The auditor asks about gaps. Takes longer.

This is a 900-person company. SOC 2 certified. The evidence system is a folder of PNGs.

---

## Post 6: Direct Challenge

Count your apps.

Now count how many are connected to your IdP.

The difference? That's your gap.

Each app in that gap has 7-19 orphaned accounts on average. Each orphan is access that should have been revoked.

Most teams know the gap exists. Few have measured it.

Measure it. The number matters.

---

# WEEK 3

---

## Post 7: Industry Observation

98.8% of apps either don't have SCIM or lock it behind enterprise tiers.

That's not a fragmented market. That's the market.

57% never built provisioning. 42% built it and paywalled it. 1.2% included it on base tiers.

Nine apps out of 721. That's the exception.

The IdP industry promised unified identity. The SaaS industry decided that wasn't profitable.

IT lives in the gap between those two decisions.

---

## Post 8: Myth Buster

"We have policies for access revocation. 24-hour SLA."

Policy says 24 hours. What actually happens?

For apps connected to the IdP: Near-instant. Disable the identity, access stops everywhere.

For apps outside the IdP: Depends on when IT has capacity. Whether the checklist is current. If the right person is available.

24 hours becomes 72. Sometimes a week.

The gap between policy and reality is where risk lives.

---

## Post 9: Provocative Question

What happens to an ex-employee's access when they leave on a Friday afternoon?

IdP-connected apps: disabled within minutes.

Everything else: waits until Monday. Maybe Tuesday if Monday is packed.

For the 30% of apps outside your IdP, "timely deprovisioning" means "when someone gets to it."

Weekends. Holidays. Busy weeks. The gap widens.

Every hour of delay is an hour of exposure.

---

# WEEK 4

---

## Post 10: Data Bomb

9.

That's how many apps out of 721 include SCIM on their base tier.

15Five. HiBob. Ramp. AWS IAM Identity Center. Tableau Cloud.

Nine apps that decided provisioning belongs in the product, not behind a paywall.

The other 712? Pay more or manage manually.

Nine. Out of 721.

---

## Post 11: Hot Take

Hot take: Slack's one-way door is the worst vendor lock-in in SaaS.

Upgrade to Enterprise Grid for SCIM access. You can never downgrade. Ever.

Not "difficult to downgrade." Not "requires approval." Never.

Companies upgraded for provisioning. Realized they didn't need Enterprise's other features. Tried to downgrade. Found out the door only opens one direction.

That's not a pricing tier. That's a trap.

---

## Post 12: Comparison/Contrast

Security policy: "Access provisioned based on role."

Reality: Access requested ad-hoc. Granted manually. Permissions accumulate.

Security policy: "Least privilege enforced."

Reality: Nobody removes permissions because removal is manual and nobody wants to break things.

Security policy: "Deprovisioning within 24 hours."

Reality: Depends on the spreadsheet.

For apps outside the IdP, policy is aspirational. Reality is whatever manual processes can achieve.

---

# WEEK 5

---

## Post 13: Story (Vivid)

The auditor pulls up a specific termination. March 3rd. Sales rep.

"Show me when their Salesforce access was revoked."

Long pause. Someone opens the offboarding tracker. Scrolls. Finds the row.

Revocation date: March 17th. Two weeks later.

"Why the delay?"

"We were busy. It got missed."

The sales rep had access to the entire customer database for 14 days after leaving. Nobody noticed until the audit.

That's the gap. Two weeks of exposure, invisible until someone asks.

---

## Post 14: Myth Buster

"Once we're on Okta, we're covered."

Okta's catalog has hundreds of SCIM integrations. Real automation for real apps.

But 98.8% of the SaaS ecosystem doesn't connect.

Finance tools. Vertical software. PLG apps on lower tiers. Security tools without SCIM.

Okta can only automate what vendors allow. Most vendors don't.

Your IdP is powerful. The ecosystem limits what it can reach.

---

## Post 15: Hot Take

Unpopular opinion: The 70/30 split is the real story of identity management.

70% of apps connect to your IdP. That's the success story vendors tell.

30% don't. That's where your risk lives.

The 30% includes Salesforce (if you're on Professional). Finance tools with no SCIM at any price. AI coding assistants with enterprise-only provisioning.

Nobody talks about the 30. Everybody lives with it.

---

# WEEK 6

---

## Post 16: Direct Challenge

Ask your auditor this question:

"Do you accept screenshots as evidence of deprovisioning?"

Watch their face.

For apps outside your IdP, that's what you have. Screenshots. Email confirmations. Notes in a ticketing system.

The apps connected to Okta? Automatic audit trail. Timestamp. User. Action.

The apps outside? Whatever you manually documented. If you documented it.

The gap is visible at audit time.

---

## Post 17: Industry Observation

Google Workspace users face a problem Okta and Entra users don't.

Okta has the OIN. Entra has its app gallery. Hundreds of SCIM integrations.

Google Workspace? Google apps. That's mostly it.

Dashlane supports SCIM for Okta and Entra. Google Workspace users get JIT-only. A security tool gatekeeping security features by IdP choice.

Chose Google Workspace for simplicity. Ended up with fewer automation options than anyone else.

---

## Post 18: Provocative Question

Why do finance tools have the worst identity posture?

QuickBooks. Xero. Bill.com. Expensify. Apps that manage money. Apps that should have strong access controls.

89% of finance and accounting tools have no SCIM. Not paywalled. Non-existent.

QuickBooks Advanced at $235/month has no SAML, no SCIM. Users have requested it for 3+ years. Intuit ignores it.

The apps with the most sensitive data have the weakest provisioning support.

Why?

---

## Summary

**Total Posts:** 18
**Schedule:** 6 weeks, 3 posts/week, 10:30 AM ET
**Format Distribution:**
- 3 Provocative Questions (Posts 3, 9, 18)
- 3 Data Bombs (Posts 1, 10, implicit in others)
- 3 Myth Busters (Posts 2, 8, 14)
- 3 Hot Takes (Posts 4, 11, 15)
- 2 Direct Challenges (Posts 6, 16)
- 2 Stories (Posts 5, 13)
- 2 Industry Observations (Posts 7, 17)
- 1 Comparison/Contrast (Post 12)

**No repetitive "field reporter" openers. Each post uses a distinct structure.**
