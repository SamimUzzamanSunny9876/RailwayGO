import type { Metadata } from "next"


import { AdminDashboard } from "@/components/dashboard/admin/admin-dashboard"

export const metadata: Metadata = {
  title: "Operator overview — RailwayGO",
  description:
    "Your RailwayGO operator workspace: train schedule status, passenger manifest, seat inventory and boarding checks.",
}

export default function AdminDashboardPage() {
  return <AdminDashboard />
}
