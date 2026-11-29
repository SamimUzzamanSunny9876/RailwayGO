# Epics

Status: **Draft** (D-068, Stage 5 — Delivery Planning). Proposed decomposition only;
no epic, story, task or permission is approved.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This document is the canonical register of epics (`EP-`). Each epic groups work around
a role or a shared system module, matching the
[module design](../architecture/module-design.md#2-module-map) and the three confirmed
role names. Epics are traceable to Draft requirements, candidate workflows, proposed
features, Draft use cases and Stage 4 screens.

Priority labels (P0–P3) are **proposals**, not approvals. Effort uses relative T-shirt
sizes only. Implementation categories are `SHARED`, `BACKEND`, `FRONTEND`,
`INTEGRATION`, `QA`, `DOC` and `GATE`.

## 2. Epic index

| ID | Title | Role / module | Priority | Effort | Category | Milestone | Status |
| -- | ----- | ------------- | -------- | ------ | -------- | --------- | ------ |
| EP-01 | Platform foundations | Shared | P1 | L | `SHARED`, `BACKEND` | M-01 | `Blocked` — DEP-14 |
| EP-02 | Identity and access boundaries | Shared | P1 | L | `BACKEND`, `FRONTEND` | M-01–M-03 | `Blocked` — Q-005/Q-021/Q-031 |
| EP-03 | Passenger search and availability | Passenger | P1 | L | `FRONTEND`, `BACKEND` | M-02 | `Blocked` — Q-013/Q-014/Q-033 |
| EP-04 | Seat selection | Passenger | P1 | M | `FRONTEND`, `BACKEND` | M-02 | `Blocked` — Q-025 |
| EP-05 | Booking lifecycle | Passenger | P1 | L | `FRONTEND`, `BACKEND` | M-03 | `Blocked` — Q-030/Q-031 |
| EP-06 | Payment integration | Integration | P1/P2 | XL | `INTEGRATION`, `BACKEND`, `FRONTEND` | M-04 | `Blocked` — Q-017/Q-027/Q-034 |
| EP-07 | Booking management | Passenger | P1 | L | `FRONTEND`, `BACKEND` | M-05 | `Blocked` — Q-021/Q-026/Q-030 |
| EP-08 | Quality, accessibility and release readiness | Shared | P0/P1 | L | `QA`, `DOC`, `FRONTEND` | M-00–M-05 | `Blocked` — Q-007 |
| EP-09 | Operator workspace | Operator | P3 | L | `FRONTEND`, `BACKEND` | M-06 | `Candidate` — Q-016/Q-021 |
| EP-10 | Admin workspace | Admin | P3 | L | `FRONTEND`, `BACKEND` | M-06 | `Candidate` — Q-016/Q-021/Q-029 |

## 3. Epic definitions

### EP-01 — Platform foundations

| Field | Value |
| ----- | ----- |
| Description | Establish approved workspace layout, typed configuration and secret references, REST transport, validation/error mapping, structured logging with correlation identifiers and health endpoints. No framework or endpoint is selected before ADR acceptance. |
| Priority | P1 — proposed MVP foundation; not an approval |
| Related requirements | SC-002, NFR-MAINT-001, NFR-SEC-001, NFR-SEC-002, NFR-AVA-001; DEP-14 |
| Acceptance criteria | Accepted ADRs for Q-002/Q-005/Q-011 exist; manifests match the approved layout; `npm run typecheck` passes when manifests exist; error responses follow the provider-agnostic model (ADR-0011); no secret is exposed to the browser. |
| Dependencies | M-00; ADR-0004–ADR-0011 acceptance; Q-036–Q-038 |
| Estimated effort | L |
| Implementation category | `SHARED`, `BACKEND` |
| Stories | [US-001–US-003](user-stories.md#3-user-stories) |
| Tasks | [TSK-001–TSK-006](backlog.md#3-technical-tasks) |

### EP-02 — Identity and access boundaries

| Field | Value |
| ----- | ----- |
| Description | Provide guest entry, registered account model support, a Better Auth integration boundary and deny-by-default authorization with ownership/scope predicates. Registration mechanics and credential policy remain unresolved. |
| Priority | P1 for confirmed models; P2 for sign-in mechanics |
| Related requirements | FR-AUTH-001–FR-AUTH-005, AC-001, AC-005, NFR-SEC-001, SC-003; DEP-04, DEP-05, DEP-14 |
| Acceptance criteria | Guest path requires no account; no client-supplied role is trusted; unauthorised requests are denied without disclosing resource existence; no profile field is invented before Q-031. |
| Dependencies | EP-01; ADR-0007 acceptance; Q-005, Q-021, Q-030, Q-031, Q-032 |
| Estimated effort | L |
| Implementation category | `BACKEND`, `FRONTEND` |
| Stories | US-004–US-007 |
| Tasks | TSK-007–TSK-012 |

### EP-03 — Passenger search and availability

| Field | Value |
| ----- | ----- |
| Description | Implement search entry, results display and seat availability read model from confirmed capability scope. Search criteria, result attributes and data source are placeholders until Q-013/Q-033 are answered. |
| Priority | P1 — proposed MVP Must Have |
| Related requirements | FR-PAX-001, FR-PAX-004, FR-SEA-001–FR-SEA-003, BR-001, BR-002, NFR-PERF-001, NFR-USE-001; DEP-01, DEP-02 |
| Acceptance criteria | No fare, schedule or official inventory claim is displayed; loading, empty and error states follow the [state catalogue](../design/wireframe-requirements.md#7-state-catalogue); criteria reflect only answered fields. |
| Dependencies | EP-01, EP-02; Q-013, Q-014, Q-033 |
| Estimated effort | L |
| Implementation category | `FRONTEND`, `BACKEND` |
| Stories | US-008–US-010 |
| Tasks | TSK-013–TSK-017 |

### EP-04 — Seat selection

| Field | Value |
| ----- | ----- |
| Description | Expose seat availability, a seat-selection interaction and selected-seat state, matching the confirmed transparency scope. Hold, expiry and immediate-confirmation rules are not selected. |
| Priority | P1 — proposed MVP Must Have |
| Related requirements | FR-SEAT-001–FR-SEAT-003, FR-PAX-004, BR-002, DV-002; DEP-02, DEP-03 |
| Acceptance criteria | Selected-seat state is visible without colour-only encoding; no hold rule is asserted; conflict/retry state does not promise seat confirmation. |
| Dependencies | EP-03; Q-014, Q-025 |
| Estimated effort | M |
| Implementation category | `FRONTEND`, `BACKEND` |
| Stories | US-011–US-012 |
| Tasks | TSK-018–TSK-021 |

### EP-05 — Booking lifecycle

| Field | Value |
| ----- | ----- |
| Description | Capture passenger information, create and persist a booking, expose a review summary and show confirmation without inventing a digital ticket artefact. |
| Priority | P1 — proposed MVP Must Have |
| Related requirements | FR-BOK-001, FR-BOK-002, FR-AUTH-001, FR-AUTH-002, DV-001, BR-001; DEP-04, DEP-05 |
| Acceptance criteria | Field list matches answered Q-030/Q-031; booking reference format is not invented; confirmation does not claim payment settlement or ticket issuance. |
| Dependencies | EP-02, EP-04; Q-018, Q-030, Q-031, Q-033 |
| Estimated effort | L |
| Implementation category | `FRONTEND`, `BACKEND` |
| Stories | US-013–US-015 |
| Tasks | TSK-022–TSK-026 |

### EP-06 — Payment integration

| Field | Value |
| ----- | ----- |
| Description | Integrate SSLCommerz initiation and hand-off, then the candidate verification, IPN, tracking, duplicate prevention and synchronisation behaviours defined in the payment architecture. |
| Priority | P1 for initiation; P2 `Candidate` for internals |
| Related requirements | FR-PAY-001–FR-PAY-004, SSL-001–SSL-010, EI-001, NFR-REL-001, NFR-DI-001, NFR-SEC-001; DEP-08, DEP-09, DEP-10 |
| Acceptance criteria | No browser-returned value is authoritative; four outcome labels are represented without claiming effects; gateway secrets stay server-side; no payment method is assumed before Q-017. |
| Dependencies | EP-05; ADR-0009 acceptance; Q-017, Q-027, Q-034 |
| Estimated effort | XL |
| Implementation category | `INTEGRATION`, `BACKEND`, `FRONTEND` |
| Stories | US-016–US-022 |
| Tasks | TSK-027–TSK-034 |

### EP-07 — Booking management

| Field | Value |
| ----- | ----- |
| Description | Provide view of own booking, guest booking lookup and cancellation. This is the proposed MVP equivalent of "ticket management"; digital tickets remain a Future Enhancement. |
| Priority | P1 — proposed MVP Must Have |
| Related requirements | FR-PAX-002, FR-PAX-003, FR-BOK-003, BR-001, BR-003; DEP-04, DEP-07 |
| Acceptance criteria | Ownership/scope gate runs server-side; not-found and denied states are opaque; cancellation effects are not asserted before Q-026. |
| Dependencies | EP-05; Q-021, Q-026, Q-030 |
| Estimated effort | L |
| Implementation category | `FRONTEND`, `BACKEND` |
| Stories | US-023–US-025 |
| Tasks | TSK-035–TSK-039 |

### EP-08 — Quality, accessibility and release readiness

| Field | Value |
| ----- | ----- |
| Description | Define and verify loading/empty/error states, accessibility foundations, test strategy, traceability evidence and release readiness against RC-01–RC-10. |
| Priority | P0 for gate work; P1 for release verification |
| Related requirements | NFR-ACC-001, NFR-SEC-001, NFR-SEC-002, NFR-REL-001, NFR-DI-001, NFR-USE-001; Q-007, Q-038; RC-01–RC-10 |
| Acceptance criteria | No numeric quality target is invented; conformance level is not claimed before Q-007; test evidence links to approved criteria only. |
| Dependencies | EP-01–EP-07; [DoR](definition-of-ready.md), [DoD](definition-of-done.md) |
| Estimated effort | L |
| Implementation category | `QA`, `DOC`, `FRONTEND` |
| Stories | US-026–US-028 |
| Tasks | TSK-040–TSK-044 |

### EP-09 — Operator workspace (candidate)

| Field | Value |
| ----- | ----- |
| Description | Structurally plan separate Operator sign-in, dashboard, scoped operational data, booking management and monitoring surfaces. No duty, permission or metric source is confirmed. |
| Priority | P3 — `Candidate` / Future Enhancement; not committed |
| Related requirements | FR-OPR-001–FR-OPR-005, FR-TRN-001, FR-TRN-002, FR-BOK-004; AC-003; DEP-11, DEP-13 |
| Acceptance criteria | No unscoped Operator list is offered; no train, station, route or metric value is invented; no module is built before Q-016/Q-021/Q-029 are answered. |
| Dependencies | M-05; Q-013, Q-014, Q-016, Q-020, Q-021, Q-028, Q-029 |
| Estimated effort | L |
| Implementation category | `FRONTEND`, `BACKEND` |
| Stories | US-029–US-033 |
| Tasks | TSK-045–TSK-048 |

### EP-10 — Admin workspace (candidate)

| Field | Value |
| ----- | ----- |
| Description | Structurally plan separate Admin sign-in, governance, oversight and reporting surfaces. Admin is not a universal data view and has no in-product approval authority. |
| Priority | P3 — `Candidate` / Future Enhancement; not committed |
| Related requirements | FR-ADM-001–FR-ADM-006, FR-RPT-001, FR-RPT-002, FR-BOK-005, AC-002, AC-004; DEP-11, DEP-13 |
| Acceptance criteria | No final role or permission model is implied; no KPI baseline or target is shown (Q-020); no stage, slice or release approval is implemented in-product (FS-036). |
| Dependencies | M-05; Q-001, Q-016, Q-020, Q-021, Q-029 |
| Estimated effort | L |
| Implementation category | `FRONTEND`, `BACKEND` |
| Stories | US-034–US-038 |
| Tasks | TSK-049–TSK-052 |

## 4. Epic-to-source traceability

| Epic | Features | Use cases | Workflows | Screens |
| ---- | -------- | --------- | --------- | ------- |
| EP-01 | — (enables all) | — | — | SCR-017–SCR-019 |
| EP-02 | FS-001–FS-003 | UC-P-01–UC-P-04 | PW-01, PW-02, PW-08 | SCR-012–SCR-014 |
| EP-03 | FS-006, FS-007 | UC-P-04, UC-P-05 | PW-04, PW-06 | SCR-001, SCR-002 |
| EP-04 | FS-008, FS-009 | UC-P-06, UC-P-07 | PW-07 | SCR-003 |
| EP-05 | FS-010, FS-011 | UC-P-08, UC-P-09 | PW-08, PW-09, PW-11 | SCR-004, SCR-005, SCR-008 |
| EP-06 | FS-019–FS-025 | UC-P-10–UC-P-12, UC-S-01–UC-S-04 | PW-10, WF-D-01 | SCR-006, SCR-007 |
| EP-07 | FS-012, FS-013 | UC-P-13, UC-P-14 | PW-12, PW-14 | SCR-009–SCR-011 |
| EP-08 | Enables RC-01–RC-10 | All Draft criteria | — | All screens (states) |
| EP-09 | FS-026–FS-029 | UC-O-01–UC-O-11 | OW-01–OW-11 | SCR-020–SCR-024 |
| EP-10 | FS-030–FS-033 | UC-A-01–UC-A-10 | AW-01–AW-10 | SCR-025–SCR-028 |

The canonical upstream traceability source is
[use-case traceability](../use-cases/use-case-traceability.md); this table is a design
navigation aid.

## 5. Approval request

Approval of D-068 as analysis does not approve an epic, story, task, permission or
implementation slice. See [SR-005](../stages/05-delivery-plan/SR-005.md#9-approval-request).
