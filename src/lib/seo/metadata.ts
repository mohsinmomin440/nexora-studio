import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants/site";

export const DEFAULT_OG_IMAGE = {
  url: "/og-image.jpg",
  secureUrl: `${SITE_CONFIG.url}/og-image.jpg`,
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: SITE_CONFIG.seoTitle,
};

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  tags?: string[];
  noIndex?: boolean;
}

/**
 * Generates consistent route metadata with per-page Open Graph, Twitter cards,
 * canonical URL, and the 1200x630 brand share preview image.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  publishedTime,
  tags,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const formattedTitle = absoluteTitle
    ? title
    : `${title} | ${SITE_CONFIG.name}`;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl =
    normalizedPath === "/"
      ? SITE_CONFIG.url
      : `${SITE_CONFIG.url}${normalizedPath}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
    openGraph:
      type === "article"
        ? {
            type: "article",
            locale: "en_US",
            url: fullUrl,
            title: formattedTitle,
            description,
            siteName: SITE_CONFIG.name,
            images: [DEFAULT_OG_IMAGE],
            publishedTime,
            tags,
          }
        : {
            type: "website",
            locale: "en_US",
            url: fullUrl,
            title: formattedTitle,
            description,
            siteName: SITE_CONFIG.name,
            images: [DEFAULT_OG_IMAGE],
          },
    twitter: {
      card: "summary_large_image",
      title: formattedTitle,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
