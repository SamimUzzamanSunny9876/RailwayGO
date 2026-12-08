import type { ReactNode } from "react"


import { AdminShell } from "@/components/dashboard/admin/admin-shell"

export default function AdminLayoutPage({
  children,
}: {
  children: ReactNode
}) {
  return <AdminShell>{children}</AdminShell>
}
