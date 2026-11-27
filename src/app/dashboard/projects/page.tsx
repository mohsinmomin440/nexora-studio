import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { ProjectsManager } from "@/features/projects/components/projects-manager";
import { getDashboardOverviewData } from "@/features/projects/queries";

export const metadata: Metadata = { title: "Projects" };

async function DashboardProjectsContent() {
  const { projects } = await getDashboardOverviewData();
  return <ProjectsManager projects={projects} />;
}

export default function DashboardProjectsPage() {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading projects...</p>
        </GlassCard>
      }
    >
      <DashboardProjectsContent />
    </Suspense>
  );
}
