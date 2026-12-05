# Design Prompts

Status: **Draft** (D-092, Stage 4 — UX & Interaction Design). Prompt pack only; not an
approved design baseline, Figma file, screen, or implementation authorization.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-12-05

## 1. Purpose and status

This document provides copyable prompts for future design exploration and high-fidelity
handoff work. It was added at the project owner's request so the design folder contains
the instructions needed to generate consistent design artefacts.

The prompts do **not** create requirements or approve a design. They must be used with
the canonical Draft documents:

- screens and states: [page inventory](page-inventory.md)
- paths and area structure: [information architecture](information-architecture.md)
- journeys: [user journeys](user-journeys.md)
- layout and state requirements: [wireframe requirements](wireframe-requirements.md)
- tokens and accessibility foundation: [design system](design-system.md)
- shadcn/ui mapping: [component guidelines](component-guidelines.md)

The existing `page-inventory.md` and `user-journeys.md` are the canonical equivalents of
the `SCREEN_SPECIFICATIONS.md` and `USER_FLOWS.md` names in the reference screenshot.
They are linked rather than duplicated to preserve the single-source-of-truth rule.

## 2. Prompt rules

Every prompt in this document inherits these rules:

| ID | Rule |
| -- | ---- |
| DP-R-01 | Work at design-concept stage only. Do not generate application code, create Next.js routes, install packages, write migrations, or claim an approved screen. |
| DP-R-02 | Use screen IDs and states from [page inventory](page-inventory.md) and [wireframe requirements](wireframe-requirements.md#7-state-catalogue); do not invent new screens. |
| DP-R-03 | Use shadcn/ui primitives and Tailwind CSS conventions; do not introduce a new UI, form, date, or notification library (Q-042). |
| DP-R-04 | Use semantic tokens, not fixed brand colours, fonts, pixel sizes, or breakpoints (Q-004, Q-007, Q-040). |
| DP-R-05 | Mark unresolved data with `TBD — Q-xxx`; never fill search criteria, passenger fields, seat states, fares, schedules, train details, refunds, or gateway behaviour with invented values. |
| DP-R-06 | Show required loading, empty, error, pending, denied, and outcome states; no state may be communicated by colour alone. |
| DP-R-07 | Treat payment outcomes as untrusted until server verification. A browser return or toast is never proof of payment (ADR-0009, Q-027/Q-034). |
| DP-R-08 | Label Operator and Admin surfaces `Candidate`; do not imply a duty, permission, scope, metric, or data authority. |
| DP-R-09 | Keep mobile-first and accessibility notes in every design output; numeric support targets remain open (Q-007/Q-040). |
| DP-R-10 | Output design rationale and annotations, not production implementation. A later approved Stage 6 slice is still required before code. |

## 3. Prompt pack index

| ID | Prompt | Primary use | Screens / flows | Status |
| -- | ------ | ----------- | --------------- | ------ |
| DP-01 | Global design-system exploration | Establish neutral foundations before screen work | All areas | Draft |
| DP-02 | Passenger search-to-confirmation | Core public booking flow | SCR-001–SCR-008; JY-01 | Draft |
| DP-03 | Booking management | Lookup, detail, cancellation | SCR-009–SCR-011; JY-03–JY-05 | Draft |
| DP-04 | Authentication and account | Sign-in, registration, account landing | SCR-012–SCR-016; JY-02, JY-07 | Draft |
| DP-05 | Feedback and error states | Cross-cutting state systems | SCR-017–SCR-019; ST-01–ST-15 | Draft |
| DP-06 | Operator workspace | Candidate staff structure | SCR-020–SCR-024; JY-O-01–JY-O-05 | Draft |
| DP-07 | Admin workspace | Candidate governance structure | SCR-025–SCR-028; JY-A-01–JY-A-04 | Draft |
| DP-08 | High-fidelity handoff | Figma-ready design exploration | HF-01–HF-08 | Draft |
| DP-09 | Screen-specific prompt template | Add a new screen prompt consistently | Any registered `SCR-` | Draft |

## 4. Copyable prompts

### DP-01 — Global design-system exploration

**Use when:** establishing a neutral design language before screen-level work.

```text
You are creating a Draft design-system exploration for RailwayGO, a railway ticket
booking web application. This is design documentation, not code and not an approved
baseline.

Read first:
- docs/design/design-system.md
- docs/design/component-guidelines.md
- docs/design/wireframe-requirements.md
- docs/foundation/open-questions.md (Q-004, Q-007, Q-039–Q-042)

Fixed constraints: Next.js, TypeScript, shadcn/ui and Tailwind CSS. Do not add another
UI, form, date or notification library.

Produce:
1. A neutral semantic-token map for surfaces, borders, actions, feedback, focus,
   typography roles, spacing rhythm, radius/elevation and motion. Use token names, not
   final values. Do not invent a brand palette, font family, logo or exact breakpoint.
2. A component layering diagram using shadcn/ui primitives, composed patterns and page
   layouts. Distinguish passenger areas from Candidate Operator/Admin areas.
3. Accessibility notes for keyboard access, visible focus, non-colour status, error
   association and reduced motion.
4. Three design principles and five explicit open questions.

Do not show a booking, fare, schedule, route, train, seat state or payment outcome as
real data. Use placeholders such as "TBD — Q-013/Q-033" where the source is unresolved.
```

### DP-02 — Passenger search-to-confirmation

**Use when:** exploring the core public booking journey from search to confirmation.

```text
Design a low-fidelity, annotation-driven flow for the RailwayGO passenger journey
JY-01, using SCR-001 through SCR-008 from docs/design/page-inventory.md and the layout
rules in docs/design/wireframe-requirements.md.

Screens:
- SCR-001 Search entry
- SCR-002 Search results
- SCR-003 Journey and seat detail
- SCR-004 Passenger information
- SCR-005 Booking review
- SCR-006 Payment initiation / hand-off
- SCR-007 Payment outcome continuation
- SCR-008 Booking confirmation

For every screen:
- show the required header, progress or breadcrumb, primary content, secondary context
  and feedback region;
- name the shadcn/ui components used;
- include the states named in the wireframe document;
- annotate blocked data with the relevant Q number;
- show mobile and wide layout intent without asserting numeric breakpoints.

Critical limits:
- Search criteria, journey attributes, seat states, passenger fields and reference
  format are unresolved. Use TBD placeholders only.
- Do not invent train numbers, train names, operators, routes, stations, schedules,
  classes, fares, seat availability or payment methods.
- Do not claim that selecting a seat confirms or holds it; Q-025 is open.
- SCR-006 is a gateway hand-off, not a payment confirmation.
- SCR-007 must show success, failed, cancelled and pending as candidate outcomes with
  no business-effect claim. A browser return is never proof of payment.
- SCR-008 may show a booking-reference placeholder; a digital ticket is deferred.

Output: eight annotated wireframe descriptions plus a state matrix and a short list of
unresolved design dependencies.
```

### DP-03 — Booking management

**Use when:** exploring guest lookup, booking detail and cancellation without inventing
ownership or cancellation rules.

```text
Design low-fidelity screens SCR-009, SCR-010 and SCR-011 for RailwayGO booking
management. Read docs/design/page-inventory.md, docs/design/user-journeys.md and the
relevant states in docs/design/wireframe-requirements.md.

Requirements:
- SCR-009 Guest booking lookup: show the form structure without inventing required
  fields or a retrieval secret. The not-found state must not reveal whether a booking
  exists.
- SCR-010 Booking detail: show status, journey, seat and payment context only where the
  source documents support it. Use TBD placeholders for unresolved fields.
- SCR-011 Cancellation confirmation: use a confirmation dialog with generic effect
  text; do not state a fee, window, refund entitlement or final effect.

Every screen must include loading, not-found, denied and error treatments where
applicable. Do not add a digital ticket artefact, notification promise, refund flow or
cross-role capability.

Mark ownership, guest retrieval, cancellation effects and any Operator/Admin view as
blocked or Candidate. Output annotated layouts, component mapping and a state matrix.
```

### DP-04 — Authentication and account

**Use when:** exploring the Draft account surfaces without choosing an authentication
policy.

```text
Design low-fidelity screens SCR-012 through SCR-016 for RailwayGO:
sign-in, registration, passenger account landing, profile and booking history.

Use docs/design/page-inventory.md and docs/design/user-journeys.md. Better Auth is a
stack component, but its integration pattern remains Proposed. Do not design a custom
credential store, social provider, recovery policy or registration-field list.

Requirements:
- Generic authentication failure copy; do not reveal whether an account exists.
- Registration fields, password policy and profile fields are blocked by Q-031. Use
  labelled TBD placeholders, not invented fields.
- Account landing uses only confirmed booking capability and ownership boundaries;
  guest retrieval remains blocked by Q-030.
- Profile and history are Post-MVP candidates; label them clearly.
- Include validation, pending, conflict, loading, empty and error states.
- Apply the same shadcn/ui primitives, semantic tokens and focus rules as the public
  booking flow.

Output: five annotated wireframe descriptions, component mapping, state matrix and
open questions. Do not write authentication code or create account routes.
```

### DP-05 — Feedback and error states

**Use when:** defining the cross-cutting state language once and reusing it across
screens.

```text
Create a design specification for RailwayGO feedback states ST-01 through ST-15 from
docs/design/wireframe-requirements.md. This is a cross-cutting design system, not a
new feature.

For each state, define:
- when it appears;
- the visible message intent;
- the shadcn/ui component family;
- the action available to the passenger or staff member;
- the accessibility treatment;
- whether a correlation reference is shown.

Rules:
- Never reveal resource existence, credentials, internal errors or gateway secrets.
- Payment outcomes and verification-pending states are untrusted until server
  verification; a toast is never authoritative.
- Do not use colour alone. Include text and icon guidance.
- Do not invent retry limits, timing targets, error codes or support processes.
- Staff denial states must not imply a permission that has not been approved.

Output: a state catalogue extension, component usage notes, copy principles and a
screen-to-state coverage table. Do not implement components or add notification
providers.
```

### DP-06 — Operator workspace

**Use when:** exploring the Candidate Operator area structurally, not as an approved
staff feature.

```text
Design a Candidate structural exploration of the RailwayGO Operator workspace:
SCR-020 through SCR-024. Read docs/design/page-inventory.md,
docs/design/information-architecture.md and the Candidate journey notes in
docs/design/user-journeys.md.

Every frame must carry a visible "Candidate — no approved duty or permission" label.
Show:
- separate staff sign-in entry;
- dashboard landing with scope placeholder;
- operational data maintenance as placeholder tables/forms;
- scoped operational booking management;
- monitoring with no metric value or source.

Do not invent train, station, route, schedule, coach, seat, fare or inventory data.
Do not show an unscoped list or a universal data view. Do not imply that an Operator
can grant access, approve releases or see passenger data outside an approved scope.

Use the same shadcn/ui primitives and semantic tokens as passenger screens. Include
loading, empty, denied, error and scope-unavailable states. Output annotated frames,
scope-boundary notes and a list of blocking questions (Q-013, Q-014, Q-016, Q-021,
Q-036).
```

### DP-07 — Admin workspace

**Use when:** exploring the Candidate Admin area as governance and oversight structure.

```text
Design a Candidate structural exploration of the RailwayGO Admin workspace:
SCR-025 through SCR-028. Read the page inventory, information architecture and
user-journeys documents.

Every frame must be labelled "Candidate — no approved duty or permission". Show:
- separate staff sign-in;
- governance-only dashboard entry points;
- account/role/configuration placeholders;
- oversight and reporting with definitions only.

Do not design a universal data view, an in-product stage/slice/release approval, an
unscoped booking list, live KPI values or a metric target. Do not imply that Admin can
approve work managed by the project owner. Reporting content remains definitions-only
until Q-020 is answered.

Include loading, empty, denied, error and unavailable states. Use the same component
system as other areas. Output annotated frames, governance boundaries, component
mapping and blocking questions.
```

### DP-08 — High-fidelity handoff

**Use when:** the owner has supplied brand direction and the design baseline permits a
high-fidelity exploration.

```text
Create a high-fidelity design exploration for the approved RailwayGO candidate screen
or screens: {{SCREEN_IDS}}.

Before starting, confirm:
- the owner has answered Q-004 and Q-007;
- the screen is registered in docs/design/page-inventory.md;
- the relevant fields and states are not marked blocked;
- the requested fidelity matches the owner's Figma decision (Q-041).

Use the semantic tokens, component mapping and state catalogue already documented.
Do not introduce a new brand system, component library, form library or date library.
Do not invent fare, schedule, train, seat, refund or payment facts.

Deliver:
1. annotated frames for wide and narrow layouts;
2. every required loading, empty, error, pending and outcome state;
3. focus order and visible-focus annotations;
4. component names matching shadcn/ui;
5. TBD markers for any unresolved content;
6. a handoff note listing assumptions, blocked questions and approval status.

This prompt produces a design exploration only. It does not approve the screen or
authorize a Next.js page, component, route or backend change.
```

### DP-09 — Screen-specific prompt template

**Use when:** adding a prompt for a new registered screen without losing traceability.

```text
Design screen {{SCREEN_ID}} — {{SCREEN_NAME}} for RailwayGO.

Source status:
- Page inventory band: {{BAND}}
- Capability status: {{CONFIRMED_OR_CANDIDATE}}
- Journey: {{JOURNEY_ID}}
- IA node: {{IA_NODE}}
- Required states: {{STATE_IDS}}
- Blocked fields/questions: {{Q_IDS}}

Required output:
1. a short purpose statement;
2. an annotated low-fidelity layout for narrow and wide views;
3. a component map using shadcn/ui primitives;
4. a state matrix;
5. a list of unresolved data and permission questions;
6. explicit confirmation that no code, route or backend change is included.

Do not invent content. Use TBD markers for unresolved fields. If the screen is not
registered in the page inventory, stop and raise the gap instead of creating a new
screen.
```

## 5. Prompt variables

| Variable | Replace with |
| -------- | ------------ |
| `{{SCREEN_ID}}` | A registered ID from [page inventory](page-inventory.md), for example `SCR-003`. |
| `{{SCREEN_NAME}}` | The canonical screen name from the page inventory. |
| `{{SCREEN_IDS}}` | One or more registered screen IDs, comma-separated. |
| `{{BAND}}` | Proposed MVP, Post-MVP candidate, Future Enhancement candidate, or Excluded. |
| `{{CONFIRMED_OR_CANDIDATE}}` | The exact capability status in the page inventory. |
| `{{JOURNEY_ID}}` | A journey ID from [user journeys](user-journeys.md). |
| `{{IA_NODE}}` | An IA node from [information architecture](information-architecture.md#4-ia-node-register). |
| `{{STATE_IDS}}` | State IDs from the [state catalogue](wireframe-requirements.md#7-state-catalogue). |
| `{{Q_IDS}}` | Blocking open-question IDs from [open questions](../foundation/open-questions.md). |

## 6. Review checklist before using a prompt output

- [ ] The output names only registered screens and states.
- [ ] Every unresolved field or data value carries a `TBD — Q-xxx` marker.
- [ ] No train, route, schedule, fare, seat, refund or payment rule was invented.
- [ ] Staff areas are labelled Candidate and imply no duty or permission.
- [ ] Payment outcomes remain untrusted until server verification.
- [ ] shadcn/ui and semantic tokens are used; no new dependency was selected.
- [ ] Mobile and accessibility annotations are present.
- [ ] No code, route, migration, component implementation or asset is produced.
- [ ] The output records that the design baseline is still Draft/Hold.

## 7. Approval request

D-092 is Draft analysis. The project owner is asked to approve or reject it as a Draft
design-prompt pack only. Approval would not approve a screen, journey, IA node, token,
component, Figma file, permission, route or implementation.

Open questions relevant to these prompts: Q-004, Q-007, Q-013, Q-014, Q-015, Q-016,
Q-017, Q-021, Q-025–Q-027, Q-029–Q-034, Q-036, Q-039–Q-042 and Q-048. See
[SR-004](../stages/04-design/SR-004.md#9-approval-request).
