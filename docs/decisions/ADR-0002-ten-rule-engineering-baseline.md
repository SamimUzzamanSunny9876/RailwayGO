# ADR-0002 — Ten-rule engineering baseline replaces the eight-rule set

Status: **Accepted**
Stage: 0
Date: 2026-11-29
Decision owner: Project owner
Approval record: APR-002 (see [approval log](../process/approval-protocol.md#approval-log))
Supersedes: eight-rule engineering baseline in the previous `AGENTS.md` revision
  (recorded in [ADR-0001](ADR-0001-documentation-first-workflow.md))
Superseded by: none
Canonical index: [docs/README.md](../README.md)

## Context

Stage 0 originally established eight engineering rules. The owner later supplied a
revised ten-rule set together with additional specifications (Next.js, shadcn/ui,
Tailwind CSS, Node.js, REST, MongoDB, SSLCommerz and the Admin, Operator and
Passenger roles).

When asked whether the ten rules should replace or extend the eight, the owner chose
**replace entirely**. Rule 8 of the new set forbids silently overwriting approved
decisions, so the change must be recorded as an explicit supersession.

Related questions: Q-001, Q-006. Related approval: APR-002.

## Options considered

| Option | Advantages | Disadvantages |
| ------ | ---------- | ------------- |
| Replace the eight rules entirely with the ten owner-supplied rules | Matches the owner's choice; one authoritative rule set | Requires updating cross-references |
| Extend and reconcile into ten rules | Preserves older wording | Rejected by the owner; keeps superseded numbering |
| Keep both rule sets in parallel | Maximum history | Ambiguous authority; violates consistency rules |

## Decision

The ten owner-supplied rules in [`AGENTS.md`](../../AGENTS.md) are the sole
engineering baseline. The earlier eight-rule baseline is superseded but retained in
history through this ADR. The nine-stage workflow from ADR-0001 remains in force;
only its rule set is replaced. Rule numbering in all process documents refers to
the ten-rule list.

Mapping from the superseded set to the current set:

| Superseded rule | Current rule |
| --------------- | ------------ |
| 1 — Stage-by-stage workflow | 1 and 2 — Documentation-first development; sequential phases |
| 2 — No skipped stages / no assumed requirements | 3 and 5 — No skipping without approval; never invent business requirements |
| 3 — Ask when clarification needed | 4 — Ask questions when requirements are ambiguous |
| 4 — Document assumptions and decisions | 6 — Document assumptions and unresolved decisions |
| 5 — Maintain documentation consistency | 7 — Maintain documentation consistency (including the central index) |
| 6 — No features without approval | 9 — No features or business logic without explicit approval |
| 7 — Maintain a central documentation index | 7 — Covered as part of documentation consistency |
| 8 — Review previous deliverables | 10 — Review previous deliverables before starting another phase |
| — | 8 — Never silently overwrite approved decisions (new) |

## Consequences

### Positive

- A single, owner-approved rule set governs all phases.
- Explicit supersession satisfies Rule 8 and preserves audit history.
- New rules close gaps on invented business requirements and silent overwrites.

### Negative / costs

- References to old rule numbers were updated in the same change.
- The central-index requirement is no longer separately numbered; it is enforced
  under Rule 7 and the central index itself.

### Follow-up actions

- [x] Rewrite `AGENTS.md` and `docs/process/engineering-rules.md` with ten rules.
- [x] Update process documents and stage reports to Rule 10.
- [x] Record APR-002 and update the central index.
- [ ] In Stage 2, decide the Node.js web framework (Q-011) in a new ADR.

## References

- Owner engineering rules and specifications, 2026-11-29
- [ADR-0001](ADR-0001-documentation-first-workflow.md) — workflow baseline, partially superseded
- [Open questions](../foundation/open-questions.md): Q-001, Q-006, Q-011
- [Approval log](../process/approval-protocol.md#approval-log): APR-002
