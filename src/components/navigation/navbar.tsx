"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import { NexoraLogo } from "@/components/brand/nexora-logo";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useAuthUser } from "@/hooks/use-auth-user";
import { PRIMARY_NAV_ITEMS } from "@/lib/constants/site";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils/cn";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuthUser();

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleSignOut = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      setMobileOpen(false);
      router.push("/");
      router.refresh();
    } catch {
      router.push("/login");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-5 sm:pt-4">
      <Container className="px-0 sm:px-0 lg:px-0">
        <div className="glass-panel-strong relative flex h-16 items-center justify-between gap-4 rounded-2xl px-4 sm:h-[68px] sm:px-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--nexora-highlight)] to-transparent"
          />

          <Link
            href="/"
            aria-label="NEXORA Home"
            onClick={() => setMobileOpen(false)}
            className="shrink-0 rounded-xl focus-visible:outline-2"
          >
            <NexoraLogo size="md" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-xl border border-[var(--nexora-border)] bg-white/10 p-1 backdrop-blur-md dark:bg-white/[0.04] lg:flex"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all duration-150",
                    isActive
                      ? "glass-pill text-[var(--nexora-text)]"
                      : "text-[var(--nexora-muted)] hover:bg-white/20 hover:text-[var(--nexora-text)] dark:hover:bg-white/[0.06]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            {user ? (
              <div className="hidden items-center gap-2 sm:flex">
                <ButtonLink href="/dashboard" variant="primary" size="sm">
                  <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                  Dashboard
                </ButtonLink>
                <Button
                  variant="glass"
                  size="sm"
                  onClick={handleSignOut}
                  aria-label="Sign out"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="hidden items-center gap-2.5 sm:flex">
                <ButtonLink href="/login" variant="glass" size="sm">
                  Login
                </ButtonLink>
                <ButtonLink href="/register" variant="primary" size="sm">
                  Get Started
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--nexora-text)] transition-colors hover:border-[var(--nexora-border-strong)] lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden lg:hidden"
          >
            <div className="glass-panel-strong rounded-2xl p-4">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "glass-pill text-[var(--nexora-text)]"
                          : "text-[var(--nexora-muted)] hover:bg-white/15 hover:text-[var(--nexora-text)] dark:hover:bg-white/[0.06]"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--nexora-cyan)]" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[var(--nexora-border)] pt-4 sm:hidden">
                {user ? (
                  <>
                    <ButtonLink
                      href="/dashboard"
                      variant="primary"
                      size="md"
                      onClick={() => setMobileOpen(false)}
                    >
                      Dashboard
                    </ButtonLink>
                    <Button variant="glass" size="md" onClick={handleSignOut}>
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <ButtonLink
                      href="/login"
                      variant="glass"
                      size="md"
                      onClick={() => setMobileOpen(false)}
                    >
                      Login
                    </ButtonLink>
                    <ButtonLink
                      href="/register"
                      variant="primary"
                      size="md"
                      onClick={() => setMobileOpen(false)}
                    >
                      Get Started
                    </ButtonLink>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
