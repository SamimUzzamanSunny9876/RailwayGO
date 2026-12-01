# API Specification

Status: **Draft** (D-086, Stage 3 preparatory analysis). Proposed REST API contract only; not an approved baseline, not an OpenAPI-approved contract, and not implementation authorization.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-12-01

## 1. Purpose and status

This document defines a Draft REST API specification for RailwayGO. It is derived from the Draft [SRS](../requirements/srs.md), approved candidate [workflows](../workflows/), Draft [use cases](../use-cases/README.md), proposed [MVP scope](../product/mvp-scope.md), Draft [architecture](../architecture/software-architecture.md), Draft [payment architecture](../architecture/payment-architecture.md), Draft [security architecture](../architecture/security-architecture.md), and Draft [data model](../database/data-model.md).

No endpoint, schema, status code, auth mechanism or permission below is approved. Stage 1 has no approved requirements baseline, Stage 2 has no accepted architecture baseline for this contract, and Stage 3 has not started. This document must not be used to authorize application code, route creation, database access or gateway integration outside an explicitly approved slice.

## 2. Design conventions

| Area | Proposed convention | Status / blocker |
| ---- | ------------------- | ---------------- |
| Style | REST over HTTPS, JSON request/response bodies | Owner stack constraint (SC-002) |
| Base path | `/api/v1` | Proposed; Stage 3 contract decision needed |
| Versioning | URI major version (`/api/v1`); breaking changes require `/api/v2` and ADR/contract review | Proposed; Q-043 affects release naming, not URI rule |
| Resource naming | Plural nouns, kebab-case paths, stable IDs in path params | Proposed |
| Timestamps | ISO 8601 UTC (`date-time`) | Proposed |
| IDs | Opaque string IDs in API; internal ObjectId mapping is implementation detail | Proposed |
| Pagination | Cursor-based `limit` + `cursor` for lists where approved | Candidate; list endpoints mostly blocked |
| Idempotency | `Idempotency-Key` header for create/initiate operations with side effects | Proposed; scope blocked by Q-034 |
| Correlation | `X-Correlation-Id` accepted/returned; generated when absent | Proposed observability hook |
| Errors | Problem Details-style envelope (`application/problem+json`) | Proposed; Stage 3 canonical catalogue required |
| Auth | Better Auth stack component; session/cookie or token mechanism TBD | Blocked by Q-005/Q-031/ADR-0007 |
| Authorization | Deny by default; server-side RBAC + resource ownership + Operator scope predicate | Blocked by Q-021/Q-029/Q-036 |

## 3. Authentication and authorization

### 3.1 Authentication

| Subject | Draft position |
| ------- | -------------- |
| Mechanism | Better Auth (`better-auth`) is owner-confirmed stack component; integration pattern is not approved. | 
| Passenger models | Guest booking and registered account models are both in first-release scope (Q-024/A-042). |
| Session transport | Cookie/session/BFF token handling is TBD; no browser-stored secret is approved. |
| Guest access | Guest booking retrieval/cancellation requires an approved non-enumerable mechanism (Q-030). |

### 3.2 Authorization matrix (candidate)

| Endpoint group | Passenger | Operator | Admin | Public/Guest | Notes |
| -------------- | --------- | -------- | ----- | ------------ | ----- |
| Health/meta | Allow | Allow | Allow | Allow | No sensitive data. |
| Auth/session | Self | Self | Self | Registration/sign-in candidate | Blocked by Q-031/Q-005. |
| Journey search/availability | Allow | Candidate | Candidate | Allow | Public read candidate; no official inventory claim. |
| Booking create/view/cancel | Own/authorized guest only | Candidate scoped | Candidate oversight | Guest create/retrieve candidate | Ownership blocked by Q-021/Q-030/Q-032. |
| Payments initiate/status | Own booking only | No | Candidate oversight | No | Never trust browser return. |
| SSLCommerz callback/IPN | N/A | N/A | N/A | Gateway-signed/untrusted until verified | Public endpoint, server verification mandatory. |
| Operator/Admin management | Deny | Candidate scoped | Candidate | Deny | No duty/permission approved (Q-016/Q-021/Q-029/Q-036). |

All authorization decisions are server-side. Client-supplied role, scope or payment status is ignored.

## 4. Validation and error conventions

### 4.1 Validation

- Validate all path, query, header and body inputs at the API boundary.
- Reject unknown enum values, missing required fields, malformed dates/IDs and oversized payloads.
- Use allow-lists for sort/filter fields where list endpoints are approved.
- Return field-level validation issues without echoing secrets or raw gateway payloads.

### 4.2 Error envelope (proposed)

```json
{
  "type": "https://railwaygo.example/problems/validation-error",
  "title": "Validation failed",
  "status": 400,
  "code": "RG-VAL-001",
  "detail": "One or more fields are invalid.",
  "correlationId": "corr_01J...",
  "issues": [
    {
      "path": "body.origin",
      "message": "origin is required",
      "code": "required"
    }
  ]
}
```

### 4.3 Status code conventions

| Status | Meaning | Use |
| ------ | ------- | --- |
| 200 | OK | Successful read/update/reconciliation-safe response. |
| 201 | Created | Resource created. |
| 202 | Accepted | Async/pending verification state accepted; not final confirmation. |
| 204 | No Content | Successful delete/revoke with no body. |
| 400 | Bad Request | Malformed syntax/type. |
| 401 | Unauthorized | Missing/invalid authentication. |
| 403 | Forbidden | Authenticated but not authorized/scope denied. |
| 404 | Not Found | Missing or intentionally opaque resource. |
| 409 | Conflict | Seat conflict, duplicate idempotency key reuse mismatch, invalid state transition. |
| 422 | Unprocessable Content | Semantic validation failure. |
| 429 | Too Many Requests | Rate limit (thresholds blocked by Q-007). |
| 500 | Internal Server Error | Unexpected server failure; safe message only. |
| 502/503 | Bad Gateway/Service Unavailable | Upstream/gateway/dependency unavailable. |

### 4.4 Error code families (candidate)

| Family | Example | Meaning |
| ------ | ------- | ------- |
| `RG-AUTH-*` | `RG-AUTH-401` | Authentication/session failure. |
| `RG-AUTHZ-*` | `RG-AUTHZ-403` | Authorization/scope denial. |
| `RG-VAL-*` | `RG-VAL-422` | Validation failure. |
| `RG-BOOK-*` | `RG-BOOK-409` | Booking/seat/state conflict. |
| `RG-PAY-*` | `RG-PAY-502` | Payment gateway/verification failure. |
| `RG-SYS-*` | `RG-SYS-500` | Internal/system failure. |

Codes are Draft and not canonical until Stage 3.

## 5. Resource schemas (Draft)

Schemas below are conceptual. Exact requiredness depends on Q-030/Q-031/Q-033/Q-034 and Stage 3 contracts.

| Schema | Key fields (candidate) | Notes |
| ------ | ---------------------- | ----- |
| `JourneySearchRequest` | `origin`, `destination`, `departureDate`, `passengers?`, `class?` | Criteria blocked by Q-013/Q-033. |
| `JourneySummary` | `journeyId`, `origin`, `destination`, `departureAt`, `arrivalAt?`, `availabilitySummary` | No official source claim. |
| `SeatMap` | `journeyId`, `seats[] { seatId, label, state }` | State vocabulary blocked by Q-025. |
| `BookingCreateRequest` | `journeyId`, `seatIds[]`, `passenger`, `bookingType`, `contact`, `idempotencyKey?` | Guest/registered fields blocked by Q-030/Q-031. |
| `Booking` | `bookingId`, `bookingReference`, `status`, `journeySnapshot`, `seatSnapshot`, `passengerSnapshot`, `paymentSummary?` | Status transitions blocked by Q-025/Q-026/Q-027. |
| `PaymentInitiateRequest` | `bookingId`, `successUrl`, `failUrl`, `cancelUrl`, `idempotencyKey?` | URLs are return destinations, never proof of payment. |
| `PaymentInitiateResponse` | `paymentTransactionId`, `gateway`, `status`, `redirectUrl`, `expiresAt?` | Gateway fields blocked by Q-034. |
| `PaymentTransaction` | `paymentTransactionId`, `bookingId`, `outcome`, `verificationStatus`, `gatewayTransactionRef?`, `updatedAt` | Redacted; no raw gateway secrets. |
| `SSLCommerzIpnRequest` | gateway payload fields TBD | Treated as untrusted input until verified. |
| `ProblemDetails` | `type`, `title`, `status`, `code`, `detail`, `correlationId`, `issues?` | Proposed. |

## 6. Endpoint catalogue

Legend: **Confirmed capability** = owner-confirmed capability exists, but endpoint contract is Draft. **Candidate** = proposed only. **Blocked** = cannot be approved/implemented before listed questions.

### 6.1 Health and metadata

| ID | Method | Path | Auth | Status | Purpose |
| -- | ------ | ---- | ---- | ------ | ------- |
| API-H-001 | GET | `/api/v1/health` | Public | Candidate | Liveness/readiness shape TBD; no sensitive details. |
| API-H-002 | GET | `/api/v1/meta` | Public | Candidate | Version/build metadata; exact fields TBD. |

### 6.2 Authentication and account (candidate)

| ID | Method | Path | Auth | Status | Purpose | Blockers |
| -- | ------ | ---- | ---- | ------ | ------- | -------- |
| API-A-001 | POST | `/api/v1/auth/register` | Public | Candidate | Registered account creation. | Q-031, Q-005 |
| API-A-002 | POST | `/api/v1/auth/login` | Public | Candidate | Registered sign-in/session creation. | Q-031, Q-005 |
| API-A-003 | POST | `/api/v1/auth/logout` | Authenticated | Candidate | End session. | Q-005 |
| API-A-004 | GET | `/api/v1/auth/session` | Authenticated | Candidate | Current session/principal summary. | Q-005 |
| API-A-005 | GET | `/api/v1/profile` | Passenger (registered) | Candidate | Own profile read. | Q-031, Q-021 |
| API-A-006 | PATCH | `/api/v1/profile` | Passenger (registered) | Candidate | Own profile update. | Q-031, Q-021 |

### 6.3 Search and seat availability

| ID | Method | Path | Auth | Status | Purpose | Blockers |
| -- | ------ | ---- | ---- | ------ | ------- | -------- |
| API-S-001 | GET | `/api/v1/journeys` | Public/Passenger | Confirmed capability, Draft contract | Search journeys by approved criteria. | Q-013, Q-033 |
| API-S-002 | GET | `/api/v1/journeys/{journeyId}` | Public/Passenger | Candidate | Journey detail read model. | Q-013, Q-033 |
| API-S-003 | GET | `/api/v1/journeys/{journeyId}/seats` | Public/Passenger | Confirmed capability, Draft contract | Seat availability and selected-seat visibility. | Q-014, Q-025 |
| API-S-004 | POST | `/api/v1/journeys/{journeyId}/seats/select` | Passenger/Guest | Candidate | Tentative seat selection/hold request. | Q-025, Q-030 |

### 6.4 Bookings

| ID | Method | Path | Auth | Status | Purpose | Blockers |
| -- | ------ | ---- | ---- | ------ | ------- | -------- |
| API-B-001 | POST | `/api/v1/bookings` | Passenger or Guest | Confirmed capability, Draft contract | Create booking from selected journey/seats/details. | Q-030, Q-031, Q-033, Q-025 |
| API-B-002 | GET | `/api/v1/bookings/{bookingId}` | Owner/authorized guest | Confirmed capability, Draft contract | View booking detail. | Q-021, Q-030 |
| API-B-003 | GET | `/api/v1/bookings` | Registered passenger | Candidate | List own bookings. | Q-021, Q-032 |
| API-B-004 | POST | `/api/v1/bookings/{bookingId}/cancel` | Owner/authorized guest | Confirmed capability, Draft contract | Request cancellation. | Q-026, Q-021, Q-030 |
| API-B-005 | GET | `/api/v1/bookings/{bookingId}/status` | Owner/authorized guest | Candidate | Lightweight booking/payment status view. | Q-027, Q-021 |

### 6.5 Payments and SSLCommerz

| ID | Method | Path | Auth | Status | Purpose | Blockers |
| -- | ------ | ---- | ---- | ------ | ------- | -------- |
| API-P-001 | POST | `/api/v1/payments/sslcommerz/initiate` | Owner/authorized guest | Confirmed capability, Draft contract | Create payment transaction and return gateway redirect data. | Q-017, Q-034, Q-027 |
| API-P-002 | GET | `/api/v1/payments/{paymentTransactionId}` | Owner/authorized guest | Candidate | Read redacted payment status. | Q-021, Q-034 |
| API-P-003 | POST | `/api/v1/payments/sslcommerz/ipn` | Gateway callback (untrusted until verified) | Candidate | Receive SSLCommerz IPN; verify server-side; idempotent apply. | Q-034, Q-027 |
| API-P-004 | POST | `/api/v1/payments/sslcommerz/success` | Browser return (untrusted) | Candidate | Receive browser return; do not confirm booking until verified. | Q-034 |
| API-P-005 | POST | `/api/v1/payments/sslcommerz/fail` | Browser return (untrusted) | Candidate | Receive browser return; record untrusted signal; verify server-side. | Q-034 |
| API-P-006 | POST | `/api/v1/payments/sslcommerz/cancel` | Browser return (untrusted) | Candidate | Receive browser return; record untrusted signal; verify server-side. | Q-034 |
| API-P-007 | POST | `/api/v1/payments/{paymentTransactionId}/reconcile` | Admin/system candidate | Blocked | Manual/automated reconciliation action. | Q-016, Q-021, Q-034 |

### 6.6 Operator and Admin (blocked candidates)

| ID | Method | Path | Auth | Status | Purpose | Blockers |
| -- | ------ | ---- | ---- | ------ | ------- | -------- |
| API-O-001 | GET | `/api/v1/operator/bookings` | Operator scoped | Blocked candidate | Scoped booking lookup/management. | Q-016, Q-021, Q-036, Q-029 |
| API-O-002 | GET | `/api/v1/operator/operations` | Operator scoped | Blocked candidate | Operational views. | Q-016, Q-036 |
| API-A-010 | GET | `/api/v1/admin/users` | Admin | Blocked candidate | User management. | Q-016, Q-021, Q-029 |
| API-A-011 | GET | `/api/v1/admin/audit-logs` | Admin | Blocked candidate | Audit/governance visibility. | Q-016, Q-021, Q-038 |
| API-A-012 | GET | `/api/v1/admin/payments/reconciliation` | Admin | Blocked candidate | Payment reconciliation view. | Q-016, Q-021, Q-034 |

No Operator/Admin endpoint is authorized by this document.

## 7. Endpoint details (key flows)

### 7.1 Search journeys — `GET /api/v1/journeys`

**Status:** Confirmed capability, Draft contract. **Auth:** public/passenger candidate. **Blockers:** Q-013, Q-033.

Query params (candidate): `origin`, `destination`, `departureDate`, `passengers`, `cursor`, `limit`.

Response `200`:
```json
{
  "items": [
    {
      "journeyId": "jrn_123",
      "origin": "TBD",
      "destination": "TBD",
      "departureAt": "2026-12-01T09:00:00Z",
      "availabilitySummary": { "state": "available", "seatsAvailable": 12 }
    }
  ],
  "nextCursor": null
}
```

Errors: `400/422` invalid criteria, `500` unexpected, `503` read model unavailable. No route/schedule/fare authority is claimed.

### 7.2 Seat map — `GET /api/v1/journeys/{journeyId}/seats`

**Status:** Confirmed capability, Draft contract. **Blockers:** Q-014, Q-025.

Response `200`:
```json
{
  "journeyId": "jrn_123",
  "seats": [
    { "seatId": "A1", "label": "A1", "state": "available" },
    { "seatId": "A2", "label": "A2", "state": "selected" }
  ],
  "asOf": "2026-12-01T08:00:00Z"
}
```

`state` vocabulary is candidate and blocked by Q-025.

### 7.3 Create booking — `POST /api/v1/bookings`

**Status:** Confirmed capability, Draft contract. **Auth:** registered passenger or approved guest flow. **Blockers:** Q-030, Q-031, Q-033, Q-025, Q-027.

Headers: `Idempotency-Key` recommended.

Request:
```json
{
  "bookingType": "guest",
  "journeyId": "jrn_123",
  "seatIds": ["A1"],
  "passenger": {
    "name": "TBD",
    "email": "TBD",
    "phone": "TBD"
  }
}
```

Response `201`:
```json
{
  "bookingId": "bok_123",
  "bookingReference": "RG-2026-TBD",
  "status": "pending_payment",
  "journeySnapshot": { "journeyId": "jrn_123" },
  "seatSnapshot": [{ "seatId": "A1", "state": "selected" }],
  "paymentSummary": null
}
```

Errors: `401/403` unauthorized, `409` seat conflict, `422` validation, `500` unexpected. Seat allocation must use conditional concurrency controls; no double booking.

### 7.4 Initiate SSLCommerz payment — `POST /api/v1/payments/sslcommerz/initiate`

**Status:** Confirmed capability, Draft contract. **Auth:** booking owner/authorized guest. **Blockers:** Q-017, Q-027, Q-034.

Request:
```json
{
  "bookingId": "bok_123",
  "idempotencyKey": "pay_init_bok_123_v1",
  "returnUrls": {
    "success": "https://app.example/bookings/bok_123/payment/success",
    "fail": "https://app.example/bookings/bok_123/payment/fail",
    "cancel": "https://app.example/bookings/bok_123/payment/cancel"
  }
}
```

Response `201`:
```json
{
  "paymentTransactionId": "pay_123",
  "bookingId": "bok_123",
  "gateway": "sslcommerz",
  "outcome": "initiated",
  "verificationStatus": "not_verified",
  "redirectUrl": "https://sandbox.sslcommerz.com/gwprocess/v4/...",
  "correlationId": "corr_01J..."
}
```

Rules:
- Create internal payment transaction before external gateway call (PA-01/DM-06).
- Reuse same idempotency key for safe retry; do not create duplicate active initiation.
- Never expose merchant credentials.
- Return URL is for user navigation only; it does not confirm payment.

### 7.5 SSLCommerz IPN — `POST /api/v1/payments/sslcommerz/ipn`

**Status:** Candidate. **Auth:** public endpoint; gateway authenticity verified server-side. **Blockers:** Q-034, Q-027.

Request: gateway form/JSON payload as received (exact fields TBD by SSLCommerz contract).

Processing rules:
1. Accept request and persist redacted event metadata with correlation ID.
2. Validate authenticity using server-side SSLCommerz verification API/approved mechanism.
3. Resolve internal payment transaction by gateway transaction reference/idempotency mapping.
4. If duplicate verified event, return idempotent success/no-op.
5. If verified and new, apply transaction/booking state transition in one transaction boundary.
6. Return gateway-compatible acknowledgement only after safe processing outcome is determined.

Response `200` (idempotent):
```json
{
  "received": true,
  "deduplicated": false,
  "verificationStatus": "verified",
  "correlationId": "corr_01J..."
}
```

Never trust IPN payload without verification. Never trust browser redirect over IPN/verification.

### 7.6 Browser return handlers — `POST /api/v1/payments/sslcommerz/{success|fail|cancel}`

**Status:** Candidate. **Auth:** untrusted browser return. **Blockers:** Q-034.

Rules:
- Treat as UX signal only.
- Record redacted event with `source=browser_return`, `verificationResult=not_verified`.
- Do not transition booking to confirmed/paid solely from this request.
- Respond with a safe redirect/status payload instructing client to poll booking/payment status.

## 8. SSLCommerz payment lifecycle

### 8.1 State model (candidate)

| Entity | Candidate states | Notes |
| ------ | ---------------- | ----- |
| Payment transaction | `initiated`, `pending`, `success`, `failed`, `cancelled`, `expired`, `unknown` | `unknown` requires reconciliation; no silent success. |
| Booking | `draft`, `pending_payment`, `confirmed`, `cancelled`, `expired`, `failed`, TBD | Final transitions blocked by Q-025/Q-026/Q-027. |

### 8.2 Lifecycle rules

1. **Initiation:** booking exists and is eligible; create payment transaction as `initiated/not_verified`.
2. **Browser return:** may show user a pending/processing page; no authoritative state change.
3. **IPN/verification:** server verifies with SSLCommerz before applying outcome.
4. **Success:** only verified success may move booking to confirmed/paid-equivalent state, and only if seat/booking invariants still hold.
5. **Fail/cancel:** record verified outcome; booking remains unpaid/unconfirmed per approved rule; no seat-confirmation side effect.
6. **Pending/unknown:** keep booking non-confirmed; expose pending state; reconcile through server-side verification.
7. **Duplicate notifications:** same gateway event/transaction ref must be idempotent no-op.
8. **Booking update failure after verified success:** record verified payment event; mark reconciliation needed; do not lose payment evidence; do not report confirmed booking until consistency restored.

### 8.3 Security and consistency controls

- No frontend redirect is proof of payment.
- All gateway secrets remain server-side env/secret references.
- Verify amount/currency/booking/transaction mapping before applying success (fields TBD by Q-034).
- Use idempotency keys, unique transaction refs, conditional updates and transaction boundaries.
- Redact sensitive gateway fields in logs/audit/events.

## 9. Observability and audit

| Event | Source | Minimum fields | Notes |
| ----- | ------ | -------------- | ----- |
| `payment.initiated` | API | correlationId, bookingId, paymentTransactionId | No secrets. |
| `payment.browser_return_received` | API | correlationId, bookingId, source, verificationStatus=not_verified | Untrusted. |
| `payment.ipn_received` | API | correlationId, gatewayRef/hash | Redacted payload. |
| `payment.verified` | API | correlationId, paymentTransactionId, outcome, verified | Server-side result. |
| `payment.duplicate_ignored` | API | correlationId, gatewayRef/idempotencyKey | No state change. |
| `booking.state_transition` | API | correlationId, bookingId, from, to, reason | Approved transitions only. |

Retention/sink/alerting blocked by Q-038.

## 10. Open questions and blockers

| Question | Impact on API |
| -------- | ------------- |
| Q-005/Q-031 | Auth endpoints, session mechanism, credential/profile fields. |
| Q-013/Q-033 | Journey search criteria and journey detail fields. |
| Q-014/Q-025 | Seat states, hold/expiry, availability source semantics. |
| Q-017/Q-034 | SSLCommerz initiation fields, verification API contract, IPN payload, amount/currency mapping. |
| Q-021/Q-030/Q-032 | Booking ownership, guest retrieval, guest-to-account linking. |
| Q-026/Q-027 | Cancellation/refund effects and payment outcome to booking transitions. |
| Q-036/Q-029 | Operator/Admin endpoints and permissions. |
| Q-038 | Audit retention, observability sink, redaction policy details. |

## 11. Approval request

D-086 is Draft analysis. The project owner is asked to approve or reject it as analysis only. No endpoint or schema becomes an approved contract until Stage 3 produces approved contracts, blocking questions are resolved, and relevant ADRs are accepted. No application code may be produced.