import type {
  AiWorkflowPreview,
  ExploreCategoryPreview,
  FeaturedToolPreview,
  KnowledgeArticlePreview,
  LabPreviewItem,
} from "@/types/navigation";

export const ECOSYSTEM_PILLARS = [
  {
    id: "instant-tools",
    label: "Precision Tools",
    value: "16+ Utilities",
    detail: "Instant client-side tools with zero sign-in.",
  },
  {
    id: "ai-workflows",
    label: "AI Studio",
    value: "9 Workflows",
    detail: "Server-secured writing, plans, and summaries.",
  },
  {
    id: "workspace-sync",
    label: "Workspace",
    value: "Projects & Notes",
    detail: "Tasks, notes, and saved tools in one hub.",
  },
  {
    id: "security-first",
    label: "Security",
    value: "RLS Protected",
    detail: "TypeScript, Zod validation, and row security.",
  },
] as const;

export const FEATURED_TOOLS_PREVIEW: FeaturedToolPreview[] = [
  {
    slug: "compound-interest-calculator",
    name: "Compound Interest",
    category: "Finance",
    description: "Model compounding growth across custom intervals.",
    formulaLabel: "A = P(1 + r/n)^(nt)",
    iconKey: "landmark",
  },
  {
    slug: "emi-calculator",
    name: "EMI Calculator",
    category: "Finance",
    description: "Monthly loan installments and total interest breakdown.",
    formulaLabel: "P × r × (1+r)^n / ((1+r)^n - 1)",
    iconKey: "calculator",
  },
  {
    slug: "pomodoro-timer",
    name: "Pomodoro Timer",
    category: "Productivity",
    description: "Customizable 25/5 focus blocks and session counter.",
    formulaLabel: "25m Focus / 5m Reset",
    iconKey: "clock",
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    category: "Technology",
    description: "Crisp SVG & PNG QR codes generated locally.",
    formulaLabel: "SVG / PNG Matrix",
    iconKey: "qrCode",
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    category: "Technology",
    description: "Cryptographic passwords via Web Crypto entropy.",
    formulaLabel: "CSPRNG Entropy",
    iconKey: "shieldKey",
  },
  {
    slug: "bmi-calculator",
    name: "BMI Calculator",
    category: "Math",
    description: "Metric & imperial BMI, WHO tiers, and healthy targets.",
    formulaLabel: "BMI = kg / m²",
    iconKey: "scale",
  },
];

export const AI_WORKFLOWS_PREVIEW: AiWorkflowPreview[] = [
  {
    id: "writing-assistant",
    title: "AI Writing Assistant",
    summary: "Refine briefs, product copy, and clear editorial drafts.",
    samplePrompt:
      "Draft a concise launch brief for a developer productivity suite focused on speed and clarity.",
    sampleFocus: "Structured hierarchy, zero fluff.",
  },
  {
    id: "project-planner",
    title: "Project Planner",
    summary: "Turn raw ideas into clear milestones and deliverables.",
    samplePrompt:
      "Break down an 8-week analytics MVP into weekly engineering milestones and key risks.",
    sampleFocus: "Milestones, dependencies, verification.",
  },
  {
    id: "content-ideas",
    title: "Content Idea Generator",
    summary: "Generate fresh article angles and product hooks.",
    samplePrompt:
      "Suggest 6 article ideas connecting interface design with calm productivity.",
    sampleFocus: "Original hooks, audience fit.",
  },
  {
    id: "document-summarizer",
    title: "Document Summarizer",
    summary: "Distill specs, notes, and transcripts into action items.",
    samplePrompt:
      "Extract core decisions, open risks, and next actions from this architecture review.",
    sampleFocus: "Decisions, risks, next steps.",
  },
];

export const EXPLORE_CATEGORIES_PREVIEW: ExploreCategoryPreview[] = [
  {
    id: "ai-technology",
    name: "AI & Technology",
    description: "AI workflows and modern systems.",
    accent: "violet",
    iconKey: "cpu",
  },
  {
    id: "productivity",
    name: "Productivity",
    description: "Timers, tasks, and clarity.",
    accent: "cyan",
    iconKey: "layers",
  },
  {
    id: "business",
    name: "Business",
    description: "Pricing, margins, and planning.",
    accent: "blue",
    iconKey: "briefcase",
  },
  {
    id: "finance",
    name: "Finance",
    description: "Interest, GST, EMI, and yield.",
    accent: "cyan",
    iconKey: "wallet",
  },
  {
    id: "design",
    name: "Design",
    description: "Typography and glass craft.",
    accent: "violet",
    iconKey: "palette",
  },
  {
    id: "development",
    name: "Development",
    description: "Security generators and utilities.",
    accent: "blue",
    iconKey: "code",
  },
  {
    id: "education",
    name: "Education",
    description: "Guides and formula walkthroughs.",
    accent: "violet",
    iconKey: "graduation",
  },
  {
    id: "creativity",
    name: "Creativity",
    description: "Brainstorming and framing.",
    accent: "cyan",
    iconKey: "sparkles",
  },
  {
    id: "utilities",
    name: "Utilities",
    description: "Everyday converters and counters.",
    accent: "blue",
    iconKey: "sliders",
  },
];

export const WORKSPACE_MODULES = [
  {
    title: "Projects & Roadmaps",
    metric: "Milestones",
    detail: "Track builds from idea to completion with clear status.",
  },
  {
    title: "Tasks & Deadlines",
    metric: "Execution",
    detail: "Prioritize checklists, due dates, and daily deliverables.",
  },
  {
    title: "Notes & Saved Tools",
    metric: "Quick Recall",
    detail: "Pin favorite tools and keep notes beside every project.",
  },
] as const;

export const LABS_PREVIEW_ITEMS: LabPreviewItem[] = [
  {
    id: "semantic-canvas",
    title: "Semantic Idea Synthesizer",
    stage: "Beta",
    description: "Turn notes and tool outputs into cohesive outlines.",
    capability: "Multi-step reasoning",
  },
  {
    id: "formula-sandbox",
    title: "Scenario Sensitivity Curves",
    stage: "Preview",
    description: "Compare growth and pricing curves side by side.",
    capability: "Live chart matrix",
  },
  {
    id: "workflow-chaining",
    title: "Studio-to-Project Pipelines",
    stage: "Research",
    description: "Convert AI Studio plans into workspace tasks.",
    capability: "Task extraction",
  },
];

export const KNOWLEDGE_PREVIEW_ARTICLES: KnowledgeArticlePreview[] = [
  {
    slug: "designing-calm-digital-workspaces",
    title: "Designing Calm Digital Workspaces",
    category: "Innovation",
    excerpt: "Clear hierarchy and translucent surfaces with zero visual clutter.",
    readTime: "6 min read",
  },
  {
    slug: "server-first-ai-architecture",
    title: "Server-First AI Workflow Security",
    category: "Artificial Intelligence",
    excerpt: "Key isolation, Zod validation, and server-side rate limiting.",
    readTime: "8 min read",
  },
  {
    slug: "compound-leverage-micro-tools",
    title: "Leverage of Deterministic Micro-Tools",
    category: "Productivity",
    excerpt: "Zero-friction calculators integrated alongside your notes.",
    readTime: "5 min read",
  },
];

export const WHY_NEXORA_PILLARS = [
  {
    title: "Unified by Design",
    description: "Tools, AI workflows, knowledge, and workspaces under one system.",
  },
  {
    title: "Zero-Friction Utility",
    description: "Instant client-side calculators with no mandatory login walls.",
  },
  {
    title: "Security First",
    description: "Server-verified auth, RLS policies, and strict input validation.",
  },
  {
    title: "Built to Scale",
    description: "Turn quick calculations into tracked projects and notes.",
  },
] as const;
