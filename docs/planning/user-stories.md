# User Stories

Status: **Draft** (D-069, Stage 5 — Delivery Planning). Proposed stories only;
no story is approved, committed or authorized for implementation.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This document is the canonical register of user stories (`US-001`–`US-038`), grouped by
[epic](epics.md). Stories are written from Draft requirements and candidate workflows;
the status of the upstream source is preserved in every row. Priority (P0–P3) is a
proposal, effort is a relative T-shirt size, and acceptance criteria are **planned
verification intents**, not approved behaviour.

Story format: "As a [role], I want [capability] so that [outcome]" where the outcome is
limited to the approved [product direction](../product/product-vision.md) — improving
passenger access and transparency (Q-009). No new business outcome is invented.

## 2. Status vocabulary

| Label | Meaning |
| ----- | ------- |
| `Confirmed capability` | Owner-confirmed capability; story detail remains Draft and blocked. |
| `Candidate` | Source is Draft/candidate approval only; cannot be built without a baseline. |
| `Deferred` | Source is explicitly out of the proposed MVP band. |
| `Hypothesis` | Retained for visibility only; not designed or planned for delivery. |

## 3. User stories

### EP-01 — Platform foundations

| ID | Story / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| US-001 | As a developer, I want typed configuration and secret references so that gateway secrets are never exposed to the browser. | P1 | SC-002; NFR-SEC-002; DEP-14 | Config module exists after ADR acceptance; no secret in client bundle; no value invented. | ADR-0004/0006 acceptance; Q-002 | S | `SHARED`, `BACKEND` |
| US-002 | As a client, I want a consistent REST error and correlation envelope so that failures are diagnosable without leaking detail. | P1 | NFR-DI-001, NFR-REL-001; ADR-0011 | Error body uses provider-agnostic model; correlation reference present; internal detail stays in logs. | EP-01; Q-038 | M | `BACKEND` |
| US-003 | As an operator of the system, I want health and readiness endpoints so that deployment state is observable. | P1 | NFR-AVA-001 | Health endpoint responds without business data; no numeric SLA asserted. | EP-01; Q-007 | S | `BACKEND` |

### EP-02 — Identity and access boundaries

| ID | Story / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| US-004 | As a guest passenger, I want to enter booking without an account so that access is not blocked by registration. `Confirmed capability` | P1 | FR-AUTH-001, AC-005; FS-001 | No account required for guest entry; guest model fields appear only after Q-030. | Q-024, Q-030; EP-02 | M | `FRONTEND`, `BACKEND` |
| US-005 | As a registered passenger, I want the confirmed account model supported so that a booking can be associated with my account. `Confirmed model` | P1 | FR-AUTH-002, AC-001; FS-002 | Model support exists; fields and credential policy not invented; ownership rule pending Q-021. | Q-031; ADR-0007 | L | `BACKEND` |
| US-006 | As a passenger, I want registration and sign-in so that I can use the account model. `Candidate` | P2 | FR-AUTH-003, NFR-SEC-001; FS-003 | Generic auth failure; no detail disclosure; no field list before Q-031. | Q-005, Q-031; ADR-0007 acceptance | L | `FRONTEND`, `BACKEND` |
| US-007 | As the system, I want deny-by-default authorization so that no role sees unapproved data. | P1 | NFR-SEC-001, SC-004, AC-001; A-031 | Client-supplied roles ignored; unscoped requests denied; no resource existence disclosed. | Q-021, Q-029; ADR-0008 acceptance | L | `BACKEND` |

### EP-03 — Passenger search and availability

| ID | Story / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| US-008 | As a passenger, I want to enter search criteria so that I can find a bookable journey. `Confirmed capability` | P1 | FR-PAX-001, FR-SEA-001, BR-001; FS-006 | Criteria limited to answered fields; validation errors field-associated. | Q-013, Q-033; DEP-01 | M | `FRONTEND`, `BACKEND` |
| US-009 | As a passenger, I want to review results so that I can choose a journey. `Confirmed capability` | P1 | FR-SEA-002, NFR-PERF-001, NFR-USE-001; FS-006 | Loading/empty/error states present; no fare, schedule or status claim. | US-008; Q-013 | M | `FRONTEND` |
| US-010 | As a passenger, I want to see seat availability so that transparency is visible. `Confirmed capability` | P1 | FR-PAX-004, FR-SEA-002, FR-SEA-003, BR-002; FS-007 | Availability derived from documented source only; no inventory claim (EI-002). | Q-014, Q-025; DEP-02 | L | `BACKEND`, `FRONTEND` |

### EP-04 — Seat selection

| ID | Story / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| US-011 | As a passenger, I want to select a seat so that my choice is recorded in the booking. `Confirmed capability` | P1 | FR-SEAT-001, FR-SEAT-003, BR-002, DV-002; FS-008 | Selection persists in the booking draft; no hold or expiry rule asserted. | US-010; Q-025; DEP-03 | M | `FRONTEND`, `BACKEND` |
| US-012 | As a passenger, I want to see the selected-seat state so that I know what I chose. `Confirmed capability` | P1 | FR-SEAT-002, FR-PAX-004; FS-009 | State conveyed by text and icon, not colour alone; no confirmation promise. | US-011; Q-015 | S | `FRONTEND` |

### EP-05 — Booking lifecycle

| ID | Story / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| US-013 | As a passenger, I want to submit passenger information so that a booking can be created. `Confirmed capability`, detail `Candidate` | P1 | FR-BOK-001, DV-001, BR-001; FS-010 | Fields match answered Q-030/Q-031; validation summary shown; no invented field. | Q-030, Q-031, Q-033 | M | `FRONTEND` |
| US-014 | As a passenger, I want my booking created and persisted so that I have a record of it. `Confirmed capability` | P1 | FR-BOK-001, FR-BOK-002; FS-011 | Booking state stored with approved fields; reference format not invented. | US-011, US-013; Q-027 | L | `BACKEND` |
| US-015 | As a passenger, I want a confirmation so that I know the booking was received. `Confirmed capability` | P1 | FR-BOK-002; FS-011 | Confirmation does not claim payment settlement or ticket issuance (Q-018). | US-014; Q-018 | S | `FRONTEND` |

### EP-06 — Payment integration

| ID | Story / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| US-016 | As a passenger, I want to initiate SSLCommerz payment so that I can complete the booking. `Confirmed capability` | P1 | FR-PAY-001, SSL-001, EI-001; FS-019 | Hand-off notice shows no assumed method; secrets remain server-side. | Q-017, Q-034; ADR-0009 | L | `INTEGRATION`, `FRONTEND` |
| US-017 | As a passenger, I want a safe outcome representation so that I know what to do next. `Candidate` | P2 | FR-PAY-002, SSL-002–SSL-005; FS-020 | Four candidate labels only; no effect asserted from browser state. | Q-027; US-016 | M | `FRONTEND` |
| US-018 | As the system, I want server-side verification so that a return value is not trusted. `Candidate` | P2 | SSL-006, DV-003, NFR-SEC-001; FS-021 | Verification performed server-side; no UI state accepted as authority. | Q-034 | L | `BACKEND` |
| US-019 | As the system, I want IPN callback handling so that gateway notifications are processed. `Candidate` | P2 | SSL-007, SSL-006; FS-022 | Callback handling follows accepted architecture; no invented signature rule. | Q-034; US-018 | L | `BACKEND` |
| US-020 | As an integrator, I want transaction tracking so that payment attempts are traceable. `Candidate` | P2 | SSL-008; FS-023 | Transaction record exists; no retention period assumed (Q-038). | Q-034, Q-020 | M | `BACKEND` |
| US-021 | As the system, I want duplicate payment prevention so that retries do not double-charge. `Candidate` | P2 | SSL-009, EI-001; FS-024 | Idempotency key behaviour matches approved rule; no rule invented. | Q-034; US-018 | L | `BACKEND` |
| US-022 | As a passenger, I want booking and payment states synchronised so that the displayed state is consistent. `Candidate` | P2 | SSL-010, NFR-REL-001, NFR-DI-001; FS-025 | UI reads verified state; browser outcome never overrides it. | Q-027, Q-034; US-014 | L | `BACKEND`, `FRONTEND` |

### EP-07 — Booking management

| ID | Story / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| US-023 | As a registered passenger, I want to view my booking so that I can manage it. `Confirmed capability` | P1 | FR-PAX-002, BR-001; FS-012 | Ownership gate enforced server-side; denied/not-found states opaque. | Q-021, Q-030 | M | `FRONTEND`, `BACKEND` |
| US-024 | As a guest passenger, I want to retrieve my booking so that guest booking is usable. `Confirmed capability` | P1 | FR-AUTH-001, FR-PAX-002; FS-001, FS-012 | Retrieval mechanism matches answered Q-030; no enumeration aid. | Q-030 | M | `FRONTEND`, `BACKEND` |
| US-025 | As a passenger, I want to cancel my booking so that I can end it. `Confirmed capability` | P1 | FR-PAX-003, FR-BOK-003, BR-003; FS-013 | Confirmation dialog shown; effects, fee and refund not asserted before Q-026. | Q-026; US-023 | M | `FRONTEND`, `BACKEND` |

### EP-08 — Quality, accessibility and release readiness

| ID | Story / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| US-026 | As a passenger, I want consistent loading, empty and error states so that I understand what happened. | P1 | NFR-USE-001, NFR-DI-001; [ST-01–ST-15](../design/wireframe-requirements.md#7-state-catalogue) | All states in the catalogue are represented; no invented values; correlation reference where required. | EP-03–EP-07 | M | `FRONTEND` |
| US-027 | As a passenger using a keyboard, I want all tasks operable and visible so that I am not excluded. | P1 | NFR-ACC-001; Q-007 | Keyboard access, visible focus, non-colour state and reduced motion verified; no conformance level claimed. | Q-007; Q-040 | M | `QA`, `FRONTEND` |
| US-028 | As the project owner, I want traceability evidence so that release criteria can be assessed. | P0 | RC-01–RC-10; Q-008 | Story→requirement→use case→criterion links resolve; blocked criteria are not counted as passed. | M-00; EP-01–EP-07 | M | `DOC`, `QA` |

### EP-09 — Operator workspace (`Candidate`)

| ID | Story / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| US-029 | As an Operator, I want a separate sign-in so that staff access is distinct. `Candidate` | P3 | FR-OPR-001, NFR-SEC-001; FS-026 | Separate entry; no passenger session reuse; no duty granted. | Q-016, Q-021; ADR-0007 | S | `FRONTEND` |
| US-030 | As an Operator, I want a scoped dashboard so that I see only approved modules. `Candidate` | P3 | FR-OPR-002; FS-026 | No module shown before approval; scope dimensions pending Q-036. | Q-016, Q-036 | M | `FRONTEND` |
| US-031 | As an Operator, I want operational data maintenance so that data is kept current. `Candidate` | P3 | FR-OPR-003, FR-TRN-001, FR-TRN-002; FS-027 | Placeholder only; no train, station, route or schedule invented. | Q-013, Q-014 | L | `FRONTEND`, `BACKEND` |
| US-032 | As an Operator, I want to manage scoped bookings so that I can support them. `Candidate` | P3 | FR-OPR-004, FR-BOK-004; FS-028 | Scope-filtered server result; unscoped list not offered. | Q-016, Q-028 | L | `FRONTEND`, `BACKEND` |
| US-033 | As an Operator, I want monitoring so that I can see current state. `Candidate` | P3 | FR-OPR-005; FS-029 | No metric value, target or source invented. | Q-020 | M | `FRONTEND`, `BACKEND` |

### EP-10 — Admin workspace (`Candidate`)

| ID | Story / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| US-034 | As an Admin, I want a separate sign-in so that governance access is distinct. `Candidate` | P3 | FR-ADM-001, NFR-SEC-001; FS-030 | Separate entry; no passenger session reuse. | Q-016, Q-021 | S | `FRONTEND` |
| US-035 | As an Admin, I want a governance dashboard so that I can reach approved modules. `Candidate` | P3 | FR-ADM-002; FS-030 | Governance-only landing; not a universal data view. | Q-016, Q-021 | M | `FRONTEND` |
| US-036 | As an Admin, I want account, role and configuration management so that access is governed. `Candidate` | P3 | FR-ADM-003–FR-ADM-005, AC-002; FS-031 | No final permission model implied; fields not invented. | Q-021, Q-029 | L | `FRONTEND`, `BACKEND` |
| US-037 | As an Admin, I want oversight and monitoring so that I can see payment and booking health. `Candidate` | P3 | FR-ADM-006, FR-BOK-005; FS-032 | No baseline, target or data source invented (Q-020). | Q-020 | M | `FRONTEND`, `BACKEND` |
| US-038 | As an Admin, I want reporting and KPI views so that progress is visible. `Candidate` | P3 | FR-RPT-001, FR-RPT-002, SC-005; FS-033 | Definitions only; no numeric target asserted; APR-003 preserved. | Q-020 | M | `FRONTEND` |

## 4. Story traceability

| Story | Feature | Use case | Screen | Milestone |
| ----- | ------- | -------- | ------ | --------- |
| US-001–US-003 | Enables all | — | SCR-017–SCR-019 | M-01 |
| US-004–US-007 | FS-001–FS-003 | UC-P-01–UC-P-04 | SCR-012–SCR-014 | M-01–M-03 |
| US-008–US-010 | FS-006, FS-007 | UC-P-04, UC-P-05 | SCR-001, SCR-002 | M-02 |
| US-011–US-012 | FS-008, FS-009 | UC-P-06, UC-P-07 | SCR-003 | M-02 |
| US-013–US-015 | FS-010, FS-011 | UC-P-08, UC-P-09 | SCR-004, SCR-005, SCR-008 | M-03 |
| US-016–US-022 | FS-019–FS-025 | UC-P-10–UC-P-12, UC-S-01–UC-S-04 | SCR-006, SCR-007 | M-04 |
| US-023–US-025 | FS-012, FS-013 | UC-P-13, UC-P-14 | SCR-009–SCR-011 | M-05 |
| US-026–US-028 | Enables RC-01–RC-10 | Draft criteria | All screens | M-00–M-05 |
| US-029–US-033 | FS-026–FS-029 | UC-O-01–UC-O-11 | SCR-020–SCR-024 | M-06 |
| US-034–US-038 | FS-030–FS-033 | UC-A-01–UC-A-10 | SCR-025–SCR-028 | M-06 |

The canonical upstream matrix is
[use-case traceability](../use-cases/use-case-traceability.md). This table does not
replace it and does not approve a story.

## 5. Approval request

Approval of D-069 as analysis would not approve a story, capability, permission or
slice. See [SR-005](../stages/05-delivery-plan/SR-005.md#9-approval-request).
