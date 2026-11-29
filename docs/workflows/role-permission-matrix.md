# Role-Permission Matrix

Status: **Approved** (D-031, Stage 1, APR-005) — candidate analysis only.
This matrix documents **candidate permissions only** and grants no final access right.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Evidence scope

There are exactly three owner-supplied primary roles: **Admin**, **Operator** and
**Passenger**. Role definitions and the unresolved boundary are in
[user roles](../product/user-roles.md) and
[stakeholder analysis](../product/stakeholder-analysis.md). Candidate workflows are in
[passenger workflows](passenger-workflows.md),
[operator workflows](operator-workflows.md) and
[admin workflows](admin-workflows.md).

No final permission, access boundary, role hierarchy or cross-role delegation is
confirmed. The owner selected "No boundaries confirmed" under Q-021 and "None
confirmed" for inter-role interactions under Q-022. The proposed boundary "Admin
governs, Operator transacts" is an unconfirmed approach under Q-016.

Status symbols:

| Symbol | Meaning |
| ------ | ------- |
| **Confirmed scope** | An owner-confirmed capability, **not** a final permission grant. |
| `Candidate` | Unapproved proposed permission documented for clarification. |
| `Hypothesis` | Weak, unconfirmed proposal, often involving a cross-role hand-off. |
| `Not proposed` | No candidate permission has been assigned to that role. |
| `?` | Unresolved; must not be treated as allowed or denied. |

This matrix must not be used as an access-control specification until a permission
baseline is approved under Q-029.

## Candidate permission matrix

| ID | Candidate permission / access area | Passenger | Operator | Admin | Status / linked question |
| -- | ---------------------------------- | --------- | -------- | ----- | ------------------------ |
| PERM-P-01 | Initiate and complete own booking lifecycle actions | Confirmed scope from Q-003; not final permission | `Candidate` only under assisted-booking hypothesis | `Not proposed` | Q-021, Q-028, Q-029 |
| PERM-P-02 | Select a seat and submit payment | Confirmed scope from Q-003 and owner specification; not final permission | `Candidate` under transaction-domain hypothesis | `Not proposed` | Q-021, Q-025, Q-029 |
| PERM-P-03 | View own bookings and booking history | Candidate boundary; view capability from Q-003 | `Not proposed` | `Not proposed` | Q-021, Q-029 |
| PERM-P-04 | Manage own profile data | `Candidate` | `Not proposed` | `Not proposed` | Q-024, Q-029 |
| PERM-P-05 | Cancel own booking | Confirmed capability from Q-003; effects unresolved | `Candidate` under assisted-booking hypothesis | `Not proposed` | Q-026, Q-028, Q-029 |
| PERM-P-06 | Track refund state | `Candidate` if refund support is confirmed | `Not proposed` | `Not proposed` | Q-026, Q-029 |
| PERM-O-01 | Authenticate to operator-scoped area | `Not proposed` | `Candidate` authentication only | `Not proposed` | Q-005, Q-016, Q-029 |
| PERM-O-02 | Access operator dashboard | `Not proposed` | `Candidate` | `Not proposed` | Q-016, Q-021, Q-029 |
| PERM-O-03 | Maintain train, station, route, schedule, coach and seat data | `Not proposed` | `Candidate` operational data domain | `Hypothesis` oversight or approval only | Q-013, Q-014, Q-016, Q-029 |
| PERM-O-04 | Maintain fare data | `Not proposed` | `Candidate` operational data domain | `Hypothesis` oversight only | Q-015, Q-016, Q-029 |
| PERM-O-05 | View or manage operational bookings | `Not proposed` | `Candidate` transaction domain | `Hypothesis` monitoring only | Q-016, Q-021, Q-028, Q-029 |
| PERM-O-06 | Monitor trains and bookings | `Not proposed` | `Candidate` | `Candidate` for Admin monitoring is separate under PERM-A-06 | Q-016, Q-020, Q-029 |
| PERM-A-01 | Authenticate to admin-scoped area | `Not proposed` | `Not proposed` | `Candidate` authentication only | Q-005, Q-016, Q-029 |
| PERM-A-02 | Access admin dashboard | `Not proposed` | `Not proposed` | `Candidate` | Q-016, Q-021, Q-029 |
| PERM-A-03 | Manage passenger accounts | `Not proposed` | `Not proposed` | `Candidate` governance hypothesis | Q-016, Q-021, Q-024, Q-029 |
| PERM-A-04 | Manage operator accounts and assignments | `Not proposed` | `Not proposed` | `Candidate` governance hypothesis | Q-016, Q-021, Q-024, Q-029 |
| PERM-A-05 | Manage roles and permissions | `Not proposed` | `Not proposed` | `Candidate` governance hypothesis; no final model exists | Q-021, Q-029 |
| PERM-A-06 | Configure platform settings | `Not proposed` | `Not proposed` | `Candidate` governance hypothesis | Q-016, Q-021, Q-029 |
| PERM-A-07 | View all data across roles | `Not proposed` | `Not proposed` | `Hypothesis` only; not selected as a boundary | Q-021, Q-029 |
| PERM-A-08 | Monitor payment and booking states | `Not proposed` | `Candidate` operational monitoring only | `Candidate` Admin monitoring | Q-017, Q-020, Q-026, Q-029 |
| PERM-A-09 | View reporting and KPI definitions | `Not proposed` | `Not proposed` | `Candidate`; baselines and targets TBD | Q-020, Q-029 |
| PERM-X-01 | Act on behalf of a passenger | `Not proposed` | `Hypothesis` only | `Not proposed` | Q-016, Q-022, Q-028 |
| PERM-X-02 | Review escalations from Operator | `Not proposed` | `Hypothesis` sender only | `Hypothesis` reviewer only | Q-016, Q-022, Q-028 |
| PERM-X-03 | Delegate or switch roles | `?` | `?` | `?` | Q-021, Q-022, Q-028 |
| PERM-X-04 | Approve stages, slices or releases in-product | `Not proposed` | `Not proposed` | `Not proposed`; approval belongs to project owner outside the product | Q-001 |

## Proposed ownership boundary (not confirmed)

| Domain | Proposed owner | Status |
| ------ | -------------- | ------ |
| Governance: users, roles, permissions, configuration, policy data | Admin | Unconfirmed proposal (Q-016, Q-029) |
| Transactions: passenger-facing booking operations and operational data | Operator | Unconfirmed proposal (Q-016, Q-029) |
| Self-service booking within confirmed scope | Passenger | Confirmed capability only; not a final permission set (Q-003, Q-021) |
| Cross-role substitution, escalation, delegation | None assigned | Not confirmed (Q-022, Q-028) |

This boundary is an analysis aid, not an approved operating model. No Admin or Operator
duty has been confirmed. No role is declared a superset of another.

## Explicitly not approved

- No final permission list exists for any role.
- No "own bookings only", "assigned bookings only" or "view all" boundary is confirmed.
- No role hierarchy, superset relationship or role switching is confirmed.
- No assisted booking, escalation queue or delegated transaction is confirmed.
- No in-product approval authority over stages, slices or releases exists for Admin.
- No final access-control, authentication or authorisation architecture is approved;
  Better Auth (`better-auth`) is an owner-added stack component and awaits acceptance of
  the Proposed [ADR-0007](../decisions/ADR-0007-better-auth-integration.md) (Q-005).

## Unresolved business decisions

| Question | Effect on this matrix |
| -------- | --------------------- |
| Q-001 | Keeps project-owner approval outside the in-product Admin role. |
| Q-005 | Records Better Auth as an owner-added stack component; placement, configuration and approval remain open. |
| Q-013, Q-014 | Block ownership of operational and inventory data. |
| Q-015 | Blocks any passenger-facing fare or schedule transparency claim. |
| Q-016 | Blocks final Admin/Operator duty assignment. |
| Q-017, Q-026, Q-027 | Block payment and refund monitoring rules. |
| Q-020 | Blocks reporting baselines and data sources. |
| Q-021 | Blocks all final access boundaries. |
| Q-022, Q-028 | Block all cross-role hand-offs. |
| Q-024 | Blocks the account model. |
| Q-025 | Blocks seat-state authority. |
| Q-029 | Blocks promotion of any candidate permission to an approved baseline. |

## Change note

On 2026-11-29 the Better Auth status sentence was updated from "owner input only" to
"owner-added stack component" after the owner's explicit stack answer. No permission,
role boundary or candidate status was changed; APR-005 remains unchanged.

## Approval record

Approved: this matrix as Stage 1 candidate analysis only. It must not be used to
implement permissions until an owner-approved permission baseline exists. Approval
record: [APR-005](../process/approval-protocol.md#approval-log).

See [workflow diagrams](workflow-diagrams.md) and the
[stage report](../stages/01-requirements/SR-002.md).
