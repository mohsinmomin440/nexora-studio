import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/motion-primitives";
import { ECOSYSTEM_PILLARS } from "@/lib/constants/homepage-data";

export function EcosystemSection() {
  return (
    <section aria-labelledby="ecosystem-heading" className="py-10 sm:py-14">
      <Container>
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--nexora-cyan)] uppercase">
              Trusted Digital Ecosystem
            </p>
            <h2
              id="ecosystem-heading"
              className="mt-2 font-display text-2xl font-bold text-[var(--nexora-text)] sm:text-3xl"
            >
              Engineered as one cohesive system
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--nexora-muted)]">
            Designed around clean architecture, deterministic tools, and a unified glassmorphic workspace.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM_PILLARS.map((pillar, index) => (
            <Reveal key={pillar.id} delay={index * 0.05}>
              <GlassCard variant="interactive" className="h-full">
                <p className="text-xs font-medium tracking-wider text-[var(--nexora-muted)] uppercase">
                  {pillar.label}
                </p>
                <p className="mt-2 font-display text-2xl font-bold text-[var(--nexora-text)]">
                  {pillar.value}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--nexora-muted)]">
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
