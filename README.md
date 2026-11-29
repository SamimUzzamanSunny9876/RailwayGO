# RailwayGO

Full-stack railway ticket booking application. TypeScript monorepo using npm
workspaces, Next.js with shadcn/ui and Tailwind CSS, a Node.js REST API, MongoDB,
and SSLCommerz payments. OpenCode is the AI development environment.

**Start here:** [Central documentation index](docs/README.md)

**Working agreement:** [AGENTS.md](AGENTS.md) — ten approved engineering rules.

## Current status

- Stage 0 — Documentation Foundation: **Approved** (APR-002).
- Stage 1 — Discovery & Requirements: in progress. Problem discovery, role analysis,
  candidate workflows, a Draft SRS and Draft use cases with acceptance criteria are
  documented in [docs/product/](docs/product/), [docs/workflows/](docs/workflows/),
  [docs/requirements/](docs/requirements/), [docs/use-cases/](docs/use-cases/) and
  [SR-002](docs/stages/01-requirements/SR-002.md); exit is on hold pending Q-007,
  Q-012–Q-034 and an approved requirements baseline.
- Stages 2–8: not started.
- Application code and business logic: none. No implementation may begin before
  Stage 5 approval and a Stage 6 slice approval.

## Documentation

- `docs/process/` — workflow, rules, approvals, standards, review checklist.
- `docs/foundation/` — charter, glossary, assumptions, open questions.
- `docs/product/` — discovery, problem statement and role analysis (Draft); vision and goals approved as product direction (APR-004).
- `docs/workflows/` — candidate workflows, diagrams and role-permission matrix (approved as analysis under APR-005; no approved feature).
- `docs/requirements/` — SRS, requirements traceability and acceptance criteria (Draft; not an approved baseline).
- `docs/use-cases/` — use-case catalogue and traceability for all three roles plus SSLCommerz (Draft; not approved).
- `docs/decisions/` — ADRs, including the ten-rule supersession (ADR-0002) and the KPI supersession (ADR-0003).
- `docs/stages/` — stage reports and future stage folders.

Primary user roles supplied by the owner: Admin, Operator, Passenger. Detailed
permissions and business requirements are not defined and must not be invented.
