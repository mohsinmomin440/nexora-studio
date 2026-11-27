import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { LabsInteractiveClient } from "@/features/labs/components/labs-interactive";

export const metadata: Metadata = {
  title: "Innovation Labs (Beta)",
  description:
    "Explore experimental NEXORA prototypes, beta visual modeling tools, and request early access.",
};

export default function LabsPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container className="space-y-10">
        <div className="max-w-3xl">
          <Badge variant="beta">NEXORA Labs · Experimental Beta</Badge>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-5xl">
            Prototyping the next layer of{" "}
            <span className="text-gradient-accent">creative velocity.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--nexora-muted)] sm:text-lg">
            Test early interactive experiments and share feedback directly with our engineering roadmap. Features in Labs are clearly labeled as Beta.
          </p>
        </div>

        <LabsInteractiveClient />
      </Container>
    </div>
  );
}
