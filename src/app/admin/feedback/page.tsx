import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { AdminFeedbackManager } from "@/features/admin/components/admin-managers";
import { getAdminFeedbackPage } from "@/features/admin/queries";
import { parsePageParam } from "@/lib/utils/pagination";

export const metadata: Metadata = { title: "Feedback" };

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

async function AdminFeedbackContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.page);
  const { authorized, feedback, totalCount, totalPages, page: currentPage } = await getAdminFeedbackPage(page);
  if (!authorized) return null;
  return <AdminFeedbackManager feedback={feedback} totalCount={totalCount} currentPage={currentPage} totalPages={totalPages} />;
}

export default function AdminFeedbackPage({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<GlassCard variant="default"><p className="text-sm text-[var(--nexora-muted)]">Loading feedback...</p></GlassCard>}>
      <AdminFeedbackContent searchParams={searchParams} />
    </Suspense>
  );
}
