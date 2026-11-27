import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { NotificationsManager } from "@/features/projects/components/notifications-manager";
import { getDashboardOverviewData } from "@/features/projects/queries";

export const metadata: Metadata = { title: "Notifications" };

async function DashboardNotificationsContent() {
  const { notifications } = await getDashboardOverviewData();
  return <NotificationsManager notifications={notifications} />;
}

export default function DashboardNotificationsPage() {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading notifications...</p>
        </GlassCard>
      }
    >
      <DashboardNotificationsContent />
    </Suspense>
  );
}
