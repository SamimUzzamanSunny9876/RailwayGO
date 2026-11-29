# Decision Log

Status: **Approved** (D-012, Stage 0, APR-002).
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

Canonical index of technical and process decisions. Every decision uses a numbered
ADR from the [template](ADR-template.md). ADRs are never renumbered or deleted; a
changed decision is superseded by a new ADR that links to the old one (Rule 8).

## ADR index

| ADR | Title | Status | Stage | Superseded by | Approval |
| --- | ----- | ------ | ----- | ------------- | -------- |
| [ADR-0001](ADR-0001-documentation-first-workflow.md) | Documentation-first workflow and governance baseline | Accepted (eight-rule baseline superseded) | 0 | ADR-0002 (rule set only) | APR-002 |
| [ADR-0002](ADR-0002-ten-rule-engineering-baseline.md) | Ten-rule engineering baseline replaces the eight-rule set | Accepted | 0 | — | APR-002 |
| [ADR-0003](ADR-0003-success-metrics-included.md) | Include measurable success metrics in product documents | Accepted | 1 | — | APR-003 (supersedes APR-001) |

## Status vocabulary

- **Proposed** — written but not approved; may not be used as a gate.
- **Accepted** — explicitly approved and recorded in the
  [approval log](../process/approval-protocol.md#approval-log).
- **Superseded** — replaced by a later ADR; kept for history.
- **Rejected** — considered and declined; kept to prevent re-litigation.

## When an ADR is required

- Choosing or changing the monorepo structure or workspace boundaries.
- Choosing the Node.js REST framework, authentication, database or deployment approach.
- Choosing contract, error or data-modelling conventions.
- Defining or changing the stage workflow, waivers or approval granularity.
- Replacing an engineering rule baseline.
- Reversing or superseding a product-documentation scope decision (APR-001 → ADR-0003).
- Any decision that reverses or materially changes an earlier ADR.

## ADR procedure

1. Copy the [ADR template](ADR-template.md) to `ADR-NNNN-short-title.md`.
2. Fill context, options, decision and consequences; link affected requirements or
   questions. Do not invent business requirements (Rule 5).
3. Set status to `Proposed` and add the row to the index above.
4. Obtain an approval record per the
   [approval protocol](../process/approval-protocol.md), then set status `Accepted`.
5. Update the central index and affected documents in the same change.
6. If replacing an approved decision, link the original via `Supersedes` and retain
   it for history (Rule 8).
