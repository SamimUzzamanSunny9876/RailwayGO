# Page Inventory

Status: **Draft** (D-061, Stage 4 — UX & Interaction Design). Proposed screen list
only. No screen, route, field, permission or dashboard content is approved.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This document inventories the screens implied by the confirmed passenger capability
scope, the candidate staff workflows and the Draft use cases. It is the canonical
design register of screen IDs (`SCR-`) for Stage 4. It feeds
[wireframe requirements](wireframe-requirements.md) and the
[component guidelines](component-guidelines.md) but creates no Next.js page.

There is no approved requirements baseline ([SR-002](../stages/01-requirements/SR-002.md));
the feature register is Draft ([D-042](../product/feature-prioritization.md#3-feature-register))
and staff workflows are candidate analysis only (APR-005). A screen marked
`Candidate` must not be built as a feature.

## 2. Inventory conventions

| Column | Meaning |
| ------ | ------- |
| Band | Proposed MVP, Post-MVP candidate, Future Enhancement candidate, or Excluded |
| Capability | **Confirmed capability**, `Candidate`, `Deferred` or `Hypothesis` per source documents |
| States | Which loading/empty/error treatment is required; catalogue in [wireframe requirements](wireframe-requirements.md#7-state-catalogue) |
| shadcn/ui | Primary component family; detail in [component guidelines](component-guidelines.md) |
| HF | Candidate for high-fidelity Figma design; see [wireframe requirements](wireframe-requirements.md#8-high-fidelity-figma-candidates) |

## 3. Passenger and public screens

| ID | Screen | IA node | Journey | Band | Capability | Sources | States | shadcn/ui | HF |
| -- | ------ | ------- | ------- | ---- | ---------- | ------- | ------ | --------- | -- |
| SCR-001 | Search entry | IA-02 | JY-01 | Proposed MVP | **Confirmed capability** | PW-04; UC-P-04; FS-006; Q-013/Q-033 | Loading on submit; validation error; criteria-empty hint | Form, Input, Select, Button, DatePicker pattern | — |
| SCR-002 | Search results | IA-02 | JY-01 | Proposed MVP | **Confirmed capability** | PW-04; UC-P-04; FS-006 | Loading skeleton; empty results; error/retry | Card, Table (wide), Badge, Skeleton, Alert | HF-01 |
| SCR-003 | Journey detail and seat selection | IA-03 | JY-01 | Proposed MVP | **Confirmed capability** | PW-06, PW-07; UC-P-05–UC-P-07; FS-007–FS-009; Q-015 | Loading; no seat available; seat-state error | Card, Tabs, Badge, Button, Dialog | HF-02 |
| SCR-004 | Passenger information form | IA-04 | JY-01, JY-05 | Proposed MVP | **Confirmed capability** / detail `Candidate` | PW-08; UC-P-08; FS-010; Q-030/Q-031 | Validation errors; submit pending; dependency failure | Form, Input, Checkbox, Button, Alert | HF-03 |
| SCR-005 | Booking review summary | IA-04 | JY-01 | Proposed MVP | **Confirmed capability** | PW-09; UC-P-09; FS-011 | Pending submit; conflict; error/retry | Card, Separator, Button, Alert | — |
| SCR-006 | SSLCommerz payment initiation / hand-off notice | IA-05 | JY-01 | Proposed MVP | **Confirmed capability** | PW-10; UC-P-10; FS-019; Q-017/Q-034 | Initiating; gateway unavailable; return pending | Alert, Button, Dialog, Toast | HF-04 |
| SCR-007 | Payment outcome continuation | IA-05 | JY-06 | Proposed MVP | `Candidate` outcomes | UC-P-11, UC-P-12, UC-S-01–UC-S-04; FS-020–FS-025; A-037 | Success/failed/cancelled/pending panels; verification pending | Alert, Card, Button, Toast | HF-05 |
| SCR-008 | Booking confirmation | IA-04 | JY-01 | Proposed MVP | **Confirmed capability** (digital ticket deferred) | PW-11; UC-P-09; FS-011; Q-018 | Loading; reference unavailable; generic failure | Card, Badge, Button, Toast | HF-06 |
| SCR-009 | Guest booking lookup | IA-06 | JY-05 | Proposed MVP | **Confirmed capability** / mechanism `Blocked — Q-030` | PW-08, PW-12; UC-P-03; FS-001, FS-012 | Validation error; not found (opaque); error/retry | Form, Input, Button, Alert | — |
| SCR-010 | Booking detail ("ticket management" equivalent) | IA-06 | JY-03 | Proposed MVP | **Confirmed capability** | PW-12; UC-P-13; FS-012; Q-021 | Loading; not found; access denied; error | Card, Tabs, Badge, Table, Button | HF-07 |
| SCR-011 | Cancellation confirmation | IA-07 | JY-04 | Proposed MVP | **Confirmed capability** / effects `Blocked — Q-026` | PW-14; UC-P-14; FS-013 | Confirm dialog; failure; unknown effects | AlertDialog, Alert, Button, Toast | — |
| SCR-012 | Sign-in | IA-08 | JY-02 | Proposed MVP model; flow `Candidate` | `Candidate` mechanics | PW-02; UC-P-02; FS-003; ADR-0007 Proposed | Validation; failed auth (generic); pending | Form, Input, Button, Alert | — |
| SCR-013 | Registration | IA-08 | JY-07 | Proposed MVP | `Candidate` | PW-01; UC-P-01; FS-003; Q-031 | Validation; conflict; pending | Form, Input, Checkbox, Button | — |
| SCR-014 | Passenger account landing | IA-08 | JY-02, JY-03 | Proposed MVP model | **Confirmed model**; layout Draft | FS-002, FS-012 | Loading; empty bookings; error | Card, Tabs, Table, Button | — |
| SCR-015 | Profile management | IA-09 | JY-08 | Post-MVP candidate | `Deferred` | PW-03; UC-P-01; FS-005; Q-031 | Not designed | Form, Card, Button | — |
| SCR-016 | Booking history | IA-10 | JY-09 | Post-MVP candidate | `Candidate` | PW-13; FS-014; Q-021 | Not designed | Table, Pagination, Card | — |

Digital ticket confirmation, ticket status visibility and status notifications remain
Future Enhancement exclusions (FS-016–FS-018, Q-018). No ticket artefact is invented
to satisfy the phrase "ticket management".

## 4. Candidate staff screens

Every row is `Candidate`. No staff duty, permission, scope or dashboard metric is
approved (A-028, A-031, A-040; Q-016, Q-020, Q-021, Q-029).

| ID | Screen | IA node | Journey | Band | Sources | Proposed structural content | Status |
| -- | ------ | ------- | ------- | ---- | ------- | -------------------------- | ------ |
| SCR-020 | Operator sign-in | IA-11 | JY-O-01 | Post-MVP candidate | OW-01; UC-O-01; FS-026; ADR-0007 Proposed | Separate staff sign-in; no passenger session reuse | `Candidate` |
| SCR-021 | Operator dashboard landing | IA-11 | JY-O-02 | Post-MVP candidate | OW-02; UC-O-02; FS-026 | Scoped module entry points only | `Candidate`; layout HF-08 |
| SCR-022 | Operational data list / form | IA-12 | JY-O-03 | Future Enhancement candidate | OW-03–OW-09; UC-O-03–UC-O-09; FS-027 | Placeholder tables/forms; no train, station, route, schedule, coach, seat or fare claim | `Candidate`; Q-013/Q-014 |
| SCR-023 | Operational booking management | IA-13 | JY-O-04 | Future Enhancement candidate | OW-10; UC-O-10; FS-028 | Scope-filtered list; unscoped list not offered | `Candidate`; Q-016/Q-028 |
| SCR-024 | Operator monitoring | IA-14 | JY-O-05 | Future Enhancement candidate | OW-11; UC-O-11; FS-029 | No metric value or target shown | `Candidate`; Q-020 |
| SCR-025 | Admin sign-in | IA-15 | JY-A-01 | Post-MVP candidate | AW-01; UC-A-01; FS-030; ADR-0007 Proposed | Separate staff sign-in | `Candidate` |
| SCR-026 | Admin dashboard landing | IA-15 | JY-A-02 | Post-MVP candidate | AW-02; UC-A-02; FS-030 | Governance-only entry points; not a universal data view | `Candidate`; layout HF-08 |
| SCR-027 | Admin governance | IA-16 | JY-A-03 | Future Enhancement candidate | AW-03–AW-07; UC-A-03–UC-A-07; FS-031 | Account/role/configuration placeholders; no final model | `Candidate`; Q-021/Q-029 |
| SCR-028 | Admin oversight and reporting | IA-17 | JY-A-04 | Future Enhancement candidate | AW-08–AW-10; UC-A-08–UC-A-10; FS-032, FS-033 | Definitions only; no baseline, target or data source | `Candidate`; Q-020 |
| SCR-029 | Cross-role hand-off screen | IA-18 | JY-X-01 | **Excluded** | WF-D-07; PERM-X-01–PERM-X-03; FS-034 | None — hypothesis only | Not designed; Q-022/Q-028 |

## 5. System and feedback screens

| ID | Screen | IA node | Band | Purpose | shadcn/ui | Status |
| -- | ------ | ------- | ---- | ------- | --------- | ------ |
| SCR-017 | Access denied | IA-19 | Proposed MVP | Generic 403 treatment without revealing resource existence | Alert, Button | Draft proposal |
| SCR-018 | Not found / opaque resource | IA-19 | Proposed MVP | Safe 404 treatment for booking references | Alert, Button | Draft proposal |
| SCR-019 | Generic error / retry | IA-19 | Proposed MVP | Safe 500 or dependency failure with correlation reference | Alert, Button, Toast | Draft; ADR-0011 |

## 6. Dashboard layouts

The three requested dashboard experiences are planned at a **structural** level only.
Passenger account landing is a proposed MVP screen; both staff dashboards are
candidate layouts with no approved content.

### 6.1 Passenger account landing (SCR-014)

```text
+---------------------------------------------------------------+
| Header: RailwayGO | Search | My bookings | Sign out            |
+---------------------------+-----------------------------------+
| Bookings summary (card)   | Primary task (card)               |
| - current bookings list   | - Search / Book entry             |
| - empty state guidance    | - Guest lookup entry              |
+---------------------------+-----------------------------------+
| Recent booking detail teaser | Help/context (no claims)      |
+---------------------------------------------------------------+
```

Data shown: only confirmed booking capability content (FS-012). No fare, status or
schedule promise; no notification count (FS-018 excluded). Ownership boundary is
unresolved (Q-021/Q-030).

### 6.2 Operator dashboard (SCR-021) — `Candidate`

```text
+---------------------------------------------------------------+
| Header: Operator workspace (candidate) | Sign out              |
+-------------------+-------------------------------------------+
| Scope indicator   | Module cards (only if permission approved) |
| (dimensions TBD)  | - Operational data [placeholder]           |
| Q-036             | - Operational bookings [scoped]            |
|                   | - Monitoring [no data source]              |
+-------------------+-------------------------------------------+
```

The scope indicator is a structural placeholder: dimensions are unresolved (Q-036)
and no scope is granted. Unscoped lists are never offered
([security architecture](../architecture/security-architecture.md#7-operator-scope-enforcement)).

### 6.3 Admin dashboard (SCR-026) — `Candidate`

```text
+---------------------------------------------------------------+
| Header: Admin workspace (candidate) | Sign out                  |
+-------------------+-------------------------------------------+
| Governance cards  | Oversight cards                            |
| - accounts [cand] | - payment/booking monitoring [candidate]    |
| - roles [cand]    | - reporting definitions only                |
| - config [cand]   |   (no baseline/source — Q-020)              |
+-------------------+-------------------------------------------+
```

Admin is **not** a universal data view and has no in-product approval authority over
stages, slices or releases (AC-004, Q-001). PERM-A-07 remains a hypothesis only.

## 7. Coverage checks

| Check | Result |
| ----- | ------ |
| Proposed MVP Must Have features with at least one screen | FS-001, FS-002, FS-006–FS-013, FS-019 → SCR-001–SCR-012, SCR-014 |
| Should Have payment features represented | FS-020–FS-025 → SCR-007 (outcome representation); backend items have no screen |
| Post-MVP / Future features represented but not designed | FS-004, FS-005, FS-014–FS-018, FS-026–FS-034 → candidate/excluded rows |
| Three role-specific experiences | Passenger SCR-001–SCR-016; Operator SCR-020–SCR-024; Admin SCR-025–SCR-028 |
| Requested passenger steps | Search SCR-001/002; details SCR-003; seat SCR-003; passenger info SCR-004; payment initiation SCR-006; confirmation SCR-008; management SCR-010/011 |
| No unapproved feature implemented | Confirm — documentation only |

## 8. Approval request

The project owner is asked to approve or reject D-061 as **Draft screen inventory
analysis**. Approval as analysis does not approve a screen, route, field, dashboard
module or staff permission. Resolve
[Q-004, Q-007, Q-013, Q-014, Q-016–Q-021, Q-026, Q-027, Q-030–Q-034, Q-036, Q-039–Q-042](../foundation/open-questions.md)
before promoting any screen to a design baseline. See
[SR-004](../stages/04-design/SR-004.md#9-approval-request).
