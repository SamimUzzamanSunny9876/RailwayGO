# Product Roadmap

Status: **Draft** (D-066, Stage 5 — Delivery Planning). Proposed planning analysis
only. No roadmap item, feature, permission, milestone date or implementation is approved.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This roadmap converts the available product direction, workflow analysis, Draft
requirements and proposed MVP scope into a **relative**, capacity-independent delivery
sequence. It is planning analysis under Rule 9 documentation permission, not an
approved delivery plan and not implementation authorization.

There is **no approved requirements baseline**. The
[SRS](../requirements/srs.md) (D-032), [use cases](../use-cases/README.md) (D-034–D-038)
and [acceptance criteria](../requirements/acceptance-criteria.md) (D-040) are Draft;
APR-004 approved [product direction](../product/product-vision.md) only, and APR-005
approved the [workflows](../workflows/) as **candidate analysis only**. The
[MVP scope](../product/mvp-scope.md) (D-041) and
[feature register](../product/feature-prioritization.md) (D-042) are proposals under
Q-035. Stage 5 entry requires Stages 1–4 approved and Q-008 answered
([workflow](../process/development-workflow.md#stage-5--delivery-planning-implementation-authorization-gate));
neither condition is met. See [SR-005](../stages/05-delivery-plan/SR-005.md#1-previous-deliverable-review-mandatory--rule-10).

Owner planning inputs recorded 2026-11-29:

| Input | Owner answer | Consequence |
| ----- | ------------ | ----------- |
| Dates and sprint cadence | **No dates — relative only** | Milestones and sprints are ordinal labels; no calendar date or duration appears. |
| Team capacity | **None — capacity-independent** | No headcount, availability, velocity or person-day figure appears. |
| Effort unit | **T-shirt sizes** | XS/S/M/L/XL relative sizing only; no hours implied. |
| Planning basis | Draft/Hold analysis | No unapproved requirement, workflow or feature is stated as approved. |

## 2. Roadmap principles

| ID | Principle |
| -- | --------- |
| RM-P-01 | Plan only from documented sources; never infer a railway, fare, schedule, inventory, refund or permission rule (Rule 5). |
| RM-P-02 | Preserve source status: `Confirmed capability`, `Candidate`, `Deferred` and `Hypothesis` are not promoted by planning. |
| RM-P-03 | Sequence by dependency, not by assumed calendar or team size. |
| RM-P-04 | Keep vertical slices small and independently reviewable; each needs its own Stage 6 approval. |
| RM-P-05 | Treat all three roles, but do not invent Admin or Operator duties (A-028, Q-016). |
| RM-P-06 | Payment correctness precedes passenger-facing trust claims; browser outcomes are never authoritative (ADR-0009). |
| RM-P-07 | No code, schema, route, contract or configuration change is authorized by this roadmap. |

## 3. Roadmap themes

Themes group proposed work by outcome. They are not epics (see
[epics](epics.md)) and not commitments.

| ID | Theme | Proposed outcome | Features | Milestone | Status |
| -- | ----- | ---------------- | -------- | --------- | ------ |
| RT-01 | Baseline and gate clearance | Stages 1–4 baselines approved; Q-008 answered; release criteria unblocked | Enables all | M-00 | `Blocked` — no baseline |
| RT-02 | Platform foundations | Typed config, REST transport, error/observability model, health, persistence boundary | DEP-14; no FS directly | M-01 | `Blocked` — Stage 2 ADRs Proposed |
| RT-03 | Passenger discovery | Search, results, seat availability and selected-seat state | FS-006–FS-009 | M-02 | Proposed MVP; detail blocked Q-013/Q-014/Q-025/Q-033 |
| RT-04 | Passenger booking | Guest/registered entry, passenger information, booking creation and confirmation | FS-001, FS-002, FS-010, FS-011 | M-03 | Proposed MVP; blocked Q-030/Q-031/Q-033 |
| RT-05 | Payment lifecycle | SSLCommerz initiation, verification, IPN, tracking, duplicate prevention, synchronisation | FS-019–FS-025 | M-04 | Proposed; `Candidate` internals blocked Q-017/Q-027/Q-034 |
| RT-06 | Booking management and release | View, guest lookup, cancel; quality and release gate | FS-012, FS-013; RC-01–RC-10 | M-05 | Proposed; blocked Q-021/Q-026/Q-030 |
| RT-07 | Candidate role surfaces | Operator and Admin sign-in/dashboard plus candidate modules | FS-026–FS-033 | M-06 | `Candidate`/`Deferred`; not committed |

## 4. Relative sequence (Now / Next / Later)

```mermaid
flowchart LR
    NOW[NOW — gate clearance<br/>M-00: no code] --> NEXT[NEXT — foundations<br/>M-01]
    NEXT --> D1[M-02 discovery]
    D1 --> D2[M-03 booking]
    D2 --> D3[M-04 payment]
    D3 --> D4[M-05 management + release]
    D4 --> LATER[LATER — candidate role surfaces<br/>M-06: not committed]
```

- **NOW (M-00):** approval records, Q-008, Stage 3 contracts, Stage 1/2/4 baselines and
  the Rule 10 review. This is documentation and decision work only.
- **NEXT (M-01):** platform foundations after Stage 2 ADR acceptance (Q-002, Q-005,
  Q-011). The REST framework remains unselected; no Express assumption is made.
- **THEN (M-02–M-05):** proposed passenger lifecycle in dependency order. Each milestone
  requires the preceding blocking answers listed in
  [milestones](milestones.md#4-milestone-detail).
- **LATER (M-06):** Operator and Admin candidate surfaces. No duty or permission is
  approved, so these are visibility items only and are **off the critical path**.

## 5. Release bands

The roadmap inherits proposed bands from [D-041](../product/mvp-scope.md#5-proposed-release-bands).
It does not create a new band, version number or release name.

| Band | Roadmap treatment | Approval status |
| ---- | ----------------- | --------------- |
| MVP | Themes RT-02–RT-06 and milestone M-05 release gate | Proposed — not approved (RC-01) |
| Post-MVP | FS-003, FS-004, FS-005, FS-014, FS-026, FS-030 | Candidate/Deferred — no commitment |
| Future Enhancement | FS-015–FS-018, FS-027–FS-037 | Retained for visibility only |

Voting and prioritization counts come from the canonical
[feature register](../product/feature-prioritization.md#3-feature-register): 11 Must
Have, 7 Should Have, 5 Could Have and 14 Won't Have. These are proposals, not a
committed scope.

## 6. Role coverage

| Role | Roadmap position | Evidence | Limit |
| ---- | ---------------- | -------- | ----- |
| Passenger | Primary subject of RT-03–RT-06 and M-02–M-05 | Q-003, Q-015, Q-024; [section 4](../product/mvp-scope.md#4-confirmed-scope-boundary) | Fields, ownership and rule details blocked |
| Operator | RT-07 / M-06 candidate only | Role name SC-004; [OW workflows](../workflows/operator-workflows.md) | No duty confirmed (A-028, Q-016) |
| Admin | RT-07 / M-06 candidate only | Role name SC-004; [AW workflows](../workflows/admin-workflows.md) | No duty confirmed; no in-product approval authority (AC-004, Q-001) |
| Shared system | RT-01, RT-02, RT-06 quality work | [Module design](../architecture/module-design.md#2-module-map), ADR-0004–ADR-0011 Proposed | No workspace or endpoint approved |

## 7. Non-goals

- No dated schedule, sprint length, velocity, headcount or person-day estimate.
- No official reservation/inventory integration (FS-035, EI-002, Q-014).
- No fare, schedule, railway policy or ticket-status claim (FS-037, SC-006, Q-013).
- No digital ticket, notification provider or refund tracking (FS-015–FS-018, Q-018).
- No cross-role assisted booking, escalation or delegation (FS-034, Q-022, Q-028).
- No in-product Admin approval of stages, slices or releases (FS-036, AC-004).
- No frontend component, page, route, schema, migration or infrastructure file.

## 8. Traceability

| Roadmap artifact | Canonical upstream source |
| ---------------- | ------------------------- |
| Themes RT-01–RT-07 | [Product goals](../product/product-goals.md), [MVP scope](../product/mvp-scope.md), [feature register](../product/feature-prioritization.md) |
| Milestones M-00–M-06 | [Milestones](milestones.md), [dependencies](../product/feature-prioritization.md#4-feature-dependencies) |
| Epics and stories | [Epics](epics.md), [user stories](user-stories.md) |
| Tasks and subtasks | [Backlog](backlog.md) |
| Release criteria | [RC-01–RC-10](../product/mvp-scope.md#10-mvp-release-criteria) |

## 9. Approval request

The owner is asked to approve or reject D-066–D-074 as **Draft Stage 5 planning
analysis**. Approval as analysis does not approve a roadmap item, feature, milestone,
slice, task, permission or code change; it does not authorize Stage 5 entry while
Stages 1–4 and Q-008 remain unresolved. See
[SR-005](../stages/05-delivery-plan/SR-005.md#9-approval-request).
