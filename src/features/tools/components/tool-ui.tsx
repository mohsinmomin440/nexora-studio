"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  RotateCcw,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { SaveToolButton } from "@/features/tools/components/save-tool-button";
import { ToolIcon } from "@/features/tools/components/tool-icon";
import type { ToolDefinition } from "@/features/tools/types";
import { cn } from "@/lib/utils/cn";

export function formatMetric(value: number, maxDecimals = 2): string {
  if (!Number.isFinite(value)) return "0";
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  }).format(value);
}

export function useCopyText() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copy = async (text: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return { copied, copy };
}

export function ToolShell({
  tool,
  relatedTools,
  children,
}: {
  tool: ToolDefinition;
  relatedTools: ToolDefinition[];
  children: React.ReactNode;
}) {
  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/tools"
            className="glass-pill inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--nexora-text)] transition-colors hover:border-[var(--nexora-border-strong)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Tools
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="cyan">{tool.category}</Badge>
            <code className="glass-pill rounded-full px-3 py-1 font-mono text-xs text-[var(--nexora-muted)]">
              {tool.formula}
            </code>
            <SaveToolButton
              toolSlug={tool.slug}
              toolName={tool.name}
              category={tool.category}
            />
          </div>
        </div>

        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
          <div className="glass-panel-strong flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[var(--nexora-cyan)]">
            <ToolIcon iconKey={tool.iconKey} className="h-7 w-7" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-4xl">
              {tool.name}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--nexora-muted)] sm:text-base">
              {tool.description}
            </p>
          </div>
        </div>

        {children}

        {relatedTools.length > 0 && (
          <section aria-labelledby="related-tools-heading" className="mt-16">
            <div className="mb-5 flex items-center justify-between">
              <h2
                id="related-tools-heading"
                className="font-display text-xl font-bold text-[var(--nexora-text)]"
              >
                Related Tools
              </h2>
              <Link
                href="/tools"
                className="text-xs font-medium text-[var(--nexora-cyan)] hover:underline"
              >
                Browse full directory
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {relatedTools.map((rel) => (
                <Link key={rel.slug} href={`/tools/${rel.slug}`} className="group block">
                  <GlassCard variant="interactive" className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--nexora-border-strong)] bg-[var(--nexora-accent)]/12 text-[var(--nexora-accent)]">
                          <ToolIcon iconKey={rel.iconKey} className="h-4 w-4" />
                        </div>
                        <Badge variant="default">{rel.category}</Badge>
                      </div>
                      <h3 className="mt-4 font-display text-base font-semibold text-[var(--nexora-text)]">
                        {rel.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--nexora-muted)]">
                        {rel.shortDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-1 text-xs font-medium text-[var(--nexora-cyan)]">
                      <span>Open</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </div>
                  </GlassCard>
                </Link>
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}

export function ToolField({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="text-xs font-semibold tracking-wide text-[var(--nexora-text)] uppercase"
        >
          {label}
        </label>
        {hint && <span className="text-xs text-[var(--nexora-muted)]">{hint}</span>}
      </div>
      {children}
      {error && (
        <p className="text-xs text-rose-500 dark:text-rose-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

const INPUT_BASE =
  "w-full rounded-xl border border-[var(--nexora-border)] bg-white/45 px-3.5 py-2.5 text-sm text-[var(--nexora-text)] placeholder:text-[var(--nexora-muted)]/75 backdrop-blur-md transition-colors focus:border-[var(--nexora-cyan)] focus:outline-none dark:bg-white/[0.06]";

export function ToolInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(INPUT_BASE, className)} {...props} />;
}

export function ToolSelect({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(INPUT_BASE, "cursor-pointer", className)} {...props}>
      {children}
    </select>
  );
}

export function ToolTextarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(INPUT_BASE, "resize-y", className)} {...props} />;
}

export function ToolErrorBanner({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/12 p-3.5 text-sm text-rose-600 dark:text-rose-300"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

export function ToolActionRow({
  onReset,
  copyText,
  copyLabel = "Copy Result",
  extra,
}: {
  onReset?: () => void;
  copyText?: string;
  copyLabel?: string;
  extra?: React.ReactNode;
}) {
  const { copied, copy } = useCopyText();

  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-2">
      {copyText !== undefined && (
        <Button
          variant="primary"
          size="sm"
          disabled={!copyText}
          onClick={() => copy(copyText)}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              {copyLabel}
            </>
          )}
        </Button>
      )}
      {onReset && (
        <Button variant="glass" size="sm" onClick={onReset}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </Button>
      )}
      {extra}
    </div>
  );
}

export function ToolStatGrid({
  items,
}: {
  items: Array<{ label: string; value: string; accent?: "cyan" | "violet" | "default" }>;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label} className="glass-pill rounded-xl p-3.5">
          <p className="text-[11px] font-medium tracking-wider text-[var(--nexora-muted)] uppercase">
            {item.label}
          </p>
          <p
            className={cn(
              "mt-1 font-display text-lg font-bold",
              item.accent === "cyan"
                ? "text-[var(--nexora-cyan)]"
                : item.accent === "violet"
                  ? "text-[var(--nexora-accent)]"
                  : "text-[var(--nexora-text)]"
            )}
          >
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export function ToolModeTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: Array<{ id: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--nexora-border)] bg-white/25 p-1 backdrop-blur-md dark:bg-white/[0.04]"
    >
      {options.map((opt) => {
        const selected = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(opt.id)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
              selected
                ? "glass-pill text-[var(--nexora-text)]"
                : "text-[var(--nexora-muted)] hover:text-[var(--nexora-text)]"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
