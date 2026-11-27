import type { Metadata } from "next";
import { ArrowRight, Compass, Layers, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { NexoraLogo } from "@/components/brand/nexora-logo";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { SITE_CONFIG } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "About NEXORA",
  description:
    "Learn about NEXORA's mission, vision, architectural principles, and unified digital ecosystem.",
};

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
    <div className="py-12 sm:py-16">
      <Container className="space-y-14">
        <div className="max-w-3xl">
          <Badge variant="accent">About NEXORA</Badge>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-5xl">
            {SITE_CONFIG.tagline}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--nexora-muted)] sm:text-lg">
            {SITE_CONFIG.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {BRAND_TRAITS.map((trait) => (
              <Badge key={trait} variant="default">
                {trait}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <GlassCard variant="strong" padding="lg">
            <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
              Mission
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-[var(--nexora-text)]">
              Tools, intelligence, and clarity in one place
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--nexora-muted)] sm:text-base">
              Bring powerful digital tools, intelligent technology, creativity, and productivity together in one accessible platform—so turning ideas into shipped work feels effortless.
            </p>
          </GlassCard>

          <GlassCard variant="strong" padding="lg">
            <p className="text-xs font-semibold tracking-wider text-[var(--nexora-accent)] uppercase">
              Vision
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-[var(--nexora-text)]">
              A global destination to explore and create
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--nexora-muted)] sm:text-base">
              Build a global digital destination where people can discover possibilities, create structured projects, learn emerging skills, and innovate without fragmented tooling.
            </p>
          </GlassCard>
        </div>

        <section aria-labelledby="about-principles-heading">
          <h2
            id="about-principles-heading"
            className="mb-6 font-display text-2xl font-bold text-[var(--nexora-text)] sm:text-3xl"
          >
            Engineering & Design Principles
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <GlassCard key={item.title} variant="interactive">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--nexora-border-strong)] bg-[var(--nexora-accent)]/12 text-[var(--nexora-cyan)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[var(--nexora-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--nexora-muted)]">
                    {item.description}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </section>

        <GlassCard variant="strong" padding="lg" className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-3">
            <NexoraLogo size="md" showTagline />
            <p className="max-w-xl text-sm text-[var(--nexora-muted)]">
              Start exploring our 15 built-in tools or reach out with suggestions and feedback.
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
