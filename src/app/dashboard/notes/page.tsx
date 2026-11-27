import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { NotesManager } from "@/features/projects/components/notes-manager";
import { getNotesPage } from "@/features/projects/queries";
import { parsePageParam } from "@/lib/utils/pagination";

export const metadata: Metadata = { title: "Notes" };

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

async function DashboardNotesContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.page);
  const { notes, projects, totalCount, totalPages, page: currentPage } = await getNotesPage(page);
  return (
    <NotesManager
      notes={notes}
      projects={projects}
      totalCount={totalCount}
      currentPage={currentPage}
      totalPages={totalPages}
    />
  );
}

export default function DashboardNotesPage({ searchParams }: PageProps) {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading notes...</p>
        </GlassCard>
      }
    >
      <DashboardNotesContent searchParams={searchParams} />
    </Suspense>
  );
}
