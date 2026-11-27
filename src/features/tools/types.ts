export type ToolCategory =
  | "Math"
  | "Finance"
  | "Productivity"
  | "Technology"
  | "Business";

export type ToolIconKey =
  | "percent"
  | "barChart"
  | "arrowLeftRight"
  | "calculator"
  | "receipt"
  | "trendingUp"
  | "landmark"
  | "pieChart"
  | "clock"
  | "fileText"
  | "caseSensitive"
  | "qrCode"
  | "shieldKey"
  | "badgePercent"
  | "tag"
  | "scale";

export interface ToolDefinition {
  slug: string;
  name: string;
  category: ToolCategory;
  shortDescription: string;
  description: string;
  formula: string;
  iconKey: ToolIconKey;
  tags: string[];
  trending?: boolean;
  isNew?: boolean;
}
