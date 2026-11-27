import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { SavedToolsManager } from "@/features/projects/components/saved-tools-manager";
import { getSavedToolsPage } from "@/features/projects/queries";
import { getAllTools } from "@/features/tools/data/catalog";
import { parsePageParam } from "@/lib/utils/pagination";

export const metadata: Metadata = { title: "Saved Tools" };

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

async function DashboardSavedToolsContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.page);
  const { savedTools, totalCount, totalPages, page: currentPage } = await getSavedToolsPage(page);
  return <SavedToolsManager savedTools={savedTools} allTools={getAllTools()} totalCount={totalCount} currentPage={currentPage} totalPages={totalPages} />;
}

export default function DashboardSavedToolsPage({ searchParams }: PageProps) {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading saved tools...</p>
        </GlassCard>
      }
    >
      <DashboardSavedToolsContent searchParams={searchParams} />
    </Suspense>
  );
}
