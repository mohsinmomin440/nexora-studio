import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { NotesManager } from "@/features/projects/components/notes-manager";
import { getDashboardOverviewData } from "@/features/projects/queries";

export const metadata: Metadata = { title: "Notes" };

async function DashboardNotesContent() {
  const { notes, projects } = await getDashboardOverviewData();
  return <NotesManager notes={notes} projects={projects} />;
}

export default function DashboardNotesPage() {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading notes...</p>
        </GlassCard>
      }
    >
      <DashboardNotesContent />
    </Suspense>
  );
}
