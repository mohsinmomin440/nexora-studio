"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, FlaskConical, Loader2, Send, Sparkles } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import {
  formatMetric,
  ToolErrorBanner,
  ToolField,
  ToolInput,
  ToolTextarea,
} from "@/features/tools/components/tool-ui";
import { useMounted } from "@/hooks/use-mounted";

export function LabsInteractiveClient() {
  const mounted = useMounted();

  // Experiment 1: Scenario Growth Curve Comparison
  const [principal, setPrincipal] = useState(10000);
  const [rateA, setRateA] = useState(7);
  const [rateB, setRateB] = useState(12);
  const [years, setYears] = useState(10);

  const chartData = useMemo(() => {
    const p = Math.max(0, principal || 0);
    const len = Math.min(25, Math.max(1, Math.round(years || 1)));
    return Array.from({ length: len + 1 }, (_, yr) => ({
      year: `Y${yr}`,
      conservative: Math.round(p * Math.pow(1 + rateA / 100, yr)),
      accelerated: Math.round(p * Math.pow(1 + rateB / 100, yr)),
    }));
  }, [principal, rateA, rateB, years]);

  // Experiment 2: Prompt Spec & Token Estimator
  const [goal, setGoal] = useState(
    "Design a clean modular API architecture for real-time project notifications"
  );
  const [constraints, setConstraints] = useState(
    "TypeScript, Zod validation, RLS enforced, zero client secrets"
  );
  const compiledBrief = `OBJECTIVE:\n${goal.trim() || "—"}\n\nCONSTRAINTS:\n${constraints.trim() || "—"}\n\nDELIVERABLE:\nProvide step-by-step architecture, data schema, and edge cases.`;
  const estTokens = Math.ceil(compiledBrief.length / 4);

  // Early Access / Labs Feedback Form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [experimentName, setExperimentName] = useState("Scenario Modeling Sandbox");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formResult, setFormResult] = useState<{ ok: boolean; msg: string } | null>(null);

  const handleEarlyAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormResult(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          category: "Product Feedback",
          subject: `Labs Early Access: ${experimentName}`,
          message:
            notes.trim().length >= 12
              ? notes
              : `Requesting early access and testing notes for ${experimentName}.`,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (res.ok && data.ok) {
        setFormResult({
          ok: true,
          msg: "Early access request saved in NEXORA Labs queue.",
        });
        setName("");
        setEmail("");
        setNotes("");
      } else {
        setFormResult({
          ok: false,
          msg: data.message ?? "Could not submit early access request.",
        });
      }
    } catch {
      setFormResult({
        ok: false,
        msg: "Network error submitting early access request.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-10">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Beta Demo 1: Interactive Dual-Curve Scenario Modeling */}
        <GlassCard variant="strong" className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FlaskConical className="h-5 w-5 text-[var(--nexora-cyan)]" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[var(--nexora-text)]">
                Scenario Sensitivity Explorer
              </h2>
            </div>
            <Badge variant="beta">BETA EXPERIMENT</Badge>
          </div>
          <p className="text-sm text-[var(--nexora-muted)]">
            Compare conservative vs. accelerated compound growth curves interactively in real time.
          </p>

          <div className="grid gap-3 sm:grid-cols-4">
            <ToolField id="lab-p" label="Base Value">
              <ToolInput
                id="lab-p"
                type="number"
                min="100"
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
              />
            </ToolField>
            <ToolField id="lab-r1" label="Rate A (%)">
              <ToolInput
                id="lab-r1"
                type="number"
                min="0"
                max="50"
                value={rateA}
                onChange={(e) => setRateA(Number(e.target.value))}
              />
            </ToolField>
            <ToolField id="lab-r2" label="Rate B (%)">
              <ToolInput
                id="lab-r2"
                type="number"
                min="0"
                max="50"
                value={rateB}
                onChange={(e) => setRateB(Number(e.target.value))}
              />
            </ToolField>
            <ToolField id="lab-y" label="Years">
              <ToolInput
                id="lab-y"
                type="number"
                min="1"
                max="25"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
              />
            </ToolField>
          </div>

          <div className="h-64 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="labGradA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7565DB" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#7565DB" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="labGradB" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22C5E8" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#22C5E8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="var(--nexora-border)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="year" stroke="var(--nexora-muted)" fontSize={12} />
                  <YAxis stroke="var(--nexora-muted)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--nexora-bg-secondary)",
                      border: "1px solid var(--nexora-border)",
                      borderRadius: "12px",
                      color: "var(--nexora-text)",
                      fontSize: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="conservative"
                    name={`Rate A (${rateA}%)`}
                    stroke="#7565DB"
                    fill="url(#labGradA)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="accelerated"
                    name={`Rate B (${rateB}%)`}
                    stroke="#22C5E8"
                    fill="url(#labGradB)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="glass-pill h-full w-full rounded-xl" />
            )}
          </div>

          <div className="glass-pill flex flex-wrap justify-between gap-2 rounded-xl px-4 py-2.5 text-xs">
            <span className="text-[var(--nexora-muted)]">
              End A: <strong className="text-[var(--nexora-accent)]">{formatMetric(chartData[chartData.length - 1]?.conservative ?? 0, 0)}</strong>
            </span>
            <span className="text-[var(--nexora-muted)]">
              End B: <strong className="text-[var(--nexora-cyan)]">{formatMetric(chartData[chartData.length - 1]?.accelerated ?? 0, 0)}</strong>
            </span>
          </div>
        </GlassCard>

        {/* Beta Demo 2: Deterministic Prompt Spec Workbench */}
        <GlassCard variant="default" className="space-y-4 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[var(--nexora-accent)]" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[var(--nexora-text)]">
                Prompt Blueprint Compiler
              </h2>
            </div>
            <Badge variant="beta">BETA PREVIEW</Badge>
          </div>
          <p className="text-sm text-[var(--nexora-muted)]">
            Structure prompt objectives and constraints with live token budget estimates before sending to AI Studio.
          </p>

          <ToolField id="lab-goal" label="Objective">
            <ToolInput
              id="lab-goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            />
          </ToolField>

          <ToolField id="lab-constraints" label="Technical Constraints">
            <ToolInput
              id="lab-constraints"
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
            />
          </ToolField>

          <div className="glass-pill rounded-xl p-3.5">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--nexora-cyan)] uppercase">
                Compiled Spec
              </span>
              <span className="font-mono text-[var(--nexora-muted)]">
                ~{estTokens} tokens
              </span>
            </div>
            <pre className="whitespace-pre-wrap font-mono text-xs text-[var(--nexora-text)]">
              {compiledBrief}
            </pre>
          </div>
        </GlassCard>
      </div>

      {/* Early Access Request Form */}
      <GlassCard variant="strong" padding="lg">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Badge variant="beta">Early Access</Badge>
            <h2 className="mt-4 font-display text-2xl font-bold text-[var(--nexora-text)]">
              Request Beta Access & Share Lab Feedback
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--nexora-muted)]">
              Vote on upcoming experimental capabilities—like Studio-to-Project task automation or multi-document workspace indexing—or submit feedback directly to our Supabase queue.
            </p>
          </div>

          <form onSubmit={handleEarlyAccess} className="space-y-4 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <ToolField id="ea-name" label="Your Name">
                <ToolInput
                  id="ea-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </ToolField>
              <ToolField id="ea-email" label="Email">
                <ToolInput
                  id="ea-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                />
              </ToolField>
            </div>

            <ToolField id="ea-exp" label="Experiment of Interest">
              <ToolInput
                id="ea-exp"
                value={experimentName}
                onChange={(e) => setExperimentName(e.target.value)}
              />
            </ToolField>

            <ToolField id="ea-notes" label="Feedback or Use Case">
              <ToolTextarea
                id="ea-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us what workflow you want to test next..."
              />
            </ToolField>

            {formResult &&
              (formResult.ok ? (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/12 p-3 text-sm text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{formResult.msg}</span>
                </div>
              ) : (
                <ToolErrorBanner message={formResult.msg} />
              ))}

            <Button type="submit" variant="primary" size="md" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Request Early Access
                </>
              )}
            </Button>
          </form>
        </div>
      </GlassCard>
    </div>
  );
}
