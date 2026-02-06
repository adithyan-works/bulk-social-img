# The Architecture of Resilience: Inside Stitchflow's 24/7 Human-in-the-Loop Engine

**Stitchflow Whitepaper | November 2025**

---

## Overview

Stitchflow unlocks SCIM for any app through browser automation, where a secure headless browser mimics the actions an admin would take in an app's UI.

We have solved a key challenge in browser automation - building and maintaining resilience.

By combining **deterministic browser automation** with a **24/7 human-in-the-loop (HITL)** system, Stitchflow ensures that every provisioning workflow, access change, deprovisioning, and data sync run exactly as intended, every time.

This document explains the architectural, operational, and human systems that enable Stitchflow to guarantee resilience even when app interfaces change, MFA interrupts, or unexpected UI anomalies occur.

---

## The Problem: Why Reliability Breaks in Traditional Browser Automation

- **UI changes** break brittle RPA scripts or XPath selectors
- **CAPTCHA and MFA prompts** require human intervention
- **Session expirations** or browser state resets interrupt workflows
- **Heuristic automation** (AI-based or guess-based) risks performing wrong actions on critical user accounts
- **A lack of visibility and control** means IT never knows what succeeded, what failed, or where manual fixes are required

The result is a recurring cycle of breakdown and repair:

> App UI changes → Script fails → IT reverts to manual → Audit and compliance gaps grow.

In identity governance, "mostly resilient" isn't enough. One failed deprovisioning can leave a dormant account active for months, creating a compliance liability and security hole.

---

## The Stitchflow Solution: Resilient Automation Backed by Humans

Stitchflow guarantees automation that never sleeps by pairing two layers of reliability:

### Layer 1: Deterministic Automation

- Each integration runs in a **dedicated, headless browser** inside Stitchflow's private GCP VPN
- Every flow is **explicitly scripted and pre-validated**, with no AI or heuristic logic
- If any deviation from the expected interface occurs, the run halts automatically to prevent incorrect actions
- Persistent browser sessions maintain state and continuity between runs, secured with AES-256 encryption
- Structured, API-like outputs (JSON or SCIM-equivalent payloads) ensure compatibility with identity systems like Okta, Entra, and Workato

### Layer 2: Human-in-the-Loop (HITL)

When a run encounters an unexpected state, such as an MFA prompt, CAPTCHA, or UI update, the HITL layer activates:

- A 24/7 engineering team is instantly alerted
- The assigned engineer securely logs in via VPN and SSO, completes the required verification, and restores automation continuity
- New session tokens and cookies are encrypted and stored back in GCP Secret Manager
- The automation resumes from the exact paused state
- Every intervention is recorded, including timestamp, operator ID, and full video capture, for audit and traceability purposes

---

## The Reliability Lifecycle

Every Stitchflow automation follows a five-stage reliability loop:

1. **Trigger** – Initiated from Okta, Entra, or API call
2. **Execution** – Headless browser performs deterministic actions (add user, deactivate, assign license)
3. **Validation** – Hardcoded checks confirm expected UI behavior and correct the user
4. **Exception handling** – If any mismatch or anomaly is detected, the run halts and queues for HITL review
5. **Human recovery** – The Engineer resolves, validates, and resumes from the checkpoint

Each stage is **fully logged**, with audit data including timestamps, screenshots, video recordings, and structured outputs.

### Reliability Stats

| Metric | Value |
|--------|-------|
| Uptime SLA | 99.5% |
| Median recovery time | <15 minutes |
| Runs fully recorded | 100% |
| Data loss during HITL recovery | Zero |

---

## Deterministic by Design

Unlike heuristic RPA or machine-learning-driven automation, Stitchflow's runs are deterministic; they follow fixed, validated logic.

**Examples of built-in validation:**

- The deactivation modal must display the exact target user email before proceeding
- MFA or CAPTCHA detection triggers an immediate halt and alert
- New UI elements or layout drift create an anomaly flag before any change is made
- Session expirations trigger automatic reauthentication using stored credentials

This ensures predictable, auditable behavior. No automation proceeds without proof that it's acting on the right data, in the right context.

> **Principle:** If there's any doubt, it doesn't proceed.

---

## Inside the HITL System

Stitchflow's HITL layer is its operational backbone, an assurance that every automation can recover instantly.

### 24/7 Global Coverage

On-call engineers operate in continuous rotation to ensure non-stop monitoring and rapid response.

### Secure Access Controls

- Engineers log in through SSO and VPN only
- Least-privilege IAM ensures no one can access data outside their assigned automation queue
- Credentials are injected automatically via 1Password; never seen or copied manually

### Traceable Interventions

- Every HITL intervention is fully logged (operator ID, timestamp, video evidence) and available for audit review

---

## Service-Level Commitments

A defined SLA backs each integration:

| Metric | Guarantee | Description |
|--------|-----------|-------------|
| Uptime SLA | 99.5% | Each integration is monitored for continuous operability |
| MTTR (Mean Time To Recover) | <15 minutes | Average human-assisted recovery time per event |
| Logging coverage | 100% | Every run recorded (video + metadata) |
| Escalation coverage | 24/7 | Continuous global coverage by Stitchflow engineers |

---

## The Stitchflow Guarantee

Every automation Stitchflow delivers is covered by one simple principle:

> **If it breaks, it's our job to fix it.**

Automation reliability isn't just a feature; it's a service. Our engineers monitor, maintain, and continuously improve every integration you run, so your IT workflows stay uninterrupted.

---

## About Stitchflow

Stitchflow unlocks SCIM capabilities for any non-SCIM app through resilient browser automation, at a fraction of the enterprise plan cost.

Automation resilience is maintained through a 24/7 engineering team that continuously monitors every run and handles re-authentications, anomalies, and UI changes. Enterprise-grade credential management, access controls, and full auditability are built in. Integrate only the apps that matter to you, and pay only when we deliver the integration.

---

## Compliance and Certifications

- SOC 2 Type II certified
- Regular third-party penetration testing
- AES-256 encryption at rest, TLS 1.3 in transit
- RBAC, just-in-time credential access, and continuous vulnerability scanning
