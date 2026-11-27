export type NavIconName =
  | "home"
  | "compass"
  | "wrench"
  | "sparkles"
  | "book"
  | "info";

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export interface FeaturedToolPreview {
  slug: string;
  name: string;
  category: "Finance" | "Math" | "Productivity" | "Technology" | "Business";
  description: string;
  formulaLabel: string;
  iconKey:
    | "percent"
    | "calculator"
    | "landmark"
    | "clock"
    | "qrCode"
    | "shieldKey"
    | "tag"
    | "scale";
}

export interface ExploreCategoryPreview {
  id: string;
  name: string;
  description: string;
  accent: "violet" | "cyan" | "blue";
  iconKey:
    | "cpu"
    | "layers"
    | "briefcase"
    | "wallet"
    | "palette"
    | "code"
    | "graduation"
    | "sparkles"
    | "sliders";
}

export interface AiWorkflowPreview {
  id: string;
  title: string;
  summary: string;
  samplePrompt: string;
  sampleFocus: string;
}

export interface LabPreviewItem {
  id: string;
  title: string;
  stage: "Beta" | "Research" | "Preview";
  description: string;
  capability: string;
}

export interface KnowledgeArticlePreview {
  slug: string;
  title: string;
  category:
    | "Artificial Intelligence"
    | "Technology"
    | "Productivity"
    | "Innovation"
    | "Digital Skills";
  excerpt: string;
  readTime: string;
}
