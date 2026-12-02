# ER Diagram

Status: **Draft** (D-083, Stage 3 preparatory analysis). Proposed entity-relationship view only; not an approved schema or implementation authorization.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-12-02

## 1. Purpose and status

This document provides a Draft ER-style view of the proposed RailwayGO MongoDB model described in [data-model.md](data-model.md). It is documentation only. MongoDB is document-oriented; relationships shown here are logical references/snapshots, not relational foreign keys unless a later approved contract says otherwise.

No collection, field, relationship or cardinality below is approved. Stage 1 baseline, Stage 2 architecture baseline and Stage 3 contracts remain unapproved.

## 2. ER diagram

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : "has"
    USERS ||--o| PASSENGER_PROFILES : "may have"
    USERS ||--o{ BOOKINGS : "registered owns"
    USERS ||--o{ OPERATIONAL_SCOPES : "operator assigned"
    USERS ||--o{ AUDIT_LOGS : "actor"

    TRAINS ||--o{ JOURNEYS : "candidate reference"
    JOURNEYS ||--o{ SEAT_INVENTORY : "contains"
    JOURNEYS ||--o{ BOOKINGS : "snapshot source"

    BOOKINGS ||--o{ PAYMENT_TRANSACTIONS : "has attempts"
    BOOKINGS ||--o{ PAYMENT_EVENTS : "related events"
    BOOKINGS ||--o{ AUDIT_LOGS : "resource"

    PAYMENT_TRANSACTIONS ||--o{ PAYMENT_EVENTS : "emits"
    PAYMENT_TRANSACTIONS ||--o{ IDEMPOTENCY_KEYS : "deduped by"
    BOOKINGS ||--o{ IDEMPOTENCY_KEYS : "create dedupe"

    SEAT_INVENTORY ||--o{ BOOKINGS : "selected snapshot"

    USERS {
        objectId _id PK
        string principalType "passenger|operator|admin"
        string status "TBD"
        string email "TBD Q-031"
        date createdAt
        date updatedAt
    }

    SESSIONS {
        string _id PK
        objectId userId FK
        date expiresAt
        date revokedAt
        date createdAt
    }

    PASSENGER_PROFILES {
        objectId _id PK
        objectId userId FK "unique"
        string displayName "TBD Q-031"
        object contact "TBD Q-031"
        date updatedAt
    }

    TRAINS {
        objectId _id PK
        string trainKey "candidate Q-048"
        string trainNumber "TBD Q-048"
        string trainName "TBD Q-048"
        object routeSummary "TBD Q-013/Q-048"
        object classConfig "TBD Q-013/Q-048"
        object scheduleSummary "TBD Q-013/Q-048"
        object source "not official Q-014"
    }

    JOURNEYS {
        objectId _id PK
        string journeyKey "candidate"
        objectId trainRef FK "TBD Q-048"
        string origin "TBD Q-013/Q-033"
        string destination "TBD Q-013/Q-033"
        date departureAt "TBD Q-013"
        object serviceMeta "TBD; no authority assumed"
        object availabilitySummary "read model"
    }

    SEAT_INVENTORY {
        objectId _id PK
        objectId journeyId FK
        string seatId
        string state "TBD Q-025"
        object selectionRef "candidate"
        int version
        date updatedAt
    }

    BOOKINGS {
        objectId _id PK
        string bookingReference "unique"
        string bookingType "guest|registered"
        objectId userId FK "nullable"
        object passengerSnapshot "TBD Q-030/Q-031"
        object journeySnapshot
        object seatSnapshot
        string status "TBD Q-025/Q-026/Q-027"
        object paymentSummary "candidate"
        int version
        date createdAt
        date updatedAt
    }

    PAYMENT_TRANSACTIONS {
        objectId _id PK
        objectId bookingId FK
        string idempotencyKey "unique"
        string gateway "sslcommerz"
        string gatewayTransactionRef "unique sparse"
        string outcome "candidate Q-027"
        object verification "server-side only"
        int version
        date createdAt
        date updatedAt
    }

    PAYMENT_EVENTS {
        objectId _id PK
        objectId paymentTransactionId FK
        objectId bookingId FK
        string source "browser_return|ipn|server_verification|system"
        string eventType
        string verificationResult
        string correlationId
        date occurredAt
    }

    IDEMPOTENCY_KEYS {
        objectId _id PK
        string scope
        string key "unique with scope"
        string resourceId
        string status
        date expiresAt "TBD Q-038"
    }

    AUDIT_LOGS {
        objectId _id PK
        string actorType
        string actorId
        string action
        string resourceType
        string resourceId
        string outcome
        string correlationId
        date occurredAt
    }

    OPERATIONAL_SCOPES {
        objectId _id PK
        objectId operatorUserId FK
        string scopeType "TBD Q-036"
        string scopeValue "TBD Q-036"
        objectId grantedBy "TBD Q-036"
    }
```

## 3. Relationship notes

| Relationship | Proposed meaning | Integrity note |
| ------------ | ---------------- | -------------- |
| User to Session | One principal may have many sessions. | Better Auth schema may own details if ADR-0007 accepted. |
| User to PassengerProfile | Registered passenger may have one profile. | Guest has no profile requirement; Q-024/Q-031/Q-032. |
| User to Booking | Registered booking references `userId`; guest booking has `userId=null`. | Guest retrieval/ownership blocked by Q-030/Q-032. |
| Train to Journey | One candidate train record may be referenced by many journey read-model records. | Candidate only; train identity/details/source blocked by Q-048/Q-013/Q-014. |
| Journey to SeatInventory | One journey read model has many seat state records. | No official inventory source confirmed (Q-014). |
| Booking to SeatInventory | Booking stores selected seat snapshot; seat inventory stores current candidate state. | Double-booking prevention requires conditional updates (Q-025). |
| Booking to PaymentTransaction | One booking may have multiple payment attempts/records. | Latest authoritative outcome must be derived from verified records only. |
| PaymentTransaction to PaymentEvent | One transaction has many append-only events. | IPN/browser-return duplicates must not create duplicate state transitions. |
| Operator to OperationalScope | Candidate many scopes per operator. | No scope granted; blocked by Q-016/Q-021/Q-036. |

## 4. Not-modelled / blocked entities

| Entity | Status | Why excluded from approved model |
| ------ | ------ | -------------------------------- |
| Train master data | Candidate only (blocked) | `TRAINS` is a Draft candidate added at owner request; no train details, operator, route, zone, class, schedule or authoritative source confirmed (Q-013, Q-014, Q-048). |
| Station / Route / Coach / Fare master tables | Candidate/deferred | No route, zone, class, schedule or fare authority confirmed (Q-013, Q-014, Q-015). |
| Refund | Deferred/unresolved | Refund support/effects not confirmed (Q-026). |
| Notification | Deferred | No provider/trigger confirmed (Q-018). |
| Ticket artifact | Deferred | Digital ticket not confirmed (Q-018). |
| Official reservation/inventory integration | Not assumed | Explicitly not confirmed (Q-014, EI-002). |

## 5. Approval request

D-083 is Draft analysis. Approve or reject as analysis only. It does not approve schema, relationships, permissions or implementation. Resolve blocking questions before Stage 3 contract approval.