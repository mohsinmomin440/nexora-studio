"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock, Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { KNOWLEDGE_CATEGORIES } from "@/features/knowledge/data/articles";
import type { KnowledgeArticle, KnowledgeCategory } from "@/features/knowledge/types";
import { cn } from "@/lib/utils/cn";

export function KnowledgeHubClient({
  articles,
}: {
  articles: KnowledgeArticle[];
}) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | KnowledgeCategory
  >("All");

  const featuredArticles = useMemo(
    () => articles.filter((a) => a.featured),
    [articles]
  );

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCat =
        selectedCategory === "All" || article.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [articles, query, selectedCategory]);

  return (
    <div className="space-y-12">
      {!query && selectedCategory === "All" && featuredArticles.length > 0 && (
        <section aria-labelledby="featured-knowledge-heading">
          <div className="mb-5 flex items-center justify-between">
            <h2
              id="featured-knowledge-heading"
              className="font-display text-xl font-bold text-[var(--nexora-text)]"
            >
              Featured Perspectives
            </h2>
            <Badge variant="accent">Curated Reading</Badge>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {featuredArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/knowledge/${article.slug}`}
                className="group block h-full"
              >
                <GlassCard variant="interactive" className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="cyan">{article.category}</Badge>
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--nexora-muted)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg leading-snug font-semibold text-[var(--nexora-text)] transition-colors group-hover:text-[var(--nexora-cyan)]">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--nexora-muted)]">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-1 text-xs font-medium text-[var(--nexora-text)]">
                    <span>Read article</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </section>
      )}

      <GlassCard variant="strong" padding="md">
        <div className="flex flex-col gap-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--nexora-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, topics, or tags..."
              aria-label="Search knowledge articles"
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

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter articles by category">
            {(["All", ...KNOWLEDGE_CATEGORIES] as const).map((cat) => {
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
      </GlassCard>

      <section aria-labelledby="all-knowledge-heading">
        <div className="mb-5 flex items-center justify-between">
          <h2
            id="all-knowledge-heading"
            className="font-display text-xl font-bold text-[var(--nexora-text)]"
          >
            {selectedCategory === "All" ? "All Knowledge Guides" : selectedCategory}
          </h2>
          <span className="text-xs text-[var(--nexora-muted)]">
            {filteredArticles.length} {filteredArticles.length === 1 ? "article" : "articles"}
          </span>
        </div>

        {filteredArticles.length === 0 ? (
          <GlassCard variant="default" padding="lg" className="text-center">
            <BookOpen className="mx-auto h-8 w-8 text-[var(--nexora-muted)]" aria-hidden="true" />
            <p className="mt-3 font-display text-lg font-semibold text-[var(--nexora-text)]">
              No articles matched your filters
            </p>
            <div className="mt-4">
              <Button
                variant="glass"
                size="sm"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                }}
              >
                Reset filters
              </Button>
            </div>
          </GlassCard>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/knowledge/${article.slug}`}
                className="group block h-full"
              >
                <GlassCard variant="interactive" className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="default">{article.category}</Badge>
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--nexora-muted)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl leading-snug font-semibold text-[var(--nexora-text)] transition-colors group-hover:text-[var(--nexora-cyan)]">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--nexora-muted)]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--nexora-border)] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--nexora-border)] px-2 py-0.5 text-[11px] text-[var(--nexora-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--nexora-cyan)]">
                      Read
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
