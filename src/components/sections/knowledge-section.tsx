import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/motion-primitives";
import { SectionHeading } from "@/components/ui/section-heading";
import { KNOWLEDGE_PREVIEW_ARTICLES } from "@/lib/constants/homepage-data";

export function KnowledgeSection() {
  return (
    <section aria-labelledby="knowledge-heading" className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            headingId="knowledge-heading"
            align="left"
            eyebrow="NEXORA Knowledge"
            badgeVariant="accent"
            title="Perspectives on technology, craft, and digital leverage"
            description="Original guides and technical essays spanning AI engineering, calm productivity systems, and modern digital product design."
          />
          <ButtonLink href="/knowledge" variant="glass" size="md">
            <BookOpen className="h-4 w-4 text-[var(--nexora-accent)]" aria-hidden="true" />
            Browse Knowledge Hub
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {KNOWLEDGE_PREVIEW_ARTICLES.map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.05}>
              <Link href={`/knowledge/${article.slug}`} className="group block h-full">
                <GlassCard variant="interactive" className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="default">{article.category}</Badge>
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--nexora-muted)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg leading-snug font-semibold text-[var(--nexora-text)] transition-colors group-hover:text-[var(--nexora-cyan)]">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--nexora-muted)]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-xs font-medium text-[var(--nexora-text)]">
                    <span>Read perspective</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </div>
                </GlassCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
