"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Home,
  Info,
  LayoutDashboard,
  LogOut,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { NexoraLogo } from "@/components/brand/nexora-logo";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useAuthUser } from "@/hooks/use-auth-user";
import { PRIMARY_NAV_ITEMS } from "@/lib/constants/site";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils/cn";

const NAV_ICON_MAP: Record<string, LucideIcon> = {
  "/": Home,
  "/explore": Compass,
  "/tools": Wrench,
  "/ai-studio": Sparkles,
  "/knowledge": BookOpen,
  "/about": Info,
};

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const { user } = useAuthUser();

  const handleSignOut = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/");
      router.refresh();
    } catch {
      router.push("/login");
    }
  };

  return (
    <>
      {/* Minimal Top Utility Bar: Brand Logo + Theme Switcher + Account Actions */}
      <header className="relative z-40 w-full pt-3 sm:pt-4">
        <Container className="flex h-12 items-center justify-between gap-3">
          <Link
            href="/"
            aria-label="NEXORA Home"
            className="shrink-0 rounded-xl focus-visible:outline-2"
          >
            <NexoraLogo size="sm" />
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle className="h-9 w-9 rounded-full" />

            {user ? (
              <div className="flex items-center gap-1.5">
                <ButtonLink href="/dashboard" variant="primary" size="sm" className="rounded-full px-4">
                  <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dashboard</span>
                </ButtonLink>
                <Button
                  variant="glass"
                  size="sm"
                  onClick={handleSignOut}
                  aria-label="Sign out"
                  title="Sign out"
                  className="h-9 w-9 rounded-full px-0"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <ButtonLink
                  href="/login"
                  variant="glass"
                  size="sm"
                  className="rounded-full px-4"
                >
                  Login
                </ButtonLink>
                <ButtonLink
                  href="/register"
                  variant="primary"
                  size="sm"
                  className="rounded-full px-4"
                >
                  <span className="hidden sm:inline">Get Started</span>
                  <span className="sm:hidden">Start</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
              </div>
            )}
          </div>
        </Container>
      </header>

      {/* Pure Floating Bottom Capsule Navigation Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-3.5 z-50 flex justify-center px-3 sm:bottom-5">
        <LayoutGroup id="floating-capsule-nav">
          <motion.nav
            aria-label="Primary navigation"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="pointer-events-auto glass-panel-strong relative inline-flex items-center gap-1.5 rounded-full border border-[var(--nexora-border-strong)] bg-white/90 p-1.5 shadow-[var(--nexora-shadow-glow)] backdrop-blur-2xl dark:bg-[#0D1629]/92 sm:gap-2.5 sm:p-2"
          >
            {/* Subtle top glass specular rim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--nexora-highlight)] to-transparent"
            />

            {PRIMARY_NAV_ITEMS.map((item) => {
              const Icon = NAV_ICON_MAP[item.href] ?? Compass;
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-label={item.label}
                  aria-current={isActive ? "page" : undefined}
                  title={item.label}
                  className={cn(
                    "group relative inline-flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 sm:h-12 sm:w-12",
                    isActive
                      ? "text-white"
                      : "text-[var(--nexora-muted)] hover:bg-white/25 hover:text-[var(--nexora-text)] dark:hover:bg-white/[0.08]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="floating-capsule-active"
                      aria-hidden="true"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 30 }
                      }
                      className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,var(--nexora-accent),#4F6CF0_55%,var(--nexora-cyan))] shadow-[0_0_22px_rgba(34,197,232,0.48),0_6px_16px_rgba(117,101,219,0.55)] ring-1 ring-white/35"
                    />
                  )}

                  <Icon
                    className="relative z-10 h-[19px] w-[19px] stroke-[2] sm:h-5 sm:w-5"
                    aria-hidden="true"
                  />

                  {/* Subtle hover/focus label tooltip floating cleanly above the dock */}
                  <span
                    aria-hidden="true"
                    className="glass-pill pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap text-[var(--nexora-text)] opacity-0 shadow-md transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </motion.nav>
        </LayoutGroup>
      </div>
    </>
  );
}
