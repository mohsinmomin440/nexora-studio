import type { ToolCategory, ToolDefinition } from "@/features/tools/types";

export const TOOL_CATEGORIES: ToolCategory[] = [
  "Math",
  "Finance",
  "Productivity",
  "Technology",
  "Business",
];

export const TOOLS_CATALOG: ToolDefinition[] = [
  // Math
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    category: "Math",
    shortDescription: "Solve percentage of value, ratio share, and percentage change instantly.",
    description:
      "Calculate percentages across three essential modes: finding X% of a number, determining what percentage one value is of another, and measuring percentage increase or decrease.",
    formula: "(Part / Whole) × 100",
    iconKey: "percent",
    tags: ["percentage", "ratio", "change", "math"],
    trending: true,
  },
  {
    slug: "average-calculator",
    name: "Average Calculator",
    category: "Math",
    shortDescription: "Compute mean, median, mode, min, max, range, and sum from any number list.",
    description:
      "Paste or type comma, space, or line-separated numbers to immediately calculate arithmetic mean, median, statistical mode, range, minimum, maximum, and total sum.",
    formula: "x̄ = (Σx) / n",
    iconKey: "barChart",
    tags: ["mean", "median", "mode", "statistics"],
  },
  {
    slug: "unit-converter",
    name: "Unit Converter",
    category: "Math",
    shortDescription: "Convert length, weight, temperature, digital storage, speed, and time.",
    description:
      "Perform accurate bidirectional conversions across engineering, physics, and everyday units with instant unit swapping and high-precision scaling.",
    formula: "Value × (BaseFrom / BaseTo)",
    iconKey: "arrowLeftRight",
    tags: ["units", "conversion", "metric", "temperature", "storage"],
    isNew: true,
  },
  {
    slug: "bmi-calculator",
    name: "BMI Calculator",
    category: "Math",
    shortDescription:
      "Calculate Body Mass Index, WHO classification, healthy weight range, and BMI Prime.",
    description:
      "Compute Body Mass Index cleanly across metric (kg/cm) or imperial (lbs/ft & in) measurements with WHO category guidance, ideal healthy weight targets, BMI Prime, and Ponderal Index.",
    formula: "BMI = kg / m²",
    iconKey: "scale",
    tags: ["bmi", "body mass index", "health", "weight", "height", "fitness", "calculator"],
    trending: true,
    isNew: true,
  },

  // Finance
  {
    slug: "emi-calculator",
    name: "EMI Calculator",
    category: "Finance",
    shortDescription: "Estimate monthly loan installments, total interest payable, and total cost.",
    description:
      "Plan home, auto, or personal loans with exact reducing-balance EMI formulas, zero-interest edge handling, and principal-to-interest share visibility.",
    formula: "P × r × (1+r)^n / ((1+r)^n - 1)",
    iconKey: "calculator",
    tags: ["loan", "emi", "mortgage", "interest", "finance"],
    trending: true,
  },
  {
    slug: "gst-calculator",
    name: "GST Calculator",
    category: "Finance",
    shortDescription: "Add or extract GST with automatic CGST and SGST tax splits.",
    description:
      "Calculate Goods and Services Tax in both GST-exclusive and GST-inclusive modes using quick tax slabs (5%, 12%, 18%, 28%) or any custom percentage.",
    formula: "GST = Base × (Rate / 100)",
    iconKey: "receipt",
    tags: ["gst", "tax", "invoice", "cgst", "sgst"],
  },
  {
    slug: "simple-interest-calculator",
    name: "Simple Interest Calculator",
    category: "Finance",
    shortDescription: "Compute linear interest accrual and total maturity value across years or months.",
    description:
      "Calculate straightforward interest earned or payable over a fixed principal, annual interest rate, and flexible time horizon.",
    formula: "SI = (P × R × T) / 100",
    iconKey: "trendingUp",
    tags: ["interest", "simple interest", "maturity", "finance"],
  },
  {
    slug: "compound-interest-calculator",
    name: "Compound Interest Calculator",
    category: "Finance",
    shortDescription: "Model compounding returns across daily, monthly, quarterly, or annual intervals.",
    description:
      "Project wealth growth over time with selectable compounding frequencies, effective annual rate computation, and a clear year-by-year compounding schedule.",
    formula: "A = P(1 + r/n)^(nt)",
    iconKey: "landmark",
    tags: ["compounding", "investment", "returns", "finance"],
    trending: true,
  },
  {
    slug: "profit-margin-calculator",
    name: "Profit Margin Calculator",
    category: "Finance",
    shortDescription: "Analyze gross profit, net margin percentage, and cost markup side by side.",
    description:
      "Compare cost price against selling revenue to calculate gross profit, profit margin percentage, and markup ratio with break-even awareness.",
    formula: "Margin = ((Rev - Cost) / Rev) × 100",
    iconKey: "pieChart",
    tags: ["margin", "markup", "profit", "finance"],
  },

  // Productivity
  {
    slug: "pomodoro-timer",
    name: "Pomodoro Timer",
    category: "Productivity",
    shortDescription: "Run customizable deep-work focus blocks with short and long break cycles.",
    description:
      "Stay focused with structured 25/5/15 work-and-rest intervals, custom timer durations, circular SVG progress, session tracking, and optional gentle chime alerts.",
    formula: "25m Focus / 5m Reset",
    iconKey: "clock",
    tags: ["timer", "focus", "pomodoro", "deep work"],
    trending: true,
  },
  {
    slug: "word-counter",
    name: "Word Counter",
    category: "Productivity",
    shortDescription: "Measure words, characters, sentences, reading time, and top keywords live.",
    description:
      "Analyze drafts in real time with exact word counts, character counts (with and without spaces), sentence/paragraph metrics, estimated reading time, and top keyword density.",
    formula: "Read Time ≈ Words / 200 wpm",
    iconKey: "fileText",
    tags: ["words", "characters", "writing", "reading time"],
  },
  {
    slug: "case-converter",
    name: "Case Converter",
    category: "Productivity",
    shortDescription: "Transform text between UPPER, lower, Title, Sentence, camel, snake, and kebab cases.",
    description:
      "Cleanly convert headlines, identifiers, and copy across eight standard formatting styles with instant clipboard copy and reset controls.",
    formula: "String → Normalized Case",
    iconKey: "caseSensitive",
    tags: ["text", "case", "camelCase", "snake_case", "formatting"],
    isNew: true,
  },

  // Technology
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    category: "Technology",
    shortDescription: "Generate crisp scannable SVG and PNG QR codes locally in your browser.",
    description:
      "Create high-contrast QR codes for URLs, text, or contact snippets with selectable error correction (L/M/Q/H), color controls, SVG copy, and PNG download.",
    formula: "ISO/IEC 18004 Matrix",
    iconKey: "qrCode",
    tags: ["qr", "svg", "png", "barcode", "sharing"],
    trending: true,
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    category: "Technology",
    shortDescription: "Create cryptographically random passwords using Web Crypto entropy.",
    description:
      "Generate strong, unbiased passwords via window.crypto.getRandomValues with configurable length, character classes, ambiguous character exclusion, and bit-entropy estimation.",
    formula: "Entropy = L × log₂(Pool)",
    iconKey: "shieldKey",
    tags: ["security", "password", "entropy", "csprng"],
    trending: true,
  },

  // Business
  {
    slug: "discount-calculator",
    name: "Discount Calculator",
    category: "Business",
    shortDescription: "Compute final sale price, stacked discounts, optional tax, and total savings.",
    description:
      "Evaluate single or stacked promotional discounts alongside optional sales tax to clearly show net savings, effective discount rate, and final checkout total.",
    formula: "Final = Price × (1 - d₁) × (1 - d₂)",
    iconKey: "badgePercent",
    tags: ["discount", "sale", "retail", "savings"],
    isNew: true,
  },
  {
    slug: "pricing-calculator",
    name: "Pricing Calculator",
    category: "Business",
    shortDescription: "Set optimal selling prices from unit cost, target margin or markup, and overhead.",
    description:
      "Calculate sustainable product or service pricing using target gross margin or markup percentage, unit profit, and optional fixed overhead break-even volume.",
    formula: "Price = Cost / (1 - Margin)",
    iconKey: "tag",
    tags: ["pricing", "margin", "markup", "break-even", "business"],
    isNew: true,
  },
];

export function getAllTools(): ToolDefinition[] {
  return TOOLS_CATALOG;
}

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS_CATALOG.find((tool) => tool.slug === slug);
}

export function getRelatedTools(slug: string, limit = 3): ToolDefinition[] {
  const current = getToolBySlug(slug);
  if (!current) return TOOLS_CATALOG.slice(0, limit);

  const sameCategory = TOOLS_CATALOG.filter(
    (t) => t.slug !== slug && t.category === current.category
  );
  const others = TOOLS_CATALOG.filter(
    (t) => t.slug !== slug && t.category !== current.category
  );

  return [...sameCategory, ...others].slice(0, limit);
}
