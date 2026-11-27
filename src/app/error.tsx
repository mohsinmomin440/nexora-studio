"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Application route error:", error);
  }, [error]);

  return (
    <Container className="flex min-h-[70vh] items-center justify-center py-16">
      <GlassCard variant="strong" padding="lg" className="max-w-lg text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-500">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-bold text-[var(--nexora-text)]">
          Something unexpected occurred
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--nexora-muted)]">
          An error interrupted this view. You can safely retry loading this section or return to the homepage.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button variant="primary" size="md" onClick={() => retry()}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Try again
          </Button>
          <ButtonLink href="/" variant="glass" size="md">
            Back to Home
          </ButtonLink>
        </div>
      </GlassCard>
    </Container>
  );
}
