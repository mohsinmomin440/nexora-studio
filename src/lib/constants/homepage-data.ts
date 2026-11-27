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
    value: "15+ Utilities",
    detail: "Instant, client-side math, finance, productivity, and developer utilities with zero login required.",
  },
  {
    id: "ai-workflows",
    label: "AI Studio",
    value: "9 Workflows",
    detail: "Server-secured generative workflows for writing, planning, summarizing, and structured ideation.",
  },
  {
    id: "workspace-sync",
    label: "Unified Workspace",
    value: "Projects & Notes",
    detail: "Organize projects, deadlines, saved utilities, and AI conversation history under one roof.",
  },
  {
    id: "security-first",
    label: "Architecture",
    value: "RLS Protected",
    detail: "Built with TypeScript, server-side authorization, Row Level Security, and accessible glass UI.",
  },
] as const;

export const FEATURED_TOOLS_PREVIEW: FeaturedToolPreview[] = [
  {
    slug: "compound-interest-calculator",
    name: "Compound Interest",
    category: "Finance",
    description:
      "Model compounding growth across monthly, quarterly, or annual intervals with clear principal vs. interest breakdowns.",
    formulaLabel: "A = P(1 + r/n)^(nt)",
    iconKey: "landmark",
  },
  {
    slug: "emi-calculator",
    name: "EMI Calculator",
    category: "Finance",
    description:
      "Compute monthly loan installments, total interest payable, and principal amortization accurately.",
    formulaLabel: "P × r × (1+r)^n / ((1+r)^n - 1)",
    iconKey: "calculator",
  },
  {
    slug: "pomodoro-timer",
    name: "Pomodoro Timer",
    category: "Productivity",
    description:
      "Structured 25/5 deep-work focus intervals with customizable durations and unobtrusive session controls.",
    formulaLabel: "25m Focus / 5m Reset",
    iconKey: "clock",
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    category: "Technology",
    description:
      "Generate crisp vector QR codes for URLs, credentials, or quick sharing with instant export.",
    formulaLabel: "SVG / PNG Matrix",
    iconKey: "qrCode",
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    category: "Technology",
    description:
      "Create cryptographically random passwords using Web Crypto APIs with tunable character sets.",
    formulaLabel: "CSPRNG Entropy",
    iconKey: "shieldKey",
  },
  {
    slug: "pricing-calculator",
    name: "Pricing Calculator",
    category: "Business",
    description:
      "Calculate unit costs, target margins, markup ratios, and final selling prices cleanly.",
    formulaLabel: "Cost / (1 - Margin)",
    iconKey: "tag",
  },
];

export const AI_WORKFLOWS_PREVIEW: AiWorkflowPreview[] = [
  {
    id: "writing-assistant",
    title: "AI Writing Assistant",
    summary: "Refine technical briefs, product copy, and clear editorial drafts with structured tone control.",
    samplePrompt:
      "Draft an executive launch overview for a cross-platform developer productivity suite focusing on clarity and speed.",
    sampleFocus: "Structured clarity, concise hierarchy, zero fluff.",
  },
  {
    id: "project-planner",
    title: "Project Planner",
    summary: "Turn raw ideas into milestone-based execution plans with dependencies and deliverables.",
    samplePrompt:
      "Break down an 8-week MVP build for an interactive analytics platform into weekly engineering milestones.",
    sampleFocus: "Milestones, risks, technical scope, verification.",
  },
  {
    id: "content-ideas",
    title: "Content Idea Generator",
    summary: "Explore fresh angles across product positioning, technical tutorials, and thought leadership.",
    samplePrompt:
      "Generate 6 deep-dive article concepts connecting modern interface engineering with calm productivity systems.",
    sampleFocus: "Original angles, audience fit, actionable hooks.",
  },
  {
    id: "document-summarizer",
    title: "Document Summarizer",
    summary: "Distill long specifications, meeting transcripts, or research notes into executive bullets.",
    samplePrompt:
      "Extract core decisions, open risks, and next actions from this product architecture review.",
    sampleFocus: "Key decisions, action items, constraints.",
  },
];

export const EXPLORE_CATEGORIES_PREVIEW: ExploreCategoryPreview[] = [
  {
    id: "ai-technology",
    name: "AI & Technology",
    description: "Intelligent assistants, automation patterns, and emerging systems.",
    accent: "violet",
    iconKey: "cpu",
  },
  {
    id: "productivity",
    name: "Productivity",
    description: "Focus timers, task workflows, and cognitive clarity utilities.",
    accent: "cyan",
    iconKey: "layers",
  },
  {
    id: "business",
    name: "Business",
    description: "Pricing models, margins, positioning, and operational planning.",
    accent: "blue",
    iconKey: "briefcase",
  },
  {
    id: "finance",
    name: "Finance",
    description: "Interest modeling, GST calculations, EMIs, and margin math.",
    accent: "cyan",
    iconKey: "wallet",
  },
  {
    id: "design",
    name: "Design",
    description: "Visual systems, typographic hierarchy, and glassmorphism craft.",
    accent: "violet",
    iconKey: "palette",
  },
  {
    id: "development",
    name: "Development",
    description: "Security generators, encoding helpers, and web architecture.",
    accent: "blue",
    iconKey: "code",
  },
  {
    id: "education",
    name: "Education",
    description: "Structured tutorials, formula walkthroughs, and skill guides.",
    accent: "violet",
    iconKey: "graduation",
  },
  {
    id: "creativity",
    name: "Creativity",
    description: "Brainstorming workflows, narrative framing, and concept sparks.",
    accent: "cyan",
    iconKey: "sparkles",
  },
  {
    id: "utilities",
    name: "Utilities",
    description: "Everyday converters, counters, and deterministic micro-tools.",
    accent: "blue",
    iconKey: "sliders",
  },
];

export const WORKSPACE_MODULES = [
  {
    title: "Projects & Roadmaps",
    metric: "Structured Initiatives",
    detail: "Track active builds from early concept through shipping milestones with clear status states.",
  },
  {
    title: "Task & Deadline Flow",
    metric: "Actionable Execution",
    detail: "Break projects into focused deliverables with due dates, completion tracking, and priorities.",
  },
  {
    title: "Connected Notes & Saved Tools",
    metric: "Instant Recall",
    detail: "Pin your favorite calculators and keep research notes alongside every active workspace project.",
  },
] as const;

export const LABS_PREVIEW_ITEMS: LabPreviewItem[] = [
  {
    id: "semantic-canvas",
    title: "Semantic Idea Synthesizer",
    stage: "Beta",
    description: "Transform fragmented notes and tool outputs into cohesive architecture outlines inside one canvas.",
    capability: "Multi-step reasoning preview",
  },
  {
    id: "formula-sandbox",
    title: "Interactive Scenario Modeling",
    stage: "Preview",
    description: "Compare side-by-side financial and pricing variables with real-time visual sensitivity curves.",
    capability: "Live parameter matrix",
  },
  {
    id: "workflow-chaining",
    title: "Studio-to-Project Pipelines",
    stage: "Research",
    description: "Route generated AI Studio project plans directly into structured workspace tasks with one click.",
    capability: "Automated task extraction",
  },
];

export const KNOWLEDGE_PREVIEW_ARTICLES: KnowledgeArticlePreview[] = [
  {
    slug: "designing-calm-digital-workspaces",
    title: "Designing Calm Digital Workspaces with Translucent Depth",
    category: "Innovation",
    excerpt:
      "How intentional hierarchy, disciplined contrast, and subtle glass surfaces reduce cognitive friction in complex software.",
    readTime: "6 min read",
  },
  {
    slug: "server-first-ai-architecture",
    title: "Building Secure Server-First AI Workflows in Modern Web Apps",
    category: "Artificial Intelligence",
    excerpt:
      "Why API key isolation, Zod input validation, and rate limiting belong at the server boundary from day one.",
    readTime: "8 min read",
  },
  {
    slug: "compound-leverage-micro-tools",
    title: "The Compound Leverage of Deterministic Micro-Tools",
    category: "Productivity",
    excerpt:
      "Why fast, zero-friction calculators and text utilities save hours every week when integrated directly beside your notes.",
    readTime: "5 min read",
  },
];

export const WHY_NEXORA_PILLARS = [
  {
    title: "Unified by Design",
    description:
      "Replace scattered browser tabs with a cohesive ecosystem where tools, AI workflows, knowledge, and workspaces share one visual language.",
  },
  {
    title: "Zero-Friction Utility",
    description:
      "Core digital calculators and utilities run instantly in the browser without mandatory sign-up walls or cluttered ads.",
  },
  {
    title: "Security Without Compromise",
    description:
      "Server-verified authentication, Row Level Security policies, validated inputs, and strict secret isolation protect every user workspace.",
  },
  {
    title: "Built to Scale with Ideas",
    description:
      "Start with a quick calculation or brainstorm, then organize outcomes into structured projects, tasks, and long-term notes.",
  },
] as const;
