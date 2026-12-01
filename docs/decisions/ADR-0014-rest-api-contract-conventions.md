# ADR-0014 — REST API contract conventions

Status: Proposed
Stage: 3 (preparatory analysis; Stage 3 entry on Hold)
Date: 2026-12-01
Decision owner: Project owner
Approval record: pending
Supersedes: none
Superseded by: none
Canonical index: [docs/README.md](../README.md)

## Context

REST is an owner-fixed API style, but no contract conventions are approved. The Draft
[API specification](../api/api-specification.md) and [OpenAPI document](../api/openapi.yaml)
need consistent versioning, error, validation, correlation, idempotency and
authorization rules. Authentication transport, role permissions, search criteria,
booking ownership and gateway fields remain unresolved under Q-005, Q-013, Q-021,
Q-025–Q-027, Q-030–Q-034 and Q-036.

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| URI major version, JSON, Problem Details, explicit idempotency/correlation headers and deny-by-default authorization | Predictable contracts, safe retries, traceable failures | Requires contract governance and careful error-code discipline |
| Header-only versioning with ad hoc error bodies | Smaller paths | Harder to review, cache and document; inconsistent client handling |
| GraphQL or RPC-style actions | Flexible queries | Conflicts with the owner-fixed REST style |

## Decision

Propose REST over HTTPS under `/api/v1`, JSON bodies, ISO 8601 UTC timestamps, opaque
resource IDs, URI major-version bumps for breaking changes, Problem Details-style
errors, `Idempotency-Key` for side-effecting operations, `X-Correlation-Id` propagation,
and server-side deny-by-default authorization with role, ownership and candidate scope
predicates. Candidate status codes and error families are listed in D-086/D-087. Better
Auth is a confirmed stack component, but its integration and session transport remain
unapproved. This ADR approves no endpoint, schema, permission, status transition or code.

## Consequences

### Positive

- Provides a single Draft convention for prose and OpenAPI contracts.
- Makes retries and incident tracing explicit before implementation.
- Prevents client-supplied role or payment claims from becoming authoritative.

### Negative / costs

- Error codes and schemas require Stage 3 review.
- Authorization rules cannot be finalized before Q-016, Q-021, Q-029, Q-032 and Q-036.
- Versioning policy needs a future contract owner and release process.

### Follow-up actions

- [ ] Resolve Q-005, Q-013, Q-021, Q-025–Q-027, Q-030–Q-034 and Q-036.
- [ ] Approve Stage 3 contracts and a canonical error catalogue.
- [ ] Record an approval in the [approval log](../process/approval-protocol.md#approval-log) if these conventions are accepted.

## References

- Questions: [Q-005, Q-013, Q-021, Q-025–Q-027, Q-030–Q-034, Q-036](../foundation/open-questions.md)
- Assumptions: [A-067](../foundation/assumptions.md)
- Related ADRs: [ADR-0008](ADR-0008-rbac-and-operational-scope.md),
  [ADR-0011](ADR-0011-error-handling-and-observability.md),
  [ADR-0013](ADR-0013-mongodb-aggregate-and-indexing-direction.md),
  [ADR-0015](ADR-0015-sslcommerz-callback-verification-and-idempotency.md)
- Related design: [API specification](../api/api-specification.md),
  [OpenAPI document](../api/openapi.yaml)
