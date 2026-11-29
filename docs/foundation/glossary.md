# Glossary

Status: **Approved** (D-009, Stage 0, APR-002).
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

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

## Change note

Terms for Stage 1 workflow analysis were added on 2026-11-29. No existing term meaning
was changed.
