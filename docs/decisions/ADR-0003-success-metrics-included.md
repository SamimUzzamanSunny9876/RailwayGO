# ADR-0003 — Include measurable success metrics in product documents

Status: **Accepted**
Stage: 1
Date: 2026-11-29
Decision owner: Project owner
Approval record: APR-003 (see [approval log](../process/approval-protocol.md#approval-log))
Supersedes: the KPI-omission decision recorded in Q-010 / APR-001 (an approval
  decision, not a previous ADR)
Superseded by: none
Canonical index: [docs/README.md](../README.md)

## Context

The original product-documentation request asked for KPIs. The owner then answered
Q-010 with "Omit the entire KPI section", recorded as APR-001. The current request asks
for measurable success metrics. Under Rule 8, an approved decision may not be silently
reversed; a supersession with an approval record, an ADR and an index update is
required.

The owner explicitly chose **"Supersede APR-001, include KPIs"** on 2026-11-29. No
measured baseline exists because Q-012 (evidence for the confirmed queue pain point)
remains open, so the owner separately chose **metric definitions only, with no numeric
targets**.

Related questions: Q-010, Q-012, Q-020. Related approval: APR-003.

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| Supersede APR-001 and include KPI definitions | Honours the owner's current request; explicit audit trail; respects Rule 8 | Requires a new approval record and register updates |
| Keep APR-001 and omit KPIs | Preserves the older decision | Contradicts the owner's current request; cannot satisfy "measurable metrics" |
| Add KPIs without supersession | Fastest | Silently overwrites an approved decision; violates Rule 8 |

## Decision

APR-001 is **superseded** by APR-003. Product documents must include a Success
metrics (KPI) section. Because no measured baseline exists, the initial KPIs are
**definitions only**: name, formula, linked objective, evidence/data-source status and
blockers. Numeric baselines and targets are marked `TBD` and may not be invented.
APR-001 is retained in the approval log for history; its text is not rewritten.

The KPI definitions are recorded in
[product-goals.md](../product/product-goals.md). No measurement tooling, telemetry or
data-collection capability is approved by this ADR.

## Consequences

### Positive

- The owner's current request is satisfied without violating the supersession rule.
- Metrics are measurable in definition while avoiding fabricated baselines.
- History is preserved: APR-001 and Q-010 show both the original and current decisions.

### Negative / costs

- KPI targets cannot be set until a baseline is available (Q-012, Q-020).
- Two additional register rows, one approval row and one ADR row were required.

### Follow-up actions

- [x] Record APR-003 in the approval log.
- [x] Mark Q-010 as Superseded and add Q-020 for baselines/data sources.
- [x] Include KPI definitions in `docs/product/product-goals.md`.
- [ ] Supply or approve baselines and numeric targets before treating KPIs as targets.

## References

- [Approval log](../process/approval-protocol.md#approval-log): APR-001, APR-003
- [Open questions](../foundation/open-questions.md): Q-010, Q-012, Q-020
- [Product goals](../product/product-goals.md) — KPI definitions
