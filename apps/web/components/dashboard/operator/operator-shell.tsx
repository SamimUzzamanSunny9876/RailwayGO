"use client"

import { TrainFrontIcon } from "lucide-react"

import { RoleShell } from "@/components/dashboard/shared/role-shell"
import {
  operatorAside,
  operatorGroups,
} from "@/components/dashboard/operator/operator-data"

export function OperatorShell({ children }: { children: React.ReactNode }) {
  return (
    <RoleShell
      role="Operator"
      roleIcon={TrainFrontIcon}
      groups={operatorGroups}
      aside={operatorAside}
    >
      {children}
    </RoleShell>
  )
}
