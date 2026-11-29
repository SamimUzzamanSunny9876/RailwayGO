# Passenger Workflows

Status: **Approved** (D-027, Stage 1, APR-005) — candidate analysis only.
Every workflow below remains a **candidate**, not an approved feature or requirement.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Evidence scope

There are exactly three primary user roles — Admin, Operator and Passenger — as
supplied by the owner. This document analyses the Passenger independently and uses the
approved [product vision](../product/product-vision.md) and
[product goals](../product/product-goals.md) as product-direction context. Role
definitions are taken from the Draft [user roles](../product/user-roles.md) and
[stakeholder analysis](../product/stakeholder-analysis.md).

Status labels used in the workflow tables:

- **Confirmed scope** — an owner-confirmed capability from Q-003, Q-015 or the owner
  specification. It is still a candidate workflow here, not an approved requirement.
- **Candidate** — proposed for investigation; explicitly not approved.
- **Hypothesis** — weaker, unconfirmed variant included for clarification only.

No account model, train operator, route, zone, class, schedule, inventory source,
seat-hold rule, refund rule, payment method or final permission is assumed. See
[Q-013, Q-014, Q-017, Q-018, Q-024, Q-025, Q-026 and Q-027](../foundation/open-questions.md).

## Candidate workflow catalogue

| ID | Candidate workflow | Status |
| -- | ------------------ | ------ |
| PW-01 | Account registration | Candidate — account model unconfirmed (Q-024) |
| PW-02 | Authentication | Candidate — account model unconfirmed; Better Auth owner input, placement not decided (Q-024, Q-005) |
| PW-03 | Profile management | Candidate — fields and access boundary unconfirmed (Q-024, Q-021) |
| PW-04 | Train search | Confirmed capability, candidate workflow detail — data source unconfirmed (Q-003, Q-013, Q-014) |
| PW-05 | Train schedule exploration | Candidate — schedule clarity not selected under Q-015 |
| PW-06 | Seat availability checking | Confirmed transparency focus, candidate workflow detail — source unconfirmed (Q-015, Q-014) |
| PW-07 | Seat selection | Confirmed capability, candidate rules — hold/confirmation unconfirmed (Q-003, Q-025) |
| PW-08 | Passenger information submission | Candidate — data fields and retention rules unconfirmed (Q-007) |
| PW-09 | Ticket booking | Confirmed capability, candidate workflow detail (Q-003) |
| PW-10 | SSLCommerz payment | Confirmed gateway, candidate outcome handling (Q-017, Q-027) |
| PW-11 | Booking confirmation | Candidate — digital confirmation and notifications unconfirmed (Q-018) |
| PW-12 | Ticket viewing and management | Confirmed viewing capability, candidate management detail (Q-003, Q-026) |
| PW-13 | Booking history | Candidate — not separately confirmed |
| PW-14 | Ticket cancellation | Confirmed capability, candidate effects — rules unconfirmed (Q-003, Q-026) |
| PW-15 | Refund tracking, if supported | Candidate — support unconfirmed (Q-026) |

---

## PW-01 — Account registration

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger. No other actor is assigned. |
| 2. User goal | Create a RailwayGO account, **if** an account model is confirmed. |
| 3. Preconditions | No authenticated session; candidate registration screen exists; required data fields and consent rules are TBD (Q-024, Q-007). |
| 4. Trigger | Passenger selects a candidate "register" or "sign up" action. |
| 5. Main workflow | Open registration → provide candidate identity and contact data → submit → system validates against rules TBD → candidate account record is created → candidate confirmation is displayed. |
| 6. Alternative workflow | Hypothesis: defer account creation and continue as an unconfirmed guest path. Hypothesis: use an external identity provider; no provider is named. |
| 7. Exception scenarios | Duplicate identity; invalid or missing data; consent not provided; service unavailable; rule for account enumeration is TBD. |
| 8. System responses | Field-level validation feedback; candidate account-created state; candidate failure state; no notification is assumed. |
| 9. Postconditions | Candidate account exists or state is unchanged. No booking right is confirmed by this workflow. |
| 10. Related roles and dependencies | Admin candidate user management is a hypothesis (Q-016, Q-029). Account model blocks this workflow (Q-024). |

## PW-02 — Authentication

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger. |
| 2. User goal | Establish a candidate authenticated session for account-scoped actions. |
| 3. Preconditions | Candidate account exists under Q-024; credential or identity method is TBD; Better Auth (`better-auth`) is an owner-added stack component and its placement is not decided (Q-005, ADR-0007 Proposed). |
| 4. Trigger | Passenger selects a candidate "sign in" action. |
| 5. Main workflow | Open sign-in → provide candidate credentials → submit → system validates → candidate session is established → return to candidate starting view. |
| 6. Alternative workflow | Hypothesis: password or identity recovery path. Hypothesis: continue without authentication if a guest model is later confirmed. |
| 7. Exception scenarios | Invalid credentials; locked or unverified account; service unavailable; session expiry rules TBD. |
| 8. System responses | Candidate success state; candidate generic or specific error (rule TBD); no account enumeration policy assumed. |
| 9. Postconditions | Candidate authenticated session exists or no session is created. No final access right is granted. |
| 10. Related roles and dependencies | Q-024; Q-005; Admin candidate account management remains unconfirmed. |

## PW-03 — Profile management

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger. |
| 2. User goal | View or update candidate profile information for later reuse in booking. |
| 3. Preconditions | Candidate authenticated session from PW-02; profile fields are TBD; access boundary is unconfirmed (Q-021). |
| 4. Trigger | Passenger opens a candidate "profile" action. |
| 5. Main workflow | Open profile → view candidate stored data → edit permitted fields → submit → system validates → candidate profile state is saved. |
| 6. Alternative workflow | Hypothesis: use saved profile data during PW-08. Hypothesis: view-only profile if editing is not approved. |
| 7. Exception scenarios | Validation failure; stale data; unauthorized access attempt under unconfirmed boundaries; service unavailable. |
| 8. System responses | Candidate profile view; validation feedback; save result; privacy or consent prompt if later defined. |
| 9. Postconditions | Candidate profile is changed or unchanged. No retention or privacy rule is confirmed (Q-007). |
| 10. Related roles and dependencies | PW-02; PW-08; Q-021; Q-024; Q-007. |

## PW-04 — Train search

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger. |
| 2. User goal | Find candidate booking options within the confirmed "search" capability. |
| 3. Preconditions | Candidate search entry point exists; origin, destination, date and other criteria are TBD; no operator, route or schedule data source is assumed (Q-013, Q-014). |
| 4. Trigger | Passenger submits candidate search criteria. |
| 5. Main workflow | Enter candidate criteria → submit → system queries an unconfirmed candidate data source → system presents candidate results. |
| 6. Alternative workflow | Candidate broadened search if no results are found. Hypothesis: saved search or recent search list; not confirmed. |
| 7. Exception scenarios | No results; source unavailable; ambiguous station or route names (Q-013); invalid criteria. |
| 8. System responses | Candidate result list, candidate empty state, candidate error state; no operational guarantee is displayed. |
| 9. Postconditions | Candidate result set is available for the session. No inventory authority is claimed. |
| 10. Related roles and dependencies | Q-013 and Q-014 block any final data-source decision; Operator data-maintenance candidates in OW-03–OW-09 are hypotheses. |

## PW-05 — Train schedule exploration

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger. |
| 2. User goal | Explore candidate journey timing and stop information. |
| 3. Preconditions | A candidate result from PW-04 is selected; schedule data authority is unconfirmed (Q-013, Q-014); schedule clarity was not selected as part of transparency (Q-015). |
| 4. Trigger | Passenger opens a candidate schedule or detail view. |
| 5. Main workflow | Select candidate result → view candidate schedule details → optionally return to results or continue to PW-06. |
| 6. Alternative workflow | Hypothesis: compare two candidate schedules. Hypothesis: schedule unavailable and passenger returns to search. |
| 7. Exception scenarios | Missing or stale candidate schedule; conflicting data; source unavailable. |
| 8. System responses | Candidate detail view; candidate unavailable or incomplete-data state. |
| 9. Postconditions | Candidate schedule information has been viewed. It is not an approved passenger promise. |
| 10. Related roles and dependencies | Q-013, Q-014, Q-015; Operator schedule-management candidate OW-06 is unconfirmed. |

## PW-06 — Seat availability checking

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger. |
| 2. User goal | See seat availability, the confirmed concrete focus of transparency. |
| 3. Preconditions | Candidate journey selected; no inventory source is confirmed (Q-014); availability refresh rules are TBD. |
| 4. Trigger | Passenger opens a candidate seat-availability view or the system presents it during booking. |
| 5. Main workflow | Select candidate journey → request candidate availability → system displays candidate seat availability and state → passenger continues or returns. |
| 6. Alternative workflow | Hypothesis: fully booked candidate state with a later recheck. Hypothesis: waitlist candidate; not confirmed. |
| 7. Exception scenarios | Inventory source unavailable; data conflict; stale availability; access issue under unconfirmed boundaries. |
| 8. System responses | Candidate availability view; candidate unavailable or error state; no guarantee of seat allocation. |
| 9. Postconditions | Candidate availability state has been shown. No confirmed inventory authority is implied. |
| 10. Related roles and dependencies | Q-014; Q-015; Operator seat-management candidate OW-08 is unconfirmed. |

## PW-07 — Seat selection

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger. |
| 2. User goal | Select a seat within the confirmed seat-selection capability. |
| 3. Preconditions | Candidate availability state from PW-06; no hold or final-confirmation rule is confirmed (Q-025). |
| 4. Trigger | Passenger selects a candidate seat or requests automatic allocation. |
| 5. Main workflow | View candidate seat options → select a seat → system shows candidate selected-seat state → passenger continues to PW-08 or PW-09. |
| 6. Alternative workflow | **Alternative A:** candidate immediate confirmation rule. **Alternative B:** candidate temporary seat hold with expiry TBD. Neither is selected. Hypothesis: automatic seat assignment. |
| 7. Exception scenarios | Seat no longer available; invalid selection; candidate hold expiry; conflicting state with PW-06; service unavailable. |
| 8. System responses | Candidate selected-seat state; candidate conflict warning; candidate hold or confirmation message according to the unconfirmed rule. |
| 9. Postconditions | Candidate seat selection exists as provisional, immediate or undefined. Final meaning awaits Q-025. |
| 10. Related roles and dependencies | Q-025; Q-014; PW-06; PW-09. |

## PW-08 — Passenger information submission

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger. |
| 2. User goal | Provide candidate traveller details for a booking. |
| 3. Preconditions | Candidate journey and seat state exist; required fields are TBD; privacy and retention rules are unconfirmed (Q-007). |
| 4. Trigger | Passenger advances from candidate seat selection to traveller details. |
| 5. Main workflow | Enter candidate traveller information → system validates → information is attached to candidate booking → continue to PW-09. |
| 6. Alternative workflow | Hypothesis: reuse profile data from PW-03. Hypothesis: enter details for multiple travellers; count and rules TBD. |
| 7. Exception scenarios | Missing or invalid data; duplicate traveller information; consent absent; service unavailable. |
| 8. System responses | Candidate validation feedback; candidate attached-data state. |
| 9. Postconditions | Candidate traveller data is attached to the in-progress booking. No data-retention rule is confirmed. |
| 10. Related roles and dependencies | PW-03; Q-007; Q-024. |

## PW-09 — Ticket booking

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger. |
| 2. User goal | Create a booking within the confirmed core booking lifecycle. |
| 3. Preconditions | Candidate journey, seat state and traveller information exist; booking identifier format and state names are TBD. |
| 4. Trigger | Passenger submits the candidate booking. |
| 5. Main workflow | Review candidate summary → submit → system creates candidate booking record → proceed to candidate payment in PW-10. |
| 6. Alternative workflow | Hypothesis: save a draft booking before payment. Hypothesis: edit the candidate summary before final submission. |
| 7. Exception scenarios | Validation failure; seat conflict; data source unavailable; candidate duplicate submission; limit rules TBD. |
| 8. System responses | Candidate booking-created state with candidate reference; candidate failure state; no final ticket is assumed. |
| 9. Postconditions | Candidate booking record exists or submission failed. Booking state semantics await Q-025 and Q-027. |
| 10. Related roles and dependencies | PW-04–PW-08; PW-10; Q-025; Q-027. No Operator hand-off is confirmed. |

## PW-10 — SSLCommerz payment

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger, with SSLCommerz as a confirmed external system actor. |
| 2. User goal | Pay for the candidate booking through the owner-specified gateway. |
| 3. Preconditions | Candidate booking from PW-09 exists; payment methods are unconfirmed (Q-017); integration mechanics are not decided. |
| 4. Trigger | Passenger initiates candidate payment. |
| 5. Main workflow | Initiate payment → candidate hand-off to SSLCommerz → passenger completes candidate gateway step → system receives candidate outcome → candidate booking state is updated. |
| 6. Alternative workflow | Candidate outcomes: success, failed, cancelled or pending. Hypothesis: retry payment; hypothesis: later status recheck. |
| 7. Exception scenarios | Timeout; duplicate outcome message; outcome mismatch; gateway unavailable; fee or settlement rule absent. |
| 8. System responses | Candidate outcome display; candidate booking-state update; candidate retry option. No payment method or settlement detail is assumed. |
| 9. Postconditions | Candidate payment outcome is recorded as one of the four unapproved outcome states. |
| 10. Related roles and dependencies | Q-017; Q-027; SSLCommerz only. No other external integration is confirmed. |

## PW-11 — Booking confirmation

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger. |
| 2. User goal | See the candidate result of a booking after payment. |
| 3. Preconditions | Candidate payment outcome from PW-10 exists; digital confirmation and notification features are unconfirmed (Q-018). |
| 4. Trigger | System displays a candidate confirmation after a success outcome, or passenger opens the candidate booking. |
| 5. Main workflow | Read candidate outcome → display candidate confirmation details such as reference, seat state and payment state → passenger acknowledges or views ticket candidate in PW-12. |
| 6. Alternative workflow | Hypothesis: candidate email or SMS confirmation; not confirmed. Hypothesis: pending outcome shows a candidate pending state instead. |
| 7. Exception scenarios | Outcome mismatch; missing candidate details; confirmation unavailable; pending or failed payment. |
| 8. System responses | Candidate confirmation state or candidate non-confirmation state; no notification is assumed. |
| 9. Postconditions | Candidate confirmation state has been shown. No digital ticket or QR capability is approved. |
| 10. Related roles and dependencies | Q-018; Q-027; PW-10; PW-12. |

## PW-12 — Ticket viewing and management

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger. |
| 2. User goal | View a booking and consider candidate management actions. |
| 3. Preconditions | Candidate booking exists; access boundary is unconfirmed (Q-021); management actions are not finally permitted. |
| 4. Trigger | Passenger opens a candidate "my bookings" or ticket view. |
| 5. Main workflow | Open candidate booking list → select booking → view candidate details → optionally choose candidate manage action such as cancellation in PW-14. |
| 6. Alternative workflow | Hypothesis: open booking history in PW-13. Hypothesis: delegated view by Operator; not confirmed (Q-028). |
| 7. Exception scenarios | Booking not found; access denied under unconfirmed boundary; stale state; service unavailable. |
| 8. System responses | Candidate booking detail; candidate empty or error state; candidate action availability. |
| 9. Postconditions | Candidate booking detail has been viewed. No mutation occurs unless a separate candidate action is completed. |
| 10. Related roles and dependencies | Q-021; Q-026; Q-028; PW-13; PW-14. |

## PW-13 — Booking history

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger. |
| 2. User goal | Review candidate past and current bookings. |
| 3. Preconditions | Candidate booking records exist; ownership boundary is unconfirmed (Q-021). |
| 4. Trigger | Passenger opens candidate booking history. |
| 5. Main workflow | Open candidate history → view candidate list → filter or select a record → open candidate detail in PW-12. |
| 6. Alternative workflow | Hypothesis: date or status filter; filter fields are TBD. Hypothesis: export; not confirmed. |
| 7. Exception scenarios | No records; access denied; stale data; service unavailable. |
| 8. System responses | Candidate list, candidate empty state or candidate error state. |
| 9. Postconditions | Candidate history has been viewed. No reporting capability is approved. |
| 10. Related roles and dependencies | Q-021; PW-12; Admin reporting candidate AW-10 is unconfirmed. |

## PW-14 — Ticket cancellation

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger. |
| 2. User goal | Cancel a booking within the confirmed cancellation capability. |
| 3. Preconditions | Candidate booking exists; cancellation window, fee and refund effects are unconfirmed (Q-026); payment state may be from any candidate outcome. |
| 4. Trigger | Passenger selects candidate cancel action. |
| 5. Main workflow | Select candidate booking → request cancellation → review candidate consequences TBD → confirm → system records candidate cancellation state. |
| 6. Alternative workflow | Hypothesis: cancel before payment completion. Hypothesis: partial cancellation; not confirmed. Hypothesis: request Operator assistance; not confirmed (Q-028). |
| 7. Exception scenarios | Outside unconfirmed window; already cancelled; payment state unclear; refund effect unavailable; service unavailable. |
| 8. System responses | Candidate success or failure state; candidate consequence summary; no fee or refund amount is assumed. |
| 9. Postconditions | Candidate cancellation state exists or booking is unchanged. No refund effect is assumed (Q-026). |
| 10. Related roles and dependencies | Q-026; Q-027; PW-12; PW-15; Operator or Admin hand-offs are hypotheses only. |

## PW-15 — Refund tracking, if supported

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Passenger. |
| 2. User goal | Track a candidate refund after cancellation, **if** refund support is confirmed. |
| 3. Preconditions | Candidate cancellation exists; refund eligibility, timing and tracking source are unconfirmed (Q-026). |
| 4. Trigger | Passenger opens candidate refund tracking from a cancelled booking. |
| 5. Main workflow | Open candidate refund view → display candidate refund state → show candidate history if available. |
| 6. Alternative workflow | Hypothesis: no refund entitlement and no tracking view. Hypothesis: manual enquiry through an unconfirmed role hand-off (Q-028). |
| 7. Exception scenarios | Refund state unavailable; mismatch with cancellation; no data source; service unavailable. |
| 8. System responses | Candidate refund state or candidate unavailable state; no amount, fee or timeline is assumed. |
| 9. Postconditions | Candidate refund information has been viewed or confirmed unavailable. |
| 10. Related roles and dependencies | Q-026; Q-028; PW-14. No accounting or settlement integration is confirmed. |

## Cross-role dependencies (hypotheses only)

| Dependency | Status |
| ---------- | ------ |
| Operator assists Passenger with booking or cancellation | Hypothesis — not confirmed (Q-016, Q-022, Q-028) |
| Admin reviews a Passenger exception | Hypothesis — not confirmed (Q-016, Q-022, Q-028) |
| Admin or Operator maintains data used by search and seat views | Hypothesis — not confirmed (Q-013, Q-014, Q-016) |
| SSLCommerz returns payment outcomes | Confirmed gateway only; outcome set is a candidate (Q-017, Q-027) |

## Unresolved business decisions

| Question | Effect on these workflows |
| -------- | ------------------------- |
| Q-013, Q-014 | Block any final train, route, schedule and seat-inventory claim. |
| Q-017, Q-027 | Block final payment method and outcome-handling rules. |
| Q-018 | Blocks confirmation, digital ticket and notification scope. |
| Q-021 | Blocks final access boundaries. |
| Q-024 | Blocks the account model. |
| Q-025 | Blocks seat hold and confirmation sequencing. |
| Q-026 | Blocks cancellation effects and refund tracking. |
| Q-028 | Blocks all cross-role hand-offs. |
| Q-029 | Blocks promotion of any candidate workflow to an approved requirement. |

## Change note

On 2026-11-29 the Better Auth status was updated from "owner input only" to
"owner-added stack component" after an explicit owner answer. No workflow step,
permission or candidate status was changed; APR-005 remains unchanged.

## Approval record

Approved: this document as Stage 1 candidate analysis only. No workflow here is an
approved feature, requirement, permission or implementation instruction. Approval
record: [APR-005](../process/approval-protocol.md#approval-log).

See [workflow diagrams](workflow-diagrams.md) and the
[role-permission matrix](role-permission-matrix.md).
