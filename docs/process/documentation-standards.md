# Documentation Standards

Status: **Approved** (D-005, Stage 0, APR-002). These rules implement Rule 7 and
Rule 8.

## Document lifecycle

`Draft` → `In review` → `Approved` → `Superseded`

- A new document starts as `Draft`.
- Only an approval recorded in the
  [approval protocol](approval-protocol.md#approval-log) may set `Approved`.
- Corrections to an approved document either update it with a new "Last reviewed"
  date and a change note, or supersede it with a new version. Never silently
  overwrite approved content that other documents cite.
- Retired documents remain in the [document register](../README.md#document-register)
  with status `Superseded` and a pointer to the replacement.

## File and identifier conventions

- Markdown (`.md`) for all documentation; English until Q-003 clarifies audience.
- Lowercase kebab-case filenames; directories lowercase kebab-case.
- ADRs: `ADR-NNNN-short-title.md`, numbered sequentially, never renumbered.
- Deliverable IDs: `D-NNN`, unique, assigned in the central index.
- Question IDs: `Q-NNN`; assumption IDs: `A-NNN`; approval IDs: `APR-NNN`.
- Every document begins with a short status line including its ID and, where
  relevant, the stage it belongs to.

## Required document header

```markdown
# Title

Status: Approved (D-NNN, Stage N, APR-NNN)
Canonical index: [docs/README.md](../README.md)
Last reviewed: YYYY-MM-DD
```

Templates may omit fields that do not apply (for example, the ADR template uses
its own status vocabulary).

## Single source of truth

The [canonical sources table](../README.md#canonical-sources-single-source-of-truth)
is authoritative. If a fact must be referenced elsewhere, link to the canonical
document instead of copying it. In particular:

- Do not restate stage gates outside `development-workflow.md`.
- Do not restate rule wording outside `AGENTS.md` / `engineering-rules.md`.
- Do not restate approvals outside the approval log.
- Do not redefine glossary terms in other documents.
- Do not duplicate requirements, contracts or decisions across stages; link to them.

When a fact is discovered in two places with different values, the canonical source
wins, and the other document must be corrected in the same change.

## Terminology

Use only terms from the [glossary](../foundation/glossary.md). When a new term is
needed, add it to the glossary before using it in another document. Product names
are spelled `RailwayGO`; workspace names are spelled exactly as in
[`AGENTS.md`](../../AGENTS.md) (for example `@railwaygo/shared`).

## Cross-linking

- Use relative Markdown links so documents work offline.
- Every link target created in a change must be added to the central index.
- Check for broken links before publishing (see the
  [consistency checklist](review-checklist.md)).
- Never use bare absolute filesystem paths in documentation.

## Change procedure

1. Identify the canonical owner of the fact being changed.
2. Check whether the document or decision is `Approved`. If it is, do **not** edit
   its substance in place: create a superseding ADR that links to the original,
   record a new approval in the
   [approval log](approval-protocol.md#approval-log), and update the register
   (Rule 8). Metadata-only corrections are allowed without supersession.
3. Update the canonical document first (or create the superseding ADR).
4. Propagate links or dependent updates in the same change.
5. Update status, "Last reviewed" date and the document register.
6. Add an assumption, question or ADR if the change rests on a new premise,
   ambiguity or decision (Rules 4–6).
7. Run the consistency checklist and record the result in the stage report.

## Consistency rules checklist (summary)

- [ ] IDs unique and registered
- [ ] Status and dates accurate
- [ ] Canonical source respected; no duplicated facts
- [ ] Glossary terms used consistently
- [ ] All links resolve
- [ ] Assumptions/questions/ADRs updated for new premises or decisions
- [ ] Central index updated in the same change
- [ ] No business requirement inferred without an owner source
- [ ] No approved decision silently overwritten; supersession recorded
- [ ] No application code or business logic added without approval
