"use client"

import * as React from "react"
import Image, { type StaticImageData } from "next/image"
import { ArrowUpRightIcon, SparklesIcon } from "lucide-react"
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react"

import { SearchCard, type PresetRoute } from "@/components/home/search-card"
import { cn } from "@/lib/utils"

import heroRail from "@/assets/images/hero-rail.png"
import tileBridge from "@/assets/images/tile-bridge.png"
import tileSignal from "@/assets/images/tile-signal.jpeg"
import tileStation from "@/assets/images/tile-station.jpeg"
import tileTracks from "@/assets/images/tile-tracks.png"
import tileTunnel from "@/assets/images/tile-tunnel.jpeg"
import tileWindow from "@/assets/images/tile-window.png"

const journeySteps = [
  { num: "01", label: "Search" },
  { num: "02", label: "Select" },
  { num: "03", label: "Confirm" },
] as const

const popularRoutes = [
  { label: "Dhaka → Chattogram", origin: "dhaka", destination: "chattogram" },
  { label: "Dhaka → Sylhet", origin: "dhaka", destination: "sylhet" },
  { label: "Dhaka → Cox's Bazar", origin: "dhaka", destination: "coxs-bazar" },
  { label: "Dhaka → Rajshahi", origin: "dhaka", destination: "rajshahi" },
] as const

const ribbonTiles: { src: StaticImageData; title: string; tag: string }[] = [
  { src: tileStation, title: "Night Platform", tag: "01" },
  { src: tileBridge, title: "River Crossing", tag: "02" },
  { src: tileSignal, title: "Signal Line", tag: "03" },
  { src: tileTunnel, title: "Hill Tunnel", tag: "04" },
  { src: tileWindow, title: "Cabin View", tag: "05" },
  { src: heroRail, title: "Horizon Line", tag: "06" },
  { src: tileTracks, title: "Mainline", tag: "07" },
]

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
}

const createRouteId = () =>{
  return Date.now() ;
}


const rise: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

const cardRise: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: 0.14, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

function LiveBadge({ reduce }: { reduce: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/75 py-1.5 pr-3.5 pl-2.5 shadow-sm backdrop-blur-md">
      <span className="relative flex size-2 items-center justify-center">
        {reduce ? null : (
          <motion.span
            className="absolute inline-flex size-2 rounded-full bg-primary"
            animate={{ scale: [1, 2.4], opacity: [0.55, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        <span className="relative inline-flex size-2 rounded-full bg-primary" />
      </span>
      <span className="font-mono text-[0.68rem] font-medium tracking-[0.16em] text-foreground/85 uppercase">
        Intercity rail booking
      </span>
    </div>
  )
}

function JourneySpine({ reduce }: { reduce: boolean }) {
  return (
    <div className="inline-flex w-full max-w-md items-center rounded-lg border border-border/75 bg-card/65 px-4 py-3 shadow-xs backdrop-blur-md">
      {journeySteps.map((step, index) => (
        <React.Fragment key={step.label}>
          <span className="flex shrink-0 items-center gap-2">
            <motion.span
              className={cn(
                "relative flex size-5 items-center justify-center rounded-full border font-mono text-[0.6rem] font-semibold",
                index === 0
                  ? "border-primary/50 bg-primary/15 text-primary"
                  : "border-border/80 bg-background/70 text-muted-foreground"
              )}
              variants={{
                hidden: { scale: 0.5, opacity: 0 },
                show: {
                  scale: 1,
                  opacity: 1,
                  transition: { type: "spring", stiffness: 420, damping: 24 },
                },
              }}
            >
              {step.num}
            </motion.span>
            <span
              className={cn(
                "font-mono text-[0.72rem] tracking-[0.02em]",
                index === 0
                  ? "font-medium text-foreground"
                  : "text-muted-foreground"
              )}
            >
              {step.label}
            </span>
          </span>
          {index < journeySteps.length - 1 ? (
            <span className="relative mx-3 h-px flex-1" aria-hidden="true">
              <motion.span
                className="spine-rail absolute inset-0 origin-left"
                variants={{
                  hidden: { scaleX: 0 },
                  show: {
                    scaleX: 1,
                    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              />
              {reduce ? null : (
                <motion.span
                  className="absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]"
                  animate={{ left: ["4%", "96%"], opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "linear",
                    repeatDelay: 0.4,
                  }}
                />
              )}
            </span>
          ) : null}
        </React.Fragment>
      ))}
    </div>
  )
}

function PhotoRibbon() {
  const reduce = useReducedMotion()
  const tiles = [...ribbonTiles, ...ribbonTiles]

  return (
    <div className="relative mt-10 overflow-hidden border-y border-border/60 bg-muted/25 py-4 sm:mt-14">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background via-background/80 to-transparent sm:w-28"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background via-background/80 to-transparent sm:w-28"
        aria-hidden="true"
      />

      <motion.div
        className="flex w-max gap-3.5"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={
          reduce
            ? undefined
            : { duration: 58, ease: "linear", repeat: Infinity }
        }
      >
        {tiles.map((tile, index) => (
          <div
            key={`${tile.tag}-${index}`}
            className="group/tile relative h-32 w-52 shrink-0 overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm transition-colors duration-300 hover:border-primary/50 sm:h-36 sm:w-60"
          >
            <Image
              src={tile.src}
              alt={tile.title}
              fill
              sizes="(min-width: 640px) 240px, 208px"
              placeholder="blur"
              className="object-cover transition-transform duration-700 ease-out group-hover/tile:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/15 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-3 pb-2.5">
              <span className="text-xs font-medium tracking-tight text-foreground/90">
                {tile.title}
              </span>
              <span className="rounded-full border border-border/60 bg-background/65 px-1.5 py-0.5 font-mono text-[0.6rem] text-muted-foreground backdrop-blur-sm">
                {tile.tag}
              </span>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function HeroBackdrop({
  railY,
  glowY,
}: {
  railY: MotionValue<number>
  glowY: MotionValue<number>
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="transit-grid absolute inset-0 opacity-60 dark:opacity-40" />
      <motion.div style={{ y: glowY }} className="absolute inset-0">
        <div className="absolute -top-44 right-[-6%] size-[36rem] rounded-full bg-primary/12 blur-[110px] dark:bg-primary/18" />
        <div className="absolute top-28 left-[-10%] size-[28rem] rounded-full bg-primary/8 blur-[95px] dark:bg-primary/12" />
      </motion.div>

      <motion.svg
        viewBox="0 0 900 680"
        fill="none"
        style={{ y: railY }}
        className="absolute top-0 right-0 h-[560px] w-[720px] text-primary/25 sm:h-[680px] sm:w-[900px] dark:text-primary/30"
      >
        <motion.path
          d="M40 620C210 575 290 420 380 350S560 180 870 80"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="2 9"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.9, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
        />
        <motion.circle
          cx="208"
          cy="575"
          r="5"
          className="fill-card stroke-current"
          strokeWidth="1.5"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.7, type: "spring", stiffness: 300, damping: 18 }}
          style={{ transformOrigin: "208px 575px" }}
        />
        <motion.circle
          cx="380"
          cy="350"
          r="5"
          className="fill-card stroke-current"
          strokeWidth="1.5"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.95, type: "spring", stiffness: 300, damping: 18 }}
          style={{ transformOrigin: "380px 350px" }}
        />
        <motion.circle
          cx="640"
          cy="148"
          r="5"
          className="fill-card stroke-current"
          strokeWidth="1.5"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.2, type: "spring", stiffness: 300, damping: 18 }}
          style={{ transformOrigin: "640px 148px" }}
        />
        <circle cx="640" cy="148" r="1.6" className="fill-current" />
      </motion.svg>
    </div>
  )
}

export function HeroSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const reduce = useReducedMotion() ?? false
  const [presetRoute, setPresetRoute] = React.useState<PresetRoute | undefined>(
    undefined
  )

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })
  const railY = useTransform(scrollYProgress, [0, 1], [0, -64])
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 84])

  function handleQuickRoute(origin: string, destination: string) {
    setPresetRoute({ origin, destination, id: createRouteId() })
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="hero"
        aria-labelledby="hero-title"
        className="relative isolate overflow-hidden"
      >
        <HeroBackdrop glowY={glowY} railY={railY} />

        <div className="mx-auto w-full max-w-7xl px-5 pt-10 pb-14 sm:px-8 sm:pt-14 lg:pt-20 lg:pb-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14 xl:gap-20">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="max-w-xl"
            >
              <motion.div variants={rise}>
                <LiveBadge reduce={reduce} />
              </motion.div>

              <motion.h1
                id="hero-title"
                variants={rise}
                className="mt-5 text-[clamp(2.35rem,6.5vw,4.4rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-balance text-foreground"
              >
                The whole railway,{" "}
                <span className="bg-gradient-to-r from-primary via-primary/85 to-foreground bg-clip-text text-transparent">
                  on one clear line
                </span>
                <span className="text-primary">.</span>
              </motion.h1>

              <motion.p
                variants={rise}
                className="mt-5 max-w-[46ch] text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]"
              >
                Search schedules, compare classes, and book your journey in a
                few clear steps. Everything you need stays in one place, from
                platform to platform.
              </motion.p>

              <motion.div id="journey" variants={rise} className="mt-7">
                <JourneySpine reduce={reduce} />
              </motion.div>

              <motion.div variants={rise} className="mt-6">
                <div className="flex items-center gap-1.5 font-mono text-[0.65rem] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                  <SparklesIcon className="size-3 text-primary" aria-hidden="true" />
                  Popular corridors
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {popularRoutes.map((route) => {
                    const isActive =
                      presetRoute?.origin === route.origin &&
                      presetRoute?.destination === route.destination
                    return (
                      <button
                        key={route.label}
                        type="button"
                        onClick={() =>
                          handleQuickRoute(route.origin, route.destination)
                        }
                        className={cn(
                          "group inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                          isActive
                            ? "border-primary/60 bg-primary/12 text-foreground shadow-xs"
                            : "border-border/75 bg-card/60 text-muted-foreground hover:border-primary/40 hover:bg-card hover:text-foreground"
                        )}
                      >
                        {route.label}
                        <ArrowUpRightIcon
                          className="size-3 text-primary/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              variants={cardRise}
              initial="hidden"
              animate="show"
              className="relative w-full max-w-xl lg:max-w-none"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-x-4 -top-5 bottom-4 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/18 via-primary/5 to-transparent blur-2xl"
              />
              <SearchCard presetRoute={presetRoute} />
            </motion.div>
          </div>
        </div>

        <PhotoRibbon />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-background to-transparent"
        />
      </section>
    </MotionConfig>
  )
}