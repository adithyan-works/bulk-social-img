# Technical Overview: Building a Secure SCIM Bridge for Disconnected Apps

**Stitchflow Whitepaper | November 2025**

---

## Executive Summary

Stitchflow unlocks SCIM for any app through resilient browser automation, at a fraction of the app's enterprise plan cost.

IT teams can trigger provisioning actions in the IDP for Stitchflow-connected apps just like they would for native SCIM apps.

Each browser automation session runs in an isolated, encrypted browser instance within Stitchflow's secure GCP environment. The automation session authenticates using the application's established authentication method, including IDP SSO, Google/Microsoft SSO, or username and password. It executes a deterministic, pre-validated flow that mirrors human interaction while enforcing strict data and access guardrails. The browser automation system produces API-like, structured outputs of user attributes, entitlements, and actions that can be consumed by identity providers, workflow engines, or other identity governance workflows, just like any other API response. All credentials and session data are encrypted and managed through dedicated vaults in 1Password and GCP Secret Manager. Every run is fully logged, timestamped, and recorded for audit review.

This document outlines the architecture, security model, and operational controls underlying Stitchflow's browser automation system, detailing how it achieves deterministic behavior, compliance alignment, and high reliability across environments where APIs are not available.

---

## 1. Introduction

Traditional automation methods break down when applications lack or feature gate APIs or SCIM endpoints. Stitchflow bridges that gap by automating these applications directly through their **web interfaces**, while maintaining the same governance, auditability, and reliability expected from SCIM-enabled integrations.

Unlike general-purpose RPA tools or brittle scripts, Stitchflow's automation framework is purpose-built for **identity and access management workflows**. Each automation:

- Runs in a **fully isolated environment**
- Authenticates using the customer's existing identity method (SSO, IDP, or credentials)
- Executes **deterministic, pre-validated flows** that mimic precise human actions
- Outputs structured, **API-equivalent data** that can plug directly into identity platforms, workflow engines, and governance tools

---

## 2. Core Architecture

### Isolated Execution Environments

Each integration runs within a **dedicated headless browser instance**, which is spun up on demand in Google Cloud Run. All instances operate exclusively within Stitchflow's private GCP Virtual Private Network (VPN), ensuring no cross-customer visibility or data sharing.

### Persistent Sessions for Reliability

To reduce latency and improve success rates, Stitchflow securely **captures and reuses browser sessions** between runs. Session cookies and state data are encrypted using AES-256 and stored in GCP Secret Manager.

### API-like Outputs

While automation occurs through the application's user interface, the resulting output is structured as **standardized payloads** — mirroring SCIM or REST API responses.

These can be consumed directly by:
- Identity Providers (Okta, Entra, OneLogin)
- Workflow engines (Workato, BetterCloud, Torq)
- Governance tools (SailPoint, Saviynt, ConductorOne)

This allows disconnected applications to behave like **first-class API integrations** in the customer's ecosystem.

---

## 3. Security and Guardrails

Security is foundational to Stitchflow's platform design. Every layer — from credential storage to manual intervention — is built for **zero data exposure and complete auditability**.

### Credential Vaulting

All secrets, service accounts, and credentials are encrypted and stored in **GCP Secret Manager** and **1Password vaults**, segregated by customer.

**Supported authentication methods:**
- SSO via IDP (Okta, Entra, OneLogin)
- SSO via Google or Microsoft
- Username and password credentials
- 1Password service accounts for advanced MFA handling

**Supported MFA mechanisms:**
- Passkey
- Authenticator apps (Google, Microsoft, Okta)
- SMS- and email-based challenges

### Least-Privilege Access

Stitchflow operates strictly on the **principle of least privilege**:

- Only the minimum admin role needed for user management is requested
- On-call engineers access production environments via **SSO and VPN** with enforced IAM scoping
- Every action performed is logged, timestamped, and attributed

### Safe Manual Intervention

If an automation requires manual attention:

- Credentials are automatically filled from **1Password** (no human visibility)
- The session is executed in a **recorded, isolated browser environment**
- Full video and metadata logs are generated for audit review

### Security Guardrails

All automations are **deterministic and pre-scripted** — no AI, heuristics, or non-deterministic logic is used. If the automation detects any anomaly:

- It halts immediately
- Triggers an alert to the on-call engineering queue
- Prevents unauthorized or unintended actions

**Common guardrails include:**
- **Flow anomalies:** Unexpected UI changes halt execution
- **Authentication errors:** Trigger manual triage alerts
- **Data boundaries:** Automation is restricted to defined user-management pages only

---

## 4. Reliability, Performance, and Compliance

### Anomaly Detection

Each automation includes **hard-coded validation checks**. For example, a deactivation flow verifies that only the targeted email appears in the modal before proceeding. Any deviation causes immediate termination and escalation.

### Session Management

Stitchflow employs a **single-session-per-workspace** model to avoid triggering bot detection or concurrency issues. Sessions are monitored for expiration, and renewals are handled automatically or via HITL.

### Comprehensive Audit Trail

Every browser action, keystrokes, clicks, and responses are recorded in real time:

- Full video evidence per run
- Timestamps and metadata indexed for search
- Exportable logs for compliance (SOC 2, ISO 27001, etc.)

### Documented SLAs

Each automation is governed by:
- A **reliability SLA** (uptime)
- A **response-time SLA** (time to human triage)

Both are defined per integration, depending on operational complexity and business criticality.

---

## 5. Human-in-the-Loop (HITL) Reliability Layer

For apps with frequent MFA, CAPTCHA, or UI volatility, Stitchflow employs a **24/7 Human-in-the-loop (HITL)** system to guarantee uninterrupted performance.

### 24/7 On-Call Coverage

When automations encounter blockers, MFA, CAPTCHA, or unexpected UI changes, the **on-call engineering team** is automatically alerted.

### Rapid, Secure Resolution

An engineer securely logs into a **headed browser** inside the VPN, completes the required action, and restores the automation state. No credentials are exposed during this process.

### Seamless Continuity

After intervention:
- New session tokens are encrypted and stored in **GCP Secret Manager**
- Automation resumes automatically from its paused state
- Queued tasks are processed without loss or duplication

### Audit and Traceability

Each HITL intervention produces:
- Operator ID and timestamp
- Full video log
- JSON metadata record

All events are stored for audit and compliance review.

---

## 6. Integration Onboarding Process

Stitchflow's onboarding process ensures predictable, transparent, and compliant integration deployment.

### Step 1: Define Automation Scope

Together with the customer, Stitchflow defines:
- **Target fields:** username, email, license, entitlements
- **Actions:** invite, modify, deactivate, reactivate
- **Trigger workflows:** IDP group assignments, workflow automation, or API triggers

Customers often provide screen recordings of manual steps to ensure the automation mirrors exact UI behavior.

### Step 2: Service and Test Account Setup

- The customer provisions a **dedicated service account** with least-privileged admin access
- Credentials and MFA configurations are stored securely
- The password rotation policy is defined jointly
- If no sandbox is available, a test account is used for QA

### Step 3: Build, QA, and Audit

Automation is built and tested in a controlled environment:
- **Path A (Sandbox):** QA occurs in the sandbox before production rollout
- **Path B (Test Account):** Limited runs in production with active monitoring

Audit logs are shared for review, and SLAs are finalized.

### Step 4: Production Rollout

Once validated:
- The automation is deployed in production
- Continuous monitoring and 24/7 HITL ensure sustained reliability
- Audit evidence is available at any time for compliance or internal review

---

## 7. Conclusion

Stitchflow transforms how enterprises manage disconnected applications by bringing **SCIM-grade automation, auditability, and security** to apps that were never designed for it.

Through **deterministic browser automation, strict guardrails, and a human-in-the-loop reliability layer**, Stitchflow ensures:

- Consistent, predictable automation behavior
- Complete credential and session isolation
- Zero data exposure beyond required scopes
- Continuous audit readiness and compliance alignment

**The result:** enterprise-level provisioning and deprovisioning automation across **100% of your SaaS ecosystem**, without the cost or friction of vendor-locked enterprise tiers.

---

## Appendix: Technology Stack

| Layer | Components | Security Notes |
|-------|------------|----------------|
| Execution | GCP Cloud Run (Headless Chrome) | Isolated per customer |
| Network | GCP Private VPN | No public egress |
| Credential Storage | GCP Secret Manager, 1Password | AES-256 encryption |
| Monitoring | Custom observability stack + alerting | HITL 24/7 coverage |
| Audit logging | Video + structured metadata | SOC 2-ready |
| MFA and auth | Passkey, Authenticator apps, SMS, Email | Rotated per policy |

---

For more details or to request an architecture review, contact:

**contact@stitchflow.io**

www.stitchflow.com
