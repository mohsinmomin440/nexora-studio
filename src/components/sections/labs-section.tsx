import { ArrowRight, FlaskConical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/motion-primitives";
import { SectionHeading } from "@/components/ui/section-heading";
import { LABS_PREVIEW_ITEMS } from "@/lib/constants/homepage-data";

export function LabsSection() {
  return (
    <section aria-labelledby="labs-heading" className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            headingId="labs-heading"
            align="left"
            eyebrow="NEXORA Labs · Experimental"
            badgeVariant="beta"
            title="Preview what we are prototyping next"
            description="Test early-stage concepts, interactive intelligence prototypes, and upcoming platform capabilities clearly marked as beta."
          />
          <ButtonLink href="/labs" variant="glass" size="md">
            <FlaskConical className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
            Visit Innovation Labs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {LABS_PREVIEW_ITEMS.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <GlassCard variant="interactive" className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="beta">{item.stage}</Badge>
                    <span className="text-xs text-[var(--nexora-muted)]">
                      {item.capability}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[var(--nexora-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--nexora-muted)]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--nexora-border)] pt-4">
                  <ButtonLink href="/labs" variant="ghost" size="sm" className="-ml-3">
                    Inspect experiment
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
