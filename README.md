# RailwayGO

Full-stack railway ticket booking application. TypeScript monorepo using npm
workspaces, Next.js with shadcn/ui and Tailwind CSS, a Node.js REST API, MongoDB,
and SSLCommerz payments. OpenCode is the AI development environment.

**Start here:** [Central documentation index](docs/README.md)

**Working agreement:** [AGENTS.md](AGENTS.md) — ten approved engineering rules.

## Current status

- Stage 0 — Documentation Foundation: **Approved** (APR-002).
- Stage 1 — Discovery & Requirements: in progress. Problem discovery, role analysis,
  candidate workflows, a Draft SRS, Draft use cases with acceptance criteria and a
  proposed MVP scope with MoSCoW priorities are documented in
  [docs/product/](docs/product/), [docs/workflows/](docs/workflows/),
  [docs/requirements/](docs/requirements/), [docs/use-cases/](docs/use-cases/) and
  [SR-002](docs/stages/01-requirements/SR-002.md); exit is on hold pending Q-007,
  Q-012–Q-038, Q-048 and an approved requirements baseline.
- Stage 2 — Architecture & Technical Decisions: draft analysis only; entry on hold
  pending the Stage 1 baseline, Q-005 and Q-036–Q-038. ADR-0012 is Accepted for
  `SLICE-001` only (APR-006), naming Express and the minimal scaffold layout; ADR-0004
  and ADR-0005 remain Proposed except for the clauses partially superseded by ADR-0012.
  See [SR-003](docs/stages/02-architecture/SR-003.md).
- Stage 3 — Contracts & data design: draft analysis only; entry on hold pending an approved Stage 2 baseline and unresolved data/API questions. A proposed MongoDB model, collection/indexing direction, REST specification and OpenAPI companion are in [docs/database/](docs/database/) and [docs/api/](docs/api/). ADR-0013–ADR-0015 are Proposed only; no schema, endpoint, permission or payment state transition is approved. See [SR-008](docs/stages/03-contracts/SR-008.md).
- Stage 4 — UX & Interaction Design: draft analysis only; entry on hold pending Stage 3
  and Q-004/Q-007 (plus Q-039–Q-042). shadcn/ui is the primary component library; a
  Draft design prompt pack is in [docs/design/design-prompts.md](docs/design/design-prompts.md),
  and no screen, dashboard, token, Figma file or permission is approved. See
  [SR-004](docs/stages/04-design/SR-004.md).
- Stage 5 — Delivery Planning: draft analysis only; entry on hold pending Stages 1–4
  and Q-008. The roadmap, milestones, epics, stories and backlog are relative and
  capacity-independent; no dates, deadlines, team capacity or velocity were invented.
  See [SR-005](docs/stages/05-delivery-plan/SR-005.md).
- Stage 6 — Implementation: `SLICE-001` (initial scaffold only) is approved by APR-006,
  which waives the Stage 1–5 gates for this slice alone. [SR-007](docs/stages/06-implementation/SR-007.md#13-implementation-record)
  records the scaffold and verification. No other slice is authorized.
- Stage 7 — Verification & Quality: draft risk, testing, security and payment analysis
  only; entry on hold pending approved Stage 6 slices. No test was executed, no risk
  accepted and no credential used. Real payment credentials are prohibited in
  development and automated tests; SSLCommerz sandbox and mocked gateway paths are
  proposed only. See [SR-006](docs/stages/07-quality/SR-006.md).
- Stage 8 — Release & operations: not started.
- Application code: only the minimal `SLICE-001` scaffold. Business features, MongoDB
  models, payment integration and additional workspaces remain unauthorized. Stages 1–5
  and all future slices remain Draft/Hold.

## Documentation

- `docs/process/` — workflow, rules, approvals, standards, review checklist.
- `docs/foundation/` — charter, glossary, assumptions, open questions.
- `docs/product/` — discovery, problem statement, role analysis and proposed scope/prioritization (Draft); vision and goals approved as product direction (APR-004).
- `docs/workflows/` — candidate workflows, diagrams and role-permission matrix (approved as analysis under APR-005; no approved feature).
- `docs/requirements/` — SRS, requirements traceability and acceptance criteria (Draft; not an approved baseline).
- `docs/use-cases/` — use-case catalogue and traceability for all three roles plus SSLCommerz (Draft; not approved).
- `docs/architecture/` — software, context, container, module, payment and security design (Draft; not an approved baseline).
- `docs/design/` — user journeys, information architecture, page inventory, design system, component guidelines and wireframe requirements (Draft; not an approved baseline).
- `docs/planning/` — roadmap, milestones, epics, user stories, backlog, sprint plan, Definition of Ready and Definition of Done (Draft; not an approved plan).
- `docs/database/` — data model, ER diagram, collection design and indexing strategy (Draft; no approved schema).
- `docs/api/` — REST specification and OpenAPI document (Draft; no approved contract).
- `docs/quality/` — risk register, testing strategy, security checklist and payment testing (Draft; no test executed or credential used).
- `docs/decisions/` — ADRs, including the ten-rule supersession (ADR-0002), the KPI supersession (ADR-0003) and proposed Stage 2 ADR-0004–ADR-0011.
- `docs/stages/` — stage reports and future stage folders.

Primary user roles supplied by the owner: Admin, Operator, Passenger. Detailed
permissions and business requirements are not defined and must not be invented.
The fixed stack includes Better Auth (`better-auth`) as the authentication component;
its integration pattern remains a proposed ADR.

## Monorepo setup

The `SLICE-001` scaffold is authorized by [APR-006](docs/process/approval-protocol.md#approval-log).
It contains no business feature, MongoDB model, authentication flow or payment integration.

```text
railwaygo/
├── apps/
│   ├── web/                 # Next.js + TypeScript + Tailwind CSS + shadcn/ui shell
│   └── api/                 # Node.js + Express + TypeScript entry point (no routes)
├── packages/
│   └── shared/              # framework-free TypeScript package
├── docs/                    # project documentation
├── scripts/                 # placeholder for project scripts
├── .github/workflows/       # placeholder only; no CI workflow
├── AGENTS.md
├── package.json
├── package-lock.json
├── tsconfig.base.json
├── .gitignore
├── .env.example
└── README.md
```

### Commands (npm only)

```bash
npm install          # install all three workspaces
npm run dev          # start workspace dev scripts (web :3000, API :4000)
npm run build        # build web, API and shared
npm run lint         # ESLint across workspaces
npm run typecheck    # TypeScript check across workspaces
```

The root `dev`, `build`, `lint` and `typecheck` scripts delegate to the workspaces with
`--workspaces --if-present`, so they run sequentially. For parallel development, run
`npm run dev --workspace @railwaygo/web` and `npm run dev --workspace @railwaygo/api`
in separate terminals.

Copy `.env.example` to `.env` and replace placeholders locally. Never commit real
credentials, payment keys or production URIs. MongoDB and SSLCommerz entries are
examples only; no client or integration is configured.

Verification evidence and the exact file scope are recorded in
[SR-007 §13](docs/stages/06-implementation/SR-007.md#13-implementation-record).
