# ADR-0008 — RBAC and operational scope enforcement

Status: **Proposed**
Stage: 2
Date: 2026-11-29
Decision owner: Project owner
Approval record: pending
Supersedes: none
Superseded by: none
Canonical index: [docs/README.md](../README.md)

## Context

The owner confirmed exactly three primary roles but no final duties, access boundaries
or role hierarchy (Q-016, Q-021, Q-029, A-028, A-031, A-040). The role-permission matrix
was approved only as candidate analysis under APR-005. The architecture must still
describe how an Operator could be prevented from reaching resources outside an
authorized operational scope if such scope is later approved.

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| Flat roles + explicit permissions + mandatory resource scope | Deny by default; no unapproved hierarchy; supports Operator scoping | More policy data and checks |
| Role hierarchy with Admin as superset | Simple to reason about | Asserts unapproved superset access; violates Q-021 |
| Resource-only ACL without roles | Fine-grained | Contradicts the confirmed three-role model; harder to govern |

## Decision

Propose flat RBAC with three roles, explicit permissions and a mandatory
scope/ownership gate. A request is allowed only after authentication, role check,
permission check and resource-scope check all pass. Operator repository methods must
require a scope context; unscoped methods are not exposed to Operator surfaces. Admin is
not a universal data superset and has no in-product stage/slice/release approval
authority. Cross-role actions are denied by default. No permission in the candidate
matrix is promoted by this ADR.

## Consequences

### Positive

- Operators cannot access out-of-scope resources by construction if the design is
  implemented as proposed.
- No unapproved role hierarchy is introduced.
- Candidate permissions remain visibly candidate.

### Negative / costs

- Scope dimensions must be answered (Q-036) before data design.
- Every protected query needs a scope predicate and post-read assertion.
- Governance of scope assignments remains unconfirmed.

### Follow-up actions

- [ ] Answer Q-016, Q-021, Q-028, Q-029 and Q-036.
- [ ] Define permission and scope identifiers in Stage 3 only after approval.
- [ ] Record an approval in the [approval log](../process/approval-protocol.md#approval-log).

## References

- Questions: [Q-016, Q-021, Q-022, Q-028, Q-029, Q-036](../foundation/open-questions.md)
- Assumptions: [A-027, A-028, A-031, A-040](../foundation/assumptions.md)
- Related ADRs: [ADR-0007](ADR-0007-better-auth-integration.md)
- Related design: [security architecture](../architecture/security-architecture.md#7-operator-scope-enforcement),
  [role-permission matrix](../workflows/role-permission-matrix.md)
