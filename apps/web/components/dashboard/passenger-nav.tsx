"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "motion/react"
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
  layoutId,
  onSelect,
  onNavigate,
}: {
  label: string
  items: NavItem[]
  active: PassengerSection
  layoutId: string
  onSelect: (section: PassengerSection) => void
  onNavigate?: (section?: PassengerSection) => void
}) {
  return (
    <div>
      <p className="px-2.5 font-mono text-[0.6rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
        {label}
      </p>

      <div className="relative mt-2">
        <span
          aria-hidden="true"
          className="absolute top-4 bottom-4 left-[13px] w-px bg-border/80"
        />

        <ul className="space-y-0.5">
          {items.map((item) => {
            const isActive = active === item.id

            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    onSelect(item.id)
                    onNavigate?.(item.id)
                  }}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-md py-2 pr-2.5 pl-0 text-sm transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                    isActive
                      ? "font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      aria-hidden="true"
                      layoutId={layoutId}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-md bg-accent/70 ring-1 ring-border/60"
                    />
                  ) : null}

                  <span
                    className={cn(
                      "relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                      isActive
                        ? "border-primary bg-primary text-primary-foreground shadow-[0_4px_12px_-6px_var(--primary)]"
                        : "border-border bg-background text-muted-foreground group-hover:border-primary/40 group-hover:text-primary"
                    )}
                  >
                    <item.icon className="size-3.5" aria-hidden="true" />
                  </span>

                  <span className="relative z-10 truncate">{item.label}</span>

                  {item.badge ? (
                    <span className="relative z-10 ml-auto rounded-full border border-border/80 bg-background/70 px-1.5 py-0.5 font-mono text-[0.55rem] tracking-[0.1em] text-muted-foreground uppercase">
                      {item.badge}
                    </span>
                  ) : null}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export function PassengerNav({
  active,
  onSelect,
  onNavigate,
  layoutId,
  user,
  isPending,
}: {
  active: PassengerSection
  onSelect: (section: PassengerSection) => void
  onNavigate?: (section?: PassengerSection) => void
  layoutId: string
  user?: { name?: string | null; email?: string | null } | null
  isPending?: boolean
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 px-4 pt-5 pb-4">
        <Brand />
        <p className="mt-3 font-mono text-[0.6rem] tracking-[0.18em] text-muted-foreground uppercase">
          Passenger workspace
        </p>
      </div>

      <div className="shrink-0 px-3">
        <div className="relative overflow-hidden rounded-lg border border-primary/20 bg-primary/[0.06] p-3.5">
          <div
            aria-hidden="true"
            className="absolute -top-8 -right-6 size-24 rounded-full border border-primary/15"
          />
          <p className="relative text-sm font-medium text-foreground">
            Ready for the next trip?
          </p>
          <p className="relative mt-1 text-xs leading-relaxed text-muted-foreground">
            Search routes and compare available journeys.
          </p>
          <Link
            href="/#search"
            onClick={() => onNavigate?.()}
            className="relative mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            Search trains
            <ArrowRightIcon className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-3 py-5">
        <NavGroup
          label="Workspace"
          items={workspaceNav}
          active={active}
          layoutId={layoutId}
          onSelect={onSelect}
          onNavigate={onNavigate}
        />

        <NavGroup
          label="Account"
          items={accountNav}
          active={active}
          layoutId={layoutId}
          onSelect={onSelect}
          onNavigate={onNavigate}
        />

        <Link
          href="/sign-out"
          onClick={() => onNavigate?.()}
          className="group flex items-center gap-3 rounded-md py-1.5 pr-2.5 pl-0 text-sm text-muted-foreground transition-colors hover:text-destructive focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors group-hover:border-destructive/30 group-hover:text-destructive">
            <LogOutIcon className="size-3.5" aria-hidden="true" />
          </span>
          Sign out
        </Link>
      </div>

      <div className="shrink-0 border-t border-border/70 p-3">
        {isPending ? (
          <div className="flex items-center gap-2.5" aria-hidden="true">
            <span className="size-9 animate-pulse rounded-full bg-muted" />
            <div className="flex-1 space-y-1.5">
              <span className="block h-2.5 w-24 animate-pulse rounded bg-muted" />
              <span className="block h-2 w-32 animate-pulse rounded bg-muted/70" />
            </div>
          </div>
        ) : user ? (
          <div className="flex items-center gap-2.5 rounded-lg border border-border/70 bg-background/70 p-2">
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/12 font-mono text-[0.7rem] font-semibold text-primary ring-1 ring-primary/25"
            >
              {getInitials(user.name)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-foreground">
                {user.name || "Passenger"}
              </p>
              <p className="truncate font-mono text-[0.62rem] text-muted-foreground">
                {user.email}
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-border/80 p-2.5 text-center">
            <p className="text-xs font-medium text-foreground">Not signed in</p>
            <Link
              href="/sign-in"
              onClick={() => onNavigate?.()}
              className="mt-1 inline-flex text-xs font-semibold text-primary underline-offset-4 hover:underline"
            >
              Sign in to your account
            </Link>
          </div>
        )}

        <p className="mt-2.5 px-1 font-mono text-[0.55rem] tracking-[0.12em] text-muted-foreground/80 uppercase">
          Frontend preview
        </p>
      </div>
    </div>
  )
}
