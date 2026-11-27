import { Suspense } from "react";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { ExploreClient } from "@/features/explore/components/explore-client";
import { getAllArticles } from "@/features/knowledge/data/articles";
import { getAllTools } from "@/features/tools/data/catalog";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Explore Ecosystem",
  description:
    "Discover trending digital tools, curated categories, featured experiences, and technology resources across NEXORA.",
  path: "/explore",
});

export default function ExplorePage() {
  const tools = getAllTools();
  const articles = getAllArticles();

  return (
    <div className="py-6 sm:py-10">
      <Container>
        <div className="mb-6 max-w-2xl">
          <Badge variant="cyan">NEXORA Explore</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-4xl">
            Navigate the{" "}
            <span className="text-gradient-accent">NEXORA universe.</span>
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--nexora-muted)] sm:text-base">
            Search tools, knowledge guides, and ecosystem categories in one place.
          </p>
        </div>

        <Suspense
          fallback={
            <GlassCard variant="default" padding="lg">
              <p className="text-sm text-[var(--nexora-muted)]">
                Loading ecosystem directory...
              </p>
            </GlassCard>
          }
        >
          <ExploreClient tools={tools} articles={articles} />
        </Suspense>
      </Container>
    </div>
  );
}
