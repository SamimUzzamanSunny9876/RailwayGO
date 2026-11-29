# Release Milestones

Status: **Draft** (D-067, Stage 5 — Delivery Planning). Proposed sequence only;
no milestone is committed, dated or authorized.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This document defines **relative** release milestones for the proposed RailwayGO
delivery. Milestone numbers express dependency order, not time. No date, duration,
velocity or headcount is assumed ([roadmap](roadmap.md#1-purpose-and-status)).

Stage 5 entry is on **Hold**: Stages 1–4 are not approved and Q-008 is open
([SR-005](../stages/05-delivery-plan/SR-005.md#1-previous-deliverable-review-mandatory--rule-10)).
Every milestone below is a proposal derived from Draft/candidate material.

## 2. Milestone index

| ID | Title | Band | Effort | Depends on | Release criteria link | Status |
| -- | ----- | ---- | ------ | ---------- | --------------------- | ------ |
| M-00 | Gate clearance and baseline unblock | Gate — no code | S | APR records for Stages 1–4; Q-008 | RC-01, RC-02, RC-05 | `Blocked` |
| M-01 | Platform foundations | Proposed MVP | L | M-00; DEP-14; ADR acceptance | RC-07 | `Blocked` |
| M-02 | Passenger discovery | Proposed MVP | L | M-01; DEP-01, DEP-02, DEP-03 | RC-03, RC-04, RC-10 | `Blocked` |
| M-03 | Passenger details and booking creation | Proposed MVP | L | M-02; DEP-04, DEP-05 | RC-03, RC-04 | `Blocked` |
| M-04 | SSLCommerz payment lifecycle | Proposed MVP | XL | M-03; DEP-08, DEP-09, DEP-10 | RC-06 | `Blocked` |
| M-05 | Booking management and MVP release gate | Proposed MVP | L | M-04; DEP-07; RC-01–RC-10 | RC-01–RC-10 | `Blocked` |
| M-06 | Candidate role surfaces | Post-MVP candidate | L | M-05; DEP-11; Q-016/Q-021/Q-029 | — | `Candidate` — not committed |

Effort is a relative T-shirt size for the whole milestone; no hours are implied.

## 3. Dependency and critical path view

```mermaid
flowchart TD
    MS0[M-00 gate clearance] --> MS1[M-01 foundations]
    MS1 --> MS2[M-02 discovery]
    MS2 --> MS3[M-03 booking]
    MS3 --> MS4[M-04 payment]
    MS4 --> MS5[M-05 management + release gate]
    MS5 -. off critical path .-> MS6[M-06 candidate roles]
    Q0103[Q-013/Q-033 criteria] -.-> MS2
    Q01025[Q-025 seat rule] -.-> MS2
    Q01030[Q-030/Q-031 fields] -.-> MS3
    Q01034[Q-017/Q-027/Q-034 gateway] -.-> MS4
    Q01026[Q-026 effects] -.-> MS5
```

**Critical path:** M-00 → M-01 → M-02 → M-03 → M-04 → M-05. M-06 is explicitly off
the critical path. A blocked question delays only the milestone it gates; it does not
justify inventing a rule to keep the path moving.

## 4. Milestone detail

### M-00 — Gate clearance and baseline unblock

| Field | Value |
| ----- | ----- |
| Description | Obtain approval records for Stages 1–4, answer Q-008, complete Stage 3 contracts, and perform the Rule 10 reviews. Documentation and decisions only. |
| Priority | P0 — gate blocker (priority label, not approval) |
| Related requirements | SC-001; AC-004; [RC-01](../product/mvp-scope.md#10-mvp-release-criteria), RC-02, RC-05 |
| Acceptance criteria | APR records exist for each stage with ID/date/approver/scope/decision/evidence; Q-008 has an owner answer; Stage 3 deliverables are registered; Rule 10 review recorded in [SR-005](../stages/05-delivery-plan/SR-005.md). |
| Dependencies | Project owner decisions; Q-002, Q-004, Q-005, Q-007, Q-011, Q-029, Q-035, Q-038–Q-042 |
| Effort | S |
| Implementation category | `GATE` / `DOC` |
| Exit | Stage 5 entry criteria met; no code written. |

### M-01 — Platform foundations

| Field | Value |
| ----- | ----- |
| Description | Establish approved workspace boundaries, typed configuration, REST transport, validation/error mapping, correlation logging, health endpoints and persistence boundary according to accepted ADRs. |
| Priority | P1 — proposed MVP foundation |
| Related requirements | SC-002; NFR-MAINT-001; NFR-SEC-001; NFR-SEC-002; NFR-AVA-001; DEP-14 |
| Acceptance criteria | Accepted ADRs exist for Q-002/Q-005/Q-011; workspace layout matches approved ADR; `npm run typecheck` passes once manifests exist; error envelope is provider-agnostic (ADR-0011); no unapproved workspace created. |
| Dependencies | M-00; [ADR-0004](../decisions/ADR-0004-monorepo-workspace-boundaries.md)–[ADR-0011](../decisions/ADR-0011-error-handling-and-observability.md) accepted; Q-036–Q-038 |
| Effort | L |
| Implementation category | `SHARED`, `BACKEND` |
| Exit | Foundation slice(s) reviewed and separately approved before code. |

### M-02 — Passenger discovery

| Field | Value |
| ----- | ----- |
| Description | Implement search entry, results, seat availability and selected-seat state as proposed in [FS-006–FS-009](../product/feature-prioritization.md#3-feature-register). |
| Priority | P1 — proposed MVP Must Have |
| Related requirements | FR-PAX-001, FR-PAX-004, FR-SEA-001, FR-SEA-002, FR-SEA-003, FR-SEAT-001, FR-SEAT-002, BR-001, BR-002, NFR-PERF-001, NFR-USE-001 |
| Use cases / screens | UC-P-04–UC-P-07; [SCR-001–SCR-003](../design/page-inventory.md#3-passenger-and-public-screens) |
| Acceptance criteria | Only documented criteria with no `Blocked — Q-xxx` status are executable; no fare, schedule or official inventory claim appears; seat-state vocabulary is not asserted before Q-025. |
| Dependencies | M-01; DEP-01, DEP-02, DEP-03; Q-013, Q-014, Q-025, Q-033 |
| Effort | L |
| Implementation category | `FRONTEND`, `BACKEND` |
| Exit | Search-to-seat slice reviewed; loading/empty/error states verified. |

### M-03 — Passenger details and booking creation

| Field | Value |
| ----- | ----- |
| Description | Guest entry, registered account model support, passenger information submission, booking creation and confirmation ([FS-001, FS-002, FS-010, FS-011](../product/feature-prioritization.md#3-feature-register)). |
| Priority | P1 — proposed MVP Must Have (registration mechanics P2 `Candidate`) |
| Related requirements | FR-AUTH-001, FR-AUTH-002, FR-BOK-001, FR-BOK-002, DV-001, BR-001, AC-001, AC-005 |
| Use cases / screens | UC-P-03, UC-P-08, UC-P-09; SCR-004, SCR-005, SCR-008 |
| Acceptance criteria | Guest path needs no account; fields appear only after Q-030/Q-031 are answered; booking reference format is not invented; no digital ticket artefact is created (Q-018). |
| Dependencies | M-02; DEP-04, DEP-05; Q-018, Q-030, Q-031, Q-033 |
| Effort | L |
| Implementation category | `FRONTEND`, `BACKEND` |
| Exit | Booking creation slice reviewed and approved. |

### M-04 — SSLCommerz payment lifecycle

| Field | Value |
| ----- | ----- |
| Description | Payment initiation/hand-off plus candidate verification, IPN, transaction tracking, duplicate prevention and state synchronisation ([FS-019–FS-025](../product/feature-prioritization.md#3-feature-register)). |
| Priority | P1 for FS-019; P2 `Candidate` for FS-020–FS-025 |
| Related requirements | FR-PAY-001, FR-PAY-002, SSL-001–SSL-010, EI-001, NFR-REL-001, NFR-DI-001, NFR-SEC-001 |
| Use cases / screens | UC-P-10–UC-P-12, UC-S-01–UC-S-04; SCR-006, SCR-007 |
| Acceptance criteria | Browser-returned outcome never asserts booking effect; verification and IPN rules are implemented only as answered by Q-027/Q-034; no payment method is assumed before Q-017. |
| Dependencies | M-03; DEP-08, DEP-09, DEP-10; [payment architecture](../architecture/payment-architecture.md) and ADR-0009 accepted |
| Effort | XL |
| Implementation category | `INTEGRATION`, `BACKEND`, `FRONTEND` |
| Exit | Payment slice reviewed; no unconfirmed gateway behaviour asserted. |

### M-05 — Booking management and MVP release gate

| Field | Value |
| ----- | ----- |
| Description | View own booking, guest lookup and cancellation, followed by the proposed MVP release gate ([FS-012, FS-013](../product/feature-prioritization.md#3-feature-register); RC-01–RC-10). |
| Priority | P1 — proposed MVP Must Have |
| Related requirements | FR-PAX-002, FR-PAX-003, FR-BOK-003, BR-001, BR-003; RC-01–RC-10 |
| Use cases / screens | UC-P-13, UC-P-14; SCR-009–SCR-011 |
| Acceptance criteria | Ownership boundary enforced server-side (Q-021/Q-030); cancellation effects not asserted before Q-026; all RC criteria either met or explicitly waived by the owner. |
| Dependencies | M-04; DEP-07; Stage 7 verification; Q-007 |
| Effort | L |
| Implementation category | `FRONTEND`, `BACKEND`, `QA`, `DOC` |
| Exit | MVP release candidate approved under the release protocol; no deployment without Stage 8 approval. |

### M-06 — Candidate role surfaces (not committed)

| Field | Value |
| ----- | ----- |
| Description | Operator and Admin sign-in/dashboards and candidate modules, structurally planned in [D-061](../design/page-inventory.md#4-candidate-staff-screens). |
| Priority | P3 — `Candidate` / `Deferred`; no commitment |
| Related requirements | FR-OPR-001–FR-OPR-005, FR-ADM-001–FR-ADM-006, FR-RPT-001–FR-RPT-002; AC-002; DEP-11 |
| Use cases / screens | UC-O-01–UC-O-11, UC-A-01–UC-A-10; SCR-020–SCR-028 |
| Acceptance criteria | No module is built until duties and permissions are approved; no unscoped Operator list; no in-product stage/slice/release approval (AC-004). |
| Dependencies | M-05; Q-016, Q-021, Q-028, Q-029; Q-020 for metrics |
| Effort | L |
| Implementation category | `FRONTEND`, `BACKEND` |
| Exit | Not a release gate; remains a visibility item. |

## 5. Release criteria reference

The release criteria are owned by [D-041 §10](../product/mvp-scope.md#10-mvp-release-criteria)
and are not duplicated here: RC-01 (scope approval), RC-02 (Q-029), RC-03 (executable
criteria), RC-04 (blocking answers), RC-05 (baseline), RC-06 (gateway), RC-07 (ADRs),
RC-08 (quality standards), RC-09 (Stage 5 + slice approval), RC-10 (no unconfirmed
claims). All ten are currently **Not met**.

## 6. Progress tracking

Milestone status uses `Blocked`, `Ready`, `In progress`, `In review`, `Done` or
`Deferred`. Status is recorded in the stage report and the backlog; no percentage
complete, burn-down or velocity is reported because capacity is unknown. See
[sprint plan](sprint-plan.md#7-progress-tracking-strategy).

## 7. Approval request

Approval of D-067 as analysis would not commit a milestone, date, scope or slice.
Resolve Q-008 and the questions listed above before treating any milestone as an
approved plan. See [SR-005](../stages/05-delivery-plan/SR-005.md#9-approval-request).
