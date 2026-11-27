import { Suspense } from "react";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import { getAiProviderStatus } from "@/features/ai/server-provider";
import { getAdminBundle } from "@/features/admin/queries";
import { getSupabasePublicEnv } from "@/lib/supabase/env";

export const metadata: Metadata = { title: "Platform Settings" };

async function AdminSettingsContent() {
  const bundle = await getAdminBundle();
  if (!bundle.authorized) return null;

  const supabaseEnv = getSupabasePublicEnv();
  const aiStatus = getAiProviderStatus();

  return (
    <div className="space-y-6">
      <GlassCard variant="strong" className="space-y-4">
        <h1 className="font-display text-xl font-bold text-[var(--nexora-text)]">
          Platform Integration Status
        </h1>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="glass-pill flex items-center justify-between rounded-xl p-4 text-sm">
            <span className="text-[var(--nexora-muted)]">Supabase Connection</span>
            <Badge variant={supabaseEnv.isConfigured ? "cyan" : "beta"}>
              {supabaseEnv.isConfigured ? "Connected" : "Missing Env"}
            </Badge>
          </div>
          <div className="glass-pill flex items-center justify-between rounded-xl p-4 text-sm">
            <span className="text-[var(--nexora-muted)]">AI Provider API</span>
            <Badge variant={aiStatus.configured ? "cyan" : "beta"}>
              {aiStatus.configured
                ? `${aiStatus.provider?.toUpperCase()} Ready`
                : "API Key Needed"}
            </Badge>
          </div>
        </div>
      </GlassCard>

      <GlassCard variant="default" className="space-y-3">
        <h2 className="font-display text-lg font-semibold text-[var(--nexora-text)]">
          Promoting an Administrator
        </h2>
        <p className="text-sm text-[var(--nexora-muted)]">
          For security, newly registered users default to the <code className="font-mono text-xs">user</code> role and client-side updates cannot change <code className="font-mono text-xs">role</code>. Run this SQL in Supabase SQL Editor or promote via an existing admin inside <code className="font-mono text-xs">/admin/users</code>:
        </p>
        <pre className="glass-pill overflow-x-auto rounded-xl p-3.5 font-mono text-xs text-[var(--nexora-cyan)]">
          {`update public.profiles set role = 'admin' where email = 'your-email@domain.com';`}
        </pre>
      </GlassCard>
    </div>
  );
}

export default function AdminSettingsPage() {
  return (
    <Suspense fallback={<GlassCard variant="default"><p className="text-sm text-[var(--nexora-muted)]">Loading settings...</p></GlassCard>}>
      <AdminSettingsContent />
    </Suspense>
  );
}
