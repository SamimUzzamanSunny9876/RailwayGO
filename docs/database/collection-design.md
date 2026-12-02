# Collection Design

Status: **Draft** (D-084, Stage 3 preparatory analysis). Proposed MongoDB collection structures only; not an approved schema, migration or implementation authorization.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-12-02

## 1. Purpose and status

This document details candidate MongoDB collection structures, validation intent, ownership and integrity controls for RailwayGO. It complements [data-model.md](data-model.md) and [er-diagram.md](er-diagram.md). All content is Draft and blocked by open questions and missing Stage 1–3 approvals.

## 2. Design conventions

| Convention | Proposed value | Notes |
| ---------- | -------------- | ----- |
| Primary key | `_id: ObjectId` unless Better Auth requires string IDs | Better Auth schema decision blocked by Q-005/ADR-0007. |
| Timestamps | `createdAt`, `updatedAt` (UTC dates) | `occurredAt` for immutable event records. |
| Versioning | integer `version` on contended aggregates | `bookings`, `seatInventory`, `paymentTransactions`. |
| Soft delete | Not default | Use explicit status fields; retention/archive policy blocked by Q-038. |
| Enums | Small string enums | Values remain candidate until Q-025/Q-026/Q-027 resolved. |
| PII | Minimum confirmed fields only | Q-030/Q-031/Q-038; redact logs/audit. |
| External payloads | Store redacted/hash metadata, not raw secrets | SSLCommerz verification material never logged raw. |

## 3. Collection specifications

### 3.1 `users`

**Owner:** Identity/Auth. **Purpose:** principal identity and role linkage.

```json
{
  "_id": "ObjectId",
  "principalType": "passenger|operator|admin",
  "status": "active|disabled|pending|TBD",
  "email": "string|null/TBD",
  "phone": "string|null/TBD",
  "authProvider": "better-auth|TBD",
  "authSubjectId": "string|null/TBD",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

**Validation intent:**
- Required: `_id`, `principalType`, `status`, `createdAt`, `updatedAt`.
- `principalType` enum limited to SC-004 roles.
- Unique identity keys only after Q-031 decides identifiers.
- Deny role escalation by application service; no client-writable `principalType`.

### 3.2 `sessions`

**Owner:** Identity/Auth. **Purpose:** session lifecycle.

```json
{
  "_id": "string|ObjectId",
  "userId": "ObjectId",
  "expiresAt": "Date",
  "revokedAt": "Date|null",
  "createdAt": "Date",
  "updatedAt": "Date",
  "metadata": {
    "ipHash": "string|null/TBD",
    "userAgentHash": "string|null/TBD"
  }
}
```

**Validation intent:**
- Required: `userId`, `expiresAt`, `createdAt`.
- Optional TTL index on `expiresAt` only after policy approval.
- No raw session token stored in audit logs.

### 3.3 `passengerProfiles`

**Owner:** Passenger. **Purpose:** registered passenger profile data.

```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "displayName": "string|TBD",
  "contact": {
    "email": "string|null/TBD",
    "phone": "string|null/TBD"
  },
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

**Validation intent:**
- Required: `userId`, `createdAt`, `updatedAt`.
- Unique `userId`.
- All personal fields blocked by Q-031; no unnecessary PII.

### 3.4 `trains` (candidate, blocked)

**Owner:** Reference data / operations (candidate). **Purpose:** blocked train master/detail model requested by the project owner. No train fact or source is confirmed.

```json
{
  "_id": "ObjectId",
  "trainKey": "string|TBD Q-048",
  "trainNumber": "string|null/TBD Q-048",
  "trainName": "string|null/TBD Q-048",
  "operatorName": "string|null/TBD Q-013/Q-048",
  "routeSummary": {
    "origin": "TBD Q-013",
    "destination": "TBD Q-013",
    "stops": ["TBD Q-013"]
  },
  "classConfig": [
    {
      "className": "TBD Q-013",
      "coachLabel": "TBD Q-013",
      "seatLayout": "TBD Q-013/Q-048"
    }
  ],
  "scheduleSummary": {
    "daysOfWeek": ["TBD Q-013"],
    "departureAt": "TBD Q-013",
    "arrivalAt": "TBD Q-013"
  },
  "status": "active|inactive|TBD Q-048",
  "source": {
    "sourceType": "manual|imported|TBD Q-014",
    "sourceRef": "string|null",
    "isOfficial": false
  },
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

**Validation intent:**
- Required: `_id`, `createdAt`, `updatedAt`. All other fields remain TBD until Q-048/Q-013/Q-014 are answered.
- Candidate unique keys such as `trainKey` or `trainNumber` require owner-confirmed identity rules.
- `source.isOfficial` must not be true without owner-confirmed integration (Q-014/A-019).
- No route/class/schedule/fare/reservation authority is asserted.

### 3.5 `journeys`

**Owner:** Search & availability. **Purpose:** search/read model, not authoritative inventory.

```json
{
  "_id": "ObjectId",
  "journeyKey": "string",
  "trainRef": "ObjectId|string|null/TBD Q-048",
  "origin": "string|object|TBD",
  "destination": "string|object|TBD",
  "departureAt": "Date|TBD",
  "arrivalAt": "Date|null/TBD",
  "serviceMeta": {
    "operatorName": "TBD",
    "trainLabel": "TBD",
    "class": "TBD"
  },
  "availabilitySummary": {
    "seatAvailabilityState": "TBD",
    "updatedAt": "Date"
  },
  "source": {
    "sourceType": "manual|imported|TBD",
    "sourceRef": "string|null",
    "isOfficial": false
  },
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

**Validation intent:**
- Required: `journeyKey`, `createdAt`, `updatedAt`.
- `source.isOfficial` must not be true without owner-confirmed integration (Q-014/A-019).
- Search criteria fields blocked by Q-013/Q-033.

### 3.6 `seatInventory`

**Owner:** Search & availability / Booking. **Purpose:** current candidate seat state.

```json
{
  "_id": "ObjectId",
  "journeyId": "ObjectId|string",
  "seatId": "string",
  "seatLabel": "string|TBD",
  "state": "available|selected|held|booked|released|blocked|TBD",
  "selectionRef": {
    "bookingId": "ObjectId|null",
    "selectedAt": "Date|null",
    "expiresAt": "Date|null"
  },
  "version": 1,
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

**Validation intent:**
- Required: `journeyId`, `seatId`, `state`, `version`, `updatedAt`.
- Unique compound `(journeyId, seatId)`.
- Conditional updates require expected `version` and allowed prior `state`.
- `expiresAt` only meaningful if hold rule approved (Q-025).

### 3.7 `bookings`

**Owner:** Booking. **Purpose:** booking aggregate and lifecycle.

```json
{
  "_id": "ObjectId",
  "bookingReference": "string",
  "bookingType": "guest|registered",
  "userId": "ObjectId|null",
  "passengerSnapshot": {
    "name": "TBD",
    "contact": "TBD",
    "idFields": "TBD"
  },
  "journeySnapshot": {
    "journeyKey": "string",
    "origin": "TBD",
    "destination": "TBD",
    "departureAt": "TBD"
  },
  "seatSnapshot": [
    {
      "seatId": "string",
      "seatLabel": "string|TBD",
      "stateAtBooking": "string|TBD"
    }
  ],
  "status": "draft|pending_payment|confirmed|cancelled|expired|failed|TBD",
  "paymentSummary": {
    "latestPaymentTransactionId": "ObjectId|null",
    "latestOutcome": "string|null",
    "latestVerifiedAt": "Date|null"
  },
  "cancellation": {
    "requestedAt": "Date|null",
    "reason": "string|null/TBD",
    "effect": "TBD Q-026"
  },
  "version": 1,
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

**Validation intent:**
- Required: `bookingReference`, `bookingType`, `passengerSnapshot`, `journeySnapshot`, `seatSnapshot`, `status`, `version`, `createdAt`, `updatedAt`.
- Unique `bookingReference`.
- If `bookingType='registered'`, `userId` required once Q-032/Q-021 rules are approved.
- Status transitions enforced by application state machine; no direct arbitrary status write.
- Snapshot fields are immutable after confirmation except approved correction workflow.

### 3.8 `paymentTransactions`

**Owner:** Payments. **Purpose:** gateway transaction record and verified outcome.

```json
{
  "_id": "ObjectId",
  "bookingId": "ObjectId",
  "idempotencyKey": "string",
  "gateway": "sslcommerz",
  "gatewaySessionId": "string|null",
  "gatewayTransactionRef": "string|null",
  "amount": {
    "value": "Decimal128|string|TBD",
    "currency": "BDT|TBD"
  },
  "outcome": "initiated|pending|success|failed|cancelled|expired|unknown|TBD",
  "verification": {
    "status": "not_verified|verified|failed|TBD",
    "verifiedAt": "Date|null",
    "method": "server_api|ipn|manual_reconcile|TBD",
    "gatewayResultCode": "string|null/redacted"
  },
  "latestEventId": "ObjectId|null",
  "version": 1,
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

**Validation intent:**
- Required: `bookingId`, `idempotencyKey`, `gateway`, `outcome`, `version`, `createdAt`, `updatedAt`.
- Unique `idempotencyKey`.
- Unique sparse `gatewayTransactionRef`.
- `verification.status='verified'` only set by server-side verification path.
- Amount/currency blocked by Q-017/Q-034.

### 3.9 `paymentEvents`

**Owner:** Payments. **Purpose:** append-only gateway/callback/verification events.

```json
{
  "_id": "ObjectId",
  "paymentTransactionId": "ObjectId",
  "bookingId": "ObjectId",
  "source": "browser_return|ipn|server_verification|system",
  "eventType": "initiated|callback_received|verification_requested|verified|duplicate_ignored|failed|TBD",
  "gatewayEventId": "string|null",
  "payloadHash": "string|null",
  "redactedPayload": {},
  "verificationResult": "not_verified|verified|failed|duplicate",
  "correlationId": "string",
  "occurredAt": "Date",
  "createdAt": "Date"
}
```

**Validation intent:**
- Required: `paymentTransactionId`, `bookingId`, `source`, `eventType`, `verificationResult`, `correlationId`, `occurredAt`.
- Insert-only; no updates except tightly controlled administrative repair with audit trail (not default).
- `redactedPayload` must exclude secrets, signatures, raw credentials and unnecessary PII.

### 3.10 `idempotencyKeys`

**Owner:** Payments/Platform. **Purpose:** deduplicate create/initiate/callback operations.

```json
{
  "_id": "ObjectId",
  "scope": "booking_create|payment_initiate|payment_callback|TBD",
  "key": "string",
  "resourceType": "booking|paymentTransaction|TBD",
  "resourceId": "string",
  "status": "in_progress|completed|failed|TBD",
  "responseDigest": "string|null",
  "expiresAt": "Date|TBD",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

**Validation intent:**
- Required: `scope`, `key`, `resourceType`, `resourceId`, `status`, `createdAt`.
- Unique compound `(scope, key)`.
- TTL optional and blocked by Q-038.

### 3.11 `auditLogs`

**Owner:** Access control / Observability. **Purpose:** security and governance audit trail.

```json
{
  "_id": "ObjectId",
  "actorType": "passenger|operator|admin|system|gateway",
  "actorId": "string|null",
  "action": "string",
  "resourceType": "string",
  "resourceId": "string|null",
  "outcome": "allowed|denied|success|failure",
  "correlationId": "string",
  "requestId": "string|null",
  "redactedMetadata": {},
  "occurredAt": "Date",
  "createdAt": "Date"
}
```

**Validation intent:**
- Required: `actorType`, `action`, `resourceType`, `outcome`, `correlationId`, `occurredAt`.
- Append-only.
- Redaction mandatory before write.

### 3.12 `operationalScopes` (blocked candidate)

**Owner:** Access control. **Purpose:** Operator scope assignment.

```json
{
  "_id": "ObjectId",
  "operatorUserId": "ObjectId",
  "scopeType": "TBD Q-036",
  "scopeValue": "TBD Q-036",
  "status": "active|revoked|TBD",
  "grantedBy": "ObjectId|string|TBD",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

**Validation intent:** no collection may be used for authorization until Q-016/Q-021/Q-036 and ADR-0008 are resolved/approved. Deny by default.

## 4. Cross-collection integrity controls

| Control | Collections | Mechanism |
| ------- | ----------- | --------- |
| Unique booking reference | `bookings` | Unique index on `bookingReference`. |
| No duplicate seat state row | `seatInventory` | Unique `(journeyId, seatId)`. |
| No duplicate payment initiation | `paymentTransactions`, `idempotencyKeys` | Unique idempotency keys; conditional insert. |
| No duplicate callback effect | `paymentEvents`, `paymentTransactions` | Unique/sparse gateway refs + dedupe lookup + conditional transition. |
| Booking/payment consistency | `bookings`, `paymentTransactions` | MongoDB transaction/session for verified outcome application. |
| Auditability | `auditLogs`, `paymentEvents` | Append-only inserts with correlation IDs. |

## 5. Approval request

D-084 is Draft analysis. It does not approve field names, types, requiredness, enums or indexes. Stage 3 must convert approved decisions into canonical contracts/schemas. No implementation is authorized.