# Problem Discovery

Status: Draft (D-020, Stage 1 — Discovery & Requirements).
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Method and evidence standard

This analysis uses only two evidence sources:

1. Owner-supplied project specifications and engineering rules already recorded in
   [`AGENTS.md`](../../AGENTS.md) and the [project charter](../foundation/project-charter.md).
2. Owner answers to the problem-discovery questions asked on 2026-11-29.

No railway policy, operational capability, third-party service detail or market claim
was researched or inferred. Statements below are labelled **Confirmed**, **Hypothesis**
or **Unresolved**. Hypotheses are not requirements. Unresolved items are logged as
open questions and must not be treated as facts.

## 1. Problem statement

See [problem-statement.md](problem-statement.md) for the canonical statement.

Confirmed: passengers experience inconvenience when booking railway tickets; the
confirmed pain point is long queues / counter wait; the intended outcome is improved
passenger access and transparency.

Unresolved: the exact booking steps causing inconvenience (Q-012) and the concrete
meaning of "transparency" (Q-015).

## 2. Existing railway ticket booking challenges

| Challenge | Status | Evidence / limitation |
| --------- | ------ | --------------------- |
| Long queues / counter wait | Confirmed | Owner answer, 2026-11-29 (A-016). Evidence source still open as Q-012. |
| Unreliable seat availability information | Hypothesis | Not confirmed by owner. Do not treat as a product requirement. |
| Payment friction or limited payment options | Hypothesis | SSLCommerz is confirmed as the gateway, but passenger payment pain is not confirmed. |
| No digital ticket or status updates | Hypothesis | Not confirmed; possibly outside first-release scope (Q-018). |
| Accessibility or language barriers | Hypothesis | Not confirmed; first-release segment is smartphone-confident urban passengers (A-017). |

No claim is made about any railway operator's actual service quality or processes.

## 3. Target audience

| Audience | Status | Notes |
| -------- | ------ | ----- |
| Passenger | Confirmed primary role; first-release user | Segment: smartphone-confident urban passengers (owner answer, 2026-11-29). |
| Operator | Confirmed primary role | Responsibilities in booking flow unresolved (Q-016). |
| Admin | Confirmed primary role | Responsibilities unresolved (Q-016). |
| Rural / low-literacy passengers | Not in confirmed first-release scope | Do not design for or claim to serve this segment without owner confirmation. |
| Other audiences | Unresolved | Not supplied. |

The roles are owner-supplied labels only. No permissions, hierarchies or workflows
are assumed.

## 4. User pain points

| Pain point | Status | Consequence for discovery |
| ---------- | ------ | ------------------------- |
| Long queues / counter wait | Confirmed | The only pain point that may anchor initial requirements. |
| Seat information uncertainty | Hypothesis | Requires confirmation before it becomes a requirement. |
| Payment friction | Hypothesis | Requires confirmation; no payment-method assumption (Q-017). |
| Missing digital confirmation | Hypothesis | Requires confirmation; not in confirmed scope (Q-018). |
| Status visibility | Hypothesis | Linked to the undefined "transparency" outcome (Q-015). |

## 5. Existing solutions and their limitations

Owner direction: describe **channel categories only**; do not name or characterise
specific providers without verified input.

| Channel category | What can be said safely | Limitations that remain unverified |
| ---------------- | ----------------------- | ---------------------------------- |
| Counter-based booking | A counter channel exists as the context for the confirmed queue pain point. | Specific wait times, coverage, hours, fees and error rates are unknown. |
| Third-party digital channels | Such channels may exist as a category, but no claim is made about any named provider. | Availability, coverage, trust, fees, payment methods and limitations are unknown. |
| Official railway digital channels | No official channel capability is confirmed. | Existence, access terms and functionality are unresolved (Q-014). |

No comparative advantage or disadvantage is asserted beyond the confirmed queue pain
point.

## 6. Bangladesh railway context

| Topic | Status |
| ----- | ------ |
| Bangladesh as the operating context | Implied by owner-supplied payment gateway (SSLCommerz) and project name, but not formally confirmed as an exclusive geography. |
| Railway operator identity | Unresolved — Q-013. |
| Routes, zones, classes, schedules | Not confirmed — Q-013. |
| Fare, refund, cancellation or ticket-validity policy | Not supplied; must not be invented. |
| Seat inventory source | Not confirmed — Q-014. |
| Official reservation/inventory integration | Not confirmed — Q-014. |
| Operational authority to sell tickets | Not confirmed; no assumption is made. |
| Payment gateway | SSLCommerz confirmed by owner specification. |
| Payment methods supported | Unresolved — Q-017. |

The project may be Bangladesh-focused, but no railway policy or operational capability
is treated as verified. This section intentionally contains no itinerary, timetable or
pricing claims.

## 7. Proposed solution (product level only)

Confirmed product-level scope:

- A railway ticket booking product for passengers.
- Core booking lifecycle: search, book, view and cancel.
- Payment and seat selection.
- Payment gateway: SSLCommerz (owner specification).
- Primary roles: Admin, Operator, Passenger (responsibilities unresolved).
- Intended outcome: improved passenger access and transparency.

Explicitly not decided here:

- No technical implementation, framework, workspace, API design or database decision.
- No official-system integration assumption.
- No digital ticket, QR confirmation, notification or additional feature beyond the
  confirmed scope (Q-018).
- No definition of how seat availability is sourced or validated (Q-014).
- No role permissions or operator-assisted flow (Q-016).

The proposed solution is therefore a **product concept**, not an approved requirement
baseline and not an implementation plan.

## 8. Project assumptions

| ID | Assumption | Status | Source |
| -- | ---------- | ------ | ------ |
| A-015 | Primary problem is passenger booking inconvenience | Verified | Owner answer |
| A-016 | Long queues / counter wait is a confirmed pain point | Verified | Owner answer |
| A-017 | First-release segment is smartphone-confident urban passengers | Verified | Owner answer |
| A-018 | No Bangladesh Railway operational scope is confirmed | Verified | Owner answer |
| A-019 | No official integration is confirmed | Verified | Owner answer |
| A-020 | Existing-solutions analysis limited to channel categories | Verified | Owner answer |
| A-001 | Planned monorepo workspace layout | Unverified | Earlier guidance, Stage 2 decision |
| A-013 | Express as Node.js framework | Unverified | Legacy guidance; Q-011 |

Full register: [assumptions.md](../foundation/assumptions.md).

## 9. Unresolved questions

| ID | Question | Blocks |
| -- | -------- | ------ |
| Q-012 | What evidence supports the confirmed queue pain point? | Requirements evidence |
| Q-013 | Which operator, routes, zones, classes and schedules are in scope? | Stage 1 scope, Stage 2 |
| Q-014 | Is any official reservation/inventory source available, and on what terms? | Stage 1 scope, Stage 2, contracts |
| Q-015 | What does "transparency" mean concretely? | Requirements, UX |
| Q-016 | What are Admin and Operator responsibilities? | Requirements, UX |
| Q-017 | Which SSLCommerz payment methods are in scope? | Requirements, contracts |
| Q-018 | Are digital ticket confirmation and status notifications excluded? | Scope confirmation |
| Q-002 | Is the planned workspace layout authoritative? | Stage 2 |
| Q-005 | Authentication and deployment technologies? | Stage 2 |
| Q-008 | Implementation approval granularity? | Stage 5 |
| Q-011 | Node.js REST framework? | Stage 2 |

Q-009 (business outcome) is now **answered**: improve passenger access and
transparency. Full register: [open questions](../foundation/open-questions.md).

## Handoff

- [Stage 1 review record](../stages/01-requirements/SR-002.md)
- [Problem statement](problem-statement.md)
- No requirements baseline is approved by this document. Stage 1 exit approval is
  still required before Stage 2.
- KPI definitions are in [product-goals.md](product-goals.md), included under
  APR-003 / ADR-0003, which superseded the earlier APR-001 omission.
