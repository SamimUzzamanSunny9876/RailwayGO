"use client"

import * as React from "react"
import { motion, useReducedMotion, type Variants } from "motion/react"
import {
  ArrowUpRightIcon,
  CircleDashedIcon,
  ShieldCheckIcon,
  type LucideIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const EASE = [0.22, 1, 0.36, 1] as const

export const sectionReveal: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
}

export const listReveal: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}

export const rowReveal: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: EASE },
  },
}

export function PreviewBanner({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "mt-6 flex gap-3 rounded-lg border border-primary/25 bg-primary/[0.05] px-4 py-3",
        className
      )}
    >
      <ShieldCheckIcon
        className="mt-0.5 size-4 shrink-0 text-primary"
        aria-hidden="true"
      />
      <p className="text-sm leading-relaxed text-muted-foreground">
        <span className="font-medium text-foreground">Frontend preview.</span>{" "}
        {children}
      </p>
    </div>
  )
}

export function CandidateBadge({
  className,
  label = "Candidate",
}: {
  className?: string
  label?: string
}) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "h-5 gap-1.5 border-primary/30 bg-primary/[0.06] px-2 font-mono text-[0.55rem] tracking-[0.12em] text-primary uppercase",
        className
      )}
    >
      <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
      {label}
    </Badge>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  titleId,
  badge,
  className,
}: {
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
  titleId: string
  badge?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="min-w-0">
        <p className="font-mono text-[0.6rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
          {eyebrow}
        </p>
        <h2
          id={titleId}
          className="mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {badge ? <div className="shrink-0">{badge}</div> : null}
    </div>
  )
}

export function ModuleTile({
  href,
  title,
  description,
  status,
  meta,
  icon: Icon,
}: {
  href: string
  title: string
  description: string
  status: string
  meta: string
  icon: LucideIcon
}) {
  const reduce = useReducedMotion() ?? false

  return (
    <motion.a
      href={href}
      variants={rowReveal}
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="group relative flex flex-col overflow-hidden rounded-lg border border-border/80 bg-card p-4 shadow-xs transition-colors hover:border-primary/30 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
      />

      <div className="flex items-start justify-between gap-3">
        <span className="flex size-10 items-center justify-center rounded-md bg-primary/10 text-primary ring-1 ring-primary/15">
          <Icon className="size-4.5" aria-hidden="true" />
        </span>
        <Badge
          variant="outline"
          className="h-5 border-border/80 bg-background/60 px-2 font-mono text-[0.55rem] tracking-[0.1em] text-muted-foreground uppercase"
        >
          {status}
        </Badge>
      </div>

      <h3 className="mt-4 text-sm font-semibold text-foreground">{title}</h3>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
        {description}
      </p>

      <span className="mt-4 flex items-center justify-between gap-2 border-t border-border/60 pt-3 font-mono text-[0.56rem] tracking-[0.12em] text-muted-foreground uppercase">
        {meta}
        <ArrowUpRightIcon
          className="size-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </motion.a>
  )
}

export function EmptyState({
  icon: Icon = CircleDashedIcon,
  title,
  children,
  className,
}: {
  icon?: LucideIcon
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed border-border/80 bg-muted/10 px-5 py-10 text-center",
        className
      )}
    >
      <span className="flex size-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground">
        <Icon className="size-4.5" aria-hidden="true" />
      </span>
      <p className="mt-3 text-sm font-semibold text-foreground">{title}</p>
      <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
        {children}
      </p>
    </div>
  )
}

export function ScopeScan({ className }: { className?: string }) {
  const reduce = useReducedMotion() ?? false

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative h-px overflow-hidden bg-border/70",
        className
      )}
    >
      <motion.span
        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-primary/70 to-transparent"
        animate={reduce ? undefined : { x: ["-140%", "420%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
    </div>
  )
}

const placeholderWidths = ["w-11/12", "w-8/12", "w-10/12", "w-6/12"]

export function PlaceholderRows({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-2" aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-3 rounded-md border border-dashed border-border/70 bg-background/40 px-3 py-2.5"
        >
          <span className="size-7 shrink-0 animate-pulse rounded-md bg-muted" />
          <div className="min-w-0 flex-1 space-y-1.5">
            <span
              className={cn(
                "block h-2.5 animate-pulse rounded bg-muted",
                placeholderWidths[index % placeholderWidths.length]
              )}
            />
            <span className="block h-2 w-5/12 animate-pulse rounded bg-muted/70" />
          </div>
          <CircleDashedIcon
            className="size-3.5 shrink-0 text-muted-foreground/60"
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  )
}

export function SignalPlaceholder({
  label,
  className,
}: {
  label: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-dashed border-border/80 bg-muted/10",
        className
      )}
      aria-hidden="true"
    >
      <span className="absolute inset-x-4 top-1/2 h-px bg-border/70" />
      <span className="absolute inset-y-3 left-1/2 w-px bg-border/50" />
      <span className="relative flex items-center gap-2 rounded-full border border-border/80 bg-background px-3 py-1.5 font-mono text-[0.55rem] tracking-[0.12em] text-muted-foreground uppercase">
        <span className="relative flex size-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-primary/30" />
          <span className="relative size-2 rounded-full bg-primary/60" />
        </span>
        {label}
      </span>
    </div>
  )
}
