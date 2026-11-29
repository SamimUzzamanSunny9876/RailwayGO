# Definition of Done (DoD)

Status: **Draft** (D-073, Stage 5 — Delivery Planning). Proposed completion gate only;
not approved and not an authorization to deploy.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

The Definition of Done is the exit checklist for a task and for an approved Stage 6
slice. It covers correctness, review, documentation, traceability, accessibility and
the prohibition on unapproved behaviour. It does **not** imply release approval, which
belongs to Stages 7–8 and the project owner.

## 2. DoD criteria

| ID | Criterion | Evidence required |
| -- | --------- | ----------------- |
| DoD-01 | Work matches the exact approved slice scope: files, workspaces and acceptance criteria | Slice APR (Q-008) and changed-file list |
| DoD-02 | No unapproved feature, permission, business rule, field or route was added | Review record against [SRS](../requirements/srs.md) and [feature register](../product/feature-prioritization.md) |
| DoD-03 | TypeScript changes pass `npm run typecheck` (once manifests exist) | Command output in slice report |
| DoD-04 | Build and documented commands pass as verified in Stage 5 | Command output; [AGENTS.md §7](../../AGENTS.md#7-known-commands-recorded-not-verified) updated if corrected |
| DoD-05 | Acceptance criteria are executed and linked; `Blocked — Q-xxx` criteria are not counted as passed | [AC-ID](../requirements/acceptance-criteria.md) evidence |
| DoD-06 | Unit/integration evidence exists for the approved behaviour; no numeric coverage target invented | Test evidence links |
| DoD-07 | Code review completed by the designated reviewer; no self-approval | Review record; Q-045 if reviewer unset |
| DoD-08 | shadcn/ui primitives used first; custom component has a recorded no-primitive rationale | [Component guidelines](../design/component-guidelines.md) reference |
| DoD-09 | Semantic tokens used; no hard-coded brand colour or value | [Design system](../design/design-system.md#3-token-foundations) reference |
| DoD-10 | Required loading, empty, error and outcome states from the catalogue are present | [ST-01–ST-15](../design/wireframe-requirements.md#7-state-catalogue) |
| DoD-11 | Keyboard access, visible focus, non-colour state and reduced motion verified for touched screens | [DS-A-01–DS-A-10](../design/design-system.md#7-accessibility-foundation); Q-007 |
| DoD-12 | Secrets absent from client bundle and logs; browser outcomes never treated as authoritative | [Security architecture](../architecture/security-architecture.md#8-data-and-application-security-controls) |
| DoD-13 | Ownership/scope predicate enforced server-side for touched resources | [ADR-0008](../decisions/ADR-0008-rbac-and-operational-scope.md) |
| DoD-14 | Error responses use the correlation/reference model without leaking internal detail | [ADR-0011](../decisions/ADR-0011-error-handling-and-observability.md) |
| DoD-15 | Documentation updated: central index, document statuses, glossary, assumptions, open questions and ADRs as affected | Rule 7 checklist record |
| DoD-16 | Traceability links from requirement → use case → story → task → criterion resolve | [Use-case traceability](../use-cases/use-case-traceability.md) and [backlog](backlog.md) |
| DoD-17 | Consistency checklist passed; no approved decision silently overwritten | [Review checklist](../process/review-checklist.md); Rule 8 |
| DoD-18 | Slice report written in `stages/06-implementation/` when implementation begins | Stage report template |
| DoD-19 | No deployment, migration or infrastructure change outside the approved slice | Release protocol; Stage 8 |
| DoD-20 | Owner acceptance recorded for the slice outcome | Approval record (Q-008) |

A task is `Done` only when every applicable criterion is met. `N/A` requires a written
justification in the review record; DoD-01, DoD-02, DoD-05, DoD-07, DoD-15 and DoD-17
cannot be waived by an agent.

## 3. Task completion criteria

1. Move the task from `In review` to `Done` only after the review record links evidence
   for every applicable DoD criterion.
2. If a criterion fails, record the defect against the task ID; do not close the task
   with a promise to fix later.
3. If work exceeds the approved slice, revert it or obtain a separate approval record;
   never retain it silently ([approval protocol](../process/approval-protocol.md#granularity-of-implementation-approval)).
4. If a question is answered during implementation and changes scope or design, raise a
   supersession under Rule 8 before continuing.
5. Update the [backlog](backlog.md), [sprint plan](sprint-plan.md#7-progress-tracking-strategy)
   and stage report with the final status and evidence links.

## 4. Code review requirements

| ID | Requirement |
| -- | ----------- |
| CR-01 | Reviewer is designated by the owner; the approver under Q-001 is the project owner, not an agent. |
| CR-02 | Review compares the diff against the approved slice scope and acceptance criteria. |
| CR-03 | Review checks DoD-02, DoD-07–DoD-14 explicitly, including a check for unapproved dependencies. |
| CR-04 | Review verifies that new libraries, tokens, routes, fields and schemas have recorded decisions. |
| CR-05 | Review evidence is linked in the slice report; a verbal approval is insufficient. |
| CR-06 | Reviewer must not be the author; where this is impossible, record an owner-approved exception. |
| CR-07 | Security-sensitive changes (auth, payments, access control) require explicit evidence for DoD-12 and DoD-13. |
| CR-08 | No code review may approve a change that lacks a Stage 6 slice APR. |

## 5. Documentation requirements

| ID | Requirement |
| -- | ----------- |
| DOC-01 | Every changed document has a status, canonical index link and review date. |
| DOC-02 | New facts are added to the canonical source, not duplicated across documents. |
| DOC-03 | New terms are added to the [glossary](../foundation/glossary.md) before use. |
| DOC-04 | New premises go to [assumptions](../foundation/assumptions.md); new questions to [open questions](../foundation/open-questions.md). |
| DOC-05 | Technical choices are recorded as numbered ADRs; Proposed ADRs are not treated as accepted. |
| DOC-06 | The [central index](../README.md#document-register) and stage index are updated in the same change. |
| DOC-07 | The [consistency checklist](../process/review-checklist.md) is run and its result recorded. |
| DOC-08 | Approved documents are changed only by supersession with a new approval record (Rule 8). |

## 6. Relationship to other gates

- [DoR](definition-of-ready.md) governs entry; DoD governs exit.
- [Sprint review](sprint-plan.md#4-sprint-planning-procedure) uses DoD evidence, not a
  task count.
- [RC-01–RC-10](../product/mvp-scope.md#10-mvp-release-criteria) govern release
  readiness; slice completion does not satisfy them by itself.

## 7. Approval request

Approval of D-073 as analysis does not approve a completion decision, code review,
deployment or slice. See [SR-005](../stages/05-delivery-plan/SR-005.md#9-approval-request).
