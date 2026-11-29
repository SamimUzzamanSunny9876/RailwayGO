# Payment Architecture

Status: **Draft** (D-047, Stage 2 preparatory analysis). Proposed integration design
only; no payment behaviour, gateway rule or booking transition is approved.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose

This document designs a dedicated backend payment module for SSLCommerz. It covers
payment initiation, server-side verification, IPN handling, transaction management and
booking confirmation while preserving the owner's confirmed limit: SSLCommerz is the
gateway, but internal behaviours remain candidate under Q-027 and Q-034.

The confirmed scope is payment hand-off from the booking flow (FR-PAY-001, SSL-001,
EI-001). The four outcomes — success, failed, cancelled and pending — are candidate
states only (A-037).

## 2. Payment boundary principles

| ID | Principle |
| -- | --------- |
| PA-01 | Only the backend talks to SSLCommerz. |
| PA-02 | The browser never supplies the authoritative payment result. |
| PA-03 | Every gateway interaction is recorded before or with the side effect. |
| PA-04 | Verification precedes any booking state change. |
| PA-05 | Callbacks are assumed to be delayed, duplicated or out of order. |
| PA-06 | Gateway secrets and verification material are never logged. |
| PA-07 | No payment method, fee, settlement, refund or retry rule is invented. |
| PA-08 | Booking transitions remain unapproved until Q-027 is answered. |

## 3. Payment module structure

```mermaid
flowchart TB
    subgraph API[Backend API]
        PC[Payment controller<br/>initiate + IPN endpoints]
        PS[Payment application service]
        IC[Idempotency service]
        PR[Payment transaction repository]
        SV[Signature / verification service]
        GA[SSLCommerz client adapter]
        BS[Booking state synchroniser]
        AL[Audit logger]
    end

    BOK[Booking module] --> PS
    PC --> PS
    PS --> IC
    PS --> PR
    PS --> SV
    PS --> GA
    PS --> BS
    PS --> AL
    BS --> BOK
    PR --> DB[(MongoDB)]
    GA --> GW[SSLCommerz]
    GW --> PC
```

| Component | Responsibility | Must not |
| --------- | -------------- | -------- |
| Payment controller | Accept initiation request and IPN callback | Decide outcome or mutate booking |
| Payment application service | Orchestrate one payment use case | Contain gateway SDK details |
| Idempotency service | Generate, store and check keys | Reuse a key across different booking intents |
| Transaction repository | Persist transaction state and gateway references | Share collection ownership with Booking |
| Verification service | Validate authenticity and configured fields | Accept unverified browser data |
| SSLCommerz client adapter | Map internal calls to gateway API | Leak SDK types into domain modules |
| Booking state synchroniser | Apply verified outcome to booking atomically | Act on an unverified callback |
| Audit logger | Append redacted payment events | Store secrets or full passenger details |

## 4. Initiation flow

```mermaid
sequenceDiagram
    participant P as Passenger
    participant W as Web app
    participant B as Booking module
    participant PS as Payment service
    participant DB as MongoDB
    participant G as SSLCommerz

    P->>W: Confirm booking
    W->>B: Create booking (confirmed capability)
    B->>DB: Persist booking + selected seat state
    B->>PS: initiate(bookingId, approved amount input)
    PS->>DB: Create idempotency record + transaction INITIATED
    PS->>G: Server-side payment session request
    G-->>PS: Gateway session reference / redirect instruction
    PS->>DB: Attach gateway reference to transaction
    PS-->>B: Payment reference
    B-->>W: Booking reference + redirect instruction
    W-->>P: Redirect to SSLCommerz
```

### 4.1 Rules

1. A payment transaction record and idempotency key exist **before** the gateway call.
2. The amount, currency and merchant configuration are derived server-side from
   approved inputs; no browser-supplied amount is trusted.
3. The gateway response is stored against the transaction.
4. The booking remains in its unresolved pre-payment state; no success is inferred from
   redirect alone.
5. If the gateway call fails before session creation, the transaction records the
   failure candidate and no booking success is asserted.

Retry and method selection rules are blocked by Q-017/Q-034.

## 5. Server-side verification

A browser return URL is never sufficient. The backend must verify the outcome through
the gateway using the agreed verification mechanism (Q-034). The verification service
checks authenticity first, then configured invariants such as merchant identity and
transaction reference where those fields are confirmed in Stage 3.

```mermaid
flowchart LR
    CB[Callback or return] --> VF{Authenticity verified?}
    VF -- no --> REJ[Reject and audit]
    VF -- yes --> MATCH{Matches transaction + config?}
    MATCH -- no --> REJ
    MATCH -- yes --> OLD{Already applied?}
    OLD -- yes --> NOOP[No-op with audit]
    OLD -- no --> APPLY[Apply candidate outcome]
```

Verification results are:

| Result | Action |
| ------ | ------ |
| Not verified | Reject; append redacted audit event; no booking change. |
| Verified but unknown transaction | Reject/flag for investigation; no booking change. |
| Verified, duplicate event | No-op; return the existing outcome. |
| Verified, new outcome | Persist outcome and synchronise booking inside one transaction. |

Exact verification endpoint, signature fields and response semantics are not asserted.

## 6. IPN handling

The IPN endpoint is public but untrusted. It is a separate REST adapter path from the
browser return flow.

| Step | Proposed behaviour |
| ---- | ------------------ |
| 1 | Receive callback and assign/propagate a correlation ID. |
| 2 | Persist a redacted raw-event reference for audit if retention is approved. |
| 3 | Verify authenticity through the verification service. |
| 4 | Resolve the transaction by gateway reference and idempotency key. |
| 5 | Map the verified payload to one candidate outcome: success, failed, cancelled or pending. |
| 6 | Apply the outcome once using a MongoDB transaction. |
| 7 | Respond to SSLCommerz using the gateway-expected acknowledgement once confirmed. |

Out-of-order callbacks are not treated as newer state unless a confirmed rule says so.
Pending remains pending until a verified terminal outcome or an approved resolution
rule exists.

## 7. Transaction management

### 7.1 Transaction record

A `paymentTransactions` document is an architectural candidate containing:

- internal transaction identifier;
- booking reference;
- idempotency key;
- gateway session and transaction references when returned;
- candidate outcome state;
- timestamps for creation, gateway response and last verified update;
- redacted verification metadata;
- version or conditional-update marker for safe concurrency.

Fields are not approved and belong to Stage 3.

### 7.2 State candidates

| State | Meaning | Approved? |
| ----- | ------- | --------- |
| `INITIATED` | Backend created the transaction before gateway call | Candidate |
| `PENDING` | Gateway reported a non-terminal or unverified outcome | Candidate |
| `SUCCESS` | Verified successful outcome | Candidate |
| `FAILED` | Verified failed outcome | Candidate |
| `CANCELLED` | Verified cancelled outcome | Candidate |
| `REFUND_PENDING` / `REFUNDED` | Only if refund support is approved | Unresolved (Q-026) |

### 7.3 Idempotency and concurrency

- Unique index on idempotency key prevents duplicate initiation side effects.
- Unique sparse index on gateway transaction reference prevents duplicate callback
  application.
- Conditional updates ensure only one state transition wins.
- MongoDB sessions span the transaction and booking updates for verified outcomes.
- No distributed transaction with SSLCommerz is assumed.

## 8. Booking confirmation

Booking confirmation is the coupling point between payment and booking modules.

```mermaid
flowchart TD
    V[Verified payment outcome] --> S{Outcome}
    S -- success --> A[Apply transaction SUCCESS]
    S -- failed --> F[Apply transaction FAILED]
    S -- cancelled --> C[Apply transaction CANCELLED]
    S -- pending --> PD[Apply transaction PENDING]
    A --> SYNC[Atomic booking + transaction update]
    F --> NO[No confirmation transition]
    C --> NO
    PD --> NO
    SYNC --> RULE{Seat rule approved?}
    RULE -- yes --> CONF[Apply approved booking transition]
    RULE -- no --> HOLD[Leave booking in existing unresolved state]
```

Because Q-025 and Q-027 are open, the architecture does **not** say whether success
means immediate confirmation, a hold confirmation, or another transition. It only
requires that any transition be applied once, atomically and from verified data.

## 9. Payment security

| Control | Proposal |
| ------- | -------- |
| Transport | HTTPS only for web→API and API→SSLCommerz. |
| Secrets | Merchant credentials and verification material in backend environment/secret store only. |
| Verification | Mandatory before any state change. |
| Replay | Idempotency keys, unique gateway reference and conditional updates. |
| Logging | Redacted payload metadata; no secrets, full card data or unnecessary passenger details. |
| Redirect | Return browser to the web app only; never use return parameters as authoritative state. |
| Audit | Append verification result, transaction ID, outcome and actor/system source. |
| Error disclosure | Gateway errors map to safe API errors; internal details remain in logs. |

## 10. Observability

Payment events carry a correlation ID across initiation, callback and verification.
Structured events are proposed for `payment.initiated`, `payment.verified`,
`payment.callback_duplicate`, `payment.transition_applied` and
`payment.verification_failed`. No event name is an approved business requirement; they
are monitoring hooks only.

## 11. Alternatives and trade-offs

| Option | Advantages | Disadvantages | Position |
| ------ | ---------- | ------------- | -------- |
| Dedicated payment module | Clear ownership, testability, safe coupling to booking | More structure | Proposed |
| Inline checkout logic in booking | Fewer components | Mixes unrelated concerns; weak verification boundary | Rejected |
| Trust browser return | Simple | Unsafe and unverifiable | Rejected |
| Verification + IPN | Server-side authority and callback resilience | More state handling | Proposed, subject to Q-034 |
| IPN only | Fewer endpoints | No authoritative return path | Not proposed |
| One transaction per callback | Strong consistency | Slightly higher write cost | Proposed |
| External queue/outbox | Better decoupling | No broker or follow-up rule approved | Deferred |

## 12. Approval request

Approve D-047 as payment architecture analysis only. It does not approve a payment
method, amount, fee, gateway field, retry rule, refund rule, booking transition or
code change. Resolve Q-017, Q-025, Q-026, Q-027 and Q-034 before promoting this design.
See [SR-003](../stages/02-architecture/SR-003.md#9-approval-request).
