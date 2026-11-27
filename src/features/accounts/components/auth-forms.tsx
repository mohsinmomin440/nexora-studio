"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { ToolField, ToolInput } from "@/features/tools/components/tool-ui";
import { createClient } from "@/lib/supabase/client";
import { sanitizeRedirectPath } from "@/lib/utils/security";
import { useSupabaseConfig } from "@/hooks/use-supabase-config";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  type ForgotPasswordValues,
  type LoginValues,
  type RegisterValues,
  type ResetPasswordValues,
} from "@/lib/validations/auth";

function AuthStatusMessage({
  error,
  success,
}: {
  error?: string | null;
  success?: string | null;
}) {
  if (error) {
    return (
      <div
        role="alert"
        className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/12 p-3.5 text-sm text-rose-600 dark:text-rose-300"
      >
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{error}</span>
      </div>
    );
  }
  if (success) {
    return (
      <div
        role="status"
        className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/12 p-3.5 text-sm text-emerald-700 dark:text-emerald-300"
      >
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{success}</span>
      </div>
    );
  }
  return null;
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextParam = searchParams.get("next");
  const safeNext = sanitizeRedirectPath(nextParam, "/dashboard");
  const callbackError = searchParams.get("error");
  const { isConfigured, error: configError } = useSupabaseConfig();

  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(
    callbackError
      ? "Authentication link expired or invalid. Please sign in again."
      : configError ?? null
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginValues) => {
    setServerError(null);
    if (!isConfigured) {
      setServerError(configError ?? "Supabase environment variables are not configured.");
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });

    if (error) {
      setServerError(error.message);
      return;
    }

    router.push(safeNext);
    router.refresh();
  };

  return (
    <GlassCard variant="strong" padding="lg" className="shadow-[var(--nexora-shadow-glow)]">
      <Badge variant="cyan">Welcome Back</Badge>
      <h1 className="mt-4 font-display text-3xl font-bold text-[var(--nexora-text)]">
        Sign in to NEXORA
      </h1>
      <p className="mt-2 text-sm text-[var(--nexora-muted)]">
        Access your personal workspace, projects, saved tools, and dashboard.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        <ToolField id="login-email" label="Email" error={errors.email?.message}>
          <ToolInput
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@domain.com"
            {...register("email")}
          />
        </ToolField>

        <ToolField
          id="login-password"
          label="Password"
          error={errors.password?.message}
        >
          <div className="relative">
            <ToolInput
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              className="pr-10"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[var(--nexora-muted)] hover:text-[var(--nexora-text)] cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </ToolField>

        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-[var(--nexora-cyan)] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <AuthStatusMessage error={serverError} />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Signing in...
            </>
          ) : (
            <>
              Sign In
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-[var(--nexora-muted)]">
        New to NEXORA?{" "}
        <Link href="/register" className="font-semibold text-[var(--nexora-cyan)] hover:underline">
          Create an account
        </Link>
      </p>
    </GlassCard>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const { isConfigured, error: configError } = useSupabaseConfig();
  const [serverError, setServerError] = useState<string | null>(configError ?? null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (values: RegisterValues) => {
    setServerError(null);
    setSuccessMessage(null);

    if (!isConfigured) {
      setServerError(configError ?? "Supabase environment variables are not configured.");
      return;
    }

    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: {
          full_name: values.fullName,
        },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
      },
    });

    if (error) {
      setServerError(error.message);
      return;
    }

    if (data.session) {
      router.push("/dashboard");
      router.refresh();
      return;
    }

    setSuccessMessage(
      "Account created! Check your email inbox for the verification link to activate your NEXORA workspace."
    );
  };

  return (
    <GlassCard variant="strong" padding="lg" className="shadow-[var(--nexora-shadow-glow)]">
      <Badge variant="accent">Create Account</Badge>
      <h1 className="mt-4 font-display text-3xl font-bold text-[var(--nexora-text)]">
        Join NEXORA
      </h1>
      <p className="mt-2 text-sm text-[var(--nexora-muted)]">
        Build projects, organize tasks and notes, and bookmark your favorite digital tools.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        <ToolField
          id="reg-name"
          label="Full Name"
          error={errors.fullName?.message}
        >
          <ToolInput
            id="reg-name"
            autoComplete="name"
            placeholder="Alex Morgan"
            {...register("fullName")}
          />
        </ToolField>

        <ToolField id="reg-email" label="Email" error={errors.email?.message}>
          <ToolInput
            id="reg-email"
            type="email"
            autoComplete="email"
            placeholder="you@domain.com"
            {...register("email")}
          />
        </ToolField>

        <ToolField
          id="reg-password"
          label="Password"
          error={errors.password?.message}
        >
          <ToolInput
            id="reg-password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            {...register("password")}
          />
        </ToolField>

        <ToolField
          id="reg-confirm"
          label="Confirm Password"
          error={errors.confirmPassword?.message}
        >
          <ToolInput
            id="reg-confirm"
            type="password"
            autoComplete="new-password"
            placeholder="Repeat password"
            {...register("confirmPassword")}
          />
        </ToolField>

        <AuthStatusMessage error={serverError} success={successMessage} />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Creating account...
            </>
          ) : (
            <>
              Get Started
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-[var(--nexora-muted)]">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-[var(--nexora-cyan)] hover:underline">
          Sign in
        </Link>
      </p>
    </GlassCard>
  );
}

export function ForgotPasswordForm() {
  const { isConfigured, error: configError } = useSupabaseConfig();
  const [serverError, setServerError] = useState<string | null>(configError ?? null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (values: ForgotPasswordValues) => {
    setServerError(null);
    setSuccessMessage(null);

    if (!isConfigured) {
      setServerError(configError ?? "Supabase environment variables are not configured.");
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(values.email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
    });

    if (error) {
      setServerError(error.message);
      return;
    }

    setSuccessMessage(
      "If an account exists for that email, a password reset link has been sent."
    );
  };

  return (
    <GlassCard variant="strong" padding="lg" className="shadow-[var(--nexora-shadow-glow)]">
      <Badge variant="cyan">Recovery</Badge>
      <h1 className="mt-4 font-display text-3xl font-bold text-[var(--nexora-text)]">
        Reset your password
      </h1>
      <p className="mt-2 text-sm text-[var(--nexora-muted)]">
        Enter your account email and we&apos;ll send you a secure recovery link.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        <ToolField id="fp-email" label="Email" error={errors.email?.message}>
          <ToolInput
            id="fp-email"
            type="email"
            autoComplete="email"
            placeholder="you@domain.com"
            {...register("email")}
          />
        </ToolField>

        <AuthStatusMessage error={serverError} success={successMessage} />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending link...
            </>
          ) : (
            "Send Reset Link"
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-[var(--nexora-muted)]">
        Remembered your password?{" "}
        <Link href="/login" className="font-semibold text-[var(--nexora-cyan)] hover:underline">
          Back to login
        </Link>
      </p>
    </GlassCard>
  );
}

export function ResetPasswordForm() {
  const router = useRouter();
  const { isConfigured, error: configError } = useSupabaseConfig();
  const [serverError, setServerError] = useState<string | null>(configError ?? null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [redirectPending, setRedirectPending] = useState(false);

  useEffect(() => {
    if (!redirectPending) return;
    const timer = setTimeout(() => {
      router.push("/dashboard");
      router.refresh();
    }, 1000);
    return () => clearTimeout(timer);
  }, [redirectPending, router]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (values: ResetPasswordValues) => {
    setServerError(null);
    setSuccessMessage(null);
    setRedirectPending(false);

    if (!isConfigured) {
      setServerError(configError ?? "Supabase environment variables are not configured.");
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({
      password: values.password,
    });

    if (error) {
      setServerError(error.message);
      return;
    }

    setSuccessMessage("Password updated! Redirecting to your dashboard...");
    setRedirectPending(true);
  };

  return (
    <GlassCard variant="strong" padding="lg" className="shadow-[var(--nexora-shadow-glow)]">
      <Badge variant="accent">Security Update</Badge>
      <h1 className="mt-4 font-display text-3xl font-bold text-[var(--nexora-text)]">
        Set a new password
      </h1>
      <p className="mt-2 text-sm text-[var(--nexora-muted)]">
        Choose a strong new password with at least 8 characters.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        <ToolField
          id="rp-password"
          label="New Password"
          error={errors.password?.message}
        >
          <ToolInput
            id="rp-password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            {...register("password")}
          />
        </ToolField>

        <ToolField
          id="rp-confirm"
          label="Confirm New Password"
          error={errors.confirmPassword?.message}
        >
          <ToolInput
            id="rp-confirm"
            type="password"
            autoComplete="new-password"
            placeholder="Repeat password"
            {...register("confirmPassword")}
          />
        </ToolField>

        <AuthStatusMessage error={serverError} success={successMessage} />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Updating...
            </>
          ) : (
            "Update Password"
          )}
        </Button>
      </form>
    </GlassCard>
  );
}
