"use client"

import { ShieldCheckIcon } from "lucide-react"

import { RoleShell } from "@/components/dashboard/shared/role-shell"
import {
  adminAside,
  adminGroups,
} from "@/components/dashboard/admin/admin-data"

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <RoleShell
      role="Admin"
      roleIcon={ShieldCheckIcon}
      groups={adminGroups}
      aside={adminAside}
    >
      {children}
    </RoleShell>
  )
}
