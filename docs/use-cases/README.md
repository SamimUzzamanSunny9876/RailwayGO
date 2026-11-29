# Use Cases

Status: **Draft** (D-034, Stage 1). This folder holds the Stage 1 use-case catalogue
derived from the Draft [SRS](../requirements/srs.md),
[requirements traceability](../requirements/requirements-traceability.md),
[acceptance criteria](../requirements/acceptance-criteria.md) and the
[use-case traceability](use-case-traceability.md) matrix.

Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose

Turn the confirmed passenger capabilities and the candidate Admin/Operator and
SSLCommerz analysis into structured, reviewable use cases with testable
Given-When-Then acceptance criteria. This folder is analysis only: no use case,
flow, duty, permission or acceptance criterion is approved for implementation.

## 2. Catalogue

| ID | Document | Scope | Status |
| -- | -------- | ----- | ------ |
| D-035 | [Passenger use cases](passenger-use-cases.md) | 15 use cases (UC-P-01–UC-P-15) | Draft — confirmed capabilities plus Candidate/Deferred detail |
| D-036 | [Operator use cases](operator-use-cases.md) | 11 use cases (UC-O-01–UC-O-11) | Draft — all Candidate; no duty confirmed |
| D-037 | [Admin use cases](admin-use-cases.md) | 10 use cases (UC-A-01–UC-A-10) | Draft — all Candidate; no duty confirmed |
| D-038 | [Integration use cases](integration-use-cases.md) | 4 use cases (UC-S-01–UC-S-04) | Draft — all Candidate; gateway rules open |
| D-039 | [Use-case traceability](use-case-traceability.md) | Requirements → workflows → use cases → criteria | Draft — not an approved baseline |
| D-040 | [Acceptance criteria](../requirements/acceptance-criteria.md) | 84 Given-When-Then criteria | Draft — not an approved baseline |

## 3. Coverage summary

- 40 use cases across Passenger, Operator, Admin and the SSLCommerz integration actor.
- 84 acceptance criteria; each is `Testable`, `Blocked — Q-xxx` or
  `Not use-case-testable`.
- 14 missing scenarios (MS-01–MS-14) are recorded in
  [use-case traceability](use-case-traceability.md#5-missing-scenarios) rather than
  being assumed or invented.
- Emphasised areas: authentication and authorization (UC-P-01–UC-P-03, UC-O-01,
  UC-A-01), train search and seat availability (UC-P-04–UC-P-07), booking and
  confirmation (UC-P-08–UC-P-09, UC-P-11), SSLCommerz verification
  (UC-P-10–UC-P-12, UC-S-01–UC-S-04), cancellation (UC-P-14–UC-P-15), and
  administrative and operator operations (UC-A-01–UC-A-10, UC-O-01–UC-O-11).

## 4. Status rules

- `Testable` criteria exercise candidate behaviour only; they do not approve a feature.
- `Blocked — Q-xxx` criteria are placeholders awaiting an owner answer.
- Candidate workflow analysis was approved as analysis only under APR-005; the Draft
  SRS (D-032) and traceability (D-033) are not an approved requirements baseline.
- No business rule, fee, window, permission, hold rule or settlement rule was invented.

## 5. Approval request

The project owner is asked to:

1. Answer the blocking questions Q-007, Q-012–Q-034 (in particular Q-030–Q-034 raised
   during SRS drafting and the missing scenarios MS-01–MS-14).
2. Approve or explicitly defer D-019–D-021, D-025–D-026, D-032–D-040 as Stage 1
   analysis. Approval of the use cases and criteria as **analysis only** does not
   approve any feature, permission or requirement.
3. Approve a Stage 1 requirements baseline only after the blocking questions are
   resolved; until then Stage 1 exit remains **Hold**.

No implementation, schema, migration, infrastructure or configuration may be produced
without Stage 5 approval and a separate Stage 6 slice approval.
