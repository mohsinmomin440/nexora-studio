import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NexoraLogo } from "@/components/brand/nexora-logo";
import { AmbientBackdrop } from "@/components/layout/ambient-backdrop";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { Container } from "@/components/ui/container";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <AmbientBackdrop />
      <header className="w-full py-5">
        <Container className="flex items-center justify-between gap-4">
          <Link href="/" className="rounded-xl">
            <NexoraLogo size="md" />
          </Link>
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              href="/"
              className="glass-pill inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--nexora-text)] transition-colors hover:border-[var(--nexora-border-strong)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Home
            </Link>
          </div>
        </Container>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
