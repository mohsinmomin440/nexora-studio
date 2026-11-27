"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ArrowRight, Search, Sparkles, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PaginationControls } from "@/components/ui/pagination-controls";
import { deleteAiConversationAction } from "@/features/projects/actions";
import { ToolErrorBanner, ToolInput } from "@/features/tools/components/tool-ui";
import type { AiConversationRow } from "@/types/database";

interface AiHistoryManagerProps {
  conversations: AiConversationRow[];
  totalCount?: number;
  currentPage?: number;
  totalPages?: number;
}

export function AiHistoryManager({
  conversations,
  totalCount,
  currentPage = 1,
  totalPages = 1,
}: AiHistoryManagerProps) {
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const q = search.trim().toLowerCase();
  const filtered = conversations.filter((c) => {
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.prompt.toLowerCase().includes(q) ||
      c.response.toLowerCase().includes(q) ||
      c.workflow_id.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--nexora-muted)]"
            aria-hidden="true"
          />
          <ToolInput
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search AI Studio history..."
            className="pl-10"
          />
        </div>
        <ButtonLink href="/ai-studio" variant="primary" size="md">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Open AI Studio
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </div>

      {error && <ToolErrorBanner message={error} />}

      {filtered.length === 0 ? (
        <GlassCard variant="default" padding="lg" className="text-center">
          <Sparkles className="mx-auto h-8 w-8 text-[var(--nexora-accent)]" aria-hidden="true" />
          <p className="mt-3 font-display text-lg font-semibold text-[var(--nexora-text)]">
            No saved AI generations yet
          </p>
          <p className="mt-1.5 text-sm text-[var(--nexora-muted)]">
            AI Studio conversations will appear here with workflow labels and prompts.
          </p>
          <div className="mt-5">
            <Link
              href="/ai-studio"
              className="text-xs font-medium text-[var(--nexora-cyan)] hover:underline"
            >
              Visit AI Studio →
            </Link>
          </div>
        </GlassCard>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <GlassCard key={item.id} variant="default">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">{item.workflow_id}</Badge>
                    <span className="text-xs text-[var(--nexora-muted)]">
                      {item.tokens_used} tokens
                    </span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-[var(--nexora-text)]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[var(--nexora-muted)]">
                    Prompt: {item.prompt}
                  </p>
                  <p className="line-clamp-3 text-sm text-[var(--nexora-text)]/90">
                    {item.response}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => {
                    setError(null);
                    startTransition(async () => {
                      const res = await deleteAiConversationAction(item.id);
                      if (!res.ok) setError(res.error);
                    });
                  }}
                  aria-label={`Delete ${item.title}`}
                  className="glass-pill inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--nexora-muted)] hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={totalCount}
      />
    </div>
  );
}
