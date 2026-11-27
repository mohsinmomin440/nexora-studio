import {
  ArrowLeftRight,
  BadgePercent,
  BarChart3,
  Calculator,
  CaseSensitive,
  Clock,
  FileText,
  Landmark,
  Percent,
  PieChart,
  QrCode,
  Receipt,
  Scale,
  ShieldCheck,
  Tag,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { ToolIconKey } from "@/features/tools/types";

const TOOL_ICON_MAP: Record<ToolIconKey, LucideIcon> = {
  percent: Percent,
  barChart: BarChart3,
  arrowLeftRight: ArrowLeftRight,
  calculator: Calculator,
  receipt: Receipt,
  trendingUp: TrendingUp,
  landmark: Landmark,
  pieChart: PieChart,
  clock: Clock,
  fileText: FileText,
  caseSensitive: CaseSensitive,
  qrCode: QrCode,
  shieldKey: ShieldCheck,
  badgePercent: BadgePercent,
  tag: Tag,
  scale: Scale,
};

export function ToolIcon({
  iconKey,
  className,
}: {
  iconKey: ToolIconKey;
  className?: string;
}) {
  const Icon = TOOL_ICON_MAP[iconKey];
  return <Icon className={className} aria-hidden="true" />;
}
