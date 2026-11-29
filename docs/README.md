# Central Documentation Index

This is the single entry point for all RailwayGO documentation. No document may
exist outside this index. Created in Stage 0 on 2026-11-29; Stage 0 approved via
[APR-002](process/approval-protocol.md#approval-log).

## Reading order

1. [AGENTS.md](../AGENTS.md) — the ten approved engineering rules and owner-supplied
   project specifications.
2. [Engineering rules](process/engineering-rules.md) — the ten rules expanded.
3. [Development workflow](process/development-workflow.md) — phases, gates, waivers.
4. [Approval protocol](process/approval-protocol.md) — what needs approval and how.
5. [Documentation standards](process/documentation-standards.md) — consistency and
   supersession rules.
6. [Foundation](foundation/) — charter, glossary, assumptions, open questions.
7. [Product](product/) — problem statement, discovery and role analysis (Stage 1).
8. [Workflows](workflows/) — candidate workflows, diagrams and permission matrix (Stage 1).
9. [Requirements](requirements/) — SRS, traceability and acceptance criteria (Draft; not an approved baseline).
10. [Use cases](use-cases/) — catalogue, traceability and approval request (Draft; not approved).
11. [Decisions](decisions/) — ADR index, including the ten-rule supersession.
12. [Stage workspace](stages/) — stage reports and future stage folders.

## Stage overview

"Stage" and "phase" are synonyms. The nine-stage workflow is **accepted** under
APR-002 / [ADR-0001](decisions/ADR-0001-documentation-first-workflow.md).

| Stage | Name | Entry gate | Status | Deliverables location |
| ----- | ---- | ---------- | ------ | --------------------- |
| 0 | Documentation foundation | Owner request for engineering rules | **Approved** (APR-002) | This index + `AGENTS.md` + `process/`, `foundation/`, `decisions/`, `stages/00-documentation-foundation/SR-001.md` |
| 1 | Discovery & requirements | Stage 0 approved; Q-006 answered; Q-009 answered | In progress — analysis, candidate workflows, Draft SRS and Draft use cases documented; exit on hold pending Q-007, Q-012–Q-034 | `product/` + `workflows/` + `requirements/` + `use-cases/` + `stages/01-requirements/SR-002.md` |
| 2 | Architecture & technical decisions | Stage 1 approved; Q-002, Q-005, Q-011 answered | Not started | `stages/02-architecture/` + ADRs |
| 3 | Contracts & data design | Stage 2 ADRs approved | Not started | `stages/03-contracts/` |
| 4 | UX & interaction design | Stage 3 contracts reviewed; Q-004, Q-007 answered | Not started | `stages/04-design/` |
| 5 | Delivery planning | Stages 1–4 approved; Q-008 answered | Not started | `stages/05-delivery-plan/` |
| 6 | Implementation | Stage 5 approved; per-slice approval recorded | Not started | `stages/06-implementation/` + approved workspaces |
| 7 | Verification & quality | Approved slices complete | Not started | `stages/07-quality/` |
| 8 | Release & operations | Stage 7 passed | Not started | `stages/08-operations/` |

Owner decisions:

- [APR-001](process/approval-protocol.md#approval-log) removes the Success metrics
  (KPIs) section from planned product documents.
- [APR-002](process/approval-protocol.md#approval-log) approves Stage 0, the workflow,
  ADR-0001 and the ten-rule replacement in
  [ADR-0002](decisions/ADR-0002-ten-rule-engineering-baseline.md).
- [APR-003](process/approval-protocol.md#approval-log) supersedes APR-001 and requires
  measurable success metrics in product documents, recorded in
  [ADR-0003](decisions/ADR-0003-success-metrics-included.md).
- [APR-004](process/approval-protocol.md#approval-log) approves the product vision and
  goals as the Stage 1 product-direction baseline.
- [APR-005](process/approval-protocol.md#approval-log) approves the workflow documents
  as candidate analysis only; no workflow, permission or feature is approved.

## Document register

Status vocabulary: `Draft` · `In review` · `Approved` · `Superseded` · `Template` ·
`Not started`. Only `Approved` documents may be used as an entry gate for a later
stage.

| ID | Document | Stage | Status | Approver | Last reviewed |
| -- | -------- | ----- | ------ | -------- | ------------- |
| D-000 | [AGENTS.md](../AGENTS.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-001 | [Central documentation index](README.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-002 | [Engineering rules](process/engineering-rules.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-003 | [Development workflow](process/development-workflow.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-004 | [Approval protocol](process/approval-protocol.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-005 | [Documentation standards](process/documentation-standards.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-006 | [Review checklist](process/review-checklist.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-007 | [Stage report template](process/stage-report-template.md) | 0 | Template (approved for use, APR-002) | Project owner | 2026-11-29 |
| D-008 | [Project charter](foundation/project-charter.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-009 | [Glossary](foundation/glossary.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-010 | [Assumptions register](foundation/assumptions.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-011 | [Open questions](foundation/open-questions.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-012 | [Decision log](decisions/README.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-013 | [ADR template](decisions/ADR-template.md) | 0 | Template (approved for use, APR-002) | Project owner | 2026-11-29 |
| D-014 | [ADR-0001 Documentation-first workflow](decisions/ADR-0001-documentation-first-workflow.md) | 0 | Accepted (rule set superseded by ADR-0002) | Project owner | 2026-11-29 |
| D-015 | [Stage workspace index](stages/README.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-016 | [Root README](../README.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-017 | [Stage 0 report (SR-001)](stages/00-documentation-foundation/SR-001.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-018 | [ADR-0002 Ten-rule engineering baseline](decisions/ADR-0002-ten-rule-engineering-baseline.md) | 0 | Accepted (APR-002) | Project owner | 2026-11-29 |
| D-019 | [Problem statement](product/problem-statement.md) | 1 | Draft | Project owner (not yet approved) | 2026-11-29 |
| D-020 | [Discovery](product/discovery.md) | 1 | Draft | Project owner (not yet approved) | 2026-11-29 |
| D-021 | [Stage 1 report (SR-002)](stages/01-requirements/SR-002.md) | 1 | Draft — entry review passed, exit on hold | Project owner (not yet approved) | 2026-11-29 |
| D-022 | [Product vision](product/product-vision.md) | 1 | Approved — product direction (APR-004) | Project owner | 2026-11-29 |
| D-023 | [Product goals](product/product-goals.md) | 1 | Approved — product goals (APR-004) | Project owner | 2026-11-29 |
| D-024 | [ADR-0003 Success metrics included](decisions/ADR-0003-success-metrics-included.md) | 1 | Accepted (APR-003) | Project owner | 2026-11-29 |
| D-025 | [Stakeholder analysis](product/stakeholder-analysis.md) | 1 | Draft — approval requested | Project owner (not yet approved) | 2026-11-29 |
| D-026 | [User roles](product/user-roles.md) | 1 | Draft — approval requested | Project owner (not yet approved) | 2026-11-29 |
| D-027 | [Passenger workflows](workflows/passenger-workflows.md) | 1 | Approved — candidate analysis only (APR-005) | Project owner | 2026-11-29 |
| D-028 | [Operator workflows](workflows/operator-workflows.md) | 1 | Approved — candidate analysis only (APR-005) | Project owner | 2026-11-29 |
| D-029 | [Admin workflows](workflows/admin-workflows.md) | 1 | Approved — candidate analysis only (APR-005) | Project owner | 2026-11-29 |
| D-030 | [Workflow diagrams](workflows/workflow-diagrams.md) | 1 | Approved — candidate analysis only (APR-005) | Project owner | 2026-11-29 |
| D-031 | [Role-permission matrix](workflows/role-permission-matrix.md) | 1 | Approved — candidate analysis only (APR-005) | Project owner | 2026-11-29 |
| D-032 | [Software requirements specification](requirements/srs.md) | 1 | Draft — not an approved requirements baseline | Project owner (not yet approved) | 2026-11-29 |
| D-033 | [Requirements traceability](requirements/requirements-traceability.md) | 1 | Draft — not an approved requirements baseline | Project owner (not yet approved) | 2026-11-29 |
| D-034 | [Use-case catalogue index](use-cases/README.md) | 1 | Draft — not approved | Project owner (not yet approved) | 2026-11-29 |
| D-035 | [Passenger use cases](use-cases/passenger-use-cases.md) | 1 | Draft — not approved | Project owner (not yet approved) | 2026-11-29 |
| D-036 | [Operator use cases](use-cases/operator-use-cases.md) | 1 | Draft — not approved | Project owner (not yet approved) | 2026-11-29 |
| D-037 | [Admin use cases](use-cases/admin-use-cases.md) | 1 | Draft — not approved | Project owner (not yet approved) | 2026-11-29 |
| D-038 | [Integration use cases](use-cases/integration-use-cases.md) | 1 | Draft — not approved | Project owner (not yet approved) | 2026-11-29 |
| D-039 | [Use-case traceability](use-cases/use-case-traceability.md) | 1 | Draft — not approved | Project owner (not yet approved) | 2026-11-29 |
| D-040 | [Acceptance criteria](requirements/acceptance-criteria.md) | 1 | Draft — not approved | Project owner (not yet approved) | 2026-11-29 |

APR-004 approved D-022 and D-023 as the Stage 1 **product-direction baseline**. It does
not approve a requirements baseline, implementation or numeric KPI targets. APR-005
approved D-027–D-031 as **candidate analysis only**; no workflow, permission or feature
is approved. D-032 and D-033 are Draft SRS analysis: 86 requirements are traced, but
Q-007 and Q-012–Q-034 remain open. D-034–D-040 add 40 Draft use cases and 84
Given-When-Then criteria (most blocked by open questions); they are not an approved
baseline and approve no feature. Stage 1 exit remains on hold. D-019–D-021 and
D-025–D-026 also remain Draft. See [SR-002](stages/01-requirements/SR-002.md) and the
[use-case approval request](use-cases/README.md#5-approval-request).
APR-003 / ADR-0003 superseded APR-001 and restored a KPI section with definitions only.

## Canonical sources (single source of truth)

| Fact | Canonical document |
| ---- | ------------------ |
| Engineering rules, current phase, owner-supplied specifications | [`AGENTS.md`](../AGENTS.md) |
| Stage definitions, gates, waivers | [Development workflow](process/development-workflow.md) |
| Approval authority and record | [Approval protocol](process/approval-protocol.md) |
| Term meanings | [Glossary](foundation/glossary.md) |
| Unverified premises | [Assumptions register](foundation/assumptions.md) |
| Unanswered questions | [Open questions](foundation/open-questions.md) |
| Confirmed problem, outcome and discovery evidence | [Problem statement](product/problem-statement.md) and [Discovery](product/discovery.md) |
| Approved product direction, objectives and KPI definitions (not a requirements baseline) | [Product vision](product/product-vision.md) and [Product goals](product/product-goals.md) |
| Stakeholders, system actors and role boundaries (unapproved drafts) | [Stakeholder analysis](product/stakeholder-analysis.md) and [User roles](product/user-roles.md) |
| Candidate workflows, diagrams and permission matrix (approved analysis; no approved feature) | [Workflows](workflows/) — passenger, operator, admin, diagrams and matrix |
| Requirements and their sources (Draft; not an approved baseline) | [SRS](requirements/srs.md) and [Requirements traceability](requirements/requirements-traceability.md) |
| Use cases, acceptance criteria and their traceability (Draft; not approved) | [Use cases](use-cases/) — catalogue and [traceability](use-cases/use-case-traceability.md); [Acceptance criteria](requirements/acceptance-criteria.md) |
| Technical and process decisions | [Decision log](decisions/README.md) and numbered ADRs |
| Document statuses and IDs | This index (document register) |

## Index maintenance

When creating, renaming, superseding or deleting a document:

1. Add or update its row in the document register with ID, path, stage, status,
   approver and review date.
2. Update the stage overview if the change affects a gate or status.
3. Update canonical sources if ownership of a fact changes.
4. If the document is approved, follow Rule 8: supersede with an ADR and a new
   approval record rather than overwriting its substance.
5. Verify every link in this index resolves.
6. Run the [consistency checklist](process/review-checklist.md).
