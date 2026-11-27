import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { LabsInteractiveClient } from "@/features/labs/components/labs-interactive";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Innovation Labs (Beta)",
  description:
    "Explore experimental NEXORA prototypes, beta visual modeling tools, and request early access.",
  path: "/labs",
});

export default function LabsPage() {
  return (
    <div className="py-6 sm:py-10">
      <Container className="space-y-7">
        <div className="max-w-2xl">
          <Badge variant="beta">NEXORA Labs · Beta</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-4xl">
            Prototyping{" "}
            <span className="text-gradient-accent">creative velocity.</span>
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--nexora-muted)] sm:text-base">
            Try early-stage interactive experiments and request early access.
          </p>
        </div>

        <LabsInteractiveClient />
      </Container>
    </div>
  );
}
