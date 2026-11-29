# Approval Protocol

Status: **Approved** (D-004, Stage 0, APR-002). The approver is the **project owner**
(Q-001 answered 2026-11-29). Stage 0 is approved. APR-006 grants a **one-slice waiver**
of the Stage 1–5 entry gates for `SLICE-001` only; Stages 1–5 otherwise remain Draft/Hold
and no other implementation is authorized.

## What requires approval

| Artifact or action | Approver | Stage | Consequence without approval |
| ------------------ | -------- | ----- | ---------------------------- |
| Engineering rules and stage model | Project owner | 0 | Rules remain proposed; no stage 1 entry |
| Requirements baseline | Project owner | 1 | No architecture work |
| Architecture and ADRs | Project owner | 2 | No contract work |
| Contract/data baseline | Project owner | 3 | No UX work |
| UX baseline | Project owner | 4 | No delivery plan approval |
| Delivery plan and each slice | Project owner | 5 | **No code may be written** |
| Any implementation change beyond an approved slice | Project owner | 6 | Change must be reverted or separately approved |
| Release candidate and release | Project owner | 7–8 | No deployment |
| Stage waiver or stage reordering | Project owner | Any | Stage sequence unchanged |

Documentation explicitly requested by the owner is authorized by the request itself
and does not need a separate approval record.

## What counts as approval

An approval record must contain:

- **ID** — sequential, e.g. `APR-001`.
- **Date** — ISO 8601 date.
- **Approver** — name or role, matching the answer to Q-001.
- **Scope** — exact stage, slice or document IDs approved.
- **Decision** — `Approved`, `Rejected`, `Approved with conditions` (conditions listed).
- **Channel/link** — where the approval was expressed.
- **Evidence** — a direct quote or link; paraphrase alone is insufficient.

Explicit written approval is required. The following do **not** count:

- Silence, lack of objection, or a passed deadline.
- A general "go ahead" that does not identify the stage or slice.
- Approval by an agent or by a party not designated under Q-001.
- An approval that predates a material change to the approved artifact.

## Granularity of implementation approval

- Stage 5 approves the **plan and the slice list**, not a blank cheque for code.
- Each Stage 6 slice requires its own approval record naming the files/workspaces
  in scope and the acceptance criteria.
- Refactors, dependency changes and generated-file regeneration need approval if
  they exceed the approved slice scope.
- See Q-008 for confirmation of the expected approval granularity.

## Revocation, expiry and supersession

- An approval may be revoked by the designated approver; record a new row with
  decision `Revoked` referencing the original ID. Work in progress stops immediately.
- An approval expires when the approved artifact changes materially. Record a new
  approval; do not amend the original record.
- Conditions attached to an approval must be resolved before the exit gate.
- Under Rule 8, changing an approved decision requires a superseding ADR that links
  to the original, a new approval record and an index update. Silent in-place
  changes to approved substance are prohibited.

## Approval log

Six approval records exist. APR-001 is **superseded** by APR-003. APR-006 authorizes
`SLICE-001` only; it does not approve Stages 1–5 generally, a business feature, a
final requirement or a final permission.

| ID | Date | Approver | Scope | Decision | Channel/link | Evidence |
| -- | ---- | -------- | ----- | -------- | ------------ | -------- |
| APR-001 | 2026-11-29 | Project owner | Product documentation scope: omit the Success metrics (KPIs) section | Approved | OpenCode session answer, 2026-11-29 | "Omit the entire KPI section" (owner clarification of "keep it out of scope") |
| APR-002 | 2026-11-29 | Project owner | Stage 0 baseline: D-000–D-018 and SR-001; acceptance of ADR-0001 and the nine-stage workflow; acceptance of the ten-rule replacement in ADR-0002 | Approved | OpenCode session answer, 2026-11-29 | "Approve now" (owner answer to Stage 0 approval question) |
| APR-003 | 2026-11-29 | Project owner | Reverse the APR-001 KPI omission; require measurable success metrics (definitions only, targets TBD) in product documents | Approved — supersedes APR-001 | OpenCode session answer, 2026-11-29 | "Supersede APR-001, include KPIs (Recommended)" |
| APR-004 | 2026-11-29 | Project owner | D-022 Product vision and D-023 Product goals as the Stage 1 product-direction baseline; KPI baselines/targets remain TBD | Approved | OpenCode session answer, 2026-11-29 | "Approve both drafts (Recommended)" |
| APR-005 | 2026-11-29 | Project owner | D-027–D-031 as Stage 1 candidate workflow analysis only; no workflow, permission, feature or requirement approved | Approved — analysis only | OpenCode session answer, 2026-11-29 | "Approve analysis drafts (Recommended)" |
| APR-006 | 2026-11-29 | Project owner | `SLICE-001` in [SR-007](../stages/06-implementation/SR-007.md#5-proposed-slice-slice-001), acceptance of [ADR-0012](../decisions/ADR-0012-initial-monorepo-scaffolding.md), and a one-slice waiver of Stages 1–5 entry gates for this scaffold only; answers Q-002, Q-008 and Q-011 for this slice | Approved with conditions: exact `SLICE-001` file/workspace scope and `AC-S-01`–`AC-S-12`; npm only; no business feature, MongoDB model, payment integration, extra app/package or real secret; existing approved documentation preserved | OpenCode session owner answer and repeated scaffolding request, 2026-11-29 | "Yes — record approval, then implement (Recommended)" and "Complete only the initial project setup. Do not start feature development." |

## Requesting approval

A request must include: stage or slice ID, link to the deliverable(s), link to the
completed [stage report](stage-report-template.md), open questions affecting the
decision, and the exact decision being requested. Submit the request to the
project owner.
