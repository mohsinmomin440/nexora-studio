"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "strong" | "interactive";
  padding?: "none" | "sm" | "md" | "lg";
  "aria-labelledby"?: string;
}

const PADDING_MAP = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-7 sm:p-8",
} as const;

/**
 * Multi-layered frosted glass card with optical blur, diagonal specular sheen,
 * and luminous rim highlights calibrated for both NEXORA dark and light themes.
 */
export function GlassCard({
  variant = "default",
  padding = "md",
  className,
  children,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: GlassCardProps) {
  const baseStyle =
    variant === "strong" ? "glass-panel-strong" : "glass-panel";

  const interactiveStyle =
    variant === "interactive"
      ? "transition-all duration-300 hover:-translate-y-1 hover:border-[var(--nexora-border-strong)] hover:shadow-[var(--nexora-shadow-glow)] motion-reduce:hover:translate-y-0"
      : "";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[22px]",
        baseStyle,
        interactiveStyle,
        PADDING_MAP[padding],
        className
      )}
      role={ariaLabelledBy ? "region" : undefined}
      aria-labelledby={ariaLabelledBy}
      {...props}
    >
      {/* Diagonal glass sheen refraction */}
      <div
        aria-hidden="true"
        className="glass-sheen pointer-events-none absolute inset-0 opacity-85"
      />
      {/* Top specular glass rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[var(--nexora-highlight)] to-transparent"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
