# AGENTS.md — RailwayGO Engineering Rules

This file is the authoritative working agreement for every agent and contributor in
this repository. It applies repository-wide unless a more specific `AGENTS.md`
overrides it.

- Status: **Approved** (APR-002, 2026-11-29). The earlier eight-rule baseline was
  replaced by the ten rules below and recorded in
  [ADR-0002](docs/decisions/ADR-0002-ten-rule-engineering-baseline.md).
- Canonical index: [`docs/README.md`](docs/README.md)
- Current phase: **Stage 1 — Discovery & Requirements (in progress; exit on hold)**
- Terminology: "phase" and "stage" are synonyms in this repository.

## 1. Non-negotiable engineering rules

1. **Follow documentation-first development.** Written, reviewed and approved
   documentation precedes design and implementation. Start by reading the
   [central index](docs/README.md) and the
   [phase workflow](docs/process/development-workflow.md).
2. **Execute phases sequentially.** Work in one phase at a time, in the order
   defined in the [phase workflow](docs/process/development-workflow.md). Record the
   phase in the [stage report](docs/process/stage-report-template.md).
3. **Never skip phases without approval.** Skipping, merging or reordering phases
   requires a recorded approval in the
   [approval log](docs/process/approval-protocol.md#approval-log) **and** an ADR.
   The default is no exceptions.
4. **Ask questions when requirements are ambiguous.** Log the ambiguity in the
   [open questions register](docs/foundation/open-questions.md), name the phase it
   blocks, and ask the project owner when the answer changes scope or design.
5. **Never invent business requirements.** Use only requirements supplied by the
   project owner. The primary business outcome was supplied during discovery
   (Q-009: improve passenger access and transparency); nothing beyond owner answers
   may be fabricated.
6. **Document assumptions and unresolved decisions.** Every unverified premise goes
   to the [assumptions register](docs/foundation/assumptions.md); every unresolved
   choice goes to the [open questions register](docs/foundation/open-questions.md);
   every technical choice goes into a numbered [ADR](docs/decisions/README.md).
7. **Maintain documentation consistency.** Use the
   [glossary](docs/foundation/glossary.md), obey the single-source-of-truth rules in
   [documentation standards](docs/process/documentation-standards.md), run the
   [consistency checklist](docs/process/review-checklist.md), and keep the
   [central documentation index](docs/README.md) current for every document change.
8. **Never silently overwrite approved decisions.** An approved document or ADR is
   immutable in substance. Changes require an explicit supersession: a new approval
   record, an ADR that links to the old decision, and an index update. History is
   retained, not rewritten.
9. **Never implement application features or business logic without explicit
   approval.** This includes source files, schemas, migrations, infrastructure
   definitions and behaviour-changing configuration. Documentation requested by the
   owner is permitted. Approval must be explicit, recorded and scoped; silence is not
   approval (see [approval protocol](docs/process/approval-protocol.md)).
10. **Review previous deliverables before starting another phase.** Perform the
    [previous-deliverable review](docs/process/review-checklist.md#a-previous-deliverable-review-required-before-a-new-stage)
    and record the outcome in the [stage report](docs/process/stage-report-template.md)
    *before* beginning the next phase. Unreviewed or unapproved prior work blocks entry.

## 2. Phase status

| Phase | Name | Status |
| ----- | ---- | ------ |
| 0 | Documentation foundation | **Approved** (APR-002) |
| 1 | Discovery & requirements | In progress — analysis, candidate workflows and proposed scope documented; exit on hold pending Q-007, Q-012–Q-038 and Q-048 |
| 2 | Architecture & technical decisions | Draft architecture analysis only — entry on hold; ADR-0012 accepted for `SLICE-001` only (APR-006) |
| 3 | Contracts & data design | Draft database/API analysis only — entry on hold; no approved contracts or schema; ADR-0013–ADR-0015 Proposed |
| 4 | UX & interaction design | Draft design analysis only — entry on hold; no approved baseline |
| 5 | Delivery planning | Draft planning analysis only — entry on hold; no approved plan |
| 6 | Implementation (approved slices only) | `SLICE-001` scaffold approved by APR-006 (one-slice Stage 1–5 waiver); all other slices on hold |
| 7 | Verification & quality | Draft quality analysis only — entry on hold; no test executed |
| 8 | Release & operations | Not started |

**No application code or business logic may be written until Stage 5 is approved.**
Every Stage 6 slice also requires its own explicit approval.

## 3. Documentation structure

The initial `docs/` structure is established and registered in the
[central index](docs/README.md):

- `docs/process/` — workflow, rules, approval protocol, standards, review checklist,
  stage report template.
- `docs/foundation/` — charter, glossary, assumptions, open questions.
- `docs/product/` — problem statement and discovery analysis (Stage 1).
- `docs/decisions/` — decision log, ADR template, numbered ADRs.
- `docs/architecture/` — Draft Stage 2 architecture analysis and ADR navigation aid.
- `docs/design/` — Draft Stage 4 UX analysis (journeys, IA, screens, design system,
  components and wireframe requirements).
- `docs/planning/` — Draft Stage 5 delivery analysis (roadmap, milestones, epics,
  stories, backlog, sprint framework, DoR and DoD).
- `docs/database/` — Draft Stage 3 data model, ER diagram, collection design and
  indexing strategy; no approved schema.
- `docs/api/` — Draft Stage 3 REST specification and OpenAPI companion; no approved
  contract.
- `docs/quality/` — Draft Stage 7 quality analysis (risk register, testing strategy,
  security checklist and payment testing); no test executed.
- `docs/stages/` — stage workspace index and stage reports; `01-requirements/` is
  open, later stage folders (`02-architecture/`, …) are created only when their
  phase begins. `02-architecture/`, `03-contracts/`, `04-design/`,
  `05-delivery-plan/`, `06-implementation/` and `07-quality/` hold only the Rule 10
  review reports for Draft analysis produced at the owner's explicit request. Creating
  a folder does not authorize work in it.

## 4. Owner-supplied project specifications

These are confirmed **constraints supplied by the project owner** on 2026-11-29.
They are not yet an approved architecture baseline: Stage 2 must record concrete
structure, framework and integration choices in ADRs.

| Area | Specification |
| ---- | ------------- |
| Architecture | Monorepo |
| Package manager | npm workspaces |
| Language | TypeScript |
| Frontend | Next.js |
| UI library | shadcn/ui |
| Styling | Tailwind CSS |
| Backend | Node.js |
| API | REST |
| Database | MongoDB |
| Payment gateway | SSLCommerz |
| Authentication | Better Auth (`better-auth`) — owner answer 2026-11-29; integration pattern remains a Stage 2 ADR proposal |
| AI development environment | OpenCode |
| Primary user roles | Admin, Operator, Passenger |

Do not add technologies, integrations or business behaviour beyond this table
without an owner answer and a recorded decision.

## 5. Repository layout (planned target — not yet created)

The following layout came from earlier guidance. No corresponding directories exist
as of 2026-11-29, so it remains a **planned target** (A-001, Q-002). Do not create
these workspaces without an approved Stage 2 decision.

**Approved scaffold exception (APR-006, 2026-11-29):** [ADR-0012](docs/decisions/ADR-0012-initial-monorepo-scaffolding.md)
is accepted **for `SLICE-001` only**, authorizing `apps/web`, `apps/api` and
`packages/shared` (plus `scripts/`, `.github/workflows/` and the root manifests/config).
Express is accepted for the scaffold API only. `packages/contracts`, `packages/config`
and `packages/ui` are deferred, Stages 1–5 remain Draft/Hold outside this slice, and no
business feature, MongoDB model or payment integration is authorized. See
[SR-007 §5](docs/stages/06-implementation/SR-007.md#5-proposed-slice-slice-001).

- `apps/web` — Next.js App Router frontend. Source lives in `src/app`.
- `apps/api` — Node.js REST API. The web framework is **not decided**: Express
  appeared in earlier unverified guidance and is tracked as A-013 / Q-011.
- `packages/shared` — pure helpers with no framework dependencies.
- `packages/contracts` — shared types only; no runtime logic.
- `packages/config` — shared configuration values.
- `packages/ui` — reusable React components. Placement of shadcn/ui and Tailwind CSS
  is a Stage 2 decision.

Dependency direction is apps → packages. A shared package must never depend on an
app. If a requirement conflicts with this, raise an open question and resolve it in
an ADR before changing it.

## 6. Conventions for future TypeScript work

These apply only when implementation is explicitly approved.

- Use TypeScript everywhere with the settings from `tsconfig.base.json`.
- Import internal packages by name (for example `@railwaygo/shared`), never by
  relative path across workspaces.
- Add new cross-app data shapes to `packages/contracts` rather than duplicating them.
- Keep `packages/shared` free of React, Express, Next.js and other framework imports.
- Shared packages compile to `dist/`; do not edit generated output.
- Use shadcn/ui components and Tailwind CSS consistently once their workspace
  placement is approved in Stage 2.
- Run `npm run typecheck` after changing TypeScript files.

## 7. Known commands (recorded, not verified)

| Action | Command |
| ------ | ------- |
| Install | `npm install` |
| Develop | `npm run dev` |
| Build | `npm run build` |
| Type-check | `npm run typecheck` |

No workspace manifests exist yet. Verify these during Stage 5/6 before relying on them.

## 8. Operating protocol for agents

Before **any** work:

1. Read the [central index](docs/README.md).
2. Identify the phase and check its entry criteria.
3. Review previous deliverables and record the review (Rule 10).
4. Check for a scoped approval; stop if implementation is proposed without one
   (Rules 3 and 9).
5. Check open questions and assumptions (Rules 4, 5 and 6).

After **any** work:

1. Update the central index and document statuses (Rule 7).
2. Add or update questions, assumptions and ADRs (Rules 4 and 6).
3. Never alter an approved decision without a supersession (Rule 8).
4. Run the [consistency checklist](docs/process/review-checklist.md) (Rule 7).
5. Produce a [stage report](docs/process/stage-report-template.md) when a phase completes.

## 9. Definitions

- **Approval** — an explicit, recorded decision by the designated approver (project
  owner); see the [approval protocol](docs/process/approval-protocol.md). Silence is
  not approval.
- **Approved decision** — a document or ADR with status `Approved` and an approval
  record. It may be changed only by supersession (Rule 8).
- **Business requirement** — a goal, scope item or rule supplied by the project
  owner. It is never inferred from a product name or technology list.
- **Feature / business logic** — any user-facing capability, API behaviour, data
  model, payment flow or rule that changes application behaviour.
- **Application code** — source files, generated source, migrations, infrastructure
  definitions or executable configuration under the planned `apps/` and `packages/`
  workspaces.
- **Deliverable** — a document or artifact with an ID, status and review date in the
  [document register](docs/README.md#document-register).
- **Canonical source** — the single document authoritative for a fact; other
  documents link to it instead of restating it.
- **Supersession** — the explicit replacement of an approved decision by a new ADR and
  approval record, with the original retained for history.

## 10. Status metadata changes (not rule changes)

The ten rules and owner specifications above remain those approved under APR-002.
The entries below are status/metadata updates recorded under Rule 7, not changes to
approved decisions:

| Date | Change | Source |
| ---- | ------ | ------ |
| 2026-11-29 | Current phase advanced to Stage 1; Q-009 recorded as answered; `docs/product/` registered; Stage 1 folder opened | Owner problem-discovery answers; SR-002 entry review |
| 2026-11-29 | APR-003 supersedes APR-001; KPI definitions included; Q-010 marked Superseded, Q-015 answered, Q-019–Q-020 added | Owner product-vision answers; ADR-0003 |
| 2026-11-29 | APR-004 approved D-022 product vision and D-023 product goals as the Stage 1 product-direction baseline | Owner approval answer |
| 2026-11-29 | Q-016 partially answered (boundary approach only); Q-021–Q-023 added; D-025–D-026 drafted as role analysis | Owner role-analysis answers |
| 2026-11-29 | Q-024–Q-029 added; `docs/workflows/` registered; D-027–D-031 drafted as candidate workflow analysis | Owner workflow-analysis answers |
| 2026-11-29 | APR-005 approved D-027–D-031 as candidate workflow analysis only; no workflow, permission or feature approved | Owner approval answer |
| 2026-11-29 | Q-005 partially answered for Better Auth (`better-auth`) as owner input only; no ADR or architecture approval | Owner authentication answer |
| 2026-11-29 | Q-024 partially answered (guest + registered account models confirmed); Q-030–Q-034 added; D-032/D-033 drafted as Draft SRS analysis; no requirements baseline approved | Owner SRS scope answers; requirements-engineering analysis |
| 2026-11-29 | D-034–D-040 drafted as Draft use-case catalogue, traceability and 84 acceptance criteria; no use case, feature, permission or requirements baseline approved | Use-case and acceptance-criteria analysis from approved candidate workflow inputs |
| 2026-11-29 | D-041/D-042 drafted as proposed MVP scope and MoSCoW prioritization; Q-035 added; no feature, permission or requirements baseline approved | Owner scope-definition request; scope analysis from confirmed inputs only |
| 2026-11-29 | Better Auth added to owner-supplied stack; D-043–D-058 drafted as Stage 2 architecture analysis with ADR-0004–ADR-0011 Proposed; Q-036–Q-038 added; architecture baseline not approved | Owner architecture request and D-043–D-058 analysis |
| 2026-11-29 | D-059–D-065 drafted as Stage 4 UX analysis with shadcn/ui as primary component library; Q-039–Q-042 added; design baseline not approved | Owner design request and D-059–D-065 analysis |
| 2026-11-29 | D-066–D-074 drafted as Stage 5 delivery analysis; relative milestones, T-shirt effort and no capacity/dates per owner answer; Q-043–Q-045 added; delivery plan not approved | Owner planning request and D-066–D-074 analysis |
| 2026-11-29 | D-075–D-079 drafted as Stage 7 quality analysis; no test executed, no risk accepted and no real payment credential used; Q-046–Q-047 added; quality stage not entered | Owner quality/risk request and D-075–D-079 analysis |
| 2026-11-29 | D-080/D-081 drafted as Stage 6 approval documentation; Q-002 partially answered and Q-011 answered as owner input (Express); no ADR accepted and no implementation created | Owner scaffolding request and D-080–D-081 analysis |
| 2026-11-29 | APR-006 accepted ADR-0012 and approved `SLICE-001` with a one-slice Stage 1–5 waiver; Q-002, Q-008 and Q-011 answered for this scaffold only; status metadata updated under Rule 7 | Owner approval answer and APR-006 |
| 2026-12-01 | D-082–D-091 drafted as Stage 3 preparatory database/API analysis; `docs/database/` and `docs/api/` registered; ADR-0013–ADR-0015 Proposed; Stage 3 entry remains Hold and no schema, endpoint, permission or implementation approved | Owner documentation request and SR-008 entry review |
| 2026-12-02 | Q-048 raised for train master details and source; train collection remains excluded until the owner answers; Stage 1 and Stage 3 blocker lists updated | Owner request to add train details |
| 2026-12-05 | D-092 design prompt pack added to `docs/design/`; prompts are Draft guidance only and authorize no screen, asset or implementation | Owner request to add design prompts |
