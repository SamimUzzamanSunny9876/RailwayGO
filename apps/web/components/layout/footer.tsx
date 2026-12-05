"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "motion/react"
import {
  ArrowUpRightIcon,
  MailIcon,
  MapPinIcon,
  ShieldCheckIcon,
  TrainFrontIcon,
} from "lucide-react"

import { Separator } from "../ui/separator"

const footerSections = [
  {
    title: "Passenger",
    links: [
      { label: "Search Trains", href: "#search" },
      { label: "Live Schedules", href: "#trains" },
      { label: "My Bookings", href: "#bookings" },
      { label: "Fare & Classes", href: "#fares" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#support" },
      { label: "Refund Policy", href: "#refunds" },
      { label: "Booking Status", href: "#status" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "#terms" },
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Payment Security", href: "#security" },
    ],
  },
] as const

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-border/80 bg-card/60 backdrop-blur-sm dark:bg-card/40">
      {/* Subtle top transit rail accent */}
      <div
        className="h-0.5 w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent"
        aria-hidden="true"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & Journey-Spine Column */}
          <motion.div variants={itemVariants} className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 focus-visible:outline-none"
            >
              <motion.span
                whileHover={{ scale: 1.06, rotate: -3 }}
                whileTap={{ scale: 0.95 }}
                className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs"
              >
                <TrainFrontIcon className="size-4.5" aria-hidden="true" />
              </motion.span>
              <div className="flex flex-col">
                <span className="text-base font-semibold tracking-tight text-foreground">
                  Railway<span className="text-primary">GO</span>
                </span>
                <span className="font-mono text-[0.65rem] leading-none tracking-[0.16em] text-muted-foreground uppercase">
                  Express Booking
                </span>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Modern railway ticket booking with clear journey tracking,
              transparent seat selection, and verified payment hand-off.
            </p>

            {/* Journey-spine mini motif */}
            <div className="journey-spine mt-6 space-y-2.5 text-xs text-muted-foreground">
              <div className="relative flex items-center gap-2">
                <span className="journey-spine-node -left-6" aria-hidden="true" />
                <MapPinIcon className="size-3.5 text-primary" aria-hidden="true" />
                <span>Dhaka, Bangladesh</span>
              </div>
              <div className="relative flex items-center gap-2">
                <span className="journey-spine-node -left-6" aria-hidden="true" />
                <MailIcon className="size-3.5 text-primary" aria-hidden="true" />
                <a
                  href="mailto:support@railwaygo.app"
                  className="transition-colors hover:text-foreground"
                >
                  support@railwaygo.app
                </a>
              </div>
            </div>
          </motion.div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {footerSections.map((section) => (
              <motion.div key={section.title} variants={itemVariants}>
                <h3 className="font-mono text-[0.7rem] font-semibold tracking-[0.16em] text-foreground uppercase">
                  {section.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRightIcon
                          className="size-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <Separator className="my-8 bg-border/70" />

        {/* Bottom Bar */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-start justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center"
        >
          <p className="font-mono text-[0.72rem]">
            © {new Date().getFullYear()} RailwayGO. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background px-3 py-1 font-mono text-[0.68rem] text-muted-foreground dark:bg-muted/40">
              <ShieldCheckIcon
                className="size-3.5 text-primary"
                aria-hidden="true"
              />
              Secured by SSLCommerz
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background px-3 py-1 font-mono text-[0.68rem] text-muted-foreground dark:bg-muted/40">
              <span
                className="size-1.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              System Operational
            </span>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  )
}