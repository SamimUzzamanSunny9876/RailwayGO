"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react"
import {
  ArrowRightIcon,
  ChevronDownIcon,
  Loader2Icon,
  LogOutIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
  TrainFrontIcon,
  UserIcon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { toast } from "sonner"

import { authClient } from "../../lib/auth-client"
import { cn } from "../../lib/utils"
import { Button } from "../ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { Separator } from "../ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet"

const navLinks = [
  { href: "#search", label: "Search" },
  { href: "#trains", label: "Trains" },
  { href: "#bookings", label: "My Bookings" },
  { href: "#support", label: "Support" },
  { href: "/dashboard", label: "Dashboard" },
] as const

const subscribe = () => () => {}

function useMounted() {
  return React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
}

function getInitials(name?: string | null) {
  if (!name) return "U"
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function UserAvatar({
  name,
  image,
  className,
}: {
  name?: string | null
  image?: string | null
  className?: string
}) {
  if (image) {
    return (
      <img
        src={image}
        alt={name ?? "User avatar"}
        className={cn(
          "size-7 shrink-0 rounded-full border border-border/80 object-cover",
          className
        )}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/15 font-mono text-xs font-semibold text-primary ring-1 ring-primary/25",
        className
      )}
    >
      {getInitials(name)}
    </span>
  )
}

export function Navbar() {
  const router = useRouter()
  const { scrollY } = useScroll()
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useMounted()
  const { data: session, isPending: isSessionPending } = authClient.useSession()

  const [scrolled, setScrolled] = React.useState(false)
  const [hoveredPath, setHoveredPath] = React.useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [isSigningOut, setIsSigningOut] = React.useState(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 16)
  })

  const isDark = resolvedTheme === "dark"
  const user = session?.user

  function toggleTheme() {
    setTheme(isDark ? "light" : "dark")
  }

  async function handleSignOut() {
    setIsSigningOut(true)
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          setMenuOpen(false)
          setMobileOpen(false)
          toast.success("Signed out", {
            description: "You have been signed out of RailwayGO.",
          })
          router.push("/sign-in")
          router.refresh()
        },
        onError: (ctx) => {
          toast.error("Sign-out failed", {
            description: ctx.error.message ?? "Please try again.",
          })
          setIsSigningOut(false)
        },
      },
    })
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

            {/* Auth State (Desktop) */}
            <div className="hidden items-center gap-2 sm:flex">
              {isSessionPending ? (
                <div
                  aria-hidden="true"
                  className="h-9 w-28 animate-pulse rounded-md bg-muted/70"
                />
              ) : user ? (
                <Popover open={menuOpen} onOpenChange={setMenuOpen}>
                  <PopoverTrigger
                    render={
                      <button
                        type="button"
                        aria-label="Open account menu"
                        className="flex h-9 items-center gap-2 rounded-full border border-border/70 bg-background/80 pr-2.5 pl-1 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                      />
                    }
                  >
                    <UserAvatar name={user.name} image={user.image} />
                    <span className="max-w-[120px] truncate text-xs font-medium">
                      {user.name}
                    </span>
                    <ChevronDownIcon
                      className={cn(
                        "size-3.5 text-muted-foreground transition-transform duration-200",
                        menuOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </PopoverTrigger>

                  <PopoverContent
                    align="end"
                    sideOffset={8}
                    className="w-64 rounded-xl border border-border/80 bg-card p-2 shadow-xl"
                  >
                    <div className="flex items-center gap-3 rounded-lg px-2.5 py-2">
                      <UserAvatar
                        name={user.name}
                        image={user.image}
                        className="size-9"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {user.name}
                        </p>
                        <p className="truncate font-mono text-[0.7rem] text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <Separator className="my-1.5 bg-border/70" />

                    <div className="flex flex-col gap-1">
                      <Link
                        href="/profile"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                      >
                        <UserIcon className="size-4 text-muted-foreground" />
                        Profile
                      </Link>

                      <button
                        type="button"
                        disabled={isSigningOut}
                        onClick={handleSignOut}
                        className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-60"
                      >
                        {isSigningOut ? (
                          <Loader2Icon className="size-4 animate-spin" />
                        ) : (
                          <LogOutIcon className="size-4" />
                        )}
                        {isSigningOut ? "Signing out..." : "Sign out"}
                      </button>
                    </div>
                  </PopoverContent>
                </Popover>
              ) : (
                <>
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
                </>
              )}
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

                {user && (
                  <div className="mt-4 flex items-center gap-3 rounded-lg border border-border/70 bg-muted/40 p-3">
                    <UserAvatar
                      name={user.name}
                      image={user.image}
                      className="size-9"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {user.name}
                      </p>
                      <p className="truncate font-mono text-[0.7rem] text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-5 flex flex-col gap-1">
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

                <div className="mt-4 flex flex-col gap-2 border-t border-border/70 pt-5">
                  {user ? (
                    <>
                      <Link
                        href="/profile"
                        onClick={() => setMobileOpen(false)}
                        className="w-full"
                      >
                        <Button variant="outline" className="w-full rounded-md">
                          <UserIcon className="size-4" />
                          Profile
                        </Button>
                      </Link>
                      <Button
                        variant="destructive"
                        disabled={isSigningOut}
                        onClick={handleSignOut}
                        className="w-full rounded-md"
                      >
                        {isSigningOut ? (
                          <Loader2Icon className="size-4 animate-spin" />
                        ) : (
                          <LogOutIcon className="size-4" />
                        )}
                        {isSigningOut ? "Signing out..." : "Sign out"}
                      </Button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/sign-in"
                        onClick={() => setMobileOpen(false)}
                        className="w-full"
                      >
                        <Button variant="outline" className="w-full rounded-md">
                          Sign in
                        </Button>
                      </Link>
                      <Link
                        href="/sign-up"
                        onClick={() => setMobileOpen(false)}
                        className="w-full"
                      >
                        <Button className="w-full rounded-md">
                          Get started
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.header>
    </MotionConfig>
  )
}