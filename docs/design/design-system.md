# Design System

Status: **Draft** (D-062, Stage 4 — UX & Interaction Design). Proposed foundations
only. No brand, palette, typography, component implementation or standard is approved.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This document defines the proposed design-system foundations for the RailwayGO web
application: tokens, theming, component layering, content rules and accessibility
foundation. It is planning for shadcn/ui and Tailwind CSS; it does not add a theme
file, install a package or create a component.

Fixed technologies are Next.js, TypeScript, shadcn/ui and Tailwind CSS
([AGENTS.md §4](../../AGENTS.md#4-owner-supplied-project-specifications)). shadcn/ui
is the **primary component library**; custom components are proposed only where no
suitable shadcn/ui primitive exists (A-047). No brand assets, palette, typeface, tone
of voice or accessibility conformance level has been supplied
([Q-004, Q-007](../foundation/open-questions.md)).

## 2. Design-system principles

| ID | Principle |
| -- | --------- |
| DS-P-01 | Use shadcn/ui primitives before composing or inventing alternatives. |
| DS-P-02 | Express colour, spacing and state through semantic tokens, not literal values in screens. |
| DS-P-03 | Keep visual language technology-neutral until Q-004 is answered; no brand claim. |
| DS-P-04 | Show only confirmed transparency content; no fare, schedule or railway-status promise (Q-015). |
| DS-P-05 | Make state legible by text, shape and icon as well as colour (Q-007). |
| DS-P-06 | Treat payment and booking outcomes as untrusted until verified (ADR-0009). |
| DS-P-07 | Keep staff areas visually distinct from passenger areas without implying extra authority. |
| DS-P-08 | Do not introduce unapproved UI libraries, form/date utilities or notification providers (Q-042, EI-003). |

## 3. Token foundations

Tokens are **semantic roles**, not values. Concrete colour, type and spacing values
remain unapproved pending Q-004/Q-007. Proposed structure follows the shadcn/ui CSS
variable convention with Tailwind utilities; placement in a shared UI package follows
Proposed [ADR-0006](../decisions/ADR-0006-frontend-architecture.md).

| ID | Token group | Proposed semantic tokens | Status |
| -- | ----------- | ------------------------ | ------ |
| DS-01 | Surface / background | `background`, `foreground`, `card`, `muted`, `accent` | Draft; values TBD (Q-004) |
| DS-02 | Border and divider | `border`, `input`, `ring`, `separator` | Draft; values TBD |
| DS-03 | Action / primary | `primary`, `primary-foreground`, `secondary`, `ghost` | Draft; values TBD |
| DS-04 | Feedback | `success`, `warning`, `destructive`, `info` | Draft; meaning must be paired with text/icon (Q-007) |
| DS-05 | State emphasis | `focus`, `disabled`, `hover`, `selected`, `visited` | Draft; focus must be visible |
| DS-06 | Typography scale | `display`, `heading`, `body`, `caption`, `code` | Draft; typeface TBD (Q-004) |
| DS-07 | Spacing scale | Tailwind spacing scale; no bespoke step asserted | Draft |
| DS-08 | Radius / elevation | shadcn/ui radius variable; elevation used sparingly | Draft; values TBD |
| DS-09 | Motion | `transition`, `duration`; honour reduced-motion preference | Draft; no timing target (Q-007) |
| DS-10 | Breakpoints | Tailwind defaults as a proposal; not a confirmed device matrix | Draft; Q-040 |
| DS-11 | Z-index / layering | Base, dropdown, dialog, toast, overlay | Draft |
| DS-12 | Role-area theming | Passenger, Operator, Admin use the same token set with area labels | Draft; no permission implied |

No hex code, font family, font size, pixel target or brand asset is recorded because
none was supplied. Do not add these to code before approval.

## 4. Theming approach

```mermaid
flowchart LR
    T[Semantic CSS variables] --> U[shadcn/ui primitives]
    U --> C[Composed patterns<br/>forms, tables, feedback]
    C --> P[Page layouts<br/>page inventory]
    T --> W[Tailwind utilities<br/>spacing, layout, responsive]
    W --> P
    Q[Q-004 brand assets] -. unresolved .-> T
    A[Q-007 accessibility standard] -. unresolved .-> C
```

- Light and dark themes are **not** assumed; a single neutral base is the planning
  default until Q-004 is answered.
- shadcn/ui primitives consume the token layer; screens do not hard-code colours.
- Tailwind CSS handles layout, spacing and responsive behaviour; utility classes
  replace bespoke CSS wherever practical.
- Any future brand change should edit tokens, not individual screens.
- Shared placement is a Stage 2 proposal only
  ([ADR-0004](../decisions/ADR-0004-monorepo-workspace-boundaries.md),
  [ADR-0006](../decisions/ADR-0006-frontend-architecture.md)); no package is created.

## 5. Component layering

| Layer | Contents | Rule |
| ----- | -------- | ---- |
| L1 — primitives | shadcn/ui components (Button, Input, Dialog, Table, Card, Tabs, Alert, Toast, Calendar, Navigation primitives) | Prefer existing components; see [component guidelines](component-guidelines.md) |
| L2 — composed patterns | Search form, seat selector placeholder, booking summary, payment outcome panel, scoped list wrapper | Compose from L1; no new visual language |
| L3 — page layouts | Screens in [page inventory](page-inventory.md) | Assemble L2; keep state handling at the page boundary |
| L4 — cross-cutting | Loading/empty/error treatments, focus and keyboard behaviour, correlation reference display | Apply consistently; ADR-0011 |

Custom components require a recorded rationale (no suitable primitive) and must still
use the token layer. Adding an external component or utility library needs an owner
answer and an ADR; this design proposes none
([Q-042](../foundation/open-questions.md)).

## 6. Content and voice

| ID | Rule | Source |
| -- | ---- | ------ |
| DS-C-01 | Use plain, direct language; state what happened and what the passenger can do next. | Draft design principle |
| DS-C-02 | Do not promise fare, schedule clarity, seat confirmation beyond approved rules, refund entitlement or gateway settlement. | Q-013, Q-015, Q-025, Q-026, Q-027, Q-034 |
| DS-C-03 | Payment outcome copy uses the four candidate labels only: success, failed, cancelled, pending; no effect claim. | A-037; Q-027 |
| DS-C-04 | Error copy is safe and generic; internal detail stays in logs with a correlation reference. | ADR-0011; security architecture |
| DS-C-05 | Staff copy labels candidate areas as candidate until permissions are approved; it must not imply duty or authority. | A-028; A-040; Q-029 |
| DS-C-06 | No notification, analytics or external-system capability is described in content. | EI-003, EI-004 |
| DS-C-07 | Language and locale of UI copy are unresolved; do not assume translation. | Q-003, Q-004, Q-039 |

## 7. Accessibility foundation

This is a design commitment, not a conformance claim. The applicable standard and
level are unresolved under [Q-007](../foundation/open-questions.md); common practice
is referenced as guidance only (A-050).

| ID | Foundation | Design requirement |
| -- | ---------- | ------------------ |
| DS-A-01 | Keyboard access | All tasks reachable and operable without a pointer |
| DS-A-02 | Visible focus | Focus indicator token applied to every interactive element |
| DS-A-03 | Semantics | Native controls and shadcn/ui primitives preferred; correct roles and labels |
| DS-A-04 | Contrast | Text/background contrast to be verified once tokens are supplied; no numeric claim yet |
| DS-A-05 | Non-colour state | Status conveyed by text and icon, not colour alone |
| DS-A-06 | Form feedback | Errors associated with fields; summary of errors on submit |
| DS-A-07 | Target size and spacing | Touch-friendly defaults; numeric target TBD under Q-040 |
| DS-A-08 | Reduced motion | Honour user preference; avoid motion-critical information |
| DS-A-09 | Motion-free status | Loading and outcome states understandable without animation |
| DS-A-10 | Verification | Accessibility checks planned in Stage 7; no tool or standard assumed |

Detailed usage rules are in [component guidelines](component-guidelines.md); state
treatment is in [wireframe requirements](wireframe-requirements.md#7-state-catalogue).

## 8. Governance and change control

- New tokens require a glossary check, a design-system update and a review before use.
- Brand or accessibility answers under Q-004/Q-007 trigger a design supersession or a
  new approved design baseline; approved decisions are not silently overwritten
  (Rule 8).
- This document does not approve a theme, brand, component library version, font,
  colour, spacing token value, device matrix or conformance level.

## 9. Approval request

The project owner is asked to approve or reject D-062 as **Draft design-system
analysis**. Approval as analysis does not approve a token value, theme, brand,
component implementation or accessibility conformance claim. Resolve
[Q-004, Q-007, Q-013, Q-015, Q-025–Q-027, Q-029, Q-034, Q-039–Q-042](../foundation/open-questions.md)
before promoting the design system to an approved baseline. See
[SR-004](../stages/04-design/SR-004.md#9-approval-request).
