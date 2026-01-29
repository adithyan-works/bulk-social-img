# App-Specific Factoids for Short Posts

*Extracted from 552 app database pages - January 2026*

---

## Killer Quirks (Best for Short Posts)

### Lock-in & Migration Traps
- **Slack:** Can NEVER downgrade from Enterprise Grid. Ever. Permanent lock-in.
- **GitHub:** EMU migration required. Can't just "turn on" SCIM on existing Enterprise. It's a full account recreation.
- **GitHub:** Standard org SCIM just sends email invites. Not actual provisioning.
- **GitHub:** Can't mix IdPs. Configure Okta? Can't add Entra users to the same org.
- **Dropbox:** Azure AD users must migrate from deprecated connector to new SCIM 2.0. Mid-deployment friction.

### Same Price, Different Features (IdP Discrimination)
- **ClickUp:** Okta gets full SCIM. Entra gets create/remove only. Same Enterprise price.
- **ClickUp:** Even Okta's "full" SCIM can't import existing users back to your IdP.
- **Notion:** Google Workspace SCIM doesn't support group provisioning. Okta/Entra do.
- **Pipedrive:** Built an Okta connector. Entra gets nothing. Google Workspace gets nothing.

### Broken/Blocked Features
- **Datadog:** Team provisioning via Entra is COMPLETELY BROKEN. Microsoft security freeze since late 2024.
- **Datadog:** Must disable SAML JIT when using SCIM to avoid conflicts. So much for seamless.
- **Figma:** March 2025 billing changes may force existing SCIM users to migrate configurations.

### JIT Creates, Never Removes
- **Gusto:** JIT creates users on first login. Never removes them. Ever.
- **Gusto:** SAML requires contacting support to activate. Not self-service.
- **Gusto:** Can provision users TO other apps. Can't receive provisioning FROM your IdP.

### Product Fragmentation
- **Dropbox:** Dropbox Sign (HelloSign) has NO SCIM. Same company, different identity story.
- **Dropbox:** SCIM functionality varies by product. Main storage ≠ document signing.

### Pricing Absurdity
- **Figma:** Organization tier provisions users as View-only by default. Full seat management requires Enterprise at $90/user/month.
- **Figma:** $88,800/year for 100 users to get full SCIM seat management (from Professional).
- **Cursor:** Teams plan is $40/user/month. Still no SSO. Still no SCIM.
- **GitHub Copilot:** Business is $19/user. Enterprise is $39/user. 2x jump just for SCIM.
- **Notion:** Business has SSO at $20/user. Deliberately excludes SCIM. Enterprise required.

### The Good Ones (Rare)
- **Ramp:** SCIM on free tier. One of only ~8 apps.
- **Ramp:** But: deactivation doesn't delete users, just marks inactive. Card termination still manual.
- **Ramp:** Can't run SCIM and HRIS integrations simultaneously. Pick one.
- **GitLab:** Includes SCIM on Premium. GitHub paywalls it.

### Architectural Nightmares
- **GitHub Copilot:** EMU users can't collaborate on repos outside their managed enterprise.
- **GitHub Copilot:** EMU users can't access GitHub.com content normally.
- **GitHub Copilot:** One Enterprise per Entra tenant limit.
- **GitHub:** Rate limited to 1,000 users per hour for SCIM operations.
- **Slack:** Grid introduces multi-workspace architecture. Most don't need it. All must accept it.

### Support Dependencies
- **Gusto:** SAML activation requires contacting support. No self-service.
- **Notion:** Only Enterprise org owners can generate SCIM tokens. Admin bottleneck.
- **Cursor:** 40k+ engineers at some companies straining support infrastructure.

---

## Short Post Templates

### The Irony Post
"[App] is a [category] tool. [App] has no SCIM."
- Snyk scans your code for security vulnerabilities. Snyk has no SCIM.
- Gusto is an HR platform. It knows when people leave. It can't remove them.

### The Same Price, Half the Features
"[App] charges Okta and Entra the same price. [Difference]."
- ClickUp charges Okta and Entra the same Enterprise price. Okta gets full SCIM. Entra gets create/remove only.

### The Lock-in Warning
"[App] won't let you [action]. Ever."
- Slack won't let you downgrade from Enterprise Grid. Ever.
- GitHub won't let you add SCIM to an existing Enterprise account. EMU from day one or rebuild.

### The Broken Feature
"[App]'s [feature] is broken. [Why]."
- Datadog's Entra team provisioning is broken. Microsoft security freeze since late 2024.

### The Hidden Requirement
"[App] requires [thing you wouldn't expect]."
- GitHub requires EMU migration for true SCIM. Standard Enterprise just sends invites.
- Gusto requires contacting support to activate SAML. No self-service.

### The One-Way Street
"[App] creates users automatically. [App] never removes them."
- Gusto creates users via JIT. Deprovisioning? Manual forever.

---

## Pricing Data for Posts

| App | Base Tier | SCIM Tier | Multiplier |
|-----|-----------|-----------|------------|
| GitHub | $4/user (Team) | $21/user (Enterprise) | 5.25x |
| HubSpot | ~$50/user | ~$200/user | 4.0x |
| Figma | $16/user (Pro) | $55-90/user (Org/Ent) | 3.4-5.6x |
| Dropbox | $12/user (Pro) | $15-24/user (Business) | 1.25-2x |
| Slack | $15/user (Business+) | ~$20/user (Grid) | 1.33x |
| Salesforce | ~$80/user (Standard) | ~$165/user (Enterprise) | 2.1x |
| ZoomInfo | Varies | Elite only | 2.7x |
| Cursor | $40/user (Teams) | Custom (Enterprise) | Unknown |
| GitHub Copilot | $19/user (Business) | $39/user (Enterprise) | 2.05x |
| ClickUp | $12/user (Business) | ~$35/user (Enterprise) | 2.9x |
| Notion | $20/user (Business) | $18-25/user (Enterprise) | ~1.1x but custom |

---

## Real Quotes from App Pages

"You can't just 'turn on' SCIM - you need a whole new account setup." - GitHub Community

"The fact that you can't mix IdPs is a dealbreaker for our multi-acquisition company." - Reddit r/sysadmin

"Standard org SCIM is basically useless. It just sends email invites instead of actually provisioning." - GitHub Enterprise Support Forum

"Why does Azure AD get such limited SCIM support compared to Okta?" - ClickUp Community

"Enterprise pricing isn't even listed - you have to go through sales just to find out it's probably 3x the Business plan." - Reddit r/sysadmin

"Team provisioning via Entra SCIM is unavailable due to Microsoft freeze." - DevOps Forum

"You have to disable JIT when using SCIM to avoid discrepancies. So much for seamless integration." - Reddit r/devops

"The Enterprise Grid lock-in is brutal - once you're on it for SCIM, you're stuck forever." - Reddit r/sysadmin

"It's frustrating that we can automate Dropbox but still have to manually manage HelloSign users. Same company." - Reddit

"The billing model changes in 2025 are going to be a nightmare for our SCIM setup." - Reddit r/sysadmin (on Figma)

"We're at 50+ engineers using Cursor but stuck on Teams plan because we can't even get Enterprise pricing without a sales call." - Reddit r/sysadmin

---

*Keep adding as we find more gold in the 552 app pages.*
