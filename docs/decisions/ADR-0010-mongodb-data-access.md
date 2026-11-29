# ADR-0010 — MongoDB data access and transaction strategy

Status: **Proposed**
Stage: 2
Date: 2026-11-29
Decision owner: Project owner
Approval record: pending
Supersedes: none
Superseded by: none
Canonical index: [docs/README.md](../README.md)

## Context

MongoDB is owner-fixed as the primary database. Seat state, cancellation effects,
payment outcomes and booking transitions are unresolved (Q-025, Q-026, Q-027, Q-034).
The design must support integrity where needed without asserting an approved schema.

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| Repository per aggregate + MongoDB sessions at explicit boundaries | Module isolation, testability and coherent multi-document updates | More abstractions; transaction overhead |
| Ad hoc driver access from controllers | Fastest initially | No boundaries; high risk of inconsistent state |
| Generic ODM/ORM abstraction | Less mapping code | MongoDB semantics may be hidden; no ODM is owner-approved |

## Decision

Propose repository interfaces owned by modules, with MongoDB driver implementations in
infrastructure. Use a unit-of-work/session only where multiple documents must change
together: booking plus seat state, verified payment plus booking state, cancellation
effects where approved, and idempotent callback application. Idempotency and gateway
references use unique indexes. Read models for search/availability are separate from
write aggregates. No collection, field, index or state machine is approved by this ADR;
Stage 3 owns the canonical data model.

## Consequences

### Positive

- Supports the module boundaries in ADR-0005 and payment safety in ADR-0009.
- Keeps transactions limited to real consistency boundaries.
- Allows read models to change without rewriting write aggregates.

### Negative / costs

- Requires disciplined interface design.
- Index and document decisions still depend on Q-013/Q-014/Q-025/Q-027/Q-034.
- No capacity or performance target can be verified until Q-007 is answered.

### Follow-up actions

- [ ] Answer Q-007, Q-013, Q-014, Q-025, Q-026, Q-027 and Q-034.
- [ ] Produce the Stage 3 data model and error catalogue.
- [ ] Record an approval in the [approval log](../process/approval-protocol.md#approval-log).

## References

- Questions: [Q-007, Q-013, Q-014, Q-025, Q-026, Q-027, Q-034](../foundation/open-questions.md)
- Assumptions: [A-011, A-019, A-035, A-036, A-037](../foundation/assumptions.md)
- Related ADRs: [ADR-0005](ADR-0005-modular-monolith-application-pattern.md),
  [ADR-0009](ADR-0009-sslcommerz-payment-module.md)
- Related design: [module design](../architecture/module-design.md#5-data-access-patterns)
