import type { Metadata } from "next";
import { AiStudioSection } from "@/components/sections/ai-studio-section";
import { CategoriesSection } from "@/components/sections/categories-section";
import { CtaSection } from "@/components/sections/cta-section";
import { EcosystemSection } from "@/components/sections/ecosystem-section";
import { FeaturedToolsSection } from "@/components/sections/featured-tools-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HighlightsSection } from "@/components/sections/highlights-section";
import { WorkspaceSection } from "@/components/sections/workspace-section";
import { SITE_CONFIG } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
  },
  description: SITE_CONFIG.description,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <EcosystemSection />
      <FeaturedToolsSection />
      <AiStudioSection />
      <CategoriesSection />
      <WorkspaceSection />
      <HighlightsSection />
      <CtaSection />
    </>
  );
}
