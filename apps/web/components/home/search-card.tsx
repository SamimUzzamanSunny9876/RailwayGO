"use client"

import * as React from "react"
import Image from "next/image"
import { format } from "date-fns"
import {
  ArrowLeftRightIcon,
  ArrowRightIcon,
  CalendarDaysIcon,
  ChevronDownIcon,
  SearchIcon,
  ShieldCheckIcon,
  TicketIcon,
} from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { Button } from "../ui/button"
import { Calendar } from "../ui/calendar"
import { Card } from "../ui/card"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"
import { cn } from "../../lib/utils"

import cardBanner from "../../assets/images/hero-viaduct.jpeg"

export interface PresetRoute {
  origin: string
  destination: string
  id: number
}

const stations = [
  { value: "dhaka", label: "Dhaka" },
  { value: "chattogram", label: "Chattogram" },
  { value: "sylhet", label: "Sylhet" },
  { value: "rajshahi", label: "Rajshahi" },
  { value: "khulna", label: "Khulna" },
  { value: "coxs-bazar", label: "Cox's Bazar" },
  { value: "mymensingh", label: "Mymensingh" },
  { value: "rangpur", label: "Rangpur" },
] as const

const passengerOptions = Array.from({ length: 6 }, (_, index) => {
  const count = index + 1
  return {
    value: String(count),
    label: count === 1 ? "1 passenger" : `${count} passengers`,
  }
})

const classOptions = [
  { value: "any", label: "Any class" },
  { value: "ac-berth", label: "AC Berth" },
  { value: "ac-seat", label: "AC Seat" },
  { value: "snigdha", label: "Snigdha" },
  { value: "shovan", label: "Shovan" },
] as const

const fieldTrigger =
  "mt-0.5 h-auto w-full rounded-none border-0 bg-transparent p-0 text-[0.95rem] font-medium shadow-none focus-visible:ring-0 dark:bg-transparent [&_svg]:text-primary"

function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="font-mono text-[0.65rem] leading-none font-medium tracking-[0.16em] text-muted-foreground uppercase"
    >
      {children}
    </label>
  )
}

export function SearchCard({ presetRoute }: { presetRoute?: PresetRoute }) {
  const [origin, setOrigin] = React.useState(presetRoute?.origin ?? "")
  const [destination, setDestination] = React.useState(
    presetRoute?.destination ?? ""
  )
  const [date, setDate] = React.useState<Date | undefined>(undefined)
  const [passengers, setPassengers] = React.useState("1")
  const [travelClass, setTravelClass] = React.useState("any")
  const [swapTurns, setSwapTurns] = React.useState(0)
  const [status, setStatus] = React.useState("")
  const [prevPreset, setPrevPreset] = React.useState(presetRoute)

  if (presetRoute !== prevPreset) {
    setPrevPreset(presetRoute)
    if (presetRoute) {
      setOrigin(presetRoute.origin)
      setDestination(presetRoute.destination)
      setStatus("")
    }
  }
  function swapStations() {
    setOrigin(destination)
    setDestination(origin)
    setSwapTurns((turns) => turns + 1)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!origin || !destination) {
      setStatus("Choose an origin and a destination to search.")
      return
    }

    if (origin === destination) {
      setStatus("Origin and destination must be different.")
      return
    }

    setStatus("Preview only — live search results aren’t connected yet.")
  }

  return (
    <Card
      id="search"
      className="group/card relative scroll-mt-24 gap-0 overflow-hidden rounded-xl border border-border/80 bg-card p-0 py-0 shadow-[0_36px_80px_-44px_rgba(4,40,30,0.65)] ring-0 dark:shadow-black/60"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      />

      <div className="relative h-36 overflow-hidden sm:h-40">
        <Image
          src={cardBanner}
          alt="Express train crossing a moonlit viaduct"
          fill
          priority
          sizes="(min-width: 1024px) 560px, 100vw"
          placeholder="blur"
          className="object-cover object-center transition-transform duration-1000 ease-out group-hover/card:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-card via-card/45 to-black/15"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-5 pb-3 sm:px-6">
          <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] font-medium tracking-[0.18em] text-foreground/90 uppercase">
            <TicketIcon className="size-3.5 text-primary" aria-hidden="true" />
            Find a train
          </span>
          <span className="rounded-full border border-border/70 bg-background/75 px-2.5 py-0.5 font-mono text-[0.62rem] font-medium tracking-[0.14em] text-muted-foreground uppercase backdrop-blur-md">
            One way
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-5 sm:p-6">
        <div className="relative rounded-lg border border-input bg-background transition-[border-color,box-shadow] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30">
          <div className="grid sm:grid-cols-2">
            <div className="border-b border-dashed border-border/80 px-3.5 pt-2.5 pb-2 sm:border-r sm:border-b-0">
              <FieldLabel htmlFor="origin">From</FieldLabel>
              <Select
                items={stations}
                value={origin}
                onValueChange={(value) => setOrigin(value ?? "")}
              >
                <SelectTrigger
                  id="origin"
                  aria-label="Origin station"
                  className={fieldTrigger}
                >
                  <SelectValue placeholder="Select origin" />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false} sideOffset={6}>
                  {stations.map((station) => (
                    <SelectItem key={station.value} value={station.value}>
                      {station.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="px-3.5 pt-2.5 pb-2 sm:pl-6">
              <FieldLabel htmlFor="destination">To</FieldLabel>
              <Select
                items={stations}
                value={destination}
                onValueChange={(value) => setDestination(value ?? "")}
              >
                <SelectTrigger
                  id="destination"
                  aria-label="Destination station"
                  className={fieldTrigger}
                >
                  <SelectValue placeholder="Select destination" />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false} sideOffset={6}>
                  {stations.map((station) => (
                    <SelectItem key={station.value} value={station.value}>
                      {station.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <motion.button
            type="button"
            onClick={swapStations}
            aria-label="Swap origin and destination"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className={cn(
              "absolute top-1/2 right-3 z-10 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition-colors",
              "hover:border-primary/40 hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
              "sm:right-auto sm:left-1/2 sm:-translate-x-1/2"
            )}
          >
            <motion.span
              animate={{ rotate: swapTurns * 180 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="flex items-center justify-center"
            >
              <ArrowLeftRightIcon className="size-4" aria-hidden="true" />
            </motion.span>
          </motion.button>
        </div>

        <div className="mt-3">
          <Popover>
            <PopoverTrigger
              render={
                <button
                  type="button"
                  id="travel-date"
                  className="flex h-11 w-full items-center justify-between gap-2 rounded-lg border border-input bg-background px-3 text-left text-sm text-foreground transition-colors outline-none hover:border-primary/40 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
                />
              }
            >
              <span className="flex min-w-0 items-center gap-2">
                <CalendarDaysIcon
                  className="size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className={cn("truncate", !date && "text-muted-foreground")}>
                  {date ? format(date, "EEE d MMM yyyy") : "Select travel date"}
                </span>
              </span>
              <ChevronDownIcon
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
            </PopoverTrigger>
            <PopoverContent align="start" className="w-auto p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={{ before: new Date() }}
                autoFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <FieldLabel htmlFor="passengers">Passengers</FieldLabel>
            <Select
              items={passengerOptions}
              value={passengers}
              onValueChange={(value) => setPassengers(value ?? "1")}
            >
              <SelectTrigger
                id="passengers"
                aria-label="Passengers"
                className="h-11 w-full rounded-lg px-3 text-sm"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false} sideOffset={6}>
                {passengerOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <FieldLabel htmlFor="class">Class</FieldLabel>
            <Select
              items={classOptions}
              value={travelClass}
              onValueChange={(value) => setTravelClass(value ?? "any")}
            >
              <SelectTrigger
                id="class"
                aria-label="Travel class"
                className="h-11 w-full rounded-lg px-3 text-sm"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false} sideOffset={6}>
                {classOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          className="group relative mt-4 h-11 w-full overflow-hidden rounded-lg text-sm font-semibold shadow-sm transition-transform active:translate-y-px"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-primary-foreground/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />
          <SearchIcon className="size-4" aria-hidden="true" />
          Search trains
          <span className="ml-auto flex size-5 items-center justify-center rounded-full bg-primary-foreground/15">
            <ArrowRightIcon
              className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </Button>

        <p
          role="status"
          aria-live="polite"
          className="mt-2 min-h-4 text-xs leading-relaxed text-muted-foreground"
        >
          <AnimatePresence mode="wait" initial={false}>
            {status ? (
              <motion.span
                key={status}
                initial={{ opacity: 0, y: -3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 3 }}
                transition={{ duration: 0.18 }}
                className="block text-foreground"
              >
                {status}
              </motion.span>
            ) : null}
          </AnimatePresence>
        </p>

        <div className="mt-4 flex flex-col gap-2 border-t border-border/70 pt-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheckIcon
              className="size-3.5 text-primary"
              aria-hidden="true"
            />
            Secure payment via SSLCommerz
          </span>
          <span className="inline-flex items-center gap-1.5">
            <TicketIcon className="size-3.5 text-primary" aria-hidden="true" />
            Guest and account booking
          </span>
        </div>
      </form>
    </Card>
  )
}