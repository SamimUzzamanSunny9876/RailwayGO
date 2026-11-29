# ADR-0004 — Monorepo workspace boundaries and dependency direction

Status: **Proposed — workspace layout partially superseded for `SLICE-001`**
Stage: 2
Date: 2026-11-29
Decision owner: Project owner
Approval record: pending
Supersedes: none
Superseded by: [ADR-0012](ADR-0012-initial-monorepo-scaffolding.md) (partial — initial scaffold layout only; other content unchanged)
Canonical index: [docs/README.md](../README.md)

## Context

The owner fixed a monorepo with npm workspaces and TypeScript
([AGENTS.md §4](../../AGENTS.md#4-owner-supplied-project-specifications)). The planned
layout in [AGENTS.md §5](../../AGENTS.md#5-repository-layout-planned-target--not-yet-created)
was earlier guidance and is unverified under A-001/Q-002. No workspace has been created.
Stage 2 cannot be approved while Q-002 remains open.

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| Adopt the planned `apps/web`, `apps/api` and `packages/*` layout as a proposal | Matches earlier guidance; clear app/package split; supports dependency direction | Still unapproved; framework and UI placement remain open |
| Design a different workspace layout | Could better fit a future framework choice | Invents structure without owner input; breaks existing trace links |
| Use a single Next.js application for UI and API | Fewer packages | Conflicts with the separate Node.js REST API constraint; weakens boundaries |

## Decision

Propose the planned layout: `apps/web` for Next.js, `apps/api` for the Node.js REST API,
and `packages/contracts`, `packages/shared`, `packages/config` and `packages/ui` for
shared code. Dependency direction is **apps → packages**; a shared package must never
depend on an app. `packages/contracts` holds types only and `packages/shared` remains
framework-free. shadcn/ui and Tailwind placement in `packages/ui` is proposed, not
approved. No directory or manifest is created by this ADR.

## Consequences

### Positive

- Gives later ADRs a stable reference structure.
- Keeps contracts and pure helpers independent of frameworks.
- Supports the proposed module boundaries in
  [ADR-0005](ADR-0005-modular-monolith-application-pattern.md).

### Negative / costs

- Q-002 must be answered before the structure can be accepted.
- `packages/ui` placement may change when the frontend framework decision is approved.
- Workspace lint rules are deferred to an approved implementation slice.

### Follow-up actions

- [ ] Answer Q-002 and confirm or replace the planned layout.
- [ ] Resolve Q-011 for the API framework before creating `apps/api`.
- [ ] Record an approval in the [approval log](../process/approval-protocol.md#approval-log).
- [ ] Update the central index if this ADR is accepted.

## References

- Questions: [Q-002, Q-005, Q-011](../foundation/open-questions.md)
- Assumptions: [A-001, A-010, A-013](../foundation/assumptions.md)
- Related ADRs: [ADR-0005](ADR-0005-modular-monolith-application-pattern.md),
  [ADR-0006](ADR-0006-frontend-architecture.md)
- Related design: [software architecture](../architecture/software-architecture.md#7-application-boundaries),
  [module design](../architecture/module-design.md#4-frontend-and-shared-modules)
