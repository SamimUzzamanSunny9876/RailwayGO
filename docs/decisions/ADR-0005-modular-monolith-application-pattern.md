# ADR-0005 — Modular monolith REST API pattern

Status: **Proposed — framework-open clause partially superseded for `SLICE-001`**
Stage: 2
Date: 2026-11-29
Decision owner: Project owner
Approval record: pending
Supersedes: none
Superseded by: [ADR-0012](ADR-0012-initial-monorepo-scaffolding.md) (partial — Express named for the scaffold API only; modular-monolith pattern unchanged)
Canonical index: [docs/README.md](../README.md)

## Context

The owner fixed a Node.js REST API and MongoDB. Requirements, Admin/Operator duties and
payment-state rules are unresolved (Q-016, Q-025, Q-027, Q-029, Q-034). A design is
needed that supports clear boundaries without creating distributed transactions across
services before business rules exist.

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| Modular monolith with internal layers | One transaction boundary; strong module seams; simpler operations | Modules must be disciplined; later extraction needs work |
| Microservices per business capability | Independent scaling and deployment | Premature; hard to keep booking/payment consistency; unconfirmed boundaries |
| Serverless functions per endpoint | Elastic scaling | Fragmented state and observability; framework/deployment undecided |

## Decision

Propose a **modular monolith** for `apps/api`. Modules are partitioned into identity,
access control, passenger, search/availability, booking, payments, operations and
observability. Each module exposes application-service interfaces; cross-module
repository access is forbidden. Internal layers are transport, application, domain and
infrastructure. The HTTP framework remains open under Q-011.

## Consequences

### Positive

- MongoDB sessions can span booking and payment updates where approved.
- Candidate Admin/Operator areas can be isolated without new services.
- Module interfaces provide a future extraction path.

### Negative / costs

- Scaling is coarser than microservices.
- Boundary violations are possible without lint enforcement.
- The API framework decision remains open.

### Follow-up actions

- [ ] Answer Q-011 and record the framework in a new ADR or supersede this decision.
- [ ] Approve module boundaries before Stage 3 contracts are designed.
- [ ] Define lint/package dependency rules in an approved implementation slice.

## References

- Questions: [Q-011, Q-016, Q-025, Q-027, Q-029, Q-034](../foundation/open-questions.md)
- Assumptions: [A-013, A-027, A-028](../foundation/assumptions.md)
- Related ADRs: [ADR-0004](ADR-0004-monorepo-workspace-boundaries.md),
  [ADR-0009](ADR-0009-sslcommerz-payment-module.md),
  [ADR-0010](ADR-0010-mongodb-data-access.md)
- Related design: [software architecture](../architecture/software-architecture.md#6-backend-architecture),
  [module design](../architecture/module-design.md#3-backend-modules)
