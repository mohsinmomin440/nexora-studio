"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ArrowUpRight, Bookmark, BookmarkCheck, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PaginationControls } from "@/components/ui/pagination-controls";
import { toggleSavedToolAction } from "@/features/projects/actions";
import { ToolIcon } from "@/features/tools/components/tool-icon";
import { ToolErrorBanner } from "@/features/tools/components/tool-ui";
import type { ToolDefinition } from "@/features/tools/types";
import type { SavedToolRow } from "@/types/database";

interface SavedToolsManagerProps {
  savedTools: SavedToolRow[];
  allTools: ToolDefinition[];
  totalCount?: number;
  currentPage?: number;
  totalPages?: number;
}

export function SavedToolsManager({
  savedTools,
  allTools,
  totalCount,
  currentPage = 1,
  totalPages = 1,
}: SavedToolsManagerProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const savedSet = new Set(savedTools.map((t) => t.tool_slug));

  const handleToggle = (payload: {
    toolSlug: string;
    toolName: string;
    category: string;
  }) => {
    setError(null);
    startTransition(async () => {
      const res = await toggleSavedToolAction(payload);
      if (!res.ok) setError(res.error);
    });
  };

  return (
    <div className="space-y-8">
      {error && <ToolErrorBanner message={error} />}

      <section aria-labelledby="bookmarked-tools-heading" className="space-y-4">
        <h2
          id="bookmarked-tools-heading"
          className="font-display text-lg font-semibold text-[var(--nexora-text)]"
        >
          Your Saved Tools ({totalCount ?? savedTools.length})
        </h2>

        {savedTools.length === 0 ? (
          <GlassCard variant="default" className="text-center">
            <Bookmark className="mx-auto h-8 w-8 text-[var(--nexora-muted)]" aria-hidden="true" />
            <p className="mt-3 font-display text-base font-semibold text-[var(--nexora-text)]">
              No saved tools yet
            </p>
            <p className="mt-1 text-xs text-[var(--nexora-muted)]">
              Pin your go-to calculators and generators below for instant access.
            </p>
          </GlassCard>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {savedTools.map((saved) => (
              <GlassCard key={saved.id} variant="interactive" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="cyan">{saved.category}</Badge>
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() =>
                        handleToggle({
                          toolSlug: saved.tool_slug,
                          toolName: saved.tool_name,
                          category: saved.category,
                        })
                      }
                      aria-label={`Remove ${saved.tool_name}`}
                      className="glass-pill inline-flex h-7 w-7 items-center justify-center rounded-lg text-[var(--nexora-muted)] hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[var(--nexora-text)]">
                    {saved.tool_name}
                  </h3>
                </div>

                <Link
                  href={`/tools/${saved.tool_slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--nexora-cyan)] hover:underline"
                >
                  Open Tool
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </GlassCard>
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="catalog-pin-heading" className="space-y-4">
        <h2
          id="catalog-pin-heading"
          className="font-display text-lg font-semibold text-[var(--nexora-text)]"
        >
          Quick Pin from Tools Catalog
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {allTools.map((tool) => {
            const isSaved = savedSet.has(tool.slug);
            return (
              <GlassCard key={tool.slug} variant="default" padding="sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--nexora-border-strong)] bg-[var(--nexora-accent)]/12 text-[var(--nexora-accent)]">
                      <ToolIcon iconKey={tool.iconKey} className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[var(--nexora-text)]">
                        {tool.name}
                      </p>
                      <p className="text-xs text-[var(--nexora-muted)]">
                        {tool.category}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant={isSaved ? "primary" : "glass"}
                    size="sm"
                    disabled={isPending}
                    onClick={() =>
                      handleToggle({
                        toolSlug: tool.slug,
                        toolName: tool.name,
                        category: tool.category,
                      })
                    }
                  >
                    {isSaved ? (
                      <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {isSaved ? "Saved" : "Save"}
                  </Button>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={totalCount}
      />
    </div>
  );
}
