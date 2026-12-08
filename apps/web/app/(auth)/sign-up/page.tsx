"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CameraIcon,
  EyeIcon,
  EyeOffIcon,
  Loader2Icon,
  LockIcon,
  MailIcon,
  ShieldCheckIcon,
  TrainFrontIcon,
  UserIcon,
  XIcon,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function resizeImageToDataUrl(file: File, maxSize = 256): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Could not process image."));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export default function SignUpPage() {
  const router = useRouter();
  const { data: session, isPending: isSessionPending } = authClient.useSession();
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [image, setImage] = React.useState<string | null>(null);
  const [isProcessingImage, setIsProcessingImage] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (!isSessionPending && session) {
      router.replace("/dashboard");
    }
  }, [session, isSessionPending, router]);

  async function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file (PNG, JPG, WebP).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5MB.");
      return;
    }

    setIsProcessingImage(true);
    try {
      const dataUrl = await resizeImageToDataUrl(file, 256);
      setImage(dataUrl);
    } catch {
      toast.error("Could not process the selected image.");
    } finally {
      setIsProcessingImage(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  function handleRemoveImage() {
    setImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !password) {
      const msg = "Please fill in all required fields.";
      setError(msg);
      toast.error(msg);
      return;
    }

    if (password.length < 8) {
      const msg = "Password must be at least 8 characters long.";
      setError(msg);
      toast.error(msg);
      return;
    }

    setIsSubmitting(true);

    const { error: signUpError } = await authClient.signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
      ...(image ? { image } : {}),
      callbackURL: "/dashboard",
    });

    if (signUpError) {
      const msg =
        signUpError.message ?? "Could not create your account. Try again.";
      setError(msg);
      toast.error("Sign-up failed", { description: msg });
      setIsSubmitting(false);
      return;
    }

    toast.success("Account created", {
      description: "Welcome to RailwayGO. Redirecting to your dashboard...",
    });
    router.push("/dashboard");
  }

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-background px-4 py-10 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl dark:bg-primary/15"
      />

      <div className="relative grid w-full max-w-5xl items-center gap-10 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:col-span-5 lg:block"
        >
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
              <TrainFrontIcon className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-lg font-semibold tracking-tight text-foreground">
                Railway<span className="text-primary">GO</span>
              </p>
              <p className="font-mono text-[0.65rem] tracking-[0.16em] text-muted-foreground uppercase">
                Passenger Account
              </p>
            </div>
          </Link>

          <h1 className="mt-8 text-3xl font-semibold tracking-tight text-foreground">
            Create your passenger account
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Book journeys faster, track payment verification, and keep all your
            trip references in one place.
          </p>

          <div className="journey-spine mt-8 space-y-5 text-sm">
            <div className="relative">
              <span
                className="journey-spine-node -left-6 top-1"
                aria-hidden="true"
              />
              <p className="font-medium text-foreground">
                Instant Passenger Access
              </p>
              <p className="text-xs text-muted-foreground">
                Every new account starts with the passenger role automatically.
              </p>
            </div>
            <div className="relative">
              <span
                className="journey-spine-node -left-6 top-1"
                aria-hidden="true"
              />
              <p className="font-medium text-foreground">Verified Checkout</p>
              <p className="text-xs text-muted-foreground">
                Secure SSLCommerz hand-off with server-side transaction
                verification.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-md lg:col-span-7 lg:max-w-lg"
        >
          <Card className="overflow-hidden rounded-lg border border-border/80 bg-card p-0 shadow-[0_30px_70px_-42px_rgba(4,40,30,0.45)] dark:shadow-black/50">
            <div className="h-1 w-full bg-primary" aria-hidden="true" />

            <div className="p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between lg:hidden">
                <Link href="/" className="inline-flex items-center gap-2">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <TrainFrontIcon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="text-base font-semibold tracking-tight">
                    Railway<span className="text-primary">GO</span>
                  </span>
                </Link>
                <span className="rounded-full border border-border bg-muted/50 px-2.5 py-0.5 font-mono text-[0.65rem] tracking-[0.14em] text-muted-foreground uppercase">
                  Passenger
                </span>
              </div>

              <div className="mb-6">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  Sign up
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Enter your details below to get started.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isSubmitting || isProcessingImage}
                      aria-label="Upload profile picture"
                      className="group relative flex size-16 items-center justify-center overflow-hidden rounded-full border border-dashed border-border bg-muted/50 transition-colors hover:border-primary/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:opacity-50"
                    >
                      {isProcessingImage ? (
                        <Loader2Icon className="size-5 animate-spin text-muted-foreground" />
                      ) : image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={image}
                          alt="Profile preview"
                          className="size-full object-cover"
                        />
                      ) : (
                        <CameraIcon className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
                      )}
                    </button>

                    {image && !isSubmitting && (
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        aria-label="Remove profile picture"
                        className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-xs transition-colors hover:border-destructive hover:text-destructive"
                      >
                        <XIcon className="size-3" />
                      </button>
                    )}

                    <input
                      ref={fileInputRef}
                      id="profile-image"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleImageChange}
                      disabled={isSubmitting || isProcessingImage}
                      className="sr-only"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <Label
                      htmlFor="profile-image"
                      className="font-mono text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase"
                    >
                      Profile Picture{" "}
                      <span className="font-normal lowercase">(optional)</span>
                    </Label>
                    <p className="mt-1 text-xs text-muted-foreground">
                      JPG, PNG or WebP up to 5MB.
                    </p>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isSubmitting || isProcessingImage}
                      className="mt-1 text-xs font-medium text-primary underline-offset-4 hover:underline disabled:opacity-50"
                    >
                      {image ? "Change photo" : "Upload photo"}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="name"
                    className="font-mono text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase"
                  >
                    Full Name
                  </Label>
                  <div className="relative">
                    <UserIcon
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      id="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Samim Uzzaman"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={isSubmitting}
                      className="h-11 rounded-md pl-9"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="email"
                    className="font-mono text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase"
                  >
                    Email Address
                  </Label>
                  <div className="relative">
                    <MailIcon
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isSubmitting}
                      className="h-11 rounded-md pl-9"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="password"
                    className="font-mono text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <LockIcon
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Minimum 8 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isSubmitting}
                      minLength={8}
                      className="h-11 rounded-md pr-10 pl-9"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOffIcon className="size-4" />
                      ) : (
                        <EyeIcon className="size-4" />
                      )}
                    </button>
                  </div>
                </div>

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

                <motion.div whileTap={{ scale: 0.99 }}>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting || isProcessingImage}
                    className="group mt-2 h-11 w-full rounded-md text-sm font-semibold shadow-sm"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2Icon className="size-4 animate-spin" />
                        Creating account...
                      </>
                    ) : (
                      <>
                        Create passenger account
                        <ArrowRightIcon
                          className="ml-auto size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </Button>
                </motion.div>
              </form>

              <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-5 text-xs text-muted-foreground sm:flex-row">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheckIcon className="size-3.5 text-primary" />
                  Default role: Passenger
                </span>
                <p>
                  Already have an account?{" "}
                  <Link
                    href="/sign-in"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}