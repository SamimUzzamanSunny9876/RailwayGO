# Indexing Strategy

Status: **Draft** (D-085, Stage 3 preparatory analysis). Proposed MongoDB indexing strategy only; not an approved schema, migration or performance commitment.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-12-02

## 1. Purpose and status

This document proposes indexes for the Draft RailwayGO MongoDB model. Indexes are candidates for Stage 3/approved slices; none may be created as production schema without approved contracts, data model and implementation slice. No performance target is claimed (Q-007/Q-046).

## 2. Indexing principles

| ID | Principle | Rationale |
| -- | --------- | --------- |
| IX-01 | Index for correctness first on integrity-critical paths. | Unique/dedupe indexes prevent duplicate bookings/payments (R-012/R-024/R-026). |
| IX-02 | Index only approved query shapes. | Avoid premature indexes before Q-013/Q-030/Q-033 settle fields. |
| IX-03 | Keep indexes minimal on high-write collections. | `seatInventory`, `paymentTransactions`, `paymentEvents` are write-sensitive. |
| IX-04 | Use partial/sparse indexes where nullability is intentional. | Guest bookings and pre-callback gateway refs. |
| IX-05 | Every index requires an owner query, write-cost note and blocker status. | Stage 3 reviewability. |

## 3. Proposed index catalogue

| ID | Collection | Index | Type | Owner query/use | Correctness / perf | Blockers |
| -- | ---------- | ----- | ---- | --------------- | ------------------ | -------- |
| IDX-U-01 | `users` | `{ email: 1 }` unique sparse | Unique | Registered sign-in/lookup | Correctness | Q-031 field confirmation |
| IDX-U-02 | `users` | `{ authProvider: 1, authSubjectId: 1 }` unique sparse | Unique | Better Auth subject mapping | Correctness | ADR-0007/Q-005 |
| IDX-S-01 | `sessions` | `{ userId: 1, expiresAt: 1 }` | Compound | Session lookup/cleanup | Perf | Q-031 |
| IDX-S-02 | `sessions` | `{ expiresAt: 1 }` TTL optional | TTL | Expiry cleanup | Ops/perf | Session policy, Q-038 |
| IDX-P-01 | `passengerProfiles` | `{ userId: 1 }` unique | Unique | One profile per registered user | Correctness | Q-031 |
| IDX-T-01 | `trains` | `{ trainKey: 1 }` unique sparse | Unique sparse | Candidate train lookup | Correctness | Q-048 identity/source |
| IDX-T-02 | `trains` | `{ trainNumber: 1 }` unique sparse | Unique sparse | Candidate operator-facing lookup | Correctness/perf | Q-048 field/format |
| IDX-T-03 | `trains` | `{ status: 1, updatedAt: -1 }` | Compound | Candidate admin/operator list | Perf | Q-048 status/permission |
| IDX-J-01 | `journeys` | `{ journeyKey: 1 }` unique | Unique | Journey lookup/read model | Correctness | Q-013/Q-033 |
| IDX-J-02 | `journeys` | `{ origin: 1, destination: 1, departureAt: 1 }` | Compound | Search candidate | Perf | Q-013/Q-033; field shape TBD |
| IDX-J-03 | `journeys` | `{ departureAt: 1 }` | Single | Date-window search candidate | Perf | Q-013/Q-033 |
| IDX-J-04 | `journeys` | `{ trainRef: 1, departureAt: 1 }` sparse | Compound | Candidate journey-by-train lookup | Perf | Q-048/Q-013 train reference |
| IDX-SI-01 | `seatInventory` | `{ journeyId: 1, seatId: 1 }` unique | Unique compound | Seat state authority | Correctness | Q-025 |
| IDX-SI-02 | `seatInventory` | `{ journeyId: 1, state: 1 }` | Compound | Availability/seat map | Perf | Q-025 state vocabulary |
| IDX-SI-03 | `seatInventory` | `{ selectionRef.bookingId: 1 }` sparse | Sparse | Release/inspect selected seats | Perf | Q-025 |
| IDX-B-01 | `bookings` | `{ bookingReference: 1 }` unique | Unique | Booking retrieval/reference | Correctness | Q-030 reference format |
| IDX-B-02 | `bookings` | `{ userId: 1, createdAt: -1 }` partial/sparse | Compound | Registered booking history | Perf | Q-021/Q-032 |
| IDX-B-03 | `bookings` | `{ status: 1, createdAt: -1 }` | Compound | Ops/reconciliation candidate | Perf | Q-027 status vocabulary; access blocked by Q-021/Q-029 |
| IDX-B-04 | `bookings` | `{ paymentSummary.latestPaymentTransactionId: 1 }` sparse | Sparse | Payment reconciliation | Perf | Q-034 |
| IDX-PT-01 | `paymentTransactions` | `{ idempotencyKey: 1 }` unique | Unique | Prevent duplicate initiation | Correctness | Q-034 |
| IDX-PT-02 | `paymentTransactions` | `{ gatewayTransactionRef: 1 }` unique sparse | Unique sparse | Prevent duplicate callback application | Correctness | Q-034 |
| IDX-PT-03 | `paymentTransactions` | `{ bookingId: 1, createdAt: -1 }` | Compound | Booking payment history | Perf | Q-034 |
| IDX-PT-04 | `paymentTransactions` | `{ outcome: 1, updatedAt: -1 }` | Compound | Reconciliation candidate | Perf | Q-027/Q-034 |
| IDX-PE-01 | `paymentEvents` | `{ paymentTransactionId: 1, occurredAt: 1 }` | Compound | Event timeline | Perf | Q-034 |
| IDX-PE-02 | `paymentEvents` | `{ bookingId: 1, occurredAt: -1 }` | Compound | Booking reconciliation | Perf | Q-034 |
| IDX-PE-03 | `paymentEvents` | `{ gatewayEventId: 1 }` sparse | Sparse | Callback dedupe support | Correctness/perf | Q-034 |
| IDX-PE-04 | `paymentEvents` | `{ correlationId: 1 }` | Single | Trace lookup | Ops/perf | Q-038 |
| IDX-IK-01 | `idempotencyKeys` | `{ scope: 1, key: 1 }` unique | Unique compound | Deduplication | Correctness | Q-034 |
| IDX-IK-02 | `idempotencyKeys` | `{ expiresAt: 1 }` TTL optional | TTL | Cleanup | Ops/perf | Q-038 retention |
| IDX-A-01 | `auditLogs` | `{ resourceType: 1, resourceId: 1, occurredAt: -1 }` | Compound | Resource audit | Perf | Q-038 |
| IDX-A-02 | `auditLogs` | `{ actorType: 1, actorId: 1, occurredAt: -1 }` | Compound | Actor audit | Perf | Q-038 |
| IDX-A-03 | `auditLogs` | `{ correlationId: 1, occurredAt: -1 }` | Compound | Trace audit | Ops/perf | Q-038 |
| IDX-OS-01 | `operationalScopes` | `{ operatorUserId: 1, status: 1 }` | Compound | Scope lookup candidate | Perf | Q-036 |
| IDX-OS-02 | `operationalScopes` | `{ scopeType: 1, scopeValue: 1, operatorUserId: 1 }` | Compound | Reverse lookup candidate | Perf | Q-036 |

## 4. Correctness-critical indexes

The following indexes are integrity controls, not optional optimizations:

| Index | Risk mitigated | Notes |
| ----- | -------------- | ----- |
| IDX-SI-01 | R-018/R-020 double booking / inconsistent seat state | Must pair with conditional version/state update. |
| IDX-B-01 | R-011 ambiguous booking retrieval | Reference format still TBD. |
| IDX-PT-01 | R-026 duplicate initiation / retry side effects | Key scope must be defined. |
| IDX-PT-02 | R-024 duplicate IPN/gateway ref application | Sparse because ref may be absent before callback. |
| IDX-IK-01 | R-024/R-026 duplicate operation processing | TTL/retention separate decision. |

## 5. Query-shape assumptions (all Draft)

| Query | Expected shape | Assumption |
| ----- | -------------- | ---------- |
| Search journeys | origin, destination, date, passenger count? | Blocked by Q-013/Q-033; no fields confirmed. |
| Look up train details | by `trainKey`/`trainNumber` | Candidate only; fields and authoritative source blocked by Q-048/Q-013/Q-014. |
| Load seat map | by `journeyId` | Candidate; seat identity blocked by Q-025. |
| Passenger booking history | by `userId`, newest first | Registered model only; boundary Q-021. |
| Guest booking lookup | by booking reference + approved secret/field | Blocked by Q-030. |
| Payment reconciliation | by booking/gateway ref/outcome | Blocked by Q-034 and permissions Q-021/Q-029. |

## 6. Write-cost and operational notes

- **SeatInventory:** high contention; keep indexes narrow. Avoid indexing mutable selection metadata beyond sparse lookup needs.
- **PaymentEvents/AuditLogs:** append-heavy; index for trace/reconciliation only. Consider retention/archival policy before TTL or large indexes (Q-038).
- **Journeys:** read-heavy if search is active; rebuild strategy must be approved because source is unresolved (Q-014).
- **Transactions:** MongoDB transactions require supported deployment topology; deployment decision blocked by Q-037.

## 7. Review checklist before creating indexes

1. Query shape approved in Stage 3 contract/use-case evidence.
2. Field names/types approved in schema/contract.
3. Write impact reviewed for contended collections.
4. Unique indexes covered by concurrency tests in an approved slice.
5. TTL/retention approved for expiring data.
6. No index implies permission to expose data across role boundaries.

## 8. Approval request

D-085 is Draft analysis. No index creation, migration or performance target is approved. Resolve relevant Q-013/Q-014/Q-021/Q-025/Q-027/Q-030/Q-033/Q-034/Q-036/Q-038 and obtain Stage 3 approval before implementation.