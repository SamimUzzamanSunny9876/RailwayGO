# ADR-0009 — Dedicated SSLCommerz payment module

Status: **Proposed**
Stage: 2
Date: 2026-11-29
Decision owner: Project owner
Approval record: pending
Supersedes: none
Superseded by: none
Canonical index: [docs/README.md](../README.md)

## Context

SSLCommerz is the owner-fixed gateway and payment hand-off is confirmed scope. Verification,
IPN, tracking, duplicate prevention, synchronisation and outcome effects are candidate
and blocked by Q-027/Q-034. The architecture needs a boundary that can absorb those
rules later without mixing gateway concerns into booking logic.

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| Dedicated backend payment module with gateway adapter | Clear ownership; testable verification; safe booking coupling | More components |
| Inline payment logic in booking module | Fewer files and calls | Mixes concerns; weak verification and idempotency boundary |
| Separate payment microservice | Independent deployment | Premature; distributed consistency before rules are known |

## Decision

Propose a dedicated backend payment module inside the API monolith. It owns payment
initiation, server-side verification, IPN handling, transaction records and booking-state
synchronisation. An SSLCommerz adapter isolates gateway SDK/API details. A booking
state synchroniser applies only verified outcomes inside a MongoDB transaction.
Idempotency keys and unique gateway references make duplicate callbacks safe. No payment
method, fee, retry, settlement or refund rule is asserted.

## Consequences

### Positive

- Browser-supplied outcomes are never authoritative.
- Callback duplication and replay have an explicit structural defence.
- Booking and payment can remain consistent at an approved boundary.

### Negative / costs

- Requires transaction records and unique indexes before implementation.
- Gateway verification details remain blocked by Q-034.
- Refund support remains unresolved under Q-026.

### Follow-up actions

- [ ] Answer Q-017, Q-025, Q-026, Q-027 and Q-034.
- [ ] Define gateway contract fields in Stage 3.
- [ ] Record an approval in the [approval log](../process/approval-protocol.md#approval-log).

## References

- Questions: [Q-017, Q-025, Q-026, Q-027, Q-034](../foundation/open-questions.md)
- Assumptions: [A-037](../foundation/assumptions.md)
- Related ADRs: [ADR-0005](ADR-0005-modular-monolith-application-pattern.md),
  [ADR-0010](ADR-0010-mongodb-data-access.md)
- Related design: [payment architecture](../architecture/payment-architecture.md#3-payment-module-structure)
