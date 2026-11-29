# Workflow Diagrams

Status: **Approved** (D-030, Stage 1, APR-005) — candidate analysis only.
All flows remain **candidate**, not approved features or requirements.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Evidence scope

These diagrams visualise the candidate workflows documented in
[passenger workflows](passenger-workflows.md),
[operator workflows](operator-workflows.md) and
[admin workflows](admin-workflows.md). They use the owner-confirmed role names and the
previously confirmed passenger capability scope only. No account model, data source,
seat rule, refund rule, payment method, final permission or cross-role interaction is
assumed. See [Q-013, Q-014, Q-017, Q-018 and Q-024–Q-029](../foundation/open-questions.md).

Diagram labels use these prefixes:

- `Candidate:` — unapproved workflow step or state.
- `Hypothesis:` — unconfirmed alternative, including cross-role hand-offs.
- `Confirmed:` — owner-confirmed capability or external system only; not an approved
  feature.

---

## WF-D-01 — Passenger: candidate search-to-payment flow

Source: [PW-04–PW-10](passenger-workflows.md).

```mermaid
flowchart TD
    A([Candidate: Passenger starts]) --> B[Candidate: enter search criteria]
    B --> C{Candidate results found?}
    C -- No --> D[Candidate: empty state]
    C -- Yes --> E[Candidate: select journey]
    E --> F[Candidate: check seat availability]
    F --> G{Candidate seat available?}
    G -- No --> H[Candidate: unavailable state or alternative]
    G -- Yes --> I[Candidate: select seat]
    I --> J[Candidate: passenger information submission]
    J --> K[Candidate: create booking]
    K --> L[Confirmed gateway: SSLCommerz handoff]
    L --> M{Candidate payment outcome}
    M -- Success --> N[Candidate confirmation state]
    M -- Failed --> O[Candidate retry option]
    M -- Pending --> P[Candidate pending state]
    M -- Cancelled --> Q[Candidate cancelled state]
    D --> B
    H --> E
    O --> L
```

Notes: seat state meaning awaits Q-025; outcome handling awaits Q-027; payment methods
await Q-017; no inventory source is asserted (Q-014).

## WF-D-02 — Passenger: candidate cancellation and refund flow

Source: [PW-12–PW-15](passenger-workflows.md).

```mermaid
flowchart TD
    A([Candidate: Passenger opens booking]) --> B[Candidate: view booking detail]
    B --> C{Candidate: request cancellation?}
    C -- No --> D[Candidate: remain in view state]
    C -- Yes --> E[Candidate: review consequences TBD]
    E --> F{Candidate: confirm cancellation?}
    F -- No --> D
    F -- Yes --> G[Candidate: record cancellation state]
    G --> H{Refund support confirmed?}
    H -- No --> I[Candidate: no refund view]
    H -- Unconfirmed --> J[Candidate: refund tracking unavailable]
    H -- Yes hypothesis --> K[Candidate: view refund state]
    J --> L[Open question Q-026]
    K --> M[Candidate: refund history if available]
```

Notes: cancellation is confirmed scope from Q-003, but its effects are unresolved under
Q-026. No fee, window, amount or settlement rule is shown.

## WF-D-03 — Operator: candidate operational booking management

Source: [OW-02 and OW-10](operator-workflows.md).

```mermaid
flowchart TD
    A([Candidate: Operator sign-in]) --> B[Candidate: dashboard]
    B --> C[Candidate: find operational booking]
    C --> D{Booking found?}
    D -- No --> E[Candidate: empty state]
    D -- Yes --> F[Candidate: view booking detail]
    F --> G{Candidate action needed?}
    G -- No --> H[Candidate: view only]
    G -- Yes --> I[Candidate: review, amend or cancel]
    I --> J[Candidate: record action result]
    E --> C
    J --> K([Candidate: end state])
    H --> K
```

Notes: no Operator duty or final permission is confirmed. Hypothesis hand-offs to
Passenger or Admin are excluded from this diagram and recorded in WF-D-07.

## WF-D-04 — Operator: candidate operational data management

Source: [OW-03–OW-09](operator-workflows.md).

```mermaid
flowchart TD
    A([Candidate: Operator opens data management]) --> B{Select candidate domain}
    B --> C[Train]
    B --> D[Station]
    B --> E[Route]
    B --> F[Schedule]
    B --> G[Coach]
    B --> H[Seat]
    B --> I[Fare]
    C --> J[Candidate: view or edit record]
    D --> J
    E --> J
    F --> J
    G --> J
    H --> J
    I --> J
    J --> K{Candidate validation passed?}
    K -- No --> L[Candidate: validation feedback]
    K -- Yes --> M[Candidate: record change]
    L --> J
```

Notes: no train operator, station, route, schedule, coach, seat or fare authority is
confirmed (Q-013, Q-014). Fare clarity was not selected under Q-015.

## WF-D-05 — Admin: candidate governance flow

Source: [AW-02–AW-07](admin-workflows.md).

```mermaid
flowchart TD
    A([Candidate: Admin sign-in]) --> B[Candidate: dashboard]
    B --> C{Select candidate governance domain}
    C --> D[Passenger accounts]
    C --> E[Operator accounts]
    C --> F[Accounts]
    C --> G[Roles and permissions]
    C --> H[Platform configuration]
    D --> I[Candidate: view account]
    E --> I
    F --> I
    G --> J[Candidate: view role assignment]
    H --> K[Candidate: view setting]
    I --> L{Candidate action approved by future rule?}
    J --> L
    K --> L
    L -- Not confirmed --> M[Candidate: no final permission granted]
    L -- Yes hypothesis --> N[Candidate: record change]
```

Notes: the in-product Admin role is not the project owner and has no stage, slice or
release approval authority under Q-001. No final permission model exists (Q-021, Q-029).

## WF-D-06 — Admin: candidate oversight and reporting flow

Source: [AW-08–AW-10](admin-workflows.md).

```mermaid
flowchart TD
    A([Candidate: Admin opens oversight]) --> B{Select candidate view}
    B --> C[Operational oversight]
    B --> D[Payment and booking monitoring]
    B --> E[Reporting and analytics]
    C --> F[Candidate: operational status]
    D --> G[Candidate: payment and booking state]
    E --> H[Candidate: KPI definition]
    F --> I{Candidate exception?}
    G --> I
    I -- No --> J[Candidate: view only]
    I -- Yes --> K[Candidate: record oversight result]
    H --> L{Data source and baseline available?}
    L -- No --> M[Candidate: unavailable state]
    L -- Yes hypothesis --> N[Candidate: view report]
```

Notes: KPI definitions exist but targets and data sources do not (Q-020). No settlement,
refund or operational authority is assumed.

## WF-D-07 — Cross-role hand-offs (hypotheses only)

Source: cross-role sections in all three workflow documents. Not confirmed under
Q-022 and Q-028.

```mermaid
flowchart LR
    P([Passenger]) -. Hypothesis: assisted booking .-> O([Operator])
    O -. Hypothesis: escalation .-> A([Admin])
    A -. Hypothesis: configuration or oversight .-> O
    A -. Hypothesis: intervention in passenger case .-> P
    O -. Hypothesis: operational data used in passenger views .-> P
```

Notes: every dotted edge is an unconfirmed hand-off. No workflow, queue, approval chain,
delegation or substitution is approved.

## Diagram status and use

| ID | Diagram | Status |
| -- | ------- | ------ |
| WF-D-01 | Passenger search-to-payment | Draft — candidate |
| WF-D-02 | Passenger cancellation and refund | Draft — candidate |
| WF-D-03 | Operator booking management | Draft — candidate |
| WF-D-04 | Operator operational data management | Draft — candidate |
| WF-D-05 | Admin governance | Draft — candidate |
| WF-D-06 | Admin oversight and reporting | Draft — candidate |
| WF-D-07 | Cross-role hand-offs | Draft — hypothesis only |

## Approval record

Approved: these diagrams as Stage 1 candidate analysis only. They do not approve any
feature, workflow, permission or implementation step. Approval record:
[APR-005](../process/approval-protocol.md#approval-log).

See the [role-permission matrix](role-permission-matrix.md).
