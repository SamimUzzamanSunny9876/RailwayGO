# Security Architecture

Status: **Draft** (D-048, Stage 2 preparatory analysis). Proposed controls only; no
permission, credential policy, compliance standard or monitoring provider is approved.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose

This document proposes authentication, authorization, data protection, error handling,
logging and monitoring for RailwayGO. It designs mechanisms around unresolved decisions
rather than inventing rules. Better Auth (`better-auth`) is the owner-added stack
component; its integration pattern remains a proposed ADR (ADR-0007) because the Stage 2
baseline is not approved.

## 2. Security evidence and limits

| Input | Consequence |
| ----- | ----------- |
| [SC-004](../requirements/srs.md#8-system-constraints) | Exactly three primary roles; no fourth role is introduced. |
| [A-028, A-040](../foundation/assumptions.md) | No Admin/Operator duty or final permission exists. |
| [Role-permission matrix](../workflows/role-permission-matrix.md) | Candidate permissions only under APR-005; no grant is final. |
| [Q-021, Q-029](../foundation/open-questions.md) | Access boundaries and promotion of candidates are unresolved. |
| [Q-007](../foundation/open-questions.md) | Security, privacy and compliance standards are unconfirmed. |
| [Q-031](../foundation/open-questions.md) | Credential and profile policy is unresolved. |
| [Q-034](../foundation/open-questions.md) | Payment verification rules are unresolved. |
| [AC-004](../requirements/acceptance-criteria.md) | In-product Admin has no stage/slice/release approval authority. |

## 3. Security principles

| ID | Principle |
| -- | --------- |
| SP-01 | Deny by default; allow only after authentication, permission and scope checks pass. |
| SP-02 | No role is a superset of another; Admin is not a universal data reader. |
| SP-03 | Authorization is evaluated at the API boundary on every request. |
| SP-04 | Client-supplied role, ownership, amount and payment outcome are untrusted. |
| SP-05 | Operator queries are scope-bound before a database query is constructed. |
| SP-06 | Secrets never enter the browser bundle, logs, contracts or error responses. |
| SP-07 | Payment callbacks are untrusted until verified. |
| SP-08 | Security-relevant changes append audit records. |
| SP-09 | Logs are structured, correlated and redacted. |
| SP-10 | No compliance standard, retention period or numeric target is asserted. |

## 4. Better Auth integration

```mermaid
flowchart LR
    B[Browser] -->|credentials / session cookie| BA[Better Auth in web app]
    BA -->|session reference| API[API auth middleware]
    API -->|validate session through Better Auth integration| AUTH[(Auth records)]
    API -->|principal + roles + scopes| RBAC[Access control module]
    RBAC -->|decision| APP[Application service]
    BA -. exact placement/configuration .-> Q005[Q-005 / ADR-0007]
```

### 4.1 Boundary proposal

- Better Auth owns authentication records and session validation.
- The web application presents the authentication surface and forwards the session
  reference to the API.
- The API validates the session on every protected request and constructs a server-side
  principal; browser-provided role claims are ignored.
- Roles and operational scopes are authorization data owned by RailwayGO, not an
  implied feature of Better Auth.
- Account fields, credential policy, session lifetime and cookie policy remain Q-005 /
  Q-031 decisions.
- Guest booking needs a separate, confirmed retrieval mechanism (Q-030); it is not
  treated as a registered session.

## 5. Authentication flow

```mermaid
sequenceDiagram
    participant U as User
    participant W as Web app / Better Auth
    participant A as API auth middleware
    participant AC as Access control
    participant S as Application service

    U->>W: Sign in
    W->>W: Better Auth authenticates
    W-->>U: Session cookie
    U->>W: Protected action
    W->>A: REST request + session reference
    A->>A: Validate session
    A->>AC: principal + requested action + resource
    AC-->>A: allow / deny
    A->>S: Allow only if permitted
    S-->>W: Response
```

Failed authentication returns `401`. Successful authentication does not imply
authorization.

## 6. RBAC and role boundaries

### 6.1 Decision model

```mermaid
flowchart LR
    P[Principal] --> R[Roles]
    R --> PERM[Permissions]
    P --> SCOPE[Scope assignments]
    REQ[Requested action + resource] --> POL[Policy evaluation]
    R --> POL
    PERM --> POL
    SCOPE --> POL
    POL --> D{All checks pass?}
    D -- no --> DENY[Deny]
    D -- yes --> ALLOW[Allow]
```

A request must pass all four gates:

1. **Authentication** — valid Better Auth session or approved guest mechanism.
2. **Role gate** — the role is allowed to request the action category.
3. **Permission gate** — a specific permission exists and is approved.
4. **Scope/ownership gate** — the resource is within the principal's assigned scope.

### 6.2 Role summary

| Role | Proposed boundary | Explicitly not allowed |
| ---- | ----------------- | ---------------------- |
| Passenger | Own account, own booking and own payment artefacts once ownership is confirmed (Q-021, Q-030) | Other passengers' resources; Admin/Operator surfaces; cross-role actions |
| Operator | Assigned operational scope only; scope dimensions pending Q-036 | Unscoped queries; other Operators' scope unless explicitly assigned; governance; in-product stage approval |
| Admin | Candidate governance/configuration surfaces only after approval | Universal data access; acting as an Operator by default; stage/slice/release approval inside the product |
| Cross-role | Denied by default | Assisted booking, escalation, delegation until Q-022/Q-028 are approved |

The candidate matrix in the [role-permission matrix](../workflows/role-permission-matrix.md)
is input only; Q-029 must be resolved before any row becomes an approved permission.

## 7. Operator scope enforcement

Operators cannot access resources outside their authorized operational scope because
scope is a mandatory part of the data-access path, not an optional filter.

```mermaid
flowchart TB
    REQ[Operator request] --> AUTH[Authenticate]
    AUTH --> PERM{Permission approved?}
    PERM -- no --> DENY[403]
    PERM -- yes --> SCOPE[Resolve assigned scope]
    SCOPE --> NONE{Scope present?}
    NONE -- no --> DENY
    NONE -- yes --> QUERY[Build repository query<br/>with scope predicate]
    QUERY --> DB[(MongoDB)]
    DB --> RESULT[Scope-filtered result]
    RESULT --> CHECK[Post-read assertion<br/>resource in scope]
    CHECK -- fail --> DENY
    CHECK -- pass --> ALLOW[Return result]
```

### 7.1 Enforcement rules

| ID | Rule |
| -- | ---- |
| OS-01 | Operator repository methods require a scope context argument. |
| OS-02 | Unscoped list/read methods are not exposed to Operator surfaces. |
| OS-03 | Scope is resolved server-side from the principal, never from query parameters. |
| OS-04 | Both read and write paths apply the scope predicate. |
| OS-05 | A post-read assertion denies a resource if the predicate cannot be proven. |
| OS-06 | Scope assignment changes are admin-governed candidates and append an audit record. |
| OS-07 | Cross-scope access is denied even if the resource identifier is known. |
| OS-08 | Scope dimensions remain Q-036; no route, zone, station or train scope is asserted. |

This is a structural guarantee for the proposed architecture. It does not grant any
Operator permission.

## 8. Data and application security controls

| Area | Proposal | Status |
| ---- | -------- | ------ |
| Transport | HTTPS for all browser/web/API/gateway traffic | Proposed |
| Input validation | Validate all REST inputs at the transport boundary | Proposed; catalogue Stage 3 |
| Output encoding | Framework default plus safe error mapping | Proposed |
| CORS | Explicit allowlist for browser origins once deployment is confirmed | Q-037 |
| CSRF | Required for cookie-based state-changing web requests if cookies are used | Q-005/Q-031 |
| Rate limiting | Candidate control for auth and payment endpoints; thresholds not asserted | Q-007 |
| Password/credential storage | Owned by Better Auth; no custom credential store | ADR-0007 pending |
| Secrets | Backend environment/secret store; never source or browser | Proposed |
| Database | Network-restricted to API; least-privilege application account | Q-037 |
| Encryption | TLS in transit; at-rest encryption depends on platform/database configuration | Q-037 |
| PII minimisation | Store only fields confirmed in Stage 3; redact logs | Q-030/Q-031 |
| Audit | Append-only security, governance and payment events | Retention Q-038 |
| Dependency hygiene | Review and scanning before release | Standard Q-007 |

No security compliance certification or standard is claimed.

## 9. Error handling

All API errors pass through one boundary mapper. The proposed response shape carries a
stable code, safe message and correlation ID; exact fields are Stage 3 contract work.

```mermaid
flowchart LR
    E[Exception or policy failure] --> M[Central error mapper]
    M --> C{Class}
    C -- validation --> V[400 + field-safe detail]
    C -- authn --> A[401]
    C -- authz --> Z[403]
    C -- not found --> N[404 or safe opaque response]
    C -- conflict --> CF[409]
    C -- dependency --> D[502/503 safe message]
    C -- unknown --> U[500 generic message]
    V --> L[Structured log with correlation ID]
    A --> L
    Z --> L
    N --> L
    CF --> L
    D --> L
    U --> L
```

| Class | Client response | Server log |
| ----- | --------------- | ---------- |
| Authentication | Generic `401` | Reason code, correlation ID, no credentials |
| Authorization | Generic `403` | Principal ID, action, resource, scope decision |
| Validation | `400` with field-safe messages | Field names and redacted values |
| Payment verification | Safe failure message | Verification result and transaction ID, no signature material |
| Database/gateway failure | Safe dependency error | Error class and correlation ID |
| Unknown | Generic `500` | Full internal diagnostic under access control |

Error codes and a canonical catalogue are Stage 3 deliverables.

## 10. Logging and monitoring

### 10.1 Logging model

- Structured events with timestamp, level, correlation ID, module, actor reference,
  action, resource reference and outcome.
- Correlation ID is created at the web/API boundary and propagated to payment callbacks.
- Redaction rules remove credentials, session tokens, gateway secrets and unnecessary
  passenger data.
- Audit events are append-only; operational logs may have a different retention policy.
- No raw gateway payload containing sensitive fields is written to ordinary logs.

### 10.2 Monitoring model

| Signal | Proposed use | Status |
| ------ | ------------ | ------ |
| Health endpoint | Process and MongoDB reachability | Proposed; no provider |
| Request metrics | Count, latency class, status class by module | Proposed; no target |
| Payment events | Initiation, verification, duplicate callback, transition applied | Proposed hooks |
| Security events | Auth failure, authorization denial, scope denial | Proposed hooks |
| Audit trail | Governance and payment state changes | Proposed; retention open |
| Alerts | Not designed | Q-007/Q-038 |

No analytics/KPI data source is assumed (EI-004). Monitoring design must not be used to
claim KPI measurement until Q-020 is answered.

## 11. Alternatives and trade-offs

| Area | Proposal | Alternative | Trade-off |
| ---- | -------- | ----------- | --------- |
| Auth | Better Auth stack component | Custom auth | Owner-specified; integration still open |
| Role model | Flat roles with permissions and scopes | Role hierarchy | Avoids unapproved superset relationships |
| Operator scope | Mandatory predicate on all data access | Application filter after fetch | Stronger denial; more repo discipline |
| Admin authority | Governance candidate only | Universal admin superset | Prevents unapproved data access; may need future delegation |
| Error format | Central structured mapper | Framework default errors | Better consistency; Stage 3 catalogue needed |
| Logging | Structured and correlated | Free-form text | Better investigation; requires redaction discipline |
| Monitoring | Provider-agnostic hooks | Vendor SDK now | Portable; alerts deferred |

## 12. Approval request

Approve D-048 as security architecture analysis only. It grants no permission, adopts
no compliance standard and approves no credential, session, retention or alerting rule.
Resolve Q-005, Q-007, Q-021, Q-029, Q-030, Q-031, Q-034, Q-036 and Q-038 before
promoting this design. See [SR-003](../stages/02-architecture/SR-003.md#9-approval-request).
