# Wireframe Requirements

Status: **Draft** (D-064, Stage 4 — UX & Interaction Design). Proposed layout and
state requirements only. No wireframe, Figma file, route or component is produced.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-12-05

## 1. Purpose and status

This document specifies what each low-fidelity wireframe must communicate, the
responsive behaviour to annotate, and the loading/empty/error states to design. It
also identifies screens that should receive high-fidelity Figma designs once the
owner supplies brand direction and resolves the blocking questions.

Wireframes are **low-fidelity, grayscale and annotation-driven**. They are not visual
design, not approved screens and not implementation. Screen IDs come from
[page inventory](page-inventory.md); areas from
[information architecture](information-architecture.md); components from
[component guidelines](component-guidelines.md).

## 2. Wireframe conventions

| ID | Convention |
| -- | ---------- |
| WR-C-01 | Use grayscale blocks and labels; no brand colour, logo or typeface until Q-004 is answered. |
| WR-C-02 | Annotate data placeholders as `TBD — Q-xxx` instead of inventing values. |
| WR-C-03 | Show every state named in the [state catalogue](#7-state-catalogue) for the screen. |
| WR-C-04 | Identify the shadcn/ui component for each interactive block; no custom control unless justified. |
| WR-C-05 | Annotate keyboard order and visible focus locations. |
| WR-C-06 | Annotate responsive behaviour for each region: wide, medium and narrow. |
| WR-C-07 | Mark unapproved staff areas `Candidate` on the wireframe itself. |
| WR-C-08 | Never annotate a permission, fee, schedule, refund or gateway rule as fact. |
| WR-C-09 | Show where a correlation reference may appear on error states (ADR-0011). |
| WR-C-10 | Do not annotate a numeric target, breakpoint value or timing target; Q-007/Q-040 open. |

## 3. Layout primitives

```mermaid
flowchart TB
    L[Screen layout] --> H[Header / global nav]
    L --> M[Main content region]
    L --> F[Footer / legal context — no claims]
    M --> M1[Task progress or breadcrumb]
    M --> M2[Primary content card or table]
    M --> M3[Secondary context card]
    M --> M4[Feedback region<br/>alert / toast / empty / loading]
    H --> H1[Area label<br/>Passenger / Operator candidate / Admin candidate]
```

## 4. Responsive design requirements

| ID | Requirement | Status |
| -- | ----------- | ------ |
| WR-R-01 | Mobile-first layout: narrow view is the baseline annotation | Draft proposal; A-017 audience |
| WR-R-02 | Breakpoint values are not asserted; Tailwind defaults are a planning default only | Q-040 |
| WR-R-03 | Global navigation collapses on narrow viewports; primary task remains reachable | Draft proposal |
| WR-R-04 | Tables become stacked cards on narrow viewports; no horizontal-only table | Draft proposal |
| WR-R-05 | Seat-selection surface exposes one seat at a time with clear selected state | Draft; Q-025 rule open |
| WR-R-06 | Dialogs and alert dialogs fit narrow viewports and keep focus management | Draft proposal |
| WR-R-07 | Touch targets use accessible defaults; numeric size target open | Q-007, Q-040 |
| WR-R-08 | Text reflows without horizontal scroll; no information only in animation | Draft proposal |
| WR-R-09 | Staff dashboards stack module cards vertically on narrow viewports | Candidate layouts |
| WR-R-10 | Device/browser support matrix is unresolved; no support claim | Q-040 |

## 5. Wireframe set to produce

| Set | Screens | Fidelity | Status |
| --- | ------- | -------- | ------ |
| WF-SET-01 Public booking flow | SCR-001–SCR-008 | Low | Required for design review |
| WF-SET-02 Booking management | SCR-009–SCR-011 | Low | Required; fields/effects blocked |
| WF-SET-03 Passenger account | SCR-012–SCR-016 | Low | MVP model + candidate screens |
| WF-SET-04 Feedback states | SCR-017–SCR-019 | Low | Required for every screen set |
| WF-SET-05 Operator workspace | SCR-020–SCR-024 | Low | Candidate only; label on wireframe |
| WF-SET-06 Admin workspace | SCR-025–SCR-028 | Low | Candidate only; label on wireframe |

## 6. Wireframe requirements by screen

| Screen | Required regions and components | Blocked annotations | States |
| ------ | ------------------------------- | ------------------- | ------ |
| SCR-001 Search entry | Header; task card; search form (`Form`, `Input`, `Select`, date pattern); submit `Button` | Search criteria TBD — Q-013/Q-033; date library Q-042 | Validation error; submit pending |
| SCR-002 Search results | Breadcrumb; result list (`Card` wide / `Card` stack narrow); filter dropdown `Candidate`; retry `Alert` | Result attributes TBD — Q-013; no fare/status claim | Loading skeleton; empty; error |
| SCR-003 Journey and seat detail | Detail `Card`; seat-area block; selected-seat badge; continue `Button`; seat-detail `Dialog` | Seat states TBD — Q-014/Q-025; no hold rule | Loading; no seat available; state error |
| SCR-004 Passenger information | Field groups with `Label`; `Checkbox`; submit `Button`; error summary `Alert` | Guest fields Q-030; registered fields Q-031 | Validation; pending; dependency failure |
| SCR-005 Booking review | Summary `Card`; `Separator`; back/continue `Button` | Booking fields TBD; no fee claim | Pending; conflict; error |
| SCR-006 Payment initiation | Hand-off notice `Alert`; continue `Button`; pending `Dialog` | Gateway fields Q-034; methods Q-017 | Initiating; gateway unavailable; return pending |
| SCR-007 Payment outcome | Outcome panel (`Alert` + `Card` + `Badge`); revisit `Button`; safe toast | Effects Q-027; verification Q-034 | Four candidate outcomes; verification pending |
| SCR-008 Booking confirmation | Confirmation `Card`; reference placeholder; view-booking `Button` | Reference format TBD; digital ticket excluded Q-018 | Loading; reference unavailable; failure |
| SCR-009 Guest lookup | Lookup `Form`; input; submit `Button`; opaque not-found `Alert` | Retrieval mechanism Q-030 | Validation; not found; error |
| SCR-010 Booking detail | Detail `Card`; sections `Tabs`; status `Badge`; cancel entry `Button` | Ownership Q-021/Q-030; no ticket artefact | Loading; not found; denied; error |
| SCR-011 Cancellation confirmation | `AlertDialog`; generic effect text; confirm/cancel `Button` | Effects, window and fee Q-026 | Confirm; failure; unknown effects |
| SCR-012 Sign-in | Staff/passenger entry variant; `Form`; generic failure `Alert` | Better Auth integration Proposed; fields Q-031 | Validation; failed auth; pending |
| SCR-013 Registration | `Form`; `Checkbox`; conflict `Alert` | Fields and policy Q-031 | Validation; conflict; pending |
| SCR-014 Passenger landing | Bookings summary `Card`; primary task `Card`; empty state | Ownership Q-021; no history by default | Loading; empty; error |
| SCR-015 Profile | `Form` / `Card` | Fields Q-031 | Not designed — Post-MVP candidate |
| SCR-016 Booking history | `Table`; pagination placeholder | Boundary Q-021 | Not designed — Post-MVP candidate |
| SCR-017 Access denied | `Alert`; safe return `Button` | No resource existence disclosure | Single treatment |
| SCR-018 Not found | `Alert`; return `Button` | Opaque reference handling | Single treatment |
| SCR-019 Generic error | `Alert`; correlation reference slot; retry `Button` | No internal detail; ADR-0011 | Single treatment |
| SCR-020–SCR-024 Operator | Candidate area header; scope placeholder; module `Card`s; scoped `Table` | Scope dimensions Q-036; duty Q-016; data Q-013/Q-014; metrics Q-020 | Candidate treatments only |
| SCR-025–SCR-028 Admin | Candidate area header; governance/oversight `Card`s; definitions-only panel | Permission model Q-021/Q-029; baselines Q-020 | Candidate treatments only |

## 7. State catalogue

| ID | State | Applies to | Visual treatment | Component | Rule |
| -- | ----- | ---------- | ---------------- | --------- | ---- |
| ST-01 | Initial loading | Data-bearing screens | Skeleton blocks matching final layout | `Skeleton` | No invented values |
| ST-02 | Submitting / pending | Forms and payment hand-off | Disabled action + progress text | `Button`, `Alert` | Prevent duplicate submit; ADR-0009 |
| ST-03 | Empty results | Search, bookings, candidate lists | Explanation + next action | `Alert`, `Card`, `Button` | No fabricated default data |
| ST-04 | Validation error | Forms | Field error + summary | `Alert`, `Label` | Field-safe messages; ADR-0011 |
| ST-05 | Authentication failure | Sign-in screens | Generic message | `Alert` | No credential detail; security architecture |
| ST-06 | Authorization failure | Staff and own-booking screens | Generic 403 treatment | `Alert` | No resource existence disclosure |
| ST-07 | Not found | Booking references | Opaque 404 treatment | `Alert` | No enumeration aid |
| ST-08 | Conflict / stale state | Booking and seat steps | Retry with refreshed state | `Alert`, `Button` | No seat rule asserted (Q-025) |
| ST-09 | Dependency failure | Payment, search, booking | Safe dependency message | `Alert`, `Toast` | Internal detail in logs only |
| ST-10 | Payment outcome | SCR-007 | Four labelled panels | `Alert`, `Badge`, `Card` | No effect claim (A-037, Q-027) |
| ST-11 | Verification pending | SCR-007 | Pending panel with revisit guidance | `Alert` | Browser value never authoritative |
| ST-12 | Success confirmation | SCR-008 | Reference + next action | `Card`, `Toast` | Toast is not the authority |
| ST-13 | Cancellation confirmation | SCR-011 | `AlertDialog` + outcome panel | `AlertDialog`, `Alert` | Effects generic until Q-026 |
| ST-14 | Reduced motion | All | Static equivalent of any transition | Token DS-09 | No motion-critical information |
| ST-15 | Offline / interrupted | All | Safe retry message | `Alert`, `Button` | No local persistence claim |

Correlation references appear on ST-05–ST-09 and ST-11 per
[ADR-0011](../decisions/ADR-0011-error-handling-and-observability.md). Exact error
fields are Stage 3 contract work.

## 8. High-fidelity Figma candidates

These are **candidates for future Figma work**, not files produced by this document.
Selection is based on decision complexity and risk, not on an approved visual design.

| ID | Screen(s) | Why high fidelity | Blocking input | Status |
| -- | --------- | ----------------- | -------------- | ------ |
| HF-01 | SCR-002 Search results | Dense scanning, empty and error states | Q-004, Q-013, Q-033, Q-040 | Candidate — not produced |
| HF-02 | SCR-003 Seat selection | Confirmed transparency focus; selected-seat state | Q-004, Q-014, Q-025 | Candidate — not produced |
| HF-03 | SCR-004 Passenger details | Multi-field validation and sensitive data | Q-004, Q-030, Q-031, Q-042 | Candidate — not produced |
| HF-04 | SCR-006 Payment initiation | External hand-off expectation management | Q-004, Q-017, Q-034 | Candidate — not produced |
| HF-05 | SCR-007 Payment outcome | Four candidate states and untrusted outcome handling | Q-004, Q-027, Q-034 | Candidate — not produced |
| HF-06 | SCR-008 Booking confirmation | Trust-critical confirmation and reference | Q-004, Q-018, Q-030 | Candidate — not produced |
| HF-07 | SCR-010 Booking detail | Central "ticket management" surface and access states | Q-004, Q-021, Q-026, Q-030 | Candidate — not produced |
| HF-08 | SCR-021 / SCR-026 dashboards | Two role-specific staff layouts; scope and authority sensitivity | Q-004, Q-007, Q-016, Q-020, Q-021, Q-036 | Candidate — not produced |

Figma handoff requirements, once approved: annotated states from the
[state catalogue](#7-state-catalogue), component names matching
[component guidelines](component-guidelines.md), token names from the
[design system](design-system.md#3-token-foundations), breakpoint annotations from
[responsive requirements](#4-responsive-design-requirements), and explicit
`Candidate` labels on unapproved staff screens. No Figma file, link or screen image is
created here.

Reusable copyable prompts for future design exploration are in
[design prompts](design-prompts.md); they remain Draft guidance and do not authorize a
Figma file, screen or implementation.

## 9. Representative low-fidelity structure (JY-01)

```text
Wide:  [Header / nav] [progress: search > seats > details > pay > done]
       [ main card: results / seat grid / form / summary ]
       [ side card: context, no claims ]
Narrow:[Header / collapsed nav]
       [progress condensed]
       [ main card stacked; one primary action pinned in view ]
       [ feedback region above action ]
```

This structure is a planning sketch. It is not a wireframe deliverable and must not be
turned into a page without an approved design baseline and Stage 6 slice approval.

## 10. Approval request

The project owner is asked to approve or reject D-064 as **Draft wireframe and Figma
planning analysis**. Approval as analysis does not approve a wireframe, Figma file,
screen, breakpoint, state copy or asset. Resolve
[Q-004, Q-007, Q-013–Q-018, Q-020, Q-021, Q-025–Q-027, Q-030–Q-034, Q-036, Q-039–Q-042](../foundation/open-questions.md)
before producing high-fidelity designs or promoting this to a design baseline. See
[SR-004](../stages/04-design/SR-004.md#9-approval-request).
