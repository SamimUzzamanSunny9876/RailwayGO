# Definition of Ready (DoR)

Status: **Draft** (D-072, Stage 5 — Delivery Planning). Proposed quality gate only;
not approved and not an authorization to start work.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

The Definition of Ready is the entry checklist for a task or slice entering
implementation. It prevents Draft, candidate or blocked material from being treated as
approved work. It applies to every [backlog](backlog.md) task and to each Stage 6 slice
under Q-008.

No task currently satisfies DoR: Stages 1–4 are unapproved, Q-008 is open, and most
acceptance criteria are `Blocked — Q-xxx` in
[D-040](../requirements/acceptance-criteria.md).

## 2. DoR criteria

| ID | Criterion | Evidence required | Current state |
| -- | --------- | ----------------- | ------------- |
| DoR-01 | Source requirement is in an approved baseline | Approval record naming the requirement/ADR IDs | Not met |
| DoR-02 | Source status is not `Candidate`, `Deferred` or `Hypothesis` | Status in [SRS](../requirements/srs.md) / [feature register](../product/feature-prioritization.md) | Not met for many rows |
| DoR-03 | All blocking `Q-xxx` for the task are answered | Link to the owner answer in [open questions](../foundation/open-questions.md) | Not met for most tasks |
| DoR-04 | Architecture decisions affecting the task are accepted ADRs | Accepted ADR ID; not merely Proposed ADR-0004–ADR-0011 | Not met |
| DoR-05 | Relevant Stage 3 contract and data shape exist and are approved | Contract/data document ID | Not met — Stage 3 not started |
| DoR-06 | Design screen and states exist for frontend work | [SCR-ID and state catalogue](../design/wireframe-requirements.md#7-state-catalogue) | Draft only |
| DoR-07 | Acceptance criteria are executable and not `Blocked — Q-xxx` | [AC-ID](../requirements/acceptance-criteria.md) with no unresolved block | Not met for most criteria |
| DoR-08 | Dependencies on other tasks/slices are complete or explicitly satisfied | [Backlog](backlog.md#5-ordering-and-critical-path) dependency IDs | Not met |
| DoR-09 | Unique ID, title, description, priority, effort and category are recorded | Row in [epics](epics.md), [user stories](user-stories.md) or [backlog](backlog.md) | Met for planning rows |
| DoR-10 | Effort is estimated in the agreed relative unit | T-shirt size; no hours assumed | Met |
| DoR-11 | Stage 5 plan and the specific slice approval are in force | APR record naming the slice and files/workspaces (Q-008) | Not met |
| DoR-12 | No DoR waiver is being relied on without a recorded owner decision | [Approval protocol](../process/approval-protocol.md#what-counts-as-approval) | Not met |

A task is `Ready` only when every applicable criterion is met. `N/A` must be justified
in the task row; it cannot be used to skip DoR-01, DoR-03, DoR-07 or DoR-11.

## 3. Task readiness checklist template

```text
Task ID:            Parent story / epic:
Source requirement: Approval record ID:
Source status:      Confirmed / Candidate / Deferred / Hypothesis
Blocking questions: Q-xxx -> answered? link:
Accepted ADRs:      ADR-xxxx -> accepted? link:
Contract / data:    Stage 3 ID:
Design and states:  SCR-xxx / ST-xx:
Acceptance criteria: AC-xxx -> executable? blockers:
Dependencies:       TSK-xxx / milestone -> complete?
Effort:             XS / S / M / L / XL
Category:           SHARED / BACKEND / FRONTEND / INTEGRATION / QA / DOC / GATE
Slice approval:     APR-xxx naming this slice:
Decision:           Ready / Not ready (reason):
```

## 4. Common not-ready reasons

| Reason | Example | Required action |
| ------ | ------- | --------------- |
| Requirement unapproved | FS-007 seat availability is Draft | Obtain Stage 1 baseline approval |
| Question open | Q-025 seat hold rule | Owner answer and supersession if needed |
| ADR proposed only | ADR-0007 Better Auth integration | Accept or reject the ADR |
| No contract | Search criteria DTO absent | Complete Stage 3 |
| Blocked criterion | `AC-P-06-01` blocked by Q-025 | Answer question; update criterion |
| Candidate staff work | US-029 Operator sign-in | Approve duties and permissions (Q-016/Q-021/Q-029) |
| No slice approval | Any implementation task | Record a Stage 6 APR (Q-008) |

## 5. Relationship to other gates

- DoR feeds the [sprint plan](sprint-plan.md#4-sprint-planning-procedure); a task that
  fails DoR cannot be placed in a sprint slot.
- DoD is defined separately in [definition-of-done.md](definition-of-done.md).
- Release criteria remain owned by [D-041](../product/mvp-scope.md#10-mvp-release-criteria).

## 6. Approval request

Approval of D-072 as analysis does not approve a readiness waiver or implementation.
See [SR-005](../stages/05-delivery-plan/SR-005.md#9-approval-request).
