import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { AdminToolsManager } from "@/features/admin/components/admin-managers";
import { getAdminToolsPage } from "@/features/admin/queries";
import { parsePageParam } from "@/lib/utils/pagination";

export const metadata: Metadata = { title: "Tools" };

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

async function AdminToolsContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.page);
  const { authorized, tools, totalCount, totalPages, page: currentPage } = await getAdminToolsPage(page);
  if (!authorized) return null;
  return <AdminToolsManager tools={tools} totalCount={totalCount} currentPage={currentPage} totalPages={totalPages} />;
}

export default function AdminToolsPage({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<GlassCard variant="default"><p className="text-sm text-[var(--nexora-muted)]">Loading tools...</p></GlassCard>}>
      <AdminToolsContent searchParams={searchParams} />
    </Suspense>
  );
}
