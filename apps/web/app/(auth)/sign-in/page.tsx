"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
import { toast } from "sonner"
import {
  AlertCircleIcon,
  ArrowRightIcon,
  EyeIcon,
  EyeOffIcon,
  Loader2Icon,
  ShieldCheckIcon,
  TrainFrontIcon,
} from "lucide-react"

import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import heroRail from "@/assets/images/hero-rail.png"

export default function SignInPage() {
  const router = useRouter()
  const { data: session, isPending: isSessionPending } = authClient.useSession()

  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [showPassword, setShowPassword] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  React.useEffect(() => {
    if (!isSessionPending && session) {
      router.replace("/dashboard")
    }
  }, [session, isSessionPending, router])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (!email.trim() || !password) {
      const msg = "Please enter your email and password."
      setError(msg)
      toast.error(msg)
      return
    }

    setIsSubmitting(true)

    const { error: signInError } = await authClient.signIn.email({
      email: email.trim(),
      password,
      callbackURL: "/dashboard",
    })

    if (signInError) {
      const msg = signInError.message ?? "Invalid email or password."
      setError(msg)
      toast.error("Sign-in failed", { description: msg })
      setIsSubmitting(false)
      return
    }

    toast.success("Welcome back", {
      description: "Signed in successfully. Redirecting to your dashboard...",
    })
    router.push("/dashboard")
  }

  async function handleGoogleSignIn() {
    setError(null)
    const { error: socialError } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    })

    if (socialError) {
      const msg = socialError.message ?? "Could not sign in with Google."
      setError(msg)
      toast.error("Google sign-in failed", { description: msg })
    }
  }

  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-background px-4 py-10 sm:px-6">
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl dark:bg-primary/15"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={cn("relative flex w-full max-w-4xl flex-col gap-6")}
      >
        <Card className="overflow-hidden rounded-lg border border-border/80 bg-card p-0 shadow-[0_30px_70px_-42px_rgba(4,40,30,0.45)] dark:shadow-black/50">
          <div className="h-1 w-full bg-primary" aria-hidden="true" />

          <CardContent className="grid p-0 md:grid-cols-2">
            <form onSubmit={handleSubmit} className="p-6 md:p-8">
              <FieldGroup>
                <div className="flex flex-col items-center gap-2 text-center">
                  <Link
                    href="/"
                    className="mb-1 inline-flex items-center gap-2 focus-visible:outline-none"
                  >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
                      <TrainFrontIcon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="text-base font-semibold tracking-tight text-foreground">
                      Railway<span className="text-primary">GO</span>
                    </span>
                  </Link>
                  <h1 className="text-2xl font-bold tracking-tight">
                    Welcome back
                  </h1>
                  <p className="text-sm text-balance text-muted-foreground">
                    Sign in to your RailwayGO account
                  </p>
                </div>

                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isSubmitting}
                    className="h-11 rounded-md"
                    required
                  />
                </Field>

                <Field>
                  <div className="flex items-center">
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Link
                      href="/forgot-password"
                      className="ml-auto text-xs text-muted-foreground underline-offset-2 hover:text-primary hover:underline"
                    >
                      Forgot your password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isSubmitting}
                      className="h-11 rounded-md pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOffIcon className="size-4" />
                      ) : (
                        <EyeIcon className="size-4" />
                      )}
                    </button>
                  </div>
                </Field>

                <AnimatePresence mode="wait">
                  {error && (
                    <motion.div
                      key={error}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      role="alert"
                      className="flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-xs text-destructive"
                    >
                      <AlertCircleIcon className="mt-0.5 size-4 shrink-0" />
                      <span>{error}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Field>
                  <motion.div whileTap={{ scale: 0.99 }}>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="group h-11 w-full rounded-md text-sm font-semibold shadow-sm"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2Icon className="size-4 animate-spin" />
                          Signing in...
                        </>
                      ) : (
                        <>
                          Sign in
                          <ArrowRightIcon
                            className="ml-auto size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </Button>
                  </motion.div>
                </Field>

                <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                  Or continue with
                </FieldSeparator>

                <Field>
                  <Button
                    variant="outline"
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={isSubmitting}
                    className="h-11 w-full rounded-md"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="size-4"
                      aria-hidden="true"
                    >
                      <path
                        d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                        fill="currentColor"
                      />
                    </svg>
                    Continue with Google
                  </Button>
                </Field>

                <FieldDescription className="text-center">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/sign-up"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Sign up
                  </Link>
                </FieldDescription>
              </FieldGroup>
            </form>

            {/* Right Visual Panel */}
            <div className="relative hidden bg-muted md:block">
              <Image
                src={heroRail}
                alt="RailwayGO express train"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                placeholder="blur"
                className="object-cover dark:brightness-[0.45]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/35 to-transparent dark:from-card/95 dark:via-card/45"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/80 px-3 py-1 font-mono text-[0.65rem] tracking-[0.14em] text-foreground uppercase backdrop-blur">
                  <ShieldCheckIcon className="size-3.5 text-primary" />
                  Verified Booking Access
                </span>
                <p className="mt-3 text-sm font-medium text-foreground">
                  Manage your journeys, seat selections, and payment status from
                  one dashboard.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <FieldDescription className="px-6 text-center text-xs">
          By clicking continue, you agree to our{" "}
          <Link href="/terms" className="underline underline-offset-4">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </FieldDescription>
      </motion.div>
    </div>
  )
}