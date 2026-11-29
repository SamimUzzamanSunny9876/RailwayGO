# ADR-0006 — Next.js frontend and thin BFF boundary

Status: **Proposed**
Stage: 2
Date: 2026-11-29
Decision owner: Project owner
Approval record: pending
Supersedes: none
Superseded by: none
Canonical index: [docs/README.md](../README.md)

## Context

Next.js, shadcn/ui and Tailwind CSS are fixed by the owner. The web app must interact
with a separate Node.js REST API and must not hold MongoDB credentials or SSLCommerz
secrets. Brand assets, accessibility standards and detailed UX are unresolved (Q-004,
Q-007).

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| Server components for reads + thin route handlers as BFF for mutations | One backend authority; fewer CORS/secret issues; good App Router fit | Extra web-server hop; route handlers must stay thin |
| Browser directly calls the REST API | Simpler server deployment | CORS and token handling; duplicated client logic; more secret exposure risk |
| Next.js full-stack app owning DB and payment calls | Fewest runtime containers | Conflicts with separate REST API; weak privilege isolation |

## Decision

Propose that `apps/web` uses the Next.js App Router with server components for
read-oriented pages and client components for interaction. shadcn/ui and Tailwind CSS
are used consistently, with primitives and theme proposed in `packages/ui`. Browser
mutations go through thin Next.js route handlers that forward to the REST API server-side
and contain no domain logic. The web app never accesses MongoDB or SSLCommerz directly.

## Consequences

### Positive

- Keeps authoritative state and gateway secrets in the API.
- Fits confirmed frontend technologies without replacing them.
- Provides a clear place for future accessibility and UX work.

### Negative / costs

- Requires careful separation between route handlers and application logic.
- Deployment topology remains open (Q-037).
- UX design cannot be approved until Q-004/Q-007 are answered.

### Follow-up actions

- [ ] Confirm UI package placement with Q-002/ADR-0004.
- [ ] Answer Q-004 and Q-007 before Stage 4 design.
- [ ] Record approval in the [approval log](../process/approval-protocol.md#approval-log).

## References

- Questions: [Q-002, Q-004, Q-007, Q-037](../foundation/open-questions.md)
- Assumptions: [A-010](../foundation/assumptions.md)
- Related ADRs: [ADR-0004](ADR-0004-monorepo-workspace-boundaries.md),
  [ADR-0007](ADR-0007-better-auth-integration.md)
- Related design: [container diagram](../architecture/container-diagram.md#3-container-responsibilities),
  [module design](../architecture/module-design.md#4-frontend-and-shared-modules)
