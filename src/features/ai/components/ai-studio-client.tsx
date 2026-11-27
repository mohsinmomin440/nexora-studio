"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Bot,
  Check,
  Copy,
  Eraser,
  Info,
  Loader2,
  RefreshCw,
  Send,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { AI_WORKFLOWS, PLAN_AI_LIMITS } from "@/features/ai/workflows";
import { useCopyText } from "@/features/tools/components/tool-ui";
import { AI_TONES } from "@/lib/validations/ai";
import { cn } from "@/lib/utils/cn";
import type { AiConversationRow } from "@/types/database";

interface ChatTurn {
  id: string;
  workflowName: string;
  prompt: string;
  response: string;
  tokensUsed?: number;
}

export function AiStudioClient({
  providerConfigured,
  configuredProvider,
  isSignedIn,
  plan,
  initialCreditsUsed,
  initialHistory,
}: {
  providerConfigured: boolean;
  configuredProvider: "gemini" | "openai" | null;
  isSignedIn: boolean;
  plan: string;
  initialCreditsUsed: number;
  initialHistory: AiConversationRow[];
}) {
  const [selectedWorkflowId, setSelectedWorkflowId] = useState(AI_WORKFLOWS[0].id);
  const [tone, setTone] = useState<(typeof AI_TONES)[number]>("Professional");
  const [prompt, setPrompt] = useState("");
  const [saveToHistory, setSaveToHistory] = useState(true);
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [creditsUsed, setCreditsUsed] = useState(initialCreditsUsed);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    kind: "error" | "setup" | "auth";
    text: string;
  } | null>(null);
  const { copied, copy } = useCopyText();

  const activeWorkflow =
    AI_WORKFLOWS.find((w) => w.id === selectedWorkflowId) ?? AI_WORKFLOWS[0];
  const quotaLimit = PLAN_AI_LIMITS[plan] ?? 15;
  const lastTurn = turns[turns.length - 1] ?? null;

  const runPrompt = async (promptToRun: string) => {
    const trimmed = promptToRun.trim();
    if (trimmed.length < 5) {
      setStatusMessage({
        kind: "error",
        text: "Enter at least 5 characters before generating.",
      });
      return;
    }

    setLoading(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workflowId: activeWorkflow.id,
          prompt: trimmed,
          tone,
          saveToHistory,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        response?: string;
        tokensUsed?: number;
        setupRequired?: boolean;
        authRequired?: boolean;
        message?: string;
        quota?: { credits_used?: number };
      };

      if (res.ok && data.ok && data.response) {
        setTurns((prev) => [
          ...prev,
          {
            id: `${Date.now()}`,
            workflowName: activeWorkflow.name,
            prompt: trimmed,
            response: data.response!,
            tokensUsed: data.tokensUsed,
          },
        ]);
        if (typeof data.quota?.credits_used === "number") {
          setCreditsUsed(data.quota.credits_used);
        } else {
          setCreditsUsed((c) => c + 1);
        }
        return;
      }

      if (data.setupRequired) {
        setStatusMessage({
          kind: "setup",
          text:
            data.message ??
            "AI provider API key is missing in server configuration.",
        });
        return;
      }

      if (data.authRequired) {
        setStatusMessage({
          kind: "auth",
          text: data.message ?? "Sign in required to run AI Studio.",
        });
        return;
      }

      setStatusMessage({
        kind: "error",
        text: data.message ?? "Generation failed.",
      });
    } catch {
      setStatusMessage({
        kind: "error",
        text: "Network error while contacting AI Studio API.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Honest Environment & Auth Banners */}
      {!providerConfigured && (
        <GlassCard
          variant="strong"
          className="border-amber-400/40 bg-amber-400/10"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" aria-hidden="true" />
              <div>
                <p className="font-display text-sm font-semibold text-[var(--nexora-text)]">
                  AI Provider Key Setup Required for Live Generation
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--nexora-muted)]">
                  To keep secret keys secure, NEXORA runs AI requests strictly on the server. Add{" "}
                  <code className="font-mono text-[var(--nexora-cyan)]">GEMINI_API_KEY</code> or{" "}
                  <code className="font-mono text-[var(--nexora-cyan)]">OPENAI_API_KEY</code> to{" "}
                  <code className="font-mono">.env.local</code> and restart the Next.js server. No simulated responses are fabricated when unconfigured.
                </p>
              </div>
            </div>
            <Badge variant="beta">Setup Required</Badge>
          </div>
        </GlassCard>
      )}

      {!isSignedIn && (
        <GlassCard variant="default">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[var(--nexora-muted)]">
              Sign in with your NEXORA account to run workflows, track monthly quota, and save AI conversation history.
            </p>
            <ButtonLink href="/login?next=/ai-studio" variant="primary" size="sm">
              Sign In to Continue
            </ButtonLink>
          </div>
        </GlassCard>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Workflow Selector */}
        <GlassCard variant="strong" className="lg:col-span-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-[var(--nexora-text)]">
              9 Studio Workflows
            </h2>
            {isSignedIn && (
              <Badge variant="cyan">
                {creditsUsed}/{quotaLimit} used
              </Badge>
            )}
          </div>

          <div className="mt-4 flex flex-col gap-1.5" role="listbox" aria-label="AI Studio Workflows">
            {AI_WORKFLOWS.map((wf) => {
              const active = wf.id === activeWorkflow.id;
              return (
                <button
                  key={wf.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => setSelectedWorkflowId(wf.id)}
                  className={cn(
                    "rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer",
                    active
                      ? "glass-pill border-[var(--nexora-cyan)]/50 text-[var(--nexora-text)]"
                      : "border-transparent text-[var(--nexora-muted)] hover:bg-white/15 hover:text-[var(--nexora-text)] dark:hover:bg-white/[0.06]"
                  )}
                >
                  <p className="font-display text-sm font-semibold">{wf.name}</p>
                  <p className="mt-0.5 line-clamp-1 text-xs opacity-80">
                    {wf.description}
                  </p>
                </button>
              );
            })}
          </div>
        </GlassCard>

        {/* Right Workspace & Output */}
        <div className="flex flex-col gap-5 lg:col-span-8">
          <GlassCard variant="strong" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nexora-border)] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--nexora-accent)]/18 text-[var(--nexora-cyan)]">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-semibold text-[var(--nexora-text)]">
                    {activeWorkflow.name}
                  </h2>
                  <p className="text-xs text-[var(--nexora-muted)]">
                    {activeWorkflow.description}
                  </p>
                </div>
              </div>
              <Badge variant={providerConfigured ? "cyan" : "default"}>
                {providerConfigured
                  ? `Server: ${configuredProvider?.toUpperCase()}`
                  : "Provider Unconfigured"}
              </Badge>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-medium text-[var(--nexora-muted)]">
                  Tone:
                </span>
                {AI_TONES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTone(t)}
                    className={cn(
                      "rounded-lg px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors",
                      tone === t
                        ? "glass-pill text-[var(--nexora-cyan)]"
                        : "text-[var(--nexora-muted)] hover:text-[var(--nexora-text)]"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setPrompt(activeWorkflow.starterPrompt)}
                className="text-xs font-medium text-[var(--nexora-cyan)] hover:underline cursor-pointer"
              >
                Use starter prompt
              </button>
            </div>

            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={activeWorkflow.placeholder}
              aria-label="AI Studio prompt input"
              className="w-full rounded-xl border border-[var(--nexora-border)] bg-white/45 p-3.5 text-sm text-[var(--nexora-text)] placeholder:text-[var(--nexora-muted)]/80 backdrop-blur-md focus:border-[var(--nexora-cyan)] focus:outline-none dark:bg-white/[0.06]"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--nexora-muted)]">
                <input
                  type="checkbox"
                  checked={saveToHistory}
                  onChange={(e) => setSaveToHistory(e.target.checked)}
                  className="h-4 w-4 accent-[var(--nexora-cyan)]"
                />
                Save to AI History
              </label>

              <div className="flex flex-wrap items-center gap-2">
                {turns.length > 0 && (
                  <Button
                    variant="glass"
                    size="sm"
                    onClick={() => {
                      setTurns([]);
                      setStatusMessage(null);
                    }}
                  >
                    <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                    Clear
                  </Button>
                )}
                {lastTurn && (
                  <Button
                    variant="glass"
                    size="sm"
                    disabled={loading}
                    onClick={() => runPrompt(lastTurn.prompt)}
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    Regenerate
                  </Button>
                )}
                <Button
                  variant="primary"
                  size="md"
                  disabled={loading}
                  onClick={() => runPrompt(prompt)}
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Generate
                    </>
                  )}
                </Button>
              </div>
            </div>

            {statusMessage && (
              <div
                role="alert"
                className={cn(
                  "flex items-start gap-2.5 rounded-xl border p-3.5 text-sm",
                  statusMessage.kind === "setup"
                    ? "border-amber-400/40 bg-amber-400/12 text-amber-800 dark:text-amber-200"
                    : "border-rose-500/35 bg-rose-500/12 text-rose-600 dark:text-rose-300"
                )}
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{statusMessage.text}</span>
              </div>
            )}
          </GlassCard>

          {/* Response Stream / History */}
          {turns.length > 0 ? (
            <div className="space-y-4">
              {turns.map((turn) => (
                <GlassCard key={turn.id} variant="default" className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nexora-border)] pb-2.5">
                    <div className="flex items-center gap-2">
                      <Badge variant="accent">{turn.workflowName}</Badge>
                      {typeof turn.tokensUsed === "number" && turn.tokensUsed > 0 && (
                        <span className="text-xs text-[var(--nexora-muted)]">
                          {turn.tokensUsed} tokens
                        </span>
                      )}
                    </div>
                    <Button
                      variant="glass"
                      size="sm"
                      onClick={() => copy(turn.response)}
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy Output
                        </>
                      )}
                    </Button>
                  </div>
                  <p className="text-xs font-medium text-[var(--nexora-muted)]">
                    Prompt: {turn.prompt}
                  </p>
                  <div className="whitespace-pre-wrap text-sm leading-relaxed text-[var(--nexora-text)]">
                    {turn.response}
                  </div>
                </GlassCard>
              ))}
            </div>
          ) : (
            <GlassCard variant="default" className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--nexora-text)]">
                  <Sparkles className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
                  <span>Recent Saved Generations</span>
                </div>
                {isSignedIn && (
                  <Link
                    href="/dashboard/ai-history"
                    className="text-xs font-medium text-[var(--nexora-cyan)] hover:underline"
                  >
                    View all in Dashboard →
                  </Link>
                )}
              </div>

              {initialHistory.length === 0 ? (
                <p className="text-xs text-[var(--nexora-muted)]">
                  Select a workflow, enter your prompt, and click Generate. Saved outputs will appear here and in your Dashboard AI History.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {initialHistory.slice(0, 3).map((item) => (
                    <div key={item.id} className="glass-pill rounded-xl p-3">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="default">{item.workflow_id}</Badge>
                        <span className="text-[11px] text-[var(--nexora-muted)]">
                          {item.tokens_used} tokens
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-semibold text-[var(--nexora-text)]">
                        {item.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-[var(--nexora-muted)]">
                        {item.response}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
}
