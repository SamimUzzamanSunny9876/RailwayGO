# Requirements Traceability

Status: **Draft** (D-033, Stage 1 — Discovery & Requirements). Companion to the
[SRS](srs.md). Not an approved requirements baseline.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Purpose

This document traces every requirement in the [SRS](srs.md) to an approved document,
an explicit owner answer or an approved candidate-workflow analysis. It also records
where traceability is incomplete and why. A requirement with no approved source is
labelled `Candidate`, `Deferred` or `Unresolved` and is not implementable.

Source abbreviations used below:

| Abbrev | Full source |
| ------ | ----------- |
| AGENTS | [`AGENTS.md`](../../AGENTS.md) (D-000, APR-002) |
| VISION | [Product vision](../product/product-vision.md) (D-022, APR-004) |
| GOALS | [Product goals](../product/product-goals.md) (D-023, APR-004) |
| PW / OW / AW | [Passenger](../workflows/passenger-workflows.md), [Operator](../workflows/operator-workflows.md), [Admin](../workflows/admin-workflows.md) workflows (D-027–D-029, APR-005 — candidate analysis only) |
| WF-D | [Workflow diagrams](../workflows/workflow-diagrams.md) (D-030, APR-005) |
| RPM | [Role-permission matrix](../workflows/role-permission-matrix.md) (D-031, APR-005) |
| Q-xxx | [Open questions](../foundation/open-questions.md), including the owner answers recorded there |
| A-xxx | [Assumptions register](../foundation/assumptions.md) |
| APR / ADR | [Approval protocol](../process/approval-protocol.md) and [decision log](../decisions/README.md) |

## 1. Requirement-to-source traceability

### Functional requirements

| ID | Category | Status | Source / owner answer | Related workflow | Linked question |
| -- | -------- | ------ | --------------------- | ---------------- | --------------- |
| FR-AUTH-001 | Auth & account | **Confirmed scope** | Q-024 answer; A-042 | PW-08 | Q-030 |
| FR-AUTH-002 | Auth & account | **Confirmed scope (model)** | Q-024 answer; A-042 | PW-01–PW-03 | Q-031 |
| FR-AUTH-003 | Auth & account | `Candidate` — owner stack component | A-041; Q-005; ADR-0007 (Proposed) | PW-02, OW-01, AW-01 | Q-005 |
| FR-AUTH-004 | Auth & account | `Candidate` / `Unresolved` | Q-024 answer | PW-01, PW-08 | Q-032 |
| FR-AUTH-005 | Auth & account | `Deferred` | Q-024 answer | PW-03 | Q-024, Q-031 |
| FR-PAX-001 | Passenger | **Confirmed scope** | Q-003; GOALS O-01 | PW-04 | Q-013, Q-033 |
| FR-PAX-002 | Passenger | **Confirmed scope (capability)** | Q-003 | PW-12–PW-13 | Q-021, Q-030 |
| FR-PAX-003 | Passenger | **Confirmed scope (capability)** | Q-003 | PW-14; WF-D-02 | Q-026 |
| FR-PAX-004 | Passenger | **Confirmed scope** | Q-015; A-025; GOALS O-02 | PW-06–PW-07; WF-D-01 | Q-014, Q-025 |
| FR-PAX-005 | Passenger | **Confirmed scope** | AGENTS §4; Q-003; GOALS O-03 | PW-10; WF-D-01 | Q-017, Q-027 |
| FR-OPR-001 | Operator | `Candidate` | OW-01; A-038 | OW-01 | Q-005, Q-016, Q-021 |
| FR-OPR-002 | Operator | `Candidate` | OW-02; A-038 | OW-02 | Q-016 |
| FR-OPR-003 | Operator | `Candidate` / `Deferred` | OW-03–OW-09; A-034 | OW-03–OW-09; WF-D-04 | Q-013, Q-014 |
| FR-OPR-004 | Operator | `Candidate` | OW-10; A-038 | OW-10; WF-D-03 | Q-016, Q-028 |
| FR-OPR-005 | Operator | `Candidate` | OW-11; A-038 | OW-11 | Q-020 |
| FR-ADM-001 | Admin | `Candidate` | AW-01; A-038 | AW-01 | Q-005, Q-016, Q-021 |
| FR-ADM-002 | Admin | `Candidate` | AW-02; A-038 | AW-02; WF-D-05 | Q-016 |
| FR-ADM-003 | Admin | `Candidate` / `Deferred` | AW-03–AW-05; A-038 | AW-03–AW-05 | Q-016, Q-021, Q-031 |
| FR-ADM-004 | Admin | `Candidate` | AW-06; RPM; A-040 | AW-06; WF-D-05 | Q-021, Q-029 |
| FR-ADM-005 | Admin | `Candidate` | AW-07; A-038 | AW-07; WF-D-05 | Q-016, Q-029 |
| FR-ADM-006 | Admin | `Candidate` / `Deferred` | AW-08–AW-10; GOALS KPI definitions | AW-08–AW-10; WF-D-06 | Q-020 |
| FR-TRN-001 | Train/schedule | `Candidate` / `Deferred` | OW-03–OW-09; A-018 | OW-03–OW-09; WF-D-04 | Q-013, Q-014 |
| FR-TRN-002 | Train/schedule | `Candidate` / `Deferred` | A-019 | WF-D-01 | Q-014 |
| FR-SEA-001 | Search/availability | **Confirmed scope (capability)** | Q-003 | PW-04; WF-D-01 | Q-013, Q-033 |
| FR-SEA-002 | Search/availability | **Confirmed scope** | Q-015; A-025 | PW-06; WF-D-01 | Q-014 |
| FR-SEA-003 | Search/availability | `Unresolved` | A-034, A-035 | PW-06–PW-07 | Q-014, Q-025 |
| FR-SEAT-001 | Seat selection | **Confirmed scope** | Q-003; AGENTS §4 | PW-07; WF-D-01 | — |
| FR-SEAT-002 | Seat selection | **Confirmed scope** | Q-015; A-025 | PW-07; WF-D-01 | — |
| FR-SEAT-003 | Seat selection | `Unresolved` | A-035 | PW-07; WF-D-01 | Q-025 |
| FR-BOK-001 | Booking management | **Confirmed scope (capability)** | Q-003 | PW-08–PW-09; WF-D-01 | Q-030, Q-031, Q-033 |
| FR-BOK-002 | Booking management | **Confirmed scope (capability)** | Q-003 | PW-09, PW-11; WF-D-01 | Q-027 |
| FR-BOK-003 | Booking management | `Unresolved` | A-036 | PW-14; WF-D-02 | Q-026 |
| FR-BOK-004 | Booking management | `Candidate` | OW-10; A-038 | OW-10; WF-D-03 | Q-016, Q-028 |
| FR-BOK-005 | Booking management | `Candidate` | AW-09; A-038 | AW-09; WF-D-06 | Q-020, Q-021 |
| FR-PAY-001 | Payment processing | **Confirmed scope** | AGENTS §4; Q-003; GOALS O-03 | PW-10; WF-D-01 | — |
| FR-PAY-002 | Payment processing | `Candidate` | A-037 | PW-10; WF-D-01 | Q-027 |
| FR-PAY-003 | Payment processing | `Unresolved` | A-037 | WF-D-01 | Q-027 |
| FR-PAY-004 | Payment processing | `Unresolved` | A-037 | PW-10 | Q-017 |
| FR-TKT-001 | Ticket management | `Deferred` | Q-018 | PW-11 | Q-018 |
| FR-TKT-002 | Ticket management | `Deferred` | Q-015, Q-018 | PW-11–PW-12 | Q-018 |
| FR-NOT-001 | Notifications | `Deferred` | Q-018; A-030 | PW-11 | Q-018 |
| FR-RPT-001 | Reporting | `Candidate` | GOALS KPI definitions; A-021 | AW-10; WF-D-06 | Q-020 |
| FR-RPT-002 | Reporting | `Unresolved` | GOALS KPI definitions; A-022 | AW-10; WF-D-06 | Q-012, Q-014, Q-020 |

### Non-functional requirements

| ID | Category | Status | Source / owner answer | Related workflow | Linked question |
| -- | -------- | ------ | --------------------- | ---------------- | --------------- |
| NFR-SEC-001 | Security | `Candidate` | A-030; A-041 | PW-02, OW-01, AW-01 | Q-007 |
| NFR-SEC-002 | Security | `Unresolved` | RPM; A-040 | All role workflows | Q-021, Q-029 |
| NFR-PERF-001 | Performance | `Unresolved` | GOALS KPI definitions (no target) | PW-04–PW-11 | Q-007 |
| NFR-SCAL-001 | Scalability | `Unresolved` | GOALS KPI definitions (no target) | All role workflows | Q-007, Q-020 |
| NFR-REL-001 | Reliability | `Unresolved` | A-037 | WF-D-01 | Q-027, Q-034 |
| NFR-AVA-001 | Availability | `Unresolved` | GOALS O-01 (access outcome) | All role workflows | Q-007 |
| NFR-MAINT-001 | Maintainability | `Candidate` | AGENTS §4–§6; A-010 | — | Q-002, Q-011 |
| NFR-ACC-001 | Accessibility | `Unresolved` | A-017 | All passenger workflows | Q-007 |
| NFR-USE-001 | Usability | `Candidate` | A-017; GOALS O-01 | PW-04–PW-11 | Q-003 |
| NFR-DI-001 | Data integrity | `Unresolved` | A-035, A-037 | WF-D-01, WF-D-02 | Q-025, Q-027, Q-034 |

### Business, SSLCommerz and cross-cutting requirements

| ID | Category | Status | Source / owner answer | Related workflow | Linked question |
| -- | -------- | ------ | --------------------- | ---------------- | --------------- |
| BR-001 | Business rules | `Unresolved` | Q-003; A-018 | PW-04, PW-09 | Q-003, Q-013, Q-033 |
| BR-002 | Business rules | `Unresolved` | Q-015; A-034, A-035 | PW-06–PW-07 | Q-014, Q-025 |
| BR-003 | Business rules | `Unresolved` | A-036 | PW-14; WF-D-02 | Q-026 |
| BR-004 | Business rules | `Unresolved` | A-037 | PW-10; WF-D-01 | Q-017, Q-027 |
| SSL-001 | SSLCommerz | `Candidate` | AGENTS §4; Q-003; GOALS O-03 | PW-10; WF-D-01 | Q-034 |
| SSL-002 | SSLCommerz | `Candidate` | A-037 | PW-10; WF-D-01 | Q-027 |
| SSL-003 | SSLCommerz | `Candidate` | A-037 | PW-10; WF-D-01 | Q-027 |
| SSL-004 | SSLCommerz | `Candidate` | A-037 | PW-10; WF-D-01 | Q-027 |
| SSL-005 | SSLCommerz | `Candidate` | A-037 | WF-D-01 | Q-027 |
| SSL-006 | SSLCommerz | `Candidate` | Q-034 (raised in SRS drafting) | WF-D-01 | Q-034 |
| SSL-007 | SSLCommerz | `Candidate` | Q-034 | WF-D-01 | Q-034 |
| SSL-008 | SSLCommerz | `Candidate` | Q-034; Q-020 | WF-D-01 | Q-034 |
| SSL-009 | SSLCommerz | `Candidate` | Q-034 | WF-D-01 | Q-034 |
| SSL-010 | SSLCommerz | `Candidate` | Q-027, Q-034 | WF-D-01 | Q-027, Q-034 |
| SSL-011 | SSLCommerz | `Unresolved` | A-036 | PW-15; WF-D-02 | Q-026 |
| AC-001 | Authorization | **Confirmed scope (models)** | Q-024; A-042; A-041 | PW-01–PW-02 | Q-031 |
| AC-002 | Authorization | `Unresolved` | RPM; A-040 | All role workflows | Q-021, Q-029 |
| AC-003 | Authorization | `Candidate` — non-claim | A-039 | WF-D-07 | Q-022, Q-028 |
| AC-004 | Authorization | **Confirmed constraint** | Q-001 | AW-01–AW-10 | Q-001 |
| AC-005 | Authorization | `Candidate` | A-029; Q-024 | PW-04–PW-14 | Q-021, Q-030 |
| DV-001 | Data validation | `Candidate` | Q-030, Q-031, Q-033 | PW-08 | Q-030–Q-033 |
| DV-002 | Data validation | `Candidate` | A-035 | PW-07 | Q-025 |
| DV-003 | Data validation | `Candidate` | A-037 | WF-D-01 | Q-027, Q-034 |
| EI-001 | External integrations | **Confirmed scope** | AGENTS §4; A-030 | PW-10 | Q-005 |
| EI-002 | External integrations | **Confirmed constraint** | A-019 | — | Q-014 |
| EI-003 | External integrations | **Confirmed constraint** | A-030 | — | Q-018 |
| EI-004 | External integrations | **Confirmed constraint** | A-022 | — | Q-020 |
| SC-001 | System constraints | **Confirmed rule** | AGENTS rules 3, 9; Q-001 | — | Q-001 |
| SC-002 | System constraints | **Confirmed owner specification** | AGENTS §4; A-010, A-011 | — | Q-002, Q-011 |
| SC-003 | System constraints | **Confirmed constraint** | A-041 | PW-02, OW-01, AW-01 | Q-005 |
| SC-004 | System constraints | **Confirmed owner specification** | A-012; Q-003 | All role workflows | Q-003 |
| SC-005 | System constraints | **Confirmed constraint** | A-021; APR-003 / ADR-0003 | AW-10 | Q-020 |
| SC-006 | System constraints | **Confirmed constraint** | A-018, A-019; GOALS O-04 | OW-03–OW-09 | Q-013, Q-014 |

## 2. Approved source → requirements coverage

| Approved source | Requirements derived | Coverage note |
| --------------- | -------------------- | ------------- |
| AGENTS §4 owner specifications | FR-PAX-005, FR-PAY-001, EI-001, SC-002, SC-004 | Technology constraints are recorded as constraints, not features. |
| Q-003 confirmed passenger scope | FR-PAX-001–FR-PAX-005, FR-SEA-001, FR-BOK-001–FR-BOK-002, BR-001 | Capabilities only; details remain open. |
| Q-015 transparency answer | FR-PAX-004, FR-SEA-002, FR-SEAT-002, BR-002, FR-TKT-002 | Seat availability and selection status only. |
| Q-024 owner answer (guest + registered) | FR-AUTH-001, FR-AUTH-002, AC-001, FR-AUTH-004, FR-AUTH-005 | Models confirmed; fields and policy open. |
| GOALS O-01–O-04, BG-01–BG-02 | FR-PAX-001, FR-PAX-004, FR-PAX-005, NFR-USE-001, NFR-AVA-001, SC-006 | Direction, not a requirements baseline. |
| KPI definitions KPI-01–KPI-05 | FR-RPT-001, FR-RPT-002, NFR-PERF-001, NFR-SCAL-001, SC-005 | Definitions only; targets `TBD`. |
| D-027 Passenger workflows (candidate analysis) | FR-PAX-*, FR-SEA-*, FR-SEAT-*, FR-BOK-*, FR-PAY-*, FR-TKT-*, FR-NOT-* | Used as trace links only; no workflow approved. |
| D-028 Operator workflows (candidate analysis) | FR-OPR-*, FR-TRN-*, FR-BOK-004 | No Operator duty approved. |
| D-029 Admin workflows (candidate analysis) | FR-ADM-*, FR-BOK-005, FR-RPT-* | No Admin duty approved. |
| D-030 Workflow diagrams | WF-D links across all categories | Candidate visual references only. |
| D-031 Role-permission matrix | NFR-SEC-002, AC-002, AC-003, FR-ADM-004 | Candidate permissions only; no right granted. |
| Q-001 approval authority | AC-004, SC-001 | Approval is outside the in-product Admin role. |
| A-041 Better Auth owner input | FR-AUTH-003, NFR-SEC-001, AC-001, SC-003 | No ADR or architecture approval. |

## 3. Candidate workflow → requirements coverage

| Candidate workflow source | Derived requirement IDs | Status note |
| ------------------------- | ----------------------- | ----------- |
| PW-01–PW-03 (passenger account candidates) | FR-AUTH-001–FR-AUTH-005, AC-001, AC-005 | Guest/registered models confirmed; flows remain candidates. |
| PW-04–PW-08 (search, availability, seat, booking) | FR-PAX-001, FR-PAX-004, FR-SEA-001–FR-SEA-003, FR-SEAT-001–FR-SEAT-003, FR-BOK-001, DV-001–DV-002 | Capabilities confirmed; rules unresolved. |
| PW-09–PW-15 (booking, payment, confirmation, view, cancel, refund candidates) | FR-PAX-002, FR-PAX-003, FR-PAX-005, FR-PAY-001–FR-PAY-004, FR-TKT-001–FR-TKT-002, FR-NOT-001, SSL-001–SSL-005, SSL-011 | Gateway confirmed; internals and refunds not. |
| OW-01–OW-11 (operator candidates) | FR-OPR-001–FR-OPR-005, FR-TRN-001–FR-TRN-002, FR-BOK-004 | All candidate/deferred. |
| AW-01–AW-10 (admin candidates) | FR-ADM-001–FR-ADM-006, FR-BOK-005, FR-RPT-001–FR-RPT-002 | All candidate/deferred. |
| WF-D-07 (cross-role hypotheses) | AC-003 | Dotted hand-offs only; none confirmed. |

## 4. Question-to-requirement impact

| Question | Requirements affected |
| -------- | --------------------- |
| Q-007 | NFR-SEC-001, NFR-PERF-001, NFR-SCAL-001, NFR-AVA-001, NFR-ACC-001 |
| Q-012 | FR-RPT-002 |
| Q-013 | FR-PAX-001, FR-SEA-001, FR-OPR-003, FR-TRN-001, BR-001, SC-006 |
| Q-014 | FR-PAX-004, FR-SEA-002, FR-SEA-003, FR-TRN-002, BR-002, EI-002, SC-006 |
| Q-016 | FR-OPR-*, FR-ADM-*, FR-BOK-004, FR-BOK-005 |
| Q-017 | FR-PAY-004, BR-004 |
| Q-018 | FR-TKT-001, FR-TKT-002, FR-NOT-001, EI-003 |
| Q-020 | FR-OPR-005, FR-ADM-006, FR-RPT-002, FR-RPT-001, NFR-SCAL-001, EI-004, SC-005 |
| Q-021 | FR-PAX-002, AC-002, AC-005, FR-ADM-004, NFR-SEC-002 |
| Q-022 / Q-028 | AC-003, FR-OPR-004, FR-BOK-004 |
| Q-024 | FR-AUTH-001–FR-AUTH-005, AC-001, AC-005 |
| Q-025 | FR-SEAT-003, FR-SEA-003, BR-002, DV-002, NFR-DI-001 |
| Q-026 | FR-PAX-003, FR-BOK-003, BR-003, SSL-011 |
| Q-027 | FR-PAY-002, FR-PAY-003, BR-004, SSL-002–SSL-005, SSL-010, NFR-REL-001, NFR-DI-001, DV-003 |
| Q-029 | FR-ADM-004, AC-002, all `Candidate` rows |
| Q-030 | FR-AUTH-001, FR-PAX-002, FR-PAX-003, AC-005, DV-001 |
| Q-031 | FR-AUTH-002, FR-AUTH-005, FR-ADM-003, AC-001, DV-001 |
| Q-032 | FR-AUTH-004 |
| Q-033 | FR-PAX-001, FR-SEA-001, FR-BOK-001, DV-001, BR-001 |
| Q-034 | SSL-001, SSL-006–SSL-010, NFR-REL-001, NFR-DI-001, DV-003 |

## 5. Stage 1 exit-gate assessment

The [development workflow](../process/development-workflow.md) requires: every
requirement has an ID, source, priority and acceptance criterion; no requirement
relies on an unanswered question; and owner approval.

| Gate criterion | Result | Evidence / gap |
| -------------- | ------ | -------------- |
| Every requirement has a unique ID | **Met** | 86 IDs in the SRS, all unique; section 1 traces each. |
| Every requirement has a source | **Met** | Section 1 and section 2 map every ID to a source or a newly recorded question. |
| Every requirement has a priority | **Met (proposed)** | Priorities are proposed, not approved; SRS priority legend. |
| Every requirement has an acceptance criterion | **Partial** | Criteria exist where rules are confirmed; `Unresolved` rows name a blocking question instead. |
| No requirement relies on an unanswered question | **Not met** | Q-007, Q-012–Q-014, Q-016–Q-018, Q-020–Q-034 affect requirements. New questions Q-030–Q-034 were raised during this drafting. |
| Owner approval of the requirements baseline | **Not met** | No approval record exists for D-032/D-033; APR-005 approved candidate workflow analysis only. |
| Previous deliverables reviewed (Rule 10) | **Met for analysis inputs** | See [SR-002](../stages/01-requirements/SR-002.md) §1 and §1.1. |

**Conclusion:** Stage 1 exit remains **on hold**. D-032 and D-033 are Draft analysis
only. No requirement is approved for implementation.

## 6. Status and approval

Status: **Draft — not an approved requirements baseline**. See the
[SRS](srs.md), [SR-002](../stages/01-requirements/SR-002.md) and the
[central index](../README.md).
