import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { AdminSubscriptionsManager } from "@/features/admin/components/admin-managers";
import { getAdminSubscriptionsPage } from "@/features/admin/queries";
import { parsePageParam } from "@/lib/utils/pagination";

export const metadata: Metadata = { title: "Subscriptions" };

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

async function AdminSubscriptionsContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.page);
  const subsResult = await getAdminSubscriptionsPage(page);
  if (!subsResult.authorized) return null;
  return (
    <AdminSubscriptionsManager
      subscriptions={subsResult.subscriptions}
      users={subsResult.users}
      totalCount={subsResult.totalCount}
      currentPage={subsResult.page}
      totalPages={subsResult.totalPages}
    />
  );
}

export default function AdminSubscriptionsPage({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<GlassCard variant="default"><p className="text-sm text-[var(--nexora-muted)]">Loading subscriptions...</p></GlassCard>}>
      <AdminSubscriptionsContent searchParams={searchParams} />
    </Suspense>
  );
}
