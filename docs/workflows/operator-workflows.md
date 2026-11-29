# Operator Workflows

Status: **Approved** (D-028, Stage 1, APR-005) — candidate analysis only.
Every workflow below remains a **candidate**, not an approved feature or requirement.
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

## Evidence scope

Operator is an owner-confirmed primary role. **No Operator responsibility, goal,
permission or workflow has been confirmed.** The owner selected "All listed as
candidates; none confirmed" for this analysis. The proposed ownership boundary —
"Admin governs, Operator transacts" — remains an unconfirmed approach under Q-016 and
is recorded in [stakeholder analysis](../product/stakeholder-analysis.md) and
[user roles](../product/user-roles.md).

These workflows are candidate investigations only. No train operator, station, route,
zone, class, coach, seat, fare or inventory authority is assumed (Q-013, Q-014). No
final access boundary or cross-role hand-off is assumed (Q-021, Q-022, Q-028).

Status labels used in the workflow tables:

- **Candidate** — proposed for investigation; explicitly not approved.
- **Hypothesis** — weaker unconfirmed variant, including cross-role hand-offs.

## Candidate workflow catalogue

| ID | Candidate workflow | Status |
| -- | ------------------ | ------ |
| OW-01 | Operator authentication | Candidate — account model unconfirmed; Better Auth owner input, placement not decided (Q-005, Q-016) |
| OW-02 | Dashboard access | Candidate — dashboard scope unconfirmed |
| OW-03 | Train management | Candidate — no train data authority confirmed (Q-013) |
| OW-04 | Station management | Candidate — no station data authority confirmed (Q-013) |
| OW-05 | Route management | Candidate — no route data authority confirmed (Q-013) |
| OW-06 | Schedule management | Candidate — no schedule data authority confirmed (Q-013) |
| OW-07 | Coach management | Candidate — no coach data authority confirmed (Q-013) |
| OW-08 | Seat management | Candidate — no inventory source confirmed (Q-014) |
| OW-09 | Fare management | Candidate — no fare rule confirmed (Q-015, Q-016) |
| OW-10 | Operational booking management | Candidate — transaction-domain proposal only (Q-016) |
| OW-11 | Train and booking monitoring | Candidate — monitoring scope unconfirmed |

---

## OW-01 — Operator authentication

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Operator. |
| 2. User goal | Establish a candidate authenticated session for Operator-scoped workflows. |
| 3. Preconditions | Candidate Operator account exists; identity method is TBD; Better Auth (`better-auth`) is an owner-added stack component and its placement is not decided (Q-005, ADR-0007 Proposed). |
| 4. Trigger | Operator selects a candidate sign-in action. |
| 5. Main workflow | Open sign-in → provide candidate credentials → submit → system validates → candidate session is established → candidate dashboard opens. |
| 6. Alternative workflow | Hypothesis: password or identity recovery. Hypothesis: provision by Admin candidate account management; not confirmed. |
| 7. Exception scenarios | Invalid credentials; account disabled; service unavailable; role assignment missing; session rules TBD. |
| 8. System responses | Candidate success state; candidate failure state; no final permission is granted. |
| 9. Postconditions | Candidate Operator session exists or no session is created. No duty is authorized by this state. |
| 10. Related roles and dependencies | Admin candidate user/account management is a hypothesis (Q-016, Q-029). Better Auth is an owner-added stack component; placement and configuration await Stage 2 (Q-005, ADR-0007 Proposed). |

## OW-02 — Dashboard access

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Operator. |
| 2. User goal | Reach a candidate landing view for Operator workflows. |
| 3. Preconditions | Candidate authenticated session from OW-01; dashboard contents are TBD. |
| 4. Trigger | Successful candidate sign-in or selection of a candidate dashboard action. |
| 5. Main workflow | Authenticate → display candidate dashboard → choose a candidate workflow such as OW-03–OW-11. |
| 6. Alternative workflow | Hypothesis: dashboard shows only assigned or monitored items; assignment rules are unconfirmed (Q-021). |
| 7. Exception scenarios | Session expired; no assigned items; service unavailable; unauthorized area attempt. |
| 8. System responses | Candidate dashboard view; candidate empty state; candidate access-denied state. |
| 9. Postconditions | Candidate dashboard has been viewed. No final scope is implied. |
| 10. Related roles and dependencies | All Operator candidate workflows; Q-021; Q-016. |

## OW-03 — Train management

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Operator. |
| 2. User goal | Maintain candidate train records, if this duty is approved. |
| 3. Preconditions | Candidate dashboard access; no confirmed train authority, operator scope or record schema (Q-013). |
| 4. Trigger | Operator selects candidate train management. |
| 5. Main workflow | View candidate train list → create or select a train → edit candidate data → submit → system records candidate change. |
| 6. Alternative workflow | Hypothesis: deactivate rather than delete a candidate train record. Hypothesis: Admin oversight or approval; not confirmed (Q-028). |
| 7. Exception scenarios | Duplicate record; invalid data; conflicting candidate schedule; no data authority; service unavailable. |
| 8. System responses | Candidate list/detail; candidate validation feedback; candidate change result. |
| 9. Postconditions | Candidate train state changed or unchanged. No operational claim is approved. |
| 10. Related roles and dependencies | Q-013; OW-05; OW-06; Admin oversight candidate AW-08 is unconfirmed. |

## OW-04 — Station management

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Operator. |
| 2. User goal | Maintain candidate station information, if approved. |
| 3. Preconditions | Candidate dashboard access; no confirmed station list or naming authority (Q-013). |
| 4. Trigger | Operator selects candidate station management. |
| 5. Main workflow | View candidate station list → create or select station → edit candidate data → submit → record candidate change. |
| 6. Alternative workflow | Hypothesis: merge or retire candidate station records; rules TBD. Hypothesis: Admin oversight; not confirmed. |
| 7. Exception scenarios | Duplicate station; invalid or ambiguous name; conflict with candidate route data; service unavailable. |
| 8. System responses | Candidate station view and candidate validation or change result. |
| 9. Postconditions | Candidate station state changed or unchanged. No official station authority is claimed. |
| 10. Related roles and dependencies | Q-013; OW-05; OW-06; PW-04 and PW-05 depend on any such data if later approved. |

## OW-05 — Route management

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Operator. |
| 2. User goal | Maintain candidate route definitions, if approved. |
| 3. Preconditions | Candidate stations and trains exist; no route authority or zone/class rule is confirmed (Q-013). |
| 4. Trigger | Operator selects candidate route management. |
| 5. Main workflow | View candidate routes → create or select route → associate candidate stations → submit → record candidate change. |
| 6. Alternative workflow | Hypothesis: deactivate a candidate route. Hypothesis: Admin review of route changes; not confirmed (Q-028). |
| 7. Exception scenarios | Invalid station pair; duplicate route; conflict with candidate schedule; no authority; service unavailable. |
| 8. System responses | Candidate route view; validation and change result. |
| 9. Postconditions | Candidate route state changed or unchanged. No railway route claim is approved. |
| 10. Related roles and dependencies | Q-013; OW-03; OW-04; OW-06; PW-04. |

## OW-06 — Schedule management

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Operator. |
| 2. User goal | Maintain candidate schedule information, if approved. |
| 3. Preconditions | Candidate train and route data exist; no schedule authority is confirmed (Q-013); schedule clarity not selected under Q-015. |
| 4. Trigger | Operator selects candidate schedule management. |
| 5. Main workflow | View candidate schedule → create or edit candidate timing or stop data → submit → record candidate change. |
| 6. Alternative workflow | Hypothesis: recurring schedule pattern; hypothesis: effective-date range. Both are unconfirmed. |
| 7. Exception scenarios | Conflicting timings; missing candidate route; stale data; no authority; service unavailable. |
| 8. System responses | Candidate schedule view; validation and change result. |
| 9. Postconditions | Candidate schedule state changed or unchanged. No timetable guarantee is claimed. |
| 10. Related roles and dependencies | Q-013; Q-015; OW-03; OW-05; PW-05. |

## OW-07 — Coach management

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Operator. |
| 2. User goal | Maintain candidate coach composition, if approved. |
| 3. Preconditions | Candidate train or schedule exists; no coach or class rule is confirmed (Q-013). |
| 4. Trigger | Operator selects candidate coach management. |
| 5. Main workflow | View candidate coach list → add or edit candidate coach → associate with candidate train → submit → record candidate change. |
| 6. Alternative workflow | Hypothesis: retire a coach. Hypothesis: class-specific coach rules; not confirmed. |
| 7. Exception scenarios | Duplicate identifier; invalid association; conflict with candidate seats; no authority; service unavailable. |
| 8. System responses | Candidate coach view; validation and change result. |
| 9. Postconditions | Candidate coach state changed or unchanged. No railway class claim is approved. |
| 10. Related roles and dependencies | Q-013; OW-03; OW-06; OW-08. |

## OW-08 — Seat management

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Operator. |
| 2. User goal | Maintain candidate seat information, if approved. |
| 3. Preconditions | Candidate coach data exists; no official reservation or inventory source is confirmed (Q-014); no seat rule is confirmed (Q-025). |
| 4. Trigger | Operator selects candidate seat management. |
| 5. Main workflow | View candidate seat map or list → create or edit candidate seat state → submit → record candidate change. |
| 6. Alternative workflow | Hypothesis: import from an official system; blocked by Q-014. Hypothesis: mark seats blocked or available; rule TBD. |
| 7. Exception scenarios | Duplicate seat identifier; conflict with candidate booking; stale availability; no inventory authority; service unavailable. |
| 8. System responses | Candidate seat view; validation and change result. |
| 9. Postconditions | Candidate seat state changed or unchanged. No availability guarantee is approved. |
| 10. Related roles and dependencies | Q-014; Q-025; OW-07; PW-06; PW-07. |

## OW-09 — Fare management

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Operator. |
| 2. User goal | Maintain candidate fare information, if approved. |
| 3. Preconditions | Candidate route, class or seat data exists; no fare rule is confirmed; fare clarity was not selected under Q-015. |
| 4. Trigger | Operator selects candidate fare management. |
| 5. Main workflow | View candidate fare list → create or edit candidate fare → submit → record candidate change. |
| 6. Alternative workflow | Hypothesis: fare effective dates. Hypothesis: Admin approval of fare changes; not confirmed (Q-028). |
| 7. Exception scenarios | Missing candidate route or class; invalid amount rule TBD; duplicate fare; no authority; service unavailable. |
| 8. System responses | Candidate fare view; validation and change result. |
| 9. Postconditions | Candidate fare state changed or unchanged. No passenger fare promise is approved. |
| 10. Related roles and dependencies | Q-015; Q-016; OW-05; PW-09; PW-10. |

## OW-10 — Operational booking management

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Operator. |
| 2. User goal | Manage candidate bookings in the proposed transaction domain, if approved. |
| 3. Preconditions | Candidate booking exists; no access boundary is confirmed (Q-021); no assisted-booking interaction is confirmed (Q-028). |
| 4. Trigger | Operator selects a candidate booking from a list or search. |
| 5. Main workflow | Find candidate booking → view candidate details → perform candidate action such as review, amend or cancel → record candidate outcome. |
| 6. Alternative workflow | Hypothesis: act on behalf of a Passenger; not confirmed (Q-016, Q-022, Q-028). Hypothesis: handle a counter-originated booking; not confirmed. |
| 7. Exception scenarios | Booking not found; access denied under unconfirmed boundary; conflicting payment or seat state; service unavailable. |
| 8. System responses | Candidate booking view; candidate action result; no final permission inferred. |
| 9. Postconditions | Candidate booking state changed or unchanged. No ownership of passenger bookings is approved. |
| 10. Related roles and dependencies | Q-016; Q-021; Q-022; Q-028; PW-09, PW-12, PW-14. |

## OW-11 — Train and booking monitoring

| Analysis item | Candidate content |
| ------------- | ----------------- |
| 1. Actor | Operator. |
| 2. User goal | Monitor candidate train and booking status, if approved. |
| 3. Preconditions | Candidate monitoring view exists; no metric, threshold or alert rule is confirmed. |
| 4. Trigger | Operator opens candidate monitoring dashboard. |
| 5. Main workflow | View candidate train status → view candidate booking status → investigate candidate exception → record candidate note if later approved. |
| 6. Alternative workflow | Hypothesis: alert to Admin; not confirmed (Q-028). Hypothesis: monitor only assigned items; boundary TBD (Q-021). |
| 7. Exception scenarios | Data unavailable; stale status; no exception rule; service unavailable. |
| 8. System responses | Candidate status view; candidate empty or error state. |
| 9. Postconditions | Candidate monitoring information has been viewed. No analytics or notification capability is approved. |
| 10. Related roles and dependencies | Q-021; Q-028; AW-09 and AW-10 are Admin candidates only. |

## Cross-role dependencies (hypotheses only)

| Dependency | Status |
| ---------- | ------ |
| Operator assists Passenger with booking or cancellation | Hypothesis — not confirmed (Q-016, Q-022, Q-028) |
| Operator escalates an exception to Admin | Hypothesis — not confirmed (Q-016, Q-022, Q-028) |
| Admin configures Operator access or operational data rules | Hypothesis — not confirmed (Q-016, Q-021, Q-029) |
| Official reservation or inventory system supplies seat data | Not confirmed (Q-014) |

## Ownership boundary note

The proposed "Admin governs, Operator transacts" split means the operational data and
booking workflows above are **candidate Operator territory**, but no duty has been
confirmed. They must not be treated as an approved operating model. See
[role-permission matrix](role-permission-matrix.md).

## Unresolved business decisions

| Question | Effect on these workflows |
| -------- | ------------------------- |
| Q-005 | Records Better Auth as an owner-added stack component; placement, configuration and approval remain open for OW-01. |
| Q-013, Q-014 | Block all operational data authority and inventory claims. |
| Q-015 | Blocks any passenger-facing fare or schedule transparency claim. |
| Q-016 | Blocks final Admin/Operator duty assignment. |
| Q-021 | Blocks Operator access boundaries. |
| Q-022, Q-028 | Block cross-role hand-offs. |
| Q-025 | Blocks seat-state rules used by OW-08. |
| Q-029 | Blocks promotion of any candidate workflow to an approved requirement. |

## Change note

On 2026-11-29 the Better Auth status was updated from "owner input only" to
"owner-added stack component" after an explicit owner answer. No workflow step,
permission or candidate status was changed; APR-005 remains unchanged.

## Approval record

Approved: this document as Stage 1 candidate analysis only. No Operator
responsibility, permission or feature is approved. Approval record:
[APR-005](../process/approval-protocol.md#approval-log).

See [workflow diagrams](workflow-diagrams.md) and the
[role-permission matrix](role-permission-matrix.md).
