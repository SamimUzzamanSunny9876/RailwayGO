# Module Design

Status: **Draft** (D-046, Stage 2 preparatory analysis). Proposed module boundaries
and data patterns only; not an approved schema, permission model or implementation.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose

This document proposes module ownership, dependency rules and MongoDB patterns for the
[modular monolith](software-architecture.md#4-overall-architecture-pattern). It gives
unresolved business rules a place to live without deciding those rules. All collection
names, fields, states and indexes below are architectural candidates for Stage 3, not
approved data design.

## 2. Module map

```mermaid
flowchart TB
    subgraph Edge[Edge modules]
        HTTP[REST transport]
        AUTHN[Auth middleware]
        ERR[Error / validation]
        OBS[Observability]
    end

    subgraph Core[Application modules]
        ID[Identity]
        AC[Access control]
        PAX[Passenger]
        SEA[Search & availability]
        BOK[Booking]
        PAY[Payments]
        OPS[Operations<br/>candidate]
    end

    subgraph Infra[Infrastructure adapters]
        REPO[MongoDB repositories]
        SSL[SSLCommerz adapter]
        LOG[Structured logger]
        CFG[Typed config]
    end

    HTTP --> AUTHN
    HTTP --> ERR
    AUTHN --> AC
    HTTP --> ID
    HTTP --> PAX
    HTTP --> SEA
    HTTP --> BOK
    HTTP --> PAY
    HTTP --> OPS
    PAX --> AC
    SEA --> AC
    BOK --> AC
    PAY --> AC
    OPS --> AC
    BOK --> SEA
    BOK --> PAY
    ID --> REPO
    PAX --> REPO
    SEA --> REPO
    BOK --> REPO
    PAY --> REPO
    PAY --> SSL
    OPS --> REPO
    AC --> REPO
    OBS --> LOG
    HTTP --> OBS
    CFG --> PAY
    CFG --> SSL
```

## 3. Backend modules

| Module | Owns | Exposes | Depends on | Forbidden access |
| ------ | ---- | ------- | ---------- | ---------------- |
| Identity | Better Auth integration, principal mapping, session validation | `authenticate(request)` | Access control, repositories for account/session data | Direct password handling outside Better Auth; client-supplied role claims |
| Access control | Role/permission evaluation, resource scope predicate, policy decision | `authorize(principal, action, resource)` | Identity, scoped policy data | Business state mutation; role grants from browser input |
| Passenger | Guest and registered passenger lifecycle, own-data reads | Passenger application service | Access control, repositories | Other passengers' data without an approved ownership rule |
| Search & availability | Journey query and seat-availability read models | Search and availability services | Repositories, typed config | Claiming an official inventory source; fare/schedule invention |
| Booking | Booking lifecycle, state persistence, cancellation orchestration | Booking application service | Access control, Search, Payments, repositories | Directly reading another module's collections |
| Payments | SSLCommerz initiation, verification, IPN, transaction tracking, state sync | Payment application service and callback handler | Access control, repositories, SSLCommerz adapter, config | Trusting browser outcome; storing gateway secrets in web |
| Operations | Candidate Admin/Operator surfaces and scoped queries | Operation application services | Access control, repositories | Unscoped data access for Operator; in-product stage approval |
| Observability | Correlation IDs, structured logging, health and metric hooks | Logger and health services | Config | Logging secrets or full passenger details |
| REST transport | HTTP adapters, status mapping, validation | Routes/controllers | Application modules, error mapper | Domain rules, direct repository calls |
| Platform config | Typed configuration and secret references | Config provider | None | Secrets in source control; browser exposure |

## 4. Frontend and shared modules

| Workspace / module | Responsibility | Constraint |
| ------------------ | -------------- | ---------- |
| `apps/web/app` | App Router pages, layouts and server-rendered reads | No DB or gateway access |
| `apps/web/components` | Client interaction components using shadcn/ui | No domain rules beyond presentation |
| `apps/web/lib/api-client` | Server-side REST client with correlation ID | Uses contract types; no secrets in browser bundle |
| `packages/ui` | Shared primitives and Tailwind theme | No API or domain imports |
| `packages/contracts` | Shared request/response types only | No runtime code |
| `packages/shared` | Pure helpers | No framework or driver imports |
| `packages/config` | Typed non-secret configuration values | No application imports |

Placement is a proposal under ADR-0004/ADR-0006 and Q-002.

## 5. Data access patterns

MongoDB is the primary database. The API is the sole accessor.

| Pattern | Proposal | Reason |
| ------- | -------- | ------ |
| Repository per aggregate | Each module owns repository interfaces and implementations | Prevents cross-module collection access |
| Unit of work | One MongoDB session per request/callback needing multiple writes | Keeps state transitions coherent |
| Read model | Search and availability use query-shaped projections | Avoids coupling passenger-facing reads to write aggregates |
| Snapshot in booking | Selected passenger and seat facts are copied into a booking record when a rule is approved | Reduces dependency on mutable profile/inventory records |
| Idempotency record | Unique key stored before side effects | Makes retries and callbacks safe |
| Append-only audit | Security and payment state changes append records | Supports investigation without rewriting history |
| Fail closed | Missing authorization or verification denies the action | Prevents unverified state changes |

Repository methods exposed to an Operator must require a scope argument. An unscoped
repository method is not part of the Operator surface.

## 6. Document modelling

Collection names are placeholders until Stage 3. Status values are candidates unless
the underlying question is answered.

| Collection / document | Proposed purpose | Key ownership | Status / blocker |
| --------------------- | ---------------- | ------------- | ---------------- |
| `users` / auth records | Better Auth principal and role linkage | Identity | Stack component confirmed; fields open (Q-005, Q-031) |
| `sessions` | Better Auth session state | Identity | Cookie/session policy open (Q-005, Q-031) |
| `passengerProfiles` | Registered passenger profile fields | Passenger | Fields open (Q-031) |
| `guestBookings` or guest references | Guest detail and retrieval mechanism | Passenger / Booking | Mechanism open (Q-030) |
| `journeys` | Journey query read model | Search | Criteria and attributes open (Q-013, Q-033) |
| `seatInventory` | Seat state and selected-seat visibility | Search / Booking | Source and state vocabulary open (Q-014, Q-025) |
| `bookings` | Booking aggregate and state history | Booking | Capability confirmed; transitions open (Q-026, Q-027) |
| `paymentTransactions` | SSLCommerz transaction record and outcome | Payments | Internals candidate (Q-034) |
| `idempotencyKeys` | Request/callback deduplication | Payments / Platform | Pattern proposed; retention open |
| `auditLogs` | Security, governance and payment audit trail | Access control / Observability | Retention open (Q-007, Q-038) |

### 6.1 Embedding versus referencing

| Relationship | Proposal | Trade-off |
| ------------ | -------- | --------- |
| Booking → passenger details | Embed an approved snapshot at creation | Stable record; duplication until rules are confirmed |
| Booking → payment transaction | Reference by transaction ID, with minimal status cached in booking | Avoids large embedded payment history; requires sync |
| Journey → seat inventory | Reference from a separate inventory document | Allows state changes without rewriting journey reads |
| Principal → roles/scopes | Reference stable role/scope identifiers | Central policy updates; requires authorize-time lookup or cache |

No embedding or referencing decision is approved; Stage 3 will make it canonical.

## 7. Indexing strategy

All indexes are candidate designs for Stage 3; none is created by this document.

| Collection | Candidate index | Purpose | Condition |
| ---------- | --------------- | ------- | --------- |
| `users` | unique email / identifiers where confirmed | Principal lookup and duplicate prevention | Fields confirmed under Q-031 |
| `sessions` | unique session identifier; TTL where approved | Fast validation and expiry | Session policy confirmed |
| `bookings` | unique booking reference when defined | Passenger retrieval and support | Retrieval rule confirmed (Q-030) |
| `bookings` | `{ ownerId, createdAt }` | Own-booking list | Ownership boundary confirmed (Q-021) |
| `bookings` | `{ status, createdAt }` | State queries | Status vocabulary confirmed (Q-027) |
| `seatInventory` | unique `{ journeyId, seatId }` | One authoritative seat state | Journey/seat identity confirmed (Q-013, Q-025) |
| `seatInventory` | `{ journeyId, state }` | Availability reads | State vocabulary confirmed (Q-025) |
| `paymentTransactions` | unique `idempotencyKey` | Prevent duplicate side effects | Q-034 |
| `paymentTransactions` | unique sparse `gatewayTransactionId` | Callback deduplication | Q-034 |
| `paymentTransactions` | `{ bookingId, createdAt }` | Booking payment history | Q-027 |
| `idempotencyKeys` | unique key with TTL | Retry safety without unbounded growth | Retention policy confirmed |
| `auditLogs` | `{ actorId, occurredAt }`, `{ resourceId, occurredAt }` | Investigation queries | Retention policy confirmed (Q-038) |

## 8. Transaction requirements

| ID | Operation | Proposed consistency boundary | Blocker |
| -- | --------- | ----------------------------- | ------- |
| TR-01 | Create booking and reserve/record selected seat | One MongoDB session spanning booking and seat state | Seat hold rule Q-025 |
| TR-02 | Initiate payment | Persist `INITIATED` transaction and idempotency key before calling SSLCommerz | Q-034 |
| TR-03 | Verified callback | One MongoDB session spanning transaction outcome and booking state transition | Q-027, Q-034 |
| TR-04 | Cancel booking | One MongoDB session spanning booking state, seat release where approved and refund record where approved | Q-026 |
| TR-05 | Duplicate callback | Unique index plus conditional update; no second state transition | Q-034 |
| TR-06 | Recreate availability read model | Rebuild projection from approved source | Q-014 |

No distributed ACID transaction with SSLCommerz is assumed. Cross-system correctness is
proposed through verification, idempotency, unique indexes and state synchronisation
inside the API. No retry count, timeout or reconciliation schedule is asserted.

## 9. Module communication

```mermaid
sequenceDiagram
    participant C as Client
    participant H as REST transport
    participant A as Access control
    participant B as Booking module
    participant P as Payments module
    participant G as SSLCommerz
    participant D as MongoDB

    C->>H: Create booking / initiate payment
    H->>A: authorize(principal, action, resource)
    A-->>H: allow or deny
    H->>B: create booking use case
    B->>D: session: booking + seat state
    B->>P: initiate payment(bookingId)
    P->>D: transaction + idempotency record
    P->>G: server-side initiation
    G-->>P: gateway session reference
    P-->>B: payment reference
    B-->>H: booking state + redirect instruction
    G->>H: IPN callback
    H->>P: verify and apply callback
    P->>G: server-side verification
    P->>D: session: transaction + booking state
```

Modules call application-service interfaces. Direct cross-module repository calls are
not permitted. In-process events may be used later but no broker is assumed.

## 10. Alternatives and trade-offs

| Area | Proposal | Alternative | Trade-off |
| ---- | -------- | ----------- | --------- |
| Repository ownership | Per aggregate/module | Shared generic repository | Clearer invariants; more interfaces |
| Booking data | Snapshot of passenger/seat facts | Live references only | Stable history; duplicate fields |
| Availability | Separate read model | Derive on every request | Faster reads; rebuild complexity |
| Consistency | MongoDB sessions at explicit boundaries | Application-only checks | Stronger integrity; write overhead |
| Idempotency | Dedicated records with unique indexes | Gateway-only deduplication | Safer retries; extra storage |
| Audit | Append-only log | Mutable status fields only | Better investigation; retention design needed |

## 11. Approval request

Approve D-046 as module and data-pattern analysis only. It does not approve a schema,
collection, index, state machine, permission or code change. See
[SR-003](../stages/02-architecture/SR-003.md#9-approval-request).
