# ADR-0007 — Better Auth as authentication stack component

Status: **Proposed**
Stage: 2
Date: 2026-11-29
Decision owner: Project owner
Approval record: pending
Supersedes: none
Superseded by: none
Canonical index: [docs/README.md](../README.md)

## Context

The owner first stated "We will use better auth for authentication", later clarified as
the Better Auth library (`better-auth`), and on 2026-11-29 added "Add better auth in the
stack" during architecture drafting. This is an owner-supplied stack addition. It does
not by itself approve the integration pattern, credential policy, session policy or
Stage 2 baseline. Related records are Q-005 and A-041.

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| Use Better Auth as the stack component and place the auth surface in `apps/web`, with API session validation | Honours owner input; keeps authentication concerns explicit; API remains authoritative for authorization | Integration details and credential policy remain open |
| Build a custom authentication system | Full control | Contradicts owner input; higher security risk |
| Defer all authentication design | No premature choice | Cannot answer the owner's architecture request or design protected boundaries |

## Decision

Propose Better Auth (`better-auth`) as the authentication stack component. The web
application presents the authentication surface; the API validates sessions on every
protected request and constructs the server-side principal used by the access-control
module. Roles, permissions and operational scopes remain RailwayGO authorization data,
not an implied Better Auth feature. Account fields, credential policy, cookie and
session lifetime, deployment configuration and registered/guest mechanics remain
blocked by Q-005, Q-031 and Q-030. This ADR is **Proposed** until an approval record is
made.

## Consequences

### Positive

- The owner's stack answer is recorded without inventing policy.
- Authentication and authorization remain separable.
- The API can deny requests even if the browser presents stale state.

### Negative / costs

- Exact Better Auth adapter/configuration pattern is not approved.
- Q-005 is only partially answered because deployment technology remains open.
- Guest booking needs a separate confirmed retrieval mechanism.

### Follow-up actions

- [ ] Update owner specification and canonical registers with the stack addition.
- [ ] Answer Q-005, Q-030 and Q-031 before approving integration details.
- [ ] Record an approval in the [approval log](../process/approval-protocol.md#approval-log).

## References

- Questions: [Q-005, Q-024, Q-030, Q-031](../foundation/open-questions.md)
- Assumptions: [A-041, A-042](../foundation/assumptions.md)
- Related ADRs: [ADR-0006](ADR-0006-frontend-architecture.md),
  [ADR-0008](ADR-0008-rbac-and-operational-scope.md)
- Related design: [security architecture](../architecture/security-architecture.md#4-better-auth-integration)
