import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { PricingClient } from "@/features/pricing/components/pricing-client";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing Plans",
  description:
    "Compare NEXORA FREE, PLUS, PRO, and BUSINESS plans across digital tools, AI Studio usage, and workspace capabilities.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <div className="py-6 sm:py-10">
      <Container className="space-y-7">
        <div className="max-w-2xl">
          <Badge variant="cyan">NEXORA Plans</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-4xl">
            Simple tiers built to scale with{" "}
            <span className="text-gradient-accent">your ideas.</span>
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--nexora-muted)] sm:text-base">
            Use all 16+ digital tools free, and upgrade AI quotas anytime as your workspace grows.
          </p>
        </div>

        <PricingClient />
      </Container>
    </div>
  );
}
