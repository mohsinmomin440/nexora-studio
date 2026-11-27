import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { KnowledgeHubClient } from "@/features/knowledge/components/knowledge-hub-client";
import { getAllArticles } from "@/features/knowledge/data/articles";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Knowledge Hub",
  description:
    "Explore original essays, technical guides, and tutorials across Artificial Intelligence, Technology, Business, Productivity, and Digital Skills.",
  path: "/knowledge",
});

export default function KnowledgePage() {
  const articles = getAllArticles();

  return (
    <div className="py-6 sm:py-10">
      <Container>
        <div className="mb-6 max-w-2xl">
          <Badge variant="accent">NEXORA Knowledge</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-4xl">
            Perspectives for{" "}
            <span className="text-gradient-accent">modern builders.</span>
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--nexora-muted)] sm:text-base">
            Concise guides on AI architecture, calm productivity, and product design.
          </p>
        </div>

        <KnowledgeHubClient articles={articles} />
      </Container>
    </div>
  );
}
