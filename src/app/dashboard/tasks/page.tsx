import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { TasksManager } from "@/features/projects/components/tasks-manager";
import { getTasksPage } from "@/features/projects/queries";
import { parsePageParam } from "@/lib/utils/pagination";

export const metadata: Metadata = { title: "Tasks" };

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

async function DashboardTasksContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.page);
  const { tasks, projects, totalCount, totalPages, page: currentPage } = await getTasksPage(page);
  return (
    <TasksManager
      tasks={tasks}
      projects={projects}
      totalCount={totalCount}
      currentPage={currentPage}
      totalPages={totalPages}
    />
  );
}

export default function DashboardTasksPage({ searchParams }: PageProps) {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading tasks...</p>
        </GlassCard>
      }
    >
      <DashboardTasksContent searchParams={searchParams} />
    </Suspense>
  );
}
