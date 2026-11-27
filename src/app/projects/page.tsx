import { Suspense } from "react";
import type { Metadata } from "next";
import { AmbientBackdrop } from "@/components/layout/ambient-backdrop";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/navigation/navbar";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { ScrollProgressBar } from "@/components/ui/motion-primitives";
import { ProjectsManager } from "@/features/projects/components/projects-manager";
import { getDashboardOverviewData } from "@/features/projects/queries";

export const metadata: Metadata = {
  title: "Projects",
  description: "Create, edit, and track your NEXORA projects and milestones.",
};

async function ProjectsContent() {
  const { projects } = await getDashboardOverviewData();
  return <ProjectsManager projects={projects} />;
}

export default function ProjectsPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <ScrollProgressBar />
      <AmbientBackdrop />
      <Navbar />
      <main className="flex-1 py-8 sm:py-12">
        <Container className="space-y-8">
          <div className="max-w-3xl">
            <Badge variant="accent">NEXORA Projects</Badge>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-5xl">
              Turn ideas into{" "}
              <span className="text-gradient-accent">shipped projects.</span>
            </h1>
            <p className="mt-3 text-base text-[var(--nexora-muted)]">
              Create, prioritize, track progress, and manage project milestones securely in PostgreSQL.
            </p>
          </div>

          <Suspense
            fallback={
              <GlassCard variant="default" padding="lg">
                <p className="text-sm text-[var(--nexora-muted)]">
                  Loading projects...
                </p>
              </GlassCard>
            }
          >
            <ProjectsContent />
          </Suspense>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
