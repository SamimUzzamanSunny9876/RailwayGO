# Product Vision

Status: **Approved** (D-023, Stage 1, APR-004) — product-direction baseline.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Evidence scope

This document is the approved Stage 1 product-direction baseline, not an approved
requirements baseline or implementation authorization. It uses the Draft discovery
inputs [problem-statement.md](problem-statement.md) and [discovery.md](discovery.md)
(owner confirmed these may be used as labelled drafts), the owner answer to Q-009,
the Q-015 answer, and the approved rules in [`AGENTS.md`](../../AGENTS.md).

It claims no railway policy, route, schedule, inventory source, official integration
or operational capability. It makes no technical implementation decision. KPI
definitions are in [product-goals.md](product-goals.md), included under
[APR-003 / ADR-0003](../decisions/ADR-0003-success-metrics-included.md), which
superseded APR-001.

## 1. Product vision

> For smartphone-confident urban passengers, RailwayGO is the railway ticket booking
> product that makes the core booking lifecycle accessible and makes seat availability
> and selection status clear, so booking is less inconvenient than waiting at a counter.

This vision is bounded by what the owner confirmed:

| Vision element | Confirmed source |
| -------------- | ---------------- |
| Passenger focus; first-release segment: smartphone-confident urban passengers | A-017, Q-003 |
| Desired outcome: improved access and transparency | Q-009 |
| Concrete meaning of transparency: seat availability and selection status | Q-015 answer |
| Scope: core booking lifecycle, payment and seat selection | Q-003 |
| Problem anchor: booking inconvenience; confirmed pain point: counter queues | A-015, A-016 |

The phrase "less inconvenient than waiting at a counter" expresses the confirmed
problem direction; it is **not** a measured or promised reduction in queue time.

## 2. Product mission

RailwayGO exists to let the confirmed first-release segment complete the core booking
lifecycle — search, book, view and cancel — with payment through SSLCommerz and with
seat availability and selection status visible to the passenger, in pursuit of the
confirmed outcome of better passenger access and transparency.

The mission deliberately excludes unconfirmed capabilities: no official reservation
integration (Q-014), no digital ticket or notification feature (Q-018), no undefined
Admin/Operator workflow (Q-016), and no railway operational authority (A-018, A-019).

## 3. User value proposition

| Element | Content | Evidence |
| ------- | ------- | -------- |
| Who | Smartphone-confident urban passengers | A-017 |
| Problem | Booking inconvenience; long queues / counter wait confirmed | A-015, A-016 |
| What RailwayGo offers | A booking experience covering search, book, view and cancel; seat selection; payment via SSLCommerz | Q-003; owner specification |
| Transparency offered | Seat availability and selection status are made clear to the passenger | Q-015 answer |
| Value | More accessible booking and clearer seat-state information within the confirmed scope | Q-009; proposed, not yet validated |
| Not claimed | Fare clarity, booking-status visibility, schedule clarity, named-provider comparison | Not selected under Q-015; Q-018 open |

## 4. Product principles

These were derived from confirmed discovery inputs and approved engineering rules, and
were approved as product direction under APR-004. They are not owner-supplied
requirements and do not authorize implementation.

| ID | Proposed principle | Derived from |
| -- | ------------------ | ------------ |
| P-01 | Only owner-sourced business requirements enter product documents. | Rule 5; A-015–A-020 |
| P-02 | The confirmed first-release segment is served before any other audience. | A-017; Q-003 |
| P-03 | Transparency means clear seat availability and selection status, nothing broader by default. | Q-015 answer |
| P-04 | No railway policy, route, inventory or official-integration capability is asserted without confirmation. | A-018, A-019; Q-013, Q-014 |
| P-05 | Every product change remains documentation-first; no code without scoped approval. | Rules 1 and 9; APR-002 |
| P-06 | Approved decisions change only by explicit supersession. | Rule 8; ADR-0002, ADR-0003 |

## 5. Alignment with identified booking problems

| Identified item | Status | Vision alignment |
| --------------- | ------ | ---------------- |
| Passenger booking inconvenience | Confirmed (A-015) | Accessible core booking lifecycle is the central vision element. |
| Long queues / counter wait | Confirmed pain point (A-016) | Vision motivates counter-independent access; reduction is not promised until KPI-05 has a baseline. |
| Seat information uncertainty | Hypothesis only | Not adopted as a requirement; only seat availability/selection visibility is included. |
| Payment friction | Hypothesis only | SSLCommerz is confirmed as gateway; passenger payment pain is not assumed. |
| Missing digital ticket / status | Hypothesis; Q-018 open | Excluded from vision and mission. |

## 6. Long-term product direction

The owner chose a **first-release focus** and left long-term direction unresolved. No
roadmap, future passenger segment, feature expansion or multi-year ambition is asserted
here. The absence of a long-term direction is recorded as [Q-019](../foundation/open-questions.md)
and as assumption A-024.

## 7. Assumptions and unresolved questions

| Item | Status | Link |
| ---- | ------ | ---- |
| Vision/mission text approved as product direction | Verified | APR-004 |
| Principles P-01–P-06 approved as derived direction | Verified | A-023; APR-004 |
| Metrics have definitions only; targets TBD | Verified decision | A-021, A-022; APR-003 |
| Transparency = seat availability and selection status | Verified owner answer | A-025; Q-015 |
| Long-term direction not confirmed | Verified owner answer | A-024; Q-019 |
| Queue-pain evidence and baselines missing | Open | Q-012, Q-020 |

Full registers: [assumptions](../foundation/assumptions.md),
[open questions](../foundation/open-questions.md).

## 8. Approval record

Approved: the product vision, mission, value proposition and principles (P-01–P-06) as
the Stage 1 product-direction baseline. Approved by: Project owner. Record:
[APR-004](../process/approval-protocol.md#approval-log).

This approval does not authorize implementation, feature commitment or an approved
requirements baseline. Discovery drafts D-019–D-021 and Stage 1 exit remain pending.
