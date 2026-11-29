# Architecture Decision Navigation

Status: **Draft** (D-049, Stage 2 preparatory analysis).
Canonical index: [docs/README.md](../../README.md)
Canonical ADR log: [docs/decisions/README.md](../../decisions/README.md)
Last reviewed: 2026-11-29

## 1. Purpose

This folder is a navigation aid created at the owner's request. It does **not** create
a second ADR register. All numbered ADRs remain in
[`docs/decisions/`](../../decisions/README.md), the canonical decision log established in
Stage 0. This avoids two sources of truth for decision status (Rule 7).

## 2. Proposed Stage 2 ADRs

| ADR | Title | Status | Canonical document |
| --- | ----- | ------ | ------------------ |
| [ADR-0004](../../decisions/ADR-0004-monorepo-workspace-boundaries.md) | Monorepo workspace boundaries and dependency direction | Proposed | [source](../../decisions/ADR-0004-monorepo-workspace-boundaries.md) |
| [ADR-0005](../../decisions/ADR-0005-modular-monolith-application-pattern.md) | Modular monolith REST API pattern | Proposed | [source](../../decisions/ADR-0005-modular-monolith-application-pattern.md) |
| [ADR-0006](../../decisions/ADR-0006-frontend-architecture.md) | Next.js frontend and thin BFF boundary | Proposed | [source](../../decisions/ADR-0006-frontend-architecture.md) |
| [ADR-0007](../../decisions/ADR-0007-better-auth-integration.md) | Better Auth as authentication stack component | Proposed | [source](../../decisions/ADR-0007-better-auth-integration.md) |
| [ADR-0008](../../decisions/ADR-0008-rbac-and-operational-scope.md) | RBAC and operational scope enforcement | Proposed | [source](../../decisions/ADR-0008-rbac-and-operational-scope.md) |
| [ADR-0009](../../decisions/ADR-0009-sslcommerz-payment-module.md) | Dedicated SSLCommerz payment module | Proposed | [source](../../decisions/ADR-0009-sslcommerz-payment-module.md) |
| [ADR-0010](../../decisions/ADR-0010-mongodb-data-access.md) | MongoDB data access and transaction strategy | Proposed | [source](../../decisions/ADR-0010-mongodb-data-access.md) |
| [ADR-0011](../../decisions/ADR-0011-error-handling-and-observability.md) | Error handling and observability model | Proposed | [source](../../decisions/ADR-0011-error-handling-and-observability.md) |

## 3. Status rule

`Proposed` means written but not approved. A proposed ADR cannot be used as a Stage 2
exit gate. Approval requires a record in the
[approval protocol](../../process/approval-protocol.md#approval-log) and an update to the
canonical decision log.

## 4. Approval request

D-049 is submitted as navigation analysis only. No decision is accepted by this folder.
See [SR-003](../../stages/02-architecture/SR-003.md#9-approval-request).
