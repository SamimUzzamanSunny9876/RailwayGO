"use client"

import * as React from "react"
import Link from "next/link"
import { MotionConfig } from "motion/react"
import {
  ChevronRightIcon,
  LogOutIcon,
  SearchIcon,
  Settings2Icon,
  TicketIcon,
  UserRoundIcon,
} from "lucide-react"

import { authClient } from "@/lib/auth-client"
import { Brand } from "@/components/layout/brand"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  PASSENGER_SECTIONS,
  PassengerNav,
  getInitials,
  type PassengerSection,
} from "@/components/dashboard/passenger/passenger-nav"
import { ThemeToggle } from "@/components/dashboard/passenger/theme-toggle"

const SECTION_LABELS: Record<PassengerSection, string> = {
  overview: "Overview",
  bookings: "My bookings",
  lookup: "Guest lookup",
  profile: "Profile",
}

function useActiveSection() {
  const [active, setActive] = React.useState<PassengerSection>("overview")

  React.useEffect(() => {
    const elements = PASSENGER_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((element): element is HTMLElement => Boolean(element))

    if (!elements.length || typeof IntersectionObserver === "undefined") {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible?.target.id) {
          setActive(visible.target.id as PassengerSection)
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.6] }
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return [active, setActive] as const
}

function AccountMenu({
  user,
  isPending,
}: {
  user?: { name?: string | null; email?: string | null } | null
  isPending: boolean
}) {
  const [open, setOpen] = React.useState(false)

  if (isPending) {
    return (
      <span
        aria-hidden="true"
        className="size-9 animate-pulse rounded-full bg-muted"
      />
    )
  }

  if (!user) {
    return (
      <Link href="/sign-in" className="hidden sm:inline-flex">
        <Button variant="ghost" size="sm" className="rounded-md">
          Sign in
        </Button>
      </Link>
    )
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <button
            type="button"
            aria-label="Open account menu"
            className="flex size-9 items-center justify-center rounded-full bg-primary/12 font-mono text-[0.7rem] font-semibold text-primary ring-1 ring-primary/25 transition-colors hover:bg-primary/20 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          />
        }
      >
        <span aria-hidden="true">{getInitials(user.name)}</span>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-64 rounded-lg border border-border/80 bg-card p-2 shadow-xl"
      >
        <div className="flex items-center gap-3 rounded-md px-2.5 py-2">
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/12 font-mono text-xs font-semibold text-primary ring-1 ring-primary/25"
          >
            {getInitials(user.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">
              {user.name || "Passenger"}
            </p>
            <p className="truncate font-mono text-[0.68rem] text-muted-foreground">
              {user.email}
            </p>
          </div>
        </div>

        <Separator className="my-1.5 bg-border/70" />

        <div className="flex flex-col gap-0.5">
          <Link
            href="/dashboard/passenger"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <UserRoundIcon
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
            Passenger overview
          </Link>

          <Link
            href="/dashboard/passenger#bookings"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <TicketIcon
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
            My bookings
          </Link>

          <span
            aria-disabled="true"
            title="Profile settings are planned for a later release"
            className="flex cursor-not-allowed items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground/70"
          >
            <Settings2Icon className="size-4" aria-hidden="true" />
            Account settings
            <span className="ml-auto rounded-full border border-border/80 px-1.5 py-0.5 font-mono text-[0.55rem] tracking-[0.1em] uppercase">
              Later
            </span>
          </span>

          <Separator className="my-1.5 bg-border/70" />

          <Link
            href="/sign-out"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <LogOutIcon className="size-4" aria-hidden="true" />
            Sign out
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export function PassengerShell({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useActiveSection()
  const { data: session, isPending } = authClient.useSession()
  const user = session?.user

  return (
    <MotionConfig reducedMotion="user">
      <SidebarProvider className="min-h-svh bg-background">
        <Sidebar className="border-r border-border/70">
          <PassengerNav
            active={active}
            onSelect={setActive}
            user={user}
            isPending={isPending}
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
                aria-label="Open passenger navigation"
                className="size-9 shrink-0 rounded-md border border-border/70"
              />

              <Brand className="md:hidden" />

              <div className="hidden items-center gap-2 md:flex">
                <span className="font-mono text-[0.64rem] tracking-[0.16em] text-muted-foreground uppercase">
                  Passenger account
                </span>
                <ChevronRightIcon
                  className="size-3.5 text-muted-foreground/70"
                  aria-hidden="true"
                />
                <span
                  aria-live="polite"
                  className="text-sm font-medium text-foreground"
                >
                  {SECTION_LABELS[active]}
                </span>
              </div>

              <div className="ml-auto flex items-center gap-2">
                <Link href="/#search" className="hidden sm:inline-flex">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-md bg-background/70"
                  >
                    <SearchIcon className="size-3.5" aria-hidden="true" />
                    Search trains
                  </Button>
                </Link>

                <ThemeToggle />

                <AccountMenu user={user} isPending={isPending} />
              </div>
            </div>
          </header>

          <div className="flex-1">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </MotionConfig>
  )
}
