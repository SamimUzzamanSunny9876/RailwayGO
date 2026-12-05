"use client"

import * as React from "react"
import Image from "next/image"
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react"

import { SearchCard } from "@/components/home/search-card"
import { cn } from "@/lib/utils"

import tileBridge from "@/assets/images/tile-bridge.png"
import tileTracks from "@/assets/images/tile-tracks.png"
import tileWindow from "@/assets/images/tile-window.png"

const journeySteps = ["Search", "Select", "Confirm"] as const

const ribbonTiles = [tileTracks, tileWindow, tileBridge]

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.06 },
  },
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
    transition: { delay: 0.16, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

function LiveBadge({ reduce }: { reduce: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/70 py-1.5 pr-3.5 pl-2.5 shadow-sm backdrop-blur">
      <span className="relative flex size-2 items-center justify-center">
        {reduce ? null : (
          <motion.span
            className="absolute inline-flex size-2 rounded-full bg-primary"
            animate={{ scale: [1, 2.3], opacity: [0.5, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        <span className="relative inline-flex size-2 rounded-full bg-primary" />
      </span>
      <span className="font-mono text-[0.68rem] font-medium tracking-[0.16em] text-foreground/80 uppercase">
        Intercity rail booking
      </span>
    </div>
  )
}

function JourneySpine({ reduce }: { reduce: boolean }) {
  return (
    <div className="inline-flex w-full max-w-md items-center rounded-md border border-border/70 bg-card/60 px-4 py-3 backdrop-blur-sm">
      {journeySteps.map((step, index) => (
        <React.Fragment key={step}>
          <span className="flex shrink-0 items-center gap-2">
            <motion.span
              className="relative flex size-2.5 items-center justify-center rounded-full border border-primary/40 bg-card"
              variants={{
                hidden: { scale: 0.4, opacity: 0 },
                show: {
                  scale: 1,
                  opacity: 1,
                  transition: { type: "spring", stiffness: 420, damping: 24 },
                },
              }}
            >
              <span
                className={cn(
                  "size-1 rounded-full",
                  index === 0 ? "bg-primary" : "bg-primary/45"
                )}
              />
            </motion.span>
            <span className="font-mono text-[0.7rem] tracking-[0.01em] text-muted-foreground">
              {step}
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
                  className="absolute top-1/2 size-1 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]"
                  animate={{ left: ["4%", "96%"], opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 3.6,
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
    <div className="relative mt-14 overflow-hidden border-y border-border/60 bg-muted/30 py-3">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent"
        aria-hidden="true"
      />

      <motion.div
        className="flex w-max gap-3"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={
          reduce
            ? undefined
            : { duration: 46, ease: "linear", repeat: Infinity }
        }
      >
        {tiles.map((src, index) => (
          <div
            key={index}
            className="group/tile relative h-28 w-44 shrink-0 overflow-hidden rounded-lg border border-border/60 sm:h-32 sm:w-52"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="220px"
              placeholder="blur"
              className="object-cover transition-transform duration-700 group-hover/tile:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-background/55 via-background/5 to-transparent"
              aria-hidden="true"
            />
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
        <div className="absolute -top-40 right-[-8%] size-[34rem] rounded-full bg-primary/10 blur-[100px] dark:bg-primary/15" />
        <div className="absolute top-24 left-[-12%] size-[26rem] rounded-full bg-primary/5 blur-[90px] dark:bg-primary/10" />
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
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })
  const railY = useTransform(scrollYProgress, [0, 1], [0, -64])
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 84])

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="hero"
        aria-labelledby="hero-title"
        className="relative isolate overflow-hidden"
      >
        <HeroBackdrop glowY={glowY} railY={railY} />

        <div className="mx-auto w-full max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14 lg:pt-20 lg:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 xl:gap-20">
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
                className="mt-5 text-[clamp(2.35rem,7vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance text-foreground"
              >
                The whole railway, on one clear line
                <span className="text-primary">.</span>
              </motion.h1>

              <motion.p
                variants={rise}
                className="mt-6 max-w-[46ch] text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]"
              >
                Search schedules, compare options and book your journey in a few
                clear steps. Everything you need stays in one place, from
                platform to platform.
              </motion.p>

              <motion.div id="journey" variants={rise} className="mt-8">
                <JourneySpine reduce={reduce} />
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
                className="absolute -inset-x-3 -top-4 bottom-6 -z-10 rounded-[1.75rem] bg-gradient-to-br from-primary/12 via-transparent to-primary/5 blur-xl"
              />
              <SearchCard />
            </motion.div>
          </div>
        </div>

        <PhotoRibbon />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-background to-transparent"
        />
      </section>
    </MotionConfig>
  )
}
