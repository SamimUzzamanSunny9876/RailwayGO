# Sprint Plan

Status: **Draft** (D-071, Stage 5 — Delivery Planning). Proposed sprint framework
only. No sprint is dated, sized by capacity or approved.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This document defines **how** work will be planned and tracked once a Stage 5 plan is
approved. It contains no calendar dates, sprint durations, velocity, headcount or
commitment, in accordance with the owner's instruction and the
[roadmap inputs](roadmap.md#1-purpose-and-status).

Stage 5 entry is on **Hold**: Stages 1–4 are unapproved and Q-008 is open
([SR-005](../stages/05-delivery-plan/SR-005.md#1-previous-deliverable-review-mandatory--rule-10)).
Sprint slots below are ordinal labels for dependency order; the number of real sprints
per milestone is unknown until capacity and dates are supplied.

## 2. Sprint framework

| ID | Rule |
| -- | ---- |
| SP-R-01 | A sprint contains only tasks that satisfy the [DoR](definition-of-ready.md) and belong to one approved slice. |
| SP-R-02 | Sprint goals describe an outcome, not a date or a percentage complete. |
| SP-R-03 | No task enters a sprint while its blocking question (Q-xxx) is open. |
| SP-R-04 | A `Candidate`, `Deferred` or `Hypothesis` source cannot be pulled into a sprint. |
| SP-R-05 | Each sprint ends with a review of evidence against the planned acceptance criteria and the [DoD](definition-of-done.md). |
| SP-R-06 | Sprint length, start, end and team capacity are owner-supplied inputs; none is assumed here. |
| SP-R-07 | Slice approval under Stage 6 is recorded separately from sprint planning (Q-008). |

## 3. Sprint slots and goals

| Slot | Linked milestone | Proposed sprint goal | Candidate task range | Exit evidence | Status |
| ---- | ---------------- | -------------------- | -------------------- | ------------- | ------ |
| S-01 | M-00 | Baselines, Q-008 and Stage 3 contracts are available; no code written | TSK-042–TSK-044 (planning only) | Approval records; Rule 10 reviews | `Blocked` |
| S-02 | M-01 | Approved workspace and transport foundations exist | TSK-001–TSK-006 | Typecheck and review evidence | `Blocked` |
| S-03 | M-01/M-02 | Identity boundary and guest entry are in place | TSK-007–TSK-012, TSK-013 | Auth and deny-by-default evidence | `Blocked` |
| S-04 | M-02 | Search, results and seat availability are usable | TSK-014–TSK-018 | Executable criteria passed | `Blocked` |
| S-05 | M-02/M-03 | Seat selection and booking creation are usable | TSK-019–TSK-026 | Booking record and state evidence | `Blocked` |
| S-06 | M-04 | Payment initiation and verified outcome path are usable | TSK-027–TSK-034 | Verification and no-trust evidence | `Blocked` |
| S-07 | M-05 | Booking view, guest lookup and cancellation are usable | TSK-035–TSK-039 | Ownership and effect evidence | `Blocked` |
| S-08 | M-05 | Quality, accessibility and release readiness are assessed | TSK-040–TSK-044 | RC-01–RC-10 assessment | `Blocked` |
| S-09 | M-06 | Candidate Operator/Admin surfaces are reviewed — **not committed** | TSK-045–TSK-052 | Approval of duties and permissions first | `Candidate` |

S-01–S-09 are **slots**, not a forecast. The count will change when the owner supplies
capacity and cadence; no slot has a start or end date.

## 4. Sprint planning procedure

1. Confirm Stage 5 plan and the specific slice approval are in force (SC-001, Q-008).
2. Select only tasks whose source requirement is approved and whose blocking
   questions are answered.
3. Check all [DoR](definition-of-ready.md#2-dor-criteria) items and record any waiver
   in the approval log; silence is not a waiver.
4. Write one measurable sprint goal with evidence named in advance.
5. Record dependencies between tasks and any owner decision needed during the sprint.
6. Agree the sprint length using the owner-supplied cadence; do not infer one.
7. At sprint review, mark each task against the [DoD](definition-of-done.md#2-dod-criteria)
   and link evidence; do not count a blocked criterion as passed.

## 5. Dependency and blocked-work handling

- A blocked task stays in `Blocked` with the exact Q-ID and dependency recorded; it is
  not silently replaced by an assumption.
- If a dependency slips, the affected sprint goal is revised in the stage report, not
  rewritten in an approved document (Rule 8).
- `DEP-14` (architecture acceptance) blocks all implementation slots; `DEP-15`
  (requirements baseline) blocks every task.
- Off-critical-path candidate work (S-09) cannot be pulled forward to fill idle time.

## 6. Release criteria within sprints

Release readiness is assessed against [RC-01–RC-10](../product/mvp-scope.md#10-mvp-release-criteria)
at S-08. A sprint completing all its tasks does **not** satisfy a release criterion if
the underlying requirement or question remains open. No deployment occurs without the
Stage 7/8 approvals.

## 7. Progress tracking strategy

| Signal | How it is recorded | Constraint |
| ------ | ------------------ | ---------- |
| Task status | `Blocked`, `Ready`, `In progress`, `In review`, `Done`, `Deferred` in the [backlog](backlog.md#2-readiness-rule) | No percentage complete |
| Sprint goal status | `Not met`, `Partially met`, `Met` with linked evidence | No velocity |
| Dependency status | Q-ID / DEP-ID with owner answer or `Open` | No implied resolution date |
| Milestone status | `Blocked`, `Ready`, `In progress`, `In review`, `Done` in [milestones](milestones.md#6-progress-tracking) | No burn-down |
| Traceability health | Count of links resolving and count of `Blocked — Q-xxx` criteria | No pass without executable criteria |
| Risk and decision log | Open questions, assumptions and approval records | No owner decision attributed to an agent |

Progress is reported in the stage report for the active stage, not in application code
or generated source.

## 8. Inputs still required

| Input | Why needed | Owner answer |
| ----- | ---------- | ------------ |
| Target dates / release deadlines | Required before any dated schedule is produced | Not provided — relative only |
| Sprint length and cadence | Required to convert slots into real sprints | Not provided |
| Team roles, headcount, availability | Required for capacity, velocity and person-day estimates | Not provided — capacity-independent |
| Q-008 approval granularity | Stage 5 entry criterion; determines slice approval records | Open |
| Stages 1–4 approvals | Stage 5 entry criterion | Not provided |

## 9. Approval request

Approval of D-071 as analysis does not approve a sprint, slot, goal, length, capacity or
commitment. See [SR-005](../stages/05-delivery-plan/SR-005.md#9-approval-request).
