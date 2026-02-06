# Key Statistics Reference

**Verified numbers for all Stitchflow content. Cite these with confidence.**

---

## Quick Reference (Most-Used Stats)

| Stat | Value | Use When |
|------|-------|----------|
| Apps with no SCIM | 57% (411/721) | Talking about vendor negligence |
| Apps with SCIM paywalled | 42% (301/721) | Talking about SCIM Tax |
| Apps where automation blocked | 98.8% (712/721) | Combined problem statement |
| Apps that do it right | 1.2% (9/721) | Showing how rare good behavior is |
| Per-app manual cost | ~$12K/year | ROI conversations |
| IT hours per app | 101 hours/year | IT burden conversations |
| Average org gaps | 295 gaps | Security/compliance conversations |
| Stitchflow price | <$5K/app/year | Pricing conversations |

---

## 1. App Database Statistics

*Source: Stitchflow analysis of 721 SaaS applications (from 1,106-app database)*

### SCIM Availability

| Category | Count | Percentage |
|----------|-------|------------|
| No SCIM | 411 | 57% |
| SCIM paywalled (includes IdP connectors) | 301 | 42% |
| SCIM on base tier | 9 | 1.2% |
| **Total where automation blocked** | **712** | **98.8%** |

*Note: "SCIM paywalled" includes 210 apps with native SCIM behind tier upgrades + 29 apps like Zendesk where IdP connectors provide SCIM-like automation but still require a tier upgrade. Same outcome for the customer: pay more to automate.*

**The 9 apps with truly accessible SCIM:**
- 15Five (all plans, $4/user/mo)
- HiBob (all plans)
- Ramp (free tier)
- AWS IAM Identity Center (free)
- Tableau Cloud (all plans)
- Netskope (Standard tier)
- Klaviyo (all paid plans)
- NinjaRMM (all plans)
- Meta Ads (all plans)

*Note: These 9 apps prove it's possible to include provisioning without gouging customers. The other 712 apps choose not to.*

### Native SCIM Tier Requirements (210 apps)

| Tier Required | Count | Examples |
|---------------|-------|----------|
| Enterprise only | 129 | Slack, Figma, Notion, HubSpot, GitHub, Fivetran |
| Business/Professional tier | 69 | Dropbox Business, Asana |
| Premium/Pro tier | 7 | Miro, Monday.com |
| Add-on required | 5 | Jira, Confluence (Atlassian Guard) |

### IdP Connector Apps (29 apps)

These apps have no native SCIM, but Okta or Entra can provision them via custom API connectors. Still requires a tier upgrade.

| App | Connector | Required Tier | Upgrade Multiplier |
|-----|-----------|---------------|-------------------|
| Zendesk | Okta, Entra | Professional ($115/agent) | 2.1x from Team ($55) |

*Note: Freshdesk moved to "Paywalled Native SCIM" - it has SCIM on Enterprise tier ($79/agent).*

### What This Means

- **For every 100 apps in your stack**, ~99 either don't have provisioning or paywall it
- Your IdP (Okta, Entra) can only automate ~1.2% of apps without forcing an upgrade
- The remaining 98.8% require tier upgrades, manual work, or Stitchflow

---

## 2. Cost of Manual Provisioning (Per App)

*Source: Stitchflow customer data, 27 organizations, 160+ apps tracked*

### Normalized to 500 Employees

| Metric | Average | Notes |
|--------|---------|-------|
| Identity gaps (orphaned accounts) | 7-19 | Varies by app criticality |
| Unused licenses | 10-12 | Seats not reclaimed after offboarding |
| IT hours spent manually | **101 hours/year** | This is the anchor stat |
| Unused license cost | ~$4,000/year | Depends on license cost |
| IT labor cost | ~$6,000/year | At $60/hour |
| Compliance exposure cost | ~$2,000/year | At 4 hours per compliance miss |
| **Total financial impact** | **~$12,000/year** | The headline number |

### Scaling Guide

| Company Size | Per-App Annual Cost |
|--------------|---------------------|
| 250 employees | ~$6,000 |
| 500 employees | ~$12,000 |
| 1,000 employees | ~$24,000 |
| 2,000 employees | ~$48,000 |

**Methodology note:** Costs scale roughly linearly with employee count. The 500-employee baseline is our standard reference point.

---

## 3. Organization-Level Statistics

*Source: Stitchflow analysis of 27 customer organizations*

### Summary Statistics

| Metric | Average | Median |
|--------|---------|--------|
| Organization size | 929 employees | 536 employees |
| Apps tracked | 16 | 16 |
| Identity gaps | 295 | 156 |
| Licenses under manual management | 444 | 341 |
| IT hours spent manually/year | 2,776 | 2,753 |
| Total financial impact/year | $341,489 | $338,755 |

### Normalized to 500 Employees

| Metric | Average | Median |
|--------|---------|--------|
| Identity gaps | 343 | 146 |
| IT hours spent manually/year | 3,230 | 2,294 |
| Total financial impact/year | $354,424 | $220,267 |

### Range of Impact

| Metric | Minimum | Maximum |
|--------|---------|---------|
| Total financial impact | $6,768 | $1,340,522 |
| Identity gaps | 2 | 1,806 |
| IT hours/year | 65 | 8,895 |

**Worst case organization:** $1.34M annual impact (968 employees, 43 apps, 1,008 gaps)

---

## 4. The SCIM Tax: Pricing Multipliers

*Source: Vendor pricing pages, verified January 2026*

### Verified Multipliers

| App | Base Tier | Provisioning Tier | Multiplier | Annual Upgrade (100 users) |
|-----|-----------|-------------------|------------|---------------------------|
| GitHub | $4/user/mo | $21/user/mo (Enterprise) | **5.25x** | +$20,400 |
| HubSpot | $800/mo | $3,200/mo (Enterprise) | **4.0x** | +$28,800 |
| Figma | $16/user/mo | $55/user/mo (Organization) | **3.4x** | +$46,800 |
| Dropbox | $12/user/mo | $36-60/user/mo (Business+) | **3-5x** | +$28,800-57,600 |
| Slack | $8.75/user/mo | $19/user/mo (Enterprise Grid) | **2.2x** | +$12,300 |
| Salesforce | $80/user/mo | $165/user/mo (Enterprise) | **2.1x** | +$102,000 |
| Zendesk | $55/agent/mo | $115/agent/mo (Professional) | **2.1x** | +$72,000 |

### Key Insight

The SCIM feature itself costs vendors almost nothing to provide. The price difference is pure extraction - charging for "enterprise" packaging that bundles SCIM with features most companies don't need.

**Note on Zendesk:** Unlike the others, Zendesk doesn't have native SCIM - but Okta/Entra can provision it via API connectors. The tier upgrade is still required, making it a SCIM Tax even without native SCIM support.

---

## 5. IT Time and Labor Statistics

*Source: Stitchflow customer data*

### Per-App IT Burden

| Metric | Value |
|--------|-------|
| IT hours per app per year (500 employees) | 101 hours |
| IT labor cost per hour | $60 |
| IT labor cost per app per year | ~$6,000 |

### FTE Equivalents

| Apps Without Automation | IT Hours/Year | FTE Equivalent |
|------------------------|---------------|----------------|
| 5 apps | 505 hours | 0.24 FTE |
| 10 apps | 1,010 hours | 0.49 FTE |
| 16 apps (average) | 1,616 hours | 0.78 FTE |
| 20 apps | 2,020 hours | 0.97 FTE |
| 30 apps | 3,030 hours | 1.46 FTE |
| 43 apps (worst case) | 4,343 hours | 2.09 FTE |

**Translation:** A company with 16 apps without SCIM is dedicating nearly 1 full-time employee to manual user management.

### Highest IT Hour Apps (per 500 employees)

| App | IT Hours/Year | Total Impact/Year |
|-----|---------------|-------------------|
| Freshservice | 233 hours | $120,655 |
| Outreach | 262 hours | $15,726 |
| NetSuite | 262 hours | $21,371 |
| Zoominfo | 262 hours | $17,339 |
| Google (suite) | 129 hours | $20,304 |
| Slack | 119 hours | $9,318 |
| Figma | 112 hours | $11,347 |
| Salesforce | 102 hours | $25,970 |

---

## 6. App-Specific Impact Data

*Source: Stitchflow customer data, normalized to 500 employees*

### Highest Financial Impact Apps

| App | Gaps/500 | IT Hours/500 | Total Impact/500 |
|-----|----------|--------------|------------------|
| Freshservice | 64 | 233 | $120,655 |
| Salesforce | 21 | 102 | $25,970 |
| ClickUp | 3 | 217 | $24,531 |
| Google (suite) | 36 | 129 | $20,304 |
| ADP | 52 | 136 | $20,697 |
| Miro | 9 | 132 | $19,839 |
| Zendesk | 4 | 122 | $15,353 |
| Adobe | 3 | 125 | $14,931 |
| Monday.com | 1 | 190 | $13,597 |
| Gong | 2 | 161 | $13,829 |

### Apps With No SCIM (manual only)

| App | Total Impact/500 employees |
|-----|---------------------------|
| ADP | $20,697 |
| ChatGPT/OpenAI | $7,705 |
| Gusto | ~$12,000 (estimated) |
| QuickBooks | ~$12,000 (estimated) |

### Apps With IdP Connector (requires tier upgrade)

| App | Total Impact/500 | Upgrade Required |
|-----|------------------|-----------------|
| Zendesk | $15,353 | Professional ($115/agent, 2.1x) |

### Apps With Paywalled Native SCIM

| App | Total Impact/500 | Enterprise Upgrade Cost |
|-----|------------------|------------------------|
| Salesforce | $25,970 | $102,000/year (100 users) |
| ClickUp | $24,531 | $42,000/year (100 users) |
| Miro | $19,839 | $30,000+/year |
| Adobe | $14,931 | Custom Enterprise pricing |
| Gong | $13,829 | Custom Enterprise pricing |
| Monday.com | $13,597 | $48,000/year (100 users) |
| Canva | $11,754 | Custom pricing (3-5x Teams) |
| Figma | $11,347 | $48,000/year (100 users) |
| Slack | $9,318 | $12,300/year (100 users) |
| Freshdesk | $7,190 | Enterprise ($79/agent, 1.6x from Pro) |
| GitHub | $5,407 | $20,400/year (100 users) |
| Notion | ~$12,000 | $96,000/year (100 users) |

---

## 7. Case Study Reference Statistics

*Source: Stitchflow customer analysis, 27 organizations*

### Anonymized Case Study Benchmarks

| Profile | Employees | Apps | Gaps | IT Hours | Annual Impact |
|---------|-----------|------|------|----------|---------------|
| Scaling Startup | 270 | 12 | 156 | 2,535 | $236K |
| Mid-Market Retailer | 970 | 43 | 1,008 | 8,895 | $1.34M |
| Large Tech Company | 8,200 | 12 | 1,806 | 2,860 | $849K |
| Healthcare Company | 840 | 23 | 129 | 4,550 | $405K |
| Media Company | 545 | 22 | 49 | 4,550 | $339K |

### Key Patterns

1. **App count doesn't predict impact:** 12 apps at 8,200 employees = $849K; 43 apps at 970 employees = $1.34M
2. **IT labor often dominates:** Media company spent 81% of impact on labor alone
3. **License waste compounds:** Retailer had $565K in unused licenses
4. **All IdPs have gaps:** Okta, Entra, Google Workspace all represented

---

## 8. IdP Distribution

*Source: 27-organization customer analysis*

| Identity Provider | Count | Percentage |
|-------------------|-------|------------|
| Okta | 12 | 44% |
| Microsoft Entra ID | 7 | 26% |
| Google Workspace | 6 | 22% |
| OneLogin | 2 | 7% |

**Key insight:** The provisioning gap affects all major IdPs equally. This isn't an Okta problem or an Entra problem - it's an ecosystem problem.

---

## 8b. Category-Specific Gaps

*Source: Stitchflow 721-app database analysis (January 2026)*

### Security/Threat Tools Without SCIM

**19 security tools have no SCIM at any price:**

| Category | Apps Without SCIM |
|----------|-------------------|
| SIEM/Log Management | Cribl, QRadar |
| Vulnerability Management | Tenable, Qualys, Rapid7 |
| XDR/EDR | Darktrace, Vectra AI, Arctic Wolf |
| MDR/SOC | Huntress, Expel |
| DLP/Data Security | Nightfall, Cyberhaven, Material Security |
| Email Security | Abnormal Security |
| Cloud Security | Lacework, Sysdig |
| Threat Intelligence | ThreatConnect, ThreatQ, DataVisor |

**The irony:** Tools designed to secure your environment can't be securely provisioned. When a SOC analyst leaves, their access to threat feeds persists until manually removed.

### Advertising Platforms

| Platform | SCIM Status |
|----------|-------------|
| Meta Ads | ✅ Yes (Free tier) |
| Twitter/X Ads | ❌ No |
| Reddit Ads | ❌ No |
| Microsoft Ads | ❌ No |
| LinkedIn Ads | ❌ No |

**4 of 5 major ad platforms** have no provisioning support. Marketing teams with budget access are largely unmanaged from an identity perspective.

---

## 9. Stitchflow Economics

### Pricing

| Metric | Value |
|--------|-------|
| Price per app | <$5,000/year |
| Pricing model | Flat, regardless of employee count |
| Payment terms | Pay on delivery |
| Minimums | None - automate only what matters |

### ROI Calculation Template

| Factor | Manual Cost | Stitchflow Cost | Savings |
|--------|-------------|-----------------|---------|
| Per-app annual cost | $12,000 | $5,000 | $7,000 |
| 10-app portfolio | $120,000 | $50,000 | $70,000 |
| 20-app portfolio | $240,000 | $100,000 | $140,000 |

**Plus:** Reclaimed IT hours, eliminated security gaps, license recovery

### Payback Period Examples

| Scenario | Investment | Current Cost | Payback |
|----------|------------|--------------|---------|
| 10 apps, 500 employees | $50K | $120K/year | 5 months |
| 20 apps, 1,000 employees | $100K | $480K/year | 3 months |
| 43 apps, 970 employees | $215K | $1.34M/year | 2 months |

---

## 10. Methodology Notes

### Calculation Assumptions

| Variable | Value | Source |
|----------|-------|--------|
| IT labor cost per hour | $60 | Industry standard |
| Hours per compliance miss | 4 hours | Stitchflow estimate |
| Normalization baseline | 500 employees | Standard reference point |

### Data Collection

- **Organization data:** 27 Stitchflow customers
- **App data:** 160+ apps tracked across customer base
- **App database:** 1,106 apps analyzed, 721 with complete data
- **Pricing data:** Verified against vendor pricing pages, January 2026

### How to Use These Numbers

1. **For specific claims:** Use the exact numbers with source
2. **For estimates:** Use "approximately" or "roughly" with rounded numbers
3. **For projections:** Use the 500-employee baseline and scale
4. **For ranges:** Use median for "typical" and average for "mean"

### What NOT to Claim

- Don't extrapolate beyond 10,000 employees without caveats
- Don't claim precision on "Contact Sales" pricing
- Don't use outliers (Baker Communications, $2.6M) without context
- Don't mix per-app and per-org statistics

---

## 11. Quotable Statistics (Copy-Paste Ready)

### For Headlines

- "98.8% of apps either don't have SCIM or lock it behind tier upgrades"
- "The average organization has 295 identity gaps across their SaaS stack"
- "Manual provisioning costs $12,000 per app per year"
- "101 IT hours per app per year - that's real headcount"
- "Only 9 out of 721 apps include provisioning on their base tier"

### For Body Copy

- "57% of apps don't offer SCIM at any price. Another 42% paywall it behind tier upgrades."
- "A typical mid-market company spends 3,230 hours per year on manual provisioning - that's 1.5 full-time employees."
- "The worst case in our dataset: $1.34 million in annual impact from 43 non-automated apps."
- "Upgrading Figma from Professional to Organization for provisioning costs $46,800/year for 100 users. Stitchflow delivers the same automation for under $5,000."

### For ROI Conversations

- "At $12K per app per year, you're already paying for automation - just not getting it."
- "Stitchflow costs less than the manual work it replaces."
- "Even automating your top 10 apps saves 1,000+ IT hours annually."

---

## 12. Persona Statistics

*Source: Analysis of 9,995 contacts across 755 companies, with deep analysis of 4,311 LinkedIn profiles (January 2026)*

### Broad Persona Distribution

| Persona | % of ICP | Role in Sale | Key Insight |
|---------|----------|--------------|-------------|
| Identity Practitioner | 7.0% | Technical Champion | 21% mention Okta on LinkedIn (4x any other persona) |
| IT Operations | 41.5% | Technical Buyer + Evaluator | Largest segment, owns day-to-day provisioning burden |
| Security | 19.9% | Urgency Driver | Focused on audit findings and compliance gaps |
| IT Leadership | 15.3% | Economic Buyer | Budget authority, ROI-focused |
| IT Support | 16.3% | Pain Quantifier | Experiences the manual work daily |

### Fine-Grained Persona Breakdown

| Persona | % | Broad Bucket |
|---------|---|--------------|
| Identity Practitioner | 7.0% | Identity Practitioner |
| IT Operations Manager | 17.6% | IT Operations |
| Systems Engineer/Admin | 23.9% | IT Operations |
| Security Manager | 4.1% | Security |
| Security Professional | 12.8% | Security |
| Security Executive | 3.0% | Security |
| IT Executive | 4.3% | IT Leadership |
| Technology Executive | 11.0% | IT Leadership |
| IT Support Specialist | 11.1% | IT Support |
| IT Generalist | 5.2% | IT Support |

### Persona-to-Angle Mapping

| Persona | Best Angle | Why |
|---------|------------|-----|
| Identity Practitioner | Both (SCIM Tax + No Provisioning) | They've hit the wall with Okta Workflows |
| IT Operations | Both | Budget pressure + operational burden |
| Security | Both | Audit findings from both types of gaps |
| IT Leadership | SCIM Tax | Budget/ROI focused |
| IT Support | No Provisioning | Operational burden, manual work |

---

## 13. Cost Impact Tiers

*Per-app annual cost of manual provisioning, normalized to 500 employees*

### Cost Distribution

| Tier | Range | Examples |
|------|-------|----------|
| Outliers | $50K+ | Freshservice ($121K), some ERP systems |
| High | $20-30K | Salesforce ($26K), ClickUp ($25K), Google ($20K), ADP ($21K) |
| Average | ~$12K | Figma ($11K), Slack ($9K), GitHub ($5K), most apps |
| Lower | <$8K | Simpler apps with fewer provisioning touchpoints |

### Key Insight

The $12K average is useful for ROI conversations, but always acknowledge outliers:
- "The average is $12K per app, but we've seen individual apps cost over $100K annually in complex environments"
- "Your worst apps might cost 5-10x the average"

---

*Last updated: January 14, 2026*
*Sources: Stitchflow customer data (27 orgs), app-scim-database (721 apps analyzed), vendor pricing pages, LinkedIn profile analysis (4,311 profiles)*
