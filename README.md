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
  Q-012–Q-038 and an approved requirements baseline.
- Stage 2 — Architecture & Technical Decisions: draft analysis only; entry on hold
  pending the Stage 1 baseline and Q-002, Q-005, Q-011 and Q-036–Q-038. ADR-0004–ADR-0011
  are Proposed, not approved. See [SR-003](docs/stages/02-architecture/SR-003.md).
- Stage 3 — Contracts & data design: not started.
- Stage 4 — UX & Interaction Design: draft analysis only; entry on hold pending Stage 3
  and Q-004/Q-007 (plus Q-039–Q-042). shadcn/ui is the primary component library; no
  screen, dashboard, token, Figma file or permission is approved. See
  [SR-004](docs/stages/04-design/SR-004.md).
- Stage 5 — Delivery Planning: draft analysis only; entry on hold pending Stages 1–4
  and Q-008. The roadmap, milestones, epics, stories and backlog are relative and
  capacity-independent; no dates, deadlines, team capacity or velocity were invented.
  See [SR-005](docs/stages/05-delivery-plan/SR-005.md).
- Stage 6 — Implementation: not started; no approved slice exists.
- Stage 7 — Verification & Quality: draft risk, testing, security and payment analysis
  only; entry on hold pending approved Stage 6 slices. No test was executed, no risk
  accepted and no credential used. Real payment credentials are prohibited in
  development and automated tests; SSLCommerz sandbox and mocked gateway paths are
  proposed only. See [SR-006](docs/stages/07-quality/SR-006.md).
- Stage 8 — Release & operations: not started.
- Application code and business logic: none. No implementation may begin before
  Stage 5 approval and a Stage 6 slice approval.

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
- `docs/quality/` — risk register, testing strategy, security checklist and payment testing (Draft; no test executed or credential used).
- `docs/decisions/` — ADRs, including the ten-rule supersession (ADR-0002), the KPI supersession (ADR-0003) and proposed Stage 2 ADR-0004–ADR-0011.
- `docs/stages/` — stage reports and future stage folders.

Primary user roles supplied by the owner: Admin, Operator, Passenger. Detailed
permissions and business requirements are not defined and must not be invented.
The fixed stack includes Better Auth (`better-auth`) as the authentication component;
its integration pattern remains a proposed ADR.
