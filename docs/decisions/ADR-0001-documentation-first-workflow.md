# ADR-0001 — Documentation-first workflow and governance baseline

Status: **Accepted** — eight-rule engineering baseline superseded by ADR-0002
Stage: 0
Date: 2026-11-29
Decision owner: Project owner
Approval record: APR-002
Supersedes: none
Superseded by: [ADR-0002](ADR-0002-ten-rule-engineering-baseline.md) — rule set only;
  the nine-stage workflow in this ADR remains in force
Canonical index: [docs/README.md](../README.md)

> Historical note: the owner later replaced the eight-rule baseline with ten rules.
> The original context below is retained for audit history. See ADR-0002 for the
> current engineering rules.

## Context

The owner established RailwayGO as a TypeScript, npm-workspaces monorepo developed
documentation-first with OpenCode, and supplied eight engineering requirements.
At Stage 0 the repository contained only a one-line `README.md` and one commit; no
requirements, architecture, contracts, design or code existed.

Related questions: Q-001, Q-002, Q-003, Q-006, Q-008.

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| Adopt a nine-stage sequential workflow with approval gates and a central index | Enforces documentation-first and auditable approvals | More ceremony; stage model was initially unconfirmed |
| Use a lightweight informal checklist | Faster to start | Does not reliably enforce no skipped stages or no unapproved code |
| Begin implementation immediately | Fastest visible progress | Violates documentation-first and approval requirements |

## Decision

The project adopts a documentation-first, sequential workflow of nine stages
(0–8) as defined in [development workflow](../process/development-workflow.md).
Each stage has entry criteria, deliverables, an exit gate and an approval record.
Implementation is prohibited until Stage 5 is approved, and each Stage 6 slice
requires its own approval. Unverified premises and questions are tracked in
registers, technical choices in numbered ADRs, and all documents in the
[central index](../README.md). Stage waivers require an approval record and an ADR.

This ADR is Accepted under APR-002. Its eight-rule baseline was superseded by
ADR-0002; the workflow decisions remain in force.

## Consequences

### Positive

- Requirements, assumptions, decisions and approvals each have a canonical location.
- Missing information is visible and blocks the affected stage.
- No code can be produced accidentally before approval.

### Negative / costs

- Additional documentation maintenance is required for every change.
- The stage sequence may need refinement once requirements are known.

### Follow-up actions

- [x] Create the central index and register all Stage 0 documents.
- [x] Record assumptions, questions and approvals.
- [x] Record the ten-rule supersession in ADR-0002 (APR-002).
- [ ] Resolve Q-009 before Stage 1; decide the Node.js framework in Stage 2 (Q-011).

## References

- Questions: [Q-001, Q-002, Q-003, Q-006, Q-008](../foundation/open-questions.md)
- Assumptions: [A-001, A-003, A-008, A-009](../foundation/assumptions.md)
- Superseding ADR: [ADR-0002](ADR-0002-ten-rule-engineering-baseline.md)
