"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { ToolIcon } from "@/features/tools/components/tool-icon";
import { TOOL_CATEGORIES } from "@/features/tools/data/catalog";
import type { ToolCategory, ToolDefinition } from "@/features/tools/types";
import { cn } from "@/lib/utils/cn";

export function ToolsDirectoryClient({ tools }: { tools: ToolDefinition[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ToolCategory>("All");

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((tool) => {
      const matchesCategory =
        selectedCategory === "All" || tool.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [tools, query, selectedCategory]);

  return (
    <div className="space-y-8">
      <GlassCard variant="strong" padding="md">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--nexora-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools by name, formula, or keyword (e.g. EMI, QR, Pomodoro)..."
              aria-label="Search digital tools"
              className="w-full rounded-xl border border-[var(--nexora-border)] bg-white/45 py-2.5 pr-10 pl-10 text-sm text-[var(--nexora-text)] placeholder:text-[var(--nexora-muted)]/80 backdrop-blur-md focus:border-[var(--nexora-cyan)] focus:outline-none dark:bg-white/[0.06]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[var(--nexora-muted)] hover:text-[var(--nexora-text)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter tools by category">
            {(["All", ...TOOL_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "rounded-xl px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                    active
                      ? "glass-pill border-[var(--nexora-cyan)]/50 text-[var(--nexora-cyan)]"
                      : "text-[var(--nexora-muted)] hover:bg-white/15 hover:text-[var(--nexora-text)] dark:hover:bg-white/[0.06]"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[var(--nexora-border)] pt-3 text-xs text-[var(--nexora-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--nexora-cyan)]" aria-hidden="true" />
            Showing {filteredTools.length} of {tools.length} working tools · Zero login required
          </span>
          {(query || selectedCategory !== "All") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="font-medium text-[var(--nexora-cyan)] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>
      </GlassCard>

      {filteredTools.length === 0 ? (
        <GlassCard variant="default" padding="lg" className="text-center">
          <p className="font-display text-lg font-semibold text-[var(--nexora-text)]">
            No matching tools found
          </p>
          <p className="mt-2 text-sm text-[var(--nexora-muted)]">
            Try clearing your search or switching back to all categories.
          </p>
          <div className="mt-5">
            <Button
              variant="glass"
              size="sm"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
            >
              Show all {tools.length} tools
            </Button>
          </div>
        </GlassCard>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <Link key={tool.slug} href={`/tools/${tool.slug}`} className="group block h-full">
              <GlassCard variant="interactive" className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--nexora-border-strong)] bg-[var(--nexora-accent)]/14 text-[var(--nexora-accent)] transition-colors group-hover:text-[var(--nexora-cyan)]">
                      <ToolIcon iconKey={tool.iconKey} className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      {tool.trending && <Badge variant="cyan">Trending</Badge>}
                      <Badge variant="default">{tool.category}</Badge>
                    </div>
                  </div>

                  <h2 className="mt-5 font-display text-xl font-semibold text-[var(--nexora-text)]">
                    {tool.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--nexora-muted)]">
                    {tool.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--nexora-border)] pt-4">
                  <code className="font-mono text-xs text-[var(--nexora-cyan)]">
                    {tool.formula}
                  </code>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--nexora-text)]">
                    Launch
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
