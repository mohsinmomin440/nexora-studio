import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

export type ButtonVariant = "primary" | "secondary" | "glass" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[linear-gradient(135deg,var(--nexora-accent),#4F6CF0_55%,var(--nexora-cyan))] text-white shadow-[0_12px_32px_-8px_rgba(117,101,219,0.6),inset_0_1px_0_rgba(255,255,255,0.45)] hover:brightness-110 active:scale-[0.99] border border-white/30",
  secondary:
    "glass-panel-strong text-[var(--nexora-text)] hover:border-[var(--nexora-border-strong)]",
  glass:
    "glass-pill text-[var(--nexora-text)] hover:border-[var(--nexora-border-strong)] hover:shadow-[var(--nexora-shadow-glow)]",
  ghost:
    "bg-transparent text-[var(--nexora-muted)] hover:text-[var(--nexora-text)] hover:bg-white/10 dark:hover:bg-white/8",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs rounded-xl gap-1.5",
  md: "h-10 px-4.5 text-sm rounded-xl gap-2",
  lg: "h-12 px-6 text-sm sm:text-base rounded-2xl gap-2.5",
};

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(
    "inline-flex items-center justify-center font-medium whitespace-nowrap transition-all duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-50",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}

interface ButtonLinkProps extends React.ComponentPropsWithoutRef<typeof Link> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}
