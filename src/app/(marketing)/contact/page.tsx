import type { Metadata } from "next";
import { MessageSquarePlus, ShieldCheck, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { ContactForm } from "@/features/contact/components/contact-form";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Feedback",
  description:
    "Send product feedback, tool suggestions, or inquiries directly through NEXORA's validated submission pipeline.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="py-6 sm:py-10">
      <Container>
        <div className="mb-6 max-w-2xl">
          <Badge variant="cyan">NEXORA Contact</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-4xl">
            Share feedback or{" "}
            <span className="text-gradient-accent">propose a tool.</span>
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--nexora-muted)] sm:text-base">
            Send tool ideas, bug reports, or questions directly to our queue.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ContactForm />
          </div>

          <div className="space-y-4 lg:col-span-4">
            <GlassCard variant="default">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--nexora-text)]">
                <MessageSquarePlus className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
                <span>Product & Tool Requests</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--nexora-muted)]">
                Suggest new calculators, developer generators, or workflow presets you want added to the NEXORA Tools Directory.
              </p>
            </GlassCard>

            <GlassCard variant="default">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--nexora-text)]">
                <Wrench className="h-4 w-4 text-[var(--nexora-accent)]" aria-hidden="true" />
                <span>Bug & Formula Reports</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--nexora-muted)]">
                Spot an edge case in a calculator or layout issue? Include the tool name and inputs so we can verify and fix it rapidly.
              </p>
            </GlassCard>

            <GlassCard variant="default">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--nexora-text)]">
                <ShieldCheck className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
                <span>Database Integration Status</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--nexora-muted)]">
                Submissions require{" "}
                <code className="font-mono text-xs text-[var(--nexora-cyan)]">
                  NEXT_PUBLIC_SUPABASE_URL
                </code>{" "}
                and{" "}
                <code className="font-mono text-xs text-[var(--nexora-cyan)]">
                  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
                </code>{" "}
                in <code className="font-mono text-xs">.env.local</code>.
              </p>
            </GlassCard>
          </div>
        </div>
      </Container>
    </div>
  );
}
