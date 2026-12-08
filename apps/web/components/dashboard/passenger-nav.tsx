"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowRightIcon,
  KeyRoundIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  TicketIcon,
  UserRoundIcon,
  type LucideIcon,
} from "lucide-react"

import { Brand } from "@/components/layout/brand"
import { cn } from "@/lib/utils"
import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar"

export const PASSENGER_SECTIONS = [
  "overview",
  "bookings",
  "lookup",
  "profile",
] as const

export type PassengerSection = (typeof PASSENGER_SECTIONS)[number]

type NavItem = {
  id: PassengerSection
  label: string
  href: string
  icon: LucideIcon
  badge?: string
}

const workspaceNav: NavItem[] = [
  {
    id: "overview",
    label: "Overview",
    href: "#overview",
    icon: LayoutDashboardIcon,
  },
  { id: "bookings", label: "My bookings", href: "#bookings", icon: TicketIcon },
  {
    id: "lookup",
    label: "Guest lookup",
    href: "#lookup",
    icon: KeyRoundIcon,
  },
]

const accountNav: NavItem[] = [
  {
    id: "profile",
    label: "Profile",
    href: "#profile",
    icon: UserRoundIcon,
    badge: "Later",
  },
]

export function getInitials(name?: string | null) {
  if (!name) return "PA"
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function NavGroup({
  label,
  items,
  active,
  onSectionClick,
}: {
  label: string
  items: NavItem[]
  active: PassengerSection
  onSectionClick: (section: PassengerSection) => void
}) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel className="font-mono text-[0.6rem] font-medium tracking-[0.18em] text-sidebar-foreground/60 uppercase">
        {label}
      </SidebarGroupLabel>

      <SidebarGroupContent>
        <SidebarMenu className="gap-0.5">
          {items.map((item) => {
            const isActive = active === item.id

            return (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  render={<a href={item.href} />}
                  isActive={isActive}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => onSectionClick(item.id)}
                  className={cn(
                    "h-9 gap-2.5 rounded-md px-2.5 font-medium",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-[inset_2px_0_0_var(--sidebar-primary)]"
                      : "text-sidebar-foreground/70 hover:text-sidebar-foreground"
                  )}
                >
                  <item.icon
                    className={cn(
                      "size-4 shrink-0",
                      isActive ? "text-sidebar-primary" : "text-current"
                    )}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.label}</span>

                  {item.badge ? (
                    <span className="ml-auto rounded-full border border-sidebar-border bg-sidebar px-1.5 py-0.5 font-mono text-[0.55rem] tracking-[0.1em] text-sidebar-foreground/60 uppercase">
                      {item.badge}
                    </span>
                  ) : null}
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

export function PassengerNav({
  active,
  onSelect,
  user,
  isPending,
}: {
  active: PassengerSection
  onSelect: (section: PassengerSection) => void
  user?: { name?: string | null; email?: string | null } | null
  isPending?: boolean
}) {
  const { isMobile, setOpenMobile } = useSidebar()

  const handleSectionClick = React.useCallback(
    (section: PassengerSection) => {
      onSelect(section)

      if (!isMobile) return

      // Close the mobile sheet, then align the requested section once the
      // sheet has released its scroll lock.
      setOpenMobile(false)
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
      window.setTimeout(() => {
        document.getElementById(section)?.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        })
      }, 240)
    },
    [isMobile, onSelect, setOpenMobile]
  )

  return (
    <>
      <SidebarHeader className="gap-3 border-b border-sidebar-border/70 p-3">
        <div className="px-1 pt-1">
          <Brand />
          <p className="mt-3 font-mono text-[0.6rem] tracking-[0.18em] text-sidebar-foreground/60 uppercase">
            Passenger workspace
          </p>
        </div>

        <div className="relative overflow-hidden rounded-lg border border-primary/20 bg-primary/[0.06] p-3.5">
          <div
            aria-hidden="true"
            className="absolute -top-8 -right-6 size-24 rounded-full border border-primary/15"
          />
          <p className="relative text-sm font-medium text-sidebar-foreground">
            Ready for the next trip?
          </p>
          <p className="relative mt-1 text-xs leading-relaxed text-sidebar-foreground/70">
            Search routes and compare available journeys.
          </p>
          <Link
            href="/#search"
            onClick={() => setOpenMobile(false)}
            className="relative mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            Search trains
            <ArrowRightIcon className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-1 py-2">
        <NavGroup
          label="Workspace"
          items={workspaceNav}
          active={active}
          onSectionClick={handleSectionClick}
        />

        <NavGroup
          label="Account"
          items={accountNav}
          active={active}
          onSectionClick={handleSectionClick}
        />

        <SidebarGroup className="mt-auto">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                render={<Link href="/sign-out" />}
                onClick={() => setOpenMobile(false)}
                className="gap-2.5 px-2.5 text-sidebar-foreground/70 hover:bg-destructive/10 hover:text-destructive"
              >
                <LogOutIcon className="size-4" aria-hidden="true" />
                <span className="truncate">Sign out</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator className="bg-sidebar-border/70" />

      <SidebarFooter className="gap-2 p-3">
        {isPending ? (
          <div className="flex items-center gap-2.5" aria-hidden="true">
            <span className="size-9 animate-pulse rounded-full bg-sidebar-accent" />
            <div className="flex-1 space-y-1.5">
              <span className="block h-2.5 w-24 animate-pulse rounded bg-sidebar-accent" />
              <span className="block h-2 w-32 animate-pulse rounded bg-sidebar-accent/70" />
            </div>
          </div>
        ) : user ? (
          <div className="flex items-center gap-2.5 rounded-lg border border-sidebar-border/70 bg-sidebar p-2">
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/12 font-mono text-[0.7rem] font-semibold text-primary ring-1 ring-primary/25"
            >
              {getInitials(user.name)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-sidebar-foreground">
                {user.name || "Passenger"}
              </p>
              <p className="truncate font-mono text-[0.62rem] text-sidebar-foreground/60">
                {user.email}
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-sidebar-border p-2.5 text-center">
            <p className="text-xs font-medium text-sidebar-foreground">
              Not signed in
            </p>
            <Link
              href="/sign-in"
              onClick={() => setOpenMobile(false)}
              className="mt-1 inline-flex text-xs font-semibold text-primary underline-offset-4 hover:underline"
            >
              Sign in to your account
            </Link>
          </div>
        )}

        <p className="px-1 font-mono text-[0.55rem] tracking-[0.12em] text-sidebar-foreground/70 uppercase">
          Frontend preview
        </p>
      </SidebarFooter>
    </>
  )
}
