import type { Metadata } from "next";
import { ArrowRight, Compass, Layers, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { NexoraLogo } from "@/components/brand/nexora-logo";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { SITE_CONFIG } from "@/lib/constants/site";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "About NEXORA",
  description:
    "Learn about NEXORA's mission, vision, architectural principles, and unified digital ecosystem.",
  path: "/about",
});

const BRAND_TRAITS = [
  "Futuristic",
  "Intelligent",
  "Minimal",
  "Innovative",
  "Accessible",
  "Security-First",
] as const;

const PRINCIPLES = [
  {
    icon: Wrench,
    title: "Real Utility First",
    description:
      "Every calculator, generator, and productivity tool is engineered to solve concrete problems quickly without ads or account friction.",
  },
  {
    icon: Layers,
    title: "Unified Architecture",
    description:
      "Tools, AI workflows, knowledge guides, and personal workspaces share one coherent design system and data architecture.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible Engineering",
    description:
      "Inputs are strictly validated, secrets remain server-side, and unconfigured services report setup requirements honestly.",
  },
  {
    icon: Sparkles,
    title: "Calm Glassmorphic Craft",
    description:
      "Restrained depth, high-contrast typography, and adaptive dark/light themes help builders stay focused longer.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="py-6 sm:py-10">
      <Container className="space-y-7">
        <div className="max-w-2xl">
          <Badge variant="accent">About NEXORA</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-4xl">
            {SITE_CONFIG.tagline}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--nexora-muted)] sm:text-base">
            {SITE_CONFIG.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {BRAND_TRAITS.map((trait) => (
              <Badge key={trait} variant="default">
                {trait}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <GlassCard variant="strong" padding="md">
            <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
              Mission
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-[var(--nexora-text)]">
              Tools, AI, and clarity in one place
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--nexora-muted)]">
              Unite everyday digital utilities, AI workflows, and personal project tracking in one accessible platform.
            </p>
          </GlassCard>

          <GlassCard variant="strong" padding="md">
            <p className="text-xs font-semibold tracking-wider text-[var(--nexora-accent)] uppercase">
              Vision
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-[var(--nexora-text)]">
              One destination to explore and build
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--nexora-muted)]">
              Help builders discover solutions, learn practical concepts, and execute projects without fragmented tools.
            </p>
          </GlassCard>
        </div>

        <section aria-labelledby="about-principles-heading">
          <h2
            id="about-principles-heading"
            className="mb-4 font-display text-xl font-bold text-[var(--nexora-text)] sm:text-2xl"
          >
            Core Principles
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <GlassCard key={item.title} variant="interactive" padding="sm" className="p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--nexora-border-strong)] bg-[var(--nexora-accent)]/12 text-[var(--nexora-cyan)]">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold text-[var(--nexora-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--nexora-muted)]">
                    {item.description}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </section>

        <GlassCard variant="strong" padding="md" className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <NexoraLogo size="sm" showTagline />
            <p className="text-xs text-[var(--nexora-muted)] sm:text-sm">
              Try all 16 built-in tools or share feedback anytime.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/tools" variant="primary" size="md">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Browse Tools
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="glass" size="md">
              Contact Team
            </ButtonLink>
          </div>
        </GlassCard>
      </Container>
    </div>
  );
}
