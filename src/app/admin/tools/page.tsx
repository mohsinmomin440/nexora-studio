import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { AdminToolsManager } from "@/features/admin/components/admin-managers";
import { getAdminBundle } from "@/features/admin/queries";

export const metadata: Metadata = { title: "Tools" };

async function AdminToolsContent() {
  const bundle = await getAdminBundle();
  if (!bundle.authorized) return null;
  return <AdminToolsManager tools={bundle.tools} />;
}

export default function AdminToolsPage() {
  return (
    <Suspense fallback={<GlassCard variant="default"><p className="text-sm text-[var(--nexora-muted)]">Loading tools...</p></GlassCard>}>
      <AdminToolsContent />
    </Suspense>
  );
}
