import type { FooterColumn, NavItem } from "@/types/navigation";

export const SITE_CONFIG = {
  name: "NEXORA",
  tagline: "Beyond Ideas. Beyond Limits.",
  heroHeading: "Ideas deserve a bigger universe.",
  heroSubtitle:
    "One digital space to discover powerful tools, explore fresh perspectives and turn imagination into something real.",
  description:
    "NEXORA is a next-generation digital ecosystem combining precision tools, AI-powered creative workflows, personal productivity, and modern technology insights.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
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
      { label: "Explore NEXORA", href: "/explore" },
      { label: "Tools Directory", href: "/tools" },
      { label: "AI Studio", href: "/ai-studio" },
      { label: "Innovation Labs", href: "/labs" },
      { label: "Knowledge Hub", href: "/knowledge" },
    ],
  },
  {
    title: "Workspace",
    links: [
      { label: "Personal Workspace", href: "/workspace" },
      { label: "User Dashboard", href: "/dashboard" },
      { label: "Projects", href: "/projects" },
      { label: "Pricing Plans", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About NEXORA", href: "/about" },
      { label: "Contact & Feedback", href: "/contact" },
      { label: "Sign In", href: "/login" },
      { label: "Create Account", href: "/register" },
    ],
  },
];
