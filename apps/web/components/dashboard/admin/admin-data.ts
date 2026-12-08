import {
  ActivityIcon,
  ChartNoAxesColumnIcon,
  ClipboardListIcon,
  DatabaseIcon,
  KeyRoundIcon,
  LayoutDashboardIcon,
  RadarIcon,
  Settings2Icon,
  ShieldCheckIcon,
  TicketIcon,
  UsersRoundIcon,
  type LucideIcon,
} from "lucide-react"

import type {
  RoleAside,
  RoleNavGroup,
} from "@/components/dashboard/shared/role-shell"

export const adminGroups: RoleNavGroup[] = [
  {
    label: "Workspace",
    items: [
      {
        id: "overview",
        label: "Overview",
        href: "#overview",
        icon: LayoutDashboardIcon,
      },
    ],
  },
  {
    label: "Governance",
    items: [
      {
        id: "accounts",
        label: "Accounts",
        href: "#accounts",
        icon: UsersRoundIcon,
      },
      {
        id: "permissions",
        label: "Roles & permissions",
        href: "#permissions",
        icon: KeyRoundIcon,
      },
      {
        id: "configuration",
        label: "Platform configuration",
        href: "#configuration",
        icon: Settings2Icon,
      },
    ],
  },
  {
    label: "Oversight",
    items: [
      {
        id: "operations",
        label: "Operational oversight",
        href: "#operations",
        icon: DatabaseIcon,
      },
      {
        id: "payments",
        label: "Payment & bookings",
        href: "#payments",
        icon: TicketIcon,
      },
      {
        id: "reporting",
        label: "Reporting",
        href: "#reporting",
        icon: ChartNoAxesColumnIcon,
      },
    ],
  },
]

export const adminAside: RoleAside = {
  eyebrow: "Admin scope",
  title: "Governance only",
  body: "No Admin duty, permission model or approval authority is confirmed.",
  tag: "Q-021 · candidate",
}

export type AdminModule = {
  id: string
  title: string
  description: string
  status: string
  meta: string
  icon: LucideIcon
}

export const adminModules: AdminModule[] = [
  {
    id: "accounts",
    title: "Accounts",
    description:
      "Passenger, Operator and lifecycle account views as candidate governance.",
    status: "No model",
    meta: "AW-03 – AW-05",
    icon: UsersRoundIcon,
  },
  {
    id: "permissions",
    title: "Roles & permissions",
    description:
      "Three confirmed roles; no final permission model or hierarchy exists.",
    status: "No model",
    meta: "AW-06 · Q-029",
    icon: KeyRoundIcon,
  },
  {
    id: "configuration",
    title: "Platform configuration",
    description:
      "Candidate settings surface with no confirmed rule or value.",
    status: "Undefined",
    meta: "AW-07 · Q-021",
    icon: Settings2Icon,
  },
  {
    id: "operations",
    title: "Operational oversight",
    description:
      "Read-oriented oversight candidate over operational data domains.",
    status: "No data source",
    meta: "AW-08 · Q-013",
    icon: DatabaseIcon,
  },
  {
    id: "payments",
    title: "Payment & bookings",
    description:
      "Monitoring candidate for booking and payment states; no rule set.",
    status: "Not connected",
    meta: "AW-09 · Q-017",
    icon: TicketIcon,
  },
  {
    id: "reporting",
    title: "Reporting",
    description:
      "KPI definitions only; baselines, targets and sources remain TBD.",
    status: "Definitions only",
    meta: "AW-10 · Q-020",
    icon: ChartNoAxesColumnIcon,
  },
]

export type GovernanceArea = {
  id: string
  workflow: string
  title: string
  description: string
  blockedBy: string
  icon: LucideIcon
}

export const adminGovernanceAreas: GovernanceArea[] = [
  {
    id: "passenger-accounts",
    workflow: "AW-03",
    title: "Passenger accounts",
    description:
      "Search, view and candidate lifecycle actions. No authority over Passenger accounts is confirmed.",
    blockedBy: "Q-016 · Q-021",
    icon: UsersRoundIcon,
  },
  {
    id: "operator-accounts",
    workflow: "AW-04",
    title: "Operator accounts",
    description:
      "Candidate enable, disable and scope assignment. No authority over Operator accounts is confirmed.",
    blockedBy: "Q-016 · Q-021",
    icon: ShieldCheckIcon,
  },
  {
    id: "account-lifecycle",
    workflow: "AW-05",
    title: "Account lifecycle",
    description:
      "Create, filter, view and lifecycle actions across roles. Account model and audit rules remain open.",
    blockedBy: "Q-024",
    icon: ClipboardListIcon,
  },
]

export type OversightArea = {
  id: string
  workflow: string
  title: string
  description: string
  blockedBy: string
  icon: LucideIcon
}

export const adminOversightAreas: OversightArea[] = [
  {
    id: "operational",
    workflow: "AW-08",
    title: "Train & operational oversight",
    description:
      "Read-oriented oversight across candidate operational domains. No exception rule is defined.",
    blockedBy: "Q-013 · Q-014",
    icon: DatabaseIcon,
  },
  {
    id: "payment",
    workflow: "AW-09",
    title: "Payment & booking monitoring",
    description:
      "Candidate outcome and state monitoring. No mismatch, refund or escalation rule is confirmed.",
    blockedBy: "Q-017 · Q-026",
    icon: TicketIcon,
  },
  {
    id: "reporting",
    workflow: "AW-10",
    title: "Reporting & analytics",
    description:
      "KPI definitions exist, but baselines, targets and data sources do not.",
    blockedBy: "Q-020",
    icon: ChartNoAxesColumnIcon,
  },
]

export const adminBoundaryRows = [
  {
    title: "Governs, does not transact",
    body: "The proposed boundary keeps transactions with Operator. It is unconfirmed.",
    status: "Approach",
  },
  {
    title: "Not a universal data view",
    body: "Admin does not receive blanket access to every record in the system.",
    status: "Documented",
  },
  {
    title: "No in-product approval power",
    body: "Stage, slice and release approval stays with the project owner.",
    status: "Confirmed",
  },
  {
    title: "No final permission model",
    body: "Role assignment and hierarchy remain candidate under Q-021 and Q-029.",
    status: "Unresolved",
  },
]

export const adminPermissionRows = [
  {
    id: "passenger",
    role: "Passenger",
    scope: "Self-service booking capabilities",
    status: "Confirmed role",
    note: "Capabilities confirmed; no Admin authority over the account is.",
  },
  {
    id: "operator",
    role: "Operator",
    scope: "Transaction-domain proposal",
    status: "Unconfirmed",
    note: "Duty and scope dimensions remain candidate (Q-016, Q-036).",
  },
  {
    id: "admin",
    role: "Admin",
    scope: "Governance-domain proposal",
    status: "Unconfirmed",
    note: "No duty, permission or hierarchy is approved (Q-021, Q-029).",
  },
]

export const adminConfigurationRows = [
  {
    label: "Booking rules",
    value: "Not defined",
    detail: "Q-017",
  },
  {
    label: "Payment settings",
    value: "Not connected",
    detail: "Q-017",
  },
  {
    label: "Retention & privacy",
    value: "Not approved",
    detail: "Q-007",
  },
  {
    label: "Audit rules",
    value: "Not defined",
    detail: "Q-007",
  },
]

export type KpiRow = {
  id: string
  metric: string
  baseline: string
  target: string
  source: string
}

export const adminKpis: KpiRow[] = [
  {
    id: "KPI-01",
    metric: "Digital booking completion rate",
    baseline: "TBD",
    target: "TBD",
    source: "Unconfirmed — Q-020",
  },
  {
    id: "KPI-02",
    metric: "Seat-selection visibility rate",
    baseline: "TBD",
    target: "TBD",
    source: "Unconfirmed — Q-020",
  },
  {
    id: "KPI-03",
    metric: "Seat-state consistency rate",
    baseline: "TBD",
    target: "TBD",
    source: "Blocked — Q-014",
  },
  {
    id: "KPI-04",
    metric: "Passenger clarity score",
    baseline: "TBD",
    target: "TBD",
    source: "Blocked — Q-020",
  },
  {
    id: "KPI-05",
    metric: "Counter-independent booking rate",
    baseline: "TBD",
    target: "TBD",
    source: "Blocked — Q-012 · Q-020",
  },
]

export const adminWorkflowCount = 10

export const adminCrossRoleRows = [
  {
    title: "Admin reviews Operator escalations",
    status: "Hypothesis",
  },
  {
    title: "Admin configures Operator access or rules",
    status: "Hypothesis",
  },
  {
    title: "Admin transacts as a Passenger",
    status: "Not proposed",
  },
  {
    title: "Project owner approves stages or releases",
    status: "Outside product",
  },
]

export const adminRiskRows = [
  {
    label: "Booking & payment states",
    value: "Not connected",
    detail: "AW-09",
    icon: ActivityIcon,
  },
  {
    label: "Operational exceptions",
    value: "No rule defined",
    detail: "AW-08",
    icon: RadarIcon,
  },
  {
    label: "KPI baselines",
    value: "TBD",
    detail: "AW-10",
    icon: ChartNoAxesColumnIcon,
  },
]
