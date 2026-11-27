import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { AdminArticlesManager } from "@/features/admin/components/admin-managers";
import { getAdminBundle } from "@/features/admin/queries";

export const metadata: Metadata = { title: "Articles" };

async function AdminArticlesContent() {
  const bundle = await getAdminBundle();
  if (!bundle.authorized) return null;
  return <AdminArticlesManager articles={bundle.articles} />;
}

export default function AdminArticlesPage() {
  return (
    <Suspense fallback={<GlassCard variant="default"><p className="text-sm text-[var(--nexora-muted)]">Loading articles...</p></GlassCard>}>
      <AdminArticlesContent />
    </Suspense>
  );
}
