import * as React from "react";
import { cn } from "@/lib/utils/cn";

type BadgeVariant = "default" | "accent" | "cyan" | "beta";

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  default:
    "glass-pill text-[var(--nexora-text)]/85",
  accent:
    "border-[var(--nexora-accent)]/40 bg-[var(--nexora-accent)]/16 text-[var(--nexora-accent)] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]",
  cyan:
    "border-[var(--nexora-cyan)]/42 bg-[var(--nexora-cyan)]/16 text-[var(--nexora-cyan)] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]",
  beta:
    "border-amber-400/45 bg-amber-400/16 text-amber-700 dark:text-amber-300 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]",
};

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        BADGE_CLASSES[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
