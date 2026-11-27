import { ArrowRight, Wrench } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { SITE_CONFIG } from "@/lib/constants/site";

export function CtaSection() {
  return (
    <section aria-labelledby="final-cta-heading" className="relative overflow-x-clip py-12 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-72 w-[min(720px,95vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,rgba(117,101,219,0.34),rgba(34,197,232,0.30))] blur-3xl"
      />
      <Container>
        <GlassCard
          variant="strong"
          padding="lg"
          className="relative overflow-hidden shadow-[var(--nexora-shadow-glow)] sm:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(34,197,232,0.22),transparent_65%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(117,101,219,0.24),transparent_65%)] blur-2xl"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[var(--nexora-cyan)] uppercase">
                {SITE_CONFIG.tagline}
              </p>
              <h2
                id="final-cta-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-4xl"
              >
                Ready to build inside a bigger digital universe?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--nexora-muted)]">
                Start right away with instant digital utilities, or create your NEXORA account to save tools, organize projects, and sync AI workflows.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <ButtonLink href="/register" variant="primary" size="lg">
                Get Started
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/tools" variant="glass" size="lg">
                <Wrench className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
                Open Tools
              </ButtonLink>
            </div>
          </div>
        </GlassCard>
      </Container>
    </section>
  );
}
