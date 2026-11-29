# Information Architecture

Status: **Draft** (D-060, Stage 4 — UX & Interaction Design). Proposed structure only;
no route, permission, navigation rule or screen is approved.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This document proposes the information architecture (IA) and navigation structure for
RailwayGO's Next.js application. It organises content and tasks into role-separated
areas using only confirmed capability scope and the approved **candidate** workflow
analysis. It does not implement routes, create files or grant access.

Stage 4 entry is on **Hold** because Stage 3 has not started and Q-004/Q-007 remain
open ([SR-004](../stages/04-design/SR-004.md#1-previous-deliverable-review-mandatory--rule-10)).
Stage 2 frontend boundaries are themselves Proposed
([ADR-0006](../decisions/ADR-0006-frontend-architecture.md)).

## 2. IA principles

| ID | Principle | Basis |
| -- | --------- | ----- |
| IA-P-01 | Guest booking is reachable without an account | Q-024, A-042, FS-001 |
| IA-P-02 | Passenger, Operator and Admin areas are separated at the entry point | SC-004; Q-021; ADR-0008 |
| IA-P-03 | No area is visible to a role that lacks an approved permission | A-031, A-040; Q-029 |
| IA-P-04 | Transparency content is limited to seat availability and selected-seat state | Q-015; A-025 |
| IA-P-05 | Unconfirmed data areas are represented as placeholders, never as facts | Q-013, Q-014, Q-020 |
| IA-P-06 | Staff governance and monitoring areas are candidate-only | A-028; Q-016 |
| IA-P-07 | Payment outcome information is a continuation point, not an authority | ADR-0009; Q-027/Q-034 |
| IA-P-08 | Path names are proposals and are not committed routes | Q-002, Q-011; Stage 3 |

## 3. Proposed information structure

```mermaid
flowchart TB
    ROOT[RailwayGO web application] --> PUBLIC[Public / guest area]
    ROOT --> ACCOUNT[Passenger account area]
    ROOT --> STAFF[Candidate staff areas]
    ROOT --> SYSTEM[System feedback and states]

    PUBLIC --> P1[Search entry]
    PUBLIC --> P2[Search results]
    PUBLIC --> P3[Journey and seat detail]
    PUBLIC --> P4[Guest booking and passenger details]
    PUBLIC --> P5[Payment hand-off and outcome]
    PUBLIC --> P6[Guest booking retrieval]

    ACCOUNT --> A1[Account landing]
    ACCOUNT --> A2[Own bookings]
    ACCOUNT --> A3[Profile — Post-MVP candidate]
    ACCOUNT --> A4[Booking history — Post-MVP candidate]

    STAFF --> O[Operator area — candidate]
    STAFF --> AD[Admin area — candidate]
    O --> O1[Dashboard landing]
    O --> O2[Operational data — placeholder]
    O --> O3[Operational bookings — scoped placeholder]
    O --> O4[Monitoring — no data source]
    AD --> AD1[Dashboard landing]
    AD --> AD2[Governance — candidate]
    AD --> AD3[Oversight and reporting — no baseline]

    SYSTEM --> S1[Loading / empty / error states]
    SYSTEM --> S2[Authentication and access states]
```

## 4. IA node register

| ID | Area / node | Audience | Band | Source | Status |
| -- | ----------- | -------- | ---- | ------ | ------ |
| IA-01 | Public / guest root | Passenger (guest) | Proposed MVP | [PW-04, PW-08](../workflows/passenger-workflows.md); FS-001 | Draft proposal |
| IA-02 | Search entry and results | Passenger | Proposed MVP | PW-04; [UC-P-04](../use-cases/use-case-traceability.md); FS-006 | `Blocked — Q-013/Q-033` criteria |
| IA-03 | Journey and seat detail | Passenger | Proposed MVP | PW-06, PW-07; UC-P-05–UC-P-07; FS-007–FS-009 | `Blocked — Q-014/Q-025` states |
| IA-04 | Booking and passenger details | Passenger (guest/registered) | Proposed MVP | PW-08, PW-09; UC-P-08, UC-P-09; FS-010, FS-011 | `Blocked — Q-030/Q-031` fields |
| IA-05 | Payment hand-off and outcome | Passenger | Proposed MVP | PW-10; UC-P-10–UC-P-12; FS-019, FS-020 | `Blocked — Q-017/Q-027/Q-034` |
| IA-06 | Booking view and retrieval | Passenger | Proposed MVP | PW-12; UC-P-13; FS-012 | `Blocked — Q-021/Q-030` |
| IA-07 | Cancellation | Passenger | Proposed MVP | PW-14; UC-P-14; FS-013 | `Blocked — Q-026` |
| IA-08 | Passenger account root | Passenger (registered) | Proposed MVP model | PW-02; UC-P-02; FS-002 | `Candidate` mechanics (FS-003) |
| IA-09 | Profile management | Passenger | Post-MVP candidate | PW-03; UC-P-01; FS-005 | `Deferred`; Q-031 |
| IA-10 | Booking history | Passenger | Post-MVP candidate | PW-13; FS-014 | `Candidate`; Q-021 |
| IA-11 | Operator area root and dashboard | Operator | Post-MVP candidate | OW-01, OW-02; UC-O-01, UC-O-02; FS-026 | `Candidate`; Q-016/Q-021 |
| IA-12 | Operational data maintenance | Operator | Future Enhancement candidate | OW-03–OW-09; UC-O-03–UC-O-09; FS-027 | `Candidate`; Q-013/Q-014 |
| IA-13 | Operational booking management | Operator | Future Enhancement candidate | OW-10; UC-O-10; FS-028 | `Candidate`; Q-016/Q-028 |
| IA-14 | Operator monitoring | Operator | Future Enhancement candidate | OW-11; UC-O-11; FS-029 | `Candidate`; Q-020 |
| IA-15 | Admin area root and dashboard | Admin | Post-MVP candidate | AW-01, AW-02; UC-A-01, UC-A-02; FS-030 | `Candidate`; Q-016/Q-021 |
| IA-16 | Admin governance | Admin | Future Enhancement candidate | AW-03–AW-07; UC-A-03–UC-A-07; FS-031 | `Candidate`; Q-021/Q-029 |
| IA-17 | Admin oversight and reporting | Admin | Future Enhancement candidate | AW-08–AW-10; UC-A-08–UC-A-10; FS-032, FS-033 | `Candidate`; Q-020 |
| IA-18 | Cross-role hand-off area | None | Excluded | WF-D-07; PERM-X-01–PERM-X-03; FS-034 | `Hypothesis` only; Q-022/Q-028 |
| IA-19 | System feedback and access states | All | Proposed MVP | ADR-0011; security architecture | Draft proposal |

## 5. Navigation structure

### 5.1 Global navigation

| ID | Navigation item | Visible to | Band | Rule |
| -- | --------------- | ---------- | ---- | ---- |
| NAV-01 | Search / Book | Guest and registered Passenger | Proposed MVP | Primary task; entry to JY-01 |
| NAV-02 | My bookings | Registered Passenger | Proposed MVP model | Ownership boundary unresolved (Q-021/Q-030) |
| NAV-03 | Guest booking lookup | Guest | Proposed MVP | Retrieval mechanism unresolved (Q-030) |
| NAV-04 | Sign in | Passenger, Operator, Admin | Proposed MVP / candidate | Better Auth surface; integration Proposed (ADR-0007) |
| NAV-05 | Account / profile | Registered Passenger | Post-MVP candidate | FS-005; not visible by default |
| NAV-06 | Operator workspace | Operator | Post-MVP candidate | Hidden unless permission approved (Q-029) |
| NAV-07 | Admin workspace | Admin | Post-MVP candidate | Hidden unless permission approved (Q-029) |
| NAV-08 | Help / status content | All | Not proposed | No content source confirmed; do not invent |

No "switch role", "act as passenger" or "approve release" navigation is designed
(PERM-X-03, FS-036, Q-001, Q-022).

### 5.2 Local navigation

| Area | Local structure | Status |
| ---- | --------------- | ------ |
| Public booking flow | Linear step sequence: search → result → seat → details → payment → outcome | Draft; step fields blocked |
| Passenger account | Bookings list → booking detail → cancellation | Draft; ownership blocked |
| Operator workspace | Dashboard → scoped modules (data, bookings, monitoring) | Candidate; no module approved |
| Admin workspace | Dashboard → governance, oversight, reporting | Candidate; no module approved |

### 5.3 Proposed path structure

Path names below describe **information grouping only**; they are not committed
routes and must not be created as files. Final routing is Stage 3/4 work after the
data and contract baselines are approved.

| Proposed path pattern | IA node | Status |
| --------------------- | ------- | ------ |
| `/` | IA-01 public root | Draft proposal |
| `/search` | IA-02 search entry and results | Draft proposal; criteria open |
| `/journeys/[reference]` | IA-03 detail and seats | Draft proposal; identifier source open |
| `/booking/new` | IA-04 booking details | Draft proposal |
| `/payment/[reference]` | IA-05 payment hand-off/outcome | Draft proposal; gateway fields open |
| `/booking/[reference]` | IA-06 booking view | Draft proposal; ownership open |
| `/booking/[reference]/cancel` | IA-07 cancellation | Draft proposal; effects open |
| `/guest/lookup` | IA-06 guest retrieval | Draft proposal; mechanism open |
| `/account` | IA-08 account root | Candidate |
| `/account/bookings` | IA-10 history | Post-MVP candidate |
| `/operator` and children | IA-11–IA-14 | Candidate; no duty approved |
| `/admin` and children | IA-15–IA-17 | Candidate; no duty approved |

## 6. Navigation and authorisation relationship

```mermaid
flowchart TD
    N[User requests navigation item] --> AUTH{Authenticated or approved guest path?}
    AUTH -- no --> GUEST[Only public booking + guest lookup available]
    AUTH -- yes --> PERM{Permission approved for item?}
    PERM -- no --> HIDE[Item not offered / denied]
    PERM -- yes --> SCOPE{Scope or ownership gate passes?}
    SCOPE -- no --> DENY[Denied — no cross-scope view]
    SCOPE -- yes --> SHOW[Item rendered]
```

This mirrors the deny-by-default model in
[ADR-0008](../decisions/ADR-0008-rbac-and-operational-scope.md) and the Operator scope
enforcement in
[security architecture](../architecture/security-architecture.md#7-operator-scope-enforcement).
Navigation visibility is a presentation of an approved server decision; the client is
never the authority. No permission is granted by appearing in this IA.

## 7. Breadcrumbs and wayfinding

- Public booking flow uses a linear progress indicator; labels are task names, not
  railway status claims.
- Booking detail and cancellation use breadcrumbs back to the booking list or guest
  lookup entry, depending on the confirmed retrieval mechanism (Q-030).
- Staff areas use area-level breadcrumbs only if the corresponding permission is
  approved; no unconfirmed module is named as a destination.
- Search results keep the submitted criteria visible so passengers can re-enter the
  flow; criteria fields are placeholders pending Q-013/Q-033.

## 8. Relationship to other design documents

| This document supplies | Consumer |
| ---------------------- | -------- |
| IA nodes and areas | [Page inventory](page-inventory.md) screen grouping |
| Navigation items and visibility rules | [Component guidelines](component-guidelines.md) navigation component rules |
| Area-level structure | [Wireframe requirements](wireframe-requirements.md) layout regions |
| Journey entry points | [User journeys](user-journeys.md) |

## 9. Approval request

The project owner is asked to approve or reject D-060 as **Draft IA analysis**.
Approval as analysis does not approve a path, navigation item, permission, staff
module or screen. Resolve
[Q-002, Q-004, Q-007, Q-013, Q-014, Q-016, Q-020, Q-021, Q-026, Q-027, Q-030, Q-031, Q-033, Q-034, Q-039, Q-040](../foundation/open-questions.md)
before promoting any node to a design or contract baseline. See
[SR-004](../stages/04-design/SR-004.md#9-approval-request).
