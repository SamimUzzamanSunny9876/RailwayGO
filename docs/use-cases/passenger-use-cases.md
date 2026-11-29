# Passenger Use Cases

Status: **Draft** (D-035, Stage 1). Derived from the Draft [SRS](../requirements/srs.md)
and the candidate [passenger workflows](../workflows/passenger-workflows.md) approved as
analysis only under APR-005. No use case below is an approved feature.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Evidence scope

Confirmed passenger capability scope: search, book, view, cancel, seat selection and
SSLCommerz payment (Q-003, A-029). Transparency means seat availability and selected-seat
state (Q-015). Guest and registered account **models** are confirmed (Q-024, A-042), but
their data, credential and retrieval rules are not (Q-030–Q-032). All workflow detail
remains candidate. Use-case status labels:

- **Confirmed capability** — the capability is owner-confirmed; detail may be blocked.
- `Candidate` — proposed detail, not approved.
- `Deferred` — outside confirmed first-release scope.

Acceptance criteria: [acceptance-criteria.md](../requirements/acceptance-criteria.md).
Traceability: [use-case-traceability.md](use-case-traceability.md).

---

### UC-P-01 — Register a registered account

Status: `Candidate` — model confirmed, fields and credential policy open (Q-031).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-01 |
| 2 | Title | Register a registered account |
| 3 | Actor | Passenger (primary) |
| 4 | Description | A passenger creates a registered account so future bookings can be associated with an identity. |
| 5 | Preconditions | Registration is offered; required fields and credential policy are TBD (Q-031); Better Auth is an owner-added stack component (A-041, ADR-0007 Proposed). |
| 6 | Main success scenario | 1. Passenger selects registration. 2. System presents candidate registration form. 3. Passenger enters candidate details. 4. System validates against rules TBD. 5. System creates candidate account. 6. System presents candidate success state. |
| 7 | Alternative flows | A1. Passenger chooses guest booking instead (UC-P-03). A2. Passenger abandons registration; no account is created. |
| 8 | Exception flows | E1. Invalid or missing detail: candidate validation feedback (rules TBD, Q-031). E2. Duplicate identity: candidate conflict state. E3. Service unavailable: candidate failure state. |
| 9 | Postconditions | Candidate account exists or no account was created. No permission is granted. |
| 10 | Related requirement IDs | FR-AUTH-002, FR-AUTH-005, AC-001, DV-001 |

### UC-P-02 — Authenticate a registered passenger

Status: `Candidate` — mechanism and credential policy open (Q-031, A-041).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-02 |
| 2 | Title | Authenticate a registered passenger |
| 3 | Actor | Passenger (primary) |
| 4 | Description | A registered passenger establishes a candidate authenticated session. |
| 5 | Preconditions | Registered account exists (UC-P-01); authentication mechanism is not approved (Q-005, A-041). |
| 6 | Main success scenario | 1. Passenger selects sign-in. 2. System presents candidate credential prompt. 3. Passenger submits credentials. 4. System validates. 5. System establishes candidate passenger session. |
| 7 | Alternative flows | A1. Passenger recovers credentials — candidate flow only. A2. Passenger proceeds as guest (UC-P-03). |
| 8 | Exception flows | E1. Invalid credentials: candidate failure state. E2. Account disabled: candidate denial state. E3. Session rules unavailable: candidate error state. |
| 9 | Postconditions | Candidate session exists or no session is created. No final access right is granted. |
| 10 | Related requirement IDs | FR-AUTH-002, FR-AUTH-003, AC-001, NFR-SEC-001 |

### UC-P-03 — Enter guest booking flow

Status: **Confirmed capability** — guest details and retrieval open (Q-030).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-03 |
| 2 | Title | Enter guest booking flow |
| 3 | Actor | Passenger (primary) |
| 4 | Description | A passenger starts the confirmed booking lifecycle without creating an account. |
| 5 | Preconditions | Guest booking model confirmed (Q-024, A-042); required guest details are TBD (Q-030). |
| 6 | Main success scenario | 1. Passenger chooses to continue as guest. 2. System opens candidate booking entry. 3. Passenger proceeds to search (UC-P-04). |
| 7 | Alternative flows | A1. Passenger registers first (UC-P-01). A2. Passenger signs in (UC-P-02). |
| 8 | Exception flows | E1. Guest path unavailable: candidate error state. E2. Required guest detail rule missing: blocked by Q-030. |
| 9 | Postconditions | Passenger is in the candidate booking flow; no account is created. |
| 10 | Related requirement IDs | FR-AUTH-001, AC-005 |

### UC-P-04 — Search trains

Status: **Confirmed capability** — criteria and data source open (Q-013, Q-014, Q-033).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-04 |
| 2 | Title | Search trains |
| 3 | Actor | Passenger (primary) |
| 4 | Description | A passenger searches for a bookable journey using candidate criteria. |
| 5 | Preconditions | Passenger is in the booking flow (UC-P-03 or UC-P-02); no route, zone, class or schedule scope confirmed (A-018). |
| 6 | Main success scenario | 1. Passenger enters candidate search criteria. 2. System validates against rules TBD (Q-033). 3. System returns candidate journey results. 4. System presents results to passenger. |
| 7 | Alternative flows | A1. No results: candidate empty state (UC-P-04-A1). A2. Passenger refines criteria and repeats. |
| 8 | Exception flows | E1. Invalid criterion: candidate validation feedback. E2. Data source unavailable: candidate unavailable state (Q-014). E3. Response timeout: candidate error state (Q-007). |
| 9 | Postconditions | Candidate results were shown, or no results were shown. No availability claim is approved. |
| 10 | Related requirement IDs | FR-PAX-001, FR-SEA-001, BR-001, DV-001, NFR-PERF-001, NFR-USE-001 |

### UC-P-05 — Check seat availability

Status: **Confirmed transparency capability** — source and state meaning open (Q-014, Q-025).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-05 |
| 2 | Title | Check seat availability |
| 3 | Actor | Passenger (primary) |
| 4 | Description | The system shows the candidate availability state for a selected journey, satisfying the confirmed transparency outcome. |
| 5 | Preconditions | Candidate journey results exist (UC-P-04); no inventory source confirmed (Q-014). |
| 6 | Main success scenario | 1. Passenger selects a candidate journey. 2. System retrieves candidate seat availability state. 3. System displays availability state to passenger. |
| 7 | Alternative flows | A1. Availability unavailable: candidate unavailable state. A2. Passenger returns to search (UC-P-04). |
| 8 | Exception flows | E1. Stale or missing state: candidate error state (Q-014). E2. State meaning undefined: blocked by Q-025. |
| 9 | Postconditions | Availability state was displayed or an unavailable state was shown. No inventory authority is implied. |
| 10 | Related requirement IDs | FR-PAX-004, FR-SEA-002, FR-SEA-003, BR-002 |

### UC-P-06 — Select a seat

Status: **Confirmed capability** — hold/confirmation rule open (Q-025).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-06 |
| 2 | Title | Select a seat |
| 3 | Actor | Passenger (primary) |
| 4 | Description | A passenger selects a candidate seat for the booking. |
| 5 | Preconditions | Availability state was displayed (UC-P-05); no hold rule confirmed (A-035). |
| 6 | Main success scenario | 1. Passenger chooses a candidate available seat. 2. System validates against displayed availability (DV-002). 3. System records candidate seat selection. 4. System advances to passenger information (UC-P-08). |
| 7 | Alternative flows | A1. Passenger changes seat before confirmation. A2. Immediate-confirmation alternative (unconfirmed). A3. Temporary-hold alternative with expiry (unconfirmed). |
| 8 | Exception flows | E1. Seat no longer available: candidate unavailable state. E2. Hold expired: candidate expiry state — rule blocked by Q-025. E3. Validation fails: candidate feedback (DV-002). |
| 9 | Postconditions | Candidate seat selection is recorded or unchanged. No ownership or hold rule is approved. |
| 10 | Related requirement IDs | FR-SEAT-001, FR-SEAT-003, BR-002, DV-002 |

### UC-P-07 — Review selected-seat state before confirmation

Status: **Confirmed transparency capability**.

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-07 |
| 2 | Title | Review selected-seat state before confirmation |
| 3 | Actor | Passenger (primary) |
| 4 | Description | The system shows the passenger's selected-seat state before the booking is confirmed. |
| 5 | Preconditions | Candidate seat selection exists (UC-P-06). |
| 6 | Main success scenario | 1. Passenger opens the candidate review state. 2. System displays selected seat and candidate availability state. 3. Passenger confirms or changes selection. |
| 7 | Alternative flows | A1. Passenger changes seat (UC-P-06). A2. Passenger abandons the flow. |
| 8 | Exception flows | E1. Selected state changed elsewhere: candidate mismatch state (Q-014, Q-025). E2. Review unavailable: candidate error state. |
| 9 | Postconditions | Selected-seat state was displayed or changed. No confirmation rule is approved. |
| 10 | Related requirement IDs | FR-SEAT-002, FR-PAX-004 |

### UC-P-08 — Submit passenger information

Status: `Candidate` detail — fields and retention open (Q-030, Q-031, Q-007).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-08 |
| 2 | Title | Submit passenger information |
| 3 | Actor | Passenger (primary) |
| 4 | Description | A passenger supplies the candidate details required to create a booking. |
| 5 | Preconditions | Candidate seat selection exists (UC-P-06); required fields TBD (Q-030, Q-031). |
| 6 | Main success scenario | 1. System presents candidate passenger-detail form. 2. Passenger enters details. 3. System validates (DV-001). 4. System passes candidate details to booking creation (UC-P-09). |
| 7 | Alternative flows | A1. Passenger uses registered-account details — linkage rule blocked by Q-032. A2. Passenger edits details before submission. |
| 8 | Exception flows | E1. Invalid detail: candidate validation feedback. E2. Required field rule missing: blocked by Q-030. E3. Service unavailable: candidate error state. |
| 9 | Postconditions | Candidate details accepted or rejected. No retention or privacy rule is approved. |
| 10 | Related requirement IDs | FR-BOK-001, DV-001, BR-001 |

### UC-P-09 — Create booking

Status: **Confirmed capability** — fields and transition rules open.

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-09 |
| 2 | Title | Create booking |
| 3 | Actor | Passenger (primary) |
| 4 | Description | The system creates a candidate booking from journey, seat and passenger information. |
| 5 | Preconditions | UC-P-04, UC-P-06 and UC-P-08 completed with candidate results. |
| 6 | Main success scenario | 1. Passenger submits the candidate booking. 2. System creates candidate booking record. 3. System persists candidate booking state (FR-BOK-002). 4. System proceeds to payment (UC-P-10). |
| 7 | Alternative flows | A1. Passenger returns to edit before submission. A2. Booking associated with registered account — rule blocked by Q-032. |
| 8 | Exception flows | E1. Missing prerequisite: candidate error state. E2. Persistence failure: candidate failure state. E3. Duplicate submission: candidate duplicate state — rule TBD. |
| 9 | Postconditions | Candidate booking exists or was not created. No final booking state is approved. |
| 10 | Related requirement IDs | FR-BOK-001, FR-BOK-002 |

### UC-P-10 — Initiate SSLCommerz payment

Status: **Confirmed gateway capability** — initiation mechanics open (Q-034).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-10 |
| 2 | Title | Initiate SSLCommerz payment |
| 3 | Actor | Passenger (primary); SSLCommerz (supporting external actor) |
| 4 | Description | The system hands the candidate booking to the confirmed payment gateway. |
| 5 | Preconditions | Candidate booking exists (UC-P-09); SSLCommerz is the confirmed gateway (A-030). |
| 6 | Main success scenario | 1. Passenger selects candidate payment action. 2. System initiates candidate session with SSLCommerz. 3. Gateway presents candidate payment interface. 4. Passenger completes or abandons gateway interaction. |
| 7 | Alternative flows | A1. Passenger returns to booking before payment. A2. Pending outcome returned (UC-P-12). |
| 8 | Exception flows | E1. Gateway unreachable: candidate failure state. E2. Session initiation rejected: candidate error state. E3. Payment method unsupported: blocked by Q-017. |
| 9 | Postconditions | Candidate gateway session exists or was not created. No payment method or settlement rule is approved. |
| 10 | Related requirement IDs | FR-PAX-005, FR-PAY-001, SSL-001, EI-001 |

### UC-P-11 — Handle successful payment outcome

Status: `Candidate` — effect on booking open (Q-027).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-11 |
| 2 | Title | Handle successful payment outcome |
| 3 | Actor | Passenger (primary); System (supporting) |
| 4 | Description | The system represents a successful candidate gateway outcome and presents the candidate result. |
| 5 | Preconditions | Gateway returned a success outcome (UC-P-10); verification rule blocked by Q-034. |
| 6 | Main success scenario | 1. System receives candidate success outcome. 2. System records candidate payment state. 3. System presents candidate success state to passenger. |
| 7 | Alternative flows | A1. Outcome pending verification (UC-S-01). A2. Outcome conflicts with booking state (UC-S-04). |
| 8 | Exception flows | E1. Verification fails: candidate failure state. E2. Booking state update fails: candidate inconsistency state (NFR-REL-001). |
| 9 | Postconditions | Candidate success state recorded or not recorded. No settlement rule is approved. |
| 10 | Related requirement IDs | FR-PAY-002, FR-BOK-002, SSL-002, NFR-REL-001, NFR-DI-001 |

### UC-P-12 — Handle failed, cancelled or pending payment outcome

Status: `Candidate` — per-outcome behaviour open (Q-027).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-12 |
| 2 | Title | Handle failed, cancelled or pending payment outcome |
| 3 | Actor | Passenger (primary); System (supporting) |
| 4 | Description | The system represents the candidate non-success outcomes returned by SSLCommerz. |
| 5 | Preconditions | Gateway returned failed, cancelled or pending outcome (UC-P-10). |
| 6 | Main success scenario | 1. System receives candidate outcome. 2. System records candidate payment state. 3. System presents the matching candidate state to passenger. |
| 7 | Alternative flows | A1. Passenger retries payment (UC-P-10) — retry rule blocked by Q-027. A2. Pending outcome resolves later (UC-S-02). |
| 8 | Exception flows | E1. Outcome unrecognised: candidate error state. E2. Outcome lost: candidate mismatch state (Q-034). E3. Duplicate outcome: candidate duplicate state (UC-S-03). |
| 9 | Postconditions | Candidate outcome recorded or not recorded. No booking state transition is approved. |
| 10 | Related requirement IDs | FR-PAY-002, FR-PAY-003, SSL-003, SSL-004, SSL-005 |

### UC-P-13 — View booking

Status: **Confirmed viewing capability** — retrieval boundary open (Q-021, Q-030).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-13 |
| 2 | Title | View booking |
| 3 | Actor | Passenger (primary) |
| 4 | Description | A passenger views candidate booking information associated with them. |
| 5 | Preconditions | Candidate booking exists (UC-P-09); guest retrieval rule open (Q-030). |
| 6 | Main success scenario | 1. Passenger opens candidate booking view. 2. System locates candidate booking. 3. System displays candidate booking detail. |
| 7 | Alternative flows | A1. Passenger views candidate booking history (PW-13). A2. Passenger opens a different booking. |
| 8 | Exception flows | E1. Booking not found: candidate empty state. E2. Access boundary undefined: blocked by Q-021. E3. Service unavailable: candidate error state. |
| 9 | Postconditions | Candidate booking was viewed or not found. No ownership rule is approved. |
| 10 | Related requirement IDs | FR-PAX-002, BR-001 |

### UC-P-14 — Cancel booking

Status: **Confirmed capability** — effects open (Q-026).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-14 |
| 2 | Title | Cancel booking |
| 3 | Actor | Passenger (primary) |
| 4 | Description | A passenger requests cancellation of a candidate booking. |
| 5 | Preconditions | Candidate booking exists and is viewable (UC-P-13); cancellation effects unresolved (A-036). |
| 6 | Main success scenario | 1. Passenger selects candidate cancellation action. 2. System presents candidate consequence review (rules TBD). 3. Passenger confirms. 4. System records candidate cancellation state. |
| 7 | Alternative flows | A1. Passenger declines after review; state unchanged. A2. Refund tracking view if supported (UC-P-15). |
| 8 | Exception flows | E1. Cancellation rule unavailable: blocked by Q-026. E2. Booking not cancellable: rule TBD. E3. Persistence failure: candidate error state. |
| 9 | Postconditions | Candidate cancellation state recorded or unchanged. No fee, window or eligibility rule is approved. |
| 10 | Related requirement IDs | FR-PAX-003, FR-BOK-003, BR-003 |

### UC-P-15 — View refund state (if supported)

Status: `Deferred` — refund support unconfirmed (Q-026).

| # | Item | Detail |
| - | ---- | ------ |
| 1 | Use case ID | UC-P-15 |
| 2 | Title | View refund state (if supported) |
| 3 | Actor | Passenger (primary) |
| 4 | Description | If refund support is approved, a passenger views a candidate refund state after cancellation. |
| 5 | Preconditions | Refund support confirmed — not yet; candidate cancellation exists (UC-P-14). |
| 6 | Main success scenario | 1. Passenger opens candidate refund view. 2. System displays candidate refund state if available. 3. System presents candidate unavailable state if not. |
| 7 | Alternative flows | A1. Refund support not confirmed: candidate unavailable state. |
| 8 | Exception flows | E1. Refund data missing: candidate unavailable state. E2. Eligibility rule missing: blocked by Q-026. |
| 9 | Postconditions | Candidate refund state viewed or shown unavailable. No refund rule is approved. |
| 10 | Related requirement IDs | SSL-011 |

## Role coverage note

These use cases cover the confirmed passenger capability scope only. Account and
booking detail use cases (UC-P-01, UC-P-02, UC-P-08, UC-P-15) remain candidate or
deferred. See [missing scenarios](use-case-traceability.md#5-missing-scenarios) and the
[approval request](README.md#5-approval-request).
