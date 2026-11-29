# Product Goals

Status: **Approved** (D-024, Stage 1, APR-004) — product goals baseline.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Evidence scope

This document turns the confirmed discovery inputs into approved objectives and
success metrics. It uses the Draft inputs [problem-statement.md](problem-statement.md)
and [discovery.md](discovery.md), the Q-009 and Q-015 owner answers, and the vision in
[product-vision.md](product-vision.md). It claims no railway policy, operational
capability or technical design.

The Success metrics section is included under
[APR-003 / ADR-0003](../decisions/ADR-0003-success-metrics-included.md), which
**superseded** APR-001 ("omit the entire KPI section"). Per the owner's choice, metrics
are definitions only: no numeric baselines or targets are invented (Q-012, Q-020).

## 1. Product objectives

| ID | Objective | Confirmed source | Linked metrics |
| -- | --------- | ---------------- | -------------- |
| O-01 | Enable smartphone-confident urban passengers to complete the core booking lifecycle (search, book, view, cancel) through RailwayGo. | A-017; Q-003; Q-009 (access) | KPI-01, KPI-05 |
| O-02 | Make seat availability and the passenger's selected-seat state clear during booking. | Q-015 answer; Q-003 (seat selection); Q-009 (transparency) | KPI-02, KPI-03, KPI-04 |
| O-03 | Complete payment within the booking lifecycle through the confirmed gateway, SSLCommerz. | Owner specification; Q-003 | KPI-01 |
| O-04 | Avoid asserting unconfirmed railway capabilities in passenger-facing commitments. | A-018, A-019; Q-013, Q-014 | Not a quantitative metric; verified by documentation review |

Objectives are approved product goals under APR-004, not an approved requirements
baseline or implementation authorization.

## 2. Business goals

The owner confirmed **only** access and transparency. No counter-workload, digital
sales, staff-visibility or revenue goal is claimed.

| ID | Business goal | Confirmed source | Relationship to objective |
| -- | ------------- | ---------------- | ------------------------- |
| BG-01 | Improve passenger access to railway ticket booking for the confirmed first-release segment. | Q-009; A-015; A-017 | Supported by O-01, O-03 |
| BG-02 | Improve passenger transparency, concretely around seat availability and selection status. | Q-009; Q-015 answer | Supported by O-02 |

## 3. Success metrics (KPIs)

Definitions only. Each metric has a formula and evidence requirement, but baseline and
target are `TBD` until data sources are confirmed (Q-020) and the queue-pain evidence
is supplied (Q-012). No measurement tooling is approved.

| ID | Metric | Formula | Linked goal/objective | Baseline | Target | Data-source status |
| -- | ------ | ------- | --------------------- | -------- | ------ | ------------------ |
| KPI-01 | Digital booking completion rate | completed bookings ÷ booking sessions started, for the confirmed segment | BG-01; O-01, O-03 | TBD | TBD | Unconfirmed — Q-020 |
| KPI-02 | Seat-selection visibility rate | sessions showing seat availability and selected-seat state before confirmation ÷ sessions with a seat selection | BG-02; O-02 | TBD | TBD | Unconfirmed — Q-020 |
| KPI-03 | Seat-state consistency rate | completed bookings where selected-seat state at selection equals state at confirmation ÷ completed bookings with a seat selection | BG-02; O-02 | TBD | TBD | Blocked by Q-014 (no inventory source confirmed) |
| KPI-04 | Passenger clarity score | mean passenger rating for understanding seat availability and selection status (scale TBD) | BG-02; O-02 | TBD | TBD | Blocked by Q-020 (no survey source confirmed) |
| KPI-05 | Counter-independent booking rate | completed bookings without counter assistance ÷ completed bookings, for the confirmed segment | BG-01; O-01 | TBD | TBD | Blocked by Q-012 and Q-020 |

### Interpretation rules

- The KPI definitions are approved under APR-004, but baselines and numeric targets
  remain `TBD` and are **not** approved targets or commitments.
- A metric that depends on an unresolved question (Q-012, Q-014, Q-020) is **not
  measurable yet**; it is recorded so the dependency is visible.
- KPI-05 relates to the confirmed counter-queue pain point but does not claim that
  queues will be reduced.
- Metrics do not include fare clarity, booking status visibility or schedule clarity:
  those were not selected under Q-015.

## 4. Relationship to the vision

This document operationalizes the vision in [product-vision.md](product-vision.md):
BG-01/BG-02 express the confirmed outcome, O-01–O-03 express the confirmed scope, and
KPI-01–KPI-05 provide measurable definitions for that outcome and scope. Long-term
direction remains unresolved (Q-019).

## 5. Assumptions and unresolved questions

| Item | Status | Link |
| ---- | ------ | ---- |
| KPI definitions proposed; no numeric targets by owner decision | Verified | A-021; APR-003 |
| No confirmed baseline or data source exists | Verified | A-022; Q-012, Q-020 |
| Objectives/goals approved as product direction | Verified | APR-004 |
| Transparency = seat availability and selection status | Verified owner answer | A-025; Q-015 |
| Business goals limited to access + transparency | Verified owner answer | Q-009 |

Full registers: [assumptions](../foundation/assumptions.md),
[open questions](../foundation/open-questions.md).

## 6. Approval record

Approved: product objectives (O-01–O-04), business goals (BG-01–BG-02) and KPI
definitions (KPI-01–KPI-05), with baselines and numeric targets explicitly left `TBD`.
Approved by: Project owner. Record:
[APR-004](../process/approval-protocol.md#approval-log).

This approval does not authorize implementation, a feature commitment or an approved
requirements baseline. Discovery drafts D-019–D-021 and Stage 1 exit remain pending.
