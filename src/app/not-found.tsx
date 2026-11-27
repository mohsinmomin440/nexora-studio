import { ArrowLeft, Compass } from "lucide-react";
import { AmbientBackdrop } from "@/components/layout/ambient-backdrop";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/navigation/navbar";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { ScrollProgressBar } from "@/components/ui/motion-primitives";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <ScrollProgressBar />
      <AmbientBackdrop />
      <Navbar />
      <main className="flex flex-1 items-center py-14">
        <Container>
          <GlassCard
            variant="strong"
            padding="lg"
            className="mx-auto max-w-xl text-center shadow-[var(--nexora-shadow-glow)]"
          >
            <Badge variant="cyan">404 · Route Unavailable</Badge>
            <h1 className="mt-5 font-display text-3xl font-bold text-[var(--nexora-text)] sm:text-4xl">
              This corner of NEXORA isn&apos;t live yet
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--nexora-muted)] sm:text-base">
              The page you requested either moved or belongs to an upcoming development phase. Return to the homepage to explore the current NEXORA build.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/" variant="primary" size="md">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Homepage
              </ButtonLink>
              <ButtonLink href="/#featured-tools-heading" variant="glass" size="md">
                <Compass className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
                View Roadmap Sections
              </ButtonLink>
            </div>
          </GlassCard>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
