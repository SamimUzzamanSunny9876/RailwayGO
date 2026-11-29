# Assumptions Register

Status: **Approved** (D-010, Stage 0, APR-002).
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

Canonical source for unverified premises. Status values: `Verified`, `Unverified`,
`Resolved`, `Invalidated`. An `Unverified` assumption must not be used as a
requirement or as a basis for implementation.

| ID | Assumption | Basis | Status | Impact if wrong | Linked question | Owner / resolution stage |
| -- | ---------- | ----- | ------ | --------------- | --------------- | ------------------------ |
| A-001 | The planned monorepo layout is `apps/web` (Next.js App Router), `apps/api` (Node.js REST API, framework undecided), and `packages/{shared,contracts,config,ui}`, with apps depending on packages only. | Earlier guidance; directories absent on disk as of 2026-11-29. | Unverified | Architecture, contracts and paths would be wrong. | Q-002, Q-011 | Stage 2 |
| A-002 | The approver is the project owner. | Owner designated themselves as approver on 2026-11-29. | Resolved | All approvals would be invalid. | Q-001 | Stage 0 — resolved 2026-11-29 |
| A-003 | The nine-stage workflow (0–8) and its gates are acceptable. | Owner approved Stage 0 and the workflow via APR-002. | Resolved | Process documents would need restructuring. | Q-006 | Stage 0 — resolved 2026-11-29 |
| A-004 | Documentation language is English. | Owner instructions are in English; no audience specified. | Unverified | Documents may need translation. | Q-003 | Stage 1 |
| A-005 | No application code, manifests or source directories existed at Stage 0 start. | Repository scan on 2026-11-29. | Verified | Stage 0 scope statement would be inaccurate. | — | Stage 0 |
| A-006 | Git is used, with `main` tracking `origin/main`. | `git status` on 2026-11-29. | Verified | Branch and release docs would need revision. | — | Stage 0 |
| A-007 | OpenCode is the AI development environment. | Owner project specifications. | Verified | Tooling guidance would change. | — | Stage 0 |
| A-008 | The commands `npm install`, `npm run dev`, `npm run build`, `npm run typecheck` are intended project commands. | Earlier guidance; no manifests exist to verify them. | Unverified | Command docs and Stage 5 verification would change. | Q-002 | Stage 5 |
| A-009 | Each implementation slice requires separate approval in addition to Stage 5 plan approval. | Interpretation of Rule 9 and stage-gating. | Unverified | Approval granularity may be wrong. | Q-008 | Stage 5 |
| A-010 | Next.js, shadcn/ui and Tailwind CSS are the confirmed frontend, UI and styling constraints. | Owner project specifications, 2026-11-29. | Verified | Frontend plan would change. Placement still to be decided. | Q-002 | Stage 2 |
| A-011 | MongoDB and SSLCommerz are the confirmed database and payment gateway. | Owner project specifications, 2026-11-29. | Verified | Data and payment design would change. | Q-005 | Stage 2 |
| A-012 | Admin, Operator and Passenger are the primary user roles. | Owner project specifications, 2026-11-29. | Verified | Role model would change; permissions remain undefined. | Q-003 | Stage 1 |
| A-013 | Express is the Node.js web framework for the REST API. | Earlier unverified guidance only; revised owner specification says Node.js + REST without naming a framework. | Unverified | API design and dependencies would change. | Q-011 | Stage 2 |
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
| A-041 | Better Auth (`better-auth`) is the owner-selected authentication solution; integration placement, configuration and approval remain Stage 2 decisions. | Owner statement "We will use better auth for authentication", clarified 2026-11-29. | Verified | An unapproved architecture baseline or code change could be inferred from owner input. | Q-005 | Stage 2 |
| A-042 | Both guest booking and registered passenger accounts are in first-release scope. | Owner SRS scope answer, 2026-11-29 (Q-024). | Verified | The account model would be wrongly excluded or invented; A-033 is invalidated. | Q-024, Q-030–Q-032 | Stage 1 |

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
