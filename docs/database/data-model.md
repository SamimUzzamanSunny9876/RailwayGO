# Data Model

Status: **Draft** (D-082, Stage 3 preparatory analysis). Proposed MongoDB data model only; not an approved schema, contract, migration or implementation authorization.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-12-02

## 1. Purpose and status

This document proposes a MongoDB data model for RailwayGO using only approved and Draft evidence: the approved product direction ([APR-004](../process/approval-protocol.md#approval-log)), candidate workflow analysis ([APR-005](../process/approval-protocol.md#approval-log)), Draft SRS/use cases/acceptance criteria (D-032–D-040), proposed MVP scope (D-041/D-042), Draft Stage 2 architecture (D-043–D-048) and proposed ADR-0004–ADR-0011. No requirement, workflow, permission, endpoint or collection below is approved for implementation.

Stage 1 has no approved requirements baseline, Stage 2 has no accepted architecture baseline for this model, and Stage 3 has not started. This document is Draft analysis requested by the project owner; it does not authorize application code, database creation, migrations, seed data or infrastructure configuration.

## 2. Evidence base and limits

| Input | Use in this document | Limit |
| ----- | -------------------- | ----- |
| [SRS](../requirements/srs.md) D-032 | Requirement IDs, confirmed scope and unresolved rules | Draft; not an approved baseline |
| [Passenger workflows](../workflows/passenger-workflows.md) D-027, [use cases](../use-cases/passenger-use-cases.md) D-035 | Booking/search/payment lifecycle shape | Candidate analysis only |
| [MVP scope](../product/mvp-scope.md) D-041 | RC-01–RC-10 and MVP boundary | Proposed only |
| [Module design](../architecture/module-design.md) D-046 | Candidate collection names, ownership, transaction boundaries | Proposed only |
| [Payment architecture](../architecture/payment-architecture.md) D-047 | PA/OS controls, verification/IPN/idempotency | Proposed only; Q-027/Q-034 open |
| [Security architecture](../architecture/security-architecture.md) D-048 | RBAC, scope predicates, audit, redaction | Proposed only; Q-021/Q-036 open |
| [ADR-0010](../decisions/ADR-0010-mongodb-data-access.md) | Repository/session/transaction strategy | Proposed; not accepted |
| [Risk register](../quality/risk-register.md) D-075 | R-012–R-028, R-033 data/payment risks | Preliminary; no risk accepted |

No operational value, authoritative source, status, fare, schedule, seat-hold,
refund, permission or gateway contract is invented. Candidate field names are
placeholders only; where a rule is unresolved, the model records the blocker instead
of a default.

## 3. Modelling principles

| ID | Principle | Source / rationale |
| -- | --------- | ------------------ |
| DM-01 | The API owns all MongoDB access; browsers never access MongoDB or SSLCommerz directly. | ADR-0005/0006 proposed; PA-01 |
| DM-02 | Prefer explicit aggregates with module-owned repositories; no cross-module direct collection writes. | D-046 §3, §5 |
| DM-03 | Embed only small, stable, bounded snapshots needed for history/read integrity; reference mutable or independently queried entities. | MongoDB modelling trade-off; D-046 §6.1 |
| DM-04 | Treat search/availability as read models that may be rebuilt from an approved source; no official inventory source is assumed. | Q-014, A-019, D-046 §5 |
| DM-05 | Payment outcomes are untrusted until server-side verified; verification/IPN records are append-safe and idempotent. | PA-02, SSL-006/007/009, Q-034 |
| DM-06 | Any booking/payment/seat state transition that must be consistent uses a MongoDB transaction/session at an explicit boundary, with conditional updates and unique indexes. | ADR-0010, D-046 TR-01–TR-06 |
| DM-07 | Store only fields confirmed by Stage 3 contracts; sensitive data is redacted from logs/audit payloads. | Q-030/Q-031, NFR-SEC-002, D-048 |
| DM-08 | No schema is approved until Stage 3 contracts and owner answers resolve blocking questions. | Rule 3/9, SC-001 |
| DM-09 | Train identity and details are a blocked candidate master model, not an authoritative source; no train fact is asserted without Q-048/Q-013/Q-014 answers. | Owner request 2026-12-02; Q-048 |

## 4. Proposed aggregate map

| Aggregate / collection (candidate) | Owner module | Purpose | Confirmed / candidate / blocked |
| ---------------------------------- | ------------ | ------- | ------------------------------- |
| `users` | Identity | Better Auth principal and role linkage | Better Auth stack component confirmed; schema/integration blocked by Q-005/Q-031 |
| `sessions` | Identity | Better Auth session records | Candidate; cookie/session policy blocked by Q-005/Q-031 |
| `passengerProfiles` | Passenger | Registered passenger profile snapshot/reference | Registered model confirmed (Q-024, A-042); fields blocked by Q-031 |
| `trains` | Reference data (candidate) | Candidate train detail/master model added on owner request | Candidate only; train fields and authoritative source blocked by Q-048/Q-013/Q-014 |
| `journeys` | Search & availability | Journey search/read model | Search capability confirmed; criteria/source blocked by Q-013/Q-014/Q-033 |
| `seatInventory` | Search & availability / Booking | Seat state and selected-seat visibility | Seat availability/selection confirmed (Q-015); source/state/hold blocked by Q-014/Q-025 |
| `bookings` | Booking | Booking aggregate, passenger snapshot, seat snapshot, lifecycle | Booking capability confirmed; fields/transitions blocked by Q-026/Q-027/Q-030/Q-033 |
| `paymentTransactions` | Payments | SSLCommerz initiation, verification, IPN and state sync | Gateway confirmed; internal behaviour blocked by Q-017/Q-027/Q-034 |
| `paymentEvents` | Payments | Append-only redacted gateway/callback/verification events | Candidate integrity/audit control; retention blocked by Q-038 |
| `idempotencyKeys` | Payments / Platform | Deduplication for initiation/callback/retry boundaries | Candidate; key scope/TTL blocked by Q-034/Q-038 |
| `auditLogs` | Access control / Observability | Security, governance and payment audit trail | Candidate; retention/sink blocked by Q-038 |
| `operationalScopes` | Access control | Operator scope assignment records | Candidate only; dimensions/authority blocked by Q-016/Q-021/Q-036 |
| `adminSettings` | Operations / Admin | Candidate platform configuration | Candidate; no Admin duty confirmed (Q-016/Q-029) |

Collections not listed (stations, routes, coaches, fares, notifications, refunds as
first-class records) are **not assumed**. `trains` appears only as a blocked candidate
(§5.12); it is not an approved master collection. Other collections may be introduced
only after owner answers/approvals, especially Q-013/Q-014/Q-018/Q-026/Q-048.

## 5. Entity catalogue

Field types use MongoDB/BSON-oriented notation. `TBD` means owner/Stage 3 decision required; it is not a default.

### 5.1 `users` (candidate)

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| `_id` | ObjectId | Yes | Primary key. |
| `principalType` | `'passenger' \| 'operator' \| 'admin'` | Yes | Exactly three roles (SC-004). No fourth role. |
| `status` | `'active' \| 'disabled' \| TBD` | Yes | Lifecycle blocked by Q-031/Q-016. |
| `email` | string | TBD | Required fields blocked by Q-031. |
| `emailVerifiedAt` | date/null | TBD | Auth policy blocked by Q-031. |
| `phone` | string/null | TBD | Not confirmed. |
| `passwordHashOrAuthRef` | string/provider ref | TBD | Better Auth storage shape is Stage 2/3 decision; no custom credential store assumed (ADR-0007). |
| `createdAt` | date | Yes | Audit metadata. |
| `updatedAt` | date | Yes | Audit metadata. |

**Validation:** reject unknown `principalType`; enforce unique identity fields only after Q-031 defines them. No permission or duty is implied by role.

### 5.2 `sessions` (candidate)

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| `_id` | ObjectId/string | Yes | Better Auth-compatible identifier if ADR-0007 accepted. |
| `userId` | ObjectId/ref | Yes | References `users._id`. |
| `expiresAt` | date | Yes | Session expiry policy blocked by Q-031. |
| `revokedAt` | date/null | No | Candidate revocation support. |
| `ipHash` / `userAgentHash` | string/null | TBD | Only if privacy/security policy approved; avoid raw PII in logs. |
| `createdAt` | date | Yes |  |
| `updatedAt` | date | Yes |  |

**Validation:** `expiresAt` required; TTL/index only after retention/policy approval.

### 5.3 `passengerProfiles` (candidate)

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| `_id` | ObjectId | Yes |  |
| `userId` | ObjectId/ref | Yes | Unique for registered passenger profile. |
| `displayName` | string | TBD | Blocked by Q-031. |
| `contact` | object | TBD | Email/phone fields blocked by Q-031. |
| `preferences` | object | No | Deferred/candidate. |
| `createdAt`, `updatedAt` | date | Yes |  |

**Validation:** store minimum confirmed fields only (DM-07). Guest details are not stored here unless Q-030/Q-032 defines a rule.

### 5.4 `journeys` (candidate read model)

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| `_id` | ObjectId | Yes |  |
| `journeyKey` | string | Yes | Stable candidate key derived from approved source; format TBD. |
| `trainRef` | ObjectId/ref/string/null | TBD | Candidate link to `trains`; no train identity or source confirmed (Q-048/Q-013). |
| `origin` | string/object | TBD | Search criteria blocked by Q-013/Q-033. |
| `destination` | string/object | TBD | Blocked by Q-013/Q-033. |
| `departureAt` | date | TBD | Schedule scope blocked by Q-013. |
| `arrivalAt` | date/null | TBD |  |
| `serviceMeta` | object | TBD | Train/operator/class/zone fields are not assumed; see candidate `trains` (§5.12). |
| `availabilitySummary` | object | TBD | Read-model projection; no official source claim. |
| `source` | object | TBD | Source/provenance metadata; official integration not confirmed (Q-014). |
| `createdAt`, `updatedAt` | date | Yes |  |

**Validation:** no route/schedule/fare claim is stored as authoritative without owner
confirmation (SC-006). If `trainRef` is added, it is a candidate reference only and
must not be treated as authoritative without Q-048.

### 5.5 `seatInventory` (candidate)

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| `_id` | ObjectId | Yes |  |
| `journeyId` | ObjectId/ref or journeyKey | Yes | References `journeys`. |
| `seatId` | string | Yes | Stable seat identifier within journey/context; format TBD. |
| `seatLabel` | string | TBD | Display label. |
| `state` | `'available' \| 'selected' \| 'held' \| 'booked' \| 'blocked' \| TBD` | Yes | Vocabulary blocked by Q-025. |
| `selectionRef` | object/null | No | `{ bookingId, selectedAt, expiresAt? }` candidate; hold rule blocked by Q-025. |
| `version` | int | Yes | Optimistic concurrency token. |
| `updatedAt` | date | Yes |  |

**Validation:** unique `(journeyId, seatId)`. State transitions require conditional update on `version`/expected state. No hold duration or confirmation rule is assumed.

### 5.6 `bookings` (candidate aggregate)

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| `_id` | ObjectId | Yes |  |
| `bookingReference` | string | Yes | Unique public/reference identifier; format TBD. |
| `bookingType` | `'guest' \| 'registered'` | Yes | Both models confirmed (Q-024, A-042). |
| `userId` | ObjectId/ref/null | Conditional | Required for registered model when linkage rule is confirmed; null for guest unless Q-032 says otherwise. |
| `passengerSnapshot` | object | Yes | Minimum confirmed passenger details; fields blocked by Q-030/Q-031. |
| `journeySnapshot` | object | Yes | Immutable snapshot of selected journey facts shown at booking time. |
| `seatSnapshot` | array/object | Yes | Selected seat IDs/labels/state at booking time. |
| `status` | `'draft' \| 'pending_payment' \| 'confirmed' \| 'cancelled' \| 'expired' \| TBD` | Yes | Transition rules blocked by Q-025/Q-026/Q-027. |
| `paymentSummary` | object | No | `{ latestPaymentTransactionId, latestOutcome, verifiedAt? }` candidate only. |
| `cancellation` | object/null | No | Effects blocked by Q-026. |
| `idempotencyKey` | string/null | TBD | For create-booking deduplication if approved. |
| `createdAt`, `updatedAt` | date | Yes |  |
| `version` | int | Yes | Optimistic concurrency token. |

**Validation:** `passengerSnapshot` and `journeySnapshot` are immutable after confirmation except through approved state transitions. Do not store unconfirmed fare/refund policy as authoritative.

### 5.7 `paymentTransactions` (candidate)

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| `_id` | ObjectId | Yes |  |
| `bookingId` | ObjectId/ref | Yes | References `bookings._id`. |
| `idempotencyKey` | string | Yes | Prevents duplicate initiation side effects. |
| `gateway` | `'sslcommerz'` | Yes | Confirmed gateway. |
| `gatewaySessionId` | string/null | No | Returned by gateway when available. |
| `gatewayTransactionRef` | string/null | No | Gateway tran_id/val_id equivalent; exact mapping blocked by Q-034. |
| `amount` | decimal/object | TBD | Currency/amount source blocked by Q-017/Q-034. |
| `currency` | string | TBD |  |
| `outcome` | `'initiated' \| 'pending' \| 'success' \| 'failed' \| 'cancelled' \| 'unknown' \| TBD` | Yes | Candidate states; effect blocked by Q-027. |
| `verification` | object | No | `{ verified: bool, verifiedAt, method, resultCode? }` redacted metadata only. |
| `rawEventRefs` | array<ObjectId/ref> | No | References `paymentEvents`; no raw secrets. |
| `createdAt`, `updatedAt` | date | Yes |  |
| `version` | int | Yes | Conditional update token. |

**Validation:** unique `idempotencyKey`; unique sparse `gatewayTransactionRef` when present. Browser-returned data cannot set `verification.verified=true`.

### 5.8 `paymentEvents` (candidate append-only)

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| `_id` | ObjectId | Yes |  |
| `paymentTransactionId` | ObjectId/ref | Yes |  |
| `bookingId` | ObjectId/ref | Yes |  |
| `source` | `'browser_return' \| 'ipn' \| 'server_verification' \| 'system'` | Yes | Browser return is untrusted evidence only. |
| `eventType` | string | Yes | e.g. initiate, callback_received, verified, duplicate_ignored. |
| `gatewayEventId` | string/null | No | For deduplication when provided. |
| `payloadHash` | string/null | No | Hash/redacted fingerprint; no raw secret payload. |
| `redactedPayload` | object | TBD | Only approved non-sensitive fields. |
| `verificationResult` | `'verified' \| 'failed' \| 'not_verified' \| 'duplicate'` | Yes |  |
| `occurredAt` | date | Yes |  |
| `correlationId` | string | Yes | Propagated across web/API/callback. |

**Validation:** append-only by application policy; corrections are new events, not silent overwrites.

### 5.9 `idempotencyKeys` (candidate)

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| `_id` | ObjectId | Yes |  |
| `scope` | `'booking_create' \| 'payment_initiate' \| 'payment_callback' \| TBD` | Yes |  |
| `key` | string | Yes | Unique with scope. |
| `resourceId` | ObjectId/string | Yes | Booking/payment reference. |
| `status` | `'in_progress' \| 'completed' \| 'failed' \| TBD` | Yes |  |
| `responseHash` | string/null | No | Optional safe replay support. |
| `expiresAt` | date/TBD | TBD | Retention blocked by Q-038. |
| `createdAt`, `updatedAt` | date | Yes |  |

### 5.10 `auditLogs` (candidate)

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| `_id` | ObjectId | Yes |  |
| `actorType` | `'passenger' \| 'operator' \| 'admin' \| 'system' \| 'gateway'` | Yes |  |
| `actorId` | ObjectId/string/null | No | Null for gateway/system where appropriate. |
| `action` | string | Yes | Stable action code. |
| `resourceType` | string | Yes |  |
| `resourceId` | string/ObjectId | No |  |
| `outcome` | `'allowed' \| 'denied' \| 'success' \| 'failure'` | Yes |  |
| `correlationId` | string | Yes |  |
| `redactedMetadata` | object | No | No secrets/PII/raw gateway signatures. |
| `occurredAt` | date | Yes |  |

### 5.11 `operationalScopes` (candidate, blocked)

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| `_id` | ObjectId | Yes |  |
| `operatorUserId` | ObjectId/ref | Yes |  |
| `scopeType` | string/TBD | TBD | Dimensions blocked by Q-036. |
| `scopeValue` | string/object/TBD | TBD |  |
| `grantedBy` | ObjectId/ref/TBD | TBD | Authority blocked by Q-036. |
| `createdAt`, `updatedAt` | date | Yes |  |

No Operator scope is granted by this model. Any query using this collection must deny by default (OS-01–OS-07).

### 5.12 `trains` (candidate, blocked)

Added on 2026-12-02 in response to the owner's request to add train details. This is
**not** an approved master-data model, schema or implementation. Every field below is
a candidate placeholder pending owner answers; no operational value is asserted.

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| `_id` | ObjectId | Yes |  |
| `trainKey` | string | TBD | Candidate stable key; format and authority blocked by Q-048. |
| `trainNumber` | string/null | TBD | Owner must confirm existence/format/source (Q-048). |
| `trainName` | string/null | TBD | Owner must confirm naming rules/source (Q-048). |
| `operatorName` | string/null | TBD | Operator scope/source blocked by Q-013/Q-048. |
| `routeSummary` | object/null | TBD | Stations/zones/routes not confirmed (Q-013). |
| `classConfig` | array<object>/null | TBD | Coach/class structure not confirmed (Q-013). |
| `scheduleSummary` | object/null | TBD | Schedule scope/frequency not confirmed (Q-013). |
| `status` | string | TBD | Vocabulary/authority blocked by Q-048. |
| `source` | object | TBD | `{ sourceType, sourceRef, isOfficial:false }` candidate; official source not confirmed (Q-014/A-019). |
| `createdAt`, `updatedAt` | date | Yes |  |

**Validation intent:** `trainKey`/identity uniqueness, allowed field set and status
vocabulary require Stage 3 answers and approval. `source.isOfficial` must not be true
without owner-confirmed integration. No route, class, schedule, fare or reservation
claim may be stored as authoritative.

## 6. Relationships and cardinality

| Relationship | Cardinality | Model | Rationale |
| ------------ | ----------- | ----- | --------- |
| `users` → `sessions` | 1:N | Reference | Sessions expire/revoke independently. |
| `users` → `passengerProfiles` | 1:0..1 | Reference | Registered account model confirmed; profile fields TBD. |
| `users` → `bookings` | 1:0..N | Reference via `userId` | Registered bookings; guest bookings have null `userId` until Q-032 resolved. |
| `journeys` → `seatInventory` | 1:N | Reference | Seat state changes independently and at high contention. |
| `bookings` → `paymentTransactions` | 1:0..N | Reference | Retries/reconciliation may create multiple attempts; one authoritative latest outcome is derived carefully. |
| `paymentTransactions` → `paymentEvents` | 1:N | Reference | Append-only event history; no large unbounded embed in transaction root. |
| `bookings` → journey/seat/passenger snapshots | 1:1 / 1:N embedded snapshot | Embed snapshot | Preserves historical booking record even if read models change. |
| `users/operators` → `operationalScopes` | 1:0..N | Reference | Candidate only; blocked by Q-036. |
| `trains` → `journeys` | 1:0..N | Candidate reference | Candidate only; train identity/source blocked by Q-048/Q-013/Q-014. |

## 7. Data integrity rules

| ID | Rule | Enforcement | Blocker |
| -- | ---- | ----------- | ------- |
| DI-01 | Booking reference, idempotency key and gateway transaction reference (when present) must be unique in their scope. | Unique indexes + conditional insert/update. | Q-034 |
| DI-02 | A seat cannot be confirmed for two active bookings for the same journey seat. | Unique seat key, versioned conditional updates, transaction boundary. | Q-025 |
| DI-03 | Booking/payment status transitions are monotonic per approved state machine. | Application state machine + conditional updates. | Q-026/Q-027 |
| DI-04 | Payment verification state can be set only by server-side verification flow. | Service boundary; no client-writable verification fields. | Q-034 |
| DI-05 | Audit/payment events are append-only; no silent overwrite. | Insert-only repository methods; correction events. | Q-038 |
| DI-06 | Passenger/guest access returns only owned/authorized records. | Scope predicates and repository filters. | Q-021/Q-030 |
| DI-07 | Stored PII is limited to Stage 3-confirmed fields and redacted in logs. | Schema validation, DTO mapping, log redaction. | Q-030/Q-031/Q-038 |

## 8. MongoDB schema validation strategy

Schema validation should be applied per collection using `$jsonSchema` in Stage 3/approved implementation slices. Draft validation intent:

- **Required fields:** `_id`, ownership/reference keys, status enums, timestamps, version where used.
- **Enums:** constrain `principalType`, candidate status/outcome fields; keep enums versioned by ADR/contract because Q-025/Q-027 remain open.
- **Additional properties:** `false` for stable internal metadata subdocuments where safe; `true` or controlled for evolving gateway metadata snapshots.
- **Nullability:** explicit for optional references (`userId` for guest bookings, `gatewayTransactionRef` before callback).
- **Snapshot immutability:** enforced by application service; optionally guarded by update validators.

No `$jsonSchema` is approved here because field names and requiredness depend on unresolved questions.

## 9. Transactions, concurrency and double-booking prevention

### 9.1 Transaction boundaries (candidate)

| Boundary | Collections/documents | Consistency goal | Blocker |
| -------- | --------------------- | ---------------- | ------- |
| TB-01 Seat select / hold | `seatInventory`, optionally `bookings` draft | Prevent two passengers selecting the same seat state | Q-025 |
| TB-02 Booking create + payment initiation record | `bookings`, `paymentTransactions`, `idempotencyKeys` | No booking without initiation trace, no duplicate initiation | Q-027/Q-034 |
| TB-03 Verified payment outcome + booking transition | `paymentTransactions`, `paymentEvents`, `bookings`, `seatInventory` | Apply verified outcome once; booking state matches payment | Q-027/Q-034 |
| TB-04 Cancellation/refund effect | `bookings`, `seatInventory`, `paymentTransactions`/refund record | Consistent cancellation/refund state | Q-026 |

### 9.2 Concurrency controls

- **Optimistic concurrency:** `version` field on `bookings` and `seatInventory`; updates include expected version/state.
- **Unique indexes:** seat uniqueness, booking reference, idempotency key, gateway transaction reference.
- **Conditional state transitions:** update only when current status is in an allowed source set.
- **Idempotent callbacks:** IPN/verification handlers upsert/detect duplicates by event/gateway reference and return no-op on duplicates.
- **No browser authority:** browser redirect is informational; it cannot trigger final confirmation.

### 9.3 Double-booking prevention (proposed)

1. Passenger requests seat selection for `(journeyId, seatId)`.
2. API loads seat with expected `state='available'` and `version`.
3. API performs conditional update to candidate selected/held state with booking/selection reference and incremented version inside a session/transaction.
4. If `matchedCount===0`, return conflict/seat-unavailable; do not overwrite.
5. Booking confirmation or release applies another conditional transition based on approved Q-025/Q-027 rules.
6. A reconciliation job (approved later) may expire stale holds only if hold expiry is approved.

This is a design proposal, not an approved booking rule. The exact states and expiry behaviour are blocked by Q-025.

## 10. Aggregation and read models

| Use case | Aggregation/read model | Notes |
| -------- | ---------------------- | ----- |
| Journey search | `journeys` query with indexed criteria | Criteria blocked by Q-013/Q-033; no official source claim. |
| Seat map | `seatInventory` by `journeyId`, projected state/label | State vocabulary blocked by Q-025. |
| Passenger booking list | `bookings` by `userId` + `createdAt` | Ownership boundary blocked by Q-021. |
| Booking detail | `bookings` by `bookingReference`/`_id` plus latest payment summary | Guest retrieval blocked by Q-030. |
| Payment reconciliation | `paymentTransactions` + `paymentEvents` by booking/gateway ref | Admin/operator visibility candidate only. |
| Admin/Operator reporting | Aggregations over bookings/payments/audit | No KPI source/baseline/permission approved (Q-020/Q-021/Q-029). |

Aggregation pipelines must not expose unscoped Operator data; OS-01–OS-07 apply.

## 11. Alternatives and trade-offs

| Decision | Chosen proposal | Alternative | Trade-off |
| -------- | --------------- | ----------- | --------- |
| Booking history | Embed journey/seat/passenger snapshots | Reference mutable entities only | Stable audit/history; some duplication; snapshots must be minimized. |
| Payment events | Separate append-only `paymentEvents` | Embed all events in `paymentTransactions` | Avoids unbounded document growth; requires joins/lookups. |
| Seat contention | Versioned conditional updates + unique seat key | Blind last-write-wins | Prevents double booking; adds conflict handling. |
| Consistency | MongoDB transactions for multi-document transitions | Eventual consistency only | Stronger integrity for payment/booking; requires replica set and careful boundaries. |
| Inventory source | Rebuildable read model | Assume official reservation integration | Honest to Q-014/A-019; needs approved source before production claims. |
| Guest bookings | Same `bookings` collection with `bookingType='guest'` | Separate guest collection | Simpler lifecycle queries; requires careful access rules for Q-030/Q-032. |

## 12. Approval request

This document is **Draft analysis only**. The project owner is asked to approve or reject D-082 as analysis, not as an approved schema. Before Stage 3 contract approval or any implementation, resolve at minimum Q-013/Q-014/Q-017/Q-021/Q-025/Q-026/Q-027/Q-030/Q-031/Q-032/Q-033/Q-034/Q-036/Q-038 and obtain Stage 1 baseline and Stage 2/3 approvals. No application code may be produced.