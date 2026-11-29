# Integration Use Cases

Status: **Draft** (D-038, Stage 1). Derived from the Draft [SRS](../requirements/srs.md)
and candidate SSLCommerz areas raised in Q-034. SSLCommerz is the only confirmed external
actor (A-030); all internal gateway behaviours below are **Candidate** and unapproved.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Evidence scope

The owner specification confirms SSLCommerz as the payment gateway. No verification, IPN,
transaction-tracking, duplicate-prevention or status-synchronisation rule has been supplied.
These use cases are recorded so the gaps are testable once answered; they are not approved
payment behaviour. Acceptance criteria:
[acceptance-criteria.md](../requirements/acceptance-criteria.md). Traceability:
[use-case-traceability.md](use-case-traceability.md).

---

### UC-S-01 — Verify payment outcome server-side

Status: `Candidate` — no verification rule supplied (Q-034).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-S-01 |
| 2 | Title | Verify payment outcome server-side |
| 3 | Actor | System (server-side verifier); SSLCommerz (supporting external actor) |
| 4 | Description | The system verifies a candidate gateway outcome before relying on it. |
| 5 | Preconditions | Candidate gateway outcome received (UC-P-10); verification rule TBD (Q-034). |
| 6 | Main success scenario | 1. System receives candidate outcome data. 2. System applies candidate verification rule. 3. System records candidate verification result. 4. System passes result to outcome handling (UC-P-11 or UC-P-12). |
| 7 | Alternative flows | A1. Verification pending — candidate state. A2. Verification delegated to gateway — hypothesis only. |
| 8 | Exception flows | E1. Verification fails: candidate failure state. E2. Verification unavailable: candidate error state. E3. Rule missing: blocked by Q-034. |
| 9 | Postconditions | Candidate verification result recorded or not recorded. No approved verification rule exists. |
| 10 | Related requirement IDs | SSL-006, DV-003, NFR-SEC-001 |

### UC-S-02 — Handle SSLCommerz IPN callback

Status: `Candidate` — no IPN rule supplied (Q-034).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-S-02 |
| 2 | Title | Handle SSLCommerz IPN callback |
| 3 | Actor | SSLCommerz (external system actor); System (supporting) |
| 4 | Description | The system receives and records a candidate IPN callback from the gateway. |
| 5 | Preconditions | Gateway callback mechanism confirmed as a candidate only; callback rule TBD (Q-034). |
| 6 | Main success scenario | 1. Gateway sends candidate callback. 2. System accepts candidate callback. 3. System applies candidate verification (UC-S-01). 4. System records candidate callback state. |
| 7 | Alternative flows | A1. Callback duplicates an earlier one (UC-S-03). A2. Callback arrives after user return — candidate reconciliation state. |
| 8 | Exception flows | E1. Invalid callback: candidate rejection state. E2. Callback lost: candidate mismatch state. E3. Rule missing: blocked by Q-034. |
| 9 | Postconditions | Candidate callback recorded or rejected. No IPN rule is approved. |
| 10 | Related requirement IDs | SSL-007, SSL-006 |

### UC-S-03 — Prevent duplicate payment

Status: `Candidate` — no duplicate rule supplied (Q-034).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-S-03 |
| 2 | Title | Prevent duplicate payment |
| 3 | Actor | System (primary); SSLCommerz (supporting external actor) |
| 4 | Description | The system detects candidate duplicate payment attempts for a booking. |
| 5 | Preconditions | Candidate booking exists (UC-P-09); duplicate-detection rule TBD (Q-034). |
| 6 | Main success scenario | 1. System receives candidate payment attempt. 2. System applies candidate duplicate check. 3. System accepts first candidate attempt. 4. System blocks candidate duplicate. |
| 7 | Alternative flows | A1. Retry after failure — candidate retry state (Q-027). A2. Duplicate callback from gateway — candidate reconciliation state. |
| 8 | Exception flows | E1. Check unavailable: candidate error state. E2. False positive: candidate override rule TBD. E3. Rule missing: blocked by Q-034. |
| 9 | Postconditions | Candidate duplicate blocked or accepted. No duplicate rule is approved. |
| 10 | Related requirement IDs | SSL-009, EI-001 |

### UC-S-04 — Synchronize booking and payment status

Status: `Candidate` — no synchronisation rule supplied (Q-027, Q-034).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-S-04 |
| 2 | Title | Synchronize booking and payment status |
| 3 | Actor | System (primary); SSLCommerz (supporting external actor) |
| 4 | Description | The system reconciles candidate booking state with candidate payment state. |
| 5 | Preconditions | Candidate booking and payment records exist; synchronisation rule TBD (Q-027, Q-034). |
| 6 | Main success scenario | 1. System compares candidate booking and payment states. 2. System applies candidate reconciliation rule. 3. System records candidate synchronised state. |
| 7 | Alternative flows | A1. States already consistent — candidate view-only state. A2. Late callback arrives (UC-S-02) — candidate re-synchronisation. |
| 8 | Exception flows | E1. Mismatch unresolved: candidate error state (NFR-REL-001). E2. Rule missing: blocked by Q-027/Q-034. E3. Data unavailable: candidate error state (NFR-DI-001). |
| 9 | Postconditions | Candidate state synchronised or marked inconsistent. No settlement or booking transition rule is approved. |
| 10 | Related requirement IDs | SSL-010, FR-BOK-002, NFR-REL-001, NFR-DI-001 |

## Integration coverage note

These use cases address the payment-verification emphasis in the request without inventing
gateway behaviour. Answers to Q-034 are required before any integration use case can be
accepted as testable. See [missing scenarios](use-case-traceability.md#5-missing-scenarios)
and the [approval request](README.md#5-approval-request).
