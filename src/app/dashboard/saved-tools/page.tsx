import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { SavedToolsManager } from "@/features/projects/components/saved-tools-manager";
import { getDashboardOverviewData } from "@/features/projects/queries";
import { getAllTools } from "@/features/tools/data/catalog";

export const metadata: Metadata = { title: "Saved Tools" };

async function DashboardSavedToolsContent() {
  const { savedTools } = await getDashboardOverviewData();
  return <SavedToolsManager savedTools={savedTools} allTools={getAllTools()} />;
}

export default function DashboardSavedToolsPage() {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading saved tools...</p>
        </GlassCard>
      }
    >
      <DashboardSavedToolsContent />
    </Suspense>
  );
}
