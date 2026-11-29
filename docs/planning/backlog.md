# Delivery Backlog

Status: **Draft** (D-070, Stage 5 — Delivery Planning). Proposed task and subtask
register only. No task is ready for implementation, approved or scheduled.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This backlog decomposes the [user stories](user-stories.md) into technical tasks
(`TSK-001`–`TSK-052`) and representative subtasks (`SUB-001`–`SUB-030`). It includes
frontend, backend, integration, quality and documentation work, organised around the
three roles and shared system modules.

Every row preserves the status of its source. A task whose requirement is
`Candidate`, `Deferred` or blocked is **not ready** and must not be pulled into a
slice. Priority (P0–P3) is a proposal; effort is a relative T-shirt size with no hours
or velocity implied. Implementation categories: `SHARED`, `BACKEND`, `FRONTEND`,
`INTEGRATION`, `QA`, `DOC`, `GATE`.

## 2. Readiness rule

A task is `Ready` only when all [DoR](definition-of-ready.md) items are satisfied,
including the approval of its source requirement, answered blocking questions and an
accepted ADR where architecture is involved. Current status for all rows is
`Blocked`, `Not ready` or `Candidate`; none is `Ready`.

## 3. Technical tasks

### EP-01 — Platform foundations

| ID | Title / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| TSK-001 | Define npm workspace manifests and base `tsconfig` after ADR acceptance. | P1 | SC-002; DEP-14 | Layout matches accepted ADR; apps→packages direction; no relative cross-workspace import. | APR for ADR-0004; Q-002 | M | `SHARED` |
| TSK-002 | Implement typed configuration and secret references. | P1 | NFR-SEC-002; SC-002 | No secret in client bundle; no value invented; config compiles. | TSK-001; Q-038 | M | `BACKEND` |
| TSK-003 | Create REST transport skeleton with approved framework. | P1 | SC-002; DEP-14 | Framework chosen by accepted ADR; no Express assumption; routes map to application services only. | TSK-001; Q-011 | L | `BACKEND` |
| TSK-004 | Implement validation and error mapping. | P1 | NFR-DI-001, NFR-REL-001; ADR-0011 | Provider-agnostic envelope; correlation reference; no internal detail leaked. | TSK-003 | M | `BACKEND` |
| TSK-005 | Add structured logging with correlation identifiers. | P1 | NFR-DI-001; Q-038 | No secrets or full passenger details logged; sink provider not assumed. | TSK-004 | M | `BACKEND` |
| TSK-006 | Add health and readiness endpoints. | P1 | NFR-AVA-001 | No business data in response; no numeric SLA asserted. | TSK-003 | S | `BACKEND` |

### EP-02 — Identity and access boundaries

| ID | Title / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| TSK-007 | Establish MongoDB repository base and collection boundaries. | P1 | SC-002; module design | No cross-module collection access; schema remains Stage 3 work. | TSK-001; Stage 3 baseline | L | `BACKEND` |
| TSK-008 | Implement Better Auth integration boundary. | P1/P2 | FR-AUTH-003, SC-003; DEP-14 | Integration follows accepted ADR-0007; no credential field invented. | ADR-0007 acceptance; Q-005, Q-031 | L | `BACKEND` |
| TSK-009 | Support guest principal without account. | P1 | FR-AUTH-001, AC-005; FS-001 | Guest path works without sign-in; fields pending Q-030. | TSK-003, TSK-007; Q-030 | M | `BACKEND` |
| TSK-010 | Support registered account model. | P1 | FR-AUTH-002, AC-001; FS-002 | Association possible; ownership rule pending Q-021. | TSK-008; Q-031 | L | `BACKEND` |
| TSK-011 | Implement deny-by-default authorization middleware. | P1 | NFR-SEC-001, SC-004; ADR-0008 | Client role claims ignored; unscoped staff requests denied. | TSK-008; Q-021, Q-029 | L | `BACKEND` |
| TSK-012 | Build sign-in and registration surfaces. | P2 `Candidate` | FR-AUTH-003; FS-003; SCR-012, SCR-013 | Generic failure message; no field list before Q-031. | TSK-008; ADR-0007 acceptance | M | `FRONTEND` |

### EP-03 — Passenger search and availability

| ID | Title / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| TSK-013 | Define search criteria DTO and contract shape. | P1 | FR-PAX-001, FR-SEA-001, BR-001 | Criteria fields only after Q-013/Q-033; no fare or schedule claim. | Stage 3 contracts; Q-013, Q-033 | M | `BACKEND`, `DOC` |
| TSK-014 | Implement search service and endpoint. | P1 | FR-SEA-001; FS-006 | Read model documented; no official inventory assertion (EI-002). | TSK-003, TSK-013; DEP-01 | L | `BACKEND` |
| TSK-015 | Implement availability read model. | P1 | FR-SEA-002, FR-SEA-003; FS-007 | Availability source documented; states pending Q-025. | TSK-014; DEP-02 | L | `BACKEND` |
| TSK-016 | Build search entry and results screens. | P1 | FS-006; SCR-001, SCR-002 | shadcn/ui-first; card stack on narrow view; no invented result values. | TSK-013, TSK-014; Q-040 | L | `FRONTEND` |
| TSK-017 | Implement search loading, empty and error states. | P1 | NFR-USE-001; ST-01, ST-03, ST-04 | Skeleton, empty guidance and retry present; no fabricated data. | TSK-016; Q-007 | S | `FRONTEND` |

### EP-04 — Seat selection

| ID | Title / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| TSK-018 | Implement seat availability endpoint. | P1 | FR-SEA-002, FR-PAX-004; FS-007 | No inventory source claimed; response shape from Stage 3. | TSK-015; Q-014 | M | `BACKEND` |
| TSK-019 | Build seat selector screen. | P1 | FR-SEAT-001; SCR-003 | One seat at a time on narrow view; keyboard reachable. | TSK-018; Q-025 | L | `FRONTEND` |
| TSK-020 | Show selected-seat state. | P1 | FR-SEAT-002; FS-009 | Text and icon, not colour alone; no confirmation promise. | TSK-019; Q-015 | S | `FRONTEND` |
| TSK-021 | Record seat-rule decision placeholder. | P1 `Blocked` | FR-SEAT-003; DEP-03 | Decision documented, not invented; blocks hold/confirm behaviour. | Q-025 | S | `DOC` |

### EP-05 — Booking lifecycle

| ID | Title / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| TSK-022 | Build passenger information form. | P1 | FR-BOK-001, DV-001; SCR-004 | Field list from answered Q-030/Q-031; validation summary. | TSK-009; Q-030, Q-031 | M | `FRONTEND` |
| TSK-023 | Implement booking creation service and persistence. | P1 | FR-BOK-001, FR-BOK-002; FS-011 | Approved fields only; state model from Stage 3. | TSK-007, TSK-019, TSK-022 | L | `BACKEND` |
| TSK-024 | Define booking state model. | P1 | FR-BOK-002, NFR-DI-001 | States documented; outcome effects not inferred. | Stage 3; Q-027 | M | `BACKEND`, `DOC` |
| TSK-025 | Build review summary and confirmation screens. | P1 | SCR-005, SCR-008; FS-011 | No ticket artefact, fee or settlement claim. | TSK-023; Q-018 | M | `FRONTEND` |
| TSK-026 | Implement booking field validation. | P1 | DV-001, BR-001 | Field-safe messages; correlation reference on failure. | TSK-022; TSK-004 | S | `FRONTEND`, `BACKEND` |

### EP-06 — Payment integration

| ID | Title / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| TSK-027 | Implement SSLCommerz adapter. | P1 | FR-PAY-001, EI-001, SSL-001 | Credentials server-side; no method assumed. | ADR-0009 acceptance; Q-017 | L | `INTEGRATION` |
| TSK-028 | Implement initiation endpoint and hand-off notice. | P1 | SSL-001; SCR-006; FS-019 | No gateway field invented; pending state shown. | TSK-023, TSK-027; Q-034 | M | `BACKEND`, `FRONTEND` |
| TSK-029 | Build four-outcome continuation screen. | P2 `Candidate` | SSL-002–SSL-005; SCR-007 | Four labels only; no effect asserted. | TSK-028; Q-027 | M | `FRONTEND` |
| TSK-030 | Implement server-side verification. | P2 `Candidate` | SSL-006; FS-021 | Browser value never authoritative. | TSK-027; Q-034 | L | `BACKEND` |
| TSK-031 | Implement IPN callback handler. | P2 `Candidate` | SSL-007; FS-022 | Behaviour follows accepted ADR; no invented signature rule. | TSK-030; Q-034 | L | `BACKEND` |
| TSK-032 | Implement transaction tracking. | P2 `Candidate` | SSL-008; FS-023 | Record exists; retention not assumed. | TSK-027; Q-038 | M | `BACKEND` |
| TSK-033 | Implement duplicate payment prevention. | P2 `Candidate` | SSL-009; FS-024 | Idempotency rule approved before behaviour. | TSK-030; Q-034 | L | `BACKEND` |
| TSK-034 | Implement booking/payment synchronisation. | P2 `Candidate` | SSL-010, NFR-REL-001; FS-025 | UI reads verified state only. | TSK-024, TSK-030; Q-027 | L | `BACKEND`, `FRONTEND` |

### EP-07 — Booking management

| ID | Title / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| TSK-035 | Implement booking lookup endpoint with ownership gate. | P1 | FR-PAX-002; FS-012 | Ownership server-side; opaque not-found. | TSK-011, TSK-023; Q-021, Q-030 | M | `BACKEND` |
| TSK-036 | Build guest booking lookup screen. | P1 | FR-AUTH-001; SCR-009 | Mechanism from answered Q-030; no enumeration aid. | TSK-035; Q-030 | M | `FRONTEND` |
| TSK-037 | Build booking detail screen. | P1 | FR-PAX-002; SCR-010 | No ticket artefact; denied state generic. | TSK-035; Q-021 | M | `FRONTEND` |
| TSK-038 | Implement cancellation service and endpoint. | P1 | FR-PAX-003, FR-BOK-003; FS-013 | Effects not asserted before Q-026. | TSK-023; Q-026 | M | `BACKEND` |
| TSK-039 | Build cancellation confirmation screen. | P1 | SCR-011; BR-003 | `AlertDialog` confirmation; effect text generic. | TSK-038; Q-026 | S | `FRONTEND` |

### EP-08 — Quality, accessibility and release readiness

| ID | Title / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| TSK-040 | Implement global loading/empty/error components. | P1 | ST-01–ST-15; NFR-USE-001 | State catalogue covered; token-driven, shadcn/ui-first. | TSK-004; Q-007 | M | `FRONTEND` |
| TSK-041 | Verify keyboard, focus and non-colour state behaviour. | P1 | NFR-ACC-001; Q-007 | No conformance claim; evidence recorded per screen. | TSK-040; Q-040 | M | `QA` |
| TSK-042 | Prepare test strategy and evidence pack. | P0/P1 | RC-03, RC-08; Q-007 | Only executable criteria counted; no numeric target invented. | M-00; criteria baseline | L | `QA`, `DOC` |
| TSK-043 | Maintain requirement→story→task→criterion traceability. | P0 | RC-05; [D-033](../requirements/requirements-traceability.md) | All links resolve; no blocked criterion marked passed. | M-00 | M | `DOC` |
| TSK-044 | Conduct release readiness review against RC-01–RC-10. | P1 | RC-01–RC-10 | Owner decision recorded; no deployment authorization implied. | TSK-042, TSK-043 | M | `DOC`, `QA` |

### EP-09 — Operator workspace (`Candidate`)

| ID | Title / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| TSK-045 | Build Operator sign-in and dashboard shell. | P3 `Candidate` | FR-OPR-001, FR-OPR-002; SCR-020, SCR-021 | Separate entry; no module shown without approval. | Q-016, Q-021 | M | `FRONTEND` |
| TSK-046 | Implement scoped Operator query service. | P3 `Candidate` | FR-OPR-004; ADR-0008 | Unscoped list never returned; scope predicate server-side. | TSK-011; Q-021, Q-028 | L | `BACKEND` |
| TSK-047 | Build operational data maintenance placeholder. | P3 `Candidate` | FR-OPR-003, FR-TRN-001; SCR-022 | Placeholder only; no railway data invented. | Q-013, Q-014 | L | `FRONTEND`, `BACKEND` |
| TSK-048 | Build scoped Operator booking list placeholder. | P3 `Candidate` | FR-BOK-004; SCR-023 | Uses TSK-046 result; no unscoped view. | TSK-046 | M | `FRONTEND` |

### EP-10 — Admin workspace (`Candidate`)

| ID | Title / description | Priority | Related requirements | Acceptance criteria (planned) | Dependencies | Effort | Category |
| -- | ------------------- | -------- | -------------------- | ---------------------------- | ------------ | ------ | -------- |
| TSK-049 | Build Admin sign-in and dashboard shell. | P3 `Candidate` | FR-ADM-001, FR-ADM-002; SCR-025, SCR-026 | Governance-only landing; not a universal data view. | Q-016, Q-021 | M | `FRONTEND` |
| TSK-050 | Build governance placeholder. | P3 `Candidate` | FR-ADM-003–FR-ADM-005; SCR-027 | No final permission model implied. | Q-021, Q-029 | L | `FRONTEND`, `BACKEND` |
| TSK-051 | Build oversight and monitoring placeholder. | P3 `Candidate` | FR-ADM-006, FR-BOK-005; SCR-028 | No baseline, target or data source invented. | Q-020 | M | `FRONTEND` |
| TSK-052 | Build reporting and KPI definition placeholder. | P3 `Candidate` | FR-RPT-001, FR-RPT-002, SC-005 | Definitions only; APR-003 preserved. | Q-020 | M | `FRONTEND` |

## 4. Subtasks

Representative first-level breakdown. A subtask inherits its parent's source status,
priority, requirements and category; it cannot be `Ready` before its parent.

| ID | Parent | Title | Effort | Definition |
| -- | ------ | ----- | ------ | ---------- |
| SUB-001 | TSK-001 | List approved workspace boundaries from ADR-0004. | XS | Written decision recorded; folder not created without approval. |
| SUB-002 | TSK-001 | Define base TypeScript compiler options. | S | Matches AGENTS.md conventions; no generated `dist/` edit. |
| SUB-003 | TSK-002 | Define config schema for gateway and database references. | S | No value supplied by agent; references only. |
| SUB-004 | TSK-002 | Verify no secret reaches the client bundle. | S | Check recorded as evidence. |
| SUB-005 | TSK-004 | Define error code taxonomy from Stage 3 catalogue. | S | Provider-agnostic; no invented code. |
| SUB-006 | TSK-004 | Map validation failures to field-safe messages. | S | Field association verified. |
| SUB-007 | TSK-005 | Add correlation identifier to request context. | S | Identifier format from accepted decision. |
| SUB-008 | TSK-008 | Map Better Auth principal to internal identity. | M | No client-supplied role accepted. |
| SUB-009 | TSK-009 | Define guest principal shape after Q-030. | S | Blocked until answer exists. |
| SUB-010 | TSK-011 | Implement permission decision function. | M | Deny-by-default verified. |
| SUB-011 | TSK-011 | Implement ownership predicate for bookings. | M | Cross-owner read denied. |
| SUB-012 | TSK-012 | Compose sign-in form from shadcn/ui primitives. | S | No custom control without rationale. |
| SUB-013 | TSK-013 | Document criteria fields after Q-013/Q-033. | S | Blocked until answers exist. |
| SUB-014 | TSK-014 | Implement search query service boundary. | M | No direct repository call from transport. |
| SUB-015 | TSK-015 | Define availability read model after Q-014. | M | Blocked until answer exists. |
| SUB-016 | TSK-016 | Compose results as wide table / narrow card stack. | M | Responsive annotation from D-064. |
| SUB-017 | TSK-017 | Add skeleton, empty and retry treatments. | S | Matches ST-01, ST-03, ST-04. |
| SUB-018 | TSK-018 | Expose seat availability response. | S | No inventory claim in response copy. |
| SUB-019 | TSK-019 | Compose seat selector from shadcn/ui primitives. | M | Keyboard order annotated. |
| SUB-020 | TSK-020 | Add text/icon selected-state indicator. | S | Non-colour state verified. |
| SUB-021 | TSK-022 | Define passenger field groups after Q-030/Q-031. | M | Blocked until answers exist. |
| SUB-022 | TSK-023 | Persist booking entity with approved fields. | M | Schema from Stage 3 baseline. |
| SUB-023 | TSK-024 | Document booking state transitions after Q-027. | S | Blocked until answer exists. |
| SUB-024 | TSK-025 | Compose booking summary and confirmation cards. | S | No ticket artefact. |
| SUB-025 | TSK-027 | Configure SSLCommerz adapter from typed config. | M | Secrets server-side only. |
| SUB-026 | TSK-028 | Implement initiation hand-off notice. | S | Pending state represented. |
| SUB-027 | TSK-029 | Represent four candidate outcome panels. | S | No effect asserted. |
| SUB-028 | TSK-030 | Verify gateway response server-side. | M | Browser value ignored. |
| SUB-029 | TSK-031 | Implement IPN callback after Q-034. | M | Blocked until answer exists. |
| SUB-030 | TSK-040 | Add shared alert, skeleton and badge patterns. | S | Token-driven and accessible. |

## 5. Ordering and critical path

Task order follows [milestones](milestones.md#3-dependency-and-critical-path-view):
TSK-001–TSK-006 → TSK-007–TSK-012 → TSK-013–TSK-021 → TSK-022–TSK-026 →
TSK-027–TSK-034 → TSK-035–TSK-044 → release gate. TSK-045–TSK-052 (EP-09/EP-10)
are `Candidate` and off the critical path. Task IDs express grouping, not an
execution sequence within an epic; dependency columns govern ordering.

## 6. Approval request

Approval of D-070 as analysis does not put a task in the backlog for execution, grant
a permission or authorize code. Every Stage 6 slice needs a separate approval record.
See [SR-005](../stages/05-delivery-plan/SR-005.md#9-approval-request).
