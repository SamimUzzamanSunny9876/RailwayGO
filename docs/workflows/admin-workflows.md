# Admin Workflows

Status: **Approved** (D-029, Stage 1, APR-005) — candidate analysis only.
Every workflow below remains a **candidate**, not an approved feature or requirement.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Evidence scope

Admin is an owner-confirmed primary role. **No Admin responsibility, goal, permission
or workflow has been confirmed.** The owner selected "All listed as candidates; none
confirmed" for this analysis. The proposed ownership boundary — "Admin governs,
Operator transacts" — remains an unconfirmed approach under Q-016 and is recorded in
[stakeholder analysis](../product/stakeholder-analysis.md) and
[user roles](../product/user-roles.md).

The in-product Admin role is **not** the project owner or approver. Approval authority
belongs to the project owner under Q-001; no governance workflow below grants the
in-product Admin role approval power over stages, slices or releases.

Status labels used in the workflow tables:

- **Candidate** — proposed for investigation; explicitly not approved.
- **Hypothesis** — weaker unconfirmed variant, including cross-role hand-offs.

## Candidate workflow catalogue

| ID | Candidate workflow | Status |
| -- | ------------------ | ------ |
| AW-01 | Admin authentication | Candidate — account model unconfirmed; Better Auth owner input, placement not decided (Q-005, Q-016) |
| AW-02 | Admin dashboard | Candidate — dashboard scope unconfirmed |
| AW-03 | Passenger management | Candidate — no confirmed authority over Passenger accounts (Q-016, Q-021) |
| AW-04 | Operator management | Candidate — no confirmed authority over Operator accounts (Q-016, Q-021) |
| AW-05 | Account management | Candidate — account model unconfirmed (Q-024) |
| AW-06 | Role and permission management | Candidate — no final permission model exists (Q-021, Q-029) |
| AW-07 | Platform configuration | Candidate — configuration scope unconfirmed |
| AW-08 | Train and operational oversight | Candidate — no operational data authority confirmed (Q-013, Q-014) |
| AW-09 | Payment and booking monitoring | Candidate — no monitoring rule confirmed (Q-017, Q-020) |
| AW-10 | Reporting and analytics | Candidate — KPI definitions exist, but targets and data sources do not (Q-020) |

---

## AW-01 — Admin authentication

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Admin. |
| 2. User goal | Establish a candidate authenticated session for Admin-scoped workflows. |
| 3. Preconditions | Candidate Admin account exists; identity method is TBD; Better Auth (`better-auth`) is an owner-added stack component and its placement is not decided (Q-005, ADR-0007 Proposed). |
| 4. Trigger | Admin selects a candidate sign-in action. |
| 5. Main workflow | Open sign-in → provide candidate credentials → submit → system validates → candidate Admin session is established → candidate dashboard opens. |
| 6. Alternative workflow | Hypothesis: password or identity recovery. Hypothesis: account provisioned by project owner outside the product; not an in-product workflow. |
| 7. Exception scenarios | Invalid credentials; account disabled; service unavailable; role assignment missing; session rules TBD. |
| 8. System responses | Candidate success state; candidate failure state; no final permission is granted. |
| 9. Postconditions | Candidate Admin session exists or no session is created. No approval authority is attached to it. |
| 10. Related roles and dependencies | Q-005; Q-016; AW-05 candidate account management. |

## AW-02 — Admin dashboard

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Admin. |
| 2. User goal | Reach a candidate landing view for governance workflows. |
| 3. Preconditions | Candidate authenticated session from AW-01; dashboard contents are TBD. |
| 4. Trigger | Successful candidate sign-in or selection of a candidate dashboard action. |
| 5. Main workflow | Authenticate → display candidate dashboard → choose a candidate workflow such as AW-03–AW-10. |
| 6. Alternative workflow | Hypothesis: dashboard shows only items assigned to Admin; boundary TBD (Q-021). |
| 7. Exception scenarios | Session expired; no data available; service unavailable; unauthorized area attempt. |
| 8. System responses | Candidate dashboard view; candidate empty state; candidate access-denied state. |
| 9. Postconditions | Candidate dashboard has been viewed. No final governance scope is implied. |
| 10. Related roles and dependencies | All Admin candidate workflows; Q-016; Q-021. |

## AW-03 — Passenger management

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Admin. |
| 2. User goal | View or maintain candidate Passenger accounts, if approved. |
| 3. Preconditions | Candidate account model exists (Q-024); no confirmed Admin authority over Passenger accounts (Q-016, Q-021). |
| 4. Trigger | Admin selects candidate Passenger management. |
| 5. Main workflow | Search candidate Passenger accounts → view candidate account → perform candidate action such as enable, disable or edit → record candidate result. |
| 6. Alternative workflow | Hypothesis: Admin view-only access to Passenger accounts. Hypothesis: Passenger self-service only; no Admin action confirmed. |
| 7. Exception scenarios | Account not found; invalid action; access denied under unconfirmed boundary; service unavailable. |
| 8. System responses | Candidate account list or detail; candidate action result; no privacy or consent rule assumed (Q-007). |
| 9. Postconditions | Candidate account state changed or unchanged. No final authority is confirmed. |
| 10. Related roles and dependencies | Q-016; Q-021; Q-024; PW-01–PW-03. |

## AW-04 — Operator management

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Admin. |
| 2. User goal | View or maintain candidate Operator accounts, if approved. |
| 3. Preconditions | Candidate account model exists; no confirmed Admin authority over Operator accounts (Q-016, Q-021). |
| 4. Trigger | Admin selects candidate Operator management. |
| 5. Main workflow | Search candidate Operator accounts → view candidate account → perform candidate action such as enable, disable or assign scope → record candidate result. |
| 6. Alternative workflow | Hypothesis: Admin view-only access. Hypothesis: Operator accounts managed outside the product; not assumed. |
| 7. Exception scenarios | Account not found; invalid scope; access denied; service unavailable. |
| 8. System responses | Candidate account view and candidate action result. |
| 9. Postconditions | Candidate Operator account state changed or unchanged. No governance ownership is approved. |
| 10. Related roles and dependencies | Q-016; Q-021; Q-024; OW-01; OW-02. |

## AW-05 — Account management

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Admin. |
| 2. User goal | Manage candidate accounts across roles, if approved. |
| 3. Preconditions | Candidate account model exists; account lifecycle rules are TBD (Q-024); access boundary unconfirmed (Q-021). |
| 4. Trigger | Admin selects candidate account management. |
| 5. Main workflow | View candidate accounts → filter by candidate role or status → select account → perform candidate lifecycle action → record candidate result. |
| 6. Alternative workflow | Hypothesis: self-service account closure by Passenger. Hypothesis: Admin cannot change credentials; not confirmed. |
| 7. Exception scenarios | Duplicate account; invalid status change; access denied; service unavailable; audit rule TBD. |
| 8. System responses | Candidate account list/detail; candidate validation and action result. |
| 9. Postconditions | Candidate account state changed or unchanged. No final account policy is approved. |
| 10. Related roles and dependencies | AW-03; AW-04; AW-06; Q-024; Q-021. |

## AW-06 — Role and permission management

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Admin. |
| 2. User goal | Assign candidate roles or permissions, if approved. |
| 3. Preconditions | Exactly three owner-supplied roles exist; no final permission model exists (Q-021, Q-029); no final Admin authority is confirmed. |
| 4. Trigger | Admin selects candidate role and permission management. |
| 5. Main workflow | View candidate role assignments → select candidate account → add or remove candidate permission → record candidate result. |
| 6. Alternative workflow | Hypothesis: fixed roles with no editable permissions. Hypothesis: project owner approves permission changes outside the product; not assumed. |
| 7. Exception scenarios | Invalid role; unconfirmed permission; access denied; conflict with proposed Admin/Operator boundary; service unavailable. |
| 8. System responses | Candidate role view; candidate validation and result; no final access right is granted. |
| 9. Postconditions | Candidate assignment changed or unchanged. The [role-permission matrix](role-permission-matrix.md) remains candidate only. |
| 10. Related roles and dependencies | Q-016; Q-021; Q-029; AW-04; AW-05. |

## AW-07 — Platform configuration

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Admin. |
| 2. User goal | Adjust candidate platform settings, if approved. |
| 3. Preconditions | Candidate configuration areas are TBD; no business rule or technical setting is confirmed. |
| 4. Trigger | Admin selects candidate platform configuration. |
| 5. Main workflow | View candidate settings → edit candidate value → validate against rules TBD → save candidate change. |
| 6. Alternative workflow | Hypothesis: read-only settings with changes approved outside the product. Hypothesis: Operator-scoped settings under the unconfirmed transaction boundary; not confirmed. |
| 7. Exception scenarios | Invalid value; missing rule; access denied; service unavailable; change-impact rule TBD. |
| 8. System responses | Candidate settings view; candidate validation and save result. |
| 9. Postconditions | Candidate configuration changed or unchanged. No behavioural rule is approved. |
| 10. Related roles and dependencies | Q-016; Q-021; Q-029; AW-06. |

## AW-08 — Train and operational oversight

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Admin. |
| 2. User goal | Oversee candidate operational data, if approved. |
| 3. Preconditions | Candidate operational records exist; no railway operator, route, zone, class or inventory authority is confirmed (Q-013, Q-014). |
| 4. Trigger | Admin selects candidate operational oversight. |
| 5. Main workflow | View candidate train, route, schedule, coach, seat or fare status → identify candidate exception → record candidate oversight action. |
| 6. Alternative workflow | Hypothesis: Admin approves Operator changes under the unconfirmed governance boundary; not confirmed (Q-016, Q-028). Hypothesis: read-only oversight. |
| 7. Exception scenarios | Data unavailable; stale state; no exception rule; access denied; service unavailable. |
| 8. System responses | Candidate oversight view; candidate exception state. |
| 9. Postconditions | Candidate oversight has been performed. No operational authority is approved. |
| 10. Related roles and dependencies | Q-013; Q-014; Q-016; OW-03–OW-09; AW-09. |

## AW-09 — Payment and booking monitoring

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Admin. |
| 2. User goal | Monitor candidate payment and booking states, if approved. |
| 3. Preconditions | Candidate booking and payment records exist; payment method is unconfirmed (Q-017); no monitoring rule or data source is confirmed. |
| 4. Trigger | Admin opens candidate payment or booking monitoring view. |
| 5. Main workflow | View candidate payment outcomes → view candidate booking states → investigate candidate mismatch → record candidate result. |
| 6. Alternative workflow | Hypothesis: escalation to Operator; not confirmed (Q-028). Hypothesis: view-only monitoring. |
| 7. Exception scenarios | Outcome mismatch; missing data; service unavailable; refund state unresolved (Q-026). |
| 8. System responses | Candidate monitoring view; candidate error or empty state. |
| 9. Postconditions | Candidate monitoring information has been viewed. No settlement or refund rule is approved. |
| 10. Related roles and dependencies | Q-017; Q-020; Q-026; Q-027; PW-09–PW-15; AW-10. |

## AW-10 — Reporting and analytics

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Admin. |
| 2. User goal | View candidate reports, if approved. |
| 3. Preconditions | KPI definitions exist in [product goals](../product/product-goals.md), but baselines, targets and data sources remain TBD (Q-020). |
| 4. Trigger | Admin opens candidate reporting view. |
| 5. Main workflow | Select candidate report or KPI → view candidate definition and available data → interpret candidate result if any. |
| 6. Alternative workflow | Hypothesis: scheduled report delivery; not confirmed. Hypothesis: export; not confirmed. |
| 7. Exception scenarios | No baseline; no data source; no target; data unavailable; unauthorized access under unconfirmed boundary. |
| 8. System responses | Candidate definition view; candidate unavailable state where data is missing. |
| 9. Postconditions | Candidate report has been viewed or shown unavailable. No numeric target or commitment is implied. |
| 10. Related roles and dependencies | Q-020; Q-029; product-goals KPI definitions; AW-09. |

## Cross-role dependencies (hypotheses only)

| Dependency | Status |
| ---------- | ------ |
| Admin reviews Operator escalations | Hypothesis — not confirmed (Q-016, Q-022, Q-028) |
| Admin configures Operator access or operational rules | Hypothesis — not confirmed (Q-016, Q-021, Q-029) |
| Admin transacts as a Passenger | Not proposed in the ownership boundary; unconfirmed |
| Project owner approves stages or releases | Confirmed outside the product under Q-001; not an in-product Admin workflow |

## Ownership boundary note

The proposed "Admin governs, Operator transacts" split makes the governance workflows
above **candidate Admin territory**, but no duty has been confirmed. They must not be
treated as an approved operating model. See
[role-permission matrix](role-permission-matrix.md).

## Unresolved business decisions

| Question | Effect on these workflows |
| -------- | ------------------------- |
| Q-001 | Confirms approval authority outside the product; prevents conflating Admin with project owner. |
| Q-005 | Records Better Auth as an owner-added stack component; placement, configuration and approval remain open for AW-01. |
| Q-007 | Blocks privacy, consent and audit rules for account management. |
| Q-013, Q-014 | Block operational data claims in AW-08. |
| Q-016 | Blocks final Admin duty assignment and governance/transaction boundary. |
| Q-017, Q-026, Q-027 | Block payment and refund monitoring rules. |
| Q-020 | Blocks report data, baselines and targets. |
| Q-021, Q-022, Q-028 | Block access boundaries and cross-role hand-offs. |
| Q-024 | Blocks account model assumptions. |
| Q-029 | Blocks promotion of any candidate workflow to an approved requirement. |

## Change note

On 2026-11-29 the Better Auth status was updated from "owner input only" to
"owner-added stack component" after an explicit owner answer. No workflow step,
permission or candidate status was changed; APR-005 remains unchanged.

## Approval record

Approved: this document as Stage 1 candidate analysis only. No Admin
responsibility, permission or feature is approved. Approval record:
[APR-005](../process/approval-protocol.md#approval-log).

See [workflow diagrams](workflow-diagrams.md) and the
[role-permission matrix](role-permission-matrix.md).
