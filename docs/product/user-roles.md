# User Roles

Status: **Draft** (D-026, Stage 1 — Discovery & Requirements). Approval requested;
not finalized.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Evidence scope

There are exactly three primary user roles: **Admin**, **Operator** and **Passenger**.
Role names are owner-supplied. No responsibility, permission or capability is treated as
final: the owner confirmed "None confirmed — keep open" for Admin and Operator duties,
and "No boundaries confirmed" / "None confirmed" for access boundaries and role
interactions.

Confirmed Passenger scope comes from Q-003 and the approved
[product-goals.md](product-goals.md). The Admin/Operator boundary below is the
**proposal approach** selected by the owner and remains unconfirmed under Q-016.
External actors are analysed in [stakeholder-analysis.md](stakeholder-analysis.md).

Status labels used below:

- **Confirmed** — owner-supplied and recorded in an approved or owner-answered source.
- **Proposed** — documented for clarification; explicitly not final.
- **Not confirmed** — no claim is made; must not be implemented as if approved.

---

## 1. Passenger

### Definition and status

Confirmed primary role; confirmed first-release user, scoped to smartphone-confident
urban passengers (A-017). This is a role label, not a full persona; no demographic,
device or behavioural detail beyond the owner's segment answer is asserted.

### Responsibilities

No formal responsibility statement was supplied. The confirmed activity is booking a
railway ticket within the confirmed scope.

### Goals

| ID | Goal | Status |
| -- | ---- | ------ |
| PG-01 | Complete the core booking lifecycle (search, book, view, cancel) | Confirmed scope — Q-003 |
| PG-02 | Select a seat and see seat availability / selected-seat state | Confirmed scope — Q-003, Q-015 |
| PG-03 | Pay through SSLCommerz as part of booking | Confirmed gateway — owner specification |

These align with O-01–O-03 in [product-goals.md](product-goals.md). No goal outside
this scope is confirmed (Q-018).

### Role-specific capabilities

| Capability | Status | Source |
| ---------- | ------ | ------ |
| Search for a booking option | Confirmed scope | Q-003 |
| Book a ticket | Confirmed scope | Q-003 |
| View a booking | Confirmed scope | Q-003 |
| Cancel a booking | Confirmed scope | Q-003 |
| Select a seat | Confirmed scope | Q-003 |
| Pay via SSLCommerz | Confirmed gateway | Owner specification |
| View booking status | Not confirmed | Q-018 |
| Receive digital ticket / QR confirmation | Not confirmed | Q-018 |
| Receive notifications | Not confirmed | Q-018 |

"Search" and "view" are role-level product capabilities only; no data source, route,
schedule or inventory authority is claimed (Q-013, Q-014).

### Expected permissions (not final)

| Expected permission | Status |
| ------------------- | ------ |
| Initiate and complete own booking lifecycle actions | Proposed from confirmed scope; not a final permission |
| Select a seat and submit payment | Proposed from confirmed scope; not a final permission |
| Access only own bookings | Not confirmed — Q-021 |

### Access boundaries

No access boundary is confirmed. A common-sense "own bookings only" boundary was
proposed but **not selected** by the owner; it remains unresolved under Q-021.

### Interactions with other roles

| Interaction | Status |
| ----------- | ------ |
| Self-service booking without role hand-off | Confirmed as the only in-scope mode (Q-003); no assisted flow confirmed |
| Operator acts on passenger's behalf | Not confirmed — Q-016, Q-022 |
| Admin intervenes in a passenger booking | Not confirmed — Q-016, Q-022 |

---

## 2. Operator

### Definition and status

Confirmed primary role. The role name is supplied by the owner; no responsibility,
goal, permission or workflow has been confirmed (Q-016).

### Responsibilities

**None confirmed.** The owner selected "None confirmed — keep open". No duty such as
assisted booking, counter booking management or seat-inventory maintenance is accepted
as a requirement. Those items remain hypotheses only.

### Goals

No Operator goal was supplied. Goals must not be inferred from the role name or from
the confirmed passenger problem. Recorded as unresolved under Q-016.

### Role-specific capabilities

| Candidate capability | Status |
| -------------------- | ------ |
| Assist a passenger with booking | Not confirmed — hypothesis |
| View or manage counter-originated bookings | Not confirmed — hypothesis |
| Maintain seat availability information | Not confirmed — hypothesis; blocked by Q-014 |
| Any other capability | Not confirmed |

### Expected permissions (not final)

| Expected permission | Status |
| ------------------- | ------ |
| Perform passenger-facing booking operations | Proposed only — transaction-domain split under Q-016 |
| Access only assigned / assisted bookings | Not confirmed — Q-021 |
| Configure system or business rules | Explicitly excluded from the proposed boundary; unconfirmed |

### Access boundaries

No access boundary is confirmed. The "assigned/assisted bookings only" restriction was
proposed but not selected; it remains open under Q-021.

### Interactions with other roles

No interaction is confirmed. Operator-assisted booking and Admin escalation review are
hypotheses under Q-022.

---

## 3. Admin

### Definition and status

Confirmed primary role. The role name is supplied by the owner; no responsibility,
goal, permission or workflow has been confirmed (Q-016).

### Responsibilities

**None confirmed.** The owner selected "None confirmed — keep open". User management,
configuration and escalation review are candidate responsibilities only, not accepted
requirements.

### Goals

No Admin goal was supplied. Goals must not be inferred from the role name or from
engineering approval authority (Q-001), which belongs to the project owner, not to the
in-product Admin role.

### Role-specific capabilities

| Candidate capability | Status |
| -------------------- | ------ |
| Manage users and role assignments | Not confirmed — hypothesis |
| Configure system or business rules | Not confirmed — hypothesis |
| Review escalations or exception cases | Not confirmed — hypothesis |
| Any other capability | Not confirmed |

### Expected permissions (not final)

| Expected permission | Status |
| ------------------- | ------ |
| Govern configuration, users and policy data | Proposed only — governance-domain split under Q-016 |
| View all data | Not confirmed — Q-021 |
| Execute passenger ticket transactions | Explicitly excluded from the proposed boundary; unconfirmed |

### Access boundaries

No access boundary is confirmed. The "view all but do not transact as passenger"
restriction was proposed but not selected; it remains open under Q-021.

### Interactions with other roles

No interaction is confirmed. Admin review of Operator cases is a hypothesis under
Q-022.

---

## 4. Cross-role interaction matrix

| From \ To | Passenger | Operator | Admin |
| --------- | --------- | -------- | ----- |
| Passenger | Self-service within confirmed scope (Q-003) | Not confirmed (Q-022) | Not confirmed (Q-022) |
| Operator | Not confirmed (Q-022) | Not confirmed | Not confirmed (Q-022) |
| Admin | Not confirmed (Q-022) | Not confirmed (Q-022) | Not confirmed |

No hand-off, approval chain, delegation or substitution is approved.

## 5. Admin/Operator ownership boundary

The owner selected the **approach** — Admin governs, Operator transacts — but did not
confirm duties or permissions. The proposed boundary is:

- **Admin (proposed):** configuration, user/role administration, policy or rule data.
- **Operator (proposed):** passenger-facing booking operations.
- **Passenger (confirmed):** self-service booking within the confirmed scope.
- **Not confirmed:** any substitution, escalation, delegated authority or final
  permission set.

Full analysis: [stakeholder-analysis.md](stakeholder-analysis.md) §4.

## 6. Unresolved business decisions

| ID | Decision needed | Blocks |
| -- | --------------- | ------ |
| Q-016 | Confirm Admin and Operator responsibilities | Role definitions, permissions |
| Q-021 | Confirm access boundaries within and between roles | Access design |
| Q-022 | Confirm interactions between roles | Workflows |
| Q-018 | Confirm inclusion/exclusion of digital ticket, status and notifications | Passenger feature scope |
| Q-017 | Confirm SSLCommerz payment methods | Passenger payment expectations |
| Q-014 | Confirm any official inventory source | Any seat-availability claim |

## 7. Assumptions

| ID | Assumption | Status |
| -- | ---------- | ------ |
| A-012 | Admin, Operator and Passenger are the primary roles | Verified (owner specification) |
| A-027 | Admin/Operator governance vs transaction split is a proposal | Unverified |
| A-028 | No Admin or Operator duty is confirmed | Verified (owner answer) |
| A-029 | Passenger capability scope is unchanged from Q-003 | Verified (owner answer) |
| A-031 | No access boundaries or inter-role interactions are confirmed | Verified (owner answer) |

Full register: [assumptions](../foundation/assumptions.md).

## 8. Approval request

Decision requested: approve this role analysis as a Stage 1 analysis draft, with all
Admin/Operator responsibilities, permissions, access boundaries and interactions kept
open pending owner answers.

Status: **Draft — approval pending**. No final permission or feature scope is
authorized by this document.
