import { Suspense } from "react";
import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { AmbientBackdrop } from "@/components/layout/ambient-backdrop";
import { ButtonLink } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { requireAdminContext } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: {
    default: "Admin Panel",
    template: "%s | NEXORA Admin",
  },
};

async function AdminGate({ children }: { children: React.ReactNode }) {
  const ctx = await requireAdminContext("/admin");

  if (!ctx.isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <GlassCard variant="strong" padding="lg" className="max-w-md text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-500/35 bg-rose-500/12 text-rose-400">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold text-[var(--nexora-text)]">
            403 · Admin Authorization Required
          </h1>
          <p className="mt-2 text-sm text-[var(--nexora-muted)]">
            Your account ({ctx.user.email}) does not have administrator privileges in <code className="font-mono text-xs">public.profiles</code>.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <ButtonLink href="/dashboard" variant="primary" size="md">
              Return to Dashboard
            </ButtonLink>
            <ButtonLink href="/" variant="glass" size="md">
              Home
            </ButtonLink>
          </div>
        </GlassCard>
      </div>
    );
  }

  return <AdminShell adminEmail={ctx.user.email}>{children}</AdminShell>;
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <AmbientBackdrop />
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center p-6">
            <GlassCard variant="strong" padding="lg">
              <p className="text-sm text-[var(--nexora-muted)]">
                Verifying admin permissions...
              </p>
            </GlassCard>
          </div>
        }
      >
        <AdminGate>{children}</AdminGate>
      </Suspense>
    </div>
  );
}
