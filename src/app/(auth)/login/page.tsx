import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { LoginForm } from "@/features/accounts/components/auth-forms";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Sign In",
  description: "Sign in to access your NEXORA workspace and dashboard.",
  path: "/login",
  noIndex: true,
});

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
