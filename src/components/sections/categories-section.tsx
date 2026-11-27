import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Palette,
  SlidersHorizontal,
  Sparkles,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/motion-primitives";
import { SectionHeading } from "@/components/ui/section-heading";
import { EXPLORE_CATEGORIES_PREVIEW } from "@/lib/constants/homepage-data";
import type { ExploreCategoryPreview } from "@/types/navigation";

const CATEGORY_ICONS: Record<ExploreCategoryPreview["iconKey"], LucideIcon> = {
  cpu: Cpu,
  layers: Layers,
  briefcase: Briefcase,
  wallet: Wallet,
  palette: Palette,
  code: Code2,
  graduation: GraduationCap,
  sparkles: Sparkles,
  sliders: SlidersHorizontal,
};

const ACCENT_STYLES: Record<ExploreCategoryPreview["accent"], string> = {
  violet: "text-[var(--nexora-accent)] bg-[var(--nexora-accent)]/12 border-[var(--nexora-accent)]/25",
  cyan: "text-[var(--nexora-cyan)] bg-[var(--nexora-cyan)]/12 border-[var(--nexora-cyan)]/25",
  blue: "text-blue-500 dark:text-sky-400 bg-blue-500/12 border-blue-500/25",
};

export function CategoriesSection() {
  return (
    <section aria-labelledby="categories-heading" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          headingId="categories-heading"
          eyebrow="Explore Categories"
          badgeVariant="cyan"
          title="Nine curated domains across the ecosystem"
          description="Discover specialized tools, workflows, and knowledge guides organized by discipline."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXPLORE_CATEGORIES_PREVIEW.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.iconKey];

            return (
              <Reveal key={category.id} delay={index * 0.03}>
                <Link
                  href={`/explore?category=${encodeURIComponent(category.name)}`}
                  className="group block h-full"
                >
                  <GlassCard variant="interactive" className="flex h-full items-start gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${ACCENT_STYLES[category.accent]}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-[var(--nexora-text)]">
                          {category.name}
                        </h3>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[var(--nexora-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--nexora-cyan)]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--nexora-muted)]">
                        {category.description}
                      </p>
                    </div>
                  </GlassCard>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
