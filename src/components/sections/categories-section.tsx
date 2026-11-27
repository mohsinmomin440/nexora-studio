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
    <section aria-labelledby="categories-heading" className="py-4 sm:py-6">
      <Container>
        <div className="mb-4 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[var(--nexora-cyan)] uppercase">
              Explore Domains
            </p>
            <h2
              id="categories-heading"
              className="mt-1 font-display text-xl font-bold text-[var(--nexora-text)] sm:text-2xl"
            >
              Nine curated categories across NEXORA
            </h2>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--nexora-cyan)] hover:underline"
          >
            Browse directory
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {EXPLORE_CATEGORIES_PREVIEW.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.iconKey];

            return (
              <Reveal key={category.id} delay={index * 0.02}>
                <Link
                  href={`/explore?category=${encodeURIComponent(category.name)}`}
                  className="group block h-full"
                >
                  <GlassCard variant="interactive" padding="sm" className="flex items-center gap-2.5 p-2.5 sm:p-3">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${ACCENT_STYLES[category.accent]}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="truncate font-display text-xs font-semibold text-[var(--nexora-text)] sm:text-sm">
                      {category.name}
                    </h3>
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
