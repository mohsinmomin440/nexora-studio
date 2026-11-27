import { Suspense } from "react";
import type { Metadata } from "next";
import { AmbientBackdrop } from "@/components/layout/ambient-backdrop";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/navigation/navbar";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { ScrollProgressBar } from "@/components/ui/motion-primitives";
import { WorkspaceHub } from "@/features/projects/components/workspace-hub";
import { getDashboardOverviewData } from "@/features/projects/queries";

export const metadata: Metadata = {
  title: "Personal Workspace",
  description:
    "Manage your projects, tasks, notes, and saved digital tools inside your NEXORA workspace.",
};

async function WorkspaceContent() {
  const { projects, tasks, notes, savedTools } =
    await getDashboardOverviewData();
  return (
    <WorkspaceHub
      projects={projects}
      tasks={tasks}
      notes={notes}
      savedTools={savedTools}
    />
  );
}

export default function WorkspacePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <ScrollProgressBar />
      <AmbientBackdrop />
      <Navbar />
      <main className="flex-1 py-8 sm:py-12">
        <Container className="space-y-8">
          <div className="max-w-3xl">
            <Badge variant="cyan">NEXORA Workspace</Badge>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-5xl">
              Personal Productivity{" "}
              <span className="text-gradient-accent">Command Center.</span>
            </h1>
            <p className="mt-3 text-base text-[var(--nexora-muted)]">
              Search across your projects, deliverables, structured notes, and saved tool shortcuts synced with Supabase.
            </p>
          </div>

          <Suspense
            fallback={
              <GlassCard variant="default" padding="lg">
                <p className="text-sm text-[var(--nexora-muted)]">
                  Loading your workspace...
                </p>
              </GlassCard>
            }
          >
            <WorkspaceContent />
          </Suspense>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
