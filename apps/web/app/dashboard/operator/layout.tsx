import type { ReactNode } from "react"

import { OperatorShell } from "@/components/dashboard/operator/operator-shell"

export default function OperatorDashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  return <OperatorShell>{children}</OperatorShell>
}
