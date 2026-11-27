import Link from "next/link";
import {
  ArrowUpRight,
  Calculator,
  Clock,
  Landmark,
  Percent,
  QrCode,
  Scale,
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
  scale: Scale,
};

export function FeaturedToolsSection() {
  return (
    <section aria-labelledby="featured-tools-heading" className="relative overflow-x-clip py-5 sm:py-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[300px] w-[min(820px,95vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(117,101,219,0.24),rgba(34,197,232,0.16)_52%,transparent_75%)] blur-3xl"
      />
      <Container>
        <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
          <SectionHeading
            headingId="featured-tools-heading"
            align="left"
            eyebrow="NEXORA Tools"
            title="Precision tools, ready on demand"
            description="Instant calculators, health BMI, timers, and generators—no sign-in needed."
          />
          <ButtonLink href="/tools" variant="glass" size="sm">
            View all 16 tools
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_TOOLS_PREVIEW.map((tool, index) => {
            const Icon = TOOL_ICON_MAP[tool.iconKey];

            return (
              <Reveal key={tool.slug} delay={index * 0.03}>
                <Link href={`/tools/${tool.slug}`} className="group block h-full">
                  <GlassCard variant="interactive" padding="sm" className="flex h-full flex-col justify-between p-3.5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--nexora-border-strong)] bg-[var(--nexora-accent)]/12 text-[var(--nexora-accent)] transition-colors group-hover:text-[var(--nexora-cyan)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <Badge variant="default">{tool.category}</Badge>
                      </div>

                      <h3 className="mt-2.5 font-display text-base font-semibold text-[var(--nexora-text)]">
                        {tool.name}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[var(--nexora-muted)]">
                        {tool.description}
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between border-t border-[var(--nexora-border)] pt-2">
                      <code className="font-mono text-[11px] text-[var(--nexora-cyan)]">
                        {tool.formulaLabel}
                      </code>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--nexora-text)] transition-transform group-hover:translate-x-0.5">
                        Open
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
