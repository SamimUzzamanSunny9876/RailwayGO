"use client"

import * as React from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  ArrowRightIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  DatabaseIcon,
  Loader2Icon,
  LockIcon,
  RadarIcon,
  SearchIcon,
  ShieldAlertIcon,
  ShieldCheckIcon,
  TicketIcon,
  WifiOffIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  CandidateBadge,
  EmptyState,
  ModuleTile,
  PlaceholderRows,
  PreviewBanner,
  ScopeScan,
  SectionHeading,
  SignalPlaceholder,
  listReveal,
  rowReveal,
  sectionReveal,
} from "@/components/dashboard/shared/role-ui"
import {
  operationalDomains,
  operatorBookingActions,
  operatorBoundaryRows,
  operatorModules,
  operatorMonitoringGuardrails,
  operatorWorkflowGroups,
  type BlockedBy,
  type OperationalDomain,
} from "@/components/dashboard/operator/operator-data"

function OperatorHeroArt() {
  const reduce = useReducedMotion() ?? false

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 130"
      className="pointer-events-none absolute -top-3 right-0 hidden h-36 w-72 text-primary/35 lg:block"
    >
      <motion.path
        d="M6 102 C 54 102, 62 30, 118 30 S 190 96, 254 42"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 6"
        initial={reduce ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      <motion.path
        d="M6 116 C 70 116, 78 54, 132 54 S 198 110, 254 70"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        initial={reduce ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.7, delay: 0.15, ease: "easeOut" }}
      />
      {[
        { x: 118, y: 30 },
        { x: 132, y: 54 },
        { x: 254, y: 42 },
      ].map((node, index) => (
        <motion.circle
          key={`${node.x}-${node.y}`}
          cx={node.x}
          cy={node.y}
          r="3"
          fill="currentColor"
          initial={reduce ? false : { scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 + index * 0.12, duration: 0.3 }}
          style={{ transformOrigin: `${node.x}px ${node.y}px` }}
        />
      ))}
    </svg>
  )
}

function ScopeCard() {
  return (
    <Card className="relative gap-0 overflow-hidden rounded-lg border-dashed border-primary/30 bg-primary/[0.03] shadow-none">
      <ScopeScan className="absolute inset-x-0 top-0" />

      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <RadarIcon className="size-4 text-primary" aria-hidden="true" />
          Scope indicator
        </CardTitle>
        <CardDescription>
          Scope dimensions are unresolved; no scope is granted.
        </CardDescription>
        <CardAction>
          <CandidateBadge />
        </CardAction>
      </CardHeader>

      <CardContent>
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-2xl font-semibold tracking-tight text-foreground">
            Not granted
          </p>
          <span className="font-mono text-[0.58rem] tracking-[0.14em] text-muted-foreground uppercase">
            Q-036
          </span>
        </div>

        <motion.div
          variants={listReveal}
          initial="hidden"
          animate="show"
          className="mt-4 grid grid-cols-2 gap-2"
        >
          {["Operator", "Route", "Zone", "Class"].map((dimension) => (
            <motion.div
              key={dimension}
              variants={rowReveal}
              className="rounded-md border border-dashed border-border/80 bg-background/60 px-2.5 py-2"
            >
              <p className="font-mono text-[0.52rem] tracking-[0.14em] text-muted-foreground uppercase">
                {dimension}
              </p>
              <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                TBD
              </p>
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          A scope predicate is required before any operator list renders.
          Unscoped lists are never offered.
        </p>
      </CardContent>
    </Card>
  )
}

function BoundaryCard() {
  return (
    <Card className="rounded-lg border-border/80 shadow-xs">
      <CardHeader>
        <CardTitle>Proposed boundary</CardTitle>
        <CardDescription>
          An analysis aid, not an approved operating model.
        </CardDescription>
        <CardAction>
          <Badge
            variant="outline"
            className="h-5 border-amber-500/30 bg-amber-500/10 px-2 font-mono text-[0.52rem] tracking-[0.1em] text-amber-700 uppercase dark:text-amber-300"
          >
            Unconfirmed
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent>
        <motion.ol
          variants={listReveal}
          initial="hidden"
          animate="show"
          className="relative space-y-3 pl-4"
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-2 left-[3px] w-px bg-border"
          />
          {operatorBoundaryRows.map((row) => (
            <motion.li
              key={row.title}
              variants={rowReveal}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-4 size-2 rounded-full border border-background bg-primary"
              />
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-medium text-foreground">
                  {row.title}
                </p>
                <span className="rounded-full border border-border/70 bg-muted/40 px-1.5 py-0.5 font-mono text-[0.5rem] tracking-[0.1em] text-muted-foreground uppercase">
                  {row.status}
                </span>
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                {row.body}
              </p>
            </motion.li>
          ))}
        </motion.ol>

        <p className="mt-4 border-t border-border/60 pt-3 text-xs leading-relaxed text-muted-foreground">
          No permission, access boundary or cross-role hand-off is granted by
          this preview.
        </p>
      </CardContent>
    </Card>
  )
}

function WorkflowCoverageCard() {
  return (
    <Card className="rounded-lg border-border/80 shadow-xs">
      <CardHeader>
        <CardTitle>Candidate workflow coverage</CardTitle>
        <CardDescription>
          Three operational areas from OW-03 to OW-11.
        </CardDescription>
        <CardAction>
          <Badge variant="outline">9 workflows</Badge>
        </CardAction>
      </CardHeader>

      <CardContent>
        <motion.div
          variants={listReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-3 sm:grid-cols-3"
        >
          {operatorWorkflowGroups.map((group) => (
            <motion.div
              key={group.id}
              variants={rowReveal}
              className="rounded-md border border-border/70 bg-muted/20 p-3"
            >
              <p className="font-mono text-[0.52rem] tracking-[0.12em] text-muted-foreground uppercase">
                {group.reference}
              </p>
              <p className="mt-1 text-xs font-semibold text-foreground">
                {group.label}
              </p>
              <p className="mt-1 text-[0.7rem] leading-relaxed text-muted-foreground">
                {group.note}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </CardContent>
    </Card>
  )
}

function OverviewSection() {
  return (
    <motion.section
      id="overview"
      aria-labelledby="operator-overview-title"
      initial="hidden"
      animate="show"
      variants={sectionReveal}
      className="relative scroll-mt-24"
    >
      <OperatorHeroArt />

      <p className="flex items-center gap-2 font-mono text-[0.62rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
        <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
        Operator account
      </p>

      <h1
        id="operator-overview-title"
        className="mt-3 max-w-2xl text-[clamp(1.85rem,4.4vw,2.7rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-foreground"
      >
        Operator workspace<span className="text-primary">.</span>
      </h1>

      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
        Scope-first operational tools for candidate Operator duties. No
        responsibility or permission is approved yet.
      </p>

      <PreviewBanner>
        No staff session, operational data source, inventory feed or booking
        authority is connected. Every module below is a candidate placeholder.
      </PreviewBanner>

      <div className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <ScopeCard />
        <BoundaryCard />
      </div>

      <div className="mt-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[0.6rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
              Module entry points
            </p>
            <h2 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
              Only permission-approved modules would appear
            </h2>
          </div>
          <CandidateBadge className="w-fit" />
        </div>

        <motion.div
          variants={listReveal}
          initial="hidden"
          animate="show"
          className="mt-4 grid gap-4 md:grid-cols-3"
        >
          {operatorModules.map((module) => (
            <ModuleTile
              key={module.id}
              href={`#${module.id}`}
              title={module.title}
              description={module.description}
              status={module.status}
              meta={module.meta}
              icon={module.icon}
            />
          ))}
        </motion.div>
      </div>

      <div className="mt-5">
        <WorkflowCoverageCard />
      </div>
    </motion.section>
  )
}

type DomainFilter = "all" | BlockedBy

const domainFilterLabels: Record<DomainFilter, string> = {
  all: "All",
  "Q-013": "Q-013",
  "Q-014": "Q-014",
  "Q-015": "Q-015",
}

const blockedTone: Record<BlockedBy, string> = {
  "Q-013":
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  "Q-014": "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  "Q-015":
    "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300",
}

function DomainCard({ domain }: { domain: OperationalDomain }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="flex flex-col rounded-lg border border-border/80 bg-card p-4 shadow-xs"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-9 items-center justify-center rounded-md bg-muted/60 text-muted-foreground ring-1 ring-border/60">
          <domain.icon className="size-4" aria-hidden="true" />
        </span>
        <Badge
          variant="outline"
          className={cn(
            "h-5 px-2 font-mono text-[0.52rem] tracking-[0.08em]",
            blockedTone[domain.blockedBy]
          )}
        >
          {domain.blockedBy}
        </Badge>
      </div>

      <p className="mt-3 text-sm font-semibold text-foreground">
        {domain.label}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
        {domain.description}
      </p>

      <div className="mt-auto flex items-center gap-1.5 border-t border-border/60 pt-3 text-[0.68rem] text-muted-foreground">
        <LockIcon className="size-3" aria-hidden="true" />
        Not connected
      </div>
    </motion.div>
  )
}

function OperationalDataSection() {
  const [filter, setFilter] = React.useState<DomainFilter>("all")

  const counts = React.useMemo(
    () => ({
      all: operationalDomains.length,
      "Q-013": operationalDomains.filter((item) => item.blockedBy === "Q-013")
        .length,
      "Q-014": operationalDomains.filter((item) => item.blockedBy === "Q-014")
        .length,
      "Q-015": operationalDomains.filter((item) => item.blockedBy === "Q-015")
        .length,
    }),
    []
  )

  const visible =
    filter === "all"
      ? operationalDomains
      : operationalDomains.filter((item) => item.blockedBy === filter)

  return (
    <motion.section
      id="operational-data"
      aria-labelledby="operational-data-title"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={sectionReveal}
      className="mt-10 scroll-mt-24"
    >
      <SectionHeading
        eyebrow="Operational data"
        title="Seven record domains, none connected"
        titleId="operational-data-title"
        description="Train, station, route, schedule, coach, seat and fare maintenance are candidate duties. No data source, record schema or authority is confirmed."
        badge={<CandidateBadge label="Blocked" />}
      />

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div
          role="group"
          aria-label="Filter operational domains by blocker"
          className="inline-flex w-fit rounded-md border border-border/80 bg-muted/40 p-1"
        >
          {(Object.keys(domainFilterLabels) as DomainFilter[]).map((option) => {
            const isActive = filter === option

            return (
              <button
                key={option}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(option)}
                className={cn(
                  "relative rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive ? (
                  <motion.span
                    aria-hidden="true"
                    layoutId="operator-domain-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-sm bg-card shadow-xs ring-1 ring-border/70"
                  />
                ) : null}
                <span className="relative z-10 flex items-center gap-1.5">
                  {domainFilterLabels[option]}
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 font-mono text-[0.56rem] leading-none",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {counts[option]}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        <span className="font-mono text-[0.56rem] tracking-[0.1em] text-muted-foreground uppercase">
          No data source
        </span>
      </div>

      <motion.div
        layout
        className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((domain) => (
            <DomainCard key={domain.id} domain={domain} />
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-4 flex gap-3 rounded-lg border border-border/80 bg-muted/20 px-4 py-3">
        <ShieldAlertIcon
          className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400"
          aria-hidden="true"
        />
        <p className="text-xs leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground">
            No unscoped lists.
          </span>{" "}
          Operational data authority (Q-013), inventory source (Q-014) and fare
          rules (Q-015) are all unresolved.
        </p>
      </div>
    </motion.section>
  )
}

type SearchStatus = "idle" | "error" | "pending" | "blocked"

function BookingSearchCard() {
  const [reference, setReference] = React.useState("")
  const [status, setStatus] = React.useState<SearchStatus>("idle")
  const [message, setMessage] = React.useState("")
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  function handleChange(value: string) {
    if (timer.current) {
      clearTimeout(timer.current)
      timer.current = null
    }
    setReference(value)
    if (status !== "idle") {
      setStatus("idle")
      setMessage("")
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!reference.trim()) {
      setStatus("error")
      setMessage("Enter a reference to preview the scope check.")
      return
    }

    setStatus("pending")
    setMessage("")

    timer.current = setTimeout(() => {
      setStatus("blocked")
      setMessage(
        "No booking can be retrieved in this preview. Operator scope (Q-036) and operational booking authority (Q-016) are not granted."
      )
    }, 650)
  }

  return (
    <Card className="h-full rounded-lg border-border/80 shadow-xs">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SearchIcon className="size-4 text-primary" aria-hidden="true" />
          Find an operational booking
        </CardTitle>
        <CardDescription>
          Preview the blocked state before any scoped list is offered.
        </CardDescription>
        <CardAction>
          <Badge
            variant="outline"
            className="h-5 border-amber-500/30 bg-amber-500/10 px-2 font-mono text-[0.52rem] tracking-[0.08em] text-amber-700 uppercase dark:text-amber-300"
          >
            Not connected
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit}
          noValidate
          aria-busy={status === "pending"}
        >
          <label
            htmlFor="operator-booking-reference"
            className="font-mono text-[0.58rem] font-medium tracking-[0.16em] text-muted-foreground uppercase"
          >
            Booking reference
          </label>

          <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
            <Input
              id="operator-booking-reference"
              name="reference"
              value={reference}
              onChange={(event) => handleChange(event.target.value)}
              placeholder="Preview reference"
              autoComplete="off"
              aria-invalid={status === "error"}
              aria-describedby="operator-booking-reference-help"
              className="h-10 rounded-md"
            />
            <Button
              type="submit"
              disabled={status === "pending"}
              className="h-10 shrink-0 rounded-md"
            >
              {status === "pending" ? (
                <>
                  <Loader2Icon
                    className="size-4 animate-spin"
                    aria-hidden="true"
                  />
                  Checking…
                </>
              ) : (
                <>
                  <SearchIcon className="size-4" aria-hidden="true" />
                  Check scope
                </>
              )}
            </Button>
          </div>

          <p
            id="operator-booking-reference-help"
            className="mt-2 text-xs text-muted-foreground"
          >
            No reference is stored or sent anywhere in this preview.
          </p>

          <div className="mt-3 min-h-10" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {message ? (
                <motion.p
                  key={message}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.18 }}
                  className={cn(
                    "rounded-md border px-3 py-2 text-xs leading-relaxed",
                    status === "error"
                      ? "border-destructive/30 bg-destructive/5 text-destructive"
                      : "border-amber-500/30 bg-amber-500/[0.07] text-foreground"
                  )}
                >
                  {message}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

function AssignedQueueCard() {
  return (
    <Card className="h-full rounded-lg border-border/80 shadow-xs">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <LockIcon className="size-4 text-primary" aria-hidden="true" />
          Assigned queue
        </CardTitle>
        <CardDescription>
          Rows appear only after scope is assigned and permission is approved.
        </CardDescription>
        <CardAction>
          <Badge
            variant="outline"
            className="h-5 border-dashed px-2 font-mono text-[0.52rem] tracking-[0.08em] uppercase"
          >
            Locked
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent>
        <PlaceholderRows count={4} />
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Unscoped lists are never offered. No booking ownership or access
          boundary is confirmed.
        </p>
      </CardContent>
    </Card>
  )
}

function BookingsSection() {
  return (
    <motion.section
      id="bookings"
      aria-labelledby="bookings-title"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={sectionReveal}
      className="mt-10 scroll-mt-24"
    >
      <SectionHeading
        eyebrow="Operational bookings"
        title="Search stays behind a scope gate"
        titleId="bookings-title"
        description="Review, amendment and cancellation are candidate actions only. No Operator scope or booking authority is confirmed."
        badge={<CandidateBadge label="Scope required" />}
      />

      <div className="mt-4 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <BookingSearchCard />
        <AssignedQueueCard />
      </div>

      <Card className="mt-5 rounded-lg border-border/80 shadow-xs">
        <CardHeader>
          <CardTitle>Candidate actions</CardTitle>
          <CardDescription>
            No action can be taken in this preview.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <motion.ul
            variants={listReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="divide-y divide-border/60"
          >
            {operatorBookingActions.map((action) => (
              <motion.li
                key={action.label}
                variants={rowReveal}
                className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">
                    {action.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {action.note}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-border/70 bg-muted/40 px-2 py-0.5 font-mono text-[0.52rem] tracking-[0.08em] text-muted-foreground uppercase">
                  {action.status}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </CardContent>
      </Card>
    </motion.section>
  )
}

function MonitoringSection() {
  return (
    <motion.section
      id="monitoring"
      aria-labelledby="monitoring-title"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={sectionReveal}
      className="mt-10 scroll-mt-24"
    >
      <SectionHeading
        eyebrow="Monitoring"
        title="No signal to monitor yet"
        titleId="monitoring-title"
        description="Train and booking status have no data source, metric definition, threshold or alert rule in this preview."
        badge={<CandidateBadge label="No data source" />}
      />

      <div className="mt-4 grid gap-5 md:grid-cols-2">
        <Card className="rounded-lg border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RadarIcon className="size-4 text-primary" aria-hidden="true" />
              Train status
            </CardTitle>
            <CardDescription>
              Operational monitoring candidate only.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SignalPlaceholder label="No data source" />
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Last checked: never. No operational state, threshold or alert
              rule is defined.
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-lg border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TicketIcon className="size-4 text-primary" aria-hidden="true" />
              Booking status
            </CardTitle>
            <CardDescription>
              Booking monitoring candidate only.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SignalPlaceholder label="Not connected" />
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              No booking state, stale-state rule or escalation path is
              confirmed.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-5 rounded-lg border-border/80 shadow-xs">
        <CardHeader>
          <CardTitle>Monitoring guardrails</CardTitle>
          <CardDescription>
            The monitoring area is a candidate shell, not a live dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <motion.ul
            variants={listReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-3 sm:grid-cols-3"
          >
            {operatorMonitoringGuardrails.map((guardrail) => (
              <motion.li
                key={guardrail.label}
                variants={rowReveal}
                className="rounded-md border border-border/70 bg-muted/20 p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[0.52rem] tracking-[0.12em] text-muted-foreground uppercase">
                    {guardrail.label}
                  </p>
                  <span className="font-mono text-[0.5rem] text-muted-foreground/70">
                    {guardrail.detail}
                  </span>
                </div>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-foreground">
                  <WifiOffIcon
                    className="size-3.5 text-muted-foreground"
                    aria-hidden="true"
                  />
                  {guardrail.value}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        </CardContent>
      </Card>
    </motion.section>
  )
}

function DashboardFooter() {
  return (
    <footer className="mt-10 flex flex-col gap-2 border-t border-border/70 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <p className="flex items-center gap-2">
        <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
        RailwayGO operator workspace · candidate frontend preview
      </p>
      <div className="flex items-center gap-4">
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <Link
          href="/dashboard/passenger"
          className="transition-colors hover:text-foreground"
        >
          Passenger preview
        </Link>
      </div>
    </footer>
  )
}

export function OperatorDashboard() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <OverviewSection />
      <OperationalDataSection />
      <BookingsSection />
      <MonitoringSection />
      <DashboardFooter />
    </div>
  )
}
