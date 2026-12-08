import {
  ArmchairIcon,
  BanknoteIcon,
  CalendarClockIcon,
  DatabaseIcon,
  LayersIcon,
  LayoutDashboardIcon,
  MapPinIcon,
  RadarIcon,
  RouteIcon,
  TicketIcon,
  TrainFrontIcon,
  type LucideIcon,
} from "lucide-react"

import type {
  RoleAside,
  RoleNavGroup,
} from "@/components/dashboard/shared/role-shell"

export const operatorGroups: RoleNavGroup[] = [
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
    label: "Operations",
    items: [
      {
        id: "operational-data",
        label: "Operational data",
        href: "#operational-data",
        icon: DatabaseIcon,
      },
      {
        id: "bookings",
        label: "Operational bookings",
        href: "#bookings",
        icon: TicketIcon,
      },
      {
        id: "monitoring",
        label: "Monitoring",
        href: "#monitoring",
        icon: RadarIcon,
      },
    ],
  },
]

export const operatorAside: RoleAside = {
  eyebrow: "Operator scope",
  title: "No scope granted",
  body: "Scope dimensions are unresolved. Unscoped lists are never offered.",
  tag: "Q-036 · candidate",
}

export type OperatorModule = {
  id: string
  title: string
  description: string
  status: string
  meta: string
  icon: LucideIcon
}

export const operatorModules: OperatorModule[] = [
  {
    id: "operational-data",
    title: "Operational data",
    description:
      "Train, station, route, schedule, coach, seat and fare record candidates.",
    status: "No data source",
    meta: "7 domains · Q-013 / Q-014",
    icon: DatabaseIcon,
  },
  {
    id: "bookings",
    title: "Operational bookings",
    description:
      "Scoped review, amendment and cancellation candidates for operational bookings.",
    status: "Scope required",
    meta: "Q-016 · Q-028",
    icon: TicketIcon,
  },
  {
    id: "monitoring",
    title: "Monitoring",
    description:
      "Train and booking state with no metric, threshold or alert rule confirmed.",
    status: "No data source",
    meta: "Q-020",
    icon: RadarIcon,
  },
]

export type BlockedBy = "Q-013" | "Q-014" | "Q-015"

export type OperationalDomain = {
  id: string
  label: string
  description: string
  blockedBy: BlockedBy
  icon: LucideIcon
}

export const operationalDomains: OperationalDomain[] = [
  {
    id: "train",
    label: "Train",
    description: "Rolling-stock record candidates.",
    blockedBy: "Q-013",
    icon: TrainFrontIcon,
  },
  {
    id: "station",
    label: "Station",
    description: "Station reference record candidates.",
    blockedBy: "Q-013",
    icon: MapPinIcon,
  },
  {
    id: "route",
    label: "Route",
    description: "Station-pair route definition candidates.",
    blockedBy: "Q-013",
    icon: RouteIcon,
  },
  {
    id: "schedule",
    label: "Schedule",
    description: "Timing and stop pattern candidates.",
    blockedBy: "Q-013",
    icon: CalendarClockIcon,
  },
  {
    id: "coach",
    label: "Coach",
    description: "Coach composition record candidates.",
    blockedBy: "Q-013",
    icon: LayersIcon,
  },
  {
    id: "seat",
    label: "Seat",
    description: "Seat inventory and seat-state placeholders.",
    blockedBy: "Q-014",
    icon: ArmchairIcon,
  },
  {
    id: "fare",
    label: "Fare",
    description: "Fare record and effective-rule candidates.",
    blockedBy: "Q-015",
    icon: BanknoteIcon,
  },
]

export const operatorBoundaryRows = [
  {
    title: "Admin governs",
    body: "Governance and policy data are candidate Admin territory.",
    status: "Candidate",
  },
  {
    title: "Operator transacts",
    body: "Operational data and bookings are candidate Operator territory.",
    status: "Candidate",
  },
  {
    title: "Cross-role hand-offs",
    body: "Escalation and assisted booking are hypotheses only.",
    status: "Hypothesis",
  },
]

export const operatorWorkflowGroups = [
  {
    id: "operational-data",
    label: "Operational data",
    reference: "OW-03 – OW-09",
    note: "Train, station, route, schedule, coach, seat and fare records.",
  },
  {
    id: "bookings",
    label: "Operational bookings",
    reference: "OW-10",
    note: "Find, review, amend or cancel a candidate booking.",
  },
  {
    id: "monitoring",
    label: "Monitoring",
    reference: "OW-11",
    note: "Train and booking status with no metric or alert rule.",
  },
]

export const operatorBookingActions = [
  {
    label: "Review a booking",
    note: "A candidate read action; no scope or authority is confirmed.",
    status: "Not permitted",
  },
  {
    label: "Amend a booking",
    note: "A candidate action; rules and cross-role hand-off are unresolved.",
    status: "Hypothesis",
  },
  {
    label: "Cancel a booking",
    note: "Effects, refunds and ownership remain unresolved.",
    status: "Unresolved",
  },
]

export const operatorMonitoringGuardrails = [
  {
    label: "Data source",
    value: "Not connected",
    detail: "Q-020",
  },
  {
    label: "Metric definitions",
    value: "Not defined",
    detail: "Q-020",
  },
  {
    label: "Alert rules",
    value: "Not approved",
    detail: "Q-028",
  },
]
