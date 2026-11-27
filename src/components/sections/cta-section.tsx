import { ArrowRight, Wrench } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/motion-primitives";
import { SITE_CONFIG } from "@/lib/constants/site";

export function CtaSection() {
  return (
    <section aria-labelledby="final-cta-heading" className="relative overflow-x-clip py-4 sm:py-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-52 w-[min(720px,95vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,rgba(117,101,219,0.30),rgba(34,197,232,0.26))] blur-3xl"
      />
      <Container>
        <Reveal>
          <GlassCard
            variant="strong"
            padding="sm"
            className="relative overflow-hidden p-5 shadow-[var(--nexora-shadow-glow)] sm:p-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(34,197,232,0.20),transparent_65%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(117,101,219,0.22),transparent_65%)] blur-2xl"
            />

            <div className="relative flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[var(--nexora-cyan)] uppercase">
                  {SITE_CONFIG.tagline}
                </p>
                <h2
                  id="final-cta-heading"
                  className="mt-1.5 font-display text-xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-2xl"
                >
                  Ready to build inside NEXORA?
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--nexora-muted)] sm:text-sm">
                  Use instant tools free or create an account to save tools and sync projects.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <ButtonLink href="/register" variant="primary" size="md">
                  Get Started
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/tools" variant="glass" size="md">
                  <Wrench className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
                  Open Tools
                </ButtonLink>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </Container>
    </section>
  );
}
