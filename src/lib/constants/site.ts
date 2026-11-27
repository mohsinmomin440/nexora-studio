import type { FooterColumn, NavItem } from "@/types/navigation";

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (!raw) return "http://localhost:3000";
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.origin;
    }
  } catch {
    // Fall back when NEXT_PUBLIC_APP_URL is malformed
  }
  return "http://localhost:3000";
}

export const SITE_CONFIG = {
  name: "NEXORA",
  tagline: "Beyond Ideas. Beyond Limits.",
  seoTitle: "NEXORA — Digital Tools, AI Studio & Workspace",
  seoDescription:
    "Beyond Ideas. Beyond Limits. 16+ instant digital tools, 9 AI Studio workflows, Knowledge Hub, and your personal workspace.",
  heroHeading: "Ideas deserve a bigger universe.",
  heroSubtitle:
    "Precision digital tools, AI workflows, and a focused workspace—in one clean space.",
  description:
    "Precision digital tools, AI Studio workflows, and structured workspaces in one fast platform.",
  url: resolveSiteUrl(),
} as const;

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Explore", href: "/explore" },
  { label: "Tools", href: "/tools" },
  { label: "AI Studio", href: "/ai-studio" },
  { label: "Knowledge", href: "/knowledge" },
  { label: "About", href: "/about" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Ecosystem",
    links: [
      { label: "Explore", href: "/explore" },
      { label: "Tools Directory", href: "/tools" },
      { label: "AI Studio", href: "/ai-studio" },
      { label: "Labs", href: "/labs" },
      { label: "Knowledge", href: "/knowledge" },
    ],
  },
  {
    title: "Workspace",
    links: [
      { label: "Workspace", href: "/workspace" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Projects", href: "/projects" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Sign In", href: "/login" },
      { label: "Get Started", href: "/register" },
    ],
  },
];
