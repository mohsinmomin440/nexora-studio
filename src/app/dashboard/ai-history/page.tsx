import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { AiHistoryManager } from "@/features/projects/components/ai-history-manager";
import { getDashboardOverviewData } from "@/features/projects/queries";

export const metadata: Metadata = { title: "AI History" };

async function DashboardAiHistoryContent() {
  const { aiConversations } = await getDashboardOverviewData();
  return <AiHistoryManager conversations={aiConversations} />;
}

export default function DashboardAiHistoryPage() {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading AI history...</p>
        </GlassCard>
      }
    >
      <DashboardAiHistoryContent />
    </Suspense>
  );
}
