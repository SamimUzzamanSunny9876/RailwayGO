# Operator Use Cases

Status: **Draft** (D-036, Stage 1). Derived from the Draft [SRS](../requirements/srs.md)
and the candidate [operator workflows](../workflows/operator-workflows.md) approved as
analysis only under APR-005. No Operator duty or permission is confirmed (A-028). Every
use case below is a **Candidate** placeholder, not an approved responsibility.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Evidence scope

The owner confirmed the role name **Operator** only. No Operator responsibility, access
boundary or inter-role interaction is confirmed (Q-016, Q-021, Q-022, Q-028, A-031).
The proposed boundary "Admin governs, Operator transacts" is an unconfirmed approach.
No train, station, route, schedule, coach, seat, fare or inventory source is confirmed
(Q-013, Q-014, A-018, A-019). Acceptance criteria:
[acceptance-criteria.md](../requirements/acceptance-criteria.md). Traceability:
[use-case-traceability.md](use-case-traceability.md).

---

### UC-O-01 — Authenticate to operator area

Status: `Candidate` — no Operator duty or access boundary confirmed.

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-O-01 |
| 2 | Title | Authenticate to operator area |
| 3 | Actor | Operator (primary) |
| 4 | Description | An Operator establishes a candidate authenticated session for candidate operator workflows. |
| 5 | Preconditions | Candidate Operator account exists; account model and credential policy open (Q-031); Better Auth is an owner-added stack component (A-041, ADR-0007 Proposed). |
| 6 | Main success scenario | 1. Operator selects candidate sign-in. 2. System presents candidate credential prompt. 3. Operator submits credentials. 4. System validates. 5. System establishes candidate operator session. |
| 7 | Alternative flows | A1. Credential recovery — candidate flow only. A2. Operator abandons sign-in. |
| 8 | Exception flows | E1. Invalid credentials: candidate failure state. E2. No role assignment: candidate denial state. E3. Service unavailable: candidate error state. |
| 9 | Postconditions | Candidate session exists or none created. No permission is granted. |
| 10 | Related requirement IDs | FR-OPR-001, FR-AUTH-003, NFR-SEC-001 |

### UC-O-02 — Access operator dashboard

Status: `Candidate`.

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-O-02 |
| 2 | Title | Access operator dashboard |
| 3 | Actor | Operator (primary) |
| 4 | Description | An Operator reaches a candidate landing view for operator workflows. |
| 5 | Preconditions | Candidate operator session (UC-O-01); dashboard contents TBD. |
| 6 | Main success scenario | 1. Operator opens candidate dashboard. 2. System displays candidate dashboard. 3. Operator selects a candidate workflow. |
| 7 | Alternative flows | A1. Dashboard empty state. A2. Operator signs out. |
| 8 | Exception flows | E1. Session expired: candidate sign-in state. E2. Unauthorised area attempt: candidate denial state (Q-021). |
| 9 | Postconditions | Candidate dashboard viewed. No final scope is implied. |
| 10 | Related requirement IDs | FR-OPR-002 |

### UC-O-03 — Maintain train record

Status: `Candidate` / `Deferred` — no train data authority confirmed (Q-013).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-O-03 |
| 2 | Title | Maintain train record |
| 3 | Actor | Operator (primary) |
| 4 | Description | An Operator views or edits a candidate train record, if such authority is approved. |
| 5 | Preconditions | Candidate train record exists; no operator, route, zone or class scope confirmed (A-018). |
| 6 | Main success scenario | 1. Operator opens candidate train management. 2. System displays candidate records. 3. Operator views or edits a record. 4. System validates against rules TBD. 5. System records candidate change. |
| 7 | Alternative flows | A1. Read-only view. A2. Operator cancels edit; no change recorded. |
| 8 | Exception flows | E1. Record not found: candidate empty state. E2. Invalid value: candidate validation feedback. E3. Data source unavailable: blocked by Q-013. |
| 9 | Postconditions | Candidate record changed or unchanged. No operational authority is approved. |
| 10 | Related requirement IDs | FR-OPR-003, FR-TRN-001, BR-001 |

### UC-O-04 — Maintain station record

Status: `Candidate` / `Deferred` (Q-013).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-O-04 |
| 2 | Title | Maintain station record |
| 3 | Actor | Operator (primary) |
| 4 | Description | An Operator views or edits a candidate station record, if approved. |
| 5 | Preconditions | Candidate station record exists; no station authority confirmed. |
| 6 | Main success scenario | 1. Operator opens candidate station management. 2. System displays candidate records. 3. Operator views or edits a record. 4. System records candidate change. |
| 7 | Alternative flows | A1. Read-only view. A2. Edit abandoned. |
| 8 | Exception flows | E1. Duplicate record: candidate conflict state. E2. Invalid value: candidate validation feedback. E3. Source unavailable: blocked by Q-013. |
| 9 | Postconditions | Candidate record changed or unchanged. No station authority is approved. |
| 10 | Related requirement IDs | FR-OPR-003, FR-TRN-001 |

### UC-O-05 — Maintain route record

Status: `Candidate` / `Deferred` (Q-013).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-O-05 |
| 2 | Title | Maintain route record |
| 3 | Actor | Operator (primary) |
| 4 | Description | An Operator views or edits a candidate route record, if approved. |
| 5 | Preconditions | Candidate route record exists; no route scope confirmed (A-018). |
| 6 | Main success scenario | 1. Operator opens candidate route management. 2. System displays candidate routes. 3. Operator views or edits a route. 4. System records candidate change. |
| 7 | Alternative flows | A1. Read-only view. A2. Edit abandoned. |
| 8 | Exception flows | E1. Invalid route: candidate validation feedback. E2. Conflicting route: candidate conflict state. E3. Source unavailable: blocked by Q-013. |
| 9 | Postconditions | Candidate route changed or unchanged. No route claim is approved. |
| 10 | Related requirement IDs | FR-OPR-003, FR-TRN-001 |

### UC-O-06 — Maintain schedule record

Status: `Candidate` / `Deferred` (Q-013, Q-015).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-O-06 |
| 2 | Title | Maintain schedule record |
| 3 | Actor | Operator (primary) |
| 4 | Description | An Operator views or edits a candidate schedule record, if approved. |
| 5 | Preconditions | Candidate schedule record exists; no schedule scope confirmed (A-018); schedule clarity not selected under Q-015. |
| 6 | Main success scenario | 1. Operator opens candidate schedule management. 2. System displays candidate schedules. 3. Operator views or edits a schedule. 4. System records candidate change. |
| 7 | Alternative flows | A1. Read-only view. A2. Edit abandoned. |
| 8 | Exception flows | E1. Invalid timing: candidate validation feedback — rule TBD. E2. Conflict: candidate conflict state. E3. Source unavailable: blocked by Q-013. |
| 9 | Postconditions | Candidate schedule changed or unchanged. No schedule claim is approved. |
| 10 | Related requirement IDs | FR-OPR-003, FR-TRN-001 |

### UC-O-07 — Maintain coach record

Status: `Candidate` / `Deferred` (Q-013).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-O-07 |
| 2 | Title | Maintain coach record |
| 3 | Actor | Operator (primary) |
| 4 | Description | An Operator views or edits a candidate coach record, if approved. |
| 5 | Preconditions | Candidate coach record exists; no coach authority confirmed. |
| 6 | Main success scenario | 1. Operator opens candidate coach management. 2. System displays candidate coaches. 3. Operator views or edits a coach. 4. System records candidate change. |
| 7 | Alternative flows | A1. Read-only view. A2. Edit abandoned. |
| 8 | Exception flows | E1. Invalid capacity: candidate validation feedback — rule TBD. E2. Duplicate: candidate conflict state. E3. Source unavailable: blocked by Q-013. |
| 9 | Postconditions | Candidate coach changed or unchanged. No coach authority is approved. |
| 10 | Related requirement IDs | FR-OPR-003, FR-TRN-001 |

### UC-O-08 — Maintain seat record

Status: `Candidate` / `Deferred` (Q-014, Q-025).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-O-08 |
| 2 | Title | Maintain seat record |
| 3 | Actor | Operator (primary) |
| 4 | Description | An Operator views or edits a candidate seat record, if approved. |
| 5 | Preconditions | Candidate seat record exists; no inventory source or seat-state rule confirmed (A-034, A-035). |
| 6 | Main success scenario | 1. Operator opens candidate seat management. 2. System displays candidate seats. 3. Operator views or edits a seat record. 4. System records candidate change. |
| 7 | Alternative flows | A1. Read-only view. A2. Edit abandoned. |
| 8 | Exception flows | E1. Invalid seat state: candidate validation feedback — blocked by Q-025. E2. Duplicate seat: candidate conflict state. E3. Inventory unavailable: blocked by Q-014. |
| 9 | Postconditions | Candidate seat record changed or unchanged. No inventory authority is approved. |
| 10 | Related requirement IDs | FR-OPR-003, FR-TRN-001, BR-002 |

### UC-O-09 — Maintain fare record

Status: `Candidate` / `Deferred` (Q-015, Q-016).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-O-09 |
| 2 | Title | Maintain fare record |
| 3 | Actor | Operator (primary) |
| 4 | Description | An Operator views or edits a candidate fare record, if approved. |
| 5 | Preconditions | Candidate fare record exists; no fare rule confirmed; fare clarity not selected under Q-015. |
| 6 | Main success scenario | 1. Operator opens candidate fare management. 2. System displays candidate fares. 3. Operator views or edits a fare. 4. System records candidate change. |
| 7 | Alternative flows | A1. Read-only view. A2. Edit abandoned. |
| 8 | Exception flows | E1. Invalid value: candidate validation feedback. E2. Conflict: candidate conflict state. E3. Rule unavailable: blocked by Q-015/Q-016. |
| 9 | Postconditions | Candidate fare changed or unchanged. No fare claim is approved. |
| 10 | Related requirement IDs | FR-OPR-003, FR-TRN-001 |

### UC-O-10 — Manage operational booking

Status: `Candidate` — transaction domain is an unconfirmed proposal (Q-016, Q-028).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-O-10 |
| 2 | Title | Manage operational booking |
| 3 | Actor | Operator (primary) |
| 4 | Description | An Operator finds and manages a candidate operational booking, if such duty is approved. |
| 5 | Preconditions | Candidate booking exists; no Operator transaction authority confirmed (A-028). |
| 6 | Main success scenario | 1. Operator searches candidate bookings. 2. System displays candidate result. 3. Operator views detail. 4. Operator performs candidate review, amend or cancel action. 5. System records candidate result. |
| 7 | Alternative flows | A1. No booking found: candidate empty state. A2. View-only action. A3. Hand-off to Admin — hypothesis only (Q-022, Q-028). |
| 8 | Exception flows | E1. Action not permitted: candidate denial state — rule TBD. E2. Stale booking state: candidate mismatch state (Q-027). E3. Service unavailable: candidate error state. |
| 9 | Postconditions | Candidate action recorded or unchanged. No transaction authority is approved. |
| 10 | Related requirement IDs | FR-OPR-004, FR-BOK-004 |

### UC-O-11 — Monitor trains and bookings

Status: `Candidate` (Q-020).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-O-11 |
| 2 | Title | Monitor trains and bookings |
| 3 | Actor | Operator (primary) |
| 4 | Description | An Operator views candidate operational monitoring information, if approved. |
| 5 | Preconditions | Candidate monitoring view exists; no data source confirmed (Q-020). |
| 6 | Main success scenario | 1. Operator opens candidate monitoring view. 2. System displays candidate operational state. 3. Operator identifies candidate exception. 4. Operator records candidate result. |
| 7 | Alternative flows | A1. No exception: view-only state. A2. Empty data: candidate unavailable state. |
| 8 | Exception flows | E1. Data source unavailable: blocked by Q-020. E2. Stale state: candidate mismatch state. |
| 9 | Postconditions | Candidate monitoring performed. No monitoring authority is approved. |
| 10 | Related requirement IDs | FR-OPR-005 |

## Role coverage note

No Operator duty is approved. These use cases are candidate placeholders derived from
APR-005 analysis and must not be implemented. See
[missing scenarios](use-case-traceability.md#5-missing-scenarios) and the
[approval request](README.md#5-approval-request).
