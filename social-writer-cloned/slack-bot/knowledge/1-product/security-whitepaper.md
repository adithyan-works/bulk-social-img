# Resilient Browser Automation Security Overview

**Stitchflow Whitepaper | November 2025**

---

## 1. Core Principle: Automation Without Compromise

Stitchflow unlocks SCIM for any app through resilient browser automation, at a fraction of the app's enterprise plan cost. IT teams can trigger provisioning actions in the IDP for Stitchflow-connected apps just like they would for native SCIM apps.

### Our Security Philosophy

#### We are a proxy, not a database
Stitchflow executes actions inside your apps but never stores or processes user data.

#### Every run is isolated
Each automation executes in its own browser container inside Stitchflow's private GCP network.

#### Human-in-the-loop reliability
When a browser flow fails or UI changes occur, our on-call engineers intervene within a sandboxed environment, never accessing customer credentials or PII.

**The result:** automation that meets the same security expectations as any SCIM-native integration.

---

## 2. Platform Architecture

### Isolated Browser Environments

Each integration executes in its own dedicated, **headless browser instance**. These instances are dynamically created on demand in **Google Cloud Run**, running inside Stitchflow's private **Virtual Private Cloud (VPC)**. They operate within an isolated namespace, ensuring no cross-tenant access or data leakage.

### Persistent, Encrypted Sessions

To maintain speed and reliability, Stitchflow preserves active browser sessions between runs. Session cookies and state data are **AES-256 encrypted** and securely stored in **GCP Secret Manager**, ensuring both efficiency and privacy.

### API-like Outputs

Although automations interact with web interfaces, the final output is delivered as a structured, **machine-readable payload** (such as JSON or SCIM). This allows direct consumption by identity governance tools, workflow engines, and audit pipelines, without exposing raw browser data.

---

## 3. Credential and Secret Management

### Credential Vaulting

All credentials, including service accounts, passwords, and tokens, are encrypted using AES-256 and stored in GCP Secret Manager. Access is tightly scoped using GCP IAM roles and least-privilege principles.

### Supported Credential Types

- Username/password logins
- IDP or SSO-based credentials (Okta, Entra, OneLogin, Google Workspace, etc.)
- 1Password-managed service accounts for MFA/2FA workflows

Each customer's secrets are logically separated and never co-located.

---

## 4. Network Security

- All automation traffic runs exclusively within Stitchflow's **private GCP VPC**, isolated from public networks
- Browser traffic is proxied through **secure egress gateways** with enforced TLS 1.3
- No inbound traffic from the internet can directly reach automation instances
- All internal services communicate via **mutual TLS (mTLS)** and are authenticated using **workload identity federation**

---

## 5. Data Handling and Privacy

- Stitchflow **never stores customer data** beyond what is required to execute automations
- All data in transit and at rest is encrypted with **AES-256** and **TLS 1.3**

---

## 6. Auditability and Monitoring

Every automation run is fully logged with:
- Execution timestamp
- Operator ID (human in the loop if invoked)
- App context and action summary
- Status (success, failure, retry, manual assist)

- Logs are centralized in **Google Cloud Logging** and retained per tenant
- All access and modifications to credentials, secrets, and execution environments are auditable

---

## 7. Human-in-the-Loop Safeguards

When browser workflows encounter blockers (e.g., CAPTCHA, UI changes, MFA prompts), **Stitchflow's human operators intervene within 15 minutes**. Operators act within controlled, temporary sandboxes with no direct access to persistent credentials or customer data. All actions are recorded and reviewed for compliance.

---

## 8. Compliance and Certifications

- **Data encryption:** AES-256 at rest, TLS 1.3 in transit
- **SOC 2 Type II certified:** Stitchflow is fully SOC 2 Type II certified and undergoes regular independent penetration testing
- **Internal controls:**
  - Role-based access control (RBAC)
  - Just-in-time credential access
  - Continuous vulnerability scanning and patch management
  - Audit log immutability

---

## 9. Incident Response

Stitchflow maintains a **24x7 on-call rotation** for infrastructure and automation reliability. Incidents are triaged within 15 minutes, with escalation paths for both security and uptime events. Customers are notified within contractual SLAs in the event of any security-related anomaly.

---

## 10. Customer Controls

Customers retain full control over:

- App credentials and rotation frequency
- Integration execution schedules
- Data retention policies for automation logs
- API or webhook endpoints where structured results are sent

This ensures governance alignment with internal compliance and privacy programs.

---

## 11. Summary

Stitchflow's architecture extends the benefits of **SCIM-like security** to applications that lack APIs or standard identity integrations.

By combining **isolated browser automation, encrypted credential handling, and human-in-the-loop reliability**, Stitchflow delivers the only enterprise-grade automation platform that bridges disconnected apps securely without sacrificing control, auditability, or compliance.

---

For more details or to request an architecture review, contact:

**security@stitchflow.io**

www.stitchflow.com/security
