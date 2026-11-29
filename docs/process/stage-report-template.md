# Stage Report Template

Status: Template (D-007, approved for use under APR-002). Copy this file into
`stages/<stage-folder>/` when a stage is completed. Do not edit the template itself.

---

# Stage N — <Stage name> Report

- Report ID: SR-NNN
- Stage: N
- Date: YYYY-MM-DD
- Prepared by: <name/agent>
- Status: Draft / In review / Approved
- Approval record: <APR-NNN or "pending">

## 1. Previous deliverable review (mandatory — Rule 10)

| Prior deliverable ID | Path | Reviewed | Status | Finding |
| -------------------- | ---- | -------- | ------ | ------- |
| D-NNN | <link> | yes/no | Approved / other | <finding or "none"> |

Blocking questions checked: <Q-NNN list>
Assumptions revalidated: <A-NNN list>

Entry outcome: **Pass** / **Hold** — reason: <text>

## 2. Stage scope

- Entry criteria: <criteria and evidence>
- Activities performed: <list>
- Out of scope for this stage: <list>

## 3. Deliverables

| ID | Document/path | Status | Notes |
| -- | ------------- | ------ | ----- |
| D-NNN | <link> | Draft/In review/Approved | <note> |

## 4. Assumptions

| ID | New or updated assumption | Basis | Status | Linked question |
| -- | ------------------------- | ----- | ------ | --------------- |
| A-NNN | <text> | <source> | Unverified/Verified/Resolved | Q-NNN |

## 5. Technical decisions

| ADR | Decision | Status | Approval |
| --- | -------- | ------ | -------- |
| ADR-NNNN | <title> | Proposed/Accepted/Superseded | <APR-NNN> |

## 6. Open questions

| ID | Question | Blocks stage | Status |
| -- | -------- | ------------ | ------ |
| Q-NNN | <text> | N | Open/Answered/Closed |

## 7. Consistency checks

- [ ] Central index updated
- [ ] Glossary and terminology respected
- [ ] Canonical sources respected
- [ ] All links resolve
- [ ] No invented business requirements
- [ ] No approved decision silently overwritten
- [ ] Consistency checklist completed

## 8. Exit gate assessment

| Exit criterion (from workflow) | Met? | Evidence |
| ------------------------------ | ---- | -------- |
| <criterion> | yes/no | <link> |

Gate result: **Pass** / **Hold**

## 9. Approval request

Decision requested: <exact decision>
Requested from: Project owner
Scope: <stage or slice IDs>
Approval record: <APR-NNN>
