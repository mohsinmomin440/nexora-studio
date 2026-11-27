import { Suspense } from "react";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { AiStudioClient } from "@/features/ai/components/ai-studio-client";
import { getAiProviderStatus } from "@/features/ai/server-provider";
import { createClient, getAuthenticatedContext } from "@/lib/supabase/server";
import type { AiConversationRow } from "@/types/database";

export const metadata: Metadata = {
  title: "AI Studio",
  description:
    "Nine server-secured AI workflows for writing, planning, summarizing, and structured brainstorming.",
};

async function AiStudioWorkspaceLoader() {
  const providerStatus = getAiProviderStatus();
  const { user, profile } = await getAuthenticatedContext();

  let history: AiConversationRow[] = [];
  if (user) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("ai_conversations")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5);
    history = (data ?? []) as AiConversationRow[];
  }

  return (
    <AiStudioClient
      providerConfigured={providerStatus.configured}
      configuredProvider={providerStatus.provider}
      isSignedIn={Boolean(user)}
      plan={profile?.plan ?? "free"}
      initialCreditsUsed={profile?.ai_credits_used ?? 0}
      initialHistory={history}
    />
  );
}

export default function AiStudioPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container className="space-y-8">
        <div className="max-w-3xl">
          <Badge variant="accent">NEXORA AI Studio</Badge>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-5xl">
            Creative intelligence,{" "}
            <span className="text-gradient-accent">secured at the server.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--nexora-muted)] sm:text-lg">
            Choose from nine purpose-built workflows for writing, planning, summarizing, and product ideation with rate limiting, plan quotas, and history sync.
          </p>
        </div>

        <Suspense
          fallback={
            <GlassCard variant="default" padding="lg">
              <p className="text-sm text-[var(--nexora-muted)]">
                Loading AI Studio...
              </p>
            </GlassCard>
          }
        >
          <AiStudioWorkspaceLoader />
        </Suspense>
      </Container>
    </div>
  );
}
