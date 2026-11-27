"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  totalCount?: number;
  className?: string;
}

/**
 * Client-side router pagination bar that preserves existing query parameters
 * and performs smooth App Router transitions without full page reloads.
 */
export function PaginationControls({
  currentPage,
  totalPages,
  totalCount,
  className = "mt-6 flex items-center justify-center gap-2",
}: PaginationControlsProps) {
  const router = useRouter();
  const pathname = usePathname();

  if (!totalPages || totalPages <= 1) {
    return null;
  }

  const navigateToPage = (targetPage: number) => {
    const safeTarget = Math.min(totalPages, Math.max(1, targetPage));
    const params = new URLSearchParams(window.location.search);
    params.set("page", String(safeTarget));
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className={className}>
      <Button
        variant="glass"
        size="sm"
        onClick={() => navigateToPage(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </Button>
      <span className="text-sm text-[var(--nexora-muted)]">
        Page {currentPage} of {totalPages}
        {typeof totalCount === "number" ? ` (${totalCount} total)` : ""}
      </span>
      <Button
        variant="glass"
        size="sm"
        onClick={() => navigateToPage(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </div>
  );
}
