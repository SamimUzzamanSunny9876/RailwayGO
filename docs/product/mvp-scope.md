# MVP Scope

Status: **Draft** (D-041, Stage 1 — Discovery & Requirements). Proposed scope only;
not an approved requirements baseline and not implementation authorization.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## 1. Purpose and status

This document proposes a product scope for RailwayGO: what belongs in the first
release (MVP), what follows it (Post-MVP) and what is retained only as a Future
Enhancement. It is written as Stage 1 product analysis in response to the owner's
request for scope definition and MoSCoW prioritization.

**There is no approved requirements baseline.** [D-032](../requirements/srs.md) and
[D-033](../requirements/requirements-traceability.md) are Draft; [D-034–D-040](../use-cases/README.md)
are Draft; [APR-004](../process/approval-protocol.md#approval-log) approved product
direction only; and [APR-005](../process/approval-protocol.md#approval-log) approved
the workflow documents as **candidate analysis only**. Therefore every scope
assignment below is a proposal for approval, not a commitment, a requirement or a
permission. No feature is authorized for implementation.

The companion document [feature-prioritization.md](feature-prioritization.md) (D-042)
is the canonical register of feature IDs, MoSCoW priorities and dependencies. This
document is canonical for the release-band boundaries and MVP release criteria.

## 2. Evidence base

### 2.1 Approved or owner-confirmed inputs

| Source | What it supplies | Limit |
| ------ | ---------------- | ----- |
| [`AGENTS.md`](../../AGENTS.md) (D-000, APR-002) | Ten engineering rules; owner stack constraints; three role names | No business feature is supplied by the technology list |
| [Product vision](product-vision.md) (D-022, APR-004) | Approved direction: access and transparency through the core booking lifecycle | Direction only; not a requirements baseline |
| [Product goals](product-goals.md) (D-023, APR-004) | Approved objectives O-01–O-04, business goals BG-01–BG-02, KPI definitions | Baselines and numeric targets remain `TBD` (Q-020) |
| [Q-003](../foundation/open-questions.md) owner answer | Confirmed capability scope: search, book, view, cancel, payment and seat selection | Details remain unanswered |
| [Q-015](../foundation/open-questions.md) owner answer | Transparency concretely means seat availability and selected-seat state | Fare, status and schedule clarity were not selected |
| [Q-024](../foundation/open-questions.md) owner answer / [A-042](../foundation/assumptions.md) | Both guest booking and registered accounts are in first-release scope | Fields, credential policy and linking remain open (Q-030–Q-032) |
| Owner specification recorded in [`AGENTS.md`](../../AGENTS.md) §4 | SSLCommerz is the payment gateway; three primary roles exist | Gateway internals and role duties are unconfirmed |

### 2.2 Approved candidate analysis and Draft analysis inputs

| Source | How it is used |
| ------ | -------------- |
| [Passenger workflows](../workflows/passenger-workflows.md), [Operator workflows](../workflows/operator-workflows.md), [Admin workflows](../workflows/admin-workflows.md) (D-027–D-029, APR-005) | Trace links only. Approved as candidate analysis; no workflow is an approved feature (Q-029). |
| [Workflow diagrams](../workflows/workflow-diagrams.md) (D-030, APR-005) | Candidate visual references only. |
| [Role-permission matrix](../workflows/role-permission-matrix.md) (D-031, APR-005) | Candidate permissions only; grants no final access right (Q-021). |
| [SRS](../requirements/srs.md) (D-032) and [requirements traceability](../requirements/requirements-traceability.md) (D-033) | Draft source IDs and status labels; no requirement is approved. |
| [Use cases](../use-cases/README.md) (D-034–D-038) and [use-case traceability](../use-cases/use-case-traceability.md) (D-039) | Draft trace links; no use case is approved. |
| [Acceptance criteria](../requirements/acceptance-criteria.md) (D-040) | Draft Given-When-Then criteria; most are blocked by open questions. |

No railway policy, route, schedule, inventory source, payment method, fee, refund
rule, permission, notification provider or quality target was added from outside these
sources (Rule 5).

## 3. Preservation of existing work

This proposal is additive. It does **not** delete, renumber, re-label or alter any
approved document, ADR, requirement, workflow, use case, acceptance criterion or
approval record. In particular:

- Every ID in the [SRS](../requirements/srs.md) retains its status: **Confirmed
  scope**, `Candidate`, `Deferred` or `Unresolved`.
- [APR-004](../process/approval-protocol.md#approval-log) product direction and
  [APR-005](../process/approval-protocol.md#approval-log) candidate-analysis approval
  remain unchanged.
- A feature placed in `Won't Have` is **not removed from documentation**; it is simply
  not proposed for the named release band.
- New identifiers introduced here are `FS-` (feature), `DEP-` (dependency) and
  `PSC-` (proposed scope change). They supplement, never replace, existing IDs.

## 4. Confirmed scope boundary

The following capabilities are owner-confirmed but still require the Stage 1 baseline
approval to become requirements. They form the only defensible starting point for MVP.

| Capability | Confirmed source | SRS status | Open detail |
| ---------- | ---------------- | ---------- | ----------- |
| Guest booking entry | Q-024; A-042; [FR-AUTH-001](../requirements/srs.md) | **Confirmed scope** | Guest fields and retrieval: Q-030 |
| Registered passenger account model | Q-024; A-042; FR-AUTH-002; AC-001 | **Confirmed scope (model)** | Fields and credential policy: Q-031 |
| Search for a bookable journey | Q-003; FR-PAX-001; FR-SEA-001 | **Confirmed scope** | Criteria and data source: Q-013, Q-033 |
| Seat availability visibility | Q-015; FR-PAX-004; FR-SEA-002 | **Confirmed scope** | Inventory source and states: Q-014, Q-025 |
| Seat selection and selected-seat state | Q-003, Q-015; FR-SEAT-001, FR-SEAT-002 | **Confirmed scope** | Hold/confirmation rule: Q-025 |
| Create and view a booking | Q-003; FR-BOK-001, FR-BOK-002, FR-PAX-002 | **Confirmed scope (capability)** | Fields and ownership boundary: Q-021, Q-030, Q-033 |
| Cancel a booking | Q-003; FR-PAX-003 | **Confirmed scope (capability)** | Effects and refund link: Q-026 |
| Pay through SSLCommerz | Owner specification; Q-003; FR-PAY-001, EI-001 | **Confirmed scope** | Methods and gateway mechanics: Q-017, Q-034 |
| Exactly three primary roles | Owner specification; SC-004 | **Confirmed owner specification** | Duties and permissions: Q-016, Q-021 |

## 5. Proposed release bands

| Band | Proposed meaning | Approval status |
| ---- | ---------------- | --------------- |
| **MVP** | The smallest first release that delivers the confirmed passenger lifecycle and the confirmed gateway hand-off, without inventing unconfirmed rules. | Proposed — not approved |
| **Post-MVP** | Candidate capabilities that may follow once their blocking questions are answered; no commitment. | Proposed — not approved |
| **Future Enhancement** | Capabilities retained for visibility only; no first-release commitment and no implied roadmap. Q-019 remains open. | Proposed — not approved |

MoSCoW labels are applied to individual features in
[feature-prioritization.md](feature-prioritization.md#3-feature-register). Counts are
summarised in [section 6](#6-moscow-summary) below.

## 6. MoSCoW summary

| MoSCoW label | Proposed count | Meaning in this proposal |
| ------------ | -------------- | ------------------------ |
| **Must Have** | 11 | Confirmed owner capabilities and confirmed constraints required for the proposed MVP. Still need baseline approval. |
| **Should Have** | 7 | Important for correctness or usability, but dependent on answers and approvals (mainly Q-027, Q-031, Q-034). |
| **Could Have** | 5 | Candidate improvements for Post-MVP; may be dropped without invalidating the MVP. |
| **Won't Have** | 14 | Not proposed for MVP; retained in documentation as explicit exclusions, not deletions. |

These counts are derived from the canonical feature register in
[D-042](feature-prioritization.md#3-feature-register).

## 7. In-scope features (proposed MVP)

The table below names the proposed MVP features. Full descriptions, sources and
dependencies are in [D-042](feature-prioritization.md#3-feature-register).

| Feature ID | Proposed MVP feature | Role | MoSCoW | Current SRS status |
| ---------- | -------------------- | ---- | ------ | ------------------ |
| FS-001 | Guest booking entry | Passenger | Must Have | **Confirmed scope** |
| FS-002 | Registered account model support | Passenger | Must Have | **Confirmed scope (model)** |
| FS-003 | Registration and sign-in flow | Passenger | Should Have | `Candidate` / `Unresolved` |
| FS-006 | Journey search | Passenger | Must Have | **Confirmed scope** |
| FS-007 | Seat availability display | Passenger | Must Have | **Confirmed scope** |
| FS-008 | Seat selection | Passenger | Must Have | **Confirmed scope** |
| FS-009 | Selected-seat state visibility | Passenger | Must Have | **Confirmed scope** |
| FS-010 | Passenger details submission | Passenger | Must Have | `Candidate` detail; booking capability confirmed |
| FS-011 | Booking creation and state persistence | Passenger | Must Have | **Confirmed scope (capability)** |
| FS-012 | View own booking | Passenger | Must Have | **Confirmed scope (capability)** |
| FS-013 | Cancel booking | Passenger | Must Have | **Confirmed scope (capability)** |
| FS-019 | SSLCommerz payment initiation | Passenger / Integration | Must Have | **Confirmed scope** |
| FS-020 | Payment outcome representation (four candidate states) | Passenger / Integration | Should Have | `Candidate` |
| FS-021 | Server-side payment verification | Integration | Should Have | `Candidate` |
| FS-022 | IPN callback handling | Integration | Should Have | `Candidate` |
| FS-023 | Payment transaction tracking | Integration | Should Have | `Candidate` |
| FS-024 | Duplicate payment prevention | Integration | Should Have | `Candidate` |
| FS-025 | Booking/payment status synchronisation | Integration | Should Have | `Candidate` |

A feature marked `Candidate` in the SRS is **not** approved by appearing in this table.
The Should Have payment items are conditional on [Q-034](../foundation/open-questions.md);
outcome effects are conditional on [Q-027](../foundation/open-questions.md).

## 8. Out-of-scope features (proposed)

The following are **out of scope for the proposed MVP**. Their source rows are retained
in the SRS, workflows and use cases; nothing is deleted.

| Feature ID | Feature | Proposed band | Why not MVP | Blocking question |
| ---------- | ------- | ------------- | ----------- | ----------------- |
| FS-004 | Guest-to-account linking | Post-MVP | No linking rule supplied | Q-032 |
| FS-005 | Profile management | Post-MVP | Fields and boundary unconfirmed | Q-024, Q-031 |
| FS-014 | Booking history list | Post-MVP | Not separately confirmed | Q-021 |
| FS-015 | Refund tracking | Future Enhancement | Support and effects unconfirmed | Q-026 |
| FS-016 | Digital ticket confirmation | Future Enhancement | Not confirmed; not forbidden | Q-018 |
| FS-017 | Booking-status visibility on ticket | Future Enhancement | Not selected under Q-015 | Q-015, Q-018 |
| FS-018 | Status notifications | Future Enhancement | No provider or trigger confirmed | Q-018 |
| FS-026 | Operator authentication and dashboard | Post-MVP | No Operator duty confirmed | Q-016, Q-021 |
| FS-027 | Operator operational data maintenance | Future Enhancement | No data authority confirmed | Q-013, Q-014 |
| FS-028 | Operator booking management | Future Enhancement | No duty or hand-off confirmed | Q-016, Q-028 |
| FS-029 | Operator monitoring | Future Enhancement | No data source confirmed | Q-020 |
| FS-030 | Admin authentication and dashboard | Post-MVP | No Admin duty confirmed | Q-016, Q-021 |
| FS-031 | Admin user/role/configuration management | Future Enhancement | No final permission model | Q-016, Q-021, Q-029 |
| FS-032 | Admin oversight and monitoring | Future Enhancement | No monitoring rule or data source | Q-020 |
| FS-033 | Reporting and KPI views | Future Enhancement | Definitions only; no baseline or source | Q-020 |
| FS-034 | Cross-role assisted booking / escalation / delegation | Future Enhancement | Hypothesis only | Q-022, Q-028 |
| FS-035 | Official reservation/inventory integration | Future Enhancement | Explicitly not confirmed | Q-014 |
| FS-036 | In-product Admin approval of stages/slices/releases | Won't Have | Approval belongs to project owner outside the product | Q-001 |
| FS-037 | Railway policy, fare or schedule claims | Won't Have | Confirmed non-claim | Q-013, Q-014 |

## 9. Role coverage summary

| Role | Confirmed in this proposal | Proposed MVP position | Candidate / deferred position |
| ---- | -------------------------- | --------------------- | ----------------------------- |
| **Passenger** | First-release user; capabilities in section 4 | All confirmed passenger capabilities are proposed MVP Must Have | Guest linking, profile and history are Post-MVP; ticket, status, notifications and refunds are Future Enhancements |
| **Operator** | Role name only (SC-004); no duty confirmed (A-028) | No proposed MVP feature. The role is preserved as a constraint, not a feature. | Authentication/dashboard are Post-MVP candidates; data maintenance, booking management and monitoring are Future Enhancements pending Q-016, Q-021, Q-029 |
| **Admin** | Role name only (SC-004); no duty confirmed (A-028); no in-product approval authority (AC-004) | No proposed MVP feature. The role is preserved as a constraint, not a feature. | Authentication/dashboard are Post-MVP candidates; governance and reporting are Future Enhancements pending Q-016, Q-021, Q-029 |

This treatment considers all three roles without inventing duties. It does not
silently remove the role labels or their candidate workflows from the documentation.

## 10. MVP release criteria

The MVP is not releasable until **all** proposed criteria below are met and approved.
They are proposed gates, not numeric commitments.

| ID | Criterion | Current state |
| -- | --------- | ------------- |
| RC-01 | The owner approves this scope proposal (D-041) and the prioritization register (D-042), or explicitly approves a superseding baseline. | Not met — Draft; approval requested in [section 15](#15-proposed-scope-changes-for-approval) |
| RC-02 | Q-029 is resolved: candidate workflows are either promoted by explicit approval or explicitly deferred; no candidate is treated as approved by silence. | Not met — [Q-029](../foundation/open-questions.md) open |
| RC-03 | Every proposed MVP Must Have feature has an executable acceptance criterion in [D-040](../requirements/acceptance-criteria.md) with no unresolved `Blocked — Q-xxx` status. | Not met — most criteria blocked |
| RC-04 | Q-030, Q-031, Q-033, Q-025, Q-026, Q-027 and Q-034 are answered, or explicitly deferred with recorded scope consequences. | Not met — all open |
| RC-05 | The Stage 1 requirements baseline is approved and traceability in [D-033](../requirements/requirements-traceability.md) and [D-039](../use-cases/use-case-traceability.md) is updated. | Not met — Draft |
| RC-06 | SSLCommerz integration requirements are confirmed: payment methods (Q-017), verification/IPN/tracking/duplicate/synchronisation behaviour (Q-034) and outcome effects (Q-027). | Not met — open |
| RC-07 | Stage 2 records the technical choices in accepted ADRs (monorepo layout Q-002, authentication Q-005, REST framework Q-011). | Not met — Stage 2 entry on hold; ADR-0004–ADR-0011 are Proposed |
| RC-08 | Quality acceptance standards are defined for security, accessibility, performance and availability (Q-007); no numeric target is invented. | Not met — open |
| RC-09 | Stage 5 is approved and the specific Stage 6 slice is approved before any code is written (SC-001). | Not met — implementation blocked |
| RC-10 | No unconfirmed railway, inventory, fare, refund, permission or notification claim appears in passenger-facing commitments (O-04, SC-006). | Documentation review required at gate |

## 11. Technical constraints

| ID | Constraint | Canonical source |
| -- | ---------- | ---------------- |
| TC-01 | Monorepo with npm workspaces; TypeScript; Next.js with shadcn/ui and Tailwind CSS; Node.js REST API; MongoDB; SSLCommerz; OpenCode. Workspace placement is a Stage 2 ADR. | [SC-002](../requirements/srs.md#8-system-constraints); [`AGENTS.md`](../../AGENTS.md) §4 |
| TC-02 | Better Auth (`better-auth`) is an owner-confirmed stack component; no accepted ADR, approval or architecture baseline exists. | [SC-003](../requirements/srs.md#8-system-constraints); A-041; ADR-0007 (Proposed); Q-005 |
| TC-03 | Exactly three primary roles: Admin, Operator, Passenger. No fourth role is introduced. | SC-004; A-012 |
| TC-04 | No implementation before Stage 5 approval and a separate Stage 6 slice approval. | SC-001; Rules 3 and 9 |
| TC-05 | KPI baselines and numeric targets remain `TBD`; definitions only. | SC-005; APR-003 / ADR-0003 |
| TC-06 | No railway operator, route, zone, class, schedule, fare or inventory claim is asserted. | SC-006; O-04; A-018 |
| TC-07 | The in-product Admin role has no stage, slice or release approval authority. | AC-004; Q-001 |
| TC-08 | No official reservation/inventory integration, notification provider or analytics data source is assumed. | [EI-002, EI-003, EI-004](../requirements/srs.md#7-external-integrations) |
| TC-09 | Maintainability must follow the approved TypeScript monorepo constraints once decided. | NFR-MAINT-001; Q-002, Q-011 |

## 12. Business constraints

| ID | Constraint / gap | Canonical source |
| -- | ---------------- | ---------------- |
| BC-01 | Booking eligibility, fields and journey scope are undefined. | [BR-001](../requirements/srs.md#3-business-requirements); Q-003, Q-013, Q-033 |
| BC-02 | Seat availability meaning, state source and hold rule are undefined. | BR-002; Q-014, Q-025 |
| BC-03 | Cancellation window, fee, state effects and refund link are undefined. | BR-003; Q-026 |
| BC-04 | Payment methods, outcome handling, settlement and refund rules are undefined. | BR-004; Q-017, Q-027 |
| BC-05 | Transparency is limited to seat availability and selected-seat state; fare, status and schedule clarity were not selected. | Q-015; A-025 |
| BC-06 | Guest and registered account models are in scope, but fields, credential policy, retrieval and linking are undefined. | Q-024; A-042; Q-030–Q-032 |
| BC-07 | No Admin or Operator duty is confirmed; the governance/transaction split is an unconfirmed proposal. | A-028, A-027; Q-016 |
| BC-08 | No access boundary or cross-role hand-off is confirmed. | A-031, A-039; Q-021, Q-022, Q-028 |
| BC-09 | Only access and transparency are confirmed business goals; no revenue, counter-workload or staff-visibility goal is claimed. | [BG-01, BG-02](product-goals.md#2-business-goals); Q-009 |
| BC-10 | No quality standard is confirmed; targets remain TBD. | Q-007; NFR-* rows in [SRS §2](../requirements/srs.md#2-non-functional-requirements) |

## 13. External integration requirements

| Integration | Proposed MVP requirement | Status / limit |
| ----------- | ------------------------ | -------------- |
| **SSLCommerz** | Initiate payment from the booking flow (FS-019). Represent candidate outcomes and, subject to approval, verify server-side, handle IPN, track transactions, prevent duplicates and synchronise booking/payment state (FS-020–FS-025). | Gateway is confirmed ([EI-001](../requirements/srs.md#7-external-integrations)); all internal behaviours are `Candidate` and blocked by Q-027/Q-034. No method, fee, settlement or refund rule is assumed. |
| Official reservation / inventory system | None. | Explicitly not confirmed ([EI-002](../requirements/srs.md#7-external-integrations); A-019; Q-014). |
| Notification delivery (email/SMS/push) | None. | Explicitly not confirmed (EI-003; Q-018). |
| Analytics / monitoring service | None. | Explicitly not confirmed (EI-004; Q-020). |
| Authentication library | No external integration requirement is approved. | Better Auth is an owner-confirmed stack component (TC-02); an accepted Stage 2 ADR is required. |

## 14. SSLCommerz payment scope

The confirmed payment capability is deliberately narrow: **hand-off from a booking to
SSLCommerz**. Everything beyond that hand-off is proposed, not approved.

| Area | Proposed scope position | Source | Dependency |
| ---- | ----------------------- | ------ | ---------- |
| Payment initiation | MVP Must Have (FS-019) | FR-PAY-001, SSL-001, EI-001; Q-003; O-03 | Q-017, Q-034 |
| Payment methods | Not selected; no method assumed | Q-017; A-037 | DEP-10 |
| Success / failed / cancelled / pending outcomes | MVP Should Have as a candidate four-state set; no effect asserted | FR-PAY-002, SSL-002–SSL-005; A-037 | DEP-08 |
| Server-side verification | MVP Should Have, conditional on approval | SSL-006; Q-034 | DEP-09 |
| IPN callbacks | MVP Should Have, conditional on approval | SSL-007; Q-034 | DEP-09 |
| Transaction tracking | MVP Should Have, conditional on approval | SSL-008; Q-034, Q-020 | DEP-09 |
| Duplicate payment prevention | MVP Should Have, conditional on approval | SSL-009; Q-034 | DEP-09 |
| Booking/payment status synchronisation | MVP Should Have, conditional on approval | SSL-010; NFR-REL-001; Q-027, Q-034 | DEP-08, DEP-09 |
| Refund state tracking | Future Enhancement; not in MVP | SSL-011; Q-026 | DEP-07 |

No settlement rule, fee, retry rule, refund entitlement or gateway contract term is
inferred. [Q-034](../foundation/open-questions.md) must be answered before any
of the conditional items become requirements.

## 15. Proposed scope changes for approval

These are the **proposed changes** created by this analysis. None takes effect without
the owner's explicit approval under the
[approval protocol](../process/approval-protocol.md).

| ID | Proposed change | Effect on existing work | Approval needed |
| -- | --------------- | ----------------------- | --------------- |
| PSC-01 | Promote the confirmed passenger capabilities to proposed MVP Must Have. | Preserves every confirmed SRS row; no ID changed. | Approve D-041/D-042 as proposed scope; resolve Q-029. |
| PSC-02 | Include guest and registered account **models** in MVP Must Have; keep fields, credential policy and linking conditional/Post-MVP. | Preserves FR-AUTH-001–005 and A-042. | Answer Q-030–Q-032. |
| PSC-03 | Keep all Admin and Operator duties out of MVP; classify them as Post-MVP or Future Enhancement candidates. | Preserves FR-OPR-*, FR-ADM-* as Candidate/Deferred; no duty deleted. | Answer Q-016, Q-021, Q-029. |
| PSC-04 | Classify SSLCommerz initiation as Must Have and verification/IPN/tracking/duplicate/sync as conditional Should Have. | Preserves SSL-001–SSL-011 as Draft; no gateway rule invented. | Answer Q-017, Q-027, Q-034. |
| PSC-05 | Defer digital ticket, ticket status visibility and notifications to Future Enhancement / Won't Have for MVP. | Preserves FR-TKT-001/002, FR-NOT-001 and Q-018. | Answer Q-018. |
| PSC-06 | Keep train, schedule, coach, seat-inventory and fare management out of MVP. | Preserves FR-TRN-001/002, OW-03–OW-09 and A-018/A-019. | Answer Q-013, Q-014. |
| PSC-07 | Keep reporting and KPI measurement out of MVP; definitions only. | Preserves KPI-01–KPI-05 definitions and SC-005. | Answer Q-020. |
| PSC-08 | Mark cross-role hand-offs and in-product Admin approval authority as Won't Have. | Preserves AC-003, AC-004 and WF-D-07 as non-claims/hypotheses. | Answer Q-001, Q-022, Q-028. |
| PSC-09 | Mark refund tracking as Future Enhancement. | Preserves SSL-011 and PW-15. | Answer Q-026. |
| PSC-10 | Mark guest-to-account linking, profile management and booking history as Post-MVP Could Have. | Preserves FR-AUTH-004/005 and PW-13. | Answer Q-031, Q-032. |

## 16. Approval request

The project owner is asked to decide:

1. **Approve or reject** D-041 and D-042 as a proposed Stage 1 scope analysis. Approval
   as analysis would **not** approve any feature, permission, rule or requirement.
2. **Promote** specific feature IDs to an approved requirements baseline, if desired,
   by answering [Q-029](../foundation/open-questions.md) and naming the IDs.
3. **Answer or explicitly defer** Q-007, Q-012–Q-035, especially Q-017, Q-025, Q-026,
   Q-027, Q-030–Q-034 and the new scope-approval question
   [Q-035](../foundation/open-questions.md).
4. **Confirm** that the MVP boundaries in section 5 and the release criteria in
   section 10 are the intended gates, or supply different boundaries.

Until a decision is recorded, Stage 1 exit remains **Hold**, no requirements baseline
exists, and no application code, schema, migration, infrastructure or configuration may
be produced. See [SR-002](../stages/01-requirements/SR-002.md) and the
[feature prioritization register](feature-prioritization.md#11-approval-request).
