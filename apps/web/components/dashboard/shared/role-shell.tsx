"use client"

import * as React from "react"
import Link from "next/link"
import { MotionConfig } from "motion/react"
import {
  ArrowLeftIcon,
  ChevronRightIcon,
  LogOutIcon,
  type LucideIcon,
} from "lucide-react"

import { Brand } from "@/components/layout/brand"
import { cn } from "@/lib/utils"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { ThemeToggle } from "@/components/dashboard/shared/theme-toggle"
import { CandidateBadge } from "@/components/dashboard/shared/role-ui"

export type RoleNavItem = {
  id: string
  label: string
  href: string
  icon: LucideIcon
  badge?: string
}

export type RoleNavGroup = {
  label: string
  items: RoleNavItem[]
}

export type RoleAside = {
  eyebrow: string
  title: string
  body: string
  tag: string
}

export type RoleShellProps = {
  role: "Admin" | "Operator"
  roleIcon: LucideIcon
  groups: RoleNavGroup[]
  aside: RoleAside
  children: React.ReactNode
}

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = React.useState(ids[0] ?? "overview")

  React.useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element))

    if (!elements.length || typeof IntersectionObserver === "undefined") {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible?.target.id) {
          setActive(visible.target.id)
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.6] }
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [ids])

  return [active, setActive] as const
}

function RoleNav({
  role,
  roleIcon: RoleIcon,
  groups,
  aside,
  active,
  onSelect,
}: {
  role: RoleShellProps["role"]
  roleIcon: LucideIcon
  groups: RoleNavGroup[]
  aside: RoleAside
  active: string
  onSelect: (id: string) => void
}) {
  const { isMobile, setOpenMobile } = useSidebar()

  const handleSelect = React.useCallback(
    (id: string) => {
      onSelect(id)

      if (!isMobile) return

      setOpenMobile(false)
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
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
            {role} workspace
          </p>
        </div>

        <div className="relative overflow-hidden rounded-lg border border-primary/20 bg-primary/[0.06] p-3.5">
          <div
            aria-hidden="true"
            className="absolute -top-8 -right-6 size-24 rounded-full border border-primary/15"
          />
          <p className="relative font-mono text-[0.55rem] tracking-[0.14em] text-sidebar-foreground/60 uppercase">
            {aside.eyebrow}
          </p>
          <p className="relative mt-1.5 text-sm font-medium text-sidebar-foreground">
            {aside.title}
          </p>
          <p className="relative mt-1 text-xs leading-relaxed text-sidebar-foreground/70">
            {aside.body}
          </p>
          <span className="relative mt-3 inline-flex rounded-full border border-primary/25 bg-background/60 px-2 py-0.5 font-mono text-[0.52rem] tracking-[0.12em] text-primary uppercase">
            {aside.tag}
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-1 py-2">
        {groups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel className="font-mono text-[0.6rem] font-medium tracking-[0.18em] text-sidebar-foreground/60 uppercase">
              {group.label}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {group.items.map((item) => {
                  const isActive = active === item.id

                  return (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        render={<a href={item.href} />}
                        isActive={isActive}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => handleSelect(item.id)}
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
                          <span className="ml-auto rounded-full border border-sidebar-border bg-sidebar px-1.5 py-0.5 font-mono text-[0.52rem] tracking-[0.1em] text-sidebar-foreground/60 uppercase">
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
        ))}

        <SidebarGroup className="mt-auto">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                render={<Link href="/" />}
                onClick={() => setOpenMobile(false)}
                className="gap-2.5 px-2.5 text-sidebar-foreground/70 hover:text-sidebar-foreground"
              >
                <ArrowLeftIcon className="size-4" aria-hidden="true" />
                <span className="truncate">Back to site</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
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
        <div className="flex items-center gap-2.5 rounded-lg border border-sidebar-border/70 bg-sidebar p-2">
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/12 text-primary ring-1 ring-primary/20"
          >
            <RoleIcon className="size-4.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-sidebar-foreground">
              {role} preview
            </p>
            <p className="truncate font-mono text-[0.6rem] text-sidebar-foreground/60">
              No staff session connected
            </p>
          </div>
        </div>

        <p className="px-1 font-mono text-[0.55rem] tracking-[0.12em] text-sidebar-foreground/70 uppercase">
          Candidate · frontend only
        </p>
      </SidebarFooter>
    </>
  )
}

export function RoleShell({
  role,
  roleIcon,
  groups,
  aside,
  children,
}: RoleShellProps) {
  const ids = React.useMemo(
    () => groups.flatMap((group) => group.items.map((item) => item.id)),
    [groups]
  )
  const items = React.useMemo(
    () => groups.flatMap((group) => group.items),
    [groups]
  )
  const [active, setActive] = useActiveSection(ids)
  const sectionLabel =
    items.find((item) => item.id === active)?.label ?? "Overview"

  return (
    <MotionConfig reducedMotion="user">
      <SidebarProvider className="min-h-svh bg-background">
        <Sidebar className="border-r border-border/70">
          <RoleNav
            role={role}
            roleIcon={roleIcon}
            groups={groups}
            aside={aside}
            active={active}
            onSelect={setActive}
          />
        </Sidebar>

        <SidebarInset
          id="main"
          tabIndex={-1}
          className="min-w-0 bg-background outline-none"
        >
          <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
            <div className="flex h-16 items-center gap-2 px-4 sm:px-6">
              <SidebarTrigger
                aria-label={`Open ${role.toLowerCase()} navigation`}
                className="size-9 shrink-0 rounded-md border border-border/70"
              />

              <Brand className="md:hidden" />

              <div className="hidden items-center gap-2 md:flex">
                <span className="font-mono text-[0.64rem] tracking-[0.16em] text-muted-foreground uppercase">
                  {role} account
                </span>
                <ChevronRightIcon
                  className="size-3.5 text-muted-foreground/70"
                  aria-hidden="true"
                />
                <span
                  aria-live="polite"
                  className="text-sm font-medium text-foreground"
                >
                  {sectionLabel}
                </span>
              </div>

              <div className="ml-auto flex items-center gap-2">
                <CandidateBadge
                  label="Candidate preview"
                  className="hidden sm:inline-flex"
                />
                <ThemeToggle />
              </div>
            </div>
          </header>

          <div className="flex-1">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </MotionConfig>
  )
}
