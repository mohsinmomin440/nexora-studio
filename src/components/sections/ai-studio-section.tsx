"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bot, CheckCircle2, LockKeyhole, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/motion-primitives";
import { SectionHeading } from "@/components/ui/section-heading";
import { AI_WORKFLOWS_PREVIEW } from "@/lib/constants/homepage-data";
import { cn } from "@/lib/utils/cn";

export function AiStudioSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState(AI_WORKFLOWS_PREVIEW[0].id);
  const activeWorkflow =
    AI_WORKFLOWS_PREVIEW.find((w) => w.id === selectedId) ??
    AI_WORKFLOWS_PREVIEW[0];

  return (
    <section aria-labelledby="ai-studio-heading" className="overflow-x-clip py-5 sm:py-7">
      <Container>
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              headingId="ai-studio-heading"
              align="left"
              eyebrow="NEXORA AI Studio"
              badgeVariant="accent"
              title="Turn ideas into clear output"
              description="Nine server-secured AI workflows for writing, planning, and summarizing with saved history."
            />

            <div className="mt-4 flex flex-col gap-2">
              <div className="flex items-center gap-2.5 text-xs text-[var(--nexora-muted)] sm:text-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--nexora-cyan)]" aria-hidden="true" />
                <span>Dedicated prompts for briefs, plans, and summaries</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[var(--nexora-muted)] sm:text-sm">
                <LockKeyhole className="h-4 w-4 shrink-0 text-[var(--nexora-accent)]" aria-hidden="true" />
                <span>Server-only API keys with rate limits & quotas</span>
              </div>
            </div>

            <div className="mt-5">
              <ButtonLink href="/ai-studio" variant="primary" size="md">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Launch AI Studio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-8 -z-10 h-52 w-52 rounded-full bg-[#22C5E8]/28 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-8 -z-10 h-52 w-52 rounded-full bg-[#7565DB]/32 blur-3xl"
            />
            <GlassCard variant="strong" padding="none" className="shadow-[var(--nexora-shadow-glow)]">
              <div className="flex items-center justify-between gap-3 border-b border-[var(--nexora-border)] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--nexora-accent)]/18 text-[var(--nexora-accent)]">
                    <Bot className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="font-display text-sm font-semibold text-[var(--nexora-text)]">
                    Workflow Preview
                  </p>
                </div>
                <Badge variant="cyan">9 Workflows</Badge>
              </div>

              <div className="grid gap-3.5 p-4 sm:grid-cols-12">
                <div
                  role="tablist"
                  aria-label="AI Studio preview workflows"
                  className="flex flex-col gap-1.5 sm:col-span-5"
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
                          "rounded-xl border px-3 py-2 text-left transition-all cursor-pointer",
                          selected
                            ? "border-[var(--nexora-border-strong)] bg-[var(--nexora-accent)]/14 text-[var(--nexora-text)] shadow-[var(--nexora-shadow-sm)]"
                            : "border-transparent bg-transparent text-[var(--nexora-muted)] hover:border-[var(--nexora-border)] hover:bg-[var(--nexora-border)]/25 hover:text-[var(--nexora-text)]"
                        )}
                      >
                        <p className="font-display text-xs font-semibold sm:text-sm">
                          {workflow.title}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-xs opacity-80">
                          {workflow.summary}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div
                  role="tabpanel"
                  className="glass-pill flex flex-col justify-between rounded-2xl p-4 sm:col-span-7"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeWorkflow.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -5 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="flex h-full flex-col justify-between"
                    >
                      <div>
                        <span className="text-[11px] font-semibold tracking-widest text-[var(--nexora-cyan)] uppercase">
                          Prompt Blueprint
                        </span>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--nexora-text)]">
                          &ldquo;{activeWorkflow.samplePrompt}&rdquo;
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--nexora-border)] pt-3">
                        <span className="text-xs text-[var(--nexora-muted)]">
                          {activeWorkflow.sampleFocus}
                        </span>
                        <ButtonLink href="/ai-studio" variant="secondary" size="sm">
                          Open
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </ButtonLink>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
