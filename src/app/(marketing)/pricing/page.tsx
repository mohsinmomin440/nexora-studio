import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { PricingClient } from "@/features/pricing/components/pricing-client";

export const metadata: Metadata = {
  title: "Pricing Plans",
  description:
    "Compare NEXORA FREE, PLUS, PRO, and BUSINESS plans across digital tools, AI Studio usage, and workspace capabilities.",
};

export default function PricingPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container className="space-y-10">
        <div className="max-w-3xl">
          <Badge variant="cyan">NEXORA Plans</Badge>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-5xl">
            Simple tiers built to scale with{" "}
            <span className="text-gradient-accent">your ideas.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--nexora-muted)] sm:text-lg">
            Start free with all 15+ client-side digital tools and your personal workspace, then expand AI capacity and team collaboration as you grow.
          </p>
        </div>

        <PricingClient />
      </Container>
    </div>
  );
}
