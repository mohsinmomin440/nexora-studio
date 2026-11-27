import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/motion-primitives";
import { SectionHeading } from "@/components/ui/section-heading";
import { WHY_NEXORA_PILLARS } from "@/lib/constants/homepage-data";

export function WhyNexoraSection() {
  return (
    <section aria-labelledby="why-nexora-heading" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          headingId="why-nexora-heading"
          eyebrow="Why NEXORA"
          badgeVariant="cyan"
          title="Built for clarity, speed, and real execution"
          description="Every layer—from individual micro-tools to database-backed workspaces—is crafted as a production digital product."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {WHY_NEXORA_PILLARS.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.05}>
              <GlassCard variant="default" padding="lg" className="h-full">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[var(--nexora-cyan)]">
                    0{index + 1}
                  </span>
                  <div className="h-px flex-1 bg-[var(--nexora-border)]" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[var(--nexora-text)]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--nexora-muted)] sm:text-base">
                  {pillar.description}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
