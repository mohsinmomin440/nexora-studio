"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Bookmark,
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  Layers,
  LogOut,
  Menu,
  NotebookPen,
  Settings,
  Shield,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { NexoraLogo } from "@/components/brand/nexora-logo";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils/cn";
import type { ProfileRow } from "@/types/database";

const SIDEBAR_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Projects", href: "/dashboard/projects", icon: FolderKanban },
  { label: "Tasks", href: "/dashboard/tasks", icon: CheckSquare },
  { label: "Saved Tools", href: "/dashboard/saved-tools", icon: Bookmark },
  { label: "AI History", href: "/dashboard/ai-history", icon: Sparkles },
  { label: "Notes", href: "/dashboard/notes", icon: NotebookPen },
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
] as const;

export function DashboardShell({
  userEmail,
  profile,
  unreadCount,
  children,
}: {
  userEmail: string;
  profile: ProfileRow | null;
  unreadCount: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const displayName =
    profile?.full_name?.trim() || userEmail.split("@")[0] || "Member";
  const isAdmin = profile?.role === "admin";

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="rounded-xl">
            <NexoraLogo size="sm" />
          </Link>
          <Badge variant="cyan" className="uppercase">
            {profile?.plan ?? "free"}
          </Badge>
        </div>

        <nav aria-label="Dashboard navigation" className="flex flex-col gap-1">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "glass-pill border-[var(--nexora-cyan)]/40 text-[var(--nexora-text)]"
                    : "text-[var(--nexora-muted)] hover:bg-white/15 hover:text-[var(--nexora-text)] dark:hover:bg-white/[0.06]"
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={cn(
                      "h-4 w-4",
                      active ? "text-[var(--nexora-cyan)]" : ""
                    )}
                    aria-hidden="true"
                  />
                  {item.label}
                </span>
                {item.href === "/dashboard/notifications" && unreadCount > 0 && (
                  <span className="rounded-full bg-[var(--nexora-cyan)] px-2 py-0.5 text-[10px] font-bold text-slate-950">
                    {unreadCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1.5 border-t border-[var(--nexora-border)] pt-4">
          <Link
            href="/workspace"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--nexora-muted)] transition-colors hover:bg-white/15 hover:text-[var(--nexora-text)] dark:hover:bg-white/[0.06]"
          >
            <Layers className="h-4 w-4 text-[var(--nexora-accent)]" aria-hidden="true" />
            Workspace View
          </Link>
          <Link
            href="/tools"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--nexora-muted)] transition-colors hover:bg-white/15 hover:text-[var(--nexora-text)] dark:hover:bg-white/[0.06]"
          >
            <Wrench className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
            Tools Directory
          </Link>
          {isAdmin && (
            <Link
              href="/admin"
              onClick={() => setDrawerOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--nexora-cyan)] transition-colors hover:bg-white/15 dark:hover:bg-white/[0.06]"
            >
              <Shield className="h-4 w-4" aria-hidden="true" />
              Admin Panel
            </Link>
          )}
        </div>
      </div>

      <div className="glass-pill space-y-3 rounded-2xl p-3.5">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-[var(--nexora-text)]">
            {displayName}
          </p>
          <p className="truncate text-xs text-[var(--nexora-muted)]">
            {userEmail}
          </p>
        </div>
        <Button
          variant="glass"
          size="sm"
          onClick={handleSignOut}
          className="w-full"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen px-3 py-3 sm:px-5 sm:py-5">
      <div className="mx-auto grid max-w-[1400px] gap-5 lg:grid-cols-[270px_1fr]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block">
          <div className="glass-panel-strong sticky top-5 h-[calc(100vh-2.5rem)] overflow-y-auto rounded-[24px] p-5">
            {navContent}
          </div>
        </aside>

        {/* Main Content Column */}
        <div className="flex min-w-0 flex-col gap-5">
          <header className="glass-panel-strong flex items-center justify-between gap-3 rounded-2xl px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open dashboard menu"
                className="glass-pill inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--nexora-text)] lg:hidden cursor-pointer"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-display text-sm font-semibold text-[var(--nexora-text)] sm:text-base">
                NEXORA Dashboard
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                href="/workspace"
                className="glass-pill hidden rounded-xl px-3 py-1.5 text-xs font-medium text-[var(--nexora-text)] sm:inline-flex"
              >
                Open Workspace
              </Link>
              <ThemeToggle />
            </div>
          </header>

          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="glass-panel-strong relative z-10 h-full w-72 max-w-[85vw] overflow-y-auto p-5">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close dashboard menu"
              className="glass-pill absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-lg cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="pt-2">{navContent}</div>
          </div>
        </div>
      )}
    </div>
  );
}
