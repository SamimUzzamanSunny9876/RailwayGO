import Link from "next/link"

const cn = (...classes: Array<string | undefined>) =>
  classes.filter(Boolean).join(" ")

export function Brand({
  className,
  onClick,
}: {
  className?: string
  onClick?: () => void
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="RailwayGO — home"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
    >
      <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5">
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 18c0-3.3 2.2-5 5-5s5-1.7 5-5"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="6" cy="18" r="1.85" fill="currentColor" />
          <circle cx="16" cy="8" r="1.85" fill="currentColor" />
        </svg>
      </span>
      <span className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-foreground">
        Railway<span className="text-primary">GO</span>
      </span>
    </Link>
  )
}
