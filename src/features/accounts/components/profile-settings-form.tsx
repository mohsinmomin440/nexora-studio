"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, Loader2, Upload, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { updateProfileAction } from "@/features/projects/actions";
import {
  ToolErrorBanner,
  ToolField,
  ToolInput,
  ToolTextarea,
} from "@/features/tools/components/tool-ui";
import { createClient } from "@/lib/supabase/client";
import type { ProfileRow, SubscriptionRow } from "@/types/database";

export function ProfileSettingsForm({
  userId,
  email,
  profile,
  subscription,
}: {
  userId: string;
  email: string;
  profile: ProfileRow | null;
  subscription: SubscriptionRow | null;
}) {
  const [fullName, setFullName] = useState(profile?.full_name ?? "");
  const [bio, setBio] = useState(profile?.bio ?? "");
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url ?? "");
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const [isPending, startTransition] = useTransition();

const AVATAR_MIME_TO_EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
};

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setStatus(null);

    const ext = AVATAR_MIME_TO_EXT[file.type];
    if (!ext) {
      setStatus({ type: "err", msg: "Avatar must be PNG, JPEG, or WebP." });
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setStatus({ type: "err", msg: "Avatar image must be under 2 MB." });
      return;
    }

    setUploading(true);
    try {
      const supabase = createClient();
      const filePath = `${userId}/avatar-${Date.now()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, { upsert: true });

      if (uploadError) {
        setStatus({ type: "err", msg: uploadError.message });
        return;
      }

      const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);
      setAvatarUrl(data.publicUrl);
      setStatus({
        type: "ok",
        msg: "Avatar uploaded to Supabase Storage. Click Save Profile to apply.",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    startTransition(async () => {
      const res = await updateProfileAction({ fullName, bio, avatarUrl });
      if (!res.ok) {
        setStatus({ type: "err", msg: res.error });
        return;
      }
      setStatus({ type: "ok", msg: res.message ?? "Profile updated." });
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-7">
        <h2 className="font-display text-lg font-semibold text-[var(--nexora-text)]">
          Profile Information
        </h2>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          <div className="flex flex-wrap items-center gap-4">
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarUrl}
                alt="User avatar"
                className="h-16 w-16 rounded-2xl border border-[var(--nexora-border)] object-cover"
              />
            ) : (
              <div className="glass-pill flex h-16 w-16 items-center justify-center rounded-2xl text-[var(--nexora-cyan)]">
                <User className="h-7 w-7" aria-hidden="true" />
              </div>
            )}

            <label className="glass-pill inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--nexora-text)] hover:border-[var(--nexora-border-strong)]">
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Upload className="h-3.5 w-3.5 text-[var(--nexora-cyan)]" aria-hidden="true" />
              )}
              <span>{uploading ? "Uploading..." : "Upload Avatar"}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleAvatarUpload}
                className="sr-only"
              />
            </label>
          </div>

          <ToolField id="set-email" label="Account Email">
            <ToolInput id="set-email" value={email} disabled />
          </ToolField>

          <ToolField id="set-name" label="Full Name">
            <ToolInput
              id="set-name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </ToolField>

          <ToolField id="set-bio" label="Bio / Role">
            <ToolTextarea
              id="set-bio"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Product builder, designer, engineer..."
            />
          </ToolField>

          {status?.type === "err" && <ToolErrorBanner message={status.msg} />}
          {status?.type === "ok" && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/12 p-3 text-sm text-emerald-700 dark:text-emerald-300"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{status.msg}</span>
            </div>
          )}

          <Button type="submit" variant="primary" size="md" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Saving...
              </>
            ) : (
              "Save Profile"
            )}
          </Button>
        </form>
      </GlassCard>

      <GlassCard variant="default" className="space-y-4 lg:col-span-5">
        <h2 className="font-display text-lg font-semibold text-[var(--nexora-text)]">
          Account & Subscription
        </h2>
        <div className="space-y-3 text-sm">
          <div className="glass-pill flex items-center justify-between rounded-xl p-3.5">
            <span className="text-[var(--nexora-muted)]">Plan Tier</span>
            <Badge variant="cyan" className="uppercase">
              {subscription?.plan ?? profile?.plan ?? "free"}
            </Badge>
          </div>
          <div className="glass-pill flex items-center justify-between rounded-xl p-3.5">
            <span className="text-[var(--nexora-muted)]">Account Role</span>
            <Badge variant="default" className="capitalize">
              {profile?.role ?? "user"}
            </Badge>
          </div>
          <div className="glass-pill flex items-center justify-between rounded-xl p-3.5">
            <span className="text-[var(--nexora-muted)]">AI Credits Used</span>
            <span className="font-mono font-semibold text-[var(--nexora-text)]">
              {profile?.ai_credits_used ?? 0}
            </span>
          </div>
          <div className="glass-pill flex items-center justify-between rounded-xl p-3.5">
            <span className="text-[var(--nexora-muted)]">Subscription Status</span>
            <span className="capitalize text-[var(--nexora-cyan)]">
              {subscription?.status ?? "active"}
            </span>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
