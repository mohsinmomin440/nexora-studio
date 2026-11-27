"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  FlaskConical,
  Layers,
  Search,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import type { KnowledgeArticle } from "@/features/knowledge/types";
import { ToolIcon } from "@/features/tools/components/tool-icon";
import type { ToolDefinition } from "@/features/tools/types";
import { cn } from "@/lib/utils/cn";

const EXPLORE_CATEGORIES = [
  "All",
  "AI & Technology",
  "Productivity",
  "Business",
  "Finance",
  "Design",
  "Development",
  "Education",
  "Creativity",
  "Utilities",
] as const;

type ExploreCategory = (typeof EXPLORE_CATEGORIES)[number];

const TOOL_CATEGORY_MAPPING: Record<ExploreCategory, string[]> = {
  All: ["Math", "Finance", "Productivity", "Technology", "Business"],
  "AI & Technology": ["Technology"],
  Productivity: ["Productivity"],
  Business: ["Business"],
  Finance: ["Finance"],
  Design: ["Technology", "Productivity"],
  Development: ["Technology"],
  Education: ["Math", "Productivity"],
  Creativity: ["Productivity"],
  Utilities: ["Math", "Technology", "Productivity"],
};

const ARTICLE_CATEGORY_MAPPING: Record<ExploreCategory, string[]> = {
  All: [
    "Artificial Intelligence",
    "Technology",
    "Business",
    "Productivity",
    "Innovation",
    "Tutorials",
    "Digital Skills",
  ],
  "AI & Technology": ["Artificial Intelligence", "Technology"],
  Productivity: ["Productivity"],
  Business: ["Business"],
  Finance: ["Business", "Tutorials"],
  Design: ["Innovation"],
  Development: ["Technology", "Artificial Intelligence"],
  Education: ["Tutorials", "Digital Skills"],
  Creativity: ["Innovation", "Digital Skills"],
  Utilities: ["Productivity", "Tutorials"],
};

const FEATURED_EXPERIENCES = [
  {
    title: "Digital Tools Directory",
    badge: "Live · 15 Tools",
    description:
      "Instant math, finance, productivity, technology, and business utilities ready without sign-in.",
    href: "/tools",
    icon: Wrench,
  },
  {
    title: "Knowledge Hub",
    badge: "Live · 8 Guides",
    description:
      "Original essays and tutorials on AI architecture, pricing math, cryptography, and focus workflows.",
    href: "/knowledge",
    icon: BookOpen,
  },
  {
    title: "AI Studio",
    badge: "Phase 4 Roadmap",
    description:
      "Nine server-secured generative workflows for writing, planning, summarizing, and ideation.",
    href: "/ai-studio",
    icon: Sparkles,
  },
  {
    title: "Personal Workspace",
    badge: "Phase 3 Roadmap",
    description:
      "Database-backed projects, tasks, deadlines, structured notes, and saved tool bookmarks.",
    href: "/workspace",
    icon: Layers,
  },
  {
    title: "Innovation Labs",
    badge: "Phase 5 Beta",
    description:
      "Experimental prototypes, visual scenario sandboxes, and early-access ecosystem concepts.",
    href: "/labs",
    icon: FlaskConical,
  },
];

export function ExploreClient({
  tools,
  articles,
}: {
  tools: ToolDefinition[];
  articles: KnowledgeArticle[];
}) {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category");
  const initialCategory: ExploreCategory = EXPLORE_CATEGORIES.includes(
    initialCategoryParam as ExploreCategory
  )
    ? (initialCategoryParam as ExploreCategory)
    : "All";

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<ExploreCategory>(initialCategory);

  const trendingTools = useMemo(
    () => tools.filter((t) => t.trending),
    [tools]
  );

  const recentTools = useMemo(() => tools.filter((t) => t.isNew), [tools]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    const allowed = TOOL_CATEGORY_MAPPING[selectedCategory];
    return tools.filter((t) => {
      if (!allowed.includes(t.category)) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [tools, query, selectedCategory]);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    const allowed = ARTICLE_CATEGORY_MAPPING[selectedCategory];
    return articles.filter((a) => {
      if (!allowed.includes(a.category)) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [articles, query, selectedCategory]);

  return (
    <div className="space-y-14">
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
              placeholder="Search tools, knowledge guides, topics, or domains..."
              aria-label="Search the NEXORA ecosystem"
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

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Explore categories">
            {EXPLORE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "rounded-xl px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                    active
                      ? "glass-pill border-[var(--nexora-cyan)]/50 text-[var(--nexora-cyan)]"
                      : "text-[var(--nexora-muted)] hover:bg-white/15 hover:text-[var(--nexora-text)] dark:hover:bg-white/[0.06]"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </GlassCard>

      {/* Filtered Tools & Resources Results */}
      <section aria-labelledby="explore-matches-heading" className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="explore-matches-heading"
            className="font-display text-2xl font-bold text-[var(--nexora-text)]"
          >
            {selectedCategory === "All"
              ? "Ecosystem Directory"
              : `${selectedCategory} Matches`}
          </h2>
          <span className="text-xs text-[var(--nexora-muted)]">
            {filteredTools.length} tools · {filteredArticles.length} resources
          </span>
        </div>

        {filteredTools.length === 0 && filteredArticles.length === 0 ? (
          <GlassCard variant="default" padding="lg" className="text-center">
            <Compass className="mx-auto h-8 w-8 text-[var(--nexora-muted)]" aria-hidden="true" />
            <p className="mt-3 font-display text-lg font-semibold text-[var(--nexora-text)]">
              No items matched your search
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
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group block h-full"
              >
                <GlassCard variant="interactive" className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--nexora-border-strong)] bg-[var(--nexora-accent)]/12 text-[var(--nexora-accent)]">
                        <ToolIcon iconKey={tool.iconKey} className="h-5 w-5" />
                      </div>
                      <Badge variant="default">{tool.category}</Badge>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[var(--nexora-text)]">
                      {tool.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--nexora-muted)]">
                      {tool.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[var(--nexora-border)] pt-3 text-xs">
                    <span className="text-[var(--nexora-cyan)]">Working Tool</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--nexora-text)]" aria-hidden="true" />
                  </div>
                </GlassCard>
              </Link>
            ))}

            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/knowledge/${article.slug}`}
                className="group block h-full"
              >
                <GlassCard variant="interactive" className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="accent">Guide</Badge>
                      <span className="text-xs text-[var(--nexora-muted)]">
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg leading-snug font-semibold text-[var(--nexora-text)] group-hover:text-[var(--nexora-cyan)]">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--nexora-muted)]">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[var(--nexora-border)] pt-3 text-xs">
                    <span className="text-[var(--nexora-muted)]">
                      {article.category}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--nexora-cyan)]" aria-hidden="true" />
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Featured Experiences */}
      <section aria-labelledby="featured-experiences-heading" className="space-y-5">
        <h2
          id="featured-experiences-heading"
          className="font-display text-2xl font-bold text-[var(--nexora-text)]"
        >
          Featured Experiences
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_EXPERIENCES.map((exp) => {
            const Icon = exp.icon;
            return (
              <Link key={exp.title} href={exp.href} className="group block">
                <GlassCard variant="interactive" className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--nexora-border-strong)] bg-[var(--nexora-cyan)]/12 text-[var(--nexora-cyan)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <Badge variant="default">{exp.badge}</Badge>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[var(--nexora-text)]">
                      {exp.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--nexora-muted)]">
                      {exp.description}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--nexora-cyan)]">
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Trending & Recently Added Tools */}
      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard variant="strong">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[var(--nexora-text)]">
              Trending Tools
            </h2>
            <Badge variant="cyan">Popular</Badge>
          </div>
          <ul className="space-y-2.5">
            {trendingTools.map((tool) => (
              <li key={tool.slug}>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="glass-pill flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors hover:border-[var(--nexora-border-strong)]"
                >
                  <span className="font-medium text-[var(--nexora-text)]">
                    {tool.name}
                  </span>
                  <span className="text-xs text-[var(--nexora-cyan)]">
                    {tool.category}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard variant="strong">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[var(--nexora-text)]">
              Recently Added
            </h2>
            <Badge variant="accent">New</Badge>
          </div>
          <ul className="space-y-2.5">
            {recentTools.map((tool) => (
              <li key={tool.slug}>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="glass-pill flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors hover:border-[var(--nexora-border-strong)]"
                >
                  <span className="font-medium text-[var(--nexora-text)]">
                    {tool.name}
                  </span>
                  <span className="text-xs text-[var(--nexora-muted)]">
                    {tool.category}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}
