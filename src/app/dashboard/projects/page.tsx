import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { ProjectsManager } from "@/features/projects/components/projects-manager";
import { getProjectsPage } from "@/features/projects/queries";
import { parsePageParam } from "@/lib/utils/pagination";

export const metadata: Metadata = { title: "Projects" };

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

async function DashboardProjectsContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.page);
  const { projects, totalCount, totalPages, page: currentPage } = await getProjectsPage(page);
  return <ProjectsManager projects={projects} totalCount={totalCount} currentPage={currentPage} totalPages={totalPages} />;
}

export default function DashboardProjectsPage({ searchParams }: PageProps) {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading projects...</p>
        </GlassCard>
      }
    >
      <DashboardProjectsContent searchParams={searchParams} />
    </Suspense>
  );
}
