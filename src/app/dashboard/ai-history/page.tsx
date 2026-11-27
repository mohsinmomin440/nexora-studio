import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { AiHistoryManager } from "@/features/projects/components/ai-history-manager";
import { getAiHistoryPage } from "@/features/projects/queries";
import { parsePageParam } from "@/lib/utils/pagination";

export const metadata: Metadata = { title: "AI History" };

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

async function DashboardAiHistoryContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.page);
  const { aiConversations, totalCount, totalPages, page: currentPage } = await getAiHistoryPage(page);
  return <AiHistoryManager conversations={aiConversations} totalCount={totalCount} currentPage={currentPage} totalPages={totalPages} />;
}

export default function DashboardAiHistoryPage({ searchParams }: PageProps) {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading AI history...</p>
        </GlassCard>
      }
    >
      <DashboardAiHistoryContent searchParams={searchParams} />
    </Suspense>
  );
}
