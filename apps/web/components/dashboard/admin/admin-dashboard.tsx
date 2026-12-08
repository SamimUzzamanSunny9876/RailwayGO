"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"
import {
  ActivityIcon,
  ArrowRightIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  DatabaseIcon,
  KeyRoundIcon,
  LockIcon,
  RadarIcon,
  SearchIcon,
  Settings2Icon,
  ShieldAlertIcon,
  ShieldCheckIcon,
  TicketIcon,
  UsersRoundIcon,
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
  SectionHeading,
  SignalPlaceholder,
  listReveal,
  rowReveal,
  sectionReveal,
} from "@/components/dashboard/shared/role-ui"
import {
  adminBoundaryRows,
  adminConfigurationRows,
  adminCrossRoleRows,
  adminGovernanceAreas,
  adminKpis,
  adminModules,
  adminOversightAreas,
  adminPermissionRows,
  adminRiskRows,
  adminWorkflowCount,
} from "@/components/dashboard/admin/admin-data"

const EASE = [0.22, 1, 0.36, 1] as const

const toneClasses = {
  amber:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  sky: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  violet:
    "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  muted:
    "border-border/70 bg-muted/40 text-muted-foreground",
} as const

function AdminHeroArt() {
  const reduce = useReducedMotion() ?? false

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 140"
      className="pointer-events-none absolute -top-4 right-0 hidden h-40 w-80 text-primary/30 lg:block"
    >
      <motion.g
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <path
          d="M40 40 H130 M130 40 V100 M130 100 H220 M60 118 H180 M220 40 V100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        {[
          { x: 40, y: 40 },
          { x: 130, y: 40 },
          { x: 130, y: 100 },
          { x: 220, y: 100 },
          { x: 220, y: 40 },
          { x: 60, y: 118 },
          { x: 180, y: 118 },
        ].map((node, index) => (
          <motion.circle
            key={`${node.x}-${node.y}`}
            cx={node.x}
            cy={node.y}
            r="3.5"
            fill="currentColor"
            initial={reduce ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.25 + index * 0.08, duration: 0.3 }}
            style={{ transformOrigin: `${node.x}px ${node.y}px` }}
          />
        ))}
        <motion.circle
          cx="130"
          cy="70"
          r="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          initial={reduce ? false : { scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ delay: 0.5, duration: 0.6, ease: EASE }}
          style={{ transformOrigin: "130px 70px" }}
        />
      </motion.g>
    </svg>
  )
}

function GovernanceCard() {
  return (
    <Card className="relative gap-0 overflow-hidden rounded-lg border-primary/25 bg-primary/[0.03] shadow-none">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      />

      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldCheckIcon className="size-4 text-primary" aria-hidden="true" />
          Governance posture
        </CardTitle>
        <CardDescription>
          Proposed Admin territory, not an approved operating model.
        </CardDescription>
        <CardAction>
          <CandidateBadge />
        </CardAction>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-3 gap-2">
          {[
            { value: "10", label: "Candidate" },
            { value: "3", label: "Roles" },
            { value: "0", label: "Approved" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-md border border-border/70 bg-background/60 px-3 py-2.5"
            >
              <p className="font-mono text-xl font-semibold tracking-tight text-foreground">
                {stat.value}
              </p>
              <p className="font-mono text-[0.52rem] tracking-[0.12em] text-muted-foreground uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Admin governs candidate account, role and configuration areas. It does
          not transact and holds no in-product approval power.
        </p>
      </CardContent>
    </Card>
  )
}

function BoundaryCard() {
  return (
    <Card className="rounded-lg border-border/80 shadow-xs">
      <CardHeader>
        <CardTitle>Boundary check</CardTitle>
        <CardDescription>
          Rules that constrain this preview regardless of role naming.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <motion.ul
          variants={listReveal}
          initial="hidden"
          animate="show"
          className="space-y-2.5"
        >
          {adminBoundaryRows.map((row) => {
            const confirmed = row.status === "Confirmed"
            const neutral = row.status === "Documented"

            return (
              <motion.li
                key={row.title}
                variants={rowReveal}
                className="flex items-start gap-2.5 rounded-md border border-border/60 bg-muted/15 px-3 py-2.5"
              >
                <span
                  className={cn(
                    "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border",
                    confirmed
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : neutral
                        ? "border-primary/25 bg-primary/10 text-primary"
                        : "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  )}
                >
                  {confirmed ? (
                    <CircleCheckIcon className="size-3.5" aria-hidden="true" />
                  ) : neutral ? (
                    <ShieldCheckIcon className="size-3.5" aria-hidden="true" />
                  ) : (
                    <CircleAlertIcon className="size-3.5" aria-hidden="true" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="text-xs font-semibold text-foreground">
                      {row.title}
                    </p>
                    <span className="rounded-full border border-border/70 bg-background/60 px-1.5 py-0.5 font-mono text-[0.48rem] tracking-[0.1em] text-muted-foreground uppercase">
                      {row.status}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[0.7rem] leading-relaxed text-muted-foreground">
                    {row.body}
                  </p>
                </div>
              </motion.li>
            )
          })}
        </motion.ul>
      </CardContent>
    </Card>
  )
}

function CoverageCard() {
  return (
    <Card className="rounded-lg border-border/80 shadow-xs">
      <CardHeader>
        <CardTitle>Candidate workflow coverage</CardTitle>
        <CardDescription>
          {adminWorkflowCount} governance and oversight workflows, all candidate.
        </CardDescription>
        <CardAction>
          <Badge variant="outline" className="font-mono text-[0.55rem]">
            AW-01 – AW-10
          </Badge>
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
          {[
            {
              label: "Access & landing",
              reference: "AW-01 – AW-02",
              note: "Authentication and a candidate governance landing view.",
            },
            {
              label: "Governance",
              reference: "AW-03 – AW-07",
              note: "Accounts, roles, permissions and configuration candidates.",
            },
            {
              label: "Oversight",
              reference: "AW-08 – AW-10",
              note: "Operational, payment and reporting oversight candidates.",
            },
          ].map((group) => (
            <motion.div
              key={group.label}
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
      aria-labelledby="admin-overview-title"
      initial="hidden"
      animate="show"
      variants={sectionReveal}
      className="relative scroll-mt-24"
    >
      <AdminHeroArt />

      <p className="flex items-center gap-2 font-mono text-[0.62rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
        <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
        Admin account
      </p>

      <h1
        id="admin-overview-title"
        className="mt-3 max-w-2xl text-[clamp(1.85rem,4.4vw,2.7rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-foreground"
      >
        Admin governance<span className="text-primary">.</span>
      </h1>

      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
        A candidate governance workspace for accounts, roles and oversight.
        Nothing here is an approved Admin duty or permission.
      </p>

      <PreviewBanner>
        No staff session, account model, permission model or monitoring source is
        connected. Every module below is a candidate placeholder.
      </PreviewBanner>

      <div className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <GovernanceCard />
        <BoundaryCard />
      </div>

      <div className="mt-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[0.6rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
              Module entry points
            </p>
            <h2 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
              Governance and oversight, kept separate
            </h2>
          </div>
          <CandidateBadge className="w-fit" />
        </div>

        <motion.div
          variants={listReveal}
          initial="hidden"
          animate="show"
          className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {adminModules.map((module) => (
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
        <CoverageCard />
      </div>
    </motion.section>
  )
}

function AccountSearchCard() {
  const [reference, setReference] = React.useState("")
  const [checked, setChecked] = React.useState(false)

  return (
    <Card className="rounded-lg border-border/80 shadow-xs">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SearchIcon className="size-4 text-primary" aria-hidden="true" />
          Account lookup
        </CardTitle>
        <CardDescription>
          Preview the blocked state before an account list is offered.
        </CardDescription>
        <CardAction>
          <Badge
            variant="outline"
            className={cn(
              "h-5 px-2 font-mono text-[0.52rem] tracking-[0.08em] uppercase",
              toneClasses.amber
            )}
          >
            Not connected
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            setChecked(true)
          }}
          noValidate
        >
          <label
            htmlFor="admin-account-reference"
            className="font-mono text-[0.58rem] font-medium tracking-[0.16em] text-muted-foreground uppercase"
          >
            Account identifier
          </label>

          <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
            <Input
              id="admin-account-reference"
              name="account"
              value={reference}
              onChange={(event) => {
                setReference(event.target.value)
                setChecked(false)
              }}
              placeholder="Preview identifier"
              autoComplete="off"
              className="h-10 rounded-md"
            />
            <Button type="submit" className="h-10 shrink-0 rounded-md">
              <SearchIcon className="size-4" aria-hidden="true" />
              Check access
            </Button>
          </div>

          <p className="mt-2 text-xs text-muted-foreground">
            No identifier is stored or sent anywhere in this preview.
          </p>

          {checked ? (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="mt-3 rounded-md border border-amber-500/30 bg-amber-500/[0.07] px-3 py-2 text-xs leading-relaxed text-foreground"
            >
              No account can be retrieved in this preview. The account model
              (Q-024) and Admin authority over accounts (Q-021) are unresolved.
            </motion.p>
          ) : null}
        </form>

        <div className="mt-4 border-t border-border/60 pt-4">
          <p className="font-mono text-[0.55rem] tracking-[0.12em] text-muted-foreground uppercase">
            Account list
          </p>
          <div className="mt-2">
            <PlaceholderRows count={3} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function AccountsSection() {
  return (
    <motion.section
      id="accounts"
      aria-labelledby="accounts-title"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={sectionReveal}
      className="mt-10 scroll-mt-24"
    >
      <SectionHeading
        eyebrow="Governance · Accounts"
        title="Accounts exist only as candidates"
        titleId="accounts-title"
        description="Passenger, Operator and lifecycle management are candidate governance workflows. No account model or Admin authority is confirmed."
        badge={<CandidateBadge label="No model" />}
      />

      <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_1fr]">
        <AccountSearchCard />

        <div className="grid gap-3">
          {adminGovernanceAreas.map((area, index) => (
            <motion.div
              key={area.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.36, delay: index * 0.06, ease: EASE }}
              className="flex items-start gap-3 rounded-lg border border-border/80 bg-card p-3.5 shadow-xs"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted/60 text-muted-foreground ring-1 ring-border/60">
                <area.icon className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-foreground">
                    {area.title}
                  </p>
                  <span className="font-mono text-[0.5rem] tracking-[0.1em] text-muted-foreground uppercase">
                    {area.workflow}
                  </span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-border/70 bg-muted/40 px-2 py-0.5 font-mono text-[0.5rem] tracking-[0.08em] text-muted-foreground uppercase">
                  <LockIcon className="size-2.5" aria-hidden="true" />
                  {area.blockedBy}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex gap-3 rounded-lg border border-border/80 bg-muted/20 px-4 py-3">
        <ShieldAlertIcon
          className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400"
          aria-hidden="true"
        />
        <p className="text-xs leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground">No unscoped lists.</span>{" "}
          Privacy, consent and audit rules (Q-007) are unresolved, so no account
          row is rendered.
        </p>
      </div>
    </motion.section>
  )
}

function PermissionsSection() {
  return (
    <motion.section
      id="permissions"
      aria-labelledby="permissions-title"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={sectionReveal}
      className="mt-10 scroll-mt-24"
    >
      <SectionHeading
        eyebrow="Governance · Roles"
        title="Three roles, no final permission model"
        titleId="permissions-title"
        description="Passenger, Operator and Admin are confirmed roles. Permission, hierarchy and delegation remain candidate under Q-021 and Q-029."
        badge={<CandidateBadge label="Not assignable" />}
      />

      <Card className="mt-4 rounded-lg border-border/80 shadow-xs">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <KeyRoundIcon className="size-4 text-primary" aria-hidden="true" />
            Role assignments
          </CardTitle>
          <CardDescription>
            Preview rows only; no edit action is available.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <motion.ul
            variants={listReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="divide-y divide-border/60"
          >
            {adminPermissionRows.map((row) => (
              <motion.li
                key={row.id}
                variants={rowReveal}
                className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">
                      {row.role}
                    </p>
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 font-mono text-[0.5rem] tracking-[0.08em] uppercase",
                        row.status === "Confirmed role"
                          ? toneClasses.sky
                          : toneClasses.amber
                      )}
                    >
                      {row.status}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {row.scope} · {row.note}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled
                  className="h-8 shrink-0 rounded-md"
                >
                  Manage
                </Button>
              </motion.li>
            ))}
          </motion.ul>

          <div className="mt-4 rounded-md border border-dashed border-border/80 bg-muted/15 px-3 py-2.5">
            <p className="text-xs leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">
                No permission is granted here.
              </span>{" "}
              The role-permission matrix remains candidate analysis only, and the
              project owner retains approval authority outside the product.
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.section>
  )
}

function ConfigurationSection() {
  return (
    <motion.section
      id="configuration"
      aria-labelledby="configuration-title"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={sectionReveal}
      className="mt-10 scroll-mt-24"
    >
      <SectionHeading
        eyebrow="Governance · Configuration"
        title="No setting is defined yet"
        titleId="configuration-title"
        description="Platform configuration is a candidate area. No business rule, value, default or change-impact rule is confirmed."
        badge={<CandidateBadge label="Undefined" />}
      />

      <div className="mt-4 grid gap-5 md:grid-cols-2">
        <Card className="rounded-lg border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings2Icon
                className="size-4 text-primary"
                aria-hidden="true"
              />
              Candidate settings
            </CardTitle>
            <CardDescription>
              Rendered as read-only placeholders.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <motion.ul
              variants={listReveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="space-y-2"
            >
              {adminConfigurationRows.map((row) => (
                <motion.li
                  key={row.label}
                  variants={rowReveal}
                  className="flex items-center justify-between gap-3 rounded-md border border-dashed border-border/70 bg-background/50 px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-foreground">
                      {row.label}
                    </p>
                    <p className="font-mono text-[0.5rem] tracking-[0.1em] text-muted-foreground/70 uppercase">
                      {row.detail}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-border/70 bg-muted/40 px-2 py-0.5 font-mono text-[0.5rem] tracking-[0.08em] text-muted-foreground uppercase">
                    {row.value}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </CardContent>
        </Card>

        <Card className="rounded-lg border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle>Configuration guardrails</CardTitle>
            <CardDescription>
              Why this area stays a placeholder.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                title: "No behavioural rule is approved",
                body: "Changing a platform value could change application behaviour, which no stage currently authorizes.",
              },
              {
                title: "Ownership is unconfirmed",
                body: "Whether Admin or Operator owns each setting depends on the unresolved governance/transaction boundary.",
              },
              {
                title: "Change impact is undefined",
                body: "Validation, rollback and audit rules for configuration changes have not been analysed.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-2.5 rounded-md border border-border/60 bg-muted/15 px-3 py-2.5"
              >
                <CircleDashedIcon
                  className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-foreground">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[0.7rem] leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </motion.section>
  )
}

function OperationsSection() {
  return (
    <motion.section
      id="operations"
      aria-labelledby="operations-title"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={sectionReveal}
      className="mt-10 scroll-mt-24"
    >
      <SectionHeading
        eyebrow="Oversight · Operations"
        title="Oversight candidate, not a data console"
        titleId="operations-title"
        description="Admin oversight over operational domains is a candidate read-oriented workflow. No operational data authority is confirmed."
        badge={<CandidateBadge label="No data source" />}
      />

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {adminOversightAreas
          .filter((area) => area.id === "operational")
          .concat(adminOversightAreas.filter((area) => area.id !== "operational"))
          .slice(0, 1)
          .map((area) => (
            <Card
              key={area.id}
              className="rounded-lg border-border/80 shadow-xs md:col-span-3"
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DatabaseIcon
                    className="size-4 text-primary"
                    aria-hidden="true"
                  />
                  {area.title}
                </CardTitle>
                <CardDescription>{area.description}</CardDescription>
                <CardAction>
                  <Badge variant="outline" className="font-mono text-[0.52rem]">
                    {area.workflow} · {area.blockedBy}
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[0.55rem] tracking-[0.12em] text-muted-foreground uppercase">
                      Operational state
                    </p>
                    <div className="mt-2">
                      <SignalPlaceholder label="No data source" />
                    </div>
                  </div>
                  <div>
                    <p className="font-mono text-[0.55rem] tracking-[0.12em] text-muted-foreground uppercase">
                      Candidate exception queue
                    </p>
                    <div className="mt-2">
                      <PlaceholderRows count={2} />
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Train, route, schedule, coach, seat and fare status remain
                  unsourced (Q-013, Q-014). No exception rule is defined, so no
                  row is produced.
                </p>
              </CardContent>
            </Card>
          ))}
      </div>

      <Card className="mt-4 rounded-lg border-border/80 shadow-xs">
        <CardHeader>
          <CardTitle>Cross-role hand-offs</CardTitle>
          <CardDescription>
            Recorded as hypotheses, not approved interactions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <motion.ul
            variants={listReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-2 sm:grid-cols-2"
          >
            {adminCrossRoleRows.map((row) => (
              <motion.li
                key={row.title}
                variants={rowReveal}
                className="flex items-center justify-between gap-3 rounded-md border border-border/70 bg-muted/20 px-3 py-2.5"
              >
                <p className="text-xs font-medium text-foreground">
                  {row.title}
                </p>
                <span
                  className={cn(
                    "shrink-0 rounded-full border px-2 py-0.5 font-mono text-[0.48rem] tracking-[0.08em] uppercase",
                    row.status === "Hypothesis"
                      ? toneClasses.amber
                      : toneClasses.muted
                  )}
                >
                  {row.status}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </CardContent>
      </Card>
    </motion.section>
  )
}

function PaymentsSection() {
  return (
    <motion.section
      id="payments"
      aria-labelledby="payments-title"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={sectionReveal}
      className="mt-10 scroll-mt-24"
    >
      <SectionHeading
        eyebrow="Oversight · Payments"
        title="Payment and booking signals are absent"
        titleId="payments-title"
        description="Monitoring is a candidate oversight workflow. No payment outcome, booking state, mismatch rule or escalation path is confirmed."
        badge={<CandidateBadge label="Not connected" />}
      />

      <div className="mt-4 grid gap-5 md:grid-cols-2">
        <Card className="rounded-lg border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TicketIcon className="size-4 text-primary" aria-hidden="true" />
              Booking states
            </CardTitle>
            <CardDescription>
              Booking monitoring candidate only.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SignalPlaceholder label="No data source" />
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              No booking state, stale-state rule or reconciliation is defined
              (Q-020).
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-lg border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ActivityIcon
                className="size-4 text-primary"
                aria-hidden="true"
              />
              Payment outcomes
            </CardTitle>
            <CardDescription>
              Payment monitoring candidate only.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SignalPlaceholder label="Not connected" />
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Payment method (Q-017), refunds (Q-026) and settlement rules
              (Q-027) remain unresolved.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4 rounded-lg border-border/80 shadow-xs">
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
            {adminRiskRows.map((row) => (
              <motion.li
                key={row.label}
                variants={rowReveal}
                className="rounded-md border border-border/70 bg-muted/20 p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[0.5rem] tracking-[0.1em] text-muted-foreground uppercase">
                    {row.detail}
                  </p>
                  <row.icon
                    className="size-3.5 text-muted-foreground"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-foreground">
                  {row.label}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
                  <WifiOffIcon className="size-3" aria-hidden="true" />
                  {row.value}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        </CardContent>
      </Card>
    </motion.section>
  )
}

function ReportingSection() {
  return (
    <motion.section
      id="reporting"
      aria-labelledby="reporting-title"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={sectionReveal}
      className="mt-10 scroll-mt-24"
    >
      <SectionHeading
        eyebrow="Oversight · Reporting"
        title="KPI definitions, no baseline or target"
        titleId="reporting-title"
        description="Five KPI definitions are approved as analysis. Baselines, numeric targets and data sources remain TBD under Q-020, so no report value is shown."
        badge={<CandidateBadge label="Definitions only" />}
      />

      <Card className="mt-4 overflow-hidden rounded-lg border-border/80 shadow-xs">
        <CardHeader>
          <CardTitle>KPI definitions</CardTitle>
          <CardDescription>
            Definitions only. No numeric target or commitment is implied.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0 pb-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left text-xs">
              <caption className="sr-only">
                Candidate KPI definitions with unconfirmed baselines, targets and
                data sources
              </caption>
              <thead>
                <tr className="border-y border-border/70 bg-muted/30">
                  {["ID", "Metric", "Baseline", "Target", "Data source"].map(
                    (heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="px-4 py-2.5 font-mono text-[0.55rem] font-medium tracking-[0.12em] text-muted-foreground uppercase"
                      >
                        {heading}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {adminKpis.map((kpi) => (
                  <tr key={kpi.id} className="transition-colors hover:bg-muted/20">
                    <td className="px-4 py-2.5 font-mono text-[0.6rem] text-primary">
                      {kpi.id}
                    </td>
                    <td className="px-4 py-2.5 font-medium text-foreground">
                      {kpi.metric}
                    </td>
                    <td className="px-4 py-2.5 text-muted-foreground">
                      {kpi.baseline}
                    </td>
                    <td className="px-4 py-2.5 text-muted-foreground">
                      {kpi.target}
                    </td>
                    <td className="px-4 py-2.5">
                      <span
                        className={cn(
                          "inline-flex rounded-full border px-2 py-0.5 font-mono text-[0.48rem] tracking-[0.06em] uppercase",
                          kpi.source.startsWith("Unconfirmed")
                            ? toneClasses.violet
                            : toneClasses.amber
                        )}
                      >
                        {kpi.source}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-border/70 px-4 py-3">
            <p className="text-xs leading-relaxed text-muted-foreground">
              A metric that depends on an unresolved question is not measurable
              yet. Metrics do not include fare clarity, booking status visibility
              or schedule clarity.
            </p>
          </div>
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
        RailwayGO admin workspace · candidate frontend preview
      </p>
      <div className="flex items-center gap-4">
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <Link
          href="/dashboard/operator"
          className="transition-colors hover:text-foreground"
        >
          Operator preview
        </Link>
        <Link
          href="/dashboard/passenger"
          className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
        >
          Passenger preview
          <ArrowRightIcon className="size-3" aria-hidden="true" />
        </Link>
      </div>
    </footer>
  )
}

export function AdminDashboard() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <OverviewSection />
      <AccountsSection />
      <PermissionsSection />
      <ConfigurationSection />
      <OperationsSection />
      <PaymentsSection />
      <ReportingSection />
      <DashboardFooter />
    </div>
  )
}
