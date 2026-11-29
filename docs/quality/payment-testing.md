# Payment Testing

Status: **Draft** (D-078, Stage 7 — Verification & Quality). Proposed payment test
cases only. No case is executable or executed until its source is approved.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This document defines planned payment verification for the SSLCommerz integration. It
covers the nine requested scenarios plus boundary cases for verification, callback
ordering, concurrency and environment isolation. It is written from Draft
[payment architecture](../architecture/payment-architecture.md) and Proposed
[ADR-0009](../decisions/ADR-0009-sslcommerz-payment-module.md); therefore all internal
outcomes remain candidate under Q-027 and Q-034.

**Never use real payment credentials in development or automated tests.** Sandbox
credentials are test-only, owner-supplied, labelled and never copied from production.
Mocked-gateway tests are the default for automation.

Stage 7 entry requires approved slices
([workflow](../process/development-workflow.md#stage-7--verification--quality)); none
exists. See [SR-006](../stages/07-quality/SR-006.md#9-approval-request).

## 2. Environment and credential rules

| Rule ID | Rule |
| ------- | ---- |
| PT-E-01 | `AUTO` tests use a mocked SSLCommerz adapter; no live gateway call. |
| PT-E-02 | `SANDBOX` tests use only owner-supplied SSLCommerz **sandbox** credentials in a labelled test environment. |
| PT-E-03 | Real/production merchant credentials, live transaction data and real card details are prohibited in `LOCAL`, `AUTO`, `SANDBOX` and `STAGE`. |
| PT-E-04 | Sandbox credential storage, access and rotation require the owner answer under Q-047; no credential value is recorded in documentation. |
| PT-E-05 | Test amounts are fixture configuration values, not a fare, fee or pricing rule. |
| PT-E-06 | Gateway payload evidence is redacted; only correlation reference, transaction reference and outcome class are retained where retention is approved (Q-038). |
| PT-E-07 | A browser return parameter is never an expected-result authority; expected state is read from the server after verification. |
| PT-E-08 | Each case creates synthetic booking/passenger data and cleans it up; no production document is used as a fixture. |

## 3. Mocked gateway and sandbox design

### 3.1 Mocked gateway (`AUTO`)

The mock is a deterministic test double behind the approved payment adapter boundary.
It supports:

- initiation response with a synthetic session reference;
- verification responses for verified success, verified failure, verified cancellation,
  pending and not-verified;
- IPN delivery with controllable order, duplication and delay;
- fault injection for timeout, connection failure and malformed response;
- assertion hooks for "verification called before state change" and "no client secret
  supplied";
- correlation propagation from initiation through callback to audit event.

The mock does not define SSLCommerz behaviour. It verifies only the contract approved
under Q-034.

### 3.2 SSLCommerz sandbox (`SANDBOX`)

- Used for a labelled subset of cases after Q-044/Q-047 are answered.
- Confirms transport, credential placement and gateway-visible hand-off without real
  credentials.
- Evidence records environment name, redacted transaction reference and outcome class.
- Any sandbox ambiguity is resolved by owner answer or ADR; it is not inferred from a
  sandbox response.

## 4. Test case catalogue

| ID | Scenario | Preconditions / data | Steps | Planned expected result | Environment | Source / status | Evidence |
| -- | -------- | -------------------- | ----- | ----------------------- | ----------- | --------------- | -------- |
| PT-001 | Successful payment | Synthetic booking in approved pending state; mocked verified success | Initiate → return → verify → IPN success → read server state | Verified success recorded once; booking transition follows only the approved rule; no ticket claim before Q-018/Q-027 | `AUTO`, `SANDBOX` | SSL-001–SSL-004, SSL-006, Q-027, Q-034 — Blocked | Transaction ID, state before/after, audit event |
| PT-002 | Failed payment | Synthetic booking; mocked verified failure | Initiate → return failure → verify → read state | Failure recorded; no confirmation transition; safe passenger message | `AUTO`, `SANDBOX` | SSL-002, SSL-006, Q-027 — Blocked | Outcome class and no-transition evidence |
| PT-003 | Cancelled payment | Synthetic booking; mocked verified cancellation | Initiate → passenger cancel at gateway → callback → verify | Cancelled recorded; no confirmation transition; no fee/refund rule asserted | `AUTO`, `SANDBOX` | SSL-003, SSL-005, Q-026, Q-027 — Blocked | Outcome class and state snapshot |
| PT-004 | Invalid payment verification | Valid transaction; tampered signature/verification material or unknown gateway reference | Send forged return and forged IPN; attempt state read | Rejected and audited; no booking change; no sensitive verification material logged | `AUTO` | SSL-006, DV-003, R-023, Q-034 — Blocked | Rejection result, redacted audit event |
| PT-005 | Duplicate IPN notifications | Verified success already applied | Deliver identical IPN twice, then concurrently | First applies once; later deliveries are no-op with duplicate audit; no second transition | `AUTO`, `SANDBOX` | SSL-007, SSL-009, R-024, ADR-0010 — Blocked | Event chain and transaction state |
| PT-006 | Delayed payment confirmation | Pending outcome followed by delayed verified success | Deliver pending → call return with success parameters before verification → delayed verified IPN | Pending remains until verified; late verified outcome applied once; no state regression from browser values | `AUTO` | SSL-004, SSL-010, Q-027, Q-034 — Blocked | Timeline of events and final verified state |
| PT-007 | Booking expiration during payment | Synthetic booking near an **unapproved** expiry boundary | Start payment → advance synthetic clock past candidate expiry → deliver verified success | Both candidate rules are reported as alternatives; no automatic confirm/expire rule is treated as approved | `AUTO` | Q-025, FR-BOK-003, R-027 — Blocked | Candidate-rule results labelled `Q-025`, owner decision link |
| PT-008 | Duplicate transaction attempts | Same idempotency key and booking; injected retry after timeout | Submit initiation twice sequentially and concurrently | One transaction record and one gateway initiation effect; second reuses or is rejected per approved rule | `AUTO` | SSL-008, SSL-009, R-026, ADR-0010 — Blocked | Unique-index evidence and request count |
| PT-009 | Payment success with booking update failure | Verified success; injected write/transaction failure after gateway success | Deliver verified success → force booking update failure → observe retry | No confirmed booking state; verified outcome retained for reconciliation; no duplicate charge on retry | `AUTO` | SSL-010, NFR-REL-001, R-028 — Blocked | Failure injection log, redacted outcome record |
| PT-010 | Tampered browser return | Real verified outcome with attacker-modified return parameters | Modify amount/reference/status in return URL; request outcome | Browser values ignored; server-verified state unchanged; safe denial | `AUTO`, `SANDBOX` | PA-02, SSL-006, R-022 — Blocked | Tampered request and unchanged state |
| PT-011 | Verified unknown transaction | Validly signed callback for unknown internal reference | Deliver callback | Reject/flag for investigation; no booking change; correlation retained | `AUTO` | SSL-006, SSL-008, Q-034 — Blocked | Investigation flag and no-change evidence |
| PT-012 | Gateway timeout during initiation | Mocked timeout or sandbox-labelled fault | Initiate with bounded retry policy | Request terminates safely; no implicit payment; retry does not create duplicate effect | `AUTO`, `SANDBOX` | SSL-001, EI-001, R-032 — Blocked | Timeout class and idempotency result |
| PT-013 | IPN before browser return | Synthetic booking; callback generated first | Deliver IPN → later open return page | Callback verification determines state; return page reads server state; no ordering assumption | `AUTO` | SSL-007, SSL-010, Q-034 — Blocked | Event order and final state |
| PT-014 | Success return before callback | Synthetic booking; return before IPN | Open return → observe state → deliver verified IPN | Pending or candidate state until verified; no passenger-facing settlement claim | `AUTO`, `SANDBOX` | SSL-002, SSL-006, Q-018, Q-027 — Blocked | State timeline and copy review |
| PT-015 | Concurrent duplicate callbacks | Two distinct callbacks with same gateway reference | Deliver simultaneously | Conditional update allows one application; other is no-op; no double booking/payment effect | `AUTO` | SSL-009, SSL-010, R-024, ADR-0010 — Blocked | Concurrency test result and index evidence |
| PT-016 | Out-of-order verified events | Earlier and later verified events with version marker | Deliver newer then older event | Older event cannot overwrite newer state; rule applied only if Q-034 approves ordering semantics | `AUTO` | SSL-010, R-025, Q-034 — Blocked | Version/conditional update evidence |
| PT-017 | Secret exposure scan | Approved config references; synthetic secret placeholders | Build/test bundle and scan logs/artifacts | No merchant credential, verification material or full card data in client bundle, test artifact or log | `AUTO` | NFR-SEC-002, SC-002, R-029, R-030 — Blocked | Secret-scan output and config review |
| PT-018 | Refund/cancellation effect | Q-026 unresolved; no refund rule fixture | Attempt refund-triggering scenario | Case remains `Blocked — Q-026`; no fee/refund behaviour is asserted | Not runnable | Q-026, FR-BOK-003 — Blocked | Link to owner answer when available |
| PT-019 | Correlation propagation | Synthetic correlation reference | Initiate → callback → verification → audit | Same reference appears in redacted events across boundaries | `AUTO`, `SANDBOX` | NFR-DI-001, ADR-0011, Q-038 — Blocked | Correlated event sample |
| PT-020 | Mock fault injection | Mocked malformed response and invalid status class | Inject faults during verification and callback | Safe dependency error; no state change; internal detail stays in logs | `AUTO` | NFR-REL-001, R-039, ADR-0011 — Blocked | Fault result and error-envelope evidence |
| PT-021 | Sandbox environment identity | Sandbox configuration labelled; no production value present | Initiate sandbox hand-off and inspect config | Output identifies test environment; no real credential used; transaction marked synthetic | `SANDBOX` | A-058, A-061, Q-044, Q-047 — Blocked | Config review and redacted transaction reference |
| PT-022 | Callback acknowledgement replay | Gateway-expected acknowledgement undefined until Q-034 | Replay callback after acknowledgement | No second state effect; acknowledgement behaviour matches approved rule only | `AUTO` | SSL-007, Q-034 — Blocked | Replay result and approval link |

## 5. Execution order and dependencies

1. Resolve `Q-034` (verification/IPN/deduplication), `Q-027` (outcome effects),
   `Q-025` (seat rule) and `Q-026` (cancellation/refund effects).
2. Accept the relevant ADRs and approve Stage 3 contracts and state catalogue.
3. Approve a Stage 6 slice containing only the payment boundary changes.
4. Supply environment, data-source and sandbox-credential answers under Q-044/Q-047.
5. Run `AUTO` cases first; run labelled `SANDBOX` cases only after steps 1–4.
6. Record blocked cases separately; never convert a candidate alternative into an
   approved expected result.

## 6. Planned exit criteria

| ID | Criterion |
| -- | --------- |
| PT-X-01 | Every applicable, unblocked case passes with linked redacted evidence. |
| PT-X-02 | No verified payment event changes booking state more than once. |
| PT-X-03 | No browser return value is accepted as authoritative. |
| PT-X-04 | No real payment credential or production data appears in any test environment or artifact. |
| PT-X-05 | Secrets and sensitive payload fields are absent from client bundle and logs. |
| PT-X-06 | Every `Blocked — Q-xxx` case remains reported as blocked. |
| PT-X-07 | Reviewer under Q-045 signs off against [CHK-029–CHK-035](security-checklist.md#3-checklist). |
| PT-X-08 | Owner acceptance is recorded; no release or deployment is implied. |

These criteria are proposed only. Stage 7 exit also requires the
[testing strategy](testing-strategy.md#12-defect-management-and-exit-criteria) and
[DoD](../planning/definition-of-done.md#2-dod-criteria).

## 7. Approval request

Approval of D-078 as analysis would not approve a payment behaviour, gateway rule,
test result, sandbox credential or production transaction. See
[SR-006](../stages/07-quality/SR-006.md#9-approval-request).
