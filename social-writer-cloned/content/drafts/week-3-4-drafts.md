# Week 3-4 Drafts (Revised)

**For Review - January 2026**
**Week 3 = Database Launch Week**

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

552 apps. 98.7% block automated provisioning. The SCIM Gap Database is live.

Search any app. See if it has SCIM, what tier, what catches.

[Link]

---

### Thu 2/6 [SHORT] - Salesforce 7x

Salesforce Starter: $25/user/month.
Salesforce Enterprise (for SCIM): $175/user/month.

7x increase. $180,000 more per year for a 100-person team just to automate who has access to your CRM.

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

## Killed Posts

- ~~LastPass Security Gap~~ (cut by user)
- ~~Vanta's Compliance Irony~~ (cut by user)
- ~~Google Workspace long post~~ (cut by user)
- ~~Amplitude 60x~~ (pricing comparison was apples to oranges)
- ~~Jenkins Has No Offboarding~~ (cut by user)

---

## Notes

**Changes from previous draft:**
- Applied user's Database Launch rewrite ("useful resource for IT teams")
- Applied user's HubSpot rewrite (6x to Professional, no SSO, 1.5x to Enterprise)
- Applied user's Provisioning Hell Index opener ("Did a deep dive")
- Removed LastPass (user cut)
- Removed Vanta (user cut)
- Removed Google Workspace long post (user cut)
- Removed Amplitude (pricing comparison was misleading)
- Fixed Adobe - clarified SSO works but SCIM doesn't (not "blocked")
- Removed Jenkins opening line per user edit

**Stitchflow mentions (2 of 12 posts):**
- 101 Hours: "This is why we built Stitchflow..."
- Sales Stack Ransom: "This is exactly the kind of stack Stitchflow was built for..."

---

*Ready for feedback.*
