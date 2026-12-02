# ADR-0013 — MongoDB aggregate and indexing direction

Status: Proposed
Stage: 3 (preparatory analysis; Stage 3 entry on Hold)
Date: 2026-12-01
Decision owner: Project owner
Approval record: pending
Supersedes: none
Superseded by: none
Canonical index: [docs/README.md](../README.md)

## Context

MongoDB is owner-fixed as the primary database. [ADR-0010](ADR-0010-mongodb-data-access.md)
proposes repository and transaction boundaries but does not define documents,
relationships or indexes. The Draft [data model](../database/data-model.md),
[ER view](../database/er-diagram.md), [collection design](../database/collection-design.md)
and [indexing strategy](../database/indexing-strategy.md) propose those details while
Stage 1 and Stage 2 baselines remain unapproved. Operational sources, seat states,
booking transitions, payment outcome rules, ownership and retention remain unresolved
under Q-013, Q-014, Q-025, Q-026, Q-027, Q-030–Q-034, Q-037, Q-038 and Q-048.

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| Versioned aggregates, bounded embedded snapshots, separate append-only events and correctness-first unique indexes | Preserves booking history, limits document growth, supports conditional updates and prevents duplicate seat/payment records | More collections and explicit repository work; snapshot duplication; index write cost |
| Fully normalized references for every related fact | Single source per entity | Requires many reads; mutable facts would alter historical bookings; no confirmed master data exists |
| Embed all journey, seat, passenger and payment history in each booking | Few reads for one booking | Unbounded documents; difficult payment reconciliation; poor event deduplication |

## Decision

Propose module-owned MongoDB aggregates with bounded immutable snapshots embedded in
`bookings`, references for mutable or independently queried entities, and append-only
`paymentEvents`/`auditLogs` collections. Use version fields, conditional updates and
unique indexes for seat contention, booking references, idempotency keys and gateway
transaction references. Schema validation and indexes are intent only until Stage 3
contracts and approvals exist. Search/availability records remain rebuildable read
models; no official inventory source or performance target is asserted. On 2026-12-02,
the owner requested train details; `trains` is recorded only as a blocked candidate
master/read model pending Q-048/Q-013/Q-014. This ADR records Draft design direction and
approves no collection, field, index, migration or code.

## Consequences

### Positive

- Gives Stage 3 a reviewable, evidence-linked starting model.
- Preserves booking history without claiming unconfirmed master data.
- Makes double-booking and duplicate-payment defences explicit before implementation.
- Keeps event history separate from mutable aggregate roots.

### Negative / costs

- Requires conditional-update and transaction discipline in a future approved slice.
- Snapshot fields and index write costs must be reviewed once query shapes are approved.
- MongoDB topology and retention decisions remain open (Q-037, Q-038).

### Follow-up actions

- [ ] Resolve Q-013, Q-014, Q-025, Q-026, Q-027, Q-030–Q-034, Q-037, Q-038 and Q-048.
- [ ] Approve Stage 1 requirements, Stage 2 architecture and Stage 3 contracts before implementation.
- [ ] Record an approval in the [approval log](../process/approval-protocol.md#approval-log) if these choices are accepted.

## References

- Questions: [Q-013, Q-014, Q-025, Q-026, Q-027, Q-030–Q-034, Q-037, Q-038, Q-048](../foundation/open-questions.md)
- Assumptions: [A-066, A-069](../foundation/assumptions.md)
- Related ADRs: [ADR-0009](ADR-0009-sslcommerz-payment-module.md),
  [ADR-0010](ADR-0010-mongodb-data-access.md),
  [ADR-0014](ADR-0014-rest-api-contract-conventions.md)
- Related design: [data model](../database/data-model.md),
  [collection design](../database/collection-design.md),
  [indexing strategy](../database/indexing-strategy.md)
