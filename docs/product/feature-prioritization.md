# Feature Prioritization

Status: **Draft** (D-042, Stage 1 — Discovery & Requirements). Proposed priorities
only; not an approved requirements baseline and not implementation authorization.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose

This document is the canonical feature register for RailwayGO Stage 1. It assigns a
unique feature ID, a proposed release band (MVP, Post-MVP or Future Enhancement) and a
MoSCoW priority to each capability identified from confirmed owner scope, approved
candidate workflow analysis and Draft requirements/use cases.

It is the companion to [mvp-scope.md](mvp-scope.md) (D-041), which is canonical for the
release-band definitions, in-scope/out-of-scope boundaries and MVP release criteria.
Together they are a **proposal for owner approval**. No feature, permission, rule or
requirement is approved by this document.

There is no approved requirements baseline: [D-032](../requirements/srs.md) and
[D-033](../requirements/requirements-traceability.md) are Draft; [D-034–D-040](../use-cases/README.md)
are Draft; and [APR-005](../process/approval-protocol.md#approval-log) approved workflows
as candidate analysis only. The status column below therefore preserves the SRS status
(`Confirmed scope`, `Candidate`, `Deferred`, `Unresolved`) rather than upgrading it.

## 2. Method and vocabulary

Definitions are in the [glossary](../foundation/glossary.md); they are not restated
here. The following working rules apply:

1. A **Confirmed scope** SRS row may be proposed as MVP `Must Have`, but is not an
   approved requirement until a baseline is approved under Q-029.
2. A `Candidate`, `Deferred` or `Unresolved` SRS row may be proposed as `Should Have`,
   `Could Have` or `Won't Have`, but is never silently promoted.
3. `Won't Have` means **not in the named release band**. The source row is retained in
   the canonical documents; nothing is deleted.
4. MoSCoW and release bands are proposals awaiting owner approval. Silence is not
   approval ([approval protocol](../process/approval-protocol.md)).
5. No numeric target, fee, window, policy, permission or gateway behaviour is inferred.

Source shorthand used in section 3:

| Prefix | Canonical source |
| ------ | ---------------- |
| `FR-`, `NFR-`, `BR-`, `SSL-`, `AC-`, `DV-`, `EI-`, `SC-` | [SRS](../requirements/srs.md) (D-032, Draft) |
| `PW-`, `OW-`, `AW-`, `WF-D-` | [Workflow documents](../workflows/) (D-027–D-030, APR-005 candidate analysis only) |
| `UC-` | [Use cases](../use-cases/README.md) (D-034–D-038, Draft) |
| `Q-` | [Open questions](../foundation/open-questions.md) |

## 3. Feature register

This is the canonical register. IDs `FS-001`–`FS-037` are unique to this proposal.

| ID | Feature | Role | Band | MoSCoW | SRS status | Sources | Blocked by | Dependencies |
| -- | ------- | ---- | ---- | ------ | ---------- | ------- | ---------- | ------------ |
| FS-001 | Guest booking entry | Passenger | MVP | Must Have | **Confirmed scope** | FR-AUTH-001; Q-024; A-042; PW-08; UC-P-03 | Q-030 | DEP-04 |
| FS-002 | Registered account model support | Passenger | MVP | Must Have | **Confirmed scope (model)** | FR-AUTH-002, AC-001; Q-024; A-042; PW-01–PW-03 | Q-031 | DEP-05 |
| FS-003 | Registration and sign-in flow | Passenger | MVP | Should Have | `Candidate` / `Unresolved` | FR-AUTH-003, AC-001; PW-01–PW-02; UC-P-01, UC-P-02 | Q-031, Q-005 | DEP-05, DEP-14 |
| FS-004 | Guest-to-account linking | Passenger | Post-MVP | Could Have | `Candidate` / `Unresolved` | FR-AUTH-004; Q-024; PW-01, PW-08 | Q-032 | DEP-06 |
| FS-005 | Profile management | Passenger | Post-MVP | Could Have | `Deferred` | FR-AUTH-005; PW-03 | Q-024, Q-031 | DEP-05 |
| FS-006 | Journey search | Passenger | MVP | Must Have | **Confirmed scope** | FR-PAX-001, FR-SEA-001; Q-003; PW-04; UC-P-04 | Q-013, Q-033 | DEP-01 |
| FS-007 | Seat availability display | Passenger | MVP | Must Have | **Confirmed scope** | FR-PAX-004, FR-SEA-002; Q-015; PW-06; UC-P-05 | Q-014, Q-025 | DEP-01, DEP-02 |
| FS-008 | Seat selection | Passenger | MVP | Must Have | **Confirmed scope** | FR-SEAT-001; Q-003; PW-07; UC-P-06 | Q-025 | DEP-02, DEP-03 |
| FS-009 | Selected-seat state visibility | Passenger | MVP | Must Have | **Confirmed scope** | FR-SEAT-002; Q-015; PW-07; UC-P-07 | — | DEP-03 |
| FS-010 | Passenger details submission | Passenger | MVP | Must Have | **Confirmed capability**; detail `Candidate` | FR-BOK-001, DV-001; PW-08; UC-P-08 | Q-030, Q-031, Q-033 | DEP-04, DEP-05 |
| FS-011 | Booking creation and state persistence | Passenger | MVP | Must Have | **Confirmed scope (capability)** | FR-BOK-001, FR-BOK-002; PW-09, PW-11; UC-P-09 | Q-027 | DEP-03, DEP-08 |
| FS-012 | View own booking | Passenger | MVP | Must Have | **Confirmed scope (capability)** | FR-PAX-002; PW-12, PW-13; UC-P-13 | Q-021, Q-030 | DEP-04 |
| FS-013 | Cancel booking | Passenger | MVP | Must Have | **Confirmed scope (capability)** | FR-PAX-003; PW-14; UC-P-14 | Q-026 | DEP-07 |
| FS-014 | Booking history list | Passenger | Post-MVP | Could Have | `Candidate` | PW-13; UC-P-13 (partial) | Q-021 | DEP-04 |
| FS-015 | Refund tracking | Passenger | Future Enhancement | Won't Have | `Deferred` / `Unresolved` | SSL-011; PW-15; UC-P-15 | Q-026 | DEP-07 |
| FS-016 | Digital ticket confirmation | Passenger | Future Enhancement | Won't Have | `Deferred` | FR-TKT-001; PW-11 | Q-018 | DEP-12 |
| FS-017 | Booking-status visibility on ticket | Passenger | Future Enhancement | Won't Have | `Deferred` | FR-TKT-002; Q-015; PW-11, PW-12 | Q-015, Q-018 | DEP-12 |
| FS-018 | Status notifications | Passenger | Future Enhancement | Won't Have | `Deferred` | FR-NOT-001, EI-003; Q-018 | Q-018 | DEP-12 |
| FS-019 | SSLCommerz payment initiation | Passenger / Integration | MVP | Must Have | **Confirmed scope** | FR-PAY-001, SSL-001, EI-001; Q-003; PW-10; UC-P-10 | Q-017, Q-034 | DEP-09, DEP-10 |
| FS-020 | Payment outcome representation (success, failed, cancelled, pending) | Passenger / Integration | MVP | Should Have | `Candidate` | FR-PAY-002, SSL-002–SSL-005; A-037; UC-P-11, UC-P-12 | Q-027 | DEP-08 |
| FS-021 | Server-side payment verification | Integration | MVP | Should Have | `Candidate` | SSL-006; UC-S-01 | Q-034 | DEP-09 |
| FS-022 | IPN callback handling | Integration | MVP | Should Have | `Candidate` | SSL-007; UC-S-02 | Q-034 | DEP-09 |
| FS-023 | Payment transaction tracking | Integration | MVP | Should Have | `Candidate` | SSL-008 | Q-034, Q-020 | DEP-09 |
| FS-024 | Duplicate payment prevention | Integration | MVP | Should Have | `Candidate` | SSL-009; UC-S-03 | Q-034 | DEP-09 |
| FS-025 | Booking/payment status synchronisation | Integration | MVP | Should Have | `Candidate` | SSL-010, NFR-REL-001, NFR-DI-001; UC-S-04 | Q-027, Q-034 | DEP-08, DEP-09 |
| FS-026 | Operator authentication and dashboard | Operator | Post-MVP | Could Have | `Candidate` | FR-OPR-001, FR-OPR-002; OW-01, OW-02; UC-O-01, UC-O-02 | Q-016, Q-021 | DEP-11, DEP-14 |
| FS-027 | Operator operational data maintenance | Operator | Future Enhancement | Won't Have | `Candidate` / `Deferred` | FR-OPR-003, FR-TRN-001, FR-TRN-002; OW-03–OW-09; UC-O-03–UC-O-09 | Q-013, Q-014 | DEP-11 |
| FS-028 | Operator booking management | Operator | Future Enhancement | Won't Have | `Candidate` | FR-OPR-004, FR-BOK-004; OW-10; UC-O-10 | Q-016, Q-028 | DEP-11 |
| FS-029 | Operator monitoring | Operator | Future Enhancement | Won't Have | `Candidate` | FR-OPR-005; OW-11; UC-O-11 | Q-020 | DEP-11, DEP-13 |
| FS-030 | Admin authentication and dashboard | Admin | Post-MVP | Could Have | `Candidate` | FR-ADM-001, FR-ADM-002; AW-01, AW-02; UC-A-01, UC-A-02 | Q-016, Q-021 | DEP-11, DEP-14 |
| FS-031 | Admin user, role and configuration management | Admin | Future Enhancement | Won't Have | `Candidate` | FR-ADM-003–FR-ADM-005; AW-03–AW-07; UC-A-03–UC-A-07 | Q-016, Q-021, Q-029 | DEP-11 |
| FS-032 | Admin oversight and payment/booking monitoring | Admin | Future Enhancement | Won't Have | `Candidate` / `Deferred` | FR-ADM-006, FR-BOK-005; AW-08, AW-09; UC-A-08, UC-A-09 | Q-020 | DEP-11, DEP-13 |
| FS-033 | Reporting and KPI definition views | Admin | Future Enhancement | Won't Have | `Candidate` | FR-RPT-001, FR-RPT-002; AW-10; UC-A-10 | Q-020 | DEP-13 |
| FS-034 | Cross-role assisted booking, escalation or delegation | All | Future Enhancement | Won't Have | `Candidate` — non-claim | AC-003; WF-D-07; PERM-X-01–PERM-X-03 | Q-022, Q-028 | DEP-11 |
| FS-035 | Official reservation / inventory integration | External | Future Enhancement | Won't Have | **Confirmed non-claim** | EI-002; Q-014; A-019 | Q-014 | DEP-02 |
| FS-036 | In-product Admin approval of stages, slices or releases | Admin | Future Enhancement | Won't Have | **Confirmed constraint** | AC-004; Q-001 | — | — |
| FS-037 | Railway policy, fare or schedule claims | Product | Future Enhancement | Won't Have | **Confirmed non-claim** | SC-006; O-04; A-018 | Q-013, Q-014 | — |

A row's `Blocked by` and `Dependencies` fields are the reason it cannot yet be treated
as an approved requirement. They are not fallback decisions.

## 4. Feature dependencies

This is the canonical dependency register. [D-041](mvp-scope.md#7-in-scope-features-proposed-mvp)
links to it rather than duplicating it.

| ID | Dependency | Blocks features | Why it blocks | Question / decision |
| -- | ---------- | --------------- | ------------- | ------------------- |
| DEP-01 | Search criteria and journey data source | FS-006, FS-007 | No operator, route, zone, class, schedule or criteria set is confirmed. | Q-013, Q-033 |
| DEP-02 | Seat availability source and state definition | FS-007, FS-008, FS-035 | No inventory source is confirmed; no state vocabulary is approved. | Q-014, Q-025 |
| DEP-03 | Seat hold, expiry and confirmation rule | FS-008, FS-009, FS-011 | Immediate confirmation and temporary hold are both unselected candidates. | Q-025 |
| DEP-04 | Guest detail fields and retrieval/cancellation mechanism | FS-001, FS-010, FS-012, FS-013, FS-014 | Guest model is confirmed but fields and retrieval are undecided. | Q-030 |
| DEP-05 | Registration data, credential policy and profile fields | FS-002, FS-003, FS-005, FS-010 | Registered model is confirmed but its mechanics are undecided. | Q-031 |
| DEP-06 | Guest-to-account linking rule | FS-004 | No linking rule is supplied. | Q-032 |
| DEP-07 | Cancellation effects, refund eligibility and tracking rule | FS-013, FS-015 | Cancellation capability is confirmed; effects are not. | Q-026 |
| DEP-08 | SSLCommerz outcome handling and booking transitions | FS-011, FS-020, FS-025 | Four candidate outcomes exist; no effect or retry rule is approved. | Q-027 |
| DEP-09 | SSLCommerz verification, IPN, tracking, duplicate prevention and synchronisation | FS-019, FS-021–FS-025 | Gateway internals are candidate only. | Q-034 |
| DEP-10 | SSLCommerz payment methods in scope | FS-019 | No payment method is assumed. | Q-017 |
| DEP-11 | Admin/Operator duties, access boundaries and cross-role hand-offs | FS-026–FS-034 | Role names are confirmed; no duty, permission or hand-off is confirmed. | Q-016, Q-021, Q-028, Q-029 |
| DEP-12 | Inclusion/exclusion of digital ticket, status visibility and notifications | FS-016–FS-018 | Not confirmed and not forbidden. | Q-018 |
| DEP-13 | KPI data sources, baselines and targets | FS-029, FS-032, FS-033 | Definitions exist; no source or target is approved. | Q-020 |
| DEP-14 | Architecture decisions (workspace layout, authentication, REST framework) | FS-003, FS-026, FS-030 and all implementation work | Accepted Stage 2 ADRs do not exist; Better Auth is a stack component with a Proposed ADR. | Q-002, Q-005, Q-011 |
| DEP-15 | Requirements baseline approval | All features | No approved baseline exists; Q-029 governs promotion of candidates. | Q-029 |
| DEP-16 | Quality and accessibility standards | All MVP release verification | No standard or numeric target is confirmed. | Q-007 |

## 5. MoSCoW summary

| Label | Count | Feature IDs |
| ----- | ----- | ----------- |
| **Must Have** | 11 | FS-001, FS-002, FS-006, FS-007, FS-008, FS-009, FS-010, FS-011, FS-012, FS-013, FS-019 |
| **Should Have** | 7 | FS-003, FS-020, FS-021, FS-022, FS-023, FS-024, FS-025 |
| **Could Have** | 5 | FS-004, FS-005, FS-014, FS-026, FS-030 |
| **Won't Have** | 14 | FS-015, FS-016, FS-017, FS-018, FS-027, FS-028, FS-029, FS-031, FS-032, FS-033, FS-034, FS-035, FS-036, FS-037 |

By role:

| Role | Must Have | Should Have | Could Have | Won't Have |
| ---- | --------- | ----------- | ---------- | ---------- |
| Passenger | 9 (FS-001, FS-002, FS-006–FS-013) | 1 (FS-003) | 3 (FS-004, FS-005, FS-014) | 4 (FS-015–FS-018) |
| Operator | 0 | 0 | 1 (FS-026) | 3 (FS-027–FS-029) |
| Admin | 0 | 0 | 1 (FS-030) | 4 (FS-031, FS-032, FS-033, FS-036) |
| Integration / External | 1 (FS-019) | 6 (FS-020–FS-025) | 0 | 1 (FS-035) |
| Product-wide constraint | 0 | 0 | 0 | 1 (FS-037) |

The zero values for Admin and Operator are deliberate: no duty is confirmed (A-028),
and no permission is final (A-031, A-040). The role labels themselves remain confirmed
constraints (SC-004).

## 6. Release band summary

| Band | Count | Feature IDs |
| ---- | ----- | ----------- |
| MVP | 18 | FS-001, FS-002, FS-003, FS-006–FS-013, FS-019–FS-025 |
| Post-MVP | 5 | FS-004, FS-005, FS-014, FS-026, FS-030 |
| Future Enhancement | 14 | FS-015–FS-018, FS-027–FS-029, FS-031–FS-037 |

Band membership is proposed. It does not approve a roadmap: long-term direction is
unresolved under [Q-019](../foundation/open-questions.md).

## 7. Coverage check

The requested functional areas are all represented. No area was invented beyond the
sources in [section 2](#2-method-and-vocabulary).

| Requested area | Feature IDs | Coverage note |
| -------------- | ----------- | ------------- |
| Authentication / account | FS-001–FS-005, FS-026, FS-030 | Guest + registered models confirmed; mechanics candidate |
| Passenger | FS-006–FS-014, FS-015–FS-018 | Core lifecycle confirmed; ticket/status/notifications deferred |
| Operator | FS-026–FS-029 | All candidate; no duty confirmed |
| Admin | FS-030–FS-033, FS-036 | All candidate or confirmed non-claim |
| Train / schedule | FS-027, FS-035 | No data authority or official integration confirmed |
| Search / availability | FS-006, FS-007 | Capability confirmed; sources open |
| Seat selection | FS-008, FS-009 | Capability and transparency confirmed; hold rule open |
| Booking | FS-010–FS-014, FS-028 | Create/view/cancel confirmed; cancellation effects open |
| Payment | FS-019–FS-025, FS-015 | Gateway confirmed; internals candidate |
| Ticket | FS-016, FS-017 | Deferred pending Q-018 |
| Notifications | FS-018 | Deferred pending Q-018 |
| Reporting | FS-033 | Definitions only; no data source |

Non-functional areas (security, performance, scalability, reliability, availability,
maintainability, accessibility, usability and data integrity) are tracked as
[NFR rows in the SRS](../requirements/srs.md#2-non-functional-requirements) and appear
in the MVP release criteria through RC-08, not as separately approved features.

## 8. Out-of-scope register

All `Won't Have` features are listed in the canonical register in section 3 and in
[D-041 §8](mvp-scope.md#8-out-of-scope-features-proposed). The reason codes are:

| Reason code | Meaning | Feature IDs |
| ----------- | ------- | ----------- |
| R-01 | No rule supplied | FS-015, FS-027, FS-031, FS-032, FS-033 |
| R-02 | Not confirmed; not forbidden | FS-016, FS-017, FS-018 |
| R-03 | Hypothesis only | FS-034 |
| R-04 | Confirmed non-claim or constraint | FS-035, FS-036, FS-037 |
| R-05 | Candidate with no confirmed duty/hand-off | FS-028, FS-029 |

Out of scope here means **not proposed for the MVP**. Every source row remains in the
SRS, workflows and use cases with its original status.

## 9. Preservation of approved work

This document follows [D-041 §3](mvp-scope.md#3-preservation-of-existing-work). It does
not modify APR-004 product direction, APR-005 candidate-analysis approval, any SRS ID,
any workflow ID, any use-case ID or any acceptance criterion. New IDs (`FS-`, `DEP-`)
are additive. No approved requirement was silently removed or reworded.

## 10. Proposed scope changes

The proposed changes are recorded once, in
[D-041 §15](mvp-scope.md#15-proposed-scope-changes-for-approval), as `PSC-01`–`PSC-10`.
They are not repeated here to avoid a second source of truth.

## 11. Approval request

The project owner is asked to:

1. Approve or reject D-042 as a proposed prioritization register. Approval as analysis
   does **not** approve any feature, permission, rule or requirement.
2. If approving a baseline, name the exact `FS-` IDs to promote and record the decision
   in the [approval log](../process/approval-protocol.md#approval-log), resolving Q-029.
3. Answer or explicitly defer the questions listed in `Blocked by` for the `Must Have`
   and `Should Have` rows, and the new scope-approval question Q-035.
4. Confirm or amend the release bands in [D-041 §5](mvp-scope.md#5-proposed-release-bands).

Until then Stage 1 exit remains **Hold**, no requirements baseline exists, and no
implementation is authorized. See [SR-002](../stages/01-requirements/SR-002.md).
