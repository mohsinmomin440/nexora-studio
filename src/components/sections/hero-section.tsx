import { ArrowRight, Compass, Layers, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { NexoraHeroEmblem } from "@/components/brand/nexora-hero-emblem";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SITE_CONFIG } from "@/lib/constants/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-start lg:col-span-7">
            <Badge variant="cyan" className="mb-6">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{SITE_CONFIG.tagline}</span>
            </Badge>

            <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              Ideas deserve a{" "}
              <span className="text-gradient-accent">bigger universe.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--nexora-muted)] sm:text-lg sm:leading-relaxed">
              {SITE_CONFIG.heroSubtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <ButtonLink href="/explore" variant="primary" size="lg">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore NEXORA
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/tools" variant="glass" size="lg">
                <Wrench className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
                Discover Tools
              </ButtonLink>
            </div>

            <div className="mt-10 grid w-full max-w-xl grid-cols-1 gap-3 border-t border-[var(--nexora-border)] pt-7 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 text-sm text-[var(--nexora-muted)]">
                <Wrench className="h-4 w-4 shrink-0 text-[var(--nexora-cyan)]" aria-hidden="true" />
                <span>Tools without login</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[var(--nexora-muted)]">
                <Layers className="h-4 w-4 shrink-0 text-[var(--nexora-accent)]" aria-hidden="true" />
                <span>Unified workspace</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[var(--nexora-muted)]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--nexora-cyan)]" aria-hidden="true" />
                <span>Server-first security</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <NexoraHeroEmblem />
          </div>
        </div>
      </Container>
    </section>
  );
}
