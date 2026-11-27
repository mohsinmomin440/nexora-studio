import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";

interface SectionHeadingProps {
  headingId?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  badgeVariant?: "default" | "accent" | "cyan" | "beta";
  className?: string;
}

export function SectionHeading({
  headingId,
  eyebrow,
  title,
  description,
  align = "center",
  badgeVariant = "accent",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center"
          ? "mx-auto max-w-2xl items-center text-center"
          : "max-w-2xl items-start text-left",
        className
      )}
    >
      {eyebrow && <Badge variant={badgeVariant}>{eyebrow}</Badge>}
      <h2
        id={headingId}
        className="font-display text-3xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-[var(--nexora-muted)] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
