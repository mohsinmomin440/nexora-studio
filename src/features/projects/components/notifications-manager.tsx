"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Bell, CheckCheck, CircleCheck, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PaginationControls } from "@/components/ui/pagination-controls";
import {
  deleteNotificationAction,
  markAllNotificationsReadAction,
  markNotificationReadAction,
} from "@/features/projects/actions";
import { ToolErrorBanner } from "@/features/tools/components/tool-ui";
import { isSafeInternalHref } from "@/lib/utils/security";
import type { NotificationRow } from "@/types/database";

interface NotificationsManagerProps {
  notifications: NotificationRow[];
  totalCount?: number;
  currentPage?: number;
  totalPages?: number;
}

export function NotificationsManager({
  notifications,
  totalCount,
  currentPage = 1,
  totalPages = 1,
}: NotificationsManagerProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-[var(--nexora-text)]">
            Notifications ({totalCount ?? notifications.length})
          </h2>
          <p className="text-xs text-[var(--nexora-muted)]">
            {unreadCount} unread updates on this page
          </p>
        </div>
        {unreadCount > 0 && (
          <Button
            variant="glass"
            size="sm"
            disabled={isPending}
            onClick={() => {
              setError(null);
              startTransition(async () => {
                const res = await markAllNotificationsReadAction();
                if (!res.ok) setError(res.error);
              });
            }}
          >
            <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Mark All Read
          </Button>
        )}
      </div>

      {error && <ToolErrorBanner message={error} />}

      {notifications.length === 0 ? (
        <GlassCard variant="default" className="text-center">
          <Bell className="mx-auto h-8 w-8 text-[var(--nexora-muted)]" aria-hidden="true" />
          <p className="mt-3 font-display text-base font-semibold text-[var(--nexora-text)]">
            You&apos;re all caught up
          </p>
        </GlassCard>
      ) : (
        <div className="space-y-3">
          {notifications.map((item) => (
            <GlassCard
              key={item.id}
              variant={item.is_read ? "default" : "strong"}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    {!item.is_read && (
                      <span className="h-2 w-2 rounded-full bg-[var(--nexora-cyan)]" />
                    )}
                    <Badge variant={item.kind === "success" ? "cyan" : "default"}>
                      {item.kind}
                    </Badge>
                    <h3 className="font-display text-base font-semibold text-[var(--nexora-text)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[var(--nexora-muted)]">{item.body}</p>
                  {isSafeInternalHref(item.action_href) && (
                    <Link
                      href={item.action_href}
                      className="inline-block text-xs font-medium text-[var(--nexora-cyan)] hover:underline"
                    >
                      Open related page →
                    </Link>
                  )}
                </div>

                <div className="flex shrink-0 gap-1.5">
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => {
                      setError(null);
                      startTransition(async () => {
                        const res = await markNotificationReadAction(
                          item.id,
                          !item.is_read
                        );
                        if (!res.ok) setError(res.error);
                      });
                    }}
                    aria-label={item.is_read ? "Mark unread" : "Mark read"}
                    className="glass-pill inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--nexora-muted)] hover:text-[var(--nexora-cyan)] cursor-pointer"
                  >
                    <CircleCheck className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => {
                      setError(null);
                      startTransition(async () => {
                        const res = await deleteNotificationAction(item.id);
                        if (!res.ok) setError(res.error);
                      });
                    }}
                    aria-label="Delete notification"
                    className="glass-pill inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--nexora-muted)] hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={totalCount}
      />
    </div>
  );
}
