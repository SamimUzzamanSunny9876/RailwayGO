"use client"

import * as React from "react"
import Link from "next/link"
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react"
import {
  ArrowRightIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
  TrainFrontIcon,
} from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "../ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet"
import { cn } from "../../lib/utils"

const navLinks = [
  { href: "#search", label: "Search" },
  { href: "#trains", label: "Trains" },
  { href: "#bookings", label: "My Bookings" },
  { href: "#support", label: "Support" },
] as const

const subscribe = () => () => {}

function useMounted() {
  return React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
}

export function Navbar() {
  const { scrollY } = useScroll()
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useMounted()
  const [scrolled, setScrolled] = React.useState(false)
  const [hoveredPath, setHoveredPath] = React.useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 16)
  })

  const isDark = resolvedTheme === "dark"

  function toggleTheme() {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6"
      >
        <div
          className={cn(
            "mx-auto flex h-14 max-w-6xl items-center justify-between rounded-xl border px-4 transition-all duration-300",
            scrolled
              ? "border-border/80 bg-background/80 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.28)] backdrop-blur-xl dark:bg-card/80 dark:shadow-black/50"
              : "border-transparent bg-background/60 backdrop-blur-md"
          )}
        >
          {/* Brand */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-lg focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <motion.span
              tabIndex={-1}
              aria-hidden="true"
              whileHover={{ scale: 1.06, rotate: -3 }}
              whileTap={{ scale: 0.95 }}
              className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_6px_16px_-8px_var(--primary)] ring-1 ring-inset ring-primary-foreground/15"
            >
              <TrainFrontIcon className="size-4" aria-hidden="true" />
            </motion.span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-foreground">
                Railway<span className="text-primary">GO</span>
              </span>
              <span className="hidden font-mono text-[0.6rem] leading-none tracking-[0.16em] text-muted-foreground uppercase sm:block">
                Express Booking
              </span>
            </div>
          </Link>

          {/* Desktop Nav with sliding pill */}
          <nav
            aria-label="Primary"
            onMouseLeave={() => setHoveredPath(null)}
            className="hidden items-center gap-1 rounded-full border border-border/60 bg-muted/40 p-1 md:flex"
          >
            {navLinks.map((link) => {
              const isHovered = hoveredPath === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredPath(link.href)}
                  className="relative rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  {isHovered && (
                    <motion.span
                      layoutId="navbar-hover-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-background shadow-xs dark:bg-card"
                    />
                  )}
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Animated Theme Toggle */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="relative size-9 overflow-hidden rounded-md border border-border/60 bg-background/60 hover:bg-muted"
            >
              {mounted ? (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={isDark ? "dark" : "light"}
                    initial={{ y: -14, opacity: 0, rotate: -45 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: 14, opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center"
                  >
                    {isDark ? (
                      <SunIcon className="size-4 text-primary" />
                    ) : (
                      <MoonIcon className="size-4 text-foreground" />
                    )}
                  </motion.span>
                </AnimatePresence>
              ) : (
                <MoonIcon className="size-4 text-foreground" />
              )}
            </Button>

            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/sign-in">
              <Button variant="ghost" size="sm" className="rounded-md">
                Sign in
              </Button>
              </Link>

              <Link href="/sign-up">
              <Button
                size="sm"
                className="group relative overflow-hidden rounded-md shadow-xs transition-transform hover:scale-[1.02] active:scale-[0.97]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-primary-foreground/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />
                Get started
                <ArrowRightIcon
                  className="ml-1 size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
              </Link>
            </div>

            {/* Mobile Drawer */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Open navigation menu"
                    className="size-9 rounded-md border border-border/60 md:hidden"
                  >
                    <MenuIcon className="size-4" />
                  </Button>
                }
              />
              <SheetContent side="right" className="w-[290px] sm:w-[340px]">
                <SheetHeader className="border-b border-border/70 pb-4 text-left">
                  <SheetTitle className="flex items-center gap-2 text-base font-semibold">
                    <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                      <TrainFrontIcon className="size-3.5" />
                    </span>
                    Railway<span className="text-primary">GO</span>
                  </SheetTitle>
                </SheetHeader>

                <div className="mt-6 flex flex-col gap-1">
                  {navLinks.map((link, idx) => (
                    <motion.div
                      key={link.href}
                      initial={{ x: 16, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.05 * idx, duration: 0.25 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                      >
                        {link.label}
                        <ArrowRightIcon className="size-3.5 text-muted-foreground" />
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between rounded-lg border border-border/70 px-3 py-1.5">
                  <span className="text-sm font-medium text-foreground">
                    Appearance
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={toggleTheme}
                    aria-label="Toggle dark mode"
                    className="size-8 rounded-md"
                  >
                    {isDark ? (
                      <SunIcon className="size-4 text-primary" />
                    ) : (
                      <MoonIcon className="size-4 text-foreground" />
                    )}
                  </Button>
                </div>

                <div className="mt-4 flex flex-col gap-2 border-t border-border/70 pt-6">
                  <Button
                    variant="outline"
                    className="w-full rounded-md"
                    onClick={() => setMobileOpen(false)}
                  >
                    Sign in
                  </Button>
                  <Button
                    className="w-full rounded-md"
                    onClick={() => setMobileOpen(false)}
                  >
                    Get started
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.header>
    </MotionConfig>
  )
}
