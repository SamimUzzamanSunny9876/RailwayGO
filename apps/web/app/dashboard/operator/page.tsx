import type { Metadata } from "next"

import { OperatorDashboard } from "@/components/dashboard/operator/operator-dashboard"

export const metadata: Metadata = {
  title: "Operator overview — RailwayGO",
  description:
    "Your RailwayGO operator workspace: train schedule status, passenger manifest, seat inventory and boarding checks.",
}

export default function OperatorDashboardPage() {
  return <OperatorDashboard />
}
