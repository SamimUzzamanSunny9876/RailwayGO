# Review Checklist

Status: **Approved** (D-006, Stage 0, APR-002). Use this for every document
publication and for the mandatory previous-deliverable review at the start of a new
stage (Rule 10).

## A. Previous-deliverable review (required before a new stage)

- [ ] Identify every deliverable from the previous stage in the
      [document register](../README.md#document-register).
- [ ] Read each deliverable and link it in the stage report.
- [ ] Verify its status is `Approved`; if not, stop and request approval.
- [ ] Check that all conditions attached to its approval are resolved.
- [ ] Check that blocking [open questions](../foundation/open-questions.md) are
      answered.
- [ ] Check that [assumptions](../foundation/assumptions.md) used by the new stage
      are still valid.
- [ ] Record findings and their resolution in the stage report **before** starting
      the new stage's work.
- [ ] Outcome: `Pass` (may proceed) or `Hold` (must resolve first).

## B. Consistency review (required before publishing any document)

- [ ] Document has a unique ID registered in the
      [central index](../README.md#document-register).
- [ ] Status vocabulary matches
      [documentation standards](documentation-standards.md#document-lifecycle).
- [ ] "Last reviewed" date is current.
- [ ] All terms match the [glossary](../foundation/glossary.md).
- [ ] Facts that have a canonical source are linked, not duplicated.
- [ ] All relative links resolve.
- [ ] New premises added to the
      [assumptions register](../foundation/assumptions.md).
- [ ] New questions added to the
      [open questions register](../foundation/open-questions.md).
- [ ] New technical choices recorded as ADRs in the
      [decision log](../decisions/README.md).
- [ ] Stage overview and canonical-source table in the index are still accurate.
- [ ] Approval requirements identified; no unapproved implementation introduced.
- [ ] No business requirement was inferred without an owner source (Rule 5).
- [ ] No approved document or ADR was changed in substance without a superseding
      ADR, a new approval record and an index update (Rule 8).

## C. Stage exit review

- [ ] All stage deliverables exist and are registered.
- [ ] Every deliverable status is correct (`Approved` only with an approval record).
- [ ] Stage report completed with previous-deliverable review and outcomes.
- [ ] Open questions that block the next stage are answered or explicitly escalated.
- [ ] Assumptions and ADRs reflect what was decided.
- [ ] Approval request prepared for the decision named in the workflow.

## Review record

Record each review in the stage report with: reviewer, date, documents reviewed,
checklist outcome, findings, and resolution links. Do not record a review as passed
while a blocking finding is open.
