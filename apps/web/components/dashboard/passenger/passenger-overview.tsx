"use client"

import * as React from "react"
import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react"
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  KeyRoundIcon,
  Loader2Icon,
  LockIcon,
  SearchIcon,
  ShieldCheckIcon,
  TicketIcon,
  TrainFrontIcon,
  UserRoundIcon,
} from "lucide-react"

import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { getInitials } from "@/components/dashboard/passenger/passenger-nav"
import {
  bookingFilters,
  sampleBookings,
  type BookingFilter,
  type SampleBooking,
} from "@/components/dashboard/passenger/bookings-data"

import heroViaduct from "@/assets/images/hero-viaduct.jpeg"
import tileSignal from "@/assets/images/tile-signal.jpeg"
import tileStation from "@/assets/images/tile-station.jpeg"
import tileTunnel from "@/assets/images/tile-tunnel.jpeg"

type PassengerUser = {
  name?: string | null
  email?: string | null
}

const sectionReveal: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

const listReveal: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}

const rowReveal: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
  },
}

function scrollToSection(id: string) {
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  document.getElementById(id)?.scrollIntoView({
    behavior: reduce ? "auto" : "smooth",
    block: "start",
  })
}

function Meta({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-[0.55rem] font-medium tracking-[0.14em] text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm font-medium text-foreground">{value}</dd>
    </div>
  )
}

function NextJourneyCard({
  booking,
  onView,
}: {
  booking?: SampleBooking
  onView: (booking: SampleBooking) => void
}) {
  const reduce = useReducedMotion() ?? false

  if (!booking) {
    return (
      <Card className="justify-center rounded-lg border-dashed border-border/80 bg-card/60">
        <CardContent className="flex flex-col items-center px-6 py-12 text-center">
          <span className="flex size-11 items-center justify-center rounded-full border border-border bg-muted/50 text-muted-foreground">
            <TicketIcon className="size-5" aria-hidden="true" />
          </span>
          <h3 className="mt-3 text-sm font-semibold text-foreground">
            No upcoming journeys
          </h3>
          <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
            When you book a trip it will appear here. Search trains to get
            started.
          </p>
          <Link href="/#search" className="mt-4 block">
            <Button size="sm" className="rounded-md">
              <SearchIcon className="size-3.5" aria-hidden="true" />
              Search trains
            </Button>
          </Link>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="relative gap-0 overflow-hidden rounded-lg border border-border/80 bg-card p-0 shadow-[0_30px_70px_-52px_rgba(4,40,30,0.6)] ring-0 dark:shadow-black/45">
      <div className="relative h-36 sm:h-44">
        <Image
          src={heroViaduct}
          alt=""
          fill
          sizes="(min-width: 1280px) 640px, (min-width: 640px) 90vw, 100vw"
          placeholder="blur"
          className="object-cover object-[center_58%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-2.5 py-1 font-mono text-[0.58rem] font-medium tracking-[0.16em] text-white uppercase backdrop-blur-sm">
            <span
              className="size-1.5 rounded-full bg-primary"
              aria-hidden="true"
            />
            Next journey
          </span>
          <span className="rounded-md bg-white/92 px-2.5 py-1 font-mono text-[0.62rem] font-medium text-neutral-900 shadow-sm">
            {booking.date} {booking.year}
          </span>
        </div>
        <p className="absolute bottom-3 left-4 font-mono text-[0.62rem] tracking-[0.1em] text-white/75 uppercase">
          Departs {booking.depart}
        </p>
      </div>

      <div className="px-5 pt-5 sm:px-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-4">
          <div className="min-w-0">
            <p className="font-mono text-[0.55rem] tracking-[0.14em] text-muted-foreground uppercase">
              From
            </p>
            <p className="mt-0.5 truncate text-lg font-semibold tracking-tight text-foreground sm:text-2xl">
              {booking.origin}
            </p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              {booking.depart}
            </p>
          </div>

          <div className="relative flex w-20 items-center justify-center sm:w-32">
            <motion.span
              aria-hidden="true"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.25, ease: "easeOut" }}
              className="absolute inset-x-0 top-1/2 h-px origin-left border-t border-dashed border-border"
            />
            <motion.span
              initial={reduce ? false : { scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.3,
                type: "spring",
                stiffness: 320,
                damping: 22,
              }}
              className="relative z-10 flex size-8 items-center justify-center rounded-full border border-border bg-card text-primary shadow-xs"
            >
              <TrainFrontIcon className="size-4" aria-hidden="true" />
            </motion.span>
          </div>

          <div className="min-w-0 text-right">
            <p className="font-mono text-[0.55rem] tracking-[0.14em] text-muted-foreground uppercase">
              To
            </p>
            <p className="mt-0.5 truncate text-lg font-semibold tracking-tight text-foreground sm:text-2xl">
              {booking.destination}
            </p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              {booking.arrive}
            </p>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 rounded-md border border-border/70 bg-muted/30 p-3 sm:grid-cols-4">
          <Meta label="Coach" value={booking.coach} />
          <Meta label="Seat" value={booking.seat} />
          <Meta label="Passengers" value={booking.passengers} />
          <Meta label="Class" value={booking.travelClass} />
        </dl>
      </div>

      <div className="relative mt-5 border-t border-dashed border-border/80">
        <span
          aria-hidden="true"
          className="absolute -top-2 -left-2 size-4 rounded-full bg-background"
        />
        <span
          aria-hidden="true"
          className="absolute -top-2 -right-2 size-4 rounded-full bg-background"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 bg-muted/20 px-5 py-4 sm:px-6">
          <div>
            <p className="font-mono text-[0.55rem] tracking-[0.14em] text-muted-foreground uppercase">
              Booking reference
            </p>
            <p className="mt-0.5 font-mono text-sm font-medium tracking-[0.08em] text-foreground">
              {booking.reference}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="outline" className="h-5 bg-background/60">
              Sample
            </Badge>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onView(booking)}
              className="rounded-md bg-background"
            >
              View details
              <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}

const quickActionClass =
  "group flex w-full items-center gap-3 rounded-md border border-transparent p-2 text-left transition-colors hover:border-border/70 hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"

function QuickActionBody({
  image,
  title,
  description,
}: {
  image: StaticImageData
  title: string
  description: string
}) {
  return (
    <>
      <Image
        src={image}
        alt=""
        width={44}
        height={44}
        sizes="44px"
        className="size-11 shrink-0 rounded-md border border-border/60 object-cover"
      />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-foreground">
          {title}
        </span>
        <span className="block text-xs text-muted-foreground">
          {description}
        </span>
      </span>
      <ArrowUpRightIcon
        className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </>
  )
}

function QuickActionsCard() {
  return (
    <Card className="rounded-lg border-border/80 shadow-xs">
      <CardHeader>
        <CardTitle>Quick actions</CardTitle>
        <CardDescription>Common passenger tasks.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-1">
        <Link href="/#search" className={quickActionClass}>
          <QuickActionBody
            image={tileStation}
            title="Search trains"
            description="Start a new journey"
          />
        </Link>

        <button
          type="button"
          onClick={() => scrollToSection("bookings")}
          className={quickActionClass}
        >
          <QuickActionBody
            image={tileSignal}
            title="My bookings"
            description="Upcoming and past trips"
          />
        </button>

        <button
          type="button"
          onClick={() => scrollToSection("lookup")}
          className={quickActionClass}
        >
          <QuickActionBody
            image={tileTunnel}
            title="Guest lookup"
            description="Find a guest booking"
          />
        </button>
      </CardContent>
    </Card>
  )
}

function AccountCard({
  user,
  isPending,
}: {
  user?: PassengerUser | null
  isPending: boolean
}) {
  return (
    <Card className="rounded-lg border-border/80 shadow-xs">
      <CardHeader>
        <CardTitle>Account</CardTitle>
        <CardDescription>Passenger details.</CardDescription>
        <CardAction>
          <Badge variant="outline">Passenger</Badge>
        </CardAction>
      </CardHeader>

      <CardContent>
        {isPending ? (
          <div className="flex items-center gap-3" aria-hidden="true">
            <span className="size-11 animate-pulse rounded-full bg-muted" />
            <div className="flex-1 space-y-2">
              <span className="block h-3 w-28 animate-pulse rounded bg-muted" />
              <span className="block h-2.5 w-36 animate-pulse rounded bg-muted/70" />
            </div>
          </div>
        ) : user ? (
          <>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/12 font-mono text-xs font-semibold text-primary ring-1 ring-primary/25"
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

            <div className="mt-4 flex items-center gap-2 rounded-md border border-border/70 bg-muted/30 px-2.5 py-2 text-xs text-muted-foreground">
              <ShieldCheckIcon
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              Session active on this device
            </div>
          </>
        ) : (
          <div className="rounded-md border border-dashed border-border/80 bg-muted/20 p-4 text-center">
            <p className="text-sm font-medium text-foreground">
              You&rsquo;re not signed in
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Sign in to keep bookings with your account.
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <Link href="/sign-in">
                <Button size="sm" className="w-full rounded-md">
                  Sign in
                </Button>
              </Link>
              <Link href="/sign-up">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full rounded-md"
                >
                  Create account
                </Button>
              </Link>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function BookingRow({
  booking,
  onView,
}: {
  booking: SampleBooking
  onView: (booking: SampleBooking) => void
}) {
  return (
    <motion.li
      variants={rowReveal}
      className="group relative overflow-hidden rounded-lg border border-border/80 bg-card shadow-xs transition-colors hover:border-primary/25"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-0.5 bg-primary opacity-0 transition-opacity group-hover:opacity-100"
      />
      <div className="flex items-center gap-3 p-4 sm:gap-4">
        <span
          aria-hidden="true"
          className="hidden size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary sm:flex"
        >
          <TrainFrontIcon className="size-4" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="truncate text-sm font-semibold text-foreground">
              {booking.origin}
              <span className="mx-1.5 text-muted-foreground">→</span>
              {booking.destination}
            </p>
            <Badge variant="outline" className="h-4.5 px-1.5 text-[0.58rem]">
              {booking.state === "past" ? "Past sample" : "Sample"}
            </Badge>
          </div>
          <p className="mt-1 truncate font-mono text-[0.66rem] text-muted-foreground">
            {booking.date} {booking.year} · {booking.depart}–{booking.arrive} ·
            Coach {booking.coach} / Seat {booking.seat}
          </p>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => onView(booking)}
          className="shrink-0 rounded-md text-xs"
        >
          <span className="hidden sm:inline">Details</span>
          <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
          <span className="sr-only sm:hidden">View booking details</span>
        </Button>
      </div>
    </motion.li>
  )
}

function EmptyBookings({
  filter,
  onReset,
}: {
  filter: BookingFilter
  onReset: () => void
}) {
  const isCancelled = filter === "cancelled"

  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border/80 bg-card/50 px-6 py-12 text-center">
      <span className="flex size-11 items-center justify-center rounded-full border border-border bg-muted/50 text-muted-foreground">
        <TicketIcon className="size-5" aria-hidden="true" />
      </span>
      <h3 className="mt-3 text-sm font-semibold text-foreground">
        {isCancelled ? "No cancelled bookings" : "No bookings here yet"}
      </h3>
      <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
        {isCancelled
          ? "Cancellation isn’t connected in this preview yet. When it is, cancelled trips will appear here."
          : "Bookings in this state will appear here once live records are connected."}
      </p>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onReset}
        className="mt-4 rounded-md"
      >
        Show upcoming trips
      </Button>
    </div>
  )
}

function BookingsSection({
  onView,
}: {
  onView: (booking: SampleBooking) => void
}) {
  const [filter, setFilter] = React.useState<BookingFilter>("upcoming")

  const counts = React.useMemo(
    () => ({
      upcoming: sampleBookings.filter((item) => item.state === "upcoming")
        .length,
      past: sampleBookings.filter((item) => item.state === "past").length,
      cancelled: sampleBookings.filter((item) => item.state === "cancelled")
        .length,
    }),
    []
  )

  const visible = sampleBookings.filter((item) => item.state === filter)

  return (
    <motion.section
      id="bookings"
      aria-labelledby="bookings-title"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      variants={sectionReveal}
      className="mt-8 scroll-mt-24"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[0.6rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
            Bookings
          </p>
          <h2
            id="bookings-title"
            className="mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            My bookings
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Sample trips until live bookings are connected.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter bookings"
          className="inline-flex w-fit rounded-md border border-border/80 bg-muted/40 p-1"
        >
          {bookingFilters.map((option) => {
            const isActive = filter === option.id

            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(option.id)}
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
                    layoutId="bookings-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-sm bg-card shadow-xs ring-1 ring-border/70"
                  />
                ) : null}
                <span className="relative z-10 flex items-center gap-1.5">
                  {option.label}
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 font-mono text-[0.58rem] leading-none",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {counts[option.id]}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div id="bookings-list" className="mt-4">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          {visible.length ? (
            <motion.ul
              variants={listReveal}
              initial="hidden"
              animate="show"
              className="space-y-2.5"
            >
              {visible.map((booking) => (
                <BookingRow
                  key={booking.id}
                  booking={booking}
                  onView={onView}
                />
              ))}
            </motion.ul>
          ) : (
            <EmptyBookings
              filter={filter}
              onReset={() => setFilter("upcoming")}
            />
          )}
        </motion.div>
      </div>
    </motion.section>
  )
}

function GuestLookupCard() {
  const [reference, setReference] = React.useState("")
  const [status, setStatus] = React.useState<
    "idle" | "pending" | "error" | "done"
  >("idle")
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
      setMessage("Enter the booking reference from your confirmation.")
      return
    }

    setStatus("pending")
    setMessage("")

    timer.current = setTimeout(() => {
      setStatus("done")
      setMessage(
        "Guest lookup isn’t connected in this preview yet. Reference checks will open once guest retrieval is finalised."
      )
    }, 700)
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionReveal}
    >
      <Card
        id="lookup"
        className="h-full scroll-mt-24 rounded-lg border-border/80 shadow-xs"
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <KeyRoundIcon className="size-4 text-primary" aria-hidden="true" />
            Find a guest booking
          </CardTitle>
          <CardDescription>
            Look up a booking you made without an account.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-busy={status === "pending"}
          >
            <label
              htmlFor="guest-reference"
              className="font-mono text-[0.6rem] font-medium tracking-[0.16em] text-muted-foreground uppercase"
            >
              Booking reference
            </label>

            <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
              <Input
                id="guest-reference"
                name="reference"
                value={reference}
                onChange={(event) => handleChange(event.target.value)}
                placeholder="Enter your booking reference"
                autoComplete="off"
                aria-invalid={status === "error"}
                aria-describedby="guest-reference-help"
                className="h-10 rounded-md"
              />
              <Button
                type="submit"
                disabled={status === "pending"}
                className="h-10 shrink-0 rounded-md"
              >
                {status === "pending" ? (
                  <>
                    <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
                    Checking…
                  </>
                ) : (
                  <>
                    <SearchIcon className="size-4" aria-hidden="true" />
                    Find booking
                  </>
                )}
              </Button>
            </div>

            <p
              id="guest-reference-help"
              className="mt-2 text-xs text-muted-foreground"
            >
              Enter the reference shown on your booking confirmation.
            </p>

            <div className="mt-3 min-h-4" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                {message ? (
                  <motion.p
                    key={message}
                    initial={{ opacity: 0, y: -3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 3 }}
                    transition={{ duration: 0.18 }}
                    className={cn(
                      "rounded-md border px-3 py-2 text-xs leading-relaxed",
                      status === "error"
                        ? "border-destructive/30 bg-destructive/5 text-destructive"
                        : "border-primary/25 bg-primary/5 text-foreground"
                    )}
                  >
                    {message}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </div>
          </form>
        </CardContent>

        <CardFooter className="gap-2 text-xs text-muted-foreground">
          <ShieldCheckIcon
            className="size-3.5 shrink-0 text-primary"
            aria-hidden="true"
          />
          Guest retrieval is still being finalised.
        </CardFooter>
      </Card>
    </motion.div>
  )
}

function ProfileCard() {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionReveal}
    >
      <Card
        id="profile"
        className="h-full scroll-mt-24 rounded-lg border-border/80 shadow-xs"
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserRoundIcon className="size-4 text-primary" aria-hidden="true" />
            Profile
          </CardTitle>
          <CardDescription>Your passenger details and preferences.</CardDescription>
          <CardAction>
            <Badge variant="outline">Later</Badge>
          </CardAction>
        </CardHeader>

        <CardContent>
          <div className="rounded-md border border-dashed border-border/80 bg-muted/20 p-4">
            <p className="text-sm font-medium text-foreground">
              Profile settings are planned
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Profile fields, registration details and account preferences are
              still being finalised. Editing will open in a later release.
            </p>
          </div>
        </CardContent>

        <CardFooter>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled
            className="w-full rounded-md"
          >
            <LockIcon className="size-3.5" aria-hidden="true" />
            Edit profile
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

function DetailRow({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="text-right text-sm font-medium text-foreground">
        {children}
      </dd>
    </div>
  )
}

function BookingDetailSheet({
  booking,
  onClose,
}: {
  booking: SampleBooking | null
  onClose: () => void
}) {
  return (
    <Sheet open={Boolean(booking)} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full gap-0 border-l border-border/80 bg-card p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border/70 px-5 py-4 text-left">
          <SheetTitle className="flex items-center gap-2">
            <TicketIcon className="size-4 text-primary" aria-hidden="true" />
            Booking details
          </SheetTitle>
          <SheetDescription>
            Sample booking preview — not a live record.
          </SheetDescription>
        </SheetHeader>

        {booking ? (
          <div className="flex-1 overflow-y-auto px-5 py-5">
            <div className="rounded-lg border border-border/80 bg-muted/30 p-4">
              <div className="flex items-center gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[0.55rem] tracking-[0.14em] text-muted-foreground uppercase">
                    From
                  </p>
                  <p className="mt-0.5 truncate text-base font-semibold text-foreground">
                    {booking.origin}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {booking.depart}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="h-px flex-1 border-t border-dashed border-border"
                />

                <div className="min-w-0 text-right">
                  <p className="font-mono text-[0.55rem] tracking-[0.14em] text-muted-foreground uppercase">
                    To
                  </p>
                  <p className="mt-0.5 truncate text-base font-semibold text-foreground">
                    {booking.destination}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {booking.arrive}
                  </p>
                </div>
              </div>

              <p className="mt-3 border-t border-border/70 pt-3 font-mono text-[0.66rem] text-muted-foreground">
                {booking.date} {booking.year} · Coach {booking.coach} / Seat{" "}
                {booking.seat}
              </p>
            </div>

            <dl className="mt-5 space-y-3">
              <DetailRow label="Reference">
                <span className="font-mono">{booking.reference}</span>
              </DetailRow>
              <DetailRow label="Passengers">{booking.passengers}</DetailRow>
              <DetailRow label="Travel class">{booking.travelClass}</DetailRow>
              <DetailRow label="Coach / seat">
                {booking.coach} / {booking.seat}
              </DetailRow>
            </dl>

            <div className="mt-5 rounded-md border border-border/80 bg-muted/20 p-4">
              <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                <LockIcon className="size-4 text-primary" aria-hidden="true" />
                Cancellation
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Cancelling a booking isn’t connected in this preview. Eligibility
                and effects are still being finalised.
              </p>
            </div>

            <div className="mt-5 flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1 rounded-md"
              >
                Close
              </Button>
              <Link href="/#search" className="flex-1">
                <Button className="w-full rounded-md">
                  Search trains
                  <ArrowRightIcon className="size-3.5" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}

export function PassengerOverview() {
  const { data: session, isPending } = authClient.useSession()
  const [selected, setSelected] = React.useState<SampleBooking | null>(null)

  const firstName = session?.user?.name?.trim().split(/\s+/)[0]
  const nextJourney = sampleBookings.find((item) => item.state === "upcoming")

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <motion.section
        id="overview"
        aria-labelledby="overview-title"
        initial="hidden"
        animate="show"
        variants={sectionReveal}
        className="scroll-mt-24"
      >
        <p className="flex items-center gap-2 font-mono text-[0.62rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          Passenger account
        </p>

        <h1
          id="overview-title"
          className="mt-3 text-[clamp(1.85rem,4.4vw,2.7rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-foreground"
        >
          {firstName ? `Welcome back, ${firstName}` : "Welcome back"}
          <span className="text-primary">.</span>
        </h1>

        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
          Your journeys, references and travel tools in one place.
        </p>

        <div className="mt-6 flex gap-3 rounded-lg border border-primary/25 bg-primary/[0.05] px-4 py-3">
          <ShieldCheckIcon
            className="mt-0.5 size-4 shrink-0 text-primary"
            aria-hidden="true"
          />
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-medium text-foreground">Frontend preview.</span>{" "}
            Bookings and details on this page are sample content — live
            passenger data isn&rsquo;t connected yet.
          </p>
        </div>

        <div className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
          <NextJourneyCard booking={nextJourney} onView={setSelected} />

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-1">
            <QuickActionsCard />
            <AccountCard user={session?.user} isPending={isPending} />
          </div>
        </div>
      </motion.section>

      <BookingsSection onView={setSelected} />

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <GuestLookupCard />
        <ProfileCard />
      </div>

      <footer className="mt-10 flex flex-col gap-2 border-t border-border/70 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          RailwayGO passenger workspace · frontend preview
        </p>
        <div className="flex items-center gap-4">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <Link
            href="/sign-out"
            className="transition-colors hover:text-foreground"
          >
            Sign out
          </Link>
        </div>
      </footer>

      <BookingDetailSheet
        booking={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  )
}
