import { Suspense } from "react";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/glass-card";
import { ProfileSettingsForm } from "@/features/accounts/components/profile-settings-form";
import { getDashboardOverviewData } from "@/features/projects/queries";

export const metadata: Metadata = { title: "Settings" };

async function DashboardSettingsContent() {
  const { user, profile, subscription } = await getDashboardOverviewData();
  return (
    <ProfileSettingsForm
      userId={user.id}
      email={user.email}
      profile={profile}
      subscription={subscription}
    />
  );
}

export default function DashboardSettingsPage() {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading settings...</p>
        </GlassCard>
      }
    >
      <DashboardSettingsContent />
    </Suspense>
  );
}
