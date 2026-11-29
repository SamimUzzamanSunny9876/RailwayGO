# Risk Register

Status: **Draft** (D-075, Stage 7 — Verification & Quality). Preliminary risk
analysis only. No test has been executed, no risk has been accepted and no control is
approved.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This document is the canonical register of preliminary risks (`R-001`–`R-040`) for
RailwayGO. It is written from the owner-supplied stack, the Draft
[SRS](../requirements/srs.md), Draft [architecture](../architecture/software-architecture.md),
candidate [workflows](../workflows/) and the Draft
[Stage 5 plan](../planning/roadmap.md). It does **not** approve a requirement,
permission, payment rule, threshold, control, test result or release.

Stage 7 entry requires approved slices
([workflow](../process/development-workflow.md#stage-7--verification--quality)); Stages
1–6 are not approved and no slice exists. This register is therefore **Draft/Hold
analysis** produced at the owner's explicit request. See
[SR-006](../stages/07-quality/SR-006.md#9-approval-request).

## 2. Rating method

Probability and impact are qualitative exposure ratings, **not measured frequencies,
service-level objectives or accepted risk appetite**. No historical defect, incident or
traffic data exists yet.

| Term | Definition |
| ---- | ---------- |
| Probability — `Unlikely` | No current proposed path creates the exposure, or it requires bypass of an accepted control. |
| Probability — `Possible` | The exposure is reachable through an unresolved rule, integration condition or implementation gap. |
| Probability — `Likely` | The exposure is directly present in a candidate flow or unresolved baseline and would recur without a decision. |
| Impact — `Minor` | Limited and recoverable; no booking, payment or access-correctness effect. |
| Impact — `Major` | Incorrect data, denied service or reconciliation effort; recoverable with investigation. |
| Impact — `Critical` | Unauthorized access, double booking, double charge, data exposure or unrecoverable state. |

Severity matrix:

| Probability \ Impact | Minor | Major | Critical |
| -------------------- | ----- | ----- | -------- |
| Unlikely | Low | Medium | High |
| Possible | Medium | High | Critical |
| Likely | Medium | High | Critical |

`Critical` and `High` rows require explicit treatment before any affected Stage 6 slice
can be proposed. A `Blocked` source means the mitigation cannot be executed until the
named question or ADR is resolved.

## 3. Scope and source status

| Source | Status | Consequence for this register |
| ------ | ------ | ----------------------------- |
| [SC-004](../requirements/srs.md#8-system-constraints), [Q-021](../foundation/open-questions.md) | Three roles confirmed; boundaries open | Staff access is analysed but not granted. |
| [Q-016, Q-029](../foundation/open-questions.md), [role matrix](../workflows/role-permission-matrix.md) | Candidate duties only | Admin/Operator risks assume no permission until approved. |
| [Q-014, EI-002](../requirements/srs.md), [Q-033](../foundation/open-questions.md) | No official inventory source | Availability claims are risks, not facts. |
| [Q-025, Q-027](../foundation/open-questions.md) | Seat and payment outcome rules open | Competing candidate behaviours are tested as alternatives, never selected here. |
| [ADR-0009](../decisions/ADR-0009-sslcommerz-payment-module.md), [payment architecture](../architecture/payment-architecture.md#7-transaction-management) | Proposed | Idempotency and atomic update are controls to verify, not implemented behaviour. |
| [ADR-0010](../decisions/ADR-0010-mongodb-data-access.md) | Proposed | No schema, index or transaction rule is approved. |
| [Q-007, Q-037, Q-038](../foundation/open-questions.md) | Standards, deployment and observability open | No compliance, environment, retention or alert claim is made. |
| [Q-044–Q-045](../foundation/open-questions.md) | Environments/test data and reviewer open | No environment or reviewer is assumed. |

## 4. Risk register

| ID | Area | Description | Probability | Impact | Severity | Mitigation | Contingency | Sources |
| -- | ---- | ----------- | ----------- | ------ | -------- | ---------- | ----------- | ------- |
| R-001 | Authentication | [ADR-0007](../decisions/ADR-0007-better-auth-integration.md) is Proposed; a misconfigured Better Auth boundary could leave endpoints unauthenticated. | Possible | Critical | Critical | Accept or reject the ADR; verify auth on every protected route; deny by default. | Block the affected slice, disable exposed routes, invalidate sessions and record an incident. | SC-003; Q-005; ADR-0007 |
| R-002 | Authorization | A client-supplied role or claim is trusted, enabling privilege escalation. | Possible | Critical | Critical | Derive roles server-side; ignore client role claims; test negative privilege paths. | Revoke affected tokens, deny the route and audit all decisions. | NFR-SEC-001; AC-001; ADR-0008 |
| R-003 | Unauthorized access | Booking lookup omits an ownership predicate, allowing one passenger to read another booking. | Possible | Major | High | Enforce server-side ownership; return opaque not-found; test cross-owner reads. | Disable lookup, preserve evidence and require owner decision before re-enable. | FR-PAX-002; Q-021; Q-030 |
| R-004 | Unauthorized access | Guest retrieval depends on an undecided mechanism and could be guessed or enumerated. | Possible | Major | High | Resolve Q-030; use a non-enumerable mechanism and rate-limit candidate controls. | Suspend guest retrieval; verify ownership manually before disclosing data. | FR-AUTH-001; Q-030; A-030 |
| R-005 | Credential security | Credentials or session tokens leak into the browser bundle, logs or error responses. | Unlikely | Critical | High | Backend-only secret references; redaction rules; secret scanning before release. | Rotate credentials, invalidate sessions, purge affected logs and block release. | NFR-SEC-002; ADR-0007; SC-002 |
| R-006 | Authentication | Cookie and CSRF behaviour is undecided; state-changing requests could be forged. | Possible | Major | High | Resolve Q-005/Q-031; apply CSRF protection if cookies are used; verify origin. | Disable state-changing endpoints, invalidate cookies and record exposure review. | Q-005; Q-031; SC-003 |
| R-007 | Admin/Operator permissions | Unconfirmed Admin/Operator duties are implemented as real permissions, over-granting staff. | Likely | Critical | Critical | Keep all staff work `Candidate`; resolve Q-016/Q-021/Q-029 before any route exists. | Remove staff UI and routes; deny by default until an approved matrix exists. | FR-ADM-003; FR-OPR-003; Q-016; Q-029 |
| R-008 | Operator scope | Scope is taken from query parameters or applied after fetch, bypassing an Operator boundary. | Likely | Critical | Critical | Apply OS-01–OS-08: mandatory scope argument, server-side predicate and post-read assertion. | Disable Operator queries, audit scope decisions and deny cross-scope results. | SC-004; Q-036; ADR-0008 |
| R-009 | Admin permissions | Admin is treated as a universal data superset instead of a governance-only candidate. | Possible | Critical | Critical | Enumerate approved permissions explicitly; no implicit role inheritance. | Revoke Admin data routes; restore governance-only boundary. | A-031; A-040; Q-021 |
| R-010 | Cross-role access | Assisted booking, escalation or delegation hypotheses are treated as approved flows. | Unlikely | Major | Medium | Keep Q-022/Q-028 outputs labelled hypotheses; implement no hand-off route. | Remove the flow and restate it as candidate analysis. | Q-022; Q-028; A-028 |
| R-011 | MongoDB integrity | No approved Stage 3 contract or schema allows incompatible documents to be written. | Likely | Major | High | Complete Stage 3; validate at the repository boundary; test migration of synthetic documents. | Halt writes, quarantine invalid documents and replay only from an approved source. | SC-002; DEP-15; Q-002 |
| R-012 | MongoDB integrity | Missing unique indexes on idempotency key or gateway reference permit duplicate records. | Possible | Critical | Critical | Accept ADR-0010; create unique indexes only under an approved slice; test concurrent inserts. | Freeze payment initiation, reconcile duplicates and obtain owner decision on correction. | SSL-008; SSL-009; ADR-0010 |
| R-013 | MongoDB integrity | Booking and payment writes are not atomic, leaving a paid booking without confirmed state. | Possible | Critical | Critical | Use approved session/transaction and conditional-update rules; test rollback paths. | Stop confirmation transitions, reconcile verified outcomes and withhold ticket claims. | SSL-010; FR-BOK-002; ADR-0010 |
| R-014 | Operator scope | A post-fetch filter is used instead of a scoped query, exposing out-of-scope data to logs or memory. | Possible | Major | High | Put scope predicate in the repository query; assert it again after read. | Disable the endpoint, purge exposed data from logs and review scope evidence. | OS-02; OS-04; OS-05 |
| R-015 | Data protection | Passenger details or gateway payloads are retained or logged beyond the approved need. | Possible | Critical | Critical | Minimise fields after Q-030/Q-031; apply redaction; resolve retention Q-038. | Purge affected logs, restrict access and report the exposure to the owner. | NFR-SEC-002; Q-030; Q-038 |
| R-016 | Seat availability | Availability is presented as authoritative although no official inventory source is confirmed. | Likely | Major | High | Resolve Q-014; label any derived value as non-official until a source is approved. | Disable availability claims and replace with explanatory copy. | EI-002; FR-SEA-003; Q-014 |
| R-017 | Seat availability | Cached or stale availability allows a seat to appear free after it has been taken. | Likely | Critical | Critical | Use conditional assignment after Q-025; correlate read version with write. | Pause seat selection, reconcile conflicts and restore availability from an approved source. | BR-002; Q-025; Q-014 |
| R-018 | Seat selection | Hold and expiry rules are undefined, causing premature release or indefinite reservation. | Likely | Major | High | Tests cover both candidate alternatives; implement neither before Q-025 is answered. | Pause checkout, release or restore seats only under a recorded decision. | Q-025; FR-SEAT-003; DEP-03 |
| R-019 | Concurrent bookings | Two passengers select the same seat in parallel and both are recorded. | Likely | Critical | Critical | Conditional update/version marker; unique seat assignment rule after approval. | Cancel one booking, reassign the seat and apply only an approved refund rule. | BR-002; DV-002; Q-025 |
| R-020 | Double booking | Payment succeeds after the seat was reassigned, producing a paid but unseated booking. | Possible | Critical | Critical | Tie transaction outcome to seat version and synchronise verified state atomically. | Withhold confirmation, manually review and reconcile under Q-026/Q-027. | SSL-010; Q-025; Q-027 |
| R-021 | Booking lifecycle | Outcome effects remain candidate, so success may be displayed without an approved transition. | Likely | Major | High | Resolve Q-027; derive UI state from verified server state only. | Freeze transitions and display a generic pending outcome. | FR-BOK-002; SSL-002–SSL-005; Q-027 |
| R-022 | Payment verification | Browser return parameters are treated as proof of payment. | Possible | Critical | Critical | Follow PA-02: verify with SSLCommerz server-side before any booking change. | Reject unverified state and re-verify through the gateway. | SSL-006; EI-001; ADR-0009 |
| R-023 | Payment callback | A forged IPN is accepted because authenticity is not verified. | Possible | Critical | Critical | Verify authenticity first; reject and audit unknown or invalid events. | Lock callback processing, rotate verification material and review all applied events. | SSL-006; SSL-007; Q-034 |
| R-024 | Duplicate IPN | The same verified IPN is applied more than once, duplicating a transaction or state change. | Likely | Critical | Critical | Idempotency key, unique gateway reference and no-op duplicate handling. | Reconcile duplicates, correct state once and audit the event chain. | SSL-009; SSL-007; ADR-0010 |
| R-025 | Payment callback | Delayed or out-of-order callbacks overwrite a newer verified state. | Possible | Major | High | Conditional updates and version markers; no assumed ordering rule. | Re-evaluate verified events and apply only the rule approved under Q-034. | SSL-010; Q-034; ADR-0010 |
| R-026 | Duplicate transaction | Retry after a network failure creates two payment initiations or charges. | Possible | Critical | Critical | Reuse idempotency key; enforce unique index; verify before any retry effect. | Stop retries, reconcile with SSLCommerz and apply an approved refund rule. | SSL-008; SSL-009; EI-001 |
| R-027 | Booking expiration | A booking expires while payment is in flight and no approved rule resolves the conflict. | Possible | Major | High | Resolve Q-025; test both candidate expiry behaviours; never auto-confirm. | Hold confirmation for manual review under an owner-approved rule. | Q-025; FR-BOK-003; SSL-010 |
| R-028 | Payment/booking failure | Gateway reports success but the booking update fails after the callback. | Possible | Critical | Critical | Apply transaction and booking update atomically; record verified outcome for reconciliation. | Withhold ticket state, retain redacted evidence and reconcile before passenger messaging. | SSL-010; NFR-REL-001; ADR-0010 |
| R-029 | Payment security | Merchant credentials or verification material appear in client code or ordinary logs. | Unlikely | Critical | High | Backend environment/secret references only; redaction and secret scanning. | Rotate credentials, remove from bundle/logs and block release. | NFR-SEC-002; SC-002; ADR-0009 |
| R-030 | Environment isolation | Sandbox and production configuration are confused, causing test charges or production data exposure. | Unlikely | Critical | High | Explicit environment labels; sandbox-only in development/automated tests; never real credentials. | Isolate the environment, stop test runs and reconcile affected transactions. | A-058; A-061; Q-044; Q-047 |
| R-031 | Server availability | API or MongoDB failure interrupts search, booking or lookup. | Possible | Major | High | Health/readiness probes, safe dependency errors and bounded retries. | Serve documented degraded state, retry after recovery and report through an owner-approved channel. | NFR-AVA-001; NFR-REL-001; SC-002 |
| R-032 | External integration | SSLCommerz timeout or outage leaves requests hanging or outcomes unknown. | Possible | Major | High | Timeouts, bounded retry, no speculative confirmation and circuit-breaker candidate. | Show pending outcome, reconcile with the gateway and avoid duplicate initiation. | EI-001; SSL-001; Q-034 |
| R-033 | Performance | Search and availability reads become slow once real data and concurrency exist. | Possible | Major | High | Approved indexes and query shapes after Stage 3; latency classes, no invented target. | Degrade to a read-only explanatory view and investigate with synthetic data. | NFR-PERF-001; Q-013; Q-046 |
| R-034 | Availability | Auth or payment endpoints are exhausted by abusive retries or oversized input. | Possible | Major | High | Input validation, request limits and rate limiting as an owner-approved control. | Block abusive clients, queue or shed load and preserve audit evidence. | Q-007; NFR-SEC-001; ADR-0011 |
| R-035 | Observability | No approved sink, retention or alert rule means failures remain undetected. | Likely | Major | High | Resolve Q-038; structured correlated events and owner-approved alerts. | Manual log review, incident log and temporary monitoring agreed by the owner. | Q-038; NFR-DI-001; ADR-0011 |
| R-036 | External integration | An eventual inventory provider is unavailable, making availability claims unreliable. | Possible | Major | High | Abstract provider boundary; no official-inventory claim without Q-014. | Hide availability values and use non-inventory explanatory content only. | EI-002; Q-014; Q-036 |
| R-037 | Supply chain | A vulnerable frontend, auth or gateway dependency compromises the application. | Possible | Critical | Critical | Dependency scanning, review and owner-approved update policy; no unrecorded library. | Isolate the service, patch or roll back and review access logs. | Q-007; Q-042; SC-002 |
| R-038 | Deployment | Unapproved deployment or network configuration exposes services or secrets. | Possible | Critical | Critical | Resolve Q-037; record deployment decision; review environment configuration and isolation. | Roll back to last approved configuration and rotate exposed secrets. | Q-037; SC-002; ADR-0006 |
| R-039 | Error disclosure | Framework errors reveal internal detail or gateway diagnostics to clients. | Possible | Major | High | Central error mapper, generic `500`, field-safe validation and correlation IDs. | Patch mapper, redact logs and review any exposed responses. | NFR-DI-001; NFR-REL-001; ADR-0011 |
| R-040 | Quality standard | No approved accessibility/security conformance standard leaves release quality undefined. | Likely | Minor | Medium | Resolve Q-007; use guidance checks without claiming conformance. | Block any compliance claim and document the gap for owner decision. | Q-007; NFR-ACC-001; RC-08 |

## 5. Treatment rules

1. `Critical` risks cannot be accepted by an agent. The project owner must record an
   explicit decision under [Q-001](../foundation/open-questions.md).
2. `High` risks require a mitigation owner, a recorded test case and evidence before an
   affected slice is proposed.
3. A risk whose source is `Blocked` by `Q-xxx` remains open even if a test passes; the
   test can only verify the candidate alternative.
4. [Security testing](testing-strategy.md#7-security-testing) and
   [payment testing](payment-testing.md) provide the planned verification evidence for
   rows above. No result exists today.
5. Risk status is reported in the active stage report using the
   [progress tracking strategy](../planning/sprint-plan.md#7-progress-tracking-strategy);
   no velocity or percentage-complete measure is invented.

## 6. Approval request

Approval of D-075 as analysis would not accept a risk, approve a control, authorize a
test against a live system or permit implementation. See
[SR-006](../stages/07-quality/SR-006.md#9-approval-request).
