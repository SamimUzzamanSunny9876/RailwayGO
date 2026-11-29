# ADR-0011 — Error handling and observability model

Status: **Proposed**
Stage: 2
Date: 2026-11-29
Decision owner: Project owner
Approval record: pending
Supersedes: none
Superseded by: none
Canonical index: [docs/README.md](../README.md)

## Context

The SRS contains unresolved security, performance, availability and accessibility
standards (Q-007). KPI definitions exist without data sources (Q-020). No monitoring or
analytics provider is confirmed. The architecture still needs safe error responses and
correlatable logs for debugging payment and authorization flows.

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| Central error mapper + structured correlated logs + provider-agnostic metrics hooks | Consistent responses, safer disclosure, portable | Catalogue and alerting deferred |
| Framework default errors and logs | Minimal design work | Leaks details; poor correlation; inconsistent APIs |
| Vendor-specific observability SDK now | Fast dashboards | Assumes unapproved provider; couples architecture |

## Decision

Propose one API error boundary that maps exceptions to a consistent structured error
response with a safe message, stable code and correlation ID. Internal diagnostics stay
in structured server logs. Logging uses correlation IDs propagated from web to API and
through payment callbacks, with redaction of credentials, tokens, gateway secrets and
unnecessary passenger data. Health and metric hooks are provider-agnostic. Alerting,
retention, numeric targets and KPI measurement remain open (Q-007, Q-020, Q-038).

## Consequences

### Positive

- Reduces accidental disclosure of internal or gateway details.
- Makes payment and authorization incidents traceable.
- Does not assume an analytics or monitoring vendor.

### Negative / costs

- Requires a Stage 3 error catalogue and field contract.
- Alerts cannot be designed until standards and sinks are confirmed.
- Redaction rules need review in an approved slice.

### Follow-up actions

- [ ] Answer Q-007, Q-020 and Q-038.
- [ ] Create the Stage 3 error catalogue.
- [ ] Record an approval in the [approval log](../process/approval-protocol.md#approval-log).

## References

- Questions: [Q-007, Q-020, Q-038](../foundation/open-questions.md)
- Assumptions: [A-021, A-022](../foundation/assumptions.md)
- Related ADRs: [ADR-0009](ADR-0009-sslcommerz-payment-module.md)
- Related design: [security architecture](../architecture/security-architecture.md#9-error-handling),
  [security architecture logging](../architecture/security-architecture.md#10-logging-and-monitoring)
