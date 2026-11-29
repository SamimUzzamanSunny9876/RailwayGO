# Container Diagram

Status: **Draft** (D-045, Stage 2 preparatory analysis). Proposed runtime containers
only; not deployment authorization.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose

This document proposes the deployable/runtime containers implied by the
[software architecture](software-architecture.md). A "container" here means a runtime
or deployment unit, not a Docker container specifically; no deployment platform is
approved (Q-037).

## 2. Container diagram

```mermaid
flowchart TB
    B[Passenger browser]

    subgraph WebContainer[Web container: apps/web]
        NEXTSRV[Next.js server<br/>server components + route handlers]
        UI[Client bundle<br/>shadcn/ui + Tailwind CSS]
    end

    subgraph ApiContainer[API container: apps/api]
        HTTP[REST HTTP adapter]
        MODS[Application modules]
        AUTH[Auth / RBAC middleware]
        OBS[Observability hooks]
    end

    DB[(MongoDB database)]
    GW[SSLCommerz]

    B -->|HTTPS| NEXTSRV
    NEXTSRV -->|client assets| UI
    NEXTSRV -->|server-side REST JSON| HTTP
    HTTP --> AUTH
    AUTH --> MODS
    MODS --> OBS
    MODS -->|driver| DB
    MODS -->|server-side HTTPS| GW
    GW -->|IPN callback| HTTP
```

## 3. Container responsibilities

| Container | Runtime responsibility | Does not own |
| --------- | ---------------------- | ------------ |
| `apps/web` | Render UI, hold Better Auth session surface, expose thin route handlers, call the API server-side | Business state, MongoDB connection, gateway credentials |
| `apps/api` | Expose REST API, host modules, validate requests, enforce RBAC, manage MongoDB sessions, call SSLCommerz | UI rendering, browser session storage |
| MongoDB | Primary persistent store for approved aggregates and records | Business decisions or gateway calls |
| SSLCommerz | External payment session and outcome notification | Booking state authority |

Shared packages are build-time libraries, not runtime containers. They are imported by
one or more containers but do not execute independently.

## 4. Communication contracts

| Link | Protocol | Proposed contract owner | Status |
| ---- | -------- | ----------------------- | ------ |
| Browser → web | HTTPS | Next.js App Router | Fixed stack; details Stage 4 |
| Web → API | REST JSON over HTTPS | `packages/contracts` in Stage 3 | Not approved; framework open (Q-011) |
| API → MongoDB | MongoDB driver over internal network | API repository layer | Collections and indexes Stage 3 |
| API → SSLCommerz | HTTPS adapter | Payments module | Contract fields pending Q-034 |
| SSLCommerz → API | Public HTTPS callback | Payments module | Retry semantics pending Q-034 |

## 5. Trust and failure boundaries

- The web and API containers may scale independently; neither stores authoritative
  state in process memory.
- The API is the only container that may reach MongoDB or SSLCommerz.
- A web container failure must not corrupt booking or payment state because it holds no
  write authority.
- A gateway callback is accepted only through the API and only after verification.
- Database unavailability fails closed for writes; read degradation is reported via the
  proposed error model rather than silently returning stale data as approved state.

## 6. Alternatives and trade-offs

| Option | Advantages | Disadvantages | Position |
| ------ | ---------- | ------------- | -------- |
| Two runtime containers (web + API) | Clear separation, one backend authority | More deployment configuration than a single app | Proposed |
| Next.js-only full-stack app | Fewer moving parts | Mixes UI and privileged integrations; weakens payment/DB isolation | Rejected for proposed MVP |
| Browser directly calls API | Simple deployment | CORS, token exposure and duplicated client logic | Not proposed |
| Separate service per module | Independent scaling | Premature with unconfirmed duties and rules | Deferred |

## 7. Deployment constraints

No cloud provider, container orchestrator, region, domain, TLS certificate manager or
secret manager is approved. ADR-0007 and ADR-0011 require secrets and logs to be
externalized, but the concrete provider remains Q-037/Q-038.

## 8. Approval request

Approve D-045 as a container analysis only. It does not authorize creation of
`apps/web`, `apps/api`, manifests, infrastructure definitions or environment-specific
configuration. See [SR-003](../stages/02-architecture/SR-003.md#9-approval-request).
