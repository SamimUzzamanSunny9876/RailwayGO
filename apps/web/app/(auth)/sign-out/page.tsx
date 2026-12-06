"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "motion/react"
import { toast } from "sonner"
import {
  ArrowLeftIcon,
  Loader2Icon,
  LogOutIcon,
  ShieldCheckIcon,
  TrainFrontIcon,
} from "lucide-react"

import { authClient } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function SignOutPage() {
  const router = useRouter()
  const { data: session, isPending: isSessionPending } = authClient.useSession()
  const [isSigningOut, setIsSigningOut] = React.useState(false)

  async function handleSignOut() {
    setIsSigningOut(true)

    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Signed out", {
            description: "You have been securely signed out of RailwayGO.",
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
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-background px-4 py-10 sm:px-6">
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl dark:bg-primary/15"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md"
      >
        <Card className="overflow-hidden rounded-lg border border-border/80 bg-card p-0 shadow-[0_30px_70px_-42px_rgba(4,40,30,0.45)] dark:shadow-black/50">
          <div className="h-1 w-full bg-primary" aria-hidden="true" />

          <div className="p-6 sm:p-8">
            {/* Brand */}
            <div className="flex flex-col items-center text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-2 focus-visible:outline-none"
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
                  <TrainFrontIcon className="size-4.5" aria-hidden="true" />
                </span>
                <span className="text-base font-semibold tracking-tight text-foreground">
                  Railway<span className="text-primary">GO</span>
                </span>
              </Link>

              <div className="mt-6 flex size-12 items-center justify-center rounded-full border border-border bg-muted/60 text-primary">
                <LogOutIcon className="size-5" aria-hidden="true" />
              </div>

              <h1 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                Sign out of RailwayGO?
              </h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {isSessionPending
                  ? "Checking your active session..."
                  : session
                    ? "You will need to sign in again to access your bookings and dashboard."
                    : "You are already signed out."}
              </p>
            </div>

            {/* Active user summary */}
            {!isSessionPending && session?.user && (
              <div className="mt-6 rounded-md border border-border/80 bg-muted/40 px-4 py-3 text-center">
                <p className="text-sm font-medium text-foreground">
                  {session.user.name}
                </p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  {session.user.email}
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="mt-6 flex flex-col gap-2.5">
              {session ? (
                <>
                  <motion.div whileTap={{ scale: 0.99 }}>
                    <Button
                      type="button"
                      variant="destructive"
                      size="lg"
                      disabled={isSigningOut}
                      onClick={handleSignOut}
                      className="h-11 w-full rounded-md text-sm font-semibold shadow-sm"
                    >
                      {isSigningOut ? (
                        <>
                          <Loader2Icon className="size-4 animate-spin" />
                          Signing out...
                        </>
                      ) : (
                        <>
                          <LogOutIcon className="size-4" aria-hidden="true" />
                          Sign out
                        </>
                      )}
                    </Button>
                  </motion.div>

                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    disabled={isSigningOut}
                    onClick={() => router.back()}
                    className="h-11 w-full rounded-md text-sm"
                  >
                    <ArrowLeftIcon className="size-4" aria-hidden="true" />
                    Cancel
                  </Button>
                </>
              ) : !isSessionPending ? (
                <Button
                  size="lg"
                  className="h-11 w-full rounded-md text-sm font-semibold"
                  onClick={() => router.push("/sign-in")}
                >
                  Go to Sign In
                </Button>
              ) : null}
            </div>

            <div className="mt-6 flex items-center justify-center gap-1.5 border-t border-border/70 pt-4 text-xs text-muted-foreground">
              <ShieldCheckIcon className="size-3.5 text-primary" />
              <span>Your session will be cleared on this device</span>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}