import type { KnowledgeArticle, KnowledgeCategory } from "@/features/knowledge/types";

export const KNOWLEDGE_CATEGORIES: KnowledgeCategory[] = [
  "Artificial Intelligence",
  "Technology",
  "Business",
  "Productivity",
  "Innovation",
  "Tutorials",
  "Digital Skills",
];

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    slug: "designing-calm-digital-workspaces",
    title: "Designing Calm Digital Workspaces with Translucent Depth",
    category: "Innovation",
    excerpt:
      "How intentional hierarchy, disciplined contrast, and subtle glass surfaces reduce cognitive friction in complex software.",
    readTime: "6 min read",
    publishedLabel: "Editorial Feature",
    featured: true,
    tags: ["Glassmorphism", "UI Systems", "Design"],
    sections: [
      {
        heading: "Why Depth Beats Visual Noise",
        paragraphs: [
          "Modern productivity applications often overload users with competing banners, dense tables, and opaque containers that hide spatial relationships. Translucent glass layers restore clear hierarchy when paired with disciplined spacing and restrained ambient color.",
          "When foreground panels sit lightly over soft light sources, users intuitively understand which elements belong to primary navigation, which controls float interactively, and which cards represent deep content.",
        ],
      },
      {
        heading: "Engineering Readability in Light and Dark Themes",
        paragraphs: [
          "Glassmorphism fails when contrast is sacrificed for novelty. Effective frosted surfaces balance optical backdrop blur with sharp top-edge specular borders and strong foreground typography.",
          "In dark interfaces, high-luminance text over calibrated indigo-slate translucency minimizes glare. In daylight environments, frosted white surfaces with soft violet and cyan undertones keep edges distinct without harsh drop shadows.",
        ],
      },
      {
        heading: "From Aesthetics to Workflow Speed",
        paragraphs: [
          "A calm interface shortens time-to-action. By unifying navigation, utility calculators, AI workflows, and workspace notes under consistent component tokens, users transfer muscle memory effortlessly across every screen.",
        ],
      },
    ],
  },
  {
    slug: "server-first-ai-architecture",
    title: "Building Secure Server-First AI Workflows in Modern Web Apps",
    category: "Artificial Intelligence",
    excerpt:
      "Why API key isolation, Zod input validation, and rate limiting belong at the server boundary from day one.",
    readTime: "8 min read",
    publishedLabel: "Architecture Guide",
    featured: true,
    tags: ["AI Studio", "Security", "Next.js"],
    sections: [
      {
        heading: "Never Ship Provider Credentials to the Browser",
        paragraphs: [
          "Client-side calls to third-party generative endpoints expose secret keys inside network inspectors and bundled JavaScript. Every production AI feature should route requests through authenticated Next.js Route Handlers or Server Actions.",
          "Keeping credentials in server-only environment variables also lets teams switch models, enforce prompt formatting, and inspect telemetry centrally without redeploying frontend clients.",
        ],
      },
      {
        heading: "Schema Validation and Rate Controls",
        paragraphs: [
          "Unbounded prompt inputs invite abuse and unpredictable billing spikes. Validating workflow identifiers, payload lengths, and user quotas with Zod before invoking a model protects reliability and cost predictability.",
        ],
      },
      {
        heading: "Graceful Unconfigured States",
        paragraphs: [
          "When provider keys are missing in local or staging environments, production applications should fail transparently with actionable setup instructions rather than fabricating simulated AI responses.",
        ],
      },
    ],
  },
  {
    slug: "compound-leverage-micro-tools",
    title: "The Compound Leverage of Deterministic Micro-Tools",
    category: "Productivity",
    excerpt:
      "Why fast, zero-friction calculators and text utilities save hours every week when integrated directly beside your notes.",
    readTime: "5 min read",
    publishedLabel: "Workflow Essay",
    featured: true,
    tags: ["Tools", "Focus", "Execution"],
    sections: [
      {
        heading: "Eliminating Tab-Switching Tax",
        paragraphs: [
          "Checking loan amortization, computing a margin target, formatting text identifiers, or generating a QR code often sends builders into ad-heavy search results. Each detour breaks focus and fragments momentum.",
          "Consolidating deterministic utilities inside one fast, login-free directory eliminates friction while delivering verified mathematical formulas.",
        ],
      },
      {
        heading: "Client-Side Speed Meets Workspace Persistence",
        paragraphs: [
          "Calculators and generators execute instantaneously in the browser with zero server round-trips. When paired with saved tool bookmarks and project notes, quick numerical checks feed directly into long-term planning.",
        ],
      },
    ],
  },
  {
    slug: "margin-vs-markup-pricing-clarity",
    title: "Margin vs. Markup: Pricing Foundations for Digital Builders",
    category: "Business",
    excerpt:
      "Understand the mathematical distinction between gross margin and markup so product pricing never erodes profitability.",
    readTime: "6 min read",
    publishedLabel: "Business Playbook",
    tags: ["Pricing", "Finance", "Strategy"],
    sections: [
      {
        heading: "Why Teams Confuse Margin and Markup",
        paragraphs: [
          "Markup expresses profit as a percentage of unit cost, whereas gross margin expresses profit as a percentage of final selling price. Treating a 30% markup as a 30% margin yields only a 23.08% margin—a costly mistake at scale.",
          "Using Price = Cost / (1 - Target Margin) guarantees your revenue retains the intended contribution toward overhead and growth.",
        ],
      },
      {
        heading: "Factoring Fixed Overhead into Break-Even Math",
        paragraphs: [
          "Unit profit only tells half the story. Dividing fixed monthly overhead by contribution profit per unit reveals exact break-even volume before launching discounts or promotional bundles.",
        ],
      },
    ],
  },
  {
    slug: "cryptographic-entropy-and-password-hygiene",
    title: "Understanding Cryptographic Entropy in Modern Password Design",
    category: "Technology",
    excerpt:
      "How Web Crypto CSPRNG randomness and character-pool size work together to resist brute-force guessing.",
    readTime: "5 min read",
    publishedLabel: "Security Primer",
    tags: ["Security", "CSPRNG", "Technology"],
    sections: [
      {
        heading: "Why Math.random() Is Not Enough",
        paragraphs: [
          "Standard pseudo-random number generators like Math.random() are designed for simulations and UI animations, not security-sensitive tokens. Browser password utilities should always draw from window.crypto.getRandomValues().",
          "Using rejection sampling over Uint32Array indices removes modulo bias so every character in the selected pool appears with uniform probability.",
        ],
      },
      {
        heading: "Length Beats Predictable Complexity",
        paragraphs: [
          "Entropy scales linearly with length via L × log2(poolSize). Moving from 10 to 18 characters multiplies resistance dramatically while avoiding brittle substitution patterns.",
        ],
      },
    ],
  },
  {
    slug: "structuring-deep-work-with-pomodoro-cycles",
    title: "Structuring Deep Work with Adaptive Focus Cycles",
    category: "Productivity",
    excerpt:
      "How intentional 25-to-50 minute timeboxing reduces context switching and builds sustainable daily output.",
    readTime: "4 min read",
    publishedLabel: "Focus Guide",
    tags: ["Pomodoro", "Time Management", "Habits"],
    sections: [
      {
        heading: "Protecting Attention Blocks",
        paragraphs: [
          "High-leverage creative and engineering tasks require uninterrupted ramp-up time. Framing work in bounded sprint intervals lowers procrastination while making breaks deliberate rather than reactive.",
        ],
      },
      {
        heading: "Pairing Focus Timers with Concrete Deliverables",
        paragraphs: [
          "Before starting a cycle, write down a single observable output—such as completing one calculator formula or drafting a technical spec—so every session concludes with measurable progress.",
        ],
      },
    ],
  },
  {
    slug: "step-by-step-compound-growth-modeling",
    title: "Tutorial: Modeling Compound Growth & Effective Annual Yield",
    category: "Tutorials",
    excerpt:
      "A practical walkthrough on comparing nominal interest rates across monthly, quarterly, and annual compounding.",
    readTime: "6 min read",
    publishedLabel: "Interactive Tutorial",
    tags: ["Tutorial", "Compound Interest", "Math"],
    sections: [
      {
        heading: "Nominal Rate vs. Effective Annual Rate (EAR)",
        paragraphs: [
          "Two financial instruments advertising an 8% nominal rate can deliver different outcomes depending on compounding frequency. Monthly compounding applies (0.08 / 12) twelve times per year, raising the effective annual return above 8.30%.",
          "Try entering different compounding frequencies inside the NEXORA Compound Interest Calculator to compare year-by-year accumulation curves immediately.",
        ],
      },
    ],
  },
  {
    slug: "digital-fluency-for-modern-creators",
    title: "Core Digital Skills for Builders in an AI-Assisted Era",
    category: "Digital Skills",
    excerpt:
      "Why analytical literacy, clear prompting, quantitative modeling, and systems thinking amplify AI leverage.",
    readTime: "7 min read",
    publishedLabel: "Skills Brief",
    tags: ["Digital Skills", "AI", "Systems Thinking"],
    sections: [
      {
        heading: "Verification Remains a Human Superpower",
        paragraphs: [
          "Generative tools accelerate drafting and exploration, yet quantitative accuracy, architectural boundaries, and domain judgment still rely on clear human reasoning. Builders who pair AI workflows with deterministic calculators ship faster with fewer blind spots.",
        ],
      },
    ],
  },
];

export function getAllArticles(): KnowledgeArticle[] {
  return KNOWLEDGE_ARTICLES;
}

export function getArticleBySlug(slug: string): KnowledgeArticle | undefined {
  return KNOWLEDGE_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedArticles(
  slug: string,
  limit = 3
): KnowledgeArticle[] {
  const current = getArticleBySlug(slug);
  if (!current) return KNOWLEDGE_ARTICLES.slice(0, limit);

  const sameCat = KNOWLEDGE_ARTICLES.filter(
    (a) => a.slug !== slug && a.category === current.category
  );
  const others = KNOWLEDGE_ARTICLES.filter(
    (a) => a.slug !== slug && a.category !== current.category
  );

  return [...sameCat, ...others].slice(0, limit);
}
