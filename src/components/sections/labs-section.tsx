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
    <section aria-labelledby="labs-heading" className="py-8 sm:py-11">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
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

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {LABS_PREVIEW_ITEMS.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.04}>
              <GlassCard variant="interactive" padding="sm" className="flex h-full flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="beta">{item.stage}</Badge>
                    <span className="text-xs text-[var(--nexora-muted)]">
                      {item.capability}
                    </span>
                  </div>
                  <h3 className="mt-3.5 font-display text-lg font-semibold text-[var(--nexora-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--nexora-muted)]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-[var(--nexora-border)] pt-3">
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
