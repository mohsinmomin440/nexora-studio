import type { MetadataRoute } from "next";
import { getAllArticles } from "@/features/knowledge/data/articles";
import { getAllTools } from "@/features/tools/data/catalog";
import { SITE_CONFIG } from "@/lib/constants/site";

const LAST_MODIFIED = new Date("2026-11-27T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/explore",
    "/tools",
    "/ai-studio",
    "/labs",
    "/knowledge",
    "/about",
    "/contact",
    "/pricing",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const toolRoutes = getAllTools().map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const articleRoutes = getAllArticles().map((article) => ({
    url: `${baseUrl}/knowledge/${article.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...toolRoutes, ...articleRoutes];
}
