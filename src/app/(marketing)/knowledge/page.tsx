import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { KnowledgeHubClient } from "@/features/knowledge/components/knowledge-hub-client";
import { getAllArticles } from "@/features/knowledge/data/articles";

export const metadata: Metadata = {
  title: "Knowledge Hub",
  description:
    "Explore original essays, technical guides, and tutorials across Artificial Intelligence, Technology, Business, Productivity, and Digital Skills.",
};

export default function KnowledgePage() {
  const articles = getAllArticles();

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="mb-10 max-w-3xl">
          <Badge variant="accent">NEXORA Knowledge</Badge>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-5xl">
            Perspectives for{" "}
            <span className="text-gradient-accent">modern builders.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--nexora-muted)] sm:text-lg">
            Original articles and practical guides covering AI system design, calm productivity, financial clarity, and digital craft.
          </p>
        </div>

        <KnowledgeHubClient articles={articles} />
      </Container>
    </div>
  );
}
