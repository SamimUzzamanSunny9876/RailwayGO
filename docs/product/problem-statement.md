# Problem Statement

Status: Draft (D-019, Stage 1 — Discovery & Requirements).
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Purpose

This document states the problem RailwayGo is being explored to address. It records
only owner-supplied inputs and answers given during problem discovery. It makes no
claim about railway policy, operational capability or technical implementation.

## Confirmed inputs

| Input | Value | Source |
| ----- | ----- | ------ |
| Product | Full-stack railway ticket booking application | Owner project specifications |
| Primary problem | Booking is inconvenient for passengers | Owner problem-discovery answer, 2026-11-29 |
| Confirmed pain point | Long queues / counter wait | Owner problem-discovery answer, 2026-11-29 |
| Business outcome | Improve passenger access and transparency | Owner answer to Q-009, 2026-11-29 |
| First-release passenger segment | Smartphone-confident urban passengers | Owner problem-discovery answer, 2026-11-29 |
| Primary roles | Admin, Operator, Passenger | Owner project specifications |
| Confirmed feature scope | Core booking lifecycle, payment and seat selection | Owner answer to Q-003 |

## Statement

> Smartphone-confident urban passengers experience inconvenience when booking railway
> tickets. The one pain point confirmed so far is long queues and counter wait time.
> RailwayGo is being explored as a railway ticket booking product that should improve
> passenger access and transparency, within a first-release scope covering the core
> booking lifecycle, payment and seat selection.

This statement is deliberately narrow. It does **not** assert that Bangladesh Railway
policies, routes, schedules, inventory or official systems support any particular
capability. It does **not** add pain points that were not confirmed.

## Why this matters (product rationale)

- The confirmed problem is a passenger-experience problem, not an operational claim.
- The confirmed outcome is access and transparency for passengers.
- The chosen first-release segment is specific; other passenger segments are not
  assumed to be served.
- Admin and Operator roles are confirmed, but their responsibilities are unresolved
  (Q-016), so they are not written into the problem narrative.

## Confirmed vs unverified

| Item | Status | Reference |
| ---- | ------ | --------- |
| Passenger booking inconvenience | Confirmed | Owner answer, 2026-11-29 |
| Long queues / counter wait | Confirmed pain point | A-016, Q-012 (evidence source still open) |
| Improve passenger access and transparency | Confirmed outcome | Q-009 answered |
| Smartphone-confident urban passengers | Confirmed segment | A-017 |
| Long-term value of the product | Not stated | Q-009 covers outcome only; no business case supplied |
| Exact booking steps causing inconvenience | Not stated | Q-012 |
| Definition of "transparency" | Not stated | Q-015 |
| Bangladesh Railway operational scope | Not confirmed | Q-013 |
| Official reservation/inventory integration | Not confirmed | Q-014 |
| Other passenger segments | Not in first-release scope | Q-003 partially answered |

## Explicit non-assumptions

The following are **not** claimed in this document:

- No railway policy, fare rule, refund rule or ticket validity rule.
- No route, zone, class, schedule or seat-availability source.
- No official partnership, API access or operational authority.
- No claim that named third-party booking providers are good, bad, available or used.
- No additional features beyond the confirmed scope.
- No technical design, framework decision or implementation approach.
- No KPI targets are defined here; KPI definitions live in
  [product-goals.md](product-goals.md) under APR-003 / ADR-0003, which superseded the
  earlier APR-001 omission.

## Traceability

- Full analysis: [discovery.md](discovery.md)
- Assumptions: [assumptions register](../foundation/assumptions.md) (A-015–A-040)
- Open questions: [open questions](../foundation/open-questions.md) (Q-009, Q-012–Q-029)
- Stage 1 review: [SR-002](../stages/01-requirements/SR-002.md)

## Next step

Stage 1 requirements work may proceed only after the previous-deliverable review in
SR-002 is accepted and the blocking questions above are resolved or explicitly
deferred by the project owner. No requirements baseline is approved by this document.
