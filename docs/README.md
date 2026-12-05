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
11. [Scope](product/mvp-scope.md) and [prioritization](product/feature-prioritization.md) — proposed MVP boundaries and MoSCoW register (Draft; not approved).
12. [Architecture](architecture/) — proposed context, containers, modules, payment and security analysis (Draft; not an approved baseline).
13. [Design](design/) — proposed journeys, IA, screens, design system, components, wireframes and design prompts (Draft; not an approved baseline).
14. [Database](database/) — proposed MongoDB model, ER view, collection design and indexing strategy (Draft; not an approved schema).
15. [API](api/) — proposed REST specification and OpenAPI companion (Draft; not an approved contract).
16. [Planning](planning/) — proposed roadmap, milestones, epics, stories, backlog and delivery standards (Draft; not an approved plan).
17. [Quality](quality/) — proposed risk register, testing strategy, security checklist and payment testing (Draft; no test executed).
18. [Decisions](decisions/) — ADR index, including proposed Stage 2/3 ADRs and the ten-rule supersession.
19. [Stage workspace](stages/) — stage reports and future stage folders.

## Stage overview

"Stage" and "phase" are synonyms. The nine-stage workflow is **accepted** under
APR-002 / [ADR-0001](decisions/ADR-0001-documentation-first-workflow.md).

| Stage | Name | Entry gate | Status | Deliverables location |
| ----- | ---- | ---------- | ------ | --------------------- |
| 0 | Documentation foundation | Owner request for engineering rules | **Approved** (APR-002) | This index + `AGENTS.md` + `process/`, `foundation/`, `decisions/`, `stages/00-documentation-foundation/SR-001.md` |
| 1 | Discovery & requirements | Stage 0 approved; Q-006 answered; Q-009 answered | In progress — analysis, candidate workflows, Draft SRS, Draft use cases and proposed scope documented; exit on hold pending Q-007, Q-012–Q-038 and Q-048 | `product/` + `workflows/` + `requirements/` + `use-cases/` + `stages/01-requirements/SR-002.md` |
| 2 | Architecture & technical decisions | Stage 1 approved; Q-002, Q-005, Q-011 answered | Draft analysis only — entry on hold pending Stage 1 baseline, Q-005 and Q-036–Q-038; ADR-0012 accepted for `SLICE-001` only (APR-006) | `architecture/` + `decisions/` + `stages/02-architecture/SR-003.md` |
| 3 | Contracts & data design | Stage 2 ADRs approved | Draft preparatory analysis only — entry on hold; no approved contracts or schema; ADR-0013–ADR-0015 Proposed | `database/` + `api/` + `stages/03-contracts/SR-008.md` |
| 4 | UX & interaction design | Stage 3 contracts reviewed; Q-004, Q-007 answered | Draft analysis only — entry on hold pending Stage 3, Q-004, Q-007, Q-039–Q-042 | `design/` + `stages/04-design/SR-004.md` |
| 5 | Delivery planning | Stages 1–4 approved; Q-008 answered | Draft analysis only — entry on hold pending Stages 1–4 and Q-008 | `planning/` + `stages/05-delivery-plan/SR-005.md` |
| 6 | Implementation | Stage 5 approved; per-slice approval recorded | In progress — `SLICE-001` approved by APR-006 with a one-slice Stage 1–5 waiver; all other slices on hold | `stages/06-implementation/SR-007.md` + `apps/web`, `apps/api`, `packages/shared` scaffold |
| 7 | Verification & quality | Approved slices complete | Draft analysis only — entry on hold pending approved Stage 6 slices | `quality/` + `stages/07-quality/SR-006.md` |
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
- Better Auth (`better-auth`) was added by the owner to the fixed stack on 2026-11-29.
  This is an owner stack answer, not an architecture approval; [ADR-0007](decisions/ADR-0007-better-auth-integration.md)
  remains Proposed.

## Document register

Status vocabulary: `Draft` · `In review` · `Approved` · `Superseded` · `Template` ·
`Not started`. Only `Approved` documents may be used as an entry gate for a later
stage.

| ID | Document | Stage | Status | Approver | Last reviewed |
| -- | -------- | ----- | ------ | -------- | ------------- |
| D-000 | [AGENTS.md](../AGENTS.md) | 0 | Approved (APR-002) | Project owner | 2026-12-01 |
| D-001 | [Central documentation index](README.md) | 0 | Approved (APR-002) | Project owner | 2026-12-01 |
| D-002 | [Engineering rules](process/engineering-rules.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-003 | [Development workflow](process/development-workflow.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-004 | [Approval protocol](process/approval-protocol.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-005 | [Documentation standards](process/documentation-standards.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-006 | [Review checklist](process/review-checklist.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-007 | [Stage report template](process/stage-report-template.md) | 0 | Template (approved for use, APR-002) | Project owner | 2026-11-29 |
| D-008 | [Project charter](foundation/project-charter.md) | 0 | Approved (APR-002) | Project owner | 2026-11-29 |
| D-009 | [Glossary](foundation/glossary.md) | 0 | Approved (APR-002) | Project owner | 2026-12-05 |
| D-010 | [Assumptions register](foundation/assumptions.md) | 0 | Approved (APR-002) | Project owner | 2026-12-01 |
| D-011 | [Open questions](foundation/open-questions.md) | 0 | Approved (APR-002) | Project owner | 2026-12-02 |
| D-012 | [Decision log](decisions/README.md) | 0 | Approved (APR-002) | Project owner | 2026-12-01 |
| D-013 | [ADR template](decisions/ADR-template.md) | 0 | Template (approved for use, APR-002) | Project owner | 2026-11-29 |
| D-014 | [ADR-0001 Documentation-first workflow](decisions/ADR-0001-documentation-first-workflow.md) | 0 | Accepted (rule set superseded by ADR-0002) | Project owner | 2026-11-29 |
| D-015 | [Stage workspace index](stages/README.md) | 0 | Approved (APR-002) | Project owner | 2026-12-01 |
| D-016 | [Root README](../README.md) | 0 | Approved (APR-002) | Project owner | 2026-12-01 |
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
| D-041 | [MVP scope](product/mvp-scope.md) | 1 | Draft — proposed scope only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-042 | [Feature prioritization](product/feature-prioritization.md) | 1 | Draft — proposed priorities only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-043 | [Software architecture](architecture/software-architecture.md) | 2 | Draft — proposed architecture only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-044 | [System context](architecture/system-context.md) | 2 | Draft — proposed context only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-045 | [Container diagram](architecture/container-diagram.md) | 2 | Draft — proposed containers only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-046 | [Module design](architecture/module-design.md) | 2 | Draft — proposed modules and data patterns; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-047 | [Payment architecture](architecture/payment-architecture.md) | 2 | Draft — proposed payment design only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-048 | [Security architecture](architecture/security-architecture.md) | 2 | Draft — proposed controls only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-049 | [Architecture decision navigation](architecture/decisions/README.md) | 2 | Draft — navigation aid; canonical ADR log unchanged | Project owner (not yet approved) | 2026-11-29 |
| D-050 | [Stage 2 report (SR-003)](stages/02-architecture/SR-003.md) | 2 | Draft — entry review Hold; analysis only | Project owner (not yet approved) | 2026-11-29 |
| D-051 | [ADR-0004 Monorepo workspace boundaries](decisions/ADR-0004-monorepo-workspace-boundaries.md) | 2 | Proposed | Project owner (not yet approved) | 2026-11-29 |
| D-052 | [ADR-0005 Modular monolith pattern](decisions/ADR-0005-modular-monolith-application-pattern.md) | 2 | Proposed | Project owner (not yet approved) | 2026-11-29 |
| D-053 | [ADR-0006 Frontend architecture](decisions/ADR-0006-frontend-architecture.md) | 2 | Proposed | Project owner (not yet approved) | 2026-11-29 |
| D-054 | [ADR-0007 Better Auth integration](decisions/ADR-0007-better-auth-integration.md) | 2 | Proposed | Project owner (not yet approved) | 2026-11-29 |
| D-055 | [ADR-0008 RBAC and operational scope](decisions/ADR-0008-rbac-and-operational-scope.md) | 2 | Proposed | Project owner (not yet approved) | 2026-11-29 |
| D-056 | [ADR-0009 SSLCommerz payment module](decisions/ADR-0009-sslcommerz-payment-module.md) | 2 | Proposed | Project owner (not yet approved) | 2026-11-29 |
| D-057 | [ADR-0010 MongoDB data access](decisions/ADR-0010-mongodb-data-access.md) | 2 | Proposed | Project owner (not yet approved) | 2026-11-29 |
| D-058 | [ADR-0011 Error handling and observability](decisions/ADR-0011-error-handling-and-observability.md) | 2 | Proposed | Project owner (not yet approved) | 2026-11-29 |
| D-059 | [User journeys](design/user-journeys.md) | 4 | Draft — proposed journeys only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-060 | [Information architecture](design/information-architecture.md) | 4 | Draft — proposed IA/navigation only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-061 | [Page inventory](design/page-inventory.md) | 4 | Draft — proposed screens/dashboards only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-062 | [Design system](design/design-system.md) | 4 | Draft — proposed foundations only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-063 | [Component guidelines](design/component-guidelines.md) | 4 | Draft — shadcn/ui-first guidance only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-064 | [Wireframe requirements](design/wireframe-requirements.md) | 4 | Draft — proposed wireframe/state/Figma candidates only; not approved | Project owner (not yet approved) | 2026-12-05 |
| D-065 | [Stage 4 report (SR-004)](stages/04-design/SR-004.md) | 4 | Draft — entry review Hold; analysis only | Project owner (not yet approved) | 2026-12-05 |
| D-066 | [Roadmap](planning/roadmap.md) | 5 | Draft — proposed relative roadmap only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-067 | [Milestones](planning/milestones.md) | 5 | Draft — proposed undated milestones only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-068 | [Epics](planning/epics.md) | 5 | Draft — proposed decomposition only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-069 | [User stories](planning/user-stories.md) | 5 | Draft — proposed stories only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-070 | [Backlog](planning/backlog.md) | 5 | Draft — proposed tasks/subtasks only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-071 | [Sprint plan](planning/sprint-plan.md) | 5 | Draft — ordinal slots only; no dates/capacity | Project owner (not yet approved) | 2026-11-29 |
| D-072 | [Definition of Ready](planning/definition-of-ready.md) | 5 | Draft — proposed entry gate only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-073 | [Definition of Done](planning/definition-of-done.md) | 5 | Draft — proposed exit gate only; not approved | Project owner (not yet approved) | 2026-11-29 |
| D-074 | [Stage 5 report (SR-005)](stages/05-delivery-plan/SR-005.md) | 5 | Draft — entry review Hold; analysis only | Project owner (not yet approved) | 2026-11-29 |
| D-075 | [Risk register](quality/risk-register.md) | 7 | Draft — preliminary R-001–R-040 only; no risk accepted | Project owner (not yet approved) | 2026-11-29 |
| D-076 | [Testing strategy](quality/testing-strategy.md) | 7 | Draft — proposed eight-category framework only; no test executed | Project owner (not yet approved) | 2026-11-29 |
| D-077 | [Security checklist](quality/security-checklist.md) | 7 | Draft — CHK-001–CHK-040 unverified | Project owner (not yet approved) | 2026-11-29 |
| D-078 | [Payment testing](quality/payment-testing.md) | 7 | Draft — PT-001–PT-022; sandbox/mocked only | Project owner (not yet approved) | 2026-11-29 |
| D-079 | [Stage 7 report (SR-006)](stages/07-quality/SR-006.md) | 7 | Draft — entry review Hold; analysis only | Project owner (not yet approved) | 2026-11-29 |
| D-080 | [ADR-0012](decisions/ADR-0012-initial-monorepo-scaffolding.md) | 2 / 6 | Accepted for `SLICE-001` only — Express and minimal layout | APR-006 | 2026-11-29 |
| D-081 | [Stage 6 report (SR-007)](stages/06-implementation/SR-007.md) | 6 | Approved — `SLICE-001` authorized by APR-006; implementation record in §13 | APR-006 | 2026-11-29 |
| D-082 | [Data model](database/data-model.md) | 3 | Draft — proposed aggregates, relationships, integrity and transaction boundaries; no schema approved | Project owner (not yet approved) | 2026-12-02 |
| D-083 | [ER diagram](database/er-diagram.md) | 3 | Draft — logical document relationships; no approved schema | Project owner (not yet approved) | 2026-12-02 |
| D-084 | [Collection design](database/collection-design.md) | 3 | Draft — candidate documents and validation intent; no migration approved | Project owner (not yet approved) | 2026-12-02 |
| D-085 | [Indexing strategy](database/indexing-strategy.md) | 3 | Draft — correctness-first candidate indexes; no performance target | Project owner (not yet approved) | 2026-12-02 |
| D-086 | [API specification](api/api-specification.md) | 3 | Draft — proposed endpoints, schemas, errors, auth/authz, versioning and payment lifecycle | Project owner (not yet approved) | 2026-12-01 |
| D-087 | [OpenAPI document](api/openapi.yaml) | 3 | Draft — OpenAPI 3.1 companion; not an approved contract | Project owner (not yet approved) | 2026-12-01 |
| D-088 | [ADR-0013](decisions/ADR-0013-mongodb-aggregate-and-indexing-direction.md) | 3 | Proposed — MongoDB aggregate and indexing direction; no approval record | Project owner (not yet approved) | 2026-12-02 |
| D-089 | [ADR-0014](decisions/ADR-0014-rest-api-contract-conventions.md) | 3 | Proposed — REST API contract conventions; no approval record | Project owner (not yet approved) | 2026-12-01 |
| D-090 | [ADR-0015](decisions/ADR-0015-sslcommerz-callback-verification-and-idempotency.md) | 3 | Proposed — callback verification and idempotency direction; no approval record | Project owner (not yet approved) | 2026-12-01 |
| D-091 | [Stage 3 report (SR-008)](stages/03-contracts/SR-008.md) | 3 | Draft — entry review Hold; analysis only | Project owner (not yet approved) | 2026-12-02 |
| D-092 | [Design prompts](design/design-prompts.md) | 4 | Draft — copyable design prompts only; no screen, asset or code approved | Project owner (not yet approved) | 2026-12-05 |

APR-004 approved D-022 and D-023 as the Stage 1 **product-direction baseline**. It does
not approve a requirements baseline, implementation or numeric KPI targets. APR-005
approved D-027–D-031 as **candidate analysis only**; no workflow, permission or feature
is approved. D-032 and D-033 are Draft SRS analysis: 86 requirements are traced, but
Q-007 and Q-012–Q-038 remain open. D-034–D-040 add 40 Draft use cases and 84
Given-When-Then criteria (most blocked by open questions); they are not an approved
baseline and approve no feature. D-041/D-042 propose MVP/Post-MVP/Future Enhancement
bands and MoSCoW priorities for all three roles plus the SSLCommerz integration; they
are not an approved baseline and change no existing requirement. Q-035 records the new
scope-approval question. Stage 1 exit remains on hold. D-019–D-021 and D-025–D-026
also remain Draft. See [SR-002](stages/01-requirements/SR-002.md), the
[use-case approval request](use-cases/README.md#5-approval-request) and the
[scope approval request](product/mvp-scope.md#16-approval-request).
D-043–D-050 are Draft Stage 2 architecture analysis produced under the owner's explicit
documentation request while Stage 2 entry remains Hold. ADR-0004–ADR-0011 are Proposed
and approve no workspace, permission, schema, endpoint or code change. Better Auth is
confirmed only as an owner-added stack component; its integration ADR is not approved.
See [SR-003](stages/02-architecture/SR-003.md) and the
[architecture approval request](architecture/software-architecture.md#17-approval-request-and-blockers).
D-059–D-065 are Draft Stage 4 design analysis produced under the owner's explicit
request while Stage 4 entry remains Hold (Stage 3 unstarted; Q-004/Q-007 open).
shadcn/ui is the primary component library, but no journey, screen, dashboard,
token, component, Figma file or permission is approved. See
[SR-004](stages/04-design/SR-004.md) and the
[design approval request](design/wireframe-requirements.md#10-approval-request).
D-066–D-074 are Draft Stage 5 planning analysis produced under the owner's explicit
request while Stage 5 entry remains Hold (Stages 1–4 unapproved; Q-008 open). No date,
deadline, capacity, velocity, headcount or person-day estimate was invented; effort is
relative T-shirt sizing and milestones/sprints are ordinal labels only. No roadmap
item, milestone, epic, story, task, slice, permission or code change is approved. See
[SR-005](stages/05-delivery-plan/SR-005.md) and the
[planning approval request](stages/05-delivery-plan/SR-005.md#9-approval-request).
D-075–D-079 are Draft Stage 7 quality analysis produced at the owner's explicit request
while Stage 7 entry remains Hold (no approved Stage 6 slice). Risk ratings are
qualitative; no test was executed, no control verified and no risk accepted. No real
payment credential or production data is used in development or automated tests;
sandbox and mocked gateway paths are proposed only. See
[SR-006](stages/07-quality/SR-006.md) and the
[quality approval request](stages/07-quality/SR-006.md#9-approval-request).
D-080/D-081 were Draft approval documentation and are now approved. APR-006 accepts
[ADR-0012](decisions/ADR-0012-initial-monorepo-scaffolding.md) (Express and the minimal
`apps/web`/`apps/api`/`packages/shared` layout) and authorizes `SLICE-001` in
[SR-007](stages/06-implementation/SR-007.md) with exact scope and `AC-S-01`–`AC-S-12`.
APR-006 waives the Stage 1–5 entry gates **for this scaffold only**; Stages 1–5 remain
Draft/Hold and no business feature, MongoDB model, payment integration or real secret is
authorized. See the [approval record](stages/06-implementation/SR-007.md#12-approval-record)
and [implementation record](stages/06-implementation/SR-007.md#13-implementation-record).
D-082–D-091 are Draft Stage 3 preparatory analysis produced at the owner's explicit
request while Stage 3 entry remains Hold. They propose a MongoDB model, ER view,
collection and indexing direction, REST/OpenAPI contracts and payment callback controls;
ADR-0013–ADR-0015 are Proposed only. No collection, field, index, endpoint, permission,
payment state transition, ADR approval or implementation is authorized. Browser redirects
are never proof of payment; development and automated tests use mock or SSLCommerz
sandbox paths only when approved. See
[SR-008](stages/03-contracts/SR-008.md#9-approval-request).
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
| Proposed product scope, release bands and MoSCoW priorities (Draft; not approved) | [MVP scope](product/mvp-scope.md) and [Feature prioritization](product/feature-prioritization.md) |
| Proposed architecture, containers, modules, payment and security design (Draft; not an approved baseline) | [Architecture documents](architecture/) — software, context, container, module, payment and security analysis |
| Proposed UX journeys, IA, screen inventory, design system and wireframe rules (Draft; not an approved baseline) | [Design documents](design/) — journeys, IA, page inventory, design system, component guidelines and wireframe requirements |
| Proposed roadmap, milestones, epics, stories, tasks and delivery gates (Draft; not an approved plan) | [Planning documents](planning/) — roadmap, milestones, epics, user stories, backlog, sprint plan, DoR and DoD |
| Proposed MongoDB model, ER view, collection shapes and indexes (Draft; no approved schema) | [Database documents](database/) — data model, ER diagram, collection design and indexing strategy |
| Proposed REST contracts and SSLCommerz callback rules (Draft; no approved API) | [API documents](api/) — API specification and OpenAPI document |
| Proposed risks, test strategy, security controls and payment test cases (Draft; no test executed) | [Quality documents](quality/) — risk register, testing strategy, security checklist and payment testing |
| Approved `SLICE-001` scaffold scope, commands and verification evidence | [SR-007 §5 and §13](stages/06-implementation/SR-007.md#5-proposed-slice-slice-001) and [ADR-0012](decisions/ADR-0012-initial-monorepo-scaffolding.md) |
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
