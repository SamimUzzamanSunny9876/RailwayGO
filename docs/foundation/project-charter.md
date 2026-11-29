# Project Charter

Status: **Approved** (D-008, Stage 0, APR-002).
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Product statement

RailwayGO is a full-stack railway ticket booking application. This statement comes
from the project owner. No business goals or detailed feature scope have been
supplied; none may be invented (Rule 5).

## Confirmed constraints

| Constraint | Source | Status |
| ---------- | ------ | ------ |
| Monorepo architecture | Owner project specifications, 2026-11-29 | Confirmed |
| npm workspaces | Owner project specifications, 2026-11-29 | Confirmed |
| TypeScript | Owner project specifications, 2026-11-29 | Confirmed |
| Frontend: Next.js | Owner project specifications, 2026-11-29 | Confirmed |
| UI library: shadcn/ui | Owner project specifications, 2026-11-29 | Confirmed |
| Styling: Tailwind CSS | Owner project specifications, 2026-11-29 | Confirmed |
| Backend: Node.js | Owner project specifications, 2026-11-29 | Confirmed |
| API: REST | Owner project specifications, 2026-11-29 | Confirmed |
| Database: MongoDB | Owner project specifications, 2026-11-29 | Confirmed |
| Payment gateway: SSLCommerz | Owner project specifications, 2026-11-29 | Confirmed |
| AI development environment: OpenCode | Owner project specifications, 2026-11-29 | Confirmed |
| Primary user roles: Admin, Operator, Passenger | Owner project specifications, 2026-11-29 | Confirmed |
| Documentation-first development | Owner engineering rules (Rule 1) | Confirmed |
| Sequential phases; no skipping without approval | Owner engineering rules (Rules 2–3) | Confirmed |
| No features or business logic without explicit approval | Owner engineering rules (Rule 9) | Confirmed |

These are owner-supplied constraints, **not** an approved architecture baseline.
Stage 2 must record concrete workspace, framework and integration choices in ADRs.

## Planned structure (unverified)

The workspace layout described in [`AGENTS.md`](../../AGENTS.md) is a planned target.
No such directories exist in the repository as of 2026-11-29. Tracking: A-001,
Q-002 and Q-011. Resolution belongs to Stage 2.

## Scope

| Area | Status |
| ---- | ------ |
| Primary user roles | Confirmed: Admin, Operator, Passenger (owner specification) |
| Target users for first release | Passengers booking tickets; segment confirmed as smartphone-confident urban passengers (Q-003, A-017) |
| Booking flows and features | Partially answered: core lifecycle plus payment and seat selection (Q-003); details not specified |
| Primary business outcome | Improve passenger access and transparency (Q-009 answered 2026-11-29) |
| Confirmed pain point | Long queues / counter wait (A-016); other pain points remain hypotheses |
| Non-functional requirements | Not specified — Stage 1 |
| Out-of-scope items | Not specified — Q-003 |
| Success criteria / KPIs | Omitted by owner decision (APR-001) |
| Compliance / accessibility targets | Not specified — Q-007 |
| Node.js web framework | Undecided — Q-011; Express is an unverified legacy assumption (A-013) |

No business requirement may be inferred from the product name, technology list or
role names. Stage 1 must produce an approved requirements register before any design
or code.

## Repository state at charter creation

- Repository contained only `README.md` and `.git` at Stage 0 start.
- Git: single commit `7e749ea` on `main` with `origin/main` configured.
- Application code, manifests and source directories: none.
- Earlier guidance on layout/conventions/commands was preserved in `AGENTS.md` and
  marked planned where unverified.

## Principles

1. Documentation precedes decisions; decisions precede implementation.
2. Missing information is visible (questions and assumptions), never guessed.
3. Business requirements come only from the project owner; none are invented.
4. Every phase has a reviewable deliverable and an approval gate.
5. The central index is the only map of the documentation.
6. Application code and business logic are produced only in approved Stage 6 slices.

## Charter updates

Changes to this charter require a Stage 1 requirements approval or a recorded ADR,
plus an update to the document register in the
[central index](../README.md#document-register). Approved substance is changed only
by supersession (Rule 8).
