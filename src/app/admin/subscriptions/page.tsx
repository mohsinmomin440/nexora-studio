import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { AdminSubscriptionsManager } from "@/features/admin/components/admin-managers";
import { getAdminBundle } from "@/features/admin/queries";

export const metadata: Metadata = { title: "Subscriptions" };

async function AdminSubscriptionsContent() {
  const bundle = await getAdminBundle();
  if (!bundle.authorized) return null;
  return (
    <AdminSubscriptionsManager
      subscriptions={bundle.subscriptions}
      users={bundle.users}
    />
  );
}

export default function AdminSubscriptionsPage() {
  return (
    <Suspense fallback={<GlassCard variant="default"><p className="text-sm text-[var(--nexora-muted)]">Loading subscriptions...</p></GlassCard>}>
      <AdminSubscriptionsContent />
    </Suspense>
  );
}
