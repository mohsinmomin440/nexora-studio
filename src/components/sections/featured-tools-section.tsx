import Link from "next/link";
import {
  ArrowUpRight,
  Calculator,
  Clock,
  Landmark,
  Percent,
  QrCode,
  ShieldCheck,
  Tag,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/motion-primitives";
import { SectionHeading } from "@/components/ui/section-heading";
import { FEATURED_TOOLS_PREVIEW } from "@/lib/constants/homepage-data";
import type { FeaturedToolPreview } from "@/types/navigation";

const TOOL_ICON_MAP: Record<FeaturedToolPreview["iconKey"], LucideIcon> = {
  percent: Percent,
  calculator: Calculator,
  landmark: Landmark,
  clock: Clock,
  qrCode: QrCode,
  shieldKey: ShieldCheck,
  tag: Tag,
};

export function FeaturedToolsSection() {
  return (
    <section aria-labelledby="featured-tools-heading" className="relative overflow-x-clip py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[380px] w-[min(820px,95vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(117,101,219,0.26),rgba(34,197,232,0.18)_52%,transparent_75%)] blur-3xl"
      />
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            headingId="featured-tools-heading"
            align="left"
            eyebrow="NEXORA Tools"
            title="Precision digital tools, ready on demand"
            description="Calculate finances, sharpen focus, generate secure credentials, and convert formats in seconds without mandatory sign-in."
          />
          <ButtonLink href="/tools" variant="glass" size="md">
            View all 15+ tools
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_TOOLS_PREVIEW.map((tool, index) => {
            const Icon = TOOL_ICON_MAP[tool.iconKey];

            return (
              <Reveal key={tool.slug} delay={index * 0.05}>
                <Link href={`/tools/${tool.slug}`} className="group block h-full">
                  <GlassCard variant="interactive" className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--nexora-border-strong)] bg-[var(--nexora-accent)]/12 text-[var(--nexora-accent)] transition-colors group-hover:text-[var(--nexora-cyan)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <Badge variant="default">{tool.category}</Badge>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-semibold text-[var(--nexora-text)]">
                        {tool.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--nexora-muted)]">
                        {tool.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[var(--nexora-border)] pt-4">
                      <code className="font-mono text-xs text-[var(--nexora-cyan)]">
                        {tool.formulaLabel}
                      </code>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--nexora-text)] transition-transform group-hover:translate-x-0.5">
                        Open tool
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </GlassCard>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
