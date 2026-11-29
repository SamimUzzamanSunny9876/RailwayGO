# User Journeys

Status: **Draft** (D-059, Stage 4 — UX & Interaction Design). Proposed design analysis
only. No journey, screen, permission, requirement or feature is approved.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This document translates the passenger capability scope, the approved **candidate**
workflow analysis and the Draft use cases into proposed user journeys for RailwayGO.
It is design planning for Next.js, shadcn/ui and Tailwind CSS; it does not implement
anything.

**There is no approved requirements baseline.** The requirements
([SRS](../requirements/srs.md), [traceability](../requirements/requirements-traceability.md))
and [use cases](../use-cases/README.md) are Draft, and the workflow documents are
approved only as candidate analysis under APR-005. Consequently every journey below is
a **proposal for review**, even when its underlying capability is owner-confirmed. See
[SR-002](../stages/01-requirements/SR-002.md) and
[SR-004](../stages/04-design/SR-004.md#1-previous-deliverable-review-mandatory--rule-10).

Fixed frontend technologies: Next.js, TypeScript, shadcn/ui and Tailwind CSS
([AGENTS.md §4](../../AGENTS.md#4-owner-supplied-project-specifications)). shadcn/ui is
the primary component library. No additional frontend library is assumed
(Q-042).

## 2. Evidence and limits

| Input | What it permits | Limit |
| ----- | --------------- | ----- |
| [Q-003](../foundation/open-questions.md) | Search, book, view, cancel, seat selection and SSLCommerz payment are the confirmed capability scope | Details and fields remain open |
| [Q-015](../foundation/open-questions.md) | Transparency means seat availability and selected-seat state | Fare, status and schedule clarity were **not** selected |
| [Q-024](../foundation/open-questions.md) / [A-042](../foundation/assumptions.md) | Guest booking and registered accounts are both in first-release scope | Fields, credential policy and linking open (Q-030–Q-032) |
| [Passenger workflows](../workflows/passenger-workflows.md) (PW-01–PW-15) | Candidate step sequences | Candidate analysis only; no feature approved (Q-029) |
| [Operator workflows](../workflows/operator-workflows.md) / [Admin workflows](../workflows/admin-workflows.md) | Candidate staff step sequences | No Admin or Operator duty confirmed (A-028) |
| [Use-case traceability](../use-cases/use-case-traceability.md) (UC-P/O/A/S) | Draft use-case IDs for trace links | Draft; criteria often `Blocked — Q-xxx` |
| [Feature register](../product/feature-prioritization.md) (FS-001–FS-037) | Proposed release bands and MoSCoW labels | Not an approved scope baseline (Q-035) |
| [Role-permission matrix](../workflows/role-permission-matrix.md) | Candidate access areas | Grants no final permission (Q-021, Q-029) |
| [Q-021, Q-022, Q-028](../foundation/open-questions.md) | Role separation constraints | No cross-role boundary or hand-off is confirmed |

No railway operator, route, zone, class, schedule, fare, inventory source, payment
method, fee, refund rule, notification provider or quality target was added from
outside these sources (Rule 5).

## 3. Journey status vocabulary

| Label | Meaning |
| ----- | ------- |
| **Confirmed capability** | Owner-confirmed scope; the *journey detail* is still a Draft proposal. |
| `Candidate` | Derived from candidate workflow / Draft use case; no approval. |
| `Blocked — Q-xxx` | Cannot be designed concretely until the named question is answered. |
| `Hypothesis — excluded` | Cross-role idea retained for visibility only; not a journey to build. |

## 4. Journey index

| ID | Journey | Primary role | Band | Underlying capability | Status |
| -- | ------- | ------------ | ---- | --------------------- | ------ |
| JY-01 | Guest search-to-payment booking | Passenger (guest) | Proposed MVP | Confirmed capability | Draft proposal; details blocked |
| JY-02 | Registered passenger booking | Passenger | Proposed MVP | **Confirmed (model)** / `Candidate` mechanics | Draft proposal; FS-003 candidate |
| JY-03 | View own booking | Passenger | Proposed MVP | **Confirmed capability** | Draft proposal; boundary Q-021/Q-030 |
| JY-04 | Cancel own booking | Passenger | Proposed MVP | **Confirmed capability** | `Blocked — Q-026` effects |
| JY-05 | Retrieve a guest booking | Passenger (guest) | Proposed MVP | **Confirmed (capability)** | `Blocked — Q-030` |
| JY-06 | Continue after a payment outcome | Passenger / integration | Proposed MVP | `Candidate` outcomes | `Blocked — Q-027`, Q-034 |
| JY-07 | Register an account | Passenger | Proposed MVP | `Candidate` | `Blocked — Q-031`, Q-005 |
| JY-08 | Manage own profile | Passenger | Post-MVP candidate | `Deferred` | `Blocked — Q-031` |
| JY-09 | View booking history | Passenger | Post-MVP candidate | `Candidate` | `Blocked — Q-021` |
| JY-O-01 | Operator sign-in | Operator | Post-MVP candidate | `Candidate` | `Blocked — Q-016`, Q-021 |
| JY-O-02 | Operator dashboard landing | Operator | Post-MVP candidate | `Candidate` | `Blocked — Q-016` |
| JY-O-03 | Maintain operational data | Operator | Future Enhancement candidate | `Candidate` | `Blocked — Q-013`, Q-014 |
| JY-O-04 | Manage operational bookings | Operator | Future Enhancement candidate | `Candidate` | `Blocked — Q-016`, Q-028 |
| JY-O-05 | Monitor trains and bookings | Operator | Future Enhancement candidate | `Candidate` | `Blocked — Q-020` |
| JY-A-01 | Admin sign-in | Admin | Post-MVP candidate | `Candidate` | `Blocked — Q-016`, Q-021 |
| JY-A-02 | Admin dashboard landing | Admin | Post-MVP candidate | `Candidate` | `Blocked — Q-016` |
| JY-A-03 | Governance: accounts, roles, configuration | Admin | Future Enhancement candidate | `Candidate` | `Blocked — Q-021`, Q-029 |
| JY-A-04 | Oversight, monitoring and reporting | Admin | Future Enhancement candidate | `Candidate` | `Blocked — Q-020` |
| JY-X-01 | Assisted booking / escalation / delegation | Cross-role | **Excluded** | `Hypothesis` | Q-022, Q-028 — not designed |

## 5. Proposed MVP passenger journeys

### 5.1 JY-01 — Guest search-to-payment booking

Confirmed capability; every detail remains a Draft proposal. Sources:
[PW-04, PW-06–PW-10](../workflows/passenger-workflows.md),
[UC-P-04–UC-P-10](../use-cases/use-case-traceability.md),
[FS-001, FS-006–FS-011, FS-019](../product/feature-prioritization.md#3-feature-register).

```mermaid
flowchart TD
    S[Start: passenger wants a journey] --> SEARCH[Enter search criteria<br/>criteria undecided — Q-013/Q-033]
    SEARCH --> RESULTS[Review search results<br/>FS-006]
    RESULTS --> AVAIL[View seat availability<br/>FS-007 — Q-014/Q-025]
    AVAIL --> PICK[Select a seat and view selected-seat state<br/>FS-008, FS-009]
    PICK --> DETAILS[Submit passenger information<br/>FS-010 — Q-030]
    DETAILS --> REVIEW[Review booking summary]
    REVIEW --> PAY[Initiate SSLCommerz hand-off<br/>FS-019 — Q-017/Q-034]
    PAY --> OUTCOME{Returned outcome<br/>candidate only — Q-027}
    OUTCOME -- success --> CONF[Show booking confirmation<br/>FS-011 — digital ticket deferred Q-018]
    OUTCOME -- failed / cancelled / pending --> RECOVER[Show safe outcome representation<br/>FS-020 — no effect asserted]
    CONF --> VIEW[View booking<br/>FS-012]
    RECOVER --> VIEW
```

Design limits:

- No search field list, journey attribute or data source is asserted; the search
  surface is a placeholder pending [Q-013/Q-033](../foundation/open-questions.md).
- No seat state vocabulary or hold rule is asserted; the selected-seat display
  follows the confirmed transparency scope (Q-015) only.
- Payment outcome screens represent the four candidate states
  ([A-037](../foundation/assumptions.md)) without claiming booking effects.

### 5.2 JY-02 — Registered passenger booking

Sources: [PW-01, PW-02](../workflows/passenger-workflows.md),
[UC-P-01, UC-P-02](../use-cases/use-case-traceability.md),
[FS-002, FS-003](../product/feature-prioritization.md#3-feature-register).

```mermaid
flowchart LR
    A[Registered passenger] --> B[Sign in through Better Auth surface<br/>model confirmed; mechanics not approved]
    B --> C{Session valid?}
    C -- no --> D[Generic authentication failure]
    C -- yes --> E[Same core booking journey as JY-01]
    E --> F[Booking associated with account<br/>ownership boundary Q-021]
```

Sign-in is a `Candidate` feature (FS-003). Better Auth is an owner-added stack
component; its integration pattern is a Proposed ADR
([ADR-0007](../decisions/ADR-0007-better-auth-integration.md)), not an approved
design. No registration field or credential policy is assumed (Q-031).

### 5.3 JY-03 / JY-04 / JY-05 — Booking management

| Journey | Proposed start | Proposed end | Blocking detail |
| ------- | -------------- | ------------ | --------------- |
| JY-03 View own booking | Passenger opens booking area or follows a confirmation link | Booking detail with confirmed status and seat information | "Own" boundary unresolved (Q-021, Q-030) |
| JY-04 Cancel own booking | Booking detail | Cancellation outcome representation | Effects, window, fee and refund link unresolved (Q-026) |
| JY-05 Retrieve guest booking | Guest supplies a retrieval reference | Matching booking detail | Required fields and retrieval mechanism unresolved (Q-030) |

The user requested "ticket management". In this repository, **digital ticket
confirmation is a Future Enhancement** (FS-016, Q-018). The design therefore treats
"ticket management" as *booking view/cancel* (FS-012, FS-013, PW-12, PW-14) and does
not invent a ticket artefact.

### 5.4 JY-06 — Continuation after a payment outcome

Sources: [PW-10](../workflows/passenger-workflows.md),
[UC-P-11, UC-P-12, UC-S-01–UC-S-04](../use-cases/use-case-traceability.md),
[FS-020–FS-025](../product/feature-prioritization.md#3-feature-register).

| Candidate outcome | Interface representation | Business effect |
| ----------------- | ------------------------ | --------------- |
| Success | Confirmation panel with booking reference | Not asserted — Q-027 |
| Failed | Safe failure panel with retry entry point | Not asserted — Q-027 |
| Cancelled | Cancelled-state panel | Not asserted — Q-027 |
| Pending | Pending-state panel with revisit guidance | Not asserted — Q-027 |

Verification, IPN, duplicate prevention and synchronisation are backend concerns
owned by [ADR-0009](../decisions/ADR-0009-sslcommerz-payment-module.md) and
[payment architecture](../architecture/payment-architecture.md). The UI never treats
a browser-returned value as authoritative.

## 6. Candidate staff journeys

All journeys in this section are `Candidate`. No Admin or Operator duty is confirmed
(A-028), no boundary is confirmed (Q-021) and no permission is final (Q-029). They
are included so the requested role-specific interfaces are planned structurally,
**not** so they may be built.

| ID | Candidate journey | Source | Structural design consequence |
| -- | ----------------- | ------ | ------------------------------ |
| JY-O-01 | Operator sign-in | [OW-01](../workflows/operator-workflows.md), UC-O-01 | Separate staff entry; no shared passenger session |
| JY-O-02 | Operator dashboard landing | [OW-02](../workflows/operator-workflows.md), UC-O-02 | Landing page with scope-filtered modules only |
| JY-O-03 | Operational data maintenance | OW-03–OW-09, UC-O-03–UC-O-09 | Placeholder tables/forms; no data authority (Q-013/Q-014) |
| JY-O-04 | Operational booking management | [OW-10](../workflows/operator-workflows.md), UC-O-10 | Scope predicate required before any list renders (ADR-0008) |
| JY-O-05 | Train and booking monitoring | OW-11, UC-O-11 | No metric source claimed (Q-020) |
| JY-A-01 | Admin sign-in | [AW-01](../workflows/admin-workflows.md), UC-A-01 | Separate staff entry; Better Auth integration unapproved |
| JY-A-02 | Admin dashboard landing | [AW-02](../workflows/admin-workflows.md), UC-A-02 | Governance-only landing; not a universal data view |
| JY-A-03 | Account, role and configuration governance | AW-03–AW-07, UC-A-03–UC-A-07 | No final permission model (Q-021, Q-029) |
| JY-A-04 | Oversight, monitoring and reporting | AW-08–AW-10, UC-A-08–UC-A-10 | Definitions only; no baseline or source (Q-020) |

Cross-role hand-offs appear only as the labelled hypothesis JY-X-01
([Q-022, Q-028](../foundation/open-questions.md)); no interface is designed for
assisted booking, escalation or delegation. [AC-004](../requirements/acceptance-criteria.md)
and [Q-001](../foundation/open-questions.md) keep stage, slice and release approval
outside the in-product Admin role.

## 7. Journey-to-source traceability

| Journey | Workflow | Use case | Feature | Acceptance criteria status |
| ------- | -------- | -------- | ------- | -------------------------- |
| JY-01 | PW-04, PW-06–PW-10 | UC-P-04–UC-P-10 | FS-001, FS-006–FS-011, FS-019 | Draft; several `Blocked — Q-xxx` |
| JY-02 | PW-01, PW-02 | UC-P-01, UC-P-02 | FS-002, FS-003 | Draft; `Candidate` |
| JY-03 | PW-12 | UC-P-13 | FS-012 | Draft; boundary blocked |
| JY-04 | PW-14 | UC-P-14 | FS-013 | Draft; effects blocked Q-026 |
| JY-05 | PW-08, PW-12 | UC-P-03, UC-P-13 | FS-001, FS-012 | Draft; blocked Q-030 |
| JY-06 | PW-10 | UC-P-11, UC-P-12, UC-S-01–UC-S-04 | FS-020–FS-025 | Draft; blocked Q-027/Q-034 |
| JY-O-* | OW-01–OW-11 | UC-O-01–UC-O-11 | FS-026–FS-029 | Draft; all `Candidate` |
| JY-A-* | AW-01–AW-10 | UC-A-01–UC-A-10 | FS-030–FS-033, FS-036 | Draft; all `Candidate`/constraint |

The canonical traceability source for requirements → workflows → use cases → criteria
is [use-case traceability](../use-cases/use-case-traceability.md); this table is a
design navigation aid and does not replace it.

## 8. Design implications

- **Guest-first:** JY-01 and JY-05 must not require a registered account; both models
  are in scope (A-042).
- **Role separation:** passenger, Operator and Admin areas have distinct entry points;
  no role is a superset of another ([ADR-0008](../decisions/ADR-0008-rbac-and-operational-scope.md)).
- **Unconfirmed data:** screens display only confirmed transparency content — seat
  availability and selected-seat state (Q-015). No fare, schedule clarity or status
  promise is designed.
- **Untrusted outcomes:** return-from-gateway screens never assert success on URL
  state alone ([security architecture](../architecture/security-architecture.md#8-data-and-application-security-controls)).
- **No implementation:** these journeys feed [page inventory](page-inventory.md) and
  [wireframe requirements](wireframe-requirements.md) only.

## 9. Approval request

The project owner is asked to approve or reject D-059 as **Draft design analysis**.
Approval as analysis would not approve any journey as a feature, grant any permission,
or authorize frontend code. Resolve
[Q-004, Q-007, Q-013, Q-020, Q-026, Q-027, Q-030–Q-034, Q-039–Q-042](../foundation/open-questions.md)
before promoting any journey to a design baseline. See
[SR-004](../stages/04-design/SR-004.md#9-approval-request).
