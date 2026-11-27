import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import {
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/features/knowledge/data/articles";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata(
  props: PageProps<"/knowledge/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/knowledge/${article.slug}`,
    type: "article",
    tags: article.tags,
  });
}

export default async function KnowledgeArticlePage(
  props: PageProps<"/knowledge/[slug]">
) {
  const { slug } = await props.params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(slug, 3);

  return (
    <article className="py-10 sm:py-16">
      <Container>
        <div className="mx-auto max-w-4xl">
          <Link
            href="/knowledge"
            className="glass-pill inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--nexora-text)] transition-colors hover:border-[var(--nexora-border-strong)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Knowledge Hub
          </Link>

          <header className="mt-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="cyan">{article.category}</Badge>
              <Badge variant="default">{article.publishedLabel}</Badge>
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--nexora-muted)]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl leading-tight font-bold tracking-tight text-[var(--nexora-text)] sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--nexora-muted)] sm:text-xl">
              {article.excerpt}
            </p>
          </header>

          <GlassCard variant="strong" padding="lg" className="mt-10 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-display text-xl font-bold text-[var(--nexora-text)] sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-relaxed text-[var(--nexora-text)]/88"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            <div className="flex flex-wrap gap-2 border-t border-[var(--nexora-border)] pt-6">
              {article.tags.map((tag) => (
                <Badge key={tag} variant="default">
                  {tag}
                </Badge>
              ))}
            </div>
          </GlassCard>

          <section aria-labelledby="related-articles-heading" className="mt-14">
            <h2
              id="related-articles-heading"
              className="mb-5 font-display text-xl font-bold text-[var(--nexora-text)]"
            >
              Related Reading
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/knowledge/${item.slug}`}
                  className="group block"
                >
                  <GlassCard variant="interactive" className="flex h-full flex-col justify-between">
                    <div>
                      <Badge variant="default">{item.category}</Badge>
                      <h3 className="mt-3 font-display text-base leading-snug font-semibold text-[var(--nexora-text)] group-hover:text-[var(--nexora-cyan)]">
                        {item.title}
                      </h3>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs text-[var(--nexora-muted)]">
                      <span>{item.readTime}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--nexora-cyan)]" aria-hidden="true" />
                    </div>
                  </GlassCard>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </Container>
    </article>
  );
}
