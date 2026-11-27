import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { NotificationsManager } from "@/features/projects/components/notifications-manager";
import { getNotificationsPage } from "@/features/projects/queries";
import { parsePageParam } from "@/lib/utils/pagination";

export const metadata: Metadata = { title: "Notifications" };

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

async function DashboardNotificationsContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.page);
  const { notifications, totalCount, totalPages, page: currentPage } = await getNotificationsPage(page);
  return <NotificationsManager notifications={notifications} totalCount={totalCount} currentPage={currentPage} totalPages={totalPages} />;
}

export default function DashboardNotificationsPage({ searchParams }: PageProps) {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading notifications...</p>
        </GlassCard>
      }
    >
      <DashboardNotificationsContent searchParams={searchParams} />
    </Suspense>
  );
}
