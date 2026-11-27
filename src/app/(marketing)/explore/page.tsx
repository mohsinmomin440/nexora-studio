import { Suspense } from "react";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { ExploreClient } from "@/features/explore/components/explore-client";
import { getAllArticles } from "@/features/knowledge/data/articles";
import { getAllTools } from "@/features/tools/data/catalog";

export const metadata: Metadata = {
  title: "Explore Ecosystem",
  description:
    "Discover trending digital tools, curated categories, featured experiences, and technology resources across NEXORA.",
};

export default function ExplorePage() {
  const tools = getAllTools();
  const articles = getAllArticles();

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="mb-10 max-w-3xl">
          <Badge variant="cyan">NEXORA Explore</Badge>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-5xl">
            Navigate the entire{" "}
            <span className="text-gradient-accent">NEXORA universe.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--nexora-muted)] sm:text-lg">
            Search across functional tools, knowledge guides, domain categories, and platform capabilities from one unified discovery hub.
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
