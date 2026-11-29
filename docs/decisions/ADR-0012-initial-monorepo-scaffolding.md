# ADR-0012 — Initial monorepo scaffolding and Express framework input

Status: **Accepted**
Stage: 2 / 6
Date: 2026-11-29
Decision owner: Project owner
Approval record: APR-006 (including a one-slice Stage 1–5 waiver for `SLICE-001`)
Supersedes: ADR-0004 (workspace layout, partial) and ADR-0005 (framework-open clause, partial)
Superseded by: none
Canonical index: [docs/README.md](../README.md)

## Context

The owner requested an initial RailwayGo monorepo scaffold with npm workspaces,
TypeScript, Next.js, Tailwind CSS + shadcn/ui in the frontend, a Node.js **Express**
REST API, MongoDB, a single `packages/shared` reusable package, `scripts/`,
`.github/workflows/`, and root manifests/configuration. This is owner input recorded
on 2026-11-29 in the Stage 6 slice request
[SR-007](../stages/06-implementation/SR-007.md#5-proposed-slice-slice-001).

The repo currently records different, unapproved proposals:

- [ADR-0004](ADR-0004-monorepo-workspace-boundaries.md) proposes `packages/contracts`,
  `packages/config` and `packages/ui` in addition to `packages/shared` (Q-002).
- [ADR-0005](ADR-0005-modular-monolith-application-pattern.md) leaves the HTTP
  framework open (Q-011).
- [AGENTS.md §5](../../AGENTS.md#5-repository-layout-planned-target--not-yet-created)
  labels the earlier layout as a planned target, not created.

Stages 1–5 remain Draft/Hold, but the owner approved this ADR and `SLICE-001` under
[APR-006](../process/approval-protocol.md#approval-log), including a one-slice waiver of
the Stage 1–5 entry gates. Under [Rule 9](../../AGENTS.md) the authorization is limited
to the scaffold in `SLICE-001`; it does not authorize business features, a database
client, payment integration, extra workspaces or any slice beyond `SLICE-001`.

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| Adopt the owner-requested minimal scaffold with Express as the API framework | Matches the latest owner input; keeps initial work small; records a concrete Q-011 answer | Diverges from ADR-0004's broader package set; still requires ADR acceptance and slice approval |
| Keep ADR-0004's broader `packages/*` layout and add Express | Preserves earlier proposal traceability | Conflicts with the owner's "minimal" and `packages/shared`-only request; creates unnecessary initial packages |
| Make no decision and wait for earlier stages to be approved | Preserves the current Hold exactly | Leaves Q-002/Q-011 unresolved and blocks even documentation-level planning of the first scaffold |

## Decision

The accepted decision is that the initial scaffold, authorized only as `SLICE-001` by
APR-006, uses the owner-requested minimal structure:
`apps/web` (Next.js + TypeScript + Tailwind CSS + shadcn/ui), `apps/api` (Node.js +
Express + TypeScript), `packages/shared` (framework-free TypeScript helpers/types),
`scripts/`, `.github/workflows/`, and the listed root manifests/configuration.

On acceptance, this ADR supersedes:

- the workspace-layout portion of [ADR-0004](ADR-0004-monorepo-workspace-boundaries.md),
  deferring `packages/contracts`, `packages/config` and `packages/ui` until a separate
  decision; and
- the "framework open" portion of
  [ADR-0005](ADR-0005-modular-monolith-application-pattern.md), naming Express as the
  REST framework input.

ADR-0004 and ADR-0005 otherwise remain Proposed and unchanged in substance. APR-006
authorizes only the files and criteria in
[SR-007 §5–§6](../stages/06-implementation/SR-007.md#5-proposed-slice-slice-001); it
creates no business feature, MongoDB model, payment integration or extra workspace.

## Consequences

### Positive

- Records the Express answer and minimal layout as owner input for future decisions.
- Gives the proposed `SLICE-001` an exact, reviewable scope.
- Avoids inventing extra packages or business modules.

### Negative / costs

- Stages 1–5 are still Draft/Hold; APR-006 waives them for `SLICE-001` only and does not
  approve any product, architecture, contract, design or delivery baseline.
- Deferring `packages/contracts` means shared cross-app types need a later decision.
- Any dependency, file or behaviour outside `SLICE-001` needs a separate approval.

### Follow-up actions

- [x] Record owner answers for Q-002, Q-008 and Q-011 in the open questions register.
- [x] Accept this ADR with APR-006.
- [x] Record a separate approval for `SLICE-001` naming exact files and workspaces (APR-006).
- [x] Update ADR-0004/0005 status links, the central index and AGENTS.md metadata.
- [ ] Stages 1–5 remain unapproved; approve them separately before any later slice.
- [ ] Record the implementation result and reviewer sign-off in SR-007 after verification.

## References

- Questions: [Q-002, Q-008, Q-011](../foundation/open-questions.md)
- Assumptions: [A-001, A-013, A-043, A-064, A-065](../foundation/assumptions.md)
- Related ADRs: [ADR-0004](ADR-0004-monorepo-workspace-boundaries.md),
  [ADR-0005](ADR-0005-modular-monolith-application-pattern.md),
  [ADR-0006](ADR-0006-frontend-architecture.md)
- Slice request: [SR-007](../stages/06-implementation/SR-007.md#5-proposed-slice-slice-001)
