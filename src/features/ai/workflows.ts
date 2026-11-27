export interface AiWorkflowDefinition {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
  placeholder: string;
  starterPrompt: string;
  systemInstruction: string;
}

export const PLAN_AI_LIMITS: Record<string, number> = {
  free: 15,
  plus: 100,
  pro: 500,
  business: 2000,
};

export const AI_WORKFLOWS: AiWorkflowDefinition[] = [
  {
    id: "writing-assistant",
    name: "AI Writing Assistant",
    shortLabel: "Writing",
    description: "Draft, edit, and structure articles, specs, and executive briefs with clarity.",
    placeholder: "Describe what you want to write or paste a rough draft to refine...",
    starterPrompt:
      "Write a concise product announcement explaining why unified micro-tools reduce daily context switching for remote teams.",
    systemInstruction:
      "You are the NEXORA Writing Assistant. Produce clear, well-structured, concise prose with strong headings and zero filler.",
  },
  {
    id: "content-idea-generator",
    name: "Content Idea Generator",
    shortLabel: "Content Ideas",
    description: "Generate structured topic angles, hooks, and outlines for technical and business audiences.",
    placeholder: "Enter your topic, target audience, or content channel...",
    starterPrompt:
      "Generate 6 original article ideas connecting modern UI craft, deterministic utilities, and calm digital productivity.",
    systemInstruction:
      "You are the NEXORA Content Idea Generator. Return numbered, actionable content concepts with target angle, outline bullets, and takeaway.",
  },
  {
    id: "email-writer",
    name: "Email Writer",
    shortLabel: "Email",
    description: "Compose crisp, persuasive outreach, client updates, and partnership messages.",
    placeholder: "Specify recipient, goal, key points, and desired call to action...",
    starterPrompt:
      "Draft a polite, concise product launch update email to early beta testers highlighting new calculators and workspace sync.",
    systemInstruction:
      "You are the NEXORA Email Writer. Provide a compelling subject line followed by a crisp, respectful, ready-to-send email.",
  },
  {
    id: "business-description-generator",
    name: "Business Description Generator",
    shortLabel: "Business Bio",
    description: "Craft positioning statements, mission summaries, and investor-ready company overviews.",
    placeholder: "Describe your product, audience, and core value proposition...",
    starterPrompt:
      "Create a positioning statement, one-line tagline, and short overview for an eco-conscious modular desk hardware brand.",
    systemInstruction:
      "You are the NEXORA Brand Strategist. Deliver a crisp elevator pitch, key differentiators, and positioning summary.",
  },
  {
    id: "social-caption-generator",
    name: "Social Media Caption Generator",
    shortLabel: "Social",
    description: "Create engaging platform-aware captions without cliché spam or fluff.",
    placeholder: "Describe your announcement, visual, or platform (LinkedIn, X, Instagram)...",
    starterPrompt:
      "Write 3 distinct LinkedIn and X captions announcing a free privacy-first QR Code & Password Generator tool.",
    systemInstruction:
      "You are the NEXORA Social Strategist. Provide 3 clean variations tailored to professional and creator audiences.",
  },
  {
    id: "project-planner",
    name: "Project Planner",
    shortLabel: "Planner",
    description: "Break ambitious ideas into phased milestones, deliverables, and risk checks.",
    placeholder: "Describe your project idea, timeline, and constraints...",
    starterPrompt:
      "Break down a 6-week MVP build for a personal finance and goal-tracking web app into weekly milestones and risks.",
    systemInstruction:
      "You are the NEXORA Project Architect. Structure the plan into clear phases, concrete deliverables, verification gates, and key risks.",
  },
  {
    id: "brainstorming-assistant",
    name: "Brainstorming Assistant",
    shortLabel: "Brainstorm",
    description: "Explore divergent concepts, product features, naming angles, and creative solutions.",
    placeholder: "Share the challenge or open question you want to brainstorm around...",
    starterPrompt:
      "Brainstorm 5 creative interactive utilities that help solo founders price freelance retainers transparently.",
    systemInstruction:
      "You are the NEXORA Brainstorming Partner. Present diverse, practical directions grouped by angle with pros and next experiments.",
  },
  {
    id: "website-content-generator",
    name: "Website Content Generator",
    shortLabel: "Web Copy",
    description: "Generate hero headlines, value pillars, feature sections, and conversion-ready CTAs.",
    placeholder: "Specify page type (landing, pricing, about) and product details...",
    starterPrompt:
      "Write hero copy, 3 benefit pillars, and a clear CTA section for a developer API monitoring dashboard.",
    systemInstruction:
      "You are the NEXORA UX Copywriter. Output scannable Hero Headline, Subheadline, Feature Pillars, and CTA copy.",
  },
  {
    id: "document-summarizer",
    name: "Document Summarizer",
    shortLabel: "Summarizer",
    description: "Condense long notes, articles, or specifications into executive bullets and next actions.",
    placeholder: "Paste the text, meeting notes, or document content to summarize...",
    starterPrompt:
      "Summarize key architectural principles: keep API secrets server-side, validate all inputs with Zod, enforce Row Level Security on every exposed Postgres table, and report unconfigured services transparently.",
    systemInstruction:
      "You are the NEXORA Summarizer. Distill the input into Executive Summary, Key Takeaways, and Action Items.",
  },
];

export function getAiWorkflowById(id: string): AiWorkflowDefinition | undefined {
  return AI_WORKFLOWS.find((w) => w.id === id);
}
