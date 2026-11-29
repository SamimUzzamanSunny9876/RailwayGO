# Software Requirements Specification (SRS)

Status: **Draft** (D-032, Stage 1 — Discovery & Requirements). Not an approved
requirements baseline. No requirement below authorizes implementation.
Canonical index: [docs/README.md](../README.md)
Companion document: [Requirements traceability](requirements-traceability.md)
Last reviewed: 2026-11-29

## Evidence scope

This SRS uses only approved documents and explicit owner answers. It does not add
business rules, features, permissions, data sources or technical designs that the
owner has not supplied.

**Approved / confirmed inputs used**

| Source | What it authorizes here |
| ------ | ----------------------- |
| [`AGENTS.md`](../../AGENTS.md) (D-000, APR-002) | Owner specifications, ten engineering rules, approval gates |
| [Product vision](../product/product-vision.md) (D-022, APR-004) | Product direction only; not a requirement baseline |
| [Product goals](../product/product-goals.md) (D-023, APR-004) | Objectives O-01–O-04, goals BG-01–BG-02, KPI **definitions** only |
| [Passenger workflows](../workflows/passenger-workflows.md) (D-027, APR-005) | Candidate workflow reference; confirmed passenger scope tagged |
| [Operator workflows](../workflows/operator-workflows.md) (D-028, APR-005) | Candidate workflow reference only; no confirmed Operator duty |
| [Admin workflows](../workflows/admin-workflows.md) (D-029, APR-005) | Candidate workflow reference only; no confirmed Admin duty |
| [Workflow diagrams](../workflows/workflow-diagrams.md) (D-030, APR-005) | Candidate diagram reference only |
| [Role-permission matrix](../workflows/role-permission-matrix.md) (D-031, APR-005) | Candidate permissions only; grants no access right |
| [Open questions](../foundation/open-questions.md) Q-003, Q-015, Q-024 | Confirmed scope: search, book, view, cancel, seat selection, SSLCommerz payment; transparency = seat availability and selection status; guest + registered account models |
| [Assumptions register](../foundation/assumptions.md) A-012, A-025, A-029–A-042 | Verified constraints and explicit non-claims |

**Explicitly not used as a source of requirements:** the unapproved Draft role
documents D-025/D-026 as decision authority; any candidate workflow as an approved
feature; any numeric KPI target; any railway operational, policy or inventory claim;
any SSLCommerz internal behaviour; any unconfirmed quality standard.

## Status legend

| Status | Meaning |
| ------ | ------- |
| **Confirmed scope** | Owner-supplied and within the confirmed first-release scope. Still requires Stage 1 baseline approval. |
| `Candidate` | Proposed for investigation. Not approved; must not be implemented. |
| `Deferred` | Outside confirmed first-release scope. Recorded for visibility only. |
| `Unresolved` | Rule not supplied. Represented as a question, not a requirement. |

## Priority legend (proposed, not approved)

| Priority | Meaning |
| -------- | ------- |
| P1 | Directly supports the confirmed outcome and core passenger scope (O-01–O-03). |
| P2 | Supporting; needs clarification before it can be accepted. |
| P3 | Candidate or deferred; no first-release commitment. |
| TBD | Cannot be prioritized until the linked question is answered. |

Every requirement has an ID, description, proposed priority, category and source or
related workflow. Acceptance criteria are given where the rule exists; otherwise the
blocking question is named.

---

## 1. Functional requirements

### 1.1 Authentication and account management

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| FR-AUTH-001 | The system shall allow a passenger to enter the booking flow without creating an account (guest booking). | P1 | **Confirmed scope** | Authentication and account management | Q-024 owner answer; A-042; PW-08 | Guest can start search and booking without registration. Required guest details and retrieval method blocked by Q-030. |
| FR-AUTH-002 | The system shall support registered passenger accounts. | P1 | **Confirmed scope (model only)** | Authentication and account management | Q-024 owner answer; A-042; PW-01–PW-03 | Registration and authentication exist. Fields and credential policy blocked by Q-031. |
| FR-AUTH-003 | Authentication shall use the Better Auth library (`better-auth`). | P2 | `Candidate` — owner stack component | Authentication and account management | A-041; Q-005; ADR-0007 (Proposed) | Not testable as a requirement until a Stage 2 ADR is accepted; no implementation authorized. |
| FR-AUTH-004 | A guest booking may be associated with a registered account if the passenger registers later. | P2 | `Candidate` / `Unresolved` | Authentication and account management | Q-024, Q-032; PW-01, PW-08 | Blocked by Q-032. No linking rule assumed. |
| FR-AUTH-005 | Registered passengers may manage their own profile data. | P3 | `Deferred` | Authentication and account management | Q-024; PW-03 | Candidate only under Q-024; no profile fields confirmed. |

### 1.2 Passenger functionality

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| FR-PAX-001 | A passenger shall be able to search for a bookable journey. | P1 | **Confirmed scope** | Passenger functionality | Q-003; O-01; PW-04; WF-D-01 | Search capability is available. Criteria blocked by Q-013 and Q-033. |
| FR-PAX-002 | A passenger shall be able to view booking information associated with them. | P1 | **Confirmed scope (capability)** | Passenger functionality | Q-003; PW-12–PW-13 | Booking can be viewed. Guest retrieval and ownership boundary blocked by Q-030 and Q-021. |
| FR-PAX-003 | A passenger shall be able to cancel a booking. | P1 | **Confirmed scope (capability)** | Passenger functionality | Q-003; Q-026; PW-14; WF-D-02 | Cancellation request can be submitted. Effects blocked by Q-026. |
| FR-PAX-004 | The system shall show seat availability and the passenger's selected-seat state during booking. | P1 | **Confirmed scope** | Passenger functionality | Q-015; A-025; O-02; PW-06–PW-07; WF-D-01 | Availability and selected-seat state are visible before confirmation. Semantics blocked by Q-014/Q-025. |
| FR-PAX-005 | A passenger shall complete payment through SSLCommerz within the booking flow. | P1 | **Confirmed scope** | Passenger functionality | Owner specification; Q-003; O-03; PW-10; WF-D-01 | Gateway hand-off occurs inside the booking flow. Methods and outcome rules blocked by Q-017/Q-027. |

### 1.3 Operator functionality

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| FR-OPR-001 | An Operator may authenticate to an operator-scoped area. | P3 | `Candidate` | Operator functionality | OW-01; Q-005, Q-016 | Blocked by Q-016 and Q-021; no duty or permission confirmed. |
| FR-OPR-002 | An Operator may access an operator dashboard. | P3 | `Candidate` | Operator functionality | OW-02; Q-016 | Blocked by Q-016. |
| FR-OPR-003 | An Operator may maintain train, station, route, schedule, coach, seat and fare records. | P3 | `Candidate` / `Deferred` | Operator functionality | OW-03–OW-09; Q-013, Q-014 | Blocked by Q-013/Q-014; no operational data source confirmed. |
| FR-OPR-004 | An Operator may view or manage operational bookings. | P3 | `Candidate` | Operator functionality | OW-10; Q-016, Q-028 | Blocked by Q-016 and Q-028; no cross-role interaction confirmed. |
| FR-OPR-005 | An Operator may monitor operational state. | P3 | `Candidate` | Operator functionality | OW-11; Q-020 | Blocked by Q-020; no data source confirmed. |

No Operator responsibility is confirmed (A-028). These rows are placeholders derived
from the approved *candidate* workflow analysis, not approved duties.

### 1.4 Admin functionality

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| FR-ADM-001 | An Admin may authenticate to an admin-scoped area. | P3 | `Candidate` | Admin functionality | AW-01; Q-005, Q-016 | Blocked by Q-016 and Q-021. |
| FR-ADM-002 | An Admin may access an admin dashboard. | P3 | `Candidate` | Admin functionality | AW-02; Q-016 | Blocked by Q-016. |
| FR-ADM-003 | An Admin may view or maintain passenger and Operator accounts. | P3 | `Candidate` / `Deferred` | Admin functionality | AW-03–AW-05; Q-016, Q-021, Q-024 | Blocked by Q-016, Q-021 and Q-031. |
| FR-ADM-004 | An Admin may manage roles and permissions. | P3 | `Candidate` | Admin functionality | AW-06; Q-021, Q-029 | Blocked by Q-021/Q-029; no final permission model exists. |
| FR-ADM-005 | An Admin may configure platform settings. | P3 | `Candidate` | Admin functionality | AW-07; Q-016, Q-029 | Blocked by Q-016/Q-029; no configuration scope confirmed. |
| FR-ADM-006 | An Admin may oversee operational and payment state and view reports. | P3 | `Candidate` / `Deferred` | Admin functionality | AW-08–AW-10; Q-020 | Blocked by Q-020; no data source or baseline confirmed. |

No Admin responsibility is confirmed (A-028). The in-product Admin role has no
stage, slice or release approval authority; that authority belongs to the project
owner outside the product (Q-001).

### 1.5 Train and schedule management

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| FR-TRN-001 | The system may represent train, route, schedule, coach, seat and fare records. | P3 | `Candidate` / `Deferred` | Train and schedule management | OW-03–OW-09; Q-013, Q-014; A-018 | Blocked by Q-013/Q-014; no operator, route, zone, class or schedule scope confirmed. |
| FR-TRN-002 | The system may publish journey availability to passenger views. | P3 | `Candidate` / `Deferred` | Train and schedule management | Q-014; FR-SEA-002 | Blocked by Q-014; no inventory source confirmed. |

No official reservation or inventory integration is confirmed (Q-014, A-019).

### 1.6 Search and availability

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| FR-SEA-001 | The system shall return journey results matching passenger-supplied criteria. | P1 | **Confirmed scope (capability)** | Search and availability | Q-003; PW-04; WF-D-01 | Results are returned. Criteria blocked by Q-013/Q-033. |
| FR-SEA-002 | The system shall display seat availability state for a journey. | P1 | **Confirmed scope** | Search and availability | Q-015; A-025; PW-06; WF-D-01 | Availability state is displayed. Source blocked by Q-014. |
| FR-SEA-003 | Availability state meanings and source shall be defined. | TBD | `Unresolved` | Search and availability | Q-014, Q-025 | Blocked by Q-014 and Q-025. No state vocabulary assumed. |

### 1.7 Seat selection

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| FR-SEAT-001 | A passenger shall be able to select a seat. | P1 | **Confirmed scope** | Seat selection | Q-003; PW-07; WF-D-01 | A seat can be selected and recorded in the booking. |
| FR-SEAT-002 | The selected-seat state shall be visible before confirmation. | P1 | **Confirmed scope** | Seat selection | Q-015; A-025; PW-07 | Selected-seat state is shown before confirmation. |
| FR-SEAT-003 | Seat hold, expiry and confirmation rules shall be defined. | TBD | `Unresolved` | Seat selection | Q-025; A-035; PW-07 | Blocked by Q-025. Immediate-confirmation and temporary-hold alternatives are recorded, but neither is chosen. |

### 1.8 Booking management

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| FR-BOK-001 | The system shall create a booking from the selected journey, seat and passenger details. | P1 | **Confirmed scope (capability)** | Booking management | Q-003; PW-08–PW-09; WF-D-01 | Booking record is created. Required fields blocked by Q-030/Q-031/Q-033. |
| FR-BOK-002 | The system shall persist booking state through its lifecycle. | P1 | **Confirmed scope (capability)** | Booking management | Q-003; Q-027; PW-09, PW-11 | State is persisted. Transition rules blocked by Q-027. |
| FR-BOK-003 | Cancellation effects shall be applied to a booking. | TBD | `Unresolved` | Booking management | Q-026; A-036; PW-14; WF-D-02 | Blocked by Q-026. No fee, window or state-change rule assumed. |
| FR-BOK-004 | An Operator may manage operational bookings. | P3 | `Candidate` | Booking management | OW-10; Q-016, Q-028 | Blocked by Q-016/Q-028. |
| FR-BOK-005 | An Admin may oversee bookings. | P3 | `Candidate` | Booking management | AW-09; Q-020, Q-021 | Blocked by Q-020/Q-021. |

### 1.9 Payment processing

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| FR-PAY-001 | The system shall initiate payment through SSLCommerz. | P1 | **Confirmed scope** | Payment processing | Owner specification; Q-003; O-03; PW-10; WF-D-01 | Gateway hand-off is initiated from the booking flow. |
| FR-PAY-002 | The system may represent the candidate outcomes success, failed, cancelled and pending. | P2 | `Candidate` | Payment processing | Q-027; A-037; PW-10; WF-D-01 | Four candidate states are represented. No behaviour is asserted. |
| FR-PAY-003 | Booking state transitions for each payment outcome shall be defined. | TBD | `Unresolved` | Payment processing | Q-027 | Blocked by Q-027. |
| FR-PAY-004 | Accepted payment methods shall be confirmed. | TBD | `Unresolved` | Payment processing | Q-017 | Blocked by Q-017; no method assumed. |

### 1.10 Ticket management

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| FR-TKT-001 | The system may generate a digital ticket confirmation. | P3 | `Deferred` | Ticket management | Q-018; PW-11 | Not confirmed and not forbidden (Q-018). Blocked by Q-018. |
| FR-TKT-002 | The system may provide booking-status visibility on a ticket. | P3 | `Deferred` | Ticket management | Q-015, Q-018 | Status visibility was not selected under Q-015; blocked by Q-018. |

### 1.11 Notifications

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| FR-NOT-001 | The system may send booking or payment status notifications. | P3 | `Deferred` | Notifications | Q-018; A-030 | No notification integration is confirmed. Blocked by Q-018. |

### 1.12 Reporting and analytics

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| FR-RPT-001 | The system may expose the approved KPI definitions KPI-01–KPI-05. | P3 | `Candidate` | Reporting and analytics | Product goals; Q-020 | Definitions available. No measurement tooling approved. |
| FR-RPT-002 | The system may produce measurable KPI reports. | TBD | `Unresolved` | Reporting and analytics | Q-020, Q-012, Q-014; A-022 | Blocked by Q-020/Q-012/Q-014; no baseline, target or data source. |

---

## 2. Non-functional requirements

All targets are `TBD` because no quality standard has been confirmed (Q-007). These
rows record required quality areas; they are not approved numerical commitments.

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| NFR-SEC-001 | Protect passenger credentials and booking data. | P2 | `Candidate` | Security | Q-007; A-041 | Standard and controls TBD (Q-007). |
| NFR-SEC-002 | Enforce applicable role-specific access rules. | P2 | `Unresolved` | Security | Q-021, Q-029, A-040 | No final permission model exists. |
| NFR-PERF-001 | Respond to passenger interactions within an agreed time. | TBD | `Unresolved` | Performance | Q-007 | No target confirmed. |
| NFR-SCAL-001 | Accommodate growth in passengers, bookings and transactions. | TBD | `Unresolved` | Scalability | Q-007, Q-020 | No capacity or growth target confirmed. |
| NFR-REL-001 | Keep booking and payment state consistent after a gateway response. | P2 | `Unresolved` | Reliability | Q-027, Q-034 | Blocked by Q-027/Q-034. |
| NFR-AVA-001 | Keep the booking service available to the confirmed segment. | TBD | `Unresolved` | Availability | Q-007 | No availability target confirmed. |
| NFR-MAINT-001 | Keep the codebase maintainable under the approved TypeScript monorepo constraints. | P2 | `Candidate` | Maintainability | AGENTS.md §4–§6; Q-002, Q-011 | Placement and framework decisions remain Stage 2 work. |
| NFR-ACC-001 | Make passenger flows accessible to the confirmed segment. | TBD | `Unresolved` | Accessibility | Q-007; A-017 | No accessibility standard confirmed. |
| NFR-USE-001 | Make core booking usable by smartphone-confident urban passengers. | P2 | `Candidate` | Usability | A-017; Q-003; O-01 | Segment confirmed; usability criteria TBD. |
| NFR-DI-001 | Preserve integrity of booking, seat and payment records. | P2 | `Unresolved` | Data integrity | Q-025, Q-027, Q-034 | Rules for seat state, payment outcome and sync are unresolved. |

---

## 3. Business requirements

No railway booking rule, seat availability rule, cancellation policy or payment rule
has been supplied by the owner. This section records the gaps; it does **not** assert
any policy, fee, window, eligibility or hold rule (Rules 5 and 6).

| ID | Rule area | What is confirmed | What must be decided | Priority | Status | Source |
| -- | --------- | ----------------- | -------------------- | -------- | ------ | ------ |
| BR-001 | Railway booking rules | Core lifecycle capability only | Eligibility, booking fields, journey scope | TBD | `Unresolved` | Q-003, Q-013, Q-033; A-018 |
| BR-002 | Seat availability rules | Availability and selection status must be visible | Meaning of availability, state source, hold rule | TBD | `Unresolved` | Q-014, Q-025; A-034, A-035 |
| BR-003 | Cancellation policies | Cancellation capability is in scope | Eligibility, window, fee, resulting states, refund link | TBD | `Unresolved` | Q-026; A-036 |
| BR-004 | Payment rules | SSLCommerz is the gateway | Methods, outcome handling, settlement, refund rule | TBD | `Unresolved` | Q-017, Q-027; A-037 |

---

## 4. SSLCommerz requirements

Only the gateway itself is confirmed. All internal behaviours below are candidate
requirements recorded for clarification; none is an approved payment rule.

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| SSL-001 | Initiate a payment session with SSLCommerz from a booking. | P1 | `Candidate` — capability confirmed, mechanics not | SSLCommerz | Q-003; O-03; PW-10; WF-D-01 | Initiation rule TBD (Q-034). |
| SSL-002 | Represent a successful payment outcome. | P2 | `Candidate` | SSLCommerz | Q-027; A-037 | Outcome state only; effect on booking blocked by Q-027. |
| SSL-003 | Represent a failed payment outcome. | P2 | `Candidate` | SSLCommerz | Q-027; A-037 | Outcome state only; retry rule blocked by Q-027. |
| SSL-004 | Represent a cancelled payment outcome. | P2 | `Candidate` | SSLCommerz | Q-027; A-037 | Outcome state only; effect on booking blocked by Q-027. |
| SSL-005 | Represent a pending payment outcome. | P2 | `Candidate` | SSLCommerz | Q-027; A-037 | Outcome state only; resolution rule blocked by Q-027. |
| SSL-006 | Verify payment outcome server-side. | P2 | `Candidate` | SSLCommerz | Q-034 | No verification rule supplied. |
| SSL-007 | Handle SSLCommerz IPN callbacks. | P2 | `Candidate` | SSLCommerz | Q-034 | No IPN rule supplied. |
| SSL-008 | Track payment transactions. | P2 | `Candidate` | SSLCommerz | Q-034; Q-020 | No tracking fields or rule supplied. |
| SSL-009 | Prevent duplicate payments. | P2 | `Candidate` | SSLCommerz | Q-034 | No duplicate-detection rule supplied. |
| SSL-010 | Synchronize booking and payment status. | P2 | `Candidate` | SSLCommerz | Q-027, Q-034 | No synchronization rule supplied. |
| SSL-011 | Track refund state where refund support is confirmed. | TBD | `Unresolved` | SSLCommerz | Q-026; PW-15; WF-D-02 | Refund support is not confirmed; no rule supplied. |

---

## 5. Authentication, authorization and access control

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| AC-001 | Authenticate registered passengers and identify guest sessions. | P1 | **Confirmed scope (models)** | Authorization | Q-024; A-042; A-041 | Models confirmed; mechanism blocked by Q-031 and Stage 2 ADR. |
| AC-002 | Enforce role-specific access for Admin, Operator and Passenger. | P2 | `Unresolved` | Authorization | Q-021, Q-029, A-040 | No boundaries confirmed; matrix is candidate only. |
| AC-003 | No cross-role delegation, substitution or assisted booking is assumed. | P3 | `Candidate` — non-claim | Authorization | Q-022, Q-028, A-039 | No interaction confirmed; hand-offs are hypotheses only. |
| AC-004 | The in-product Admin role has no stage, slice or release approval authority. | P1 | **Confirmed constraint** | Authorization | Q-001 | Approval remains with the project owner outside the product. |
| AC-005 | Guest access is limited to the confirmed passenger capability scope. | P2 | `Candidate` | Authorization | Q-024, Q-030, A-029 | Boundary blocked by Q-030/Q-021. |

---

## 6. Data validation

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| DV-001 | Validate passenger-supplied data before booking creation. | P2 | `Candidate` | Data validation | Q-030, Q-031, Q-033 | Field rules blocked by Q-030–Q-033. |
| DV-002 | Validate seat selection against the displayed availability state. | P2 | `Candidate` | Data validation | Q-025; FR-SEAT-001 | Validation rule blocked by Q-025. |
| DV-003 | Validate gateway outcome data before changing booking state. | P2 | `Candidate` | Data validation | Q-027, Q-034 | Validation rule blocked by Q-027/Q-034. |

---

## 7. External integrations

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| EI-001 | Integrate with SSLCommerz as the payment gateway. | P1 | **Confirmed scope** | External integrations | Owner specification; A-030; Q-005 | Gateway is confirmed; internal behaviours remain candidate (SSL-001–SSL-011). |
| EI-002 | No official reservation or seat-inventory integration is assumed. | P1 | **Confirmed constraint** | External integrations | Q-014; A-019 | Non-claim; must not be implemented as if confirmed. |
| EI-003 | No notification provider integration is assumed. | P3 | **Confirmed constraint** | External integrations | Q-018; A-030 | Non-claim. |
| EI-004 | No analytics or KPI measurement data source is assumed. | P3 | **Confirmed constraint** | External integrations | Q-020; A-022 | Non-claim. |

---

## 8. System constraints

| ID | Description | Priority | Status | Category | Source / related workflow | Acceptance criterion or blocker |
| -- | ----------- | -------- | ------ | -------- | ------------------------- | ------------------------------- |
| SC-001 | No implementation may begin before Stage 5 approval and a Stage 6 slice approval. | P1 | **Confirmed rule** | System constraints | AGENTS.md rules 3, 9; Q-001 | Governance gate; not a testable product behaviour. |
| SC-002 | Owner-supplied stack: monorepo with npm workspaces, TypeScript, Next.js, shadcn/ui, Tailwind CSS, Node.js REST API, MongoDB, SSLCommerz and OpenCode. | P1 | **Confirmed owner specification** | System constraints | AGENTS.md §4; A-010, A-011 | Stage 2 must record concrete structure and framework choices in ADRs. |
| SC-003 | Better Auth (`better-auth`) is an owner-confirmed stack component; no accepted ADR or approved architecture baseline exists. | P2 | **Confirmed constraint** | System constraints | A-041; Q-005; ADR-0007 (Proposed) | Must not be treated as an approved integration or architecture baseline. |
| SC-004 | Exactly three primary roles exist: Admin, Operator, Passenger. | P1 | **Confirmed owner specification** | System constraints | A-012; Q-003 | No additional role is introduced. |
| SC-005 | KPI baselines and numeric targets are `TBD`; no commitment is implied. | P2 | **Confirmed constraint** | System constraints | A-021; Q-020; APR-003/ADR-0003 | Definitions only. |
| SC-006 | No railway operator, route, zone, class, schedule, fare or inventory claim is asserted. | P1 | **Confirmed constraint** | System constraints | A-018, A-019; Q-013, Q-014 | Non-claim; O-04 applies. |

---

## 9. Ambiguities and clarification requests

The following prevent this Draft from becoming an approved requirements baseline.

| ID | Ambiguity | Affected requirements | Action |
| -- | --------- | --------------------- | ------ |
| Q-030 | Guest booking detail fields and retrieval/cancellation mechanism | FR-AUTH-001, FR-PAX-002, FR-PAX-003, AC-005, DV-001 | Owner answer required |
| Q-031 | Registration data, credential policy and profile fields | FR-AUTH-002, FR-AUTH-005, FR-ADM-003, AC-001, DV-001 | Owner answer required |
| Q-032 | Guest-to-account linking rule | FR-AUTH-004 | Owner answer required |
| Q-033 | Search criteria and journey attributes | FR-PAX-001, FR-SEA-001, FR-BOK-001, DV-001 | Owner answer required |
| Q-034 | SSLCommerz verification, IPN, tracking, duplicate and sync behaviour | SSL-001, SSL-006–SSL-010, NFR-REL-001, NFR-DI-001, DV-003 | Owner answer required |
| Q-013, Q-014 | Operator, routes, schedules and inventory source | FR-OPR-003, FR-TRN-001–FR-TRN-002, BR-001, BR-002 | Owner answer required |
| Q-016, Q-021, Q-029 | Admin/Operator duties and final permissions | FR-OPR-*, FR-ADM-*, AC-002, AC-005 | Owner answer required |
| Q-017, Q-025, Q-026, Q-027 | Payment methods, seat rules, cancellation and outcome handling | FR-PAY-*, FR-SEAT-003, FR-BOK-003, BR-003, BR-004, SSL-002–SSL-005, SSL-011 | Owner answer required |
| Q-007, Q-020 | Quality standards and KPI data sources | All `NFR-*`, FR-RPT-* | Owner answer required |

## 10. Status and approval

Status: **Draft — not an approved requirements baseline**. Stage 1 exit remains on
hold. No requirement in this document is approved for implementation. Approval of a
requirements baseline requires explicit owner approval and resolution or explicit
deferral of the questions in section 9.

See [requirements traceability](requirements-traceability.md) and
[SR-002](../stages/01-requirements/SR-002.md).
