import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { TasksManager } from "@/features/projects/components/tasks-manager";
import { getDashboardOverviewData } from "@/features/projects/queries";

export const metadata: Metadata = { title: "Tasks" };

async function DashboardTasksContent() {
  const { tasks, projects } = await getDashboardOverviewData();
  return <TasksManager tasks={tasks} projects={projects} />;
}

export default function DashboardTasksPage() {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading tasks...</p>
        </GlassCard>
      }
    >
      <DashboardTasksContent />
    </Suspense>
  );
}
