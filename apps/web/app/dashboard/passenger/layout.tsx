import type { ReactNode } from "react"

import { PassengerShell } from "@/components/dashboard/passenger/passenger-shell"

export default function PassengerDashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  return <PassengerShell>{children}</PassengerShell>
}
