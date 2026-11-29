# Testing Strategy

Status: **Draft** (D-076, Stage 7 — Verification & Quality). Proposed strategy only.
No test suite, test data set, environment, target or result is approved or executed.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This document defines the planned verification approach for RailwayGO across eight
required test categories. It is a **framework for future approved slices**, not a claim
of coverage. Stage 7 entry requires approved slices
([workflow](../process/development-workflow.md#stage-7--verification--quality)); Stages
1–6 are not approved, so this strategy is **Draft/Hold analysis** produced at the
owner's explicit request. See [SR-006](../stages/07-quality/SR-006.md#9-approval-request).

All planned tests inherit the status of their source. A test derived from a
`Candidate`, `Blocked — Q-xxx` or Proposed ADR source can be written as a candidate but
cannot be counted as passed until the source is approved. This rule follows
[DoD-05](../planning/definition-of-done.md#2-dod-criteria) and the
[critical-path rules](../planning/sprint-plan.md#5-dependency-and-blocked-work-handling).

## 2. Testing principles and gates

| ID | Principle |
| -- | --------- |
| TST-P-01 | Documentation precedes tests; tests verify an approved slice, never create a requirement. |
| TST-P-02 | Synthetic data only; no production passenger data or real payment credentials are used in development or automated tests. |
| TST-P-03 | SSLCommerz **sandbox** may be used only with owner-supplied sandbox credentials in a labelled test environment; mocked gateway tests are the default for automation. |
| TST-P-04 | Every test is traceable to a requirement, use case, story/task, acceptance criterion and release criterion where applicable. |
| TST-P-05 | A `Blocked — Q-xxx` criterion is reported as blocked, not passed. |
| TST-P-06 | Browser-reported payment outcomes are never treated as authoritative; tests verify server-side state. |
| TST-P-07 | No numeric performance target, availability target, accessibility conformance level or compliance standard is assumed before owner approval. |
| TST-P-08 | No environment, provider, tool, test-data source or reviewer is named without the owner answer under Q-044/Q-045. |
| TST-P-09 | Security-sensitive tests cover deny-by-default, ownership and Operator scope on both read and write paths. |
| TST-P-10 | Evidence is linked in the slice/stage report; a verbal claim or a passing task count is insufficient. |

Entry gates for executing any category:

1. Stage 5 plan and the affected Stage 6 slice are approved under Q-008.
2. The relevant requirement and Stage 3 contract/data shape are approved.
3. Blocking questions and ADRs named in the test row are resolved or accepted.
4. The environment and synthetic data source are supplied under Q-044.
5. The reviewer is designated under Q-045.

## 3. Test environment and data model

The environment names below are **logical labels**, not provider or infrastructure choices.

| Label | Purpose | Payment rule | Evidence rule |
| ----- | ------- | ------------ | ------------- |
| `LOCAL` | Developer verification of pure logic and component states | Mocked gateway only | Local result linked to task ID |
| `AUTO` | Automated unit, integration, API and contract checks | Mocked gateway only; no live network | Deterministic fixture and result |
| `SANDBOX` | Manual/automated SSLCommerz integration checks | Owner-supplied sandbox credentials only; labelled as test | Redacted transaction reference; no real card data |
| `STAGE` | End-to-end rehearsal against approved deployment | Sandbox or mocked gateway only until owner decision | Approval record and environment identity |
| `PROD` | Not used for verification in this strategy | Real credentials prohibited in tests | Stage 8 release only, never automated test evidence |

Data rules:

- Booking, passenger, idempotency and gateway references are generated synthetic
  fixtures; no copied production values.
- Test amounts come from configuration fixtures and are **not** a fare or pricing rule.
- Logs capture correlation references and redacted metadata only; raw gateway payloads
  with sensitive fields are excluded from ordinary logs.
- Sandbox credential custody, storage and rotation remain open under Q-047.
- Test data cleanup is part of each test case; no retained real transaction is assumed.

## 4. Unit testing

| ID | Item | Plan |
| -- | ---- | ---- |
| TST-01 | Objective | Prove deterministic behaviour of isolated helpers before integration. |
| TST-02 | Scope | Validation helpers, error-code mapping, state-transition candidate functions, scope predicate helpers, idempotency-key handling helpers and pure formatting. |
| TST-03 | Techniques | Boundary values, table-driven cases, negative paths and equivalence classes. |
| TST-04 | Data/environment | Synthetic values in `LOCAL`/`AUTO`; no database, gateway or browser. |
| TST-05 | Evidence | Test name, input, expected output, source AC/FR ID and result linked to the task. |
| TST-06 | Exit | All applicable approved cases pass; no `Blocked — Q-xxx` case counted as passed. |
| TST-07 | Blockers | Stage 3 contract shapes; Q-025 seat rule; Q-027 outcome effects; Q-034 payment behaviour. |

## 5. Integration testing

| ID | Item | Plan |
| -- | ---- | ---- |
| TST-08 | Objective | Verify module boundaries and failure propagation. |
| TST-09 | Scope | API→MongoDB repository, Better Auth→principal mapping, booking→payment coupling, scope enforcement, error mapper and transaction/conditional-update paths. |
| TST-10 | Techniques | Real in-process modules with a disposable data store; mocked SSLCommerz adapter; injected faults for timeout, duplicate callback and partial failure. |
| TST-11 | Data/environment | Synthetic fixtures in `AUTO`; no production database. |
| TST-12 | Evidence | Boundary name, injected condition, before/after state, correlation ID and result. |
| TST-13 | Exit | Approved boundary cases pass; rollback and no-op duplicate cases verified. |
| TST-14 | Blockers | ADR-0007, ADR-0008, ADR-0009 and ADR-0010 acceptance; Q-021, Q-034, Q-036. |

## 6. API testing

| ID | Item | Plan |
| -- | ---- | ---- |
| TST-15 | Objective | Verify REST behaviour from outside the application boundary. |
| TST-16 | Scope | Endpoint status classes, request validation, field-safe errors, correlation envelope, authentication/authorization, ownership and Operator scope, idempotency and health endpoints. |
| TST-17 | Techniques | Positive/negative requests, malformed payloads, unknown identifiers, cross-role calls, replayed ids and safe error assertions. |
| TST-18 | Data/environment | `AUTO` for automated checks; `SANDBOX` only for gateway-facing endpoints after Q-044/Q-047. |
| TST-19 | Evidence | Request/response shape with redacted values, status class, correlation reference and linked AC ID. |
| TST-20 | Exit | Contract-approved cases pass; no internal detail in response; no unscoped staff result. |
| TST-21 | Blockers | Stage 3 REST contract/error catalogue; Q-011 framework decision; Q-038 correlation retention. |

## 7. End-to-end testing

| ID | Item | Plan |
| -- | ---- | ---- |
| TST-22 | Objective | Verify approved user journeys across web, API, data store and payment boundary. |
| TST-23 | Scope | Guest and registered passenger search → availability → seat selection → booking → payment → lookup/cancellation; staff journeys remain candidates and are excluded until approved. |
| TST-24 | Techniques | Browser-driven scripts with mocked gateway by default; one labelled sandbox path per approved payment scenario. |
| TST-25 | Data/environment | Synthetic passengers and bookings in `STAGE`; no real payment credentials. |
| TST-26 | Evidence | Journey ID, screenshots or DOM state, correlation references and final server-verified state. |
| TST-27 | Exit | Approved journey cases pass and browser state matches server-verified state. |
| TST-28 | Blockers | Q-024/Q-030–Q-032 passenger model; Q-025 seat rule; Q-027 outcome effects; Q-029 staff promotion. |

## 8. Database testing

| ID | Item | Plan |
| -- | ---- | ---- |
| TST-29 | Objective | Prove data integrity, concurrency safety and recoverability. |
| TST-30 | Scope | Schema/validation, required fields, unique idempotency and gateway-reference indexes, conditional updates, transactions, ownership/scope predicates, redaction and restore rehearsal. |
| TST-31 | Techniques | Concurrent writes, duplicate-key attempts, forced rollback, out-of-order updates and malformed document rejection. |
| TST-32 | Data/environment | Disposable synthetic data store in `AUTO`; no production dump. |
| TST-33 | Evidence | Before/after documents with redacted values, index definitions from approved design and result. |
| TST-34 | Exit | No partial booking/payment state, no duplicate application and no unscoped record returned. |
| TST-35 | Blockers | Stage 3 data model; ADR-0010 acceptance; Q-025, Q-027, Q-034, Q-038. |

## 9. Security testing

| ID | Item | Plan |
| -- | ---- | ---- |
| TST-36 | Objective | Detect unauthorized access, leakage and unsafe trust boundaries. |
| TST-37 | Scope | All items in the [security checklist](security-checklist.md#3-checklist); authn/authz negative tests, IDOR, Operator scope bypass, CSRF where cookies are used, injection, error disclosure, secrets scanning and dependency review. |
| TST-38 | Techniques | Role matrix traversal with unapproved roles denied, known-identifier access attempts, replayed callbacks, tampered return parameters, secret-pattern scans and redaction checks. |
| TST-39 | Data/environment | `AUTO`; adversarial synthetic inputs only. |
| TST-40 | Evidence | [CHK-ID](security-checklist.md#3-checklist), attack input summary, observed denial and reviewer sign-off. |
| TST-41 | Exit | No critical/high finding open; no `Critical` risk from [R-001–R-040](risk-register.md#4-risk-register) accepted by an agent. |
| TST-42 | Blockers | Q-007 standard, Q-021/Q-029 permissions, Q-036 scope, Q-038 retention, Q-045 reviewer; ADR-0007–ADR-0011 acceptance. |

No compliance certification or conformance level is claimed. Security testing verifies
only the controls and boundaries that are actually approved.

## 10. Performance testing

| ID | Item | Plan |
| -- | ---- | ---- |
| TST-43 | Objective | Understand behaviour under representative load without inventing objectives. |
| TST-44 | Scope | Search, availability read, seat assignment, booking creation, payment initiation and callback processing. |
| TST-45 | Techniques | Synthetic load profiles, repeated read/write mixes, concurrency conflict checks and resource observation. |
| TST-46 | Data/environment | Synthetic datasets in `STAGE`; no production traffic replay. |
| TST-47 | Evidence | Scenario, dataset size class, observed latency classes, error classes and resource notes; no claimed target before Q-046. |
| TST-48 | Exit | Owner-approved thresholds under Q-046 are met, or the gap is recorded as a blocking defect. |
| TST-49 | Blockers | Q-013/Q-033 data scope, Q-014 inventory source, Q-044 environment/data, Q-046 thresholds. |

## 11. Accessibility testing

| ID | Item | Plan |
| -- | ---- | ---- |
| TST-50 | Objective | Verify that approved screens are operable without relying on sight or colour alone. |
| TST-51 | Scope | Keyboard access, visible focus, labels and instructions, non-colour state, reduced motion, loading/empty/error states and screen-reader announcements. |
| TST-52 | Techniques | Manual keyboard traversal, assisted-technology spot checks and viewport checks from the approved matrix. |
| TST-53 | Data/environment | Synthetic content in `LOCAL`/`STAGE`. |
| TST-54 | Evidence | Screen/SCR ID, DS-A ID where applicable, observation and result. |
| TST-55 | Exit | No blocking accessibility defect on an approved screen; no conformance claim without Q-007. |
| TST-56 | Blockers | Q-007 standard/level, Q-040 device matrix and Stage 4 baseline approval. |

## 12. Defect management and exit criteria

| Severity | Meaning | Handling |
| -------- | ------- | -------- |
| `Blocker` | Critical risk realized, unapproved behaviour present or no safe path to test | Stop the affected slice; owner decision required. |
| `High` | Major risk realized; incorrect data, access or reconciliation likely | Fix before slice review; no deferral by agent. |
| `Medium` | Localized defect with a workaround | Record owner-visible disposition before release review. |
| `Low` | Cosmetic or documentation defect | Link to documentation change and verify in the same slice. |

Stage 7 exit requires no open blocking defect, documentation matching shipped behaviour
and owner acceptance
([workflow](../process/development-workflow.md#stage-7--verification--quality)). None of
these conditions can be met today because no slice exists. Completion evidence follows
[DoD-05](../planning/definition-of-done.md#2-dod-criteria),
[DoD-07](../planning/definition-of-done.md#2-dod-criteria) and
[RC-01–RC-10](../product/mvp-scope.md#10-mvp-release-criteria).

## 13. Evidence and traceability

Traceability chain:

`FR/SSL/NFR` → `UC-xxx` → `US-xxx`/`TSK-xxx` → `TST-xx`/`PT-xxx` → `AC-xxx` → `RC-xx`

- The canonical upstream matrix remains
  [use-case traceability](../use-cases/use-case-traceability.md).
- Payment evidence is planned in [payment testing](payment-testing.md#4-test-case-catalogue).
- Risk evidence is planned in [risk treatment](risk-register.md#5-treatment-rules).
- Slice and stage reports link the evidence; no result is recorded in application code.

## 14. Open inputs required before execution

| Input | Why needed | Question / status |
| ----- | ---------- | ----------------- |
| Approved Stage 6 slices | Stage 7 entry | Q-008 — open |
| Security/accessibility standard and level | Defines conformance claims | Q-007 — open |
| Test environments, data sources and providers | Defines executable evidence | Q-044 — open |
| Code/test reviewer | DoD-07 and checklist sign-off | Q-045 — open |
| Sandbox credential custody and rotation | Safe SSLCommerz sandbox use | Q-047 — open |
| Latency, error and availability thresholds | Converts observations into pass/fail | Q-046 — open |
| Seat hold/expiry and cancellation effects | Defines booking test outcomes | Q-025, Q-026 — open |
| Payment verification and outcome rules | Defines verified state tests | Q-027, Q-034 — open |
| Operator scope dimensions | Defines scope test cases | Q-036 — open |
| Log sink, retention and alert rules | Defines observability evidence | Q-038 — open |

## 15. Approval request

Approval of D-076 as analysis would not approve a test, environment, provider, target,
reviewer or execution result. See
[SR-006](../stages/07-quality/SR-006.md#9-approval-request).
