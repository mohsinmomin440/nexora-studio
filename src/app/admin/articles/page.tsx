import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { AdminArticlesManager } from "@/features/admin/components/admin-managers";
import { getAdminArticlesPage } from "@/features/admin/queries";
import { parsePageParam } from "@/lib/utils/pagination";

export const metadata: Metadata = { title: "Articles" };

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

async function AdminArticlesContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.page);
  const { authorized, articles, totalCount, totalPages, page: currentPage } = await getAdminArticlesPage(page);
  if (!authorized) return null;
  return <AdminArticlesManager articles={articles} totalCount={totalCount} currentPage={currentPage} totalPages={totalPages} />;
}

export default function AdminArticlesPage({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<GlassCard variant="default"><p className="text-sm text-[var(--nexora-muted)]">Loading articles...</p></GlassCard>}>
      <AdminArticlesContent searchParams={searchParams} />
    </Suspense>
  );
}
