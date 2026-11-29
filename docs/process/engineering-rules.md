# Engineering Rules

Status: **Approved** (D-002, Stage 0, APR-002). Expanded form of the ten
project-wide rules in [`AGENTS.md`](../../AGENTS.md). The previous eight-rule set was
superseded by [ADR-0002](../decisions/ADR-0002-ten-rule-engineering-baseline.md).

## Rule 1 — Follow documentation-first development

**Requirement:** Written, reviewed and approved documentation precedes design and
implementation.

**Required behaviour:** Start with the [central index](../README.md); read the
[phase workflow](development-workflow.md); produce the phase's documents and stage
report before any downstream work. Documentation requested by the owner is permitted.

**Evidence:** Stage report links approved deliverables; no unsupported artifacts exist.

## Rule 2 — Execute phases sequentially

**Requirement:** Work in one phase at a time, in the defined order.

**Required behaviour:** Name the current phase in the stage report; do not begin
phase N+1 while phase N is open. "Phase" and "stage" are synonyms here.

**Evidence:** [Stage overview](../README.md#stage-overview) statuses match actual work.

## Rule 3 — Never skip phases without approval

**Requirement:** No phase may be skipped, merged or reordered by default.

**Required behaviour:** A waiver needs an approval record in the
[approval log](approval-protocol.md#approval-log) **and** an ADR that explains the
risk. Update the stage overview in the same change.

**Evidence:** Waiver links both an APR and an ADR.

## Rule 4 — Ask questions when requirements are ambiguous

**Requirement:** Ambiguity is surfaced, not resolved by assumption.

**Required behaviour:** Log the item in the
[open questions register](../foundation/open-questions.md), name the phase it
blocks, and ask the project owner when scope or design is affected.

**Evidence:** Questions have IDs, status and resolved answers or explicit deferrals.

## Rule 5 — Never invent business requirements

**Requirement:** Only owner-supplied business requirements may be used.

**Required behaviour:** Do not derive goals, business rationale, user needs or scope
from the product name, technology list or roles. The primary business outcome is
open as Q-009, so product vision and goals remain blocked. Record owner-supplied
facts in the registers and link to them.

**Evidence:** No business claim in documentation lacks an owner source.

## Rule 6 — Document assumptions and unresolved decisions

**Requirement:** Premises, questions and technical choices are all visible.

**Required behaviour:** Unverified premises →
[assumptions register](../foundation/assumptions.md); unresolved choices →
[open questions](../foundation/open-questions.md); technical choices → numbered
[ADR](../decisions/README.md).

**Evidence:** Stage reports list updated A-, Q- and ADR items.

## Rule 7 — Maintain documentation consistency

**Requirement:** Documentation must not contradict itself, duplicate facts or fall
out of the index.

**Required behaviour:** Use the [glossary](../foundation/glossary.md); respect the
single-source-of-truth table in [documentation standards](documentation-standards.md);
run the [consistency checklist](review-checklist.md); register every document in the
[central index](../README.md) in the same change that creates or retires it.

**Evidence:** Index validation passes; no unregistered document exists.

## Rule 8 — Never silently overwrite approved decisions

**Requirement:** Approved documents and ADRs are immutable in substance.

**Required behaviour:** To change an approved decision, create a superseding ADR
that links to the original, record a new approval in the
[approval log](approval-protocol.md#approval-log), update the document register and
retain the original for history. In-place edits of approved substance are forbidden;
only metadata corrections without semantic change are allowed.

**Evidence:** Every changed decision has a `Supersedes` link and a new APR.

## Rule 9 — Never implement application features or business logic without explicit approval

**Requirement:** No source code, schema, migration, infrastructure definition,
payment flow or behaviour-changing configuration may be written without explicit,
scoped, recorded approval.

**Required behaviour:** Stage 5 approves the plan and slice list; each Stage 6 slice
needs its own approval record. Silence is not approval. Requested documentation work
is allowed.

**Evidence:** Every implementation artifact traces to an APR; no code exists without one.

## Rule 10 — Review previous deliverables before starting another phase

**Requirement:** A phase begins only after the previous phase's deliverables have
been reviewed.

**Required behaviour:** Complete the
[previous-deliverable review](review-checklist.md#a-previous-deliverable-review-required-before-a-new-stage)
and record it in the [stage report](stage-report-template.md) **before** starting the
new phase. Unapproved or unreviewed prior work blocks entry.

**Evidence:** Stage report contains a "Previous deliverable review" section with a
Pass/Hold outcome.
