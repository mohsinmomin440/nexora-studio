import Link from "next/link";
import { NexoraLogo } from "@/components/brand/nexora-logo";
import { Container } from "@/components/ui/container";
import { FOOTER_COLUMNS, SITE_CONFIG } from "@/lib/constants/site";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-[var(--nexora-border)] bg-[var(--nexora-nav-glass)] backdrop-blur-2xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--nexora-highlight)] to-transparent"
      />
      <Container className="py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex rounded-xl">
              <NexoraLogo size="md" showTagline />
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--nexora-muted)]">
              {SITE_CONFIG.description}
            </p>
            <div className="glass-pill mt-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-[var(--nexora-text)]">
              <span className="h-2 w-2 rounded-full bg-[var(--nexora-cyan)]" />
              <span>{SITE_CONFIG.tagline}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="font-display text-sm font-semibold tracking-wide text-[var(--nexora-text)]">
                  {column.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-[var(--nexora-muted)] transition-colors hover:text-[var(--nexora-text)]"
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

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--nexora-border)] pt-6 text-xs text-[var(--nexora-muted)] sm:flex-row sm:items-center">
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
