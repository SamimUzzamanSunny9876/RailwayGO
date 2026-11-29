# Software Architecture

Status: **Draft** (D-043, Stage 2 preparatory analysis). Proposed architecture only;
not an approved architecture baseline and not implementation authorization.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This document describes the proposed RailwayGO software architecture using the
owner-fixed technology stack, the approved product direction, the approved candidate
workflow analysis and the Draft MVP scope. It is written while Stage 2 entry is on
**Hold**: Stage 1 has no approved requirements baseline, and Q-002, Q-005 and Q-011
remain unresolved. The mandatory entry review is recorded in
[SR-003](../stages/02-architecture/SR-003.md).

No diagram, module, sequence or decision below approves a feature, permission,
business rule, schema, endpoint or implementation slice. The canonical ADRs are in
[docs/decisions](../decisions/README.md); the
[architecture decisions index](decisions/README.md) is a navigation aid only.

## 2. Evidence base and limits

| Input | Status | How it is used |
| ----- | ------ | -------------- |
| [AGENTS.md §4](../../AGENTS.md#4-owner-supplied-project-specifications) | Approved owner specification | Fixes the stack: monorepo, npm workspaces, TypeScript, Next.js, shadcn/ui, Tailwind CSS, Node.js REST API, MongoDB and SSLCommerz. Better Auth (`better-auth`) was added by the owner on 2026-11-29. |
| [Product vision](../product/product-vision.md) and [goals](../product/product-goals.md) | Approved product direction (APR-004) | Defines access and transparency as direction; no technical choice. |
| [Workflow documents](../workflows/) | Approved candidate analysis only (APR-005) | Supplies trace links and possible interactions; no workflow or permission is approved. |
| [SRS](../requirements/srs.md) and [traceability](../requirements/requirements-traceability.md) | Draft | Supplies requirement IDs and status labels; not a baseline. |
| [MVP scope](../product/mvp-scope.md) and [prioritization](../product/feature-prioritization.md) | Draft proposal | Supplies candidate MVP boundaries; Q-035 is open. |
| [Open questions](../foundation/open-questions.md) and [assumptions](../foundation/assumptions.md) | Living registers | Name every unresolved premise; no fallback is treated as a decision. |

No railway operator, route, zone, class, schedule, fare, inventory source, payment
method, fee, settlement rule, notification provider, analytics source, deployment
target or numeric quality target is asserted (SC-006, Q-007, Q-013, Q-014, Q-017,
Q-020, Q-037).

## 3. Architecture principles

| ID | Principle | Consequence |
| -- | --------- | ----------- |
| AP-01 | Respect the fixed stack | No technology is replaced; new choices are proposed through ADRs. |
| AP-02 | Keep business rules out of the architecture proposal | Unanswered questions remain unresolved; the design provides places for rules, not the rules themselves. |
| AP-03 | Deny by default | Access is rejected unless authentication, permission and resource scope all pass. |
| AP-04 | One authoritative backend | The Next.js app never reads MongoDB or holds payment credentials directly. |
| AP-05 | Explicit module boundaries | Cross-module access goes through application services, not direct repository access. |
| AP-06 | Assume callbacks can repeat | Payment initiation and IPN handling are designed to be idempotent. |
| AP-07 | Do not trust client state | Payment outcome, price, role and ownership are re-checked server-side. |
| AP-08 | Observability is a first-class module | Correlation IDs and structured logs are designed before implementation. |
| AP-09 | Deploy-agnostic core | Application modules do not depend on a hosting provider. |
| AP-10 | Documentation precedes code | No workspace, schema, endpoint or configuration is created before its stage approval. |

## 4. Overall architecture pattern

The proposal is a **modular monolith REST API** with a **component-based Next.js
frontend** and shared TypeScript packages. This favours strong boundaries with low
operational complexity while requirements and permissions are still unresolved.

```mermaid
flowchart TB
    subgraph Actors
        PAX[Passenger]
        OPR[Operator<br/>candidate role]
        ADM[Admin<br/>candidate role]
        OWNER[Project owner<br/>outside product approval]
    end

    subgraph RailwayGO
        WEB[Next.js web app<br/>apps/web]
        API[Node.js REST API<br/>apps/api<br/>modular monolith]
        PKG[TypeScript packages<br/>contracts / shared / config / ui]
        DB[(MongoDB)]
    end

    GW[SSLCommerz<br/>external payment gateway]

    PAX --> WEB
    OPR -. candidate only .-> WEB
    ADM -. candidate only .-> WEB
    OWNER -. approval outside product .-> API
    WEB -->|REST JSON| API
    API -->|repository calls| DB
    API -->|server-side HTTPS| GW
    GW -->|IPN / callback| API
    PKG -. build-time imports .-> WEB
    PKG -. build-time imports .-> API
```

### 4.1 Why a modular monolith

- It keeps booking, payment and access-control consistency inside one transaction
  boundary while seat-hold and payment-state rules are still unanswered (Q-025,
  Q-027, Q-034).
- It avoids premature service decomposition where no Admin or Operator duty is
  confirmed (A-028).
- It preserves a migration path: a module can later become a service without changing
  the frontend contract if module interfaces remain the only cross-module access path.

Trade-offs are recorded in [ADR-0005](../decisions/ADR-0005-modular-monolith-application-pattern.md).

## 5. Frontend architecture

The frontend is a Next.js application using shadcn/ui and Tailwind CSS. The proposed
workspace placement is `apps/web`; shadcn/ui primitives and Tailwind configuration are
proposed in `packages/ui`, subject to Q-002 and ADR-0004.

```mermaid
flowchart LR
    B[Browser] --> RSC[Next.js App Router<br/>server components]
    RSC --> APIClient[Server-side REST client]
    RSC --> UI[Client components<br/>shadcn/ui + Tailwind]
    UI --> RH[Next.js route handlers<br/>thin BFF for browser mutations]
    RH --> APIClient
    APIClient --> API[Node.js REST API]
    APIClient -. never .-> DB[(MongoDB)]
    B -. secrets never exposed .-> GW[SSLCommerz]
```

| Layer | Responsibility | Constraint |
| ----- | -------------- | ---------- |
| App Router pages | Routing, server-rendered reads, metadata and initial state | No business rule calculation. |
| Server components | Fetch data from the API, render read-oriented views | Never access MongoDB directly. |
| Client components | Interaction, form state and accessible UI behaviour | Use shadcn/ui patterns; no gateway secret or privileged token. |
| Route handlers | Thin backend-for-frontend for mutations and cookie forwarding | No domain logic; delegate to the REST API. |
| `packages/ui` | Shared primitives and Tailwind theme | No framework-specific business imports. |
| `packages/contracts` | Request/response types | Types only; no runtime logic. |

Authentication state is held by Better Auth through the web application; every
authoritative decision is re-checked by the API. See
[security-architecture.md](security-architecture.md#4-better-auth-integration).

## 6. Backend architecture

The Node.js REST API is proposed as a modular monolith with four internal layers. The
HTTP framework remains open under Q-011; this architecture does not assume Express.

```mermaid
flowchart TB
    REQ[HTTP request] --> MW[Middleware<br/>correlation ID, auth, validation, error boundary]
    MW --> ROUTE[Route controller<br/>REST adapter]
    ROUTE --> APP[Application service<br/>use-case orchestration]
    APP --> DOMAIN[Domain module<br/>rules and state transitions]
    APP --> INFRA[Infrastructure adapters<br/>MongoDB, SSLCommerz, logging]
    DOMAIN --> INFRA
    INFRA --> RES[Response mapper<br/>Problem Details + contracts]
    RES --> REQ
```

| Layer | Responsibility | Must not do |
| ----- | -------------- | ----------- |
| Transport | REST routing, status codes, validation, authentication extraction | Contain business rules. |
| Application | Orchestrate one use case, enforce idempotency, open transactions | Reach directly into another module's collections. |
| Domain | Own module state transitions and invariants | Import HTTP, MongoDB or framework code. |
| Infrastructure | Repository implementations, gateway adapter, logger, config | Define business policy. |

## 7. Application boundaries

| Workspace / boundary | Proposed responsibility | Depends on | Forbidden dependency |
| -------------------- | ----------------------- | ---------- | -------------------- |
| `apps/web` | Next.js UI and thin BFF | `packages/contracts`, `packages/ui`, `packages/shared`, `packages/config` | MongoDB, SSLCommerz secrets, `apps/api` internals |
| `apps/api` | REST API and module orchestration | All packages except `packages/ui` | Frontend code |
| `packages/contracts` | Shared types only | None | Runtime logic, apps, frameworks |
| `packages/shared` | Pure helpers | None | Next.js, Node HTTP framework, React, MongoDB driver |
| `packages/config` | Typed configuration values | `packages/contracts` only if types are needed | Apps, secrets in source |
| `packages/ui` | shadcn/ui primitives and Tailwind theme | React and Tailwind only | API clients, domain types beyond contracts |

Dependency direction is **apps → packages**. A shared package must never depend on
an app. The proposed layout is not created and not approved (Q-002, A-001, ADR-0004).

## 8. Module responsibilities

Detailed ownership is in [module-design.md](module-design.md#3-backend-modules).

| Module | Proposed responsibility | Current status |
| ------ | ----------------------- | -------------- |
| Identity / auth | Better Auth integration, session validation, principal construction | Better Auth is a stack component; mechanics pending Q-005/Q-031 |
| Access control | Role, permission and resource-scope evaluation | Pattern proposed; no permission approved (Q-021, Q-029) |
| Passenger | Guest and registered account lifecycle, own-booking access | Capabilities confirmed; fields open (Q-030–Q-032) |
| Search and availability | Journey query and seat-availability read model | Capability confirmed; source open (Q-013, Q-014, Q-033) |
| Booking | Draft, creation, view, cancellation and state persistence | Capabilities confirmed; effects open (Q-025, Q-026) |
| Payments | SSLCommerz initiation, verification, IPN, transaction tracking, synchronisation | Gateway confirmed; internals candidate (Q-027, Q-034) |
| Operations | Operator/Admin candidate surfaces and scoped maintenance | No duty confirmed (Q-016, Q-028) |
| Observability | Correlation IDs, structured logs, health, metrics hooks | Provider and standards open (Q-007, Q-038) |
| Platform | Error model, configuration, validation helpers | Standards open (Q-007) |

## 9. Communication patterns

| Pattern | Proposal | Reason | Limit |
| ------- | -------- | ------ | ----- |
| Browser → web | HTTPS, cookie-based authenticated session | Keeps secrets off the client | Cookie policy pending Q-031/Q-005 |
| Web → API | Server-side REST JSON over HTTPS with correlation ID | One authoritative backend | Endpoint shapes are Stage 3 work |
| API → MongoDB | Repository interfaces with typed document mappings | Testability and module isolation | Collections are candidates until Stage 3 |
| API → SSLCommerz | Server-side HTTPS adapter with credentials from environment | Gateway secrets never leave the backend | Exact validation contract pending Q-034 |
| SSLCommerz → API | IPN/callback to a dedicated public endpoint | Outcome must be verified server-side | Retry and response semantics pending Q-034 |
| Internal module calls | Direct application-service calls through interfaces | No message broker is assumed | Events remain in-process candidates |

No WebSocket, queue, service mesh, GraphQL, gRPC or analytics pipeline is introduced.
Alternatives and trade-offs are in [section 15](#15-alternatives-and-trade-offs).

## 10. Data and persistence overview

MongoDB is the primary database. The API owns all database access. Proposed patterns:

- Repository per aggregate; no collection object is shared across modules.
- Unit-of-work boundary per request or callback using a MongoDB session where multiple
  documents must change together.
- Read models for search and availability may be rebuilt; no official inventory source
  is assumed.
- Idempotency and gateway transaction records use unique indexes.
- Referential integrity for cross-document invariants is enforced in the application
  until a transaction is available; no client-side DB access exists.

Canonical data design is Stage 3. Architecture-level modelling, indexing and
transaction requirements are in [module-design.md](module-design.md#5-data-access-patterns).

## 11. Authentication, authorization and access boundaries

```mermaid
flowchart LR
    REQ[Request] --> AUTH{Authenticated?}
    AUTH -- no --> DENY[401]
    AUTH -- yes --> ROLE{Role allows action?}
    ROLE -- no --> DENY403[403]
    ROLE -- yes --> PERM{Permission allows action?}
    PERM -- no --> DENY403
    PERM -- yes --> SCOPE{Resource within scope?}
    SCOPE -- no --> DENY403
    SCOPE -- yes --> ALLOW[Allow]
```

| Role | Proposed access boundary | Status |
| ---- | ------------------------ | ------ |
| Passenger | Own account and own booking/payment artefacts only; guest access requires a confirmed retrieval mechanism | Capability confirmed; boundary not final (Q-021, Q-030) |
| Operator | Assigned operational scope only; every query and mutation carries a scope predicate | Structural proposal; scope dimensions and duties open (Q-016, Q-021, Q-036) |
| Admin | Governance/configuration surfaces; not a universal data superset and no in-product stage approval authority | Structural proposal; duties open (Q-016, Q-021, AC-004) |
| Cross-role | Assisted booking, escalation and delegation denied by default | Hypotheses only (Q-022, Q-028) |

Operators cannot access resources outside an authorized operational scope because the
scope predicate is applied in the application service **before** a repository query is
built, and unscoped repository methods are not exposed to the Operator surface. Full
rules are in [security-architecture.md](security-architecture.md#6-rbac-and-role-boundaries).

## 12. Error handling

- All API errors are mapped at one boundary to a consistent structured error body.
- Security-sensitive failures return the least informative safe response.
- Validation failures identify fields but never echo secrets.
- Every error response carries a correlation ID; internal details stay in server logs.
- Payment callback failures are distinguishable from booking failures but never
  disclose gateway credentials or signature material.

Canonical error catalogue is Stage 3. The proposed model is in
[security-architecture.md](security-architecture.md#9-error-handling).

## 13. Logging and monitoring

- Structured logs use a correlation ID propagated from web to API to gateway callback.
- Log levels and redaction rules are configured outside source code.
- Health endpoints report process and database reachability without exposing data.
- Metrics hooks are designed provider-agnostically; no analytics service is assumed.
- Payment callbacks log verification result, transaction ID and state transition, never
  raw secrets or full passenger details.

Standards, retention and alerting remain open (Q-007, Q-038).

## 14. Security and scalability

Security architecture is in [security-architecture.md](security-architecture.md). The
core controls are TLS, Better Auth session validation, deny-by-default RBAC, scoped
queries, server-side payment verification, secret isolation, input validation, audit
logging and PII redaction.

Scalability and maintainability are addressed by:

- stateless API processes so instances can be added without shared application state;
- MongoDB sessions kept short and limited to real consistency boundaries;
- module interfaces that allow later extraction without frontend changes;
- shared contracts that prevent duplicated data shapes;
- idempotent payment handling under callback retries;
- dependency direction enforced by review and, when approved, workspace lint rules;
- no capacity, latency or availability target until Q-007 is answered.

## 15. Alternatives and trade-offs

| Area | Chosen proposal | Alternative | Trade-off |
| ---- | --------------- | ----------- | --------- |
| Backend shape | Modular monolith | Microservices | Simpler consistency now; less independent scaling later. |
| Frontend data access | Server components + thin BFF | Browser directly calls REST API | Fewer CORS/secret issues; one extra hop in the web tier. |
| API framework | Undecided, adapter layer proposed | Commit to Express now | Avoids inventing an unapproved choice; delays some tooling decisions. |
| Module coupling | Application-service interfaces | Direct repository access | More indirection; protects boundaries and testability. |
| Payment integration | Dedicated backend module | Inline booking checkout logic | More structure; clearer verification and idempotency. |
| Consistency | MongoDB transactions where required | Eventual consistency everywhere | Stronger booking/payment integrity; slightly higher write cost. |
| Identity | Better Auth stack component | Custom auth | Owner-specified library; integration details still pending. |
| Observability | Provider-agnostic structured logs | Vendor-specific SDK from day one | Portable; deferred alerting capability. |

## 16. Significant decisions

| ADR | Title | Status |
| --- | ----- | ------ |
| [ADR-0004](../decisions/ADR-0004-monorepo-workspace-boundaries.md) | Monorepo workspace boundaries and dependency direction | Proposed |
| [ADR-0005](../decisions/ADR-0005-modular-monolith-application-pattern.md) | Modular monolith REST API pattern | Proposed |
| [ADR-0006](../decisions/ADR-0006-frontend-architecture.md) | Next.js frontend and thin BFF boundary | Proposed |
| [ADR-0007](../decisions/ADR-0007-better-auth-integration.md) | Better Auth as authentication stack component | Proposed |
| [ADR-0008](../decisions/ADR-0008-rbac-and-operational-scope.md) | RBAC and operational scope enforcement | Proposed |
| [ADR-0009](../decisions/ADR-0009-sslcommerz-payment-module.md) | Dedicated SSLCommerz payment module | Proposed |
| [ADR-0010](../decisions/ADR-0010-mongodb-data-access.md) | MongoDB data access and transaction strategy | Proposed |
| [ADR-0011](../decisions/ADR-0011-error-handling-and-observability.md) | Error handling and observability model | Proposed |

## 17. Approval request and blockers

The owner is asked to:

1. Approve or reject D-043–D-048 as Stage 2 **draft architecture analysis**. Approval
   as analysis would not approve any ADR, feature, permission or schema.
2. Answer Q-002 (workspace layout), Q-005 (Better Auth integration and deployment),
   Q-011 (REST framework), Q-036 (Operator scope dimensions), Q-037 (deployment target)
   and Q-038 (observability sink and retention).
3. Resolve Stage 1 first: approve the requirements baseline under Q-029, then confirm
   the proposed MVP boundary under Q-035.
4. Promote specific ADRs to `Accepted` only with an approval record in the
   [approval protocol](../process/approval-protocol.md#approval-log).

Until then Stage 2 entry remains **Hold**, no architecture baseline exists, and no
application code, schema, migration, infrastructure or configuration may be produced.
