# Assumptions Register

Status: **Approved** (D-010, Stage 0, APR-002).
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

Canonical source for unverified premises. Status values: `Verified`, `Unverified`,
`Resolved`, `Invalidated`. An `Unverified` assumption must not be used as a
requirement or as a basis for implementation.

| ID | Assumption | Basis | Status | Impact if wrong | Linked question | Owner / resolution stage |
| -- | ---------- | ----- | ------ | --------------- | --------------- | ------------------------ |
| A-001 | The planned monorepo layout is `apps/web` (Next.js App Router), `apps/api` (Node.js REST API), and `packages/{shared,contracts,config,ui}`, with apps depending on packages only; the approved scaffold uses `apps/web`, `apps/api` and `packages/shared` only. | Earlier guidance; narrowed for `SLICE-001` by [ADR-0012](../decisions/ADR-0012-initial-monorepo-scaffolding.md) / APR-006. | Verified for `SLICE-001`; broader set unverified | Architecture, contracts and paths would be wrong outside the scaffold. | Q-002, Q-011 | Stage 2 |
| A-002 | The approver is the project owner. | Owner designated themselves as approver on 2026-11-29. | Resolved | All approvals would be invalid. | Q-001 | Stage 0 — resolved 2026-11-29 |
| A-003 | The nine-stage workflow (0–8) and its gates are acceptable. | Owner approved Stage 0 and the workflow via APR-002. | Resolved | Process documents would need restructuring. | Q-006 | Stage 0 — resolved 2026-11-29 |
| A-004 | Documentation language is English. | Owner instructions are in English; no audience specified. | Unverified | Documents may need translation. | Q-003 | Stage 1 |
| A-005 | No application code, manifests or source directories existed at Stage 0 start. | Repository scan on 2026-11-29. | Verified | Stage 0 scope statement would be inaccurate. | — | Stage 0 |
| A-006 | Git is used, with `main` tracking `origin/main`. | `git status` on 2026-11-29. | Verified | Branch and release docs would need revision. | — | Stage 0 |
| A-007 | OpenCode is the AI development environment. | Owner project specifications. | Verified | Tooling guidance would change. | — | Stage 0 |
| A-008 | The commands `npm install`, `npm run dev`, `npm run build`, `npm run typecheck` are intended project commands. | Earlier guidance; no manifests exist to verify them. | Unverified | Command docs and Stage 5 verification would change. | Q-002 | Stage 5 |
| A-009 | Each implementation slice requires separate approval in addition to Stage 5 plan approval. | Confirmed for `SLICE-001` by APR-006; Rule 9 and stage-gating. | Resolved for `SLICE-001` | Future slices could be approved incorrectly. | Q-008 | Stage 5 |
| A-010 | Next.js, shadcn/ui and Tailwind CSS are the confirmed frontend, UI and styling constraints. | Owner project specifications, 2026-11-29. | Verified | Frontend plan would change. Placement still to be decided. | Q-002 | Stage 2 |
| A-011 | MongoDB and SSLCommerz are the confirmed database and payment gateway. | Owner project specifications, 2026-11-29. | Verified | Data and payment design would change. | Q-005 | Stage 2 |
| A-012 | Admin, Operator and Passenger are the primary user roles. | Owner project specifications, 2026-11-29. | Verified | Role model would change; permissions remain undefined. | Q-003 | Stage 1 |
| A-013 | Express is the Node.js web framework for the REST API in the approved scaffold. | Owner request; [ADR-0012](../decisions/ADR-0012-initial-monorepo-scaffolding.md) Accepted under APR-006 for `SLICE-001` only. | Verified for `SLICE-001` | API design and dependencies would change if rejected for later slices. | Q-011 | Stage 2 |
| A-014 | The ten-rule engineering baseline replaces the earlier eight-rule baseline. | Owner chose "Replace entirely"; recorded as ADR-0002 and approved via APR-002. | Verified | Rule numbering and references would need rework. | Q-006 | Stage 0 — resolved 2026-11-29 |
| A-015 | The primary problem is passenger inconvenience in railway ticket booking. | Owner answer to problem-discovery question, 2026-11-29. | Verified | Problem statement would need rewriting. | Q-012 | Stage 1 |
| A-016 | Long queues / counter wait is a confirmed pain point. | Owner answer to problem-discovery question, 2026-11-29. | Verified | Discovery pain-point section would change. | Q-012 | Stage 1 |
| A-017 | The first-release passenger segment is smartphone-confident urban passengers. | Owner answer to problem-discovery question, 2026-11-29. | Verified | Audience definition would change. | Q-003 | Stage 1 |
| A-018 | No Bangladesh Railway routes, zones, classes, schedules or inventory sources are confirmed. | Owner answer "None confirmed", 2026-11-29. | Verified | Discovery would contain unsupported operational claims. | Q-013 | Stage 1 |
| A-019 | No integration with an official reservation or inventory system is confirmed. | Owner answer "Not confirmed", 2026-11-29. | Verified | Solution boundary would be misstated. | Q-014 | Stage 1 |
| A-020 | Existing-solutions analysis is limited to channel categories; no named provider claims are made. | Owner answer "Describe channel categories only", 2026-11-29. | Verified | Competitive section would exceed its evidence base. | — | Stage 1 |
| A-021 | KPI definitions are included without numeric targets; baselines and targets remain TBD. | Owner chose "Definitions only, no numeric targets"; APR-003/ADR-0003. | Verified | KPI section would misstate targets as approved. | Q-020 | Stage 1 |
| A-022 | No confirmed data source or measured baseline exists for the proposed KPIs. | Q-012 open; owner accepted the definitions-only approach. | Verified | KPI formulas would be unmeasurable or fabricated. | Q-012, Q-020 | Stage 1 |
| A-023 | Product principles P-01–P-06 were derived from confirmed inputs and approved rules, then approved as product direction under APR-004; they are not owner-supplied requirements. | Owner chose "Derive from confirmed discovery + approved rules"; approved via APR-004. | Resolved | Principles could be mistaken for approved business requirements. | Q-019 | Stage 1 — resolved 2026-11-29 |
| A-024 | Vision and long-term direction are scoped to the first release; no long-term direction is confirmed. | Owner chose "First-release focus, direction as open question". | Verified | Vision would assert an unapproved roadmap. | Q-019 | Stage 1 |
| A-025 | Transparency concretely means seat availability and selection status for passengers. | Owner answer to Q-015, 2026-11-29. | Verified | Objectives and KPIs would measure the wrong outcome. | Q-015 | Stage 1 |
| A-026 | Confirmed stakeholders beyond the three roles are the project owner and SSLCommerz only. | Owner selection, 2026-11-29. | Verified | Stakeholder map would include unconfirmed parties. | Q-023 | Stage 1 |
| A-027 | The proposed Admin/Operator boundary is "Admin governs, Operator transacts"; it is not a final permission model. | Owner selected the proposal approach, 2026-11-29. | Unverified | Permissions and role design would be wrong. | Q-016 | Stage 1 approval |
| A-028 | No Admin or Operator responsibility is confirmed. | Owner selected "None confirmed — keep open", 2026-11-29. | Verified | Unapproved duties would become requirements. | Q-016 | Stage 1 |
| A-029 | Passenger capability scope remains search, book, view, cancel, seat selection and SSLCommerz payment. | Owner selected "Only previously confirmed scope", 2026-11-29. | Verified | Unconfirmed features would be added. | Q-018 | Stage 1 |
| A-030 | No external system beyond SSLCommerz is a confirmed actor. | Owner selected "SSLCommerz only", 2026-11-29. | Verified | Unconfirmed integrations would be assumed. | Q-014, Q-017 | Stage 1 |
| A-031 | No access boundaries or inter-role interactions are confirmed. | Owner selections, 2026-11-29. | Verified | Final permissions would be assumed prematurely. | Q-021, Q-022 | Stage 1 |
| A-032 | All documented workflows are candidates; only the previously confirmed passenger scope is tagged confirmed. | Owner chose "All candidates; tag confirmed passenger scope", 2026-11-29. | Verified | Candidates would be mistaken for approved features. | Q-003, Q-029 | Stage 1 |
| A-033 | No passenger account model is confirmed; registration, authentication and profile management are candidates. | Owner chose "Candidates only; no account model confirmed", 2026-11-29. | Invalidated | Superseded by owner confirmation of guest + registered models (A-042); see Q-024. | Q-024 | Stage 1 — invalidated 2026-11-29 |
| A-034 | No train, schedule or seat-inventory data source is assumed in the workflow steps. | Owner chose "None; blocked by Q-013/Q-014", 2026-11-29. | Verified | Workflows would assert unconfirmed operational data. | Q-013, Q-014 | Stage 1 |
| A-035 | No seat hold or confirmation rule is confirmed; immediate-confirmation and temporary-hold alternatives are shown. | Owner chose "No rule confirmed; show alternatives", 2026-11-29. | Verified | A booking rule would be invented. | Q-025 | Stage 1 |
| A-036 | Cancellation effects and refund tracking remain unresolved. | Owner chose "Unresolved; cancellation effects not assumed", 2026-11-29. | Verified | Refund eligibility or fee rules would be invented. | Q-026 | Stage 1 |
| A-037 | Candidate SSLCommerz outcomes are success, failed, cancelled and pending; no method or settlement rule is assumed. | Owner selected the four-outcome candidate set, 2026-11-29. | Verified | Payment behaviour beyond the candidate list would be invented. | Q-017, Q-027 | Stage 1 |
| A-038 | All Operator and Admin candidate workflows remain hypotheses; no duty is confirmed. | Owner selected the full candidate lists with "none confirmed", 2026-11-29. | Verified | Unapproved duties would become requirements. | Q-016, Q-029 | Stage 1 |
| A-039 | Cross-role hand-offs appear only as labelled hypotheses. | Owner chose "Yes, labelled hypotheses only", 2026-11-29. | Verified | Unconfirmed interactions would become final workflows. | Q-022, Q-028 | Stage 1 |
| A-040 | The role-permission matrix is candidate only and grants no final access right. | Owner confirmed no final permissions or feature scope, 2026-11-29. | Verified | Candidate access rights would be implemented as approved. | Q-021, Q-029 | Stage 1 |
| A-041 | Better Auth (`better-auth`) is an owner-confirmed stack component; integration placement, configuration and approval remain Stage 2 decisions. | Owner statements "We will use better auth for authentication" and "Add better auth in the stack", 2026-11-29. | Verified | An unapproved architecture baseline or code change could be inferred from owner input. | Q-005, Q-031 | Stage 2 |
| A-042 | Both guest booking and registered passenger accounts are in first-release scope. | Owner SRS scope answer, 2026-11-29 (Q-024). | Verified | The account model would be wrongly excluded or invented; A-033 is invalidated. | Q-024, Q-030–Q-032 | Stage 1 |
| A-043 | The workspace layout in ADR-0004 is a design proposal, not an approved workspace structure. | Planned layout from earlier guidance; Q-002 open; no workspaces created. | Unverified | Architecture, contracts and future paths would be wrong. | Q-002, Q-011 | Stage 2 |
| A-044 | Operator operational scope dimensions are undefined; any scope predicate is structural only and grants no access. | Owner confirmed no boundaries; A-031, A-040. | Verified | An unapproved access boundary would be implemented. | Q-021, Q-036 | Stage 2/3 |
| A-045 | No deployment target or platform service is confirmed for web, API, MongoDB or secrets. | Q-005 partially answered; owner stack fixed only. | Verified | Deployment and secret-management design would be invented. | Q-037 | Stage 2/8 |
| A-046 | No observability sink, retention period or alerting standard is confirmed. | Q-007 open; EI-004 non-claim. | Verified | Monitoring claims or retention rules would be invented. | Q-007, Q-038 | Stage 2/7 |
| A-047 | shadcn/ui is the primary component library; custom components require a no-primitive rationale. | Owner design request, 2026-11-29. | Verified | A second component system would be invented. | Q-004, Q-042 | Stage 4 |
| A-048 | No brand assets, palette, typeface or tone of voice are confirmed; design tokens are semantic placeholders only. | Q-004 open. | Verified | Brand claims would be fabricated. | Q-004 | Stage 4 |
| A-049 | Passenger-first responsive priority follows the confirmed smartphone-confident urban audience; breakpoints are proposals. | A-017; Q-040 open. | Verified | An unconfirmed device matrix would be asserted. | Q-040 | Stage 4 |
| A-050 | No accessibility conformance standard or level is approved; common practice is guidance only. | Q-007 open. | Verified | A compliance claim would be invented. | Q-007 | Stage 4/7 |
| A-051 | Admin and Operator dashboards are structural candidates only; no duty or permission is granted by the layouts. | A-028, A-031, A-040; Q-016, Q-021. | Verified | Candidate staff screens would imply approved authority. | Q-016, Q-021, Q-029 | Stage 4 |
| A-052 | This stage produces documentation only; no Figma file, wireframe image, page, component or token value is created. | Rules 3, 9; Stage 5/6 gates. | Verified | Frontend code or assets would be produced without approval. | Q-008 | Stage 4 |
| A-053 | Planning is capacity-independent; no dates, velocity, headcount or person-days are assumed. | Owner answer 2026-11-29. | Verified | A dated schedule would invent inputs. | Q-043, Q-044 | Stage 5 |
| A-054 | Effort is expressed as relative T-shirt sizes only. | Owner answer 2026-11-29. | Verified | An hour estimate would imply capacity. | Q-043 | Stage 5 |
| A-055 | Milestone and sprint numbers are ordinal dependency labels, not calendar commitments. | Owner answer: no dates. | Verified | Ordinal slots would be read as deadlines. | Q-043 | Stage 5 |
| A-056 | Stage 5 entry requires Stages 1–4 approval and Q-008; this plan is Draft/Hold analysis. | [Workflow](../process/development-workflow.md#stage-5--delivery-planning-implementation-authorization-gate); owner choice. | Verified | Planning would be treated as implementation authorization. | Q-008 | Stage 5 |
| A-057 | No epic, story, task, subtask, milestone or sprint slot approves a feature, permission or implementation. | Rules 3, 9; APR-005 scope. | Verified | Candidate work would become approved by planning. | Q-029 | Stage 5 |
| A-058 | Real payment credentials are never used in development or automated tests. | Owner instruction 2026-11-29. | Verified | Live charges or credential exposure. | Q-047 | Stage 7 |
| A-059 | No security/accessibility compliance standard, performance target or availability objective is assumed. | Q-007 open; no target supplied. | Verified | An invented quality gate would become a de facto requirement. | Q-007, Q-046 | Stage 7 |
| A-060 | Test strategy is provider-agnostic; no environment or test-data source is claimed. | Q-044 open. | Verified | A provider would be adopted without approval. | Q-044 | Stage 7 |
| A-061 | Sandbox credentials are test-only, owner-supplied and distinct from real credentials. | Owner instruction; Q-047 open. | Verified | Sandbox use would be mistaken for production authority. | Q-047 | Stage 7 |
| A-062 | Risk probability and severity are qualitative exposure ratings, not measured frequencies or accepted risk appetite. | No incident data exists. | Verified | Ratings would be read as measured service levels. | Q-001 | Stage 7 |
| A-063 | This stage produces documentation only; no test result, credential, environment, application artefact or release decision is created. | Rules 3, 9; Stage 7 gate. | Verified | Draft analysis would be treated as verification evidence. | Q-008 | Stage 7 |
| A-064 | The approved initial scaffold contains only `apps/web`, `apps/api` and `packages/shared`; the broader package set in ADR-0004 is deferred. | Owner request; [ADR-0012](../decisions/ADR-0012-initial-monorepo-scaffolding.md) Accepted under APR-006. | Verified | Creating `contracts`, `config` or `ui` now would exceed the approved scope. | Q-002 | Stage 2/6 |
| A-065 | `.github/workflows/` is a placeholder folder only; no CI provider, job, secret or deployment behavior is approved. | Owner request; [SLICE-001](../stages/06-implementation/SR-007.md#5-proposed-slice-slice-001) scope. | Verified | A CI workflow would introduce unapproved infrastructure. | Q-037 | Stage 6 |
| A-066 | MongoDB collections, fields and indexes in D-082–D-085 are documentation candidates, not an approved schema. | Rules 3/9; Stage 3 entry Hold. | Verified | Draft documents would be mistaken for an approved data model. | Q-013, Q-014, Q-025, Q-048 | Stage 3 |
| A-067 | REST paths, schemas and error codes in D-086/D-087 are candidate contracts, not approved endpoints. | Rules 3/9; Stage 3 entry Hold. | Verified | Draft routes would be treated as implementation authorization. | Q-005, Q-021, Q-034 | Stage 3 |
| A-068 | Exact SSLCommerz verification endpoint, callback fields and retry semantics are unresolved; Draft documents assert only structural server-verification and idempotency controls. | [Payment architecture](../architecture/payment-architecture.md#5-server-side-verification); Q-034. | Unverified | An invented gateway contract would become a de facto approved integration. | Q-017, Q-027, Q-034 | Stage 3 |
| A-069 | No deployment topology, retention period, TTL policy or performance target is implied by Draft index and event designs. | A-046, A-059; Q-037/Q-038/Q-046. | Verified | Index or event choices would imply an approved capacity or retention rule. | Q-007, Q-037, Q-038, Q-046 | Stage 3 |

## Maintenance rules

- When an assumption is confirmed, set status `Resolved`, record the source and
  date, and move the confirmed fact to the canonical document.
- When an assumption is disproved, set `Invalidated`, raise or update an open
  question, and record a decision in an ADR if work is affected.
- Row-level changes are tracked by "Last reviewed"; no index change is needed unless
  a new register document is created.

## Change log

This is a living operational register, not an approved decision. Updates are recorded
explicitly under the procedure approved in APR-002.

| Date | Change | Source |
| ---- | ------ | ------ |
| 2026-11-29 | A-001–A-014 established and updated for revised specifications | Owner specifications and approval |
| 2026-11-29 | A-015–A-020 added from problem-discovery answers | Owner problem-discovery answers |
| 2026-11-29 | A-021–A-025 added from product-vision answers and APR-003 | Owner product-vision answers |
| 2026-11-29 | A-023 resolved by APR-004 approval of product direction | Owner approval answer |
| 2026-11-29 | A-026–A-031 added from stakeholder/user-role answers | Owner role-analysis answers |
| 2026-11-29 | A-032–A-040 added from workflow-analysis clarification answers | Owner workflow-analysis answers |
| 2026-11-29 | A-041 added for Better Auth owner input; no architecture approval recorded | Owner authentication answer |
| 2026-11-29 | A-033 invalidated; A-042 added for confirmed guest + registered account models | Owner SRS scope answer |
| 2026-11-29 | A-041 updated for Better Auth stack confirmation; A-043–A-046 added for architecture premises | Owner architecture request and D-043–D-058 analysis |
| 2026-11-29 | A-047–A-052 added for design premises | Owner design request and D-059–D-065 analysis |
| 2026-11-29 | A-053–A-057 added for planning premises | Owner planning request and D-066–D-074 analysis |
| 2026-11-29 | A-058–A-063 added for quality premises | Owner quality/risk request and D-075–D-079 analysis |
| 2026-11-29 | A-013 updated for Express owner input; A-064–A-065 added for scaffold premises | Owner scaffolding request and D-080–D-081 analysis |
| 2026-11-29 | A-001, A-009, A-013 and A-064 resolved for `SLICE-001` only by APR-006 | Owner approval answer and APR-006 |
| 2026-12-01 | A-066–A-069 added for Stage 3 data/API premises; idempotency key definition consolidated in the glossary | Owner documentation request and D-082–D-091 analysis |
| 2026-12-02 | A-066 linked to Q-048; candidate train master model added to Draft data-model docs with no authoritative fields or source | Owner request to add train details |
