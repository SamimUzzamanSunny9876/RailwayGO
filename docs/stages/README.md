# Stage Workspace Index

Status: **Approved** (D-015, Stage 0, APR-002).
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

Canonical source for where stage deliverables live. Definitions and gates are in
[development workflow](../process/development-workflow.md); do not restate them here.

## Workspace map

| Stage | Folder | Status | Contents |
| ----- | ------ | ------ | -------- |
| 0 | `docs/process/`, `docs/foundation/`, `docs/decisions/`, `00-documentation-foundation/` | **Approved** (APR-002) | Rules, workflow, approvals, standards, registers, ADRs, [SR-001](00-documentation-foundation/SR-001.md) |
| 1 | `docs/product/`, `docs/stages/01-requirements/` | In progress — discovery, vision and goals drafted; exit on hold | [Problem statement](../product/problem-statement.md), [Discovery](../product/discovery.md), [Product vision](../product/product-vision.md), [Product goals](../product/product-goals.md), [Stakeholder analysis](../product/stakeholder-analysis.md), [User roles](../product/user-roles.md), candidate workflows in [`workflows/`](../workflows/), [SRS](../requirements/srs.md), [traceability](../requirements/requirements-traceability.md) and [acceptance criteria](../requirements/acceptance-criteria.md) (Draft), [use cases](../use-cases/) and [use-case traceability](../use-cases/use-case-traceability.md) (Draft), proposed [MVP scope](../product/mvp-scope.md) and [prioritization](../product/feature-prioritization.md) (Draft), [SR-002](01-requirements/SR-002.md); requirements baseline not approved |
| 2 | `docs/architecture/`, `docs/decisions/`, `docs/stages/02-architecture/` | Draft analysis only — entry on hold; no approved baseline | [Software architecture](../architecture/software-architecture.md), [context](../architecture/system-context.md), [containers](../architecture/container-diagram.md), [modules](../architecture/module-design.md), [payments](../architecture/payment-architecture.md), [security](../architecture/security-architecture.md), proposed ADR-0004–ADR-0011 and [SR-003](02-architecture/SR-003.md) |
| 3 | `docs/database/`, `docs/api/`, `docs/stages/03-contracts/` | Draft analysis only — entry on hold; no approved contracts or schema | [Data model](../database/data-model.md), [ER diagram](../database/er-diagram.md), [collection design](../database/collection-design.md), [indexing strategy](../database/indexing-strategy.md), [API specification](../api/api-specification.md), [OpenAPI document](../api/openapi.yaml), proposed ADR-0013–ADR-0015 and [SR-008](03-contracts/SR-008.md) |
| 4 | `docs/design/`, `docs/stages/04-design/` | Draft analysis only — entry on hold; no approved baseline | [User journeys](../design/user-journeys.md), [IA](../design/information-architecture.md), [page inventory](../design/page-inventory.md), [design system](../design/design-system.md), [component guidelines](../design/component-guidelines.md), [wireframe requirements](../design/wireframe-requirements.md) and [SR-004](04-design/SR-004.md) |
| 5 | `docs/planning/`, `docs/stages/05-delivery-plan/` | Draft analysis only — entry on hold; no approved plan | [Roadmap](../planning/roadmap.md), [milestones](../planning/milestones.md), [epics](../planning/epics.md), [user stories](../planning/user-stories.md), [backlog](../planning/backlog.md), [sprint plan](../planning/sprint-plan.md), [DoR](../planning/definition-of-ready.md), [DoD](../planning/definition-of-done.md) and [SR-005](05-delivery-plan/SR-005.md) |
| 6 | `docs/stages/06-implementation/`, `apps/web`, `apps/api`, `packages/shared` | `SLICE-001` approved by APR-006 (one-slice Stage 1–5 waiver); all other slices on hold | [SR-007](06-implementation/SR-007.md) with the scaffold implementation record |
| 7 | `docs/quality/`, `docs/stages/07-quality/` | Draft analysis only — entry on hold; no test executed | [Risk register](../quality/risk-register.md), [testing strategy](../quality/testing-strategy.md), [security checklist](../quality/security-checklist.md), [payment testing](../quality/payment-testing.md) and [SR-006](07-quality/SR-006.md) |
| 8 | `docs/stages/08-operations/` | Not started — folder not created | Release record, runbook, rollback plan |

Stage folders are created only when their stage begins. Creating a folder does not
authorize work in it; entry gates and approvals still apply. `02-architecture/` contains
only the mandatory Rule 10 review report for draft analysis produced at the owner's
explicit request; it does **not** mark Stage 2 entry or approval. `04-design/` likewise
contains only the Rule 10 review report for the requested draft design analysis and
does **not** mark Stage 4 entry or approval. `05-delivery-plan/` likewise contains only
the Rule 10 review report for the requested draft planning analysis and does **not**
mark Stage 5 entry, approve the plan or authorize code. `06-implementation/` holds the
Rule 10 review and the implementation record for `SLICE-001`, authorized by APR-006 only;
it does **not** authorize any other slice or business feature.
`03-contracts/` likewise holds only the Rule 10 review report for the requested draft
data/API analysis; it does **not** mark Stage 3 entry, approve a schema, endpoint or
ADR, or authorize implementation. `07-quality/` likewise holds only the Rule 10 review
report for the requested draft quality analysis; it does **not** mark Stage 7 entry,
verify a control, accept a risk or authorize testing with live credentials.

## Stage entry procedure

1. Verify the previous stage is `Approved` with an approved
   [stage report](../process/stage-report-template.md).
2. Complete the [previous-deliverable review](../process/review-checklist.md#a-previous-deliverable-review-required-before-a-new-stage)
   and record it in the new stage report (Rule 10).
3. Confirm no blocking [open questions](../foundation/open-questions.md) remain.
4. Create the stage folder and a `README.md` for it.
5. Add all new documents to the [central register](../README.md#document-register).

## Stage report storage

Completed stages store reports in their own folder using the
[stage report template](../process/stage-report-template.md), with ID `SR-NNN`
sequentially across all stages. Each report is added to the central register.
