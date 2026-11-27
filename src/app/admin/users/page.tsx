import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { AdminUsersManager } from "@/features/admin/components/admin-managers";
import { getAdminUsersPage } from "@/features/admin/queries";
import { parsePageParam } from "@/lib/utils/pagination";

export const metadata: Metadata = { title: "Users" };

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

async function AdminUsersContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.page);
  const { authorized, users, totalCount, totalPages, page: currentPage } = await getAdminUsersPage(page);
  if (!authorized) return null;
  return <AdminUsersManager users={users} totalCount={totalCount} currentPage={currentPage} totalPages={totalPages} />;
}

export default function AdminUsersPage({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<GlassCard variant="default"><p className="text-sm text-[var(--nexora-muted)]">Loading users...</p></GlassCard>}>
      <AdminUsersContent searchParams={searchParams} />
    </Suspense>
  );
}
