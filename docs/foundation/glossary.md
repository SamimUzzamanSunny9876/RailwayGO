# Glossary

Status: **Approved** (D-009, Stage 0, APR-002).
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-12-05

This is the canonical source for term meanings. Add a term here before using it
elsewhere.

| Term | Meaning |
| ---- | ------- |
| **RailwayGO** | The full-stack railway ticket booking application under development here. |
| **Agent** | An AI or human contributor operating under [`AGENTS.md`](../../AGENTS.md). |
| **Stage / Phase** | A sequential phase of work with entry criteria, deliverables, exit gate and approval requirement. The two words are synonyms. |
| **Entry gate** | Conditions that must be met before a stage begins, including review of prior deliverables. |
| **Exit gate** | Conditions that must be met before a stage is considered complete. |
| **Stage waiver** | An explicitly approved exception that skips, merges or reorders stages; requires an approval record and an ADR. |
| **Stage report** | Record of a completed stage, including the mandatory prior-deliverable review. |
| **Deliverable** | A document or artifact with an ID, status and review date in the [document register](../README.md#document-register). |
| **Approval** | An explicit, recorded decision by the project owner; see the [approval protocol](../process/approval-protocol.md). Silence is not approval. |
| **Approved decision** | A document or ADR with an approval record; it may be changed only by supersession. |
| **Approver** | The project owner, designated under Q-001. |
| **Slice** | A vertical, independently approvable unit of implementation defined in Stage 5. |
| **Feature / Business logic** | Any user-facing capability, API behaviour, data model, payment flow or rule that changes application behaviour. |
| **Application code** | Source files, generated source, database migrations, infrastructure definitions or executable configuration under the planned workspaces. |
| **Assumption** | An unverified premise in the [assumptions register](assumptions.md); never treated as a confirmed requirement. |
| **Open question** | An unanswered item in the [open questions register](open-questions.md), including the stage it blocks. |
| **ADR** | Architecture Decision Record: a numbered [decision document](../decisions/README.md) recording a choice, context and consequences. |
| **Canonical source** | The single document authoritative for a fact; other documents link rather than duplicate it. |
| **Supersession** | The explicit replacement of an approved decision by a new ADR and approval record, with the original retained for history. |
| **Business requirement** | A goal, scope item or rule supplied by the project owner; never inferred from a product name or technology list. |
| **Workspace** | A package or app in the npm workspaces monorepo; planned layout is in [`AGENTS.md`](../../AGENTS.md). |
| **Contract** | A shared data shape or interface agreed in Stage 3, intended for `packages/contracts` if that layout is approved. |
| **Documentation-first** | Working mode in which written, reviewed and approved documents precede implementation. |
| **REST** | Owner-specified API style; concrete framework and conventions are a Stage 2 decision. |
| **MongoDB** | Owner-specified database. |
| **SSLCommerz** | Owner-specified payment gateway. |
| **Next.js** | Owner-specified frontend framework. |
| **shadcn/ui** | Owner-specified UI component library; workspace placement is a Stage 2 decision. |
| **Tailwind CSS** | Owner-specified styling approach; workspace placement is a Stage 2 decision. |
| **Admin** | Primary user role supplied by the owner. Permissions are undefined and must not be invented. |
| **Operator** | Primary user role supplied by the owner. Permissions are undefined and must not be invented. |
| **Passenger** | Primary user role supplied by the owner; first-release user identified in Q-003. |
| **Candidate workflow** | A proposed workflow investigated for clarity; not an approved feature or requirement until explicitly approved. |
| **System actor** | A human role or external system that interacts with RailwayGO; see [stakeholder analysis](../product/stakeholder-analysis.md). |
| **Precondition** | A condition assumed to exist before a workflow starts. |
| **Postcondition** | A state assumed to exist after a workflow ends. |
| **Hand-off** | A candidate transfer of work or information between roles; not confirmed unless recorded as an owner decision. |
| **Seat hold** | A candidate temporary seat state before final confirmation; hold duration and confirmation rules are unconfirmed (Q-025). |
| **Permission (candidate)** | A proposed access right documented for clarification; not a final permission grant (Q-021, Q-029). |
| **MVP (minimum viable product)** | The proposed first-release scope band defined in [mvp-scope.md](../product/mvp-scope.md#5-proposed-release-bands). A band label only; it does not approve any feature. |
| **Post-MVP** | The proposed scope band after MVP in [mvp-scope.md](../product/mvp-scope.md#5-proposed-release-bands); not committed and not approved. |
| **Future Enhancement** | The proposed scope band retained for visibility only; no first-release commitment and no approved roadmap (Q-019). |
| **MoSCoW** | The prioritization vocabulary used in [feature-prioritization.md](../product/feature-prioritization.md): Must Have, Should Have, Could Have and Won't Have. Proposed labels only. |
| **Must Have / Should Have / Could Have / Won't Have** | MoSCoW labels in [D-042](../product/feature-prioritization.md#5-moscow-summary). They are proposals awaiting owner approval and never remove an approved requirement. |
| **In scope / Out of scope** | Proposed release-band membership in [mvp-scope.md](../product/mvp-scope.md#7-in-scope-features-proposed-mvp). "Out of scope" means not in the named band, not deleted from documentation. |
| **Feature dependency** | A prerequisite, question or decision that must be resolved before a feature can be accepted; canonical register in [D-042 §4](../product/feature-prioritization.md#4-feature-dependencies). |
| **Technical constraint** | An owner-supplied or governance constraint on implementation; canonical source is [SRS §8](../requirements/srs.md#8-system-constraints). |
| **Business constraint** | A rule, gap or unresolved business decision that limits scope; canonical source is [SRS §3](../requirements/srs.md#3-business-requirements). |
| **External integration requirement** | A required interaction with an external system; the confirmed integration is SSLCommerz ([SRS §7](../requirements/srs.md#7-external-integrations)). |
| **MVP release criteria** | The proposed conditions that must be met before an MVP is accepted; defined in [D-041 §10](../product/mvp-scope.md#10-mvp-release-criteria). |
| **Architecture baseline** | A set of architecture documents and ADRs explicitly approved in Stage 2; none exists yet. |
| **Modular monolith** | One deployable backend divided into modules with explicit interfaces; proposed in [ADR-0005](../decisions/ADR-0005-modular-monolith-application-pattern.md). |
| **Container (architecture)** | A runtime or deployment unit, not necessarily a Docker container; see [container diagram](../architecture/container-diagram.md). |
| **Backend-for-frontend (BFF)** | A thin server-side layer in the web app that adapts browser requests to the REST API; proposed in [ADR-0006](../decisions/ADR-0006-frontend-architecture.md). |
| **RBAC** | Role-based access control: decisions from roles, permissions and resource scope; proposed in [ADR-0008](../decisions/ADR-0008-rbac-and-operational-scope.md). |
| **Operational scope** | The proposed set of resources an Operator may access; dimensions are unresolved (Q-036) and no scope is granted. |
| **Scope predicate** | A server-side condition applied to queries and mutations so an Operator cannot reach resources outside an assigned scope. |
| **Idempotency key** | A stable identifier that prevents the same initiation or callback from causing duplicate side effects; proposed in [ADR-0009](../decisions/ADR-0009-sslcommerz-payment-module.md); exact rule remains under Q-034. |
| **IPN** | Instant Payment Notification: a gateway callback to the backend; untrusted until verified (Q-034). |
| **Correlation ID** | An identifier propagated across web, API and payment callback logs to connect one request or flow. |
| **Problem Details** | The proposed structured error-response convention; candidate fields are in [API specification](../api/api-specification.md#42-error-envelope-proposed) and [OpenAPI](../api/openapi.yaml), not an approved error catalogue. |
| **Repository pattern** | A module-owned data-access interface that isolates MongoDB details from application logic; proposed in [ADR-0010](../decisions/ADR-0010-mongodb-data-access.md). |
| **Transaction boundary** | The point where multiple MongoDB document changes are committed together; rules are proposed, not approved. |
| **Observability** | Structured logs, health signals and metric hooks used to understand runtime behaviour; no provider or target is approved (Q-007, Q-038). |
| **User journey** | A proposed sequence of steps a role takes to reach an outcome; Stage 4 register in [user journeys](../design/user-journeys.md). |
| **Information architecture (IA)** | The proposed grouping and labelling of content areas and navigation; see [information architecture](../design/information-architecture.md). |
| **Page inventory** | The canonical Stage 4 register of screen IDs (`SCR-`) and their status; see [page inventory](../design/page-inventory.md). |
| **Dashboard** | A role-specific landing layout; passenger, Operator and Admin layouts are proposals, and staff layouts grant no duty (A-051). |
| **Wireframe** | A low-fidelity, grayscale layout annotation; not visual design or an approved screen. |
| **High-fidelity design** | A detailed visual design candidate for Figma; candidates are listed in [wireframe requirements](../design/wireframe-requirements.md#8-high-fidelity-figma-candidates), no file is produced. |
| **Design system** | The proposed token, theme, component-layering and content foundations; see [design system](../design/design-system.md). |
| **Design token** | A named semantic value (for example `primary`, `border`, `focus`) consumed by shadcn/ui and Tailwind CSS; concrete values are unapproved (Q-004). |
| **Responsive design** | Layout behaviour across viewport sizes; breakpoints and target sizes are unresolved (Q-040). |
| **Breakpoint** | The viewport threshold at which a layout changes; no numeric value is asserted (Q-040). |
| **UI state** | A loading, empty, error, pending or outcome treatment required for a screen; canonical catalogue in [wireframe requirements](../design/wireframe-requirements.md#7-state-catalogue). |
| **Skeleton** | A loading placeholder that mirrors the final layout; a shadcn/ui pattern proposed for ST-01. |
| **Toast** | A transient UI confirmation; never the authoritative source of payment or booking state. |
| **Focus indicator** | A visible token-driven cue showing keyboard focus; required by DS-A-02. |
| **Figma handoff** | The annotated specification expected with a future high-fidelity design; no Figma file is produced in Stage 4 analysis. |
| **Product roadmap** | A relative grouping of proposed delivery themes and outcomes; see [roadmap](../planning/roadmap.md). No date is implied. |
| **Release milestone** | An ordinal dependency checkpoint (M-xx), not a calendar deadline; see [milestones](../planning/milestones.md). |
| **Epic** | A grouping of related user stories around a role or shared module; canonical register in [epics](../planning/epics.md). |
| **User story** | A proposed capability statement from a role perspective, linked to requirements and criteria; register in [user stories](../planning/user-stories.md). |
| **Technical task** | A concrete engineering unit of work with ID, priority, requirements, criteria, dependencies, effort and category; register in [backlog](../planning/backlog.md). |
| **Subtask** | A first-level breakdown of a task; it inherits the parent's source status and approval needs. |
| **Backlog** | The ordered register of proposed tasks and subtasks; ordering follows dependencies, not dates. |
| **Sprint slot** | An ordinal planning label (S-xx) for dependency order; no length, capacity or commitment is assumed (Q-043). |
| **Sprint goal** | A measurable outcome for a sprint slot, with evidence named in advance; not a date or percentage complete. |
| **Critical path** | The longest dependency chain of milestones; in this plan M-00 → M-01 → M-02 → M-03 → M-04 → M-05. |
| **Implementation category** | The discipline label for a task (`SHARED`, `BACKEND`, `FRONTEND`, `INTEGRATION`, `QA`, `DOC`, `GATE`). |
| **Effort estimate** | A relative T-shirt size (XS–XL) only; no hours, person-days or velocity are implied. |
| **Definition of Ready (DoR)** | The entry gate for a task or slice; see [DoR](../planning/definition-of-ready.md). |
| **Definition of Done (DoD)** | The exit gate for a task or slice; see [DoD](../planning/definition-of-done.md). |
| **Slice approval** | A separate owner approval naming the files/workspaces and criteria for an implementation slice (Q-008). |
| **Implementation slice request** | A Draft proposal defining a slice's exact scope, criteria and dependencies before an APR exists; see [SR-007](../stages/06-implementation/SR-007.md#5-proposed-slice-slice-001). |
| **Owner input** | A preference or constraint expressed by the project owner; it is recorded but is not an approval record or accepted ADR until formally accepted. |
| **One-slice waiver** | A recorded approval (APR-006) that waives stage entry gates for exactly one named slice; it does not approve earlier stages or later work. |
| **Progress tracking** | Status, evidence and dependency reporting by task, sprint goal and milestone without velocity or burn-down. |
| **Risk** | A preliminary condition that could affect booking, payment, access, data or availability outcomes; canonical register in [risk register](../quality/risk-register.md). |
| **Probability (risk)** | A qualitative exposure rating (`Unlikely`, `Possible`, `Likely`), not a measured frequency. |
| **Impact (risk)** | A qualitative consequence rating (`Minor`, `Major`, `Critical`). |
| **Severity (risk)** | The result of combining probability and impact; no numeric score or accepted appetite is implied. |
| **Mitigation** | A proposed action to reduce the likelihood or effect of a risk; it is not approved until recorded. |
| **Contingency** | A proposed response if a risk is realized; it does not authorize a production action. |
| **Test strategy** | The planned framework for verification across approved slices; see [testing strategy](../quality/testing-strategy.md). No execution is implied. |
| **Test level** | A category of verification (unit, integration, API, end-to-end, database, security, performance or accessibility). |
| **SSLCommerz sandbox** | A labelled test environment using owner-supplied test credentials only; never real payment credentials. |
| **Mocked gateway** | A deterministic test double used by default for automated payment tests; it does not define SSLCommerz behaviour. |
| **Schema validation** | Proposed MongoDB `$jsonSchema` constraints for candidate collections; no schema is approved (D-084). |
| **Duplicate IPN** | A repeated or concurrent gateway notification that must not apply a second state change. |
| **Defect severity** | A qualitative handling class (`Blocker`, `High`, `Medium`, `Low`) used in the [testing strategy](../quality/testing-strategy.md#12-defect-management-and-exit-criteria). |
| **MongoDB aggregate** | A candidate cluster of related documents owned by one module; see [data model](../database/data-model.md). No schema is approved. |
| **Embedded snapshot** | A bounded immutable copy of selected facts stored inside a booking to preserve history; not an authoritative master record. |
| **Read model** | A query-oriented projection that may be rebuilt from an approved source; no official inventory source is assumed (Q-014). |
| **ER diagram** | A logical view of document entities and references; it does not assert relational foreign keys. |
| **OpenAPI document** | A machine-readable REST contract draft ([openapi.yaml](../api/openapi.yaml)); it is not an approved contract. |
| **Conditional update** | A write guarded by expected state or version so a stale or concurrent request cannot silently overwrite state. |
| **Unique index** | A MongoDB index proposed as an integrity control for references, idempotency keys or gateway references; creation is not approved. |
| **Draft data/API analysis** | Stage 3 preparatory documentation produced at the owner's request; it does not approve a schema, endpoint, permission or implementation. |
| **Design prompt** | A reusable, copyable instruction for Draft design exploration or handoff; it is guidance only and does not approve a screen, asset, permission or implementation (D-092). |

## Change note

Terms for Stage 1 workflow analysis were added on 2026-11-29. Scope-classification
terms were added on 2026-11-29 for D-041/D-042. Architecture terms were added on
2026-11-29 for D-043–D-058. Design terms were added on 2026-11-29 for D-059–D-065.
Planning terms were added on 2026-11-29 for D-066–D-074. Quality, risk and payment-test
terms were added on 2026-11-29 for D-075–D-079. Approval-documentation terms were added
on 2026-11-29 for D-080/D-081. `One-slice waiver` was added for APR-006. Data/API terms
were added on 2026-12-01 for D-082–D-091, and the duplicate `Idempotency key` entry was
consolidated. The `Design prompt` term was added on 2026-12-05 for D-092. No other
existing term meaning was changed.
