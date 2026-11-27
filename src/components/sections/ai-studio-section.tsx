"use client";

import { useState } from "react";
import { ArrowRight, Bot, CheckCircle2, LockKeyhole, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { AI_WORKFLOWS_PREVIEW } from "@/lib/constants/homepage-data";
import { cn } from "@/lib/utils/cn";

export function AiStudioSection() {
  const [selectedId, setSelectedId] = useState(AI_WORKFLOWS_PREVIEW[0].id);
  const activeWorkflow =
    AI_WORKFLOWS_PREVIEW.find((w) => w.id === selectedId) ??
    AI_WORKFLOWS_PREVIEW[0];

  return (
    <section aria-labelledby="ai-studio-heading" className="overflow-x-clip py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              headingId="ai-studio-heading"
              align="left"
              eyebrow="NEXORA AI Studio"
              badgeVariant="accent"
              title="Turn raw thoughts into structured execution"
              description="Nine focused generative workflows built for writing, planning, summarizing, and brainstorming—routed through authenticated server APIs with rate limits and history persistence."
            />

            <div className="mt-7 flex flex-col gap-3">
              <div className="flex items-start gap-3 text-sm text-[var(--nexora-muted)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--nexora-cyan)]" aria-hidden="true" />
                <span>Dedicated tool selectors for writing, emails, plans, captions, and summaries</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-[var(--nexora-muted)]">
                <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-[var(--nexora-accent)]" aria-hidden="true" />
                <span>Server-side AI provider isolation—secret keys never reach browser bundles</span>
              </div>
            </div>

            <div className="mt-8">
              <ButtonLink href="/ai-studio" variant="primary" size="lg">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Launch AI Studio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-8 -z-10 h-64 w-64 rounded-full bg-[#22C5E8]/32 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-8 -z-10 h-64 w-64 rounded-full bg-[#7565DB]/36 blur-3xl"
            />
            <GlassCard variant="strong" padding="none" className="shadow-[var(--nexora-shadow-glow)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--nexora-border)] px-5 py-4 sm:px-6">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--nexora-accent)]/18 text-[var(--nexora-accent)]">
                    <Bot className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-[var(--nexora-text)]">
                      AI Studio Workflow Preview
                    </p>
                    <p className="text-xs text-[var(--nexora-muted)]">
                      Select a capability to preview workflow focus
                    </p>
                  </div>
                </div>
                <Badge variant="cyan">9 Workflows</Badge>
              </div>

              <div className="grid gap-6 p-5 sm:grid-cols-12 sm:p-6">
                <div
                  role="tablist"
                  aria-label="AI Studio preview workflows"
                  className="flex flex-col gap-2 sm:col-span-5"
                >
                  {AI_WORKFLOWS_PREVIEW.map((workflow) => {
                    const selected = workflow.id === activeWorkflow.id;
                    return (
                      <button
                        key={workflow.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setSelectedId(workflow.id)}
                        className={cn(
                          "rounded-xl border px-3.5 py-3 text-left transition-all cursor-pointer",
                          selected
                            ? "border-[var(--nexora-border-strong)] bg-[var(--nexora-accent)]/14 text-[var(--nexora-text)] shadow-[var(--nexora-shadow-sm)]"
                            : "border-transparent bg-transparent text-[var(--nexora-muted)] hover:border-[var(--nexora-border)] hover:bg-[var(--nexora-border)]/25 hover:text-[var(--nexora-text)]"
                        )}
                      >
                        <p className="font-display text-sm font-semibold">
                          {workflow.title}
                        </p>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed opacity-85">
                          {workflow.summary}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div
                  role="tabpanel"
                  className="glass-pill flex flex-col justify-between rounded-2xl p-4 sm:col-span-7 sm:p-5"
                >
                  <div>
                    <span className="text-[11px] font-semibold tracking-widest text-[var(--nexora-cyan)] uppercase">
                      Prompt Blueprint
                    </span>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--nexora-text)]">
                      &ldquo;{activeWorkflow.samplePrompt}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[var(--nexora-border)] pt-4">
                    <span className="text-[11px] font-semibold tracking-widest text-[var(--nexora-muted)] uppercase">
                      Output Optimization
                    </span>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--nexora-muted)]">
                      {activeWorkflow.sampleFocus}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs text-[var(--nexora-muted)]">
                        History & regeneration enabled inside Studio
                      </span>
                      <ButtonLink href="/ai-studio" variant="secondary" size="sm">
                        Open
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
