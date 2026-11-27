"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  Shield,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { NexoraLogo } from "@/components/brand/nexora-logo";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils/cn";

const ADMIN_NAV_ITEMS = [
  { label: "Overview", href: "/admin", icon: BarChart3 },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Tools", href: "/admin/tools", icon: Wrench },
  { label: "Articles", href: "/admin/articles", icon: BookOpen },
  { label: "Feedback", href: "/admin/feedback", icon: MessageSquare },
  { label: "Subscriptions", href: "/admin/subscriptions", icon: CreditCard },
  { label: "Settings", href: "/admin/settings", icon: Settings },
] as const;

export function AdminShell({
  adminEmail,
  children,
}: {
  adminEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const sidebar = (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="rounded-xl">
            <NexoraLogo size="sm" />
          </Link>
          <Badge variant="accent">
            <Shield className="h-3 w-3" aria-hidden="true" />
            ADMIN
          </Badge>
        </div>

        <nav aria-label="Admin navigation" className="flex flex-col gap-1">
          {ADMIN_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "glass-pill border-[var(--nexora-cyan)]/40 text-[var(--nexora-text)]"
                    : "text-[var(--nexora-muted)] hover:bg-white/15 hover:text-[var(--nexora-text)] dark:hover:bg-white/[0.06]"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4",
                    active ? "text-[var(--nexora-cyan)]" : ""
                  )}
                  aria-hidden="true"
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[var(--nexora-border)] pt-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--nexora-muted)] hover:bg-white/15 hover:text-[var(--nexora-text)] dark:hover:bg-white/[0.06]"
          >
            <LayoutDashboard className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
            User Dashboard
          </Link>
        </div>
      </div>

      <div className="glass-pill space-y-3 rounded-2xl p-3.5">
        <p className="truncate text-xs text-[var(--nexora-muted)]">
          {adminEmail}
        </p>
        <Button variant="glass" size="sm" onClick={handleSignOut} className="w-full">
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen px-3 py-3 sm:px-5 sm:py-5">
      <div className="mx-auto grid max-w-[1400px] gap-5 lg:grid-cols-[270px_1fr]">
        <aside className="hidden lg:block">
          <div className="glass-panel-strong sticky top-5 h-[calc(100vh-2.5rem)] overflow-y-auto rounded-[24px] p-5">
            {sidebar}
          </div>
        </aside>

        <div className="flex min-w-0 flex-col gap-5">
          <header className="glass-panel-strong flex items-center justify-between gap-3 rounded-2xl px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open admin menu"
                className="glass-pill inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--nexora-text)] lg:hidden cursor-pointer"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-display text-sm font-semibold text-[var(--nexora-text)] sm:text-base">
                NEXORA Admin Control Center
              </span>
            </div>
            <ThemeToggle />
          </header>

          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>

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
              aria-label="Close admin menu"
              className="glass-pill absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-lg cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="pt-2">{sidebar}</div>
          </div>
        </div>
      )}
    </div>
  );
}
