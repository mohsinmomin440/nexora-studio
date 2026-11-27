import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/motion-primitives";
import { ECOSYSTEM_PILLARS } from "@/lib/constants/homepage-data";

export function EcosystemSection() {
  return (
    <section aria-labelledby="ecosystem-heading" className="py-4 sm:py-6">
      <Container>
        <h2 id="ecosystem-heading" className="sr-only">
          Engineered as one cohesive digital ecosystem
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM_PILLARS.map((pillar, index) => (
            <Reveal key={pillar.id} delay={index * 0.04}>
              <GlassCard variant="interactive" padding="sm" className="h-full p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[11px] font-medium tracking-wider text-[var(--nexora-muted)] uppercase">
                    {pillar.label}
                  </p>
                  <p className="font-display text-sm font-bold text-[var(--nexora-cyan)]">
                    {pillar.value}
                  </p>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--nexora-muted)]">
                  {pillar.detail}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
