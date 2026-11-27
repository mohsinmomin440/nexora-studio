"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { Bookmark, BookmarkCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthUser } from "@/hooks/use-auth-user";
import { toggleSavedToolAction } from "@/features/projects/actions";
import { createClient } from "@/lib/supabase/client";
import { getSupabasePublicEnv } from "@/lib/supabase/env";

export function SaveToolButton({
  toolSlug,
  toolName,
  category,
}: {
  toolSlug: string;
  toolName: string;
  category: string;
}) {
  const { user } = useAuthUser();
  const [saved, setSaved] = useState(false);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!user || !getSupabasePublicEnv().isConfigured) return;

    let active = true;
    const supabase = createClient();
    supabase
      .from("saved_tools")
      .select("id")
      .eq("user_id", user.id)
      .eq("tool_slug", toolSlug)
      .maybeSingle()
      .then(({ data }) => {
        if (active) setSaved(Boolean(data));
      });

    return () => {
      active = false;
    };
  }, [user, toolSlug]);

  if (!user) {
    return (
      <Link
        href={`/login?next=${encodeURIComponent(`/tools/${toolSlug}`)}`}
        className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-[var(--nexora-muted)] transition-colors hover:border-[var(--nexora-border-strong)] hover:text-[var(--nexora-text)]"
      >
        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
        Sign in to Save
      </Link>
    );
  }

  return (
    <Button
      variant="glass"
      size="sm"
      disabled={isPending}
      onClick={() =>
        startTransition(async () => {
          const res = await toggleSavedToolAction({
            toolSlug,
            toolName,
            category,
          });
          if (res.ok && res.data) {
            setSaved(res.data.saved);
          }
        })
      }
      className={saved ? "border-[var(--nexora-cyan)]/50 text-[var(--nexora-cyan)]" : ""}
    >
      {isPending ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
      ) : saved ? (
        <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      {saved ? "Saved" : "Save Tool"}
    </Button>
  );
}
