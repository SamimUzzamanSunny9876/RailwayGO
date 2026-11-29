# Component Guidelines

Status: **Draft** (D-063, Stage 4 — UX & Interaction Design). Proposed usage rules
only. No component implementation, package installation or dependency choice is approved.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This document maps interaction needs to **shadcn/ui** components, the primary component
library fixed by the owner for this design request. It describes how existing
primitives should be used across the screens in
[page inventory](page-inventory.md), and when a custom component would be justified.
It does not create components, install packages or select unconfirmed libraries.

Fixed technologies: Next.js, TypeScript, shadcn/ui and Tailwind CSS
([AGENTS.md §4](../../AGENTS.md#4-owner-supplied-project-specifications)). The shared
UI package placement is a Proposed Stage 2 choice
([ADR-0006](../decisions/ADR-0006-frontend-architecture.md)); no workspace is created.

## 2. Selection rules

| ID | Rule |
| -- | ---- |
| CMP-R-01 | Search the shadcn/ui catalogue first; compose from primitives before designing a new control. |
| CMP-R-02 | Prefer native semantics (button, input, table) exposed through shadcn/ui wrappers. |
| CMP-R-03 | Do not use a component to imply a permission or duty that is not approved. |
| CMP-R-04 | Every interactive component needs a label, keyboard behaviour and visible focus. |
| CMP-R-05 | Status is conveyed by text and icon, never colour alone (DS-A-05). |
| CMP-R-06 | Do not add a form, date or notification utility library without an owner answer and ADR (Q-042). |
| CMP-R-07 | No custom dropdown, modal, table or toast while a suitable shadcn/ui primitive exists. |
| CMP-R-08 | Staff components use the same primitives as passenger screens; difference is content and scope, not a new visual system. |

## 3. Component mapping

| ID | Need (requested area) | shadcn/ui component | Proposed use | Key rule | Status |
| -- | --------------------- | ------------------- | ------------ | -------- | ------ |
| CMP-01 | Forms | `Form`, `Input`, `Label`, `Checkbox`, `RadioGroup`, `Select` | Search entry, passenger details, sign-in, registration, guest lookup | Field-level errors; no assumed field list; form-state dependency unresolved (Q-042) | Draft proposal |
| CMP-02 | Buttons | `Button` | Primary task, submit, retry, continue | One primary action per screen; destructive action uses confirmation | Draft proposal |
| CMP-03 | Dialogs | `Dialog`, `AlertDialog` | Seat detail; destructive cancellation confirmation | `AlertDialog` for cancellation; focus returned to trigger | Draft proposal |
| CMP-04 | Tables | `Table` | Search results (wide), scoped lists, booking history candidate | Card stack on narrow viewports; no unscoped Operator table | Draft proposal |
| CMP-05 | Dropdowns | `DropdownMenu`, `Select` | Filters (candidate), account menu, staff module menu | No permission implied by menu presence | Draft proposal |
| CMP-06 | Navigation | `NavigationMenu`, `Tabs`, `Sidebar` pattern composed from primitives | Global nav and area nav from [IA](information-architecture.md#5-navigation-structure) | Items hidden unless allowed by server decision | Draft proposal |
| CMP-07 | Cards | `Card` | Search result, booking summary, dashboard tiles, outcome panels | Group related content; no decorative status claim | Draft proposal |
| CMP-08 | Tabs | `Tabs` | Journey detail sections, booking detail sections | Keyboard reachable; not used to hide unapproved modules | Draft proposal |
| CMP-09 | Toast notifications | `Toast` / shadcn toast pattern | Confirmation of non-authoritative local actions | Never the sole source of payment/booking state; no push provider assumed (EI-003) | Draft proposal |
| CMP-10 | Date pickers | `Calendar` + `Popover` | Travel-date entry (candidate criteria) | Date library not owner-confirmed (Q-042); no locale assumed (Q-039) | Draft proposal |
| CMP-11 | Alerts and feedback | `Alert`, `Skeleton`, `Badge` | Loading, empty, error and state labelling | Text + icon with colour; see [state catalogue](wireframe-requirements.md#7-state-catalogue) | Draft proposal |
| CMP-12 | Overlays and help | `Popover`, `Tooltip`, `Separator`, `ScrollArea` | Contextual hints and dense layouts | Not used to hide required field explanation | Draft proposal |
| CMP-13 | Pagination | `Table` + pagination control composed from `Button` | Post-MVP history candidate | No page-size target assumed | Draft proposal |
| CMP-14 | Command / search input | `Command` with `Dialog` | Search entry (only if criteria confirmed) | Criteria undecided (Q-013/Q-033); placeholder only | Draft proposal |

## 4. Usage rules by interaction

### 4.1 Forms (CMP-01)

- Use shadcn/ui `Form`/`Field` patterns with visible `Label` for every control.
- Associate errors with the field and provide an error summary on submit.
- Do not invent passenger detail fields: guest fields and registered profile fields are
  blocked by [Q-030/Q-031](../foundation/open-questions.md).
- The shadcn/ui form pattern commonly relies on an external form-state/validation
  library; that dependency is **not** in the owner-supplied stack. Treat it as
  unresolved under [Q-042](../foundation/open-questions.md) and do not select one
  here.

### 4.2 Buttons and destructive actions (CMP-02, CMP-03)

- Label with the action, not with a state claim (for example "Review booking", not
  "Confirm seat" until Q-025 is answered).
- Cancellation uses `AlertDialog` confirmation; the effect text remains generic until
  Q-026 is answered.
- Disable during submission and expose progress text; do not rely on colour alone.

### 4.3 Tables and scoped lists (CMP-04, CMP-13)

- Search results and candidate staff lists use `Table` on wide viewports and a card
  stack on narrow viewports; no virtualisation library is assumed.
- Operator lists must receive a scope-filtered result set; the UI never performs the
  scope check itself
  ([security architecture](../architecture/security-architecture.md#7-operator-scope-enforcement)).
- Empty and error states are part of the component contract, not afterthoughts.

### 4.4 Navigation (CMP-06)

- Global navigation items follow
  [NAV-01–NAV-08](information-architecture.md#51-global-navigation).
- Visibility is driven by an approved server decision; hidden items are not disabled
  proxies for unapproved permissions.
- No "switch role", "act as passenger", "escalation" or "in-product approval" item is
  designed (PERM-X-03, FS-034, FS-036, Q-001).

### 4.5 Feedback and dates (CMP-09–CMP-12)

- Toast messages confirm a local action; authoritative booking and payment state is
  read from the booking detail screen ([SCR-010](page-inventory.md#3-passenger-and-public-screens)).
- `Calendar` + `Popover` is the date pattern; date utility libraries and locale
  formatting are unresolved (Q-039, Q-042).
- Badges label candidate states (success/failed/cancelled/pending) without asserting
  effects (A-037, Q-027).

## 5. Anti-patterns to avoid

| Anti-pattern | Why | Instead |
| ------------ | --- | ------- |
| Custom-built dropdown or modal | Duplicates shadcn/ui and risks keyboard regressions | `DropdownMenu`, `Dialog`, `AlertDialog` |
| Colour-only status | Fails non-colour state rule | Text + icon + token |
| Unlabelled icon button | Fails accessible-name rule | `Button` with `Label`/`aria-label` |
| Toast as authoritative payment result | Browser outcome is untrusted | Read verified state from booking detail |
| Unscoped Operator list | Breaks scope enforcement | Scope-filtered server result |
| Hard-coded brand colour in a screen | Blocks future brand change | Semantic token from [design system](design-system.md#3-token-foundations) |
| New library added for convenience | Not owner-supplied; needs ADR | Compose from existing primitives; raise Q-042 |
| Staff module shown as if approved | No duty or permission confirmed | Candidate label or hidden item |

## 6. Consistency with other documents

| Document | Relationship |
| -------- | ------------ |
| [Design system](design-system.md#5-component-layering) | Defines L1 primitive layer and token rules used here |
| [Page inventory](page-inventory.md#3-passenger-and-public-screens) | Assigns component families to screens |
| [Wireframe requirements](wireframe-requirements.md#6-wireframe-requirements-by-screen) | Specifies where components appear in each layout |
| [ADR-0011](../decisions/ADR-0011-error-handling-and-observability.md) | Error and correlation model behind feedback components |
| [Q-042](../foundation/open-questions.md) | Unresolved form/date utility dependency |

## 7. Approval request

The project owner is asked to approve or reject D-063 as **Draft component guidance**.
Approval as analysis does not approve a component implementation, a UI package, a
form/date/notification dependency or any permission-related behaviour. Resolve
[Q-004, Q-007, Q-013, Q-021, Q-025–Q-027, Q-030, Q-031, Q-033, Q-039–Q-042](../foundation/open-questions.md)
before promoting these rules to an approved baseline. See
[SR-004](../stages/04-design/SR-004.md#9-approval-request).
