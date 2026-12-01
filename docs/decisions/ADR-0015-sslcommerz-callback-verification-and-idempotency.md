# ADR-0015 — SSLCommerz callback verification and idempotency

Status: Proposed
Stage: 3 (preparatory analysis; Stage 3 entry on Hold)
Date: 2026-12-01
Decision owner: Project owner
Approval record: pending
Supersedes: none
Superseded by: none
Canonical index: [docs/README.md](../README.md)

## Context

SSLCommerz is the owner-fixed payment gateway. [ADR-0009](ADR-0009-sslcommerz-payment-module.md)
proposes a dedicated payment module, and [payment architecture](../architecture/payment-architecture.md)
treats browser returns and IPN as untrusted until server-side verification. Exact
verification endpoints, callback fields, retry rules and outcome effects remain blocked
by Q-017, Q-027 and Q-034. Real payment credentials are prohibited in development and
automated tests.

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| Server-side verification, append-only redacted events, idempotent handlers and one transaction boundary for verified outcomes | Prevents redirect spoofing and duplicate state changes; preserves evidence | Requires gateway contract detail, unique indexes and reconciliation design |
| Trust browser redirect success parameters | Simplest client flow | Unsafe; allows unauthenticated confirmation claims |
| Apply each IPN payload immediately without deduplication | Low initial code | Duplicate/concurrent callbacks can corrupt booking and payment state |

## Decision

Propose that browser success/fail/cancel returns are UX signals only; no frontend redirect
is proof of payment. IPN and callback payloads are untrusted until verified by the API
using an approved SSLCommerz server-side mechanism. Verified outcomes are applied once,
using idempotency keys, unique gateway references, append-only redacted event records,
conditional state transitions and a MongoDB transaction boundary. Verification failure,
unknown transaction, duplicate event and booking-update failure after verified success
are recorded without asserting an approved reconciliation rule. Sandbox or mocked gateway
testing is the only development/automated path. This ADR approves no endpoint, field,
state machine, credential use or integration code.

## Consequences

### Positive

- Explicitly rejects redirect-based payment proof.
- Makes duplicate callback and concurrent notification defence reviewable.
- Preserves payment evidence when booking synchronisation fails.

### Negative / costs

- Exact SSLCommerz validation fields and API semantics remain blocked by Q-034.
- Requires careful redaction and retention decisions (Q-038).
- Reconciliation and retry rules require owner answers before approval.

### Follow-up actions

- [ ] Answer Q-017, Q-025, Q-026, Q-027 and Q-034.
- [ ] Define the canonical gateway contract and error catalogue in approved Stage 3 contracts.
- [ ] Record an approval in the [approval log](../process/approval-protocol.md#approval-log) if these controls are accepted.

## References

- Questions: [Q-017, Q-025, Q-026, Q-027, Q-034, Q-038](../foundation/open-questions.md)
- Assumptions: [A-058, A-061, A-068](../foundation/assumptions.md)
- Related ADRs: [ADR-0009](ADR-0009-sslcommerz-payment-module.md),
  [ADR-0010](ADR-0010-mongodb-data-access.md),
  [ADR-0014](ADR-0014-rest-api-contract-conventions.md)
- Related design: [payment architecture](../architecture/payment-architecture.md#5-server-side-verification),
  [API specification](../api/api-specification.md#8-sslcommerz-payment-lifecycle),
  [payment testing](../quality/payment-testing.md)
