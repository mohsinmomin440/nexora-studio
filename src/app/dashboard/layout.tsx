import { Suspense } from "react";
import type { Metadata } from "next";
import { AmbientBackdrop } from "@/components/layout/ambient-backdrop";
import { GlassCard } from "@/components/ui/glass-card";
import { DashboardShell } from "@/features/projects/components/dashboard-shell";
import { getDashboardOverviewData } from "@/features/projects/queries";

export const metadata: Metadata = {
  title: {
    default: "Dashboard",
    template: "%s | NEXORA Dashboard",
  },
};

async function AuthenticatedDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, profile, unreadNotificationsCount } = await getDashboardOverviewData();

  return (
    <DashboardShell
      userEmail={user.email}
      profile={profile}
      unreadCount={unreadNotificationsCount}
    >
      {children}
    </DashboardShell>
  );
}

export default function DashboardLayout({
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
                Loading your NEXORA Dashboard...
              </p>
            </GlassCard>
          </div>
        }
      >
        <AuthenticatedDashboardLayout>{children}</AuthenticatedDashboardLayout>
      </Suspense>
    </div>
  );
}
