# Development Workflow

Status: **Approved** (D-003, Stage 0, APR-002). "Stage" and "phase" are synonyms.
Stages are sequential; no stage may be skipped without an approved waiver.

## Workflow at a glance

```mermaid
flowchart LR
    S0[Stage 0: Documentation] --> R0{Stage 0 approved?}
    R0 -- no --> S0
    R0 -- yes --> S1[Stage 1: Requirements]
    S1 --> A1{Approved?}
    A1 -- no --> S1
    A1 -- yes --> S2[Stage 2: Architecture + ADRs]
    S2 --> A2{Approved?}
    A2 -- no --> S2
    A2 -- yes --> S3[Stage 3: Contracts & data]
    S3 --> S4[Stage 4: UX design]
    S4 --> S5[Stage 5: Delivery plan]
    S5 --> A5{Approved?}
    A5 -- no --> S5
    A5 -- yes --> S6[Stage 6: Approved implementation slices]
    S6 --> S7[Stage 7: Verification & quality]
    S7 --> S8[Stage 8: Release & operations]
```

Each approval point requires a recorded approval per the
[approval protocol](approval-protocol.md). Each stage entry requires the review
described in Rule 10.

## Stage definitions

### Stage 0 — Documentation foundation (Approved)

- **Entry:** Owner request to establish engineering rules.
- **Activities:** Review existing repository, create the documentation structure,
  engineering rules, workflow, approval protocol, standards, registers and ADRs;
  reconcile the owner's revised ten-rule specification via ADR-0002.
- **Deliverables:** D-000 through D-018 in the
  [document register](../README.md#document-register).
- **Exit gate:** All index links resolve; no feature implemented; assumptions and
  open questions recorded; Stage 0 report produced; supersession recorded.
- **Approval:** APR-002 (2026-11-29) — Stage 0 baseline, nine-stage workflow,
  ADR-0001 and the ten-rule replacement in ADR-0002.

### Stage 1 — Discovery & requirements

- **Entry:** Stage 0 approved (APR-002); Q-006 answered; Q-009 answered (business outcome).
- **Activities:** Elicit and document functional and non-functional requirements,
  user roles, booking scenarios, constraints, out-of-scope items and acceptance
  criteria. Owner-supplied roles and scope are the only source; nothing is invented.
- **Deliverables:** Requirements register, user stories, scope statement, updated
  questions/assumptions in `stages/01-requirements/`.
- **Exit gate:** Every requirement has an ID, source, priority and acceptance
  criterion; no requirement relies on an unanswered question; owner approval.
- **Approval required:** Yes — requirements baseline.

### Stage 2 — Architecture & technical decisions

- **Entry:** Stage 1 baseline approved; Q-002, Q-005 and Q-011 answered.
- **Activities:** Confirm or replace the planned monorepo layout; define workspace
  boundaries, dependency direction, Node.js REST framework, runtime/deployment,
  authentication, MongoDB integration, SSLCommerz integration and cross-cutting
  concerns. Record each choice as an ADR.
- **Deliverables:** Architecture overview, stack decisions, ADRs, updated charter.
- **Exit gate:** Every significant choice has an ADR; no unresolved blocking
  question; dependency rules are explicit; owner approval.
- **Approval required:** Yes — architecture baseline and ADRs.

### Stage 3 — Contracts & data design

- **Entry:** Stage 2 ADRs approved.
- **Activities:** Define shared types in the planned `packages/contracts`, REST
  endpoint shapes, error model, data entities and validation rules — on paper only.
- **Deliverables:** API contract spec, data model spec, error catalogue,
  contract-review record in `stages/03-contracts/`.
- **Exit gate:** Contracts cover approved requirements; no type is duplicated
  between apps; owner approval.
- **Approval required:** Yes — contract baseline.

### Stage 4 — UX & interaction design

- **Entry:** Stage 3 contracts reviewed; Q-004 and Q-007 answered.
- **Activities:** User flows, screen inventory, states (loading/error/empty),
  accessibility and content requirements for Next.js, shadcn/ui and Tailwind CSS.
- **Deliverables:** Flow diagrams, screen inventory, accessibility checklist in
  `stages/04-design/`.
- **Exit gate:** Every user story has a corresponding flow or screen; accessibility
  requirements are explicit; owner approval.
- **Approval required:** Yes — design baseline.

### Stage 5 — Delivery planning (implementation authorization gate)

- **Entry:** Stages 1–4 approved; Q-008 answered.
- **Activities:** Break approved work into vertical slices, sequence milestones,
  define test strategy, risks, definition of done and slice-level approval requests.
  Verify documented commands against real manifests.
- **Deliverables:** Delivery plan, slice register, test strategy, risk register in
  `stages/05-delivery-plan/`.
- **Exit gate:** Explicit approval of the plan and of each proposed slice.
- **Approval required:** **Yes — this is the gate that authorizes any code.**

### Stage 6 — Implementation

- **Entry:** Stage 5 approved and a per-slice approval recorded.
- **Activities:** Implement only the approved slice within approved workspace
  boundaries. Follow AGENTS.md conventions; run `npm run typecheck` after TypeScript
  changes.
- **Deliverables:** Slice implementation, slice report, updated ADRs if the slice
  changes a decision, in `stages/06-implementation/`.
- **Exit gate:** Slice matches its approved scope; typecheck passes; no unapproved
  behaviour added; review completed.
- **Approval required:** Per slice, before code is written.

### Stage 7 — Verification & quality

- **Entry:** Approved slices complete.
- **Activities:** Execute tests, accessibility checks, security and performance
  review, documentation verification.
- **Deliverables:** Test results, defect register, quality report in
  `stages/07-quality/`.
- **Exit gate:** No open blocking defects; documentation matches shipped behaviour;
  owner acceptance.
- **Approval required:** Yes — release candidate acceptance.

### Stage 8 — Release & operations

- **Entry:** Stage 7 passed.
- **Activities:** Build, deploy, monitor, document runbooks and rollback.
- **Deliverables:** Release record, runbook, rollback plan in
  `stages/08-operations/`.
- **Exit gate:** Deployment verified; rollback tested or explicitly waived;
  documentation index updated.
- **Approval required:** Yes — release approval.

## Stage waivers

Skipping, merging or reordering stages is **not permitted by default**. A waiver
requires all of the following:

1. A written request naming the stage(s) and the reason.
2. An assessment of what requirement or risk would be left unverified.
3. An explicit approval recorded in the [approval log](approval-protocol.md#approval-log).
4. An ADR recording the decision and its consequences.
5. An update to the central index stage overview.

## Returning to an earlier stage

If a later stage reveals a defect in an earlier deliverable, stop the current
stage, record the finding as an open question or defect, return to the earlier
stage, approve the correction, and re-review dependent deliverables before
resuming. Never patch forward silently.

## Stage completion procedure

1. Complete the [stage report](stage-report-template.md), including the mandatory
   previous-deliverable review (Rule 10).
2. Update the [document register](../README.md#document-register) and stage overview.
3. Run the [consistency checklist](review-checklist.md).
4. Request approval for the completed stage before entering the next one.
