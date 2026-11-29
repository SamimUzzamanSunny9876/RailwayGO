# System Context

Status: **Draft** (D-044, Stage 2 preparatory analysis). Proposed context only; not an
approved architecture baseline.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose

This document places RailwayGO in its proposed environment: human actors, external
systems, trust boundaries and the information crossing them. It is a companion to
[software-architecture.md](software-architecture.md) and uses the same unresolved-input
limits. Nothing here approves an actor duty, permission or integration beyond the
[owner specification](../requirements/srs.md#8-system-constraints).

## 2. Context diagram

```mermaid
flowchart TB
    subgraph HumanActors[Human actors]
        PAX[Passenger<br/>confirmed first-release user]
        OPR[Operator<br/>role confirmed; duty not confirmed]
        ADM[Admin<br/>role confirmed; duty not confirmed]
        OWNER[Project owner<br/>approver outside the product]
    end

    subgraph System[RailwayGO system boundary]
        APP[RailwayGO application<br/>Next.js + Node.js REST API + MongoDB]
    end

    GW[SSLCommerz<br/>confirmed external payment gateway]

    PAX -->|search, book, view, cancel, pay| APP
    APP -->|availability and selected-seat state| PAX
    OPR -. candidate operational actions .-> APP
    ADM -. candidate governance actions .-> APP
    OWNER -. stage, slice and release approval<br/>outside product UI .-> APP
    APP -->|payment initiation and verification| GW
    GW -->|IPN / callback| APP
```

Solid arrows are owner-confirmed interactions at capability level. Dotted arrows are
candidate or governance interactions that are **not** approved (APR-005, Q-016, Q-021,
Q-029).

## 3. Actors and boundaries

| Actor | Proposed boundary | Confirmed? | Notes |
| ----- | ----------------- | ---------- | ----- |
| Passenger | Enters through the public web application; authenticated or guest | Yes, as first-release user | Guest and registered account models are in scope; fields and retrieval are open (Q-024, Q-030–Q-032). |
| Operator | Enters through an operator-scoped surface only if approved | Role only | No duty is confirmed (A-028). Any operational scope is structural, not granted (Q-036). |
| Admin | Enters through an admin-scoped governance surface only if approved | Role only | No duty is confirmed. No in-product approval authority over stages, slices or releases (AC-004, Q-001). |
| Project owner | Approves stages, ADRs, slices and releases outside the product | Yes | Not an in-product role and not an additional primary role (SC-004). |
| SSLCommerz | External payment gateway reached only by the backend | Yes | Gateway confirmed; methods and internal behaviour are open (Q-017, Q-034). |

## 4. External systems explicitly not assumed

| System | Status | Consequence |
| ------ | ------ | ----------- |
| Official reservation or seat-inventory system | Not confirmed (Q-014, A-019) | No availability claim sourced from it. |
| Notification provider (email, SMS, push) | Not confirmed (Q-018, EI-003) | No delivery integration in the context. |
| Analytics or KPI data source | Not confirmed (Q-020, EI-004) | KPI definitions exist without a data source. |
| Deployment platform / CDN / WAF provider | Not confirmed (Q-037) | Architecture stays deployment-agnostic. |
| Identity provider other than Better Auth | Not confirmed | Better Auth is the owner-supplied stack component; external IdP is not assumed. |

## 5. Information flows

| Flow | From → to | Data category | Protection |
| ---- | --------- | ------------- | ---------- |
| Journey search | Passenger → app | Search criteria | Validation; no unconfirmed route claim |
| Availability read | App → Passenger | Seat availability state | Candidate source and state vocabulary; no official claim |
| Booking submission | Passenger → app | Passenger and seat details | TLS, validation, server-side ownership rules |
| Payment redirect | App → SSLCommerz | Transaction reference and configured amount | Server-side initiation; no secret in browser |
| Payment callback | SSLCommerz → app | Gateway outcome and signature/payload | Authenticity verification, idempotency, redacted audit log |
| Operator action | Operator → app | Scoped operational command | Deny-by-default RBAC and scope predicate |
| Admin action | Admin → app | Governance command | Deny-by-default RBAC, audit, no stage approval |

Amount, currency, transaction reference format and callback field names are not
asserted; they are Stage 3 contract work blocked by Q-017/Q-034.

## 6. Trust boundaries

```mermaid
flowchart LR
    subgraph Public[Public / untrusted]
        B[Browser]
    end
    subgraph Semi[Semi-trusted callback surface]
        IPN[SSLCommerz IPN endpoint]
    end
    subgraph Trusted[Trusted backend]
        API[REST API modules]
        DB[(MongoDB)]
    end
    GW[SSLCommerz]

    B -->|HTTPS + session cookie| API
    GW -->|signed callback| IPN
    IPN -->|verified payload only| API
    API -->|local driver| DB
```

- The browser is untrusted: role, ownership, amount and payment outcome are never
  accepted from it as authoritative.
- The IPN endpoint is public but untrusted until the payload is verified.
- MongoDB is reachable only from the trusted backend.
- Gateway credentials exist only in the backend environment.

## 7. Alternatives and trade-offs

| Option | Advantages | Disadvantages | Position |
| ------ | ---------- | ------------- | -------- |
| Single RailwayGO system boundary | Simple ownership; one consistent authorization model | Less isolation between candidate Admin/Operator surfaces | Proposed |
| Separate Admin/Operator subsystems | Stronger isolation | Creates boundaries before duties are confirmed | Rejected for now |
| Direct passenger-to-gateway flow | Fewer backend calls | Cannot verify outcome or protect secrets | Rejected |
| Browser as source of payment result | Simple client logic | Unsafe; unverifiable | Rejected |

## 8. Approval request

Approve D-044 as context analysis only, or amend the actor boundary. No actor duty,
permission, external integration or data flow is approved until the Stage 1 baseline
and the relevant ADRs are approved. See
[SR-003](../stages/02-architecture/SR-003.md#9-approval-request).
