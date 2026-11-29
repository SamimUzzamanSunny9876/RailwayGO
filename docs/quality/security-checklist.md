# Security Checklist

Status: **Draft** (D-077, Stage 7 — Verification & Quality). Proposed controls only;
no item is verified, approved or authorized for implementation.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This checklist is the canonical verification register for security-sensitive controls
(`CHK-001`–`CHK-040`). It translates Draft
[security architecture](../architecture/security-architecture.md), the Proposed
[ADR-0004–ADR-0011](../decisions/README.md) and the [risk register](risk-register.md#4-risk-register)
into evidence requirements. It grants no permission, credential policy, compliance
claim or deployment approval.

Stage 7 entry requires approved slices
([workflow](../process/development-workflow.md#stage-7--verification--quality)); none
exists. Every current status is therefore `Not verified`, `Blocked` or `Draft`. See
[SR-006](../stages/07-quality/SR-006.md#9-approval-request).

## 2. How to use

1. A control can be marked `Verified` only after the named evidence is linked in a
   slice/stage report by the reviewer designated under Q-045.
2. `N/A` requires a written justification and cannot be used for CHK-001–CHK-012,
   CHK-021–CHK-028 or CHK-037–CHK-040.
3. A `Blocked — Q-xxx` item stays open even if a candidate implementation appears to
   behave safely; the question is not a decision.
4. No item may be signed off by its author; see
   [CR-01–CR-08](../planning/definition-of-done.md#4-code-review-requirements).
5. No real payment credentials, production data or copied passenger records are used
   to produce evidence.

## 3. Checklist

| ID | Area | Control / verification | Source / status | Evidence required | Current status |
| -- | ---- | ---------------------- | --------------- | ----------------- | -------------- |
| CHK-001 | Authentication | Better Auth integration boundary is accepted before any auth route exists. | Q-005; ADR-0007 Proposed; R-001 | Accepted ADR ID; route inventory showing denial by default | Blocked — ADR/Q-005 |
| CHK-002 | Authentication | No custom credential store is introduced. | ADR-0007 Proposed; SC-003 | Architecture review record | Draft / Not verified |
| CHK-003 | Authentication | Protected endpoints reject missing or invalid sessions with generic `401`. | NFR-SEC-001; ADR-0008 | Negative API test results | Blocked — Stage 6 slice |
| CHK-004 | Authentication | Credential or session values never appear in browser bundle, logs or error bodies. | NFR-SEC-002; R-005 | Secret scan and log-redaction evidence | Draft / Not verified |
| CHK-005 | Authentication | Cookie/session and CSRF behaviour is decided before state-changing routes are approved. | Q-005; Q-031; R-006 | Owner answer and accepted ADR | Blocked — Q-005/Q-031 |
| CHK-006 | Authorization | Deny-by-default applies to every route and repository method. | ADR-0008 Proposed; NFR-SEC-001 | Deny matrix with role/route results | Blocked — ADR acceptance |
| CHK-007 | Authorization | Client-supplied role or scope claims are ignored. | AC-001; ADR-0008; R-002 | Tampered-request test result | Draft / Not verified |
| CHK-008 | Authorization | Passenger read/write is restricted to owned resources; denial is opaque. | FR-PAX-002; Q-021; R-003 | Cross-owner negative test evidence | Blocked — Q-021 |
| CHK-009 | Guest access | Guest retrieval uses an approved, non-enumerable mechanism. | FR-AUTH-001; Q-030; R-004 | Owner answer and negative enumeration tests | Blocked — Q-030 |
| CHK-010 | Unauthorized access | Unknown resource identifiers do not reveal existence. | ADR-0011 Proposed; NFR-SEC-001 | Opaque `404` response evidence | Draft / Not verified |
| CHK-011 | Rate abuse | Rate limiting for auth/payment endpoints is approved before thresholds are configured. | Q-007; R-034 | Owner decision; threshold not invented | Blocked — Q-007 |
| CHK-012 | Audit | Authentication failures and authorization denials append redacted audit events. | ADR-0011 Proposed; Q-038 | Structured event sample with correlation ID | Blocked — Q-038 |
| CHK-013 | Admin permissions | No Admin duty or permission exists until Q-016/Q-021/Q-029 are answered. | A-031; A-040; Q-029; R-007 | Approved permission matrix or absence-of-route evidence | Blocked — Q-029 |
| CHK-014 | Admin permissions | Admin is not an implicit universal data superset. | A-040; Q-021; R-009 | Role traversal test result | Draft / Not verified |
| CHK-015 | Admin permissions | Governance/configuration changes, if approved, append audit records. | FR-ADM-003–FR-ADM-005; Q-038 | Append-only event evidence | Blocked — Q-038 |
| CHK-016 | Operator permissions | Operator scope dimensions and assignment authority are approved. | Q-036; ADR-0008; R-008 | Owner answer and accepted scope definition | Blocked — Q-036 |
| CHK-017 | Operator scope | Repository methods require a server-side scope context (OS-01). | OS-01; ADR-0008 | Code review record after slice approval | Draft / Not verified |
| CHK-018 | Operator scope | Unscoped list/read methods are absent from Operator surfaces (OS-02). | OS-02; R-014 | Route/repository inventory | Draft / Not verified |
| CHK-019 | Operator scope | Scope is never accepted from a query parameter (OS-03). | OS-03; Q-036 | Tampered-request test result | Draft / Not verified |
| CHK-020 | Operator scope | Scope predicate is applied to reads and writes (OS-04) and asserted after read (OS-05). | OS-04; OS-05 | Query and post-read assertion evidence | Draft / Not verified |
| CHK-021 | Operator scope | Cross-scope access is denied even when the resource ID is known (OS-07). | OS-07; R-008 | Known-identifier negative test | Draft / Not verified |
| CHK-022 | Cross-role | No assisted booking, escalation or delegation route exists without approval. | Q-022; Q-028; R-010 | Route inventory and approval record | Blocked — Q-022/Q-028 |
| CHK-023 | MongoDB integrity | Stage 3 schema/contract is approved before documents are written. | SC-002; DEP-15 | Contract ID and validation evidence | Blocked — Stage 3 |
| CHK-024 | MongoDB integrity | Unique indexes for idempotency key and gateway reference are approved and tested. | SSL-008; SSL-009; ADR-0010; R-012 | Index definition and concurrent-insert result | Blocked — ADR/Stage 3 |
| CHK-025 | MongoDB integrity | Booking and payment state changes are atomic and conditionally updated. | SSL-010; ADR-0010; R-013 | Transaction/rollback evidence | Blocked — ADR/Q-027 |
| CHK-026 | MongoDB integrity | Application database account is least-privilege and network-restricted. | SC-002; Q-037; R-031 | Deployment decision and access review | Blocked — Q-037 |
| CHK-027 | Data protection | Only fields confirmed in Stage 3 are stored; no invented passenger field. | Q-030; Q-031; NFR-SEC-002 | Schema review and field trace | Blocked — Q-030/Q-031 |
| CHK-028 | Data protection | Logs redact credentials, tokens, gateway secrets and unnecessary passenger data. | ADR-0011 Proposed; Q-038; R-015 | Redaction test and sample log | Blocked — Q-038 |
| CHK-029 | Payment boundary | SSLCommerz is contacted only by the backend module. | PA-01; ADR-0009; R-022 | Module dependency review | Draft / Not verified |
| CHK-030 | Payment verification | Browser return values never change booking state. | PA-02; SSL-006; EI-001 | Tampered-return test result | Blocked — Q-034 |
| CHK-031 | Payment verification | Authenticity is verified before any transaction or booking state change. | SSL-006; SSL-007; R-023 | Verification result and audit event | Blocked — Q-034 |
| CHK-032 | Duplicate payment | Duplicate IPN is a no-op with an audit record. | SSL-009; R-024 | [PT-005](payment-testing.md#4-test-case-catalogue) result | Blocked — Q-034 |
| CHK-033 | Duplicate payment | Retries reuse an approved idempotency key; no second initiation side effect. | SSL-008; SSL-009; R-026 | [PT-008](payment-testing.md#4-test-case-catalogue) result | Blocked — Q-034 |
| CHK-034 | Payment secrets | Merchant credentials and verification material exist only in backend secret references. | SC-002; NFR-SEC-002; R-029 | Secret scan and config review | Draft / Not verified |
| CHK-035 | Payment environments | Real payment credentials are never used in development or automated tests; sandbox credentials are owner-supplied and labelled. | A-058; A-061; Q-047; R-030 | Environment config review and rotation record | Blocked — Q-047 |
| CHK-036 | Error handling | All errors pass the central mapper with safe message and correlation ID. | NFR-DI-001; ADR-0011; R-039 | Error-case evidence across classes | Blocked — ADR/Stage 3 |
| CHK-037 | Transport | HTTPS is required for web→API and API→gateway traffic. | Q-037; ADR-0006 | Deployment decision and configuration review | Blocked — Q-037 |
| CHK-038 | Input and output | REST inputs are validated at the boundary and output uses framework encoding. | NFR-SEC-001; ADR-0011 | Validation and encoding review | Draft / Not verified |
| CHK-039 | Dependencies | Dependencies are reviewed/scanned and no unrecorded library is introduced. | Q-007; Q-042; R-037 | Scan result and ADR/approval reference | Blocked — Q-007/Q-042 |
| CHK-040 | Governance | No compliance, accessibility or security conformance level is claimed before Q-007 is answered. | Q-007; R-040 | Approval record or explicit absence of claim | Blocked — Q-007 |

## 4. Sign-off template

```text
Checklist ID:        CHK-xxx
Approved slice/APR:  APR-xxx / TSK-xxx
Evidence link:       <stage or slice report anchor>
Reviewer (Q-045):    <name from owner record>
Result:              Verified / Not verified / Blocked — Q-xxx
Residual issue:      <none or linked defect ID>
Owner decision:      <only where a Critical risk is touched>
```

A blank reviewer, a self-review or a missing evidence link is a failed sign-off.

## 5. Approval request

Approval of D-077 as analysis would not verify a control, accept a risk, approve a
credential policy or authorize deployment. See
[SR-006](../stages/07-quality/SR-006.md#9-approval-request).
