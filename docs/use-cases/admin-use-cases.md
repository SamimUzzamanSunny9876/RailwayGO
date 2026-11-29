# Admin Use Cases

Status: **Draft** (D-037, Stage 1). Derived from the Draft [SRS](../requirements/srs.md)
and the candidate [admin workflows](../workflows/admin-workflows.md) approved as analysis
only under APR-005. No Admin duty or permission is confirmed (A-028, A-040). Every use
case below is a **Candidate** placeholder, not an approved responsibility or authority.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Evidence scope

The owner confirmed the role name **Admin** and selected the unconfirmed boundary approach
"Admin governs, Operator transacts" (Q-016, A-027). No governance duty, access boundary
or final permission is confirmed (Q-021, Q-029). The in-product Admin role is **not** the
project owner and has no stage, slice or release approval authority (Q-001, AC-004).
Acceptance criteria: [acceptance-criteria.md](../requirements/acceptance-criteria.md).
Traceability: [use-case-traceability.md](use-case-traceability.md).

---

### UC-A-01 — Authenticate to admin area

Status: `Candidate` — no Admin duty or access boundary confirmed.

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-A-01 |
| 2 | Title | Authenticate to admin area |
| 3 | Actor | Admin (primary) |
| 4 | Description | An Admin establishes a candidate authenticated session for candidate governance workflows. |
| 5 | Preconditions | Candidate Admin account exists; account model open (Q-031); Better Auth is an owner-added stack component (A-041, ADR-0007 Proposed). |
| 6 | Main success scenario | 1. Admin selects candidate sign-in. 2. System presents candidate credential prompt. 3. Admin submits credentials. 4. System validates. 5. System establishes candidate admin session. |
| 7 | Alternative flows | A1. Credential recovery — candidate only. A2. Admin abandons sign-in. |
| 8 | Exception flows | E1. Invalid credentials: candidate failure state. E2. No role assignment: candidate denial state. E3. Service unavailable: candidate error state. |
| 9 | Postconditions | Candidate session exists or none created. No approval authority is attached. |
| 10 | Related requirement IDs | FR-ADM-001, FR-AUTH-003, NFR-SEC-001 |

### UC-A-02 — Access admin dashboard

Status: `Candidate`.

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-A-02 |
| 2 | Title | Access admin dashboard |
| 3 | Actor | Admin (primary) |
| 4 | Description | An Admin reaches a candidate landing view for governance workflows. |
| 5 | Preconditions | Candidate admin session (UC-A-01); dashboard contents TBD. |
| 6 | Main success scenario | 1. Admin opens candidate dashboard. 2. System displays candidate dashboard. 3. Admin selects a candidate workflow. |
| 7 | Alternative flows | A1. Dashboard empty state. A2. Admin signs out. |
| 8 | Exception flows | E1. Session expired: candidate sign-in state. E2. Unauthorised area attempt: candidate denial state (Q-021). |
| 9 | Postconditions | Candidate dashboard viewed. No final governance scope is implied. |
| 10 | Related requirement IDs | FR-ADM-002 |

### UC-A-03 — Manage passenger accounts

Status: `Candidate` / `Deferred` — no Admin authority over Passenger accounts confirmed.

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-A-03 |
| 2 | Title | Manage passenger accounts |
| 3 | Actor | Admin (primary) |
| 4 | Description | An Admin views or maintains candidate Passenger accounts, if approved. |
| 5 | Preconditions | Candidate account model exists; account fields open (Q-031); authority unconfirmed (Q-016, Q-021). |
| 6 | Main success scenario | 1. Admin searches candidate Passenger accounts. 2. System displays candidate list. 3. Admin views an account. 4. Admin performs candidate action such as enable, disable or edit. 5. System records candidate result. |
| 7 | Alternative flows | A1. View-only access — hypothesis. A2. Passenger self-service only — no Admin action confirmed. |
| 8 | Exception flows | E1. Account not found: candidate empty state. E2. Invalid action: candidate validation feedback. E3. Access denied: candidate denial state (Q-021). |
| 9 | Postconditions | Candidate account changed or unchanged. No final authority is confirmed. |
| 10 | Related requirement IDs | FR-ADM-003, AC-002 |

### UC-A-04 — Manage operator accounts

Status: `Candidate` / `Deferred` — no Admin authority over Operator accounts confirmed.

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-A-04 |
| 2 | Title | Manage operator accounts |
| 3 | Actor | Admin (primary) |
| 4 | Description | An Admin views or maintains candidate Operator accounts, if approved. |
| 5 | Preconditions | Candidate Operator account exists; no authority confirmed (Q-016, Q-021). |
| 6 | Main success scenario | 1. Admin searches candidate Operator accounts. 2. System displays candidate list. 3. Admin views an account. 4. Admin performs candidate action such as enable, disable or scope assignment. 5. System records candidate result. |
| 7 | Alternative flows | A1. View-only access — hypothesis. A2. Operator accounts managed outside the product — not assumed. |
| 8 | Exception flows | E1. Account not found: candidate empty state. E2. Invalid scope: candidate validation feedback. E3. Access denied: candidate denial state. |
| 9 | Postconditions | Candidate account changed or unchanged. No governance ownership is approved. |
| 10 | Related requirement IDs | FR-ADM-003, AC-002 |

### UC-A-05 — Manage accounts across roles

Status: `Candidate`.

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-A-05 |
| 2 | Title | Manage accounts across roles |
| 3 | Actor | Admin (primary) |
| 4 | Description | An Admin performs candidate lifecycle actions across accounts, if approved. |
| 5 | Preconditions | Candidate account model exists (Q-031); lifecycle rules TBD; boundary unconfirmed (Q-021). |
| 6 | Main success scenario | 1. Admin views candidate accounts. 2. Admin filters by candidate role or status. 3. Admin selects an account. 4. Admin performs candidate lifecycle action. 5. System records candidate result. |
| 7 | Alternative flows | A1. Passenger self-service closure — hypothesis. A2. Admin cannot change credentials — not confirmed. |
| 8 | Exception flows | E1. Duplicate account: candidate conflict state. E2. Invalid status change: candidate validation feedback. E3. Audit rule missing: blocked by Q-007. |
| 9 | Postconditions | Candidate account state changed or unchanged. No account policy is approved. |
| 10 | Related requirement IDs | FR-ADM-003 |

### UC-A-06 — Manage roles and permissions

Status: `Candidate` — no final permission model exists (Q-021, Q-029, A-040).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-A-06 |
| 2 | Title | Manage roles and permissions |
| 3 | Actor | Admin (primary) |
| 4 | Description | An Admin assigns candidate roles or permissions, if approved. |
| 5 | Preconditions | Exactly three roles exist (A-012); no final permission model exists (A-040); no Admin authority confirmed. |
| 6 | Main success scenario | 1. Admin views candidate role assignments. 2. Admin selects an account. 3. Admin adds or removes a candidate permission. 4. System records candidate result. |
| 7 | Alternative flows | A1. Fixed roles with no editable permissions — hypothesis. A2. Owner approval outside the product — not assumed. |
| 8 | Exception flows | E1. Invalid role: candidate validation feedback. E2. Unconfirmed permission: blocked by Q-029. E3. Conflict with proposed boundary: candidate denial state. |
| 9 | Postconditions | Candidate assignment changed or unchanged. No access right is granted. |
| 10 | Related requirement IDs | FR-ADM-004, AC-002 |

### UC-A-07 — Configure platform settings

Status: `Candidate` — no configuration scope confirmed.

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-A-07 |
| 2 | Title | Configure platform settings |
| 3 | Actor | Admin (primary) |
| 4 | Description | An Admin adjusts candidate platform settings, if approved. |
| 5 | Preconditions | Candidate settings exist; no business rule or technical setting confirmed. |
| 6 | Main success scenario | 1. Admin views candidate settings. 2. Admin edits a candidate value. 3. System validates against rules TBD. 4. System saves candidate change. |
| 7 | Alternative flows | A1. Read-only settings with external approval — hypothesis. A2. Operator-scoped settings — unconfirmed. |
| 8 | Exception flows | E1. Invalid value: candidate validation feedback. E2. Missing rule: blocked by Q-029. E3. Impact rule missing: blocked by Q-016. |
| 9 | Postconditions | Candidate configuration changed or unchanged. No behavioural rule is approved. |
| 10 | Related requirement IDs | FR-ADM-005 |

### UC-A-08 — Oversee train and operational data

Status: `Candidate` / `Deferred` (Q-013, Q-014).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-A-08 |
| 2 | Title | Oversee train and operational data |
| 3 | Actor | Admin (primary) |
| 4 | Description | An Admin oversees candidate operational data, if approved. |
| 5 | Preconditions | Candidate operational records exist; no operational authority confirmed (A-018, A-019). |
| 6 | Main success scenario | 1. Admin opens candidate oversight view. 2. System displays candidate train, route, schedule, coach or seat status. 3. Admin identifies candidate exception. 4. Admin records candidate oversight result. |
| 7 | Alternative flows | A1. Read-only oversight — hypothesis. A2. Admin approves Operator change — hypothesis (Q-028). |
| 8 | Exception flows | E1. Data unavailable: candidate error state. E2. Stale state: candidate mismatch state. E3. Exception rule missing: blocked by Q-013. |
| 9 | Postconditions | Candidate oversight performed. No operational authority is approved. |
| 10 | Related requirement IDs | FR-ADM-006, FR-TRN-001 |

### UC-A-09 — Monitor payment and booking state

Status: `Candidate` — no monitoring rule confirmed.

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-A-09 |
| 2 | Title | Monitor payment and booking state |
| 3 | Actor | Admin (primary) |
| 4 | Description | An Admin monitors candidate payment and booking states, if approved. |
| 5 | Preconditions | Candidate payment and booking records exist; payment method open (Q-017); refund rule open (Q-026). |
| 6 | Main success scenario | 1. Admin opens candidate monitoring view. 2. System displays candidate payment outcomes and booking states. 3. Admin identifies candidate mismatch. 4. Admin records candidate result. |
| 7 | Alternative flows | A1. View-only monitoring. A2. Escalation to Operator — hypothesis only (Q-028). |
| 8 | Exception flows | E1. Missing data: candidate empty state. E2. Outcome mismatch: candidate error state (Q-027). E3. Refund state unresolved: blocked by Q-026. |
| 9 | Postconditions | Candidate monitoring performed. No settlement or refund rule is approved. |
| 10 | Related requirement IDs | FR-ADM-006, FR-BOK-005 |

### UC-A-10 — View reporting and KPI definitions

Status: `Candidate` — definitions exist; data sources and targets do not (Q-020).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-A-10 |
| 2 | Title | View reporting and KPI definitions |
| 3 | Actor | Admin (primary) |
| 4 | Description | An Admin views candidate report definitions, if approved. |
| 5 | Preconditions | KPI definitions KPI-01–KPI-05 exist (D-023); baselines, targets and data sources TBD (A-021, A-022). |
| 6 | Main success scenario | 1. Admin opens candidate reporting view. 2. System displays candidate KPI definitions. 3. System marks unavailable metrics where data is missing. |
| 7 | Alternative flows | A1. Scheduled delivery — hypothesis. A2. Export — hypothesis. |
| 8 | Exception flows | E1. No data source: candidate unavailable state (Q-020). E2. No baseline: candidate unavailable state. E3. Unauthorised access: candidate denial state (Q-021). |
| 9 | Postconditions | Candidate definitions viewed or shown unavailable. No numeric target or commitment is implied. |
| 10 | Related requirement IDs | FR-RPT-001, FR-RPT-002, SC-005 |

## Role coverage note

No Admin duty or permission is approved. The in-product Admin role cannot approve stages,
slices or releases; approval authority belongs to the project owner outside the product
(Q-001, AC-004). See [missing scenarios](use-case-traceability.md#5-missing-scenarios)
and the [approval request](README.md#5-approval-request).
