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
| 1 | `docs/product/`, `docs/stages/01-requirements/` | In progress — discovery, vision and goals drafted; exit on hold | [Problem statement](../product/problem-statement.md), [Discovery](../product/discovery.md), [Product vision](../product/product-vision.md), [Product goals](../product/product-goals.md), [Stakeholder analysis](../product/stakeholder-analysis.md), [User roles](../product/user-roles.md), candidate workflows in [`workflows/`](../workflows/), [SRS](../requirements/srs.md), [traceability](../requirements/requirements-traceability.md) and [acceptance criteria](../requirements/acceptance-criteria.md) (Draft), [use cases](../use-cases/) and [use-case traceability](../use-cases/use-case-traceability.md) (Draft), [SR-002](01-requirements/SR-002.md); requirements baseline not approved |
| 2 | `docs/stages/02-architecture/` | Not started — folder not created | Architecture overview, stack decisions, ADRs |
| 3 | `docs/stages/03-contracts/` | Not started — folder not created | REST contracts, data model, error catalogue |
| 4 | `docs/stages/04-design/` | Not started — folder not created | User flows, screen inventory, accessibility checklist |
| 5 | `docs/stages/05-delivery-plan/` | Not started — folder not created | Delivery plan, slice register, test strategy, risk register |
| 6 | `docs/stages/06-implementation/` | Not started — folder not created | Slice reports and approved implementation records |
| 7 | `docs/stages/07-quality/` | Not started — folder not created | Test results, defect register, quality report |
| 8 | `docs/stages/08-operations/` | Not started — folder not created | Release record, runbook, rollback plan |

Stage folders are created only when their stage begins. Creating a folder does not
authorize work in it; entry gates and approvals still apply.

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
