# Use Case Traceability

Status: **Draft** (D-039, Stage 1). Companion to the [SRS](../requirements/srs.md),
[requirements traceability](../requirements/requirements-traceability.md) and
[acceptance criteria](../requirements/acceptance-criteria.md).
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose

This matrix links requirements → workflows → use cases → acceptance criteria. A use case
or criterion is `Candidate`, `Deferred` or `Blocked` where the underlying requirement is
not approved. It does not convert candidate analysis into approved scope.

## 2. Use case → requirement → workflow → acceptance criteria

| UC ID | Related requirement IDs | Workflow source | Acceptance criteria | UC status |
| ----- | ----------------------- | --------------- | ------------------- | --------- |
| UC-P-01 | FR-AUTH-002, FR-AUTH-005, AC-001, DV-001 | PW-01 | AC-P-01-01, AC-P-01-02 | `Candidate` |
| UC-P-02 | FR-AUTH-002, FR-AUTH-003, AC-001, NFR-SEC-001 | PW-02 | AC-P-02-01, AC-P-02-02 | `Candidate` |
| UC-P-03 | FR-AUTH-001, AC-005 | PW-08 | AC-P-03-01, AC-P-03-02 | **Confirmed capability** |
| UC-P-04 | FR-PAX-001, FR-SEA-001, BR-001, DV-001, NFR-PERF-001, NFR-USE-001 | PW-04 | AC-P-04-01, AC-P-04-02, AC-P-04-03 | **Confirmed capability** |
| UC-P-05 | FR-PAX-004, FR-SEA-002, FR-SEA-003, BR-002 | PW-06 | AC-P-05-01, AC-P-05-02 | **Confirmed capability** |
| UC-P-06 | FR-SEAT-001, FR-SEAT-003, BR-002, DV-002 | PW-07 | AC-P-06-01, AC-P-06-02, AC-P-06-03 | **Confirmed capability** |
| UC-P-07 | FR-SEAT-002, FR-PAX-004 | PW-07 | AC-P-07-01, AC-P-07-02 | **Confirmed capability** |
| UC-P-08 | FR-BOK-001, DV-001, BR-001 | PW-08 | AC-P-08-01, AC-P-08-02 | `Candidate` |
| UC-P-09 | FR-BOK-001, FR-BOK-002 | PW-09 | AC-P-09-01, AC-P-09-02, AC-P-09-03 | **Confirmed capability** |
| UC-P-10 | FR-PAX-005, FR-PAY-001, SSL-001, EI-001 | PW-10 | AC-P-10-01, AC-P-10-02, AC-P-10-03 | **Confirmed capability** |
| UC-P-11 | FR-PAY-002, FR-BOK-002, SSL-002, NFR-REL-001, NFR-DI-001 | PW-10 | AC-P-11-01, AC-P-11-02 | `Candidate` |
| UC-P-12 | FR-PAY-002, FR-PAY-003, SSL-003, SSL-004, SSL-005 | PW-10 | AC-P-12-01, AC-P-12-02, AC-P-12-03 | `Candidate` |
| UC-P-13 | FR-PAX-002, BR-001 | PW-12, PW-13 | AC-P-13-01, AC-P-13-02 | **Confirmed capability** |
| UC-P-14 | FR-PAX-003, FR-BOK-003, BR-003 | PW-14 | AC-P-14-01, AC-P-14-02 | **Confirmed capability** |
| UC-P-15 | SSL-011 | PW-15 | AC-P-15-01 | `Deferred` |
| UC-O-01 | FR-OPR-001, FR-AUTH-003, NFR-SEC-001 | OW-01 | AC-O-01-01, AC-O-01-02 | `Candidate` |
| UC-O-02 | FR-OPR-002 | OW-02 | AC-O-02-01, AC-O-02-02 | `Candidate` |
| UC-O-03 | FR-OPR-003, FR-TRN-001, BR-001 | OW-03 | AC-O-03-01, AC-O-03-02 | `Candidate` |
| UC-O-04 | FR-OPR-003, FR-TRN-001 | OW-04 | AC-O-04-01, AC-O-04-02 | `Candidate` |
| UC-O-05 | FR-OPR-003, FR-TRN-001 | OW-05 | AC-O-05-01, AC-O-05-02 | `Candidate` |
| UC-O-06 | FR-OPR-003, FR-TRN-001 | OW-06 | AC-O-06-01, AC-O-06-02 | `Candidate` |
| UC-O-07 | FR-OPR-003, FR-TRN-001 | OW-07 | AC-O-07-01, AC-O-07-02 | `Candidate` |
| UC-O-08 | FR-OPR-003, FR-TRN-001, BR-002 | OW-08 | AC-O-08-01, AC-O-08-02 | `Candidate` |
| UC-O-09 | FR-OPR-003, FR-TRN-001 | OW-09 | AC-O-09-01, AC-O-09-02 | `Candidate` |
| UC-O-10 | FR-OPR-004, FR-BOK-004 | OW-10 | AC-O-10-01, AC-O-10-02 | `Candidate` |
| UC-O-11 | FR-OPR-005 | OW-11 | AC-O-11-01, AC-O-11-02 | `Candidate` |
| UC-A-01 | FR-ADM-001, FR-AUTH-003, NFR-SEC-001 | AW-01 | AC-A-01-01, AC-A-01-02 | `Candidate` |
| UC-A-02 | FR-ADM-002 | AW-02 | AC-A-02-01, AC-A-02-02 | `Candidate` |
| UC-A-03 | FR-ADM-003, AC-002 | AW-03 | AC-A-03-01, AC-A-03-02 | `Candidate` |
| UC-A-04 | FR-ADM-003, AC-002 | AW-04 | AC-A-04-01, AC-A-04-02 | `Candidate` |
| UC-A-05 | FR-ADM-003 | AW-05 | AC-A-05-01, AC-A-05-02 | `Candidate` |
| UC-A-06 | FR-ADM-004, AC-002 | AW-06 | AC-A-06-01, AC-A-06-02 | `Candidate` |
| UC-A-07 | FR-ADM-005 | AW-07 | AC-A-07-01, AC-A-07-02 | `Candidate` |
| UC-A-08 | FR-ADM-006, FR-TRN-001 | AW-08 | AC-A-08-01, AC-A-08-02 | `Candidate` |
| UC-A-09 | FR-ADM-006, FR-BOK-005 | AW-09 | AC-A-09-01, AC-A-09-02 | `Candidate` |
| UC-A-10 | FR-RPT-001, FR-RPT-002, SC-005 | AW-10 | AC-A-10-01, AC-A-10-02 | `Candidate` |
| UC-S-01 | SSL-006, DV-003, NFR-SEC-001 | WF-D-01 | AC-S-01-01, AC-S-01-02 | `Candidate` |
| UC-S-02 | SSL-007, SSL-006 | WF-D-01 | AC-S-02-01, AC-S-02-02 | `Candidate` |
| UC-S-03 | SSL-009, EI-001 | WF-D-01 | AC-S-03-01, AC-S-03-02 | `Candidate` |
| UC-S-04 | SSL-010, FR-BOK-002, NFR-REL-001, NFR-DI-001 | WF-D-01 | AC-S-04-01, AC-S-04-02 | `Candidate` |

## 3. Requirement coverage

| Requirement group | Requirements | Covered by use cases | Note |
| ----------------- | ------------ | -------------------- | ---- |
| Authentication and account | FR-AUTH-001–005, AC-001, AC-005 | UC-P-01–UC-P-04, UC-O-01, UC-A-01 | Models confirmed; detail blocked by Q-030–Q-032 |
| Passenger capability | FR-PAX-001–005 | UC-P-04, UC-P-05, UC-P-10, UC-P-13, UC-P-14 | Capabilities confirmed; rules blocked |
| Search and availability | FR-SEA-001–003, FR-PAX-001 | UC-P-04, UC-P-05 | Blocked by Q-013/Q-014/Q-025/Q-033 |
| Seat selection | FR-SEAT-001–003 | UC-P-06, UC-P-07 | Hold rule blocked by Q-025 |
| Booking management | FR-BOK-001–005 | UC-P-09, UC-P-11, UC-P-14, UC-O-10, UC-A-09 | Effects blocked by Q-026/Q-027 |
| Payment and SSLCommerz | FR-PAY-001–004, SSL-001–011, EI-001 | UC-P-10–UC-P-12, UC-P-15, UC-S-01–UC-S-04 | Internals blocked by Q-017/Q-027/Q-034 |
| Ticket and notifications | FR-TKT-001–002, FR-NOT-001 | UC-P-13, UC-P-15 | Deferred under Q-018 |
| Reporting | FR-RPT-001–002, SC-005 | UC-A-10 | Definitions only |
| Operator | FR-OPR-001–005, FR-TRN-001–002 | UC-O-01–UC-O-11 | All candidate; no duty confirmed |
| Admin | FR-ADM-001–006, FR-RPT-001–002 | UC-A-01–UC-A-10 | All candidate; no duty confirmed |
| Data validation | DV-001–003 | UC-P-04, UC-P-08, UC-P-06, UC-S-01 | Rules blocked by Q-025/Q-030–Q-034 |
| Authorization | AC-002–004 | UC-A-01–UC-A-06, UC-P-03, UC-O-01 | AC-004 is a governance constraint |
| Non-functional | NFR-SEC-001–002, NFR-PERF-001, NFR-SCAL-001, NFR-REL-001, NFR-AVA-001, NFR-MAINT-001, NFR-ACC-001, NFR-USE-001, NFR-DI-001 | UC-P-02, UC-P-04, UC-P-11, UC-O-01, UC-A-01, UC-S-04 | Targets blocked by Q-007 |
| External integrations | EI-001–004 | UC-P-10, UC-S-03 | EI-002–004 are non-claims |
| System constraints | SC-001–006 | UC-A-10, SC-003 in UC-P-02/UC-O-01/UC-A-01 | Governance constraints verified by review, not use cases |
| Business rules | BR-001–004 | UC-P-04, UC-P-05, UC-P-06, UC-P-14, UC-O-03, UC-O-08 | All unresolved; no policy asserted |

## 4. Workflow coverage

| Workflow source | Use cases | Coverage note |
| --------------- | --------- | ------------- |
| PW-01–PW-03 | UC-P-01, UC-P-02, UC-P-03 | Guest + registered models confirmed; flows candidate |
| PW-04–PW-08 | UC-P-04, UC-P-05, UC-P-06, UC-P-07, UC-P-08, UC-P-09 | Capabilities confirmed; detail candidate |
| PW-09–PW-12 | UC-P-09, UC-P-10, UC-P-11, UC-P-12, UC-P-13 | Includes booking, payment, confirmation and viewing |
| PW-13–PW-15 | UC-P-13, UC-P-14, UC-P-15 | History, cancellation and refund candidate/deferred |
| OW-01–OW-11 | UC-O-01–UC-O-11 | All operator workflows covered as candidates |
| AW-01–AW-10 | UC-A-01–UC-A-10 | All admin workflows covered as candidates |
| WF-D-01 | UC-S-01–UC-S-04 | Candidate integration handling only |

## 5. Missing scenarios

These scenarios cannot be written as testable use cases or criteria until the owner answers
the linked questions. They are **missing**, not approved or assumed.

| ID | Missing scenario | Why missing | Blocking question | Affected use cases |
| -- | ---------------- | ----------- | ----------------- | ------------------ |
| MS-01 | Guest detail fields and guest booking retrieval/cancellation | Fields and mechanism not supplied | Q-030 | UC-P-03, UC-P-08, UC-P-13, UC-P-14 |
| MS-02 | Registration form, credential policy and profile management | No field or policy supplied | Q-031 | UC-P-01, UC-P-02, UC-P-05, UC-A-03, UC-O-01, UC-A-01 |
| MS-03 | Guest-to-account linking | No linking rule supplied | Q-032 | UC-P-09 |
| MS-04 | Search criteria and journey attributes | No operator, route, zone, class or schedule scope | Q-013, Q-014, Q-033 | UC-P-04, UC-O-03–UC-O-08 |
| MS-05 | Seat hold, expiry and confirmation | No seat rule supplied | Q-025 | UC-P-06, UC-P-07, UC-O-08 |
| MS-06 | Cancellation effects, eligibility, fee and state | Cancellation confirmed; effects not | Q-026 | UC-P-14, UC-O-10 |
| MS-07 | Refund support and tracking | Support not confirmed | Q-026 | UC-P-15, UC-A-09 |
| MS-08 | Payment methods and per-outcome handling | No method or settlement rule supplied | Q-017, Q-027 | UC-P-10, UC-P-11, UC-P-12 |
| MS-09 | SSLCommerz verification, IPN, duplicate prevention and status sync | No gateway rules supplied | Q-034 | UC-S-01–UC-S-04, UC-P-11, UC-P-12 |
| MS-10 | Admin and Operator duties and access boundaries | No duty or permission confirmed | Q-016, Q-021, Q-029 | UC-O-01–UC-O-11, UC-A-01–UC-A-10 |
| MS-11 | Cross-role hand-offs (assisted booking, escalation, delegation) | No interaction confirmed | Q-022, Q-028 | UC-O-10, UC-A-09 |
| MS-12 | Digital ticket confirmation and notifications | Not confirmed, not forbidden | Q-018 | UC-P-13, UC-P-15 |
| MS-13 | KPI data sources, baselines and targets | Definitions only | Q-012, Q-020 | UC-A-10 |
| MS-14 | Quality targets (security, performance, accessibility, availability) | No standard or target confirmed | Q-007 | All `Testable` criteria remain candidate-only |

## 6. Status and approval

Status: **Draft — not an approved requirements baseline**. No use case or acceptance
criterion is approved. See the [approval request](README.md#5-approval-request) and
[SR-002](../stages/01-requirements/SR-002.md).
