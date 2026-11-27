"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils/cn";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const mounted = useMounted();
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = mounted ? resolvedTheme === "dark" : true;
  const nextTheme = isDark ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={mounted ? `Switch to ${nextTheme} mode` : "Toggle color theme"}
      title={mounted ? `Switch to ${nextTheme} mode` : "Toggle theme"}
      className={cn(
        "glass-pill inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--nexora-text)] transition-all duration-200 hover:border-[var(--nexora-border-strong)] hover:text-[var(--nexora-cyan)] cursor-pointer",
        className
      )}
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4" aria-hidden="true" />
        )
      ) : (
        <Sun className="h-4 w-4 opacity-70" aria-hidden="true" />
      )}
    </button>
  );
}
