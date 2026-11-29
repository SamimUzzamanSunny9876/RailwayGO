# Acceptance Criteria

Status: **Draft** (D-040, Stage 1). Companion to the [SRS](srs.md),
[use cases](../use-cases/README.md) and
[requirements traceability](../requirements/requirements-traceability.md).
Not an approved requirements baseline.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## How to read this document

Every criterion uses Given-When-Then. `Testable` means the steps are executable as
written, but it does **not** approve the behaviour under test — most use cases are
candidate analysis under APR-005. `Blocked — Q-xxx` means the criterion cannot be
executed or completed until the named question is answered; those rows are placeholders,
not commitments. No numeric target, fee, window or policy is asserted.

Status legend: `Testable` · `Blocked — Q-xxx` · `Not use-case-testable` (governance
constraint verified by documentation review).

---

## 1. Passenger acceptance criteria

| AC ID | UC ID | Scenario | Given | When | Then | Status |
| ----- | ----- | -------- | ----- | ---- | ---- | ------ |
| AC-P-01-01 | UC-P-01 | Registration fields defined | A registered account model is in scope | The owner answers Q-031 with required fields and credential policy | The registration form and its validation rules can be specified | Blocked — Q-031 |
| AC-P-01-02 | UC-P-01 | Guest alternative offered | A passenger is at the account entry point | The passenger chooses guest booking | The system opens the candidate booking flow without creating an account | Testable |
| AC-P-02-01 | UC-P-02 | Registered sign-in | A registered account exists with confirmed credential policy | The passenger submits valid credentials | The system establishes a candidate passenger session | Blocked — Q-031 |
| AC-P-02-02 | UC-P-02 | Invalid credentials | A candidate passenger session does not exist | The passenger submits invalid credentials | The system shows a candidate failure state and creates no session | Testable |
| AC-P-03-01 | UC-P-03 | Guest entry | The guest booking model is in scope | The passenger chooses to continue as guest | The system opens the candidate booking flow with no account created | Testable |
| AC-P-03-02 | UC-P-03 | Required guest details | Guest booking is in scope | The system asks for guest details | The required fields are exactly those confirmed by the owner | Blocked — Q-030 |
| AC-P-04-01 | UC-P-04 | Search returns results | Search criteria and a journey source are confirmed | The passenger submits valid criteria | The system returns matching candidate journey results | Blocked — Q-013, Q-014, Q-033 |
| AC-P-04-02 | UC-P-04 | No results | A passenger is on the candidate search form | The submitted criteria match no candidate journey | The system shows a candidate empty state | Testable |
| AC-P-04-03 | UC-P-04 | Invalid criterion | Validation rules are confirmed | The passenger submits an invalid criterion | The system shows candidate validation feedback | Blocked — Q-033 |
| AC-P-05-01 | UC-P-05 | Availability displayed | A candidate journey is selected and a state source is confirmed | The passenger requests availability | The system displays the candidate seat availability state | Blocked — Q-014, Q-025 |
| AC-P-05-02 | UC-P-05 | Availability unavailable | Availability state cannot be retrieved | The system attempts to display availability | The system shows a candidate unavailable state | Testable |
| AC-P-06-01 | UC-P-06 | Seat selection recorded | A candidate available seat is shown | The passenger selects that seat | The system records the candidate selection in the booking | Testable |
| AC-P-06-02 | UC-P-06 | Seat no longer available | A candidate seat state has changed | The passenger selects the stale seat | The system shows a candidate unavailable state | Blocked — Q-014, Q-025 |
| AC-P-06-03 | UC-P-06 | Hold expiry | A hold rule is confirmed | The hold period elapses before confirmation | The system applies the confirmed expiry rule | Blocked — Q-025 |
| AC-P-07-01 | UC-P-07 | Selected state visible | A candidate seat is selected | The passenger opens the review state | The system displays the selected-seat state before confirmation | Testable |
| AC-P-07-02 | UC-P-07 | Selected state mismatch | The selected state changed elsewhere | The passenger reviews the selection | The system shows a candidate mismatch state | Blocked — Q-014, Q-025 |
| AC-P-08-01 | UC-P-08 | Passenger details accepted | Required passenger fields are confirmed | The passenger submits complete valid details | The system passes candidate details to booking creation | Blocked — Q-030, Q-031 |
| AC-P-08-02 | UC-P-08 | Invalid detail | Validation rules are confirmed | The passenger submits an invalid detail | The system shows candidate validation feedback | Blocked — Q-030, Q-031 |
| AC-P-09-01 | UC-P-09 | Booking created | Journey, seat and passenger details are present | The passenger submits the candidate booking | The system creates a candidate booking record | Testable |
| AC-P-09-02 | UC-P-09 | Registered linkage | A guest booking and a later registration exist | The passenger registers | The system applies the confirmed linking rule | Blocked — Q-032 |
| AC-P-09-03 | UC-P-09 | Persistence failure | Booking creation is attempted | Persistence fails | The system shows a candidate failure state and does not claim success | Testable |
| AC-P-10-01 | UC-P-10 | Gateway hand-off | A candidate booking exists | The passenger selects payment | The system initiates the SSLCommerz candidate session | Testable |
| AC-P-10-02 | UC-P-10 | Payment method | A payment method is approved | The passenger opens the gateway view | The system offers only approved methods | Blocked — Q-017 |
| AC-P-10-03 | UC-P-10 | Gateway unreachable | A payment session is requested | The gateway cannot be reached | The system shows a candidate failure state | Testable |
| AC-P-11-01 | UC-P-11 | Success outcome handled | A verified success outcome is received | The system processes the outcome | The booking and payment candidate states are updated under the confirmed rule | Blocked — Q-027, Q-034 |
| AC-P-11-02 | UC-P-11 | Booking update fails | A success outcome is recorded | The booking state update fails | The system shows a candidate inconsistency state | Blocked — Q-027 |
| AC-P-12-01 | UC-P-12 | Failed outcome represented | A failed outcome is received | The system processes the outcome | The system shows the candidate failed state | Blocked — Q-027 |
| AC-P-12-02 | UC-P-12 | Pending outcome resolution | A pending outcome is received | The outcome is later resolved | The system applies the confirmed resolution rule | Blocked — Q-027, Q-034 |
| AC-P-12-03 | UC-P-12 | Unrecognised outcome | An unknown outcome value is received | The system processes the value | The system shows a candidate error state | Testable |
| AC-P-13-01 | UC-P-13 | Booking viewed | A candidate booking exists | The passenger opens the booking view | The system displays candidate booking detail | Testable |
| AC-P-13-02 | UC-P-13 | Guest retrieval | A guest booking exists | A guest requests the booking | The system applies the confirmed retrieval rule | Blocked — Q-021, Q-030 |
| AC-P-14-01 | UC-P-14 | Cancellation applied | Cancellation effects are confirmed | The passenger confirms cancellation | The system applies the confirmed state, fee and eligibility rules | Blocked — Q-026 |
| AC-P-14-02 | UC-P-14 | Cancellation declined | A candidate consequence review is shown | The passenger declines | The booking state is unchanged | Testable |
| AC-P-15-01 | UC-P-15 | Refund state viewed | Refund support is confirmed | The passenger opens the refund view | The system displays the candidate refund state | Blocked — Q-026 |

## 2. Operator acceptance criteria

| AC ID | UC ID | Scenario | Given | When | Then | Status |
| ----- | ----- | -------- | ----- | ---- | ---- | ------ |
| AC-O-01-01 | UC-O-01 | Operator sign-in | A candidate Operator account exists with confirmed credential policy | The Operator submits valid credentials | The system establishes a candidate operator session | Blocked — Q-016, Q-031 |
| AC-O-01-02 | UC-O-01 | Invalid credentials | No operator session exists | Invalid credentials are submitted | The system shows a candidate failure state | Testable |
| AC-O-02-01 | UC-O-02 | Dashboard access | A candidate operator session exists | The Operator opens the dashboard | The system displays a candidate dashboard | Testable |
| AC-O-02-02 | UC-O-02 | Unauthorised area | Access boundaries are confirmed | The Operator opens a restricted area | The system applies the confirmed access rule | Blocked — Q-021 |
| AC-O-03-01 | UC-O-03 | Train record viewed | A candidate train record exists | The Operator opens train management | The system displays the candidate record | Blocked — Q-013 |
| AC-O-03-02 | UC-O-03 | Train record edited | Edit authority is confirmed | The Operator saves a valid change | The system records the candidate change | Blocked — Q-013, Q-016 |
| AC-O-04-01 | UC-O-04 | Station record viewed | A candidate station record exists | The Operator opens station management | The system displays the candidate record | Blocked — Q-013 |
| AC-O-04-02 | UC-O-04 | Duplicate station | Duplicate rules are confirmed | The Operator submits a duplicate station | The system applies the confirmed rule | Blocked — Q-013 |
| AC-O-05-01 | UC-O-05 | Route record viewed | A candidate route record exists | The Operator opens route management | The system displays the candidate record | Blocked — Q-013 |
| AC-O-05-02 | UC-O-05 | Route edited | Edit authority is confirmed | The Operator saves a valid route change | The system records the candidate change | Blocked — Q-013, Q-016 |
| AC-O-06-01 | UC-O-06 | Schedule viewed | A candidate schedule exists | The Operator opens schedule management | The system displays the candidate schedule | Blocked — Q-013 |
| AC-O-06-02 | UC-O-06 | Invalid timing | Timing rules are confirmed | The Operator submits invalid timing | The system shows candidate validation feedback | Blocked — Q-013 |
| AC-O-07-01 | UC-O-07 | Coach viewed | A candidate coach exists | The Operator opens coach management | The system displays the candidate coach | Blocked — Q-013 |
| AC-O-07-02 | UC-O-07 | Capacity validation | Capacity rules are confirmed | The Operator submits invalid capacity | The system applies the confirmed rule | Blocked — Q-013 |
| AC-O-08-01 | UC-O-08 | Seat record viewed | A candidate seat record exists | The Operator opens seat management | The system displays the candidate seat | Blocked — Q-014 |
| AC-O-08-02 | UC-O-08 | Seat state validation | Seat-state rules are confirmed | The Operator submits an invalid state | The system applies the confirmed rule | Blocked — Q-014, Q-025 |
| AC-O-09-01 | UC-O-09 | Fare viewed | A candidate fare exists | The Operator opens fare management | The system displays the candidate fare | Blocked — Q-015 |
| AC-O-09-02 | UC-O-09 | Fare edited | Fare rules are confirmed | The Operator saves a fare change | The system records the candidate change | Blocked — Q-015, Q-016 |
| AC-O-10-01 | UC-O-10 | Booking found | A candidate operational booking exists | The Operator searches for it | The system displays the candidate booking | Testable |
| AC-O-10-02 | UC-O-10 | Booking action | Operator transaction authority is confirmed | The Operator performs an amend or cancel action | The system applies the confirmed rule | Blocked — Q-016, Q-028 |
| AC-O-11-01 | UC-O-11 | Monitoring viewed | A candidate monitoring view exists | The Operator opens monitoring | The system displays candidate operational state | Blocked — Q-020 |
| AC-O-11-02 | UC-O-11 | Exception recorded | Exception rules are confirmed | The Operator records an exception | The system applies the confirmed rule | Blocked — Q-020 |

## 3. Admin acceptance criteria

| AC ID | UC ID | Scenario | Given | When | Then | Status |
| ----- | ----- | -------- | ----- | ---- | ---- | ------ |
| AC-A-01-01 | UC-A-01 | Admin sign-in | A candidate Admin account exists with confirmed credential policy | The Admin submits valid credentials | The system establishes a candidate admin session | Blocked — Q-016, Q-031 |
| AC-A-01-02 | UC-A-01 | Invalid credentials | No admin session exists | Invalid credentials are submitted | The system shows a candidate failure state | Testable |
| AC-A-02-01 | UC-A-02 | Dashboard access | A candidate admin session exists | The Admin opens the dashboard | The system displays a candidate dashboard | Testable |
| AC-A-02-02 | UC-A-02 | Unauthorised area | Access boundaries are confirmed | The Admin opens a restricted area | The system applies the confirmed access rule | Blocked — Q-021 |
| AC-A-03-01 | UC-A-03 | Passenger account viewed | A candidate Passenger account exists | The Admin opens passenger management | The system displays the candidate account | Blocked — Q-016, Q-021 |
| AC-A-03-02 | UC-A-03 | Account action | Admin authority is confirmed | The Admin performs an enable or disable action | The system applies the confirmed rule | Blocked — Q-016, Q-021 |
| AC-A-04-01 | UC-A-04 | Operator account viewed | A candidate Operator account exists | The Admin opens operator management | The system displays the candidate account | Blocked — Q-016, Q-021 |
| AC-A-04-02 | UC-A-04 | Scope assignment | Assignment rules are confirmed | The Admin assigns a candidate scope | The system applies the confirmed rule | Blocked — Q-016, Q-029 |
| AC-A-05-01 | UC-A-05 | Account filtered | Candidate accounts exist | The Admin filters by role or status | The system displays the matching candidate list | Blocked — Q-024, Q-031 |
| AC-A-05-02 | UC-A-05 | Invalid status change | Lifecycle rules are confirmed | The Admin submits an invalid status change | The system applies the confirmed rule | Blocked — Q-024 |
| AC-A-06-01 | UC-A-06 | Role assignment viewed | A candidate role assignment exists | The Admin opens role management | The system displays the candidate assignment | Testable |
| AC-A-06-02 | UC-A-06 | Permission changed | A permission baseline is approved | The Admin adds or removes a permission | The system applies the approved permission set | Blocked — Q-021, Q-029 |
| AC-A-07-01 | UC-A-07 | Setting viewed | A candidate setting exists | The Admin opens configuration | The system displays the candidate setting | Testable |
| AC-A-07-02 | UC-A-07 | Setting saved | Setting rules are confirmed | The Admin saves a valid value | The system records the candidate change | Blocked — Q-016, Q-029 |
| AC-A-08-01 | UC-A-08 | Operational state viewed | Candidate operational records exist | The Admin opens oversight | The system displays candidate operational status | Blocked — Q-013, Q-014 |
| AC-A-08-02 | UC-A-08 | Exception recorded | Exception rules are confirmed | The Admin records an oversight result | The system applies the confirmed rule | Blocked — Q-013, Q-016 |
| AC-A-09-01 | UC-A-09 | Monitoring viewed | Candidate payment and booking records exist | The Admin opens monitoring | The system displays candidate states | Blocked — Q-020 |
| AC-A-09-02 | UC-A-09 | Mismatch handled | Mismatch rules are confirmed | A candidate mismatch is detected | The system applies the confirmed rule | Blocked — Q-027, Q-034 |
| AC-A-10-01 | UC-A-10 | KPI definitions viewed | KPI definitions are approved | The Admin opens reporting | The system displays KPI-01–KPI-05 definitions | Testable |
| AC-A-10-02 | UC-A-10 | Metric unavailable | No data source exists for a KPI | The Admin opens that metric | The system shows a candidate unavailable state | Testable |

## 4. Integration acceptance criteria

| AC ID | UC ID | Scenario | Given | When | Then | Status |
| ----- | ----- | -------- | ----- | ---- | ---- | ------ |
| AC-S-01-01 | UC-S-01 | Outcome verified | A verification rule is confirmed | A gateway outcome is received | The system records the candidate verification result | Blocked — Q-034 |
| AC-S-01-02 | UC-S-01 | Verification fails | Verification is attempted | The gateway outcome fails verification | The system shows a candidate failure state | Testable |
| AC-S-02-01 | UC-S-02 | Callback accepted | An IPN rule is confirmed | The gateway sends a callback | The system accepts and records the candidate callback | Blocked — Q-034 |
| AC-S-02-02 | UC-S-02 | Invalid callback | A callback rule is confirmed | An invalid callback is received | The system rejects the candidate callback | Blocked — Q-034 |
| AC-S-03-01 | UC-S-03 | Duplicate blocked | A duplicate rule is confirmed | A duplicate payment attempt occurs | The system blocks the duplicate candidate attempt | Blocked — Q-034 |
| AC-S-03-02 | UC-S-03 | Retry allowed | Retry rules are confirmed | A failed attempt is retried | The system applies the confirmed retry rule | Blocked — Q-027, Q-034 |
| AC-S-04-01 | UC-S-04 | States consistent | Candidate booking and payment states match | The system reconciles them | The system records a candidate consistent state | Testable |
| AC-S-04-02 | UC-S-04 | Mismatch unresolved | States conflict and no rule exists | The system reconciles them | The system shows a candidate inconsistency state | Blocked — Q-027, Q-034 |

## 5. Coverage and limits

- 84 acceptance criteria are recorded across 40 use cases and all three roles plus the
  integration actor.
- Criteria marked `Testable` exercise candidate behaviour only; none approves a feature.
- `Blocked — Q-xxx` criteria are placeholders for owner answers. They must not be
  executed as if approved.
- Governance constraints SC-001–SC-006 are verified by documentation review, not by
  use-case execution.

## 6. Status and approval

Status: **Draft — not an approved requirements baseline**. See
[use-case traceability](../use-cases/use-case-traceability.md), the
[SRS](srs.md) and [SR-002](../stages/01-requirements/SR-002.md).
