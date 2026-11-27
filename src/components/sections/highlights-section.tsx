import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Clock, FlaskConical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/motion-primitives";
import {
  KNOWLEDGE_PREVIEW_ARTICLES,
  LABS_PREVIEW_ITEMS,
} from "@/lib/constants/homepage-data";

/**
 * Unified compact spotlight pairing Innovation Labs prototypes alongside
 * Knowledge Hub essays so the homepage stays concise without sacrificing depth.
 */
export function HighlightsSection() {
  return (
    <section aria-labelledby="highlights-heading" className="py-4 sm:py-6">
      <Container>
        <h2 id="highlights-heading" className="sr-only">
          Innovation Labs and Knowledge Hub highlights
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Labs column */}
          <Reveal>
            <GlassCard variant="strong" padding="sm" className="flex h-full flex-col justify-between p-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nexora-border)] pb-2.5">
                  <div className="flex items-center gap-2">
                    <Badge variant="beta">Labs · Beta</Badge>
                    <h3 className="font-display text-sm font-bold text-[var(--nexora-text)] sm:text-base">
                      Prototyping next
                    </h3>
                  </div>
                  <ButtonLink href="/labs" variant="ghost" size="sm">
                    <FlaskConical className="h-3.5 w-3.5 text-[var(--nexora-cyan)]" aria-hidden="true" />
                    All Labs
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </ButtonLink>
                </div>

                <div className="mt-3 space-y-2">
                  {LABS_PREVIEW_ITEMS.slice(0, 2).map((item) => (
                    <Link
                      key={item.id}
                      href="/labs"
                      className="glass-pill group block rounded-xl p-3 transition-all hover:border-[var(--nexora-border-strong)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-[var(--nexora-text)] group-hover:text-[var(--nexora-cyan)]">
                          {item.title}
                        </span>
                        <Badge variant="beta">{item.stage}</Badge>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[var(--nexora-muted)]">
                        {item.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </GlassCard>
          </Reveal>

          {/* Knowledge column */}
          <Reveal delay={0.05}>
            <GlassCard variant="strong" padding="sm" className="flex h-full flex-col justify-between p-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nexora-border)] pb-2.5">
                  <div className="flex items-center gap-2">
                    <Badge variant="accent">Knowledge</Badge>
                    <h3 className="font-display text-sm font-bold text-[var(--nexora-text)] sm:text-base">
                      Featured essays
                    </h3>
                  </div>
                  <ButtonLink href="/knowledge" variant="ghost" size="sm">
                    <BookOpen className="h-3.5 w-3.5 text-[var(--nexora-accent)]" aria-hidden="true" />
                    Browse Hub
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </ButtonLink>
                </div>

                <div className="mt-3 space-y-2">
                  {KNOWLEDGE_PREVIEW_ARTICLES.slice(0, 2).map((article) => (
                    <Link
                      key={article.slug}
                      href={`/knowledge/${article.slug}`}
                      className="glass-pill group block rounded-xl p-3 transition-all hover:border-[var(--nexora-border-strong)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="line-clamp-1 font-display text-sm font-semibold text-[var(--nexora-text)] group-hover:text-[var(--nexora-cyan)]">
                          {article.title}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-[var(--nexora-muted)]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {article.readTime}
                        </span>
                      </div>
                      <div className="mt-0.5 flex items-center justify-between gap-2">
                        <p className="line-clamp-1 text-xs text-[var(--nexora-muted)]">
                          {article.excerpt}
                        </p>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--nexora-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--nexora-cyan)]" aria-hidden="true" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
