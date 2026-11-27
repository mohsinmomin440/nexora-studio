import Link from "next/link";
import { NexoraLogo } from "@/components/brand/nexora-logo";
import { Container } from "@/components/ui/container";
import { FOOTER_COLUMNS, SITE_CONFIG } from "@/lib/constants/site";

export function Footer() {
  return (
    <footer className="relative mt-4 border-t border-[var(--nexora-border)] bg-[var(--nexora-nav-glass)] backdrop-blur-2xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--nexora-highlight)] to-transparent"
      />
      <Container className="pt-7 pb-22 sm:pt-8 sm:pb-24">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex rounded-xl">
              <NexoraLogo size="sm" showTagline />
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[var(--nexora-muted)] sm:text-sm">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 lg:col-span-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="font-display text-xs font-semibold tracking-wider text-[var(--nexora-text)] uppercase">
                  {column.title}
                </h3>
                <ul className="mt-2.5 flex flex-col gap-1.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-xs text-[var(--nexora-muted)] transition-colors hover:text-[var(--nexora-text)] sm:text-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-[var(--nexora-border)] pt-4 text-xs text-[var(--nexora-muted)] sm:flex-row sm:items-center">
          <p>© 2026 {SITE_CONFIG.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/about" className="transition-colors hover:text-[var(--nexora-text)]">
              About
            </Link>
            <Link href="/pricing" className="transition-colors hover:text-[var(--nexora-text)]">
              Pricing
            </Link>
            <Link href="/contact" className="transition-colors hover:text-[var(--nexora-text)]">
              Contact
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
