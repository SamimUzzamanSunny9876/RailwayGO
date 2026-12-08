import type { ReactNode } from "react"

import { AdminShell } from "@/components/dashboard/admin/admin-shell"

export default function AdminDashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  return <AdminShell>{children}</AdminShell>
}
