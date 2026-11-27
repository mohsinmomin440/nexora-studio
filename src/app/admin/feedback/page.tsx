import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { AdminFeedbackManager } from "@/features/admin/components/admin-managers";
import { getAdminBundle } from "@/features/admin/queries";

export const metadata: Metadata = { title: "Feedback" };

async function AdminFeedbackContent() {
  const bundle = await getAdminBundle();
  if (!bundle.authorized) return null;
  return <AdminFeedbackManager feedback={bundle.feedback} />;
}

export default function AdminFeedbackPage() {
  return (
    <Suspense fallback={<GlassCard variant="default"><p className="text-sm text-[var(--nexora-muted)]">Loading feedback...</p></GlassCard>}>
      <AdminFeedbackContent />
    </Suspense>
  );
}
