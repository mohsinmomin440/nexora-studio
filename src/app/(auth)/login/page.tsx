import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { LoginForm } from "@/features/accounts/components/auth-forms";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to access your NEXORA workspace and dashboard.",
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <GlassCard variant="strong" padding="lg">
          <p className="text-sm text-[var(--nexora-muted)]">Loading sign-in...</p>
        </GlassCard>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
