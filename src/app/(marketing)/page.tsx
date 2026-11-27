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
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_CONFIG.seoTitle,
  description: SITE_CONFIG.seoDescription,
  path: "/",
  absoluteTitle: true,
});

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
