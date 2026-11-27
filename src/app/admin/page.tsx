import { Suspense } from "react";
import { BookOpen, CreditCard, MessageSquare, Sparkles, Users, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import { getAdminBundle } from "@/features/admin/queries";

async function AdminOverviewContent() {
  const bundle = await getAdminBundle();
  if (!bundle.authorized) return null;

  const totalAiCredits = bundle.users.reduce(
    (sum, u) => sum + u.ai_credits_used,
    0
  );
  const openFeedback = bundle.feedback.filter((f) => f.status === "new").length;
  const publishedArticles = bundle.articles.filter((a) => a.published).length;

  const metrics = [
    { label: "Registered Users", value: bundle.users.length, icon: Users },
    { label: "Database Tools", value: bundle.tools.length, icon: Wrench },
    {
      label: "Published Articles",
      value: `${publishedArticles}/${bundle.articles.length}`,
      icon: BookOpen,
    },
    { label: "Open Feedback", value: openFeedback, icon: MessageSquare },
    { label: "Total AI Requests", value: totalAiCredits, icon: Sparkles },
    { label: "Subscriptions", value: bundle.subscriptions.length, icon: CreditCard },
  ];

  return (
    <div className="space-y-6">
      <GlassCard variant="strong">
        <Badge variant="accent">Server-Verified Admin Analytics</Badge>
        <h1 className="mt-3 font-display text-2xl font-bold text-[var(--nexora-text)] sm:text-3xl">
          Platform Overview
        </h1>
        <p className="mt-1 text-sm text-[var(--nexora-muted)]">
          Real-time metrics across users, tools, published guides, AI usage, and feedback.
        </p>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <GlassCard key={m.label} variant="interactive">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium tracking-wider text-[var(--nexora-muted)] uppercase">
                  {m.label}
                </p>
                <Icon className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-3xl font-bold text-[var(--nexora-text)]">
                {m.value}
              </p>
            </GlassCard>
          );
        })}
      </div>

      <GlassCard variant="default">
        <h2 className="font-display text-lg font-semibold text-[var(--nexora-text)]">
          Recent AI Studio Activity ({bundle.aiConversations.length})
        </h2>
        {bundle.aiConversations.length === 0 ? (
          <p className="mt-2 text-sm text-[var(--nexora-muted)]">
            No AI Studio conversations logged yet.
          </p>
        ) : (
          <div className="mt-4 space-y-2.5">
            {bundle.aiConversations.slice(0, 6).map((c) => (
              <div
                key={c.id}
                className="glass-pill flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-xs"
              >
                <span className="truncate font-medium text-[var(--nexora-text)]">
                  {c.title}
                </span>
                <span className="shrink-0 font-mono text-[var(--nexora-cyan)]">
                  {c.workflow_id} · {c.tokens_used} tok
                </span>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}

export default function AdminOverviewPage() {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading analytics...</p>
        </GlassCard>
      }
    >
      <AdminOverviewContent />
    </Suspense>
  );
}
