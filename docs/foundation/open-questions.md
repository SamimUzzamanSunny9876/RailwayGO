# Open Questions

Status: **Approved** (D-011, Stage 0, APR-002).
Canonical index: [docs/README.md](../README.md)
Last reviewed: 2026-11-29

Canonical source for unanswered questions. A question with status `Open` and a
blocking stage prevents entry to that stage unless explicitly waived under the
[approval protocol](../process/approval-protocol.md). Fallbacks below are
**not decisions** and must never be implemented as if approved.

| ID | Question | Why it matters | Blocks stage | Fallback if unanswered (not a decision) | Status | Answer / date |
| -- | -------- | -------------- | ------------ | ---------------------------------------- | ------ | ------------- |
| Q-001 | Who has authority to approve stages, slices and releases? | Determines the validity of every approval record. | 1 (and all approvals) | No approvals are valid; implementation remains blocked. | Answered | Project owner — designated 2026-11-29. |
| Q-002 | Is the planned `apps/web` / `apps/api` / `packages/*` layout authoritative, or should it be redesigned? | Determines architecture and where code would live. | 2 | Treat A-001 as unverified; do not create workspaces. | Open | — |
| Q-003 | What are the detailed booking scenarios, explicit out-of-scope items and documentation language? | Determines requirements and acceptance criteria. | 1 | No features are assumed; requirements register stays empty. | Partially answered | Primary roles: Admin, Operator, Passenger; first-release users: passengers booking tickets; initial scope: core lifecycle plus payment and seat selection (2026-11-29). Details remain unanswered. |
| Q-004 | Are there existing brand assets, designs or content for RailwayGO? | Affects UX and documentation voice. | 4 | No assets assumed; design work is deferred. | Open | — |
| Q-005 | What are the required authentication and deployment technologies? | Determines architecture and contracts. | 2, 3 | Do not treat Better Auth integration as an approved architecture baseline; no deployment technology assumed. | Partially answered | MongoDB and SSLCommerz confirmed by owner specification, 2026-11-29. Owner stated "We will use better auth for authentication", clarified as `better-auth`, then added "Add better auth in the stack" during architecture drafting, 2026-11-29. Better Auth is a confirmed stack component; integration placement, configuration and deployment technology remain open; ADR-0007 is Proposed with no approval record. |
| Q-006 | Is the proposed nine-stage workflow and its gate structure acceptable? | Determines process and stage numbering. | 1 (formal start) | Workflow would remain unapproved. | Answered | Yes — owner approved Stage 0 and the workflow via APR-002, 2026-11-29. |
| Q-007 | Which accessibility, security, privacy or compliance standards apply? | Affects UX, quality gates and release. | 4, 7 | No standard assumed; quality gate incomplete. | Open | — |
| Q-008 | What granularity of approval is expected for implementation? | Determines how Stage 6 approvals are recorded. | 5, 6 | Per-slice approval assumed as A-009; no code without explicit approval. | Open | — |
| Q-009 | What is the primary business outcome RailwayGo should drive? | Business goals and product objectives cannot be stated without it. | 1 (product documents) | No business goal is assumed; product documents remain blocked. | Answered | Improve passenger access and transparency — owner answer, 2026-11-29. |
| Q-010 | Should the product documents include a Success metrics (KPIs) section? | Original request asked for KPIs; owner first clarified omission, then reversed that decision. | 1 (product documents) | If no decision, omit; now superseded — include measurable KPI definitions. | Superseded | Originally "No — omit the entire KPI section" (APR-001). Superseded 2026-11-29 by "Supersede APR-001, include KPIs" (APR-003, ADR-0003). |
| Q-011 | Which Node.js web framework should implement the REST API — Express or another? | Earlier guidance named Express; revised specification says Node.js + REST only. | 2 | Framework undecided; do not create `apps/api` or assume Express. | Open | Owner chose "Framework open until Stage 2"; Express remains unverified (A-013). |
| Q-012 | What evidence supports the confirmed "long queues / counter wait" pain point (location, date, source)? | Discovery needs a traceable basis for the confirmed problem. | 1 | Treat the pain point as owner-confirmed but undocumented; do not add metrics. | Open | — |
| Q-013 | Which railway operator, routes, zones, classes and schedules are in scope for the first release? | Determines whether any operational claim can be made about Bangladesh Railway. | 1, 2 | No operational scope is assumed. | Open | Owner confirmed "none confirmed" on 2026-11-29. |
| Q-014 | Is there an official reservation or seat-inventory source available, and under what terms? | Determines whether seat availability claims can be made. | 1, 2, 3 | No official integration or inventory source is assumed. | Open | Owner confirmed integration is "not confirmed" on 2026-11-29. |
| Q-015 | What does "transparency" mean concretely — which information must passengers see? | The confirmed business outcome names transparency but did not define it. | 1 | Keep as an outcome only if undefined. | Answered | Seat availability and selection status confirmed as the concrete scope of transparency; fare, confirmation, status and schedule elements not selected (owner answer, 2026-11-29). |
| Q-016 | What are the Admin and Operator responsibilities in the booking flow? | Roles are confirmed but duties and permissions are not. | 1, 4 | Do not assign duties to either role. | Partially answered | Owner selected the boundary approach "Admin governs, Operator transacts" as an unconfirmed proposal, 2026-11-29; specific duties remain open. |
| Q-017 | Which payment methods through SSLCommerz are expected in the first release? | Affects product scope and passenger expectations, not technical design. | 1, 3 | No specific payment method is assumed. | Open | — |
| Q-018 | Are digital ticket confirmation and status notifications explicitly excluded from the first release? | Owner confirmed only the earlier scope; exclusions should be explicit. | 1 | Treat them as not confirmed, not as forbidden. | Open | — |
| Q-019 | What is the long-term product direction beyond the first release? | The requested long-term direction cannot be stated without owner input. | 1 (vision completeness) | No roadmap, segment expansion or future feature direction is asserted. | Open | Owner chose "First-release focus, direction as open question" on 2026-11-29. |
| Q-020 | Which data sources and baselines will be used to measure the KPIs? | KPI targets cannot be set without a measured baseline or confirmation of what can be observed. | 1, 5 | KPI definitions only; baseline and target remain TBD. | Open | Owner chose "Definitions only, no numeric targets" on 2026-11-29. |
| Q-021 | What access boundaries apply within and between the three roles? | Determines permissions and access design; no boundary was confirmed. | 1, 4 | Document all boundaries as unresolved; no final permission assumed. | Open | Owner confirmed "No boundaries confirmed" on 2026-11-29. |
| Q-022 | What interactions between roles are in scope (assisted booking, escalation, delegation)? | Determines whether any cross-role workflow exists. | 1, 4 | Self-service only; no cross-role interaction assumed. | Open | Owner confirmed "None confirmed" on 2026-11-29. |
| Q-023 | Should the railway operator organisation or regulators be named stakeholders? | Determines stakeholder map and any authority or compliance claims. | 1 | Exclude both; no authority or standard assumed. | Open | Not selected by owner on 2026-11-29. |
| Q-024 | What passenger account model applies — registered accounts, guest booking, or another model? | Registration, authentication and profile workflows cannot become requirements without this. | 1, 4 | Do not invent registration fields, credential policy or guest detail rules. | Partially answered | Owner confirmed **both guest booking and registered accounts** are in first-release scope, 2026-11-29 (SRS clarification). Registration fields, credential policy, required guest details and guest-to-account linking remain open (Q-030–Q-032). |
| Q-025 | What seat hold, expiry and confirmation rules apply after a seat is selected? | Determines booking correctness and payment sequencing. | 1, 3 | Show immediate-confirmation and temporary-hold alternatives; choose neither. | Open | Owner chose "No rule confirmed; show alternatives" on 2026-11-29. |
| Q-026 | What cancellation, refund eligibility, fee and tracking rules apply? | Cancellation is confirmed scope, but its effects are not defined. | 1, 3 | Document cancellation effects and refund tracking as unresolved. | Open | Owner chose "Unresolved; cancellation effects not assumed" on 2026-11-29. |
| Q-027 | How should RailwayGO handle each SSLCommerz payment outcome after the gateway responds? | Determines booking state transitions and retry behaviour. | 1, 3 | Candidate outcomes: success, failed, cancelled, pending; no settlement or method rule assumed. | Open | Owner selected the four-outcome candidate set on 2026-11-29. |
| Q-028 | Are any cross-role hand-offs in scope (assisted booking, escalation, delegation)? | Determines whether candidate workflows may include interactions between roles. | 1, 4 | Hand-offs may appear only as labelled hypotheses; none confirmed. | Open | Owner chose "Yes, labelled hypotheses only" on 2026-11-29. |
| Q-029 | Which candidate workflows, if any, are promoted to approved first-release requirements? | Determines the requirements baseline and Stage 1 exit. | 1 | All workflows remain candidates until explicitly approved. | Open | Owner confirmed all workflow documents are candidates on 2026-11-29. |
| Q-030 | What passenger details are required for a guest booking, and how is that booking retrieved and cancelled? | FR-AUTH-001 and FR-PAX-002/003 cannot have acceptance criteria without this. | 1, 3 | Guest booking capability is confirmed; detail fields and retrieval/cancellation mechanism are undecided. | Open | Raised during SRS drafting, 2026-11-29. |
| Q-031 | What registration data, credential policy and profile fields apply to registered accounts? | FR-AUTH-002 and AC-001 cannot be completed. | 1, 3, 4 | Registered-account model is confirmed; fields and policy are undecided. Better Auth is a stack component; integration is not approved (A-041, ADR-0007). | Open | Raised during SRS drafting, 2026-11-29. |
| Q-032 | Is a guest booking linked to a registered account if the passenger registers later, and by what rule? | Affects booking ownership and retrieval; no ownership boundary is confirmed (Q-021). | 1, 3 | No linking rule assumed; candidate only. | Open | Raised during SRS drafting, 2026-11-29. |
| Q-033 | Which search criteria and journey attributes are available, given that no operator, route, zone, class or schedule scope is confirmed? | FR-SEA-001 and FR-PAX-001 acceptance criteria cannot be written. | 1, 2 | Search capability is confirmed; criteria are undecided (Q-013). | Open | Raised during SRS drafting, 2026-11-29. |
| Q-034 | Which SSLCommerz verification, IPN, transaction-tracking, duplicate-prevention and status-synchronisation behaviours are required? | SSL-006–SSL-010 cannot become approved payment requirements. | 1, 3 | No internal gateway behaviour assumed; candidate requirements only. | Open | Raised during SRS drafting, 2026-11-29. |
| Q-035 | Are the proposed MVP / Post-MVP / Future Enhancement boundaries and MoSCoW priorities in D-041/D-042 approved as the Stage 1 scope baseline? | Converts Draft scope analysis into an approved scope decision; no feature is committed without it. | 1 | All features remain Draft; Q-029 still blocks promotion of candidate workflows. | Open | Raised during scope-analysis drafting, 2026-11-29. |
| Q-036 | What operational scope dimensions may Operators be assigned, and who assigns them? | Determines the scope predicate and policy data in [ADR-0008](../decisions/ADR-0008-rbac-and-operational-scope.md); without it no Operator access boundary is approvable. | 2, 3 | No scope is granted; Operator surfaces remain candidates with deny-by-default checks. | Open | Raised during architecture drafting, 2026-11-29. |
| Q-037 | What deployment target and platform services are approved for web, API, MongoDB and secrets? | Determines container deployment, TLS, network isolation and secret storage. | 2, 8 | Architecture remains deployment-agnostic; no provider assumed. | Open | Raised during architecture drafting, 2026-11-29. |
| Q-038 | Which observability sink, retention period and alerting rules apply to logs and audit events? | Determines whether [ADR-0011](../decisions/ADR-0011-error-handling-and-observability.md) can move beyond provider-agnostic hooks. | 2, 7 | Structured logs and audit hooks are designed; no sink, retention or alert is assumed. | Open | Raised during architecture drafting, 2026-11-29. |
| Q-039 | Which language(s) and locale formats must passenger-facing UI support? | Determines UI copy, date/number formatting and Figma content. | 4 | English placeholder copy only; no translation or locale claim. | Open | Raised during design drafting, 2026-11-29. |
| Q-040 | What device, viewport and browser support matrix applies to passenger and staff interfaces? | Determines responsive breakpoints, touch targets and high-fidelity scope. | 4 | Mobile-first Tailwind defaults as a proposal; no numeric target or support claim. | Open | Raised during design drafting, 2026-11-29. |
| Q-041 | What Figma deliverable and fidelity standard is required for the high-fidelity candidates? | Determines whether HF-01–HF-08 become files and what handoff is expected. | 4 | Candidate list only; no Figma file, link or image is produced. | Open | Raised during design drafting, 2026-11-29. |
| Q-042 | Are form-state, validation and date utility libraries approved for the Next.js frontend? | The shadcn/ui form and calendar patterns commonly rely on external libraries; none is owner-confirmed. | 3, 4 | Use shadcn/ui primitives and native validation patterns; select no library without an owner answer and ADR. | Open | Raised during design drafting, 2026-11-29. |
| Q-043 | What versioning, release-naming and date conventions apply once scheduling inputs exist? | Required before ordinal milestones and sprint slots can become a dated schedule. | 5, 8 | No date, version or release name is assumed; effort is relative T-shirt sizing. | Open | Raised during planning drafting, 2026-11-29. |
| Q-044 | Which test environments, test data sources and verification providers are available? | Required to convert planned verification into executable evidence. | 5, 7 | Test strategy is provider-agnostic; no environment or data source claimed. | Open | Raised during planning drafting, 2026-11-29. |
| Q-045 | Who is designated to review code, and what review threshold applies? | Required for DoD-07 and code review requirements CR-01–CR-08. | 5, 6 | Reviewer not named; project owner remains the approver under Q-001. | Open | Raised during planning drafting, 2026-11-29. |

## Question handling procedure

1. Write the question here before acting on an assumption it affects.
2. Ask the project owner directly when the answer changes scope, architecture,
   approval authority or risk.
3. Record the answer with date and source; set status `Answered` or `Closed`.
4. Update linked assumptions, canonical documents, ADRs and the central index.
5. If the answer changes an approved document, re-open the affected stage and
   re-review dependent deliverables before proceeding.

## Change log

This is a living operational register, not an approved decision. Updates below are
maintained under the procedure approved in APR-002 and are recorded explicitly rather
than silently replacing prior content.

| Date | Change | Source |
| ---- | ------ | ------ |
| 2026-11-29 | Q-001, Q-006, Q-010 answered; Q-003, Q-005 partially answered; Q-011 added | Owner answers |
| 2026-11-29 | Q-009 answered (improve passenger access and transparency); Q-012–Q-018 added | Owner problem-discovery answers |
| 2026-11-29 | Q-010 superseded by APR-003/ADR-0003; Q-015 answered (seat availability and selection status); Q-019–Q-020 added | Owner product-vision answers |
| 2026-11-29 | Q-016 partially answered (boundary approach only); Q-021–Q-023 added | Owner role-analysis answers |
| 2026-11-29 | Q-024–Q-029 added from workflow-analysis clarification answers | Owner workflow-analysis answers |
| 2026-11-29 | Q-005 partially answered for authentication library (Better Auth, `better-auth`) as owner input only | Owner authentication answer |
| 2026-11-29 | Q-024 partially answered — guest + registered account models confirmed in scope; Q-030–Q-034 raised during SRS drafting | Owner SRS scope answers; requirements-engineering analysis |
| 2026-11-29 | Q-035 raised for approval of the proposed scope bands and MoSCoW priorities | Scope-analysis drafting (D-041/D-042) |
| 2026-11-29 | Q-005 updated for Better Auth as stack component; Q-036–Q-038 raised during architecture drafting | Owner architecture request and D-043–D-058 analysis |
| 2026-11-29 | Q-039–Q-042 raised during design drafting | Owner design request and D-059–D-065 analysis |
| 2026-11-29 | Q-043–Q-045 raised during planning drafting | Owner planning request and D-066–D-074 analysis |
