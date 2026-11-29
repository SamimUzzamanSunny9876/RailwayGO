# Stakeholder Analysis

Status: **Draft** (D-025, Stage 1 — Discovery & Requirements). Approval requested;
not finalized.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Evidence scope

This analysis uses only owner-confirmed inputs and the approved product-direction
baseline: [`AGENTS.md`](../../AGENTS.md), the [project charter](../foundation/project-charter.md),
[product-vision.md](product-vision.md) and [product-goals.md](product-goals.md). Draft
discovery inputs ([problem-statement.md](problem-statement.md), [discovery.md](discovery.md))
are used as labelled drafts.

No stakeholder, responsibility, permission, integration or operational capability is
asserted without an owner source. "Proposed" items are explicitly **not final** and are
recorded for clarification under [Q-016](../foundation/open-questions.md) and the new
questions listed in §7.

## 1. Project stakeholders

| Stakeholder | Status | Basis | Role in the project |
| ----------- | ------ | ----- | ------------------- |
| Project owner | Confirmed | Q-001; owner specification | Designated approver of stages, slices and releases; source of business requirements. |
| SSLCommerz | Confirmed | Owner project specification | Payment gateway named by the owner. No payment method, fee or contract term is assumed (Q-017). |
| Admin | Confirmed user role | Owner specification | Primary role; responsibilities unconfirmed (Q-016). |
| Operator | Confirmed user role | Owner specification | Primary role; responsibilities unconfirmed (Q-016). |
| Passenger | Confirmed user role; first-release user | Owner specification; A-017 | Primary role and confirmed first-release segment: smartphone-confident urban passengers. |
| Railway operator organisation | **Not included** | Not selected by owner in this round | Remains unresolved; no authority, ownership or integration is assumed (Q-013, Q-023). |
| Regulators / compliance bodies | **Not included** | Not selected by owner in this round | No standard or compliance duty is assumed (Q-007, Q-023). |

The owner confirmed the stakeholder set **beyond the three roles** as project owner and
SSLCommerz only. The three roles are user roles rather than separate external
stakeholders; they are listed for completeness.

## 2. System actors

| Actor | Type | Status | Notes |
| ----- | ---- | ------ | ----- |
| Admin | Internal human actor | Confirmed role; capability unconfirmed | Governance-domain ownership is a proposal only (§4). |
| Operator | Internal human actor | Confirmed role; capability unconfirmed | Transaction-domain ownership is a proposal only (§4). |
| Passenger | Internal human actor | Confirmed role; scoped capability | First-release capabilities are listed in [user-roles.md](user-roles.md). |
| SSLCommerz | External system actor | Confirmed gateway | Integration boundary unconfirmed beyond "payment gateway" (Q-017). |
| Official reservation/inventory system | External system actor | **Not included** | Integration explicitly not confirmed (Q-014). |
| Notification service | External system actor | **Not included** | Not confirmed; no email/SMS/push capability assumed (Q-018). |
| Analytics/monitoring service | External system actor | **Not included** | Not confirmed; no technical choice made. |

MongoDB is a confirmed storage technology, not a system actor or stakeholder; it is
recorded in [`AGENTS.md`](../../AGENTS.md) and excluded from actor analysis.

## 3. External systems and integrations

| System | Status | What may be stated | What must not be assumed |
| ------ | ------ | ------------------ | ------------------------ |
| SSLCommerz | Confirmed | It is the owner-specified payment gateway. | Specific payment methods, fees, merchant terms, settlement flow (Q-017). |
| Official railway reservation / inventory source | Not confirmed | Nothing beyond the absence of confirmation (A-019). | API access, data sharing, seat-availability authority (Q-014). |
| Notification delivery | Not confirmed | Nothing. | Email, SMS, push, templates or triggers (Q-018). |
| Analytics / monitoring | Not confirmed | Nothing. | Any tool, telemetry or data collection (Q-020). |

No integration architecture, data flow or technical protocol is decided here.

## 4. Ownership boundaries: Admin vs Operator

The owner selected the **approach** below, but explicitly did not confirm final
responsibilities or permissions. This is a **proposed boundary for clarification**, not
an approved operating model.

| Domain | Proposed owner | Status |
| ------ | -------------- | ------ |
| Governance: system configuration, user/role administration, policy or rule data | Admin | Proposed — unconfirmed (Q-016) |
| Transactions: passenger-facing booking operations | Operator | Proposed — unconfirmed (Q-016) |
| Self-service booking for the confirmed segment | Passenger | Confirmed scope only (Q-003) |

Proposed separation (not final):

- Admin governs the environment but does not execute passenger ticket transactions.
- Operator executes passenger-facing booking operations but does not own configuration,
  user administration or policy data.
- No cross-role substitution, escalation path or delegation is confirmed.

No specific duty has been confirmed for Admin or Operator. The owner chose "None
confirmed — keep open" for both duty sets. Therefore **no permission list in this
analysis is final**. See [user-roles.md](user-roles.md) §"Expected permissions".

## 5. Interactions between roles

| Interaction | Status |
| ----------- | ------ |
| Passenger performs self-service booking within the confirmed scope | Confirmed scope (Q-003); no assisted mode confirmed |
| Operator assists a passenger (on-behalf booking) | Not confirmed — Q-016, Q-022 |
| Admin reviews Operator escalations | Not confirmed — Q-016, Q-022 |
| Admin transacts as a passenger | Not confirmed; explicitly excluded from the proposed boundary |
| Any delegation or role switching | Not confirmed |

The owner chose "None confirmed — keep unresolved" for inter-role interactions. No
workflow, queue, approval chain or hand-off is asserted.

## 6. Stakeholder influence and interest (confirmed facts only)

| Stakeholder | Confirmed influence or interest | Source |
| ----------- | ------------------------------- | ------ |
| Project owner | Approves stages, slices and releases; supplies business requirements | Q-001, Rule 5 |
| SSLCommerz | Named payment gateway for the product | Owner specification |
| Passenger | Intended beneficiary of improved access and transparency; first-release user | Q-009, A-017 |
| Admin / Operator | Named primary roles; influence not defined | Q-016 open |

No power/interest grid, priority ranking or engagement plan is produced because the
owner has not supplied the underlying judgements.

## 7. Unresolved business decisions

| ID | Decision needed | Why it blocks | Current state |
| -- | --------------- | ------------- | ------------- |
| Q-016 | Confirm Admin and Operator responsibilities | Role definitions, permissions, UX | Partially answered: boundary **approach** chosen; duties still open |
| Q-021 | Confirm access boundaries within and between roles | Permissions, access design | Open — owner confirmed none |
| Q-022 | Confirm interactions between roles | Workflows, assisted booking, escalation | Open — owner confirmed none |
| Q-023 | Confirm whether railway operator organisation or regulators are stakeholders | Stakeholder map, authority claims | Open — not selected in this round |
| Q-014 | Confirm any official reservation/inventory source | Any seat-availability claim | Open |
| Q-017 | Confirm SSLCommerz payment methods in scope | Passenger expectations, contracts | Open |
| Q-018 | Confirm exclusion or inclusion of digital ticket / status / notifications | Feature scope | Open |

## 8. Assumptions

| ID | Assumption | Status |
| -- | ---------- | ------ |
| A-026 | Confirmed stakeholder set beyond roles is owner + SSLCommerz only | Verified (owner answer) |
| A-027 | Admin/Operator boundary is a proposed governance/transaction split | Unverified — proposal only |
| A-028 | No Admin or Operator duty is confirmed | Verified (owner answer) |
| A-029 | Passenger capability scope is unchanged from Q-003 | Verified (owner answer) |
| A-030 | No external system beyond SSLCommerz is a confirmed actor | Verified (owner answer) |
| A-031 | No access boundaries or inter-role interactions are confirmed | Verified (owner answer) |

Full register: [assumptions](../foundation/assumptions.md).

## 9. Approval request

Decision requested: approve this stakeholder analysis as a Stage 1 analysis draft,
with the Admin/Operator boundary retained as an **unconfirmed proposal**.

Status: **Draft — approval pending**. No final permission, feature scope or
integration is authorized by this document.
