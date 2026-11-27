import { ArrowRight, Bookmark, CheckSquare, FolderKanban, NotebookPen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/motion-primitives";
import { SectionHeading } from "@/components/ui/section-heading";
import { WORKSPACE_MODULES } from "@/lib/constants/homepage-data";

export function WorkspaceSection() {
  return (
    <section aria-labelledby="workspace-heading" className="overflow-x-clip py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="relative order-2 lg:order-1 lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -left-8 -z-10 h-60 w-60 rounded-full bg-[#7565DB]/34 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -bottom-8 -z-10 h-60 w-60 rounded-full bg-[#22C5E8]/32 blur-3xl"
            />
            <Reveal>
              <GlassCard variant="strong" className="shadow-[var(--nexora-shadow-glow)]">
                <div className="flex items-center justify-between border-b border-[var(--nexora-border)] pb-4">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
                      Workspace Architecture
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[var(--nexora-text)]">
                      Personal Command Center
                    </h3>
                  </div>
                  <Badge variant="default">Database Synced</Badge>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="glass-pill rounded-xl p-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-[var(--nexora-text)]">
                      <FolderKanban className="h-4 w-4 text-[var(--nexora-accent)]" aria-hidden="true" />
                      <span>Projects</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--nexora-muted)]">
                      Create, organize, and track active initiatives with milestone visibility.
                    </p>
                  </div>

                  <div className="glass-pill rounded-xl p-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-[var(--nexora-text)]">
                      <CheckSquare className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
                      <span>Tasks & Deadlines</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--nexora-muted)]">
                      Prioritize execution checklists, completion toggles, and target dates.
                    </p>
                  </div>

                  <div className="glass-pill rounded-xl p-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-[var(--nexora-text)]">
                      <NotebookPen className="h-4 w-4 text-[var(--nexora-accent)]" aria-hidden="true" />
                      <span>Structured Notes</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--nexora-muted)]">
                      Capture specs, research excerpts, and ideas connected to your workflow.
                    </p>
                  </div>

                  <div className="glass-pill rounded-xl p-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-[var(--nexora-text)]">
                      <Bookmark className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
                      <span>Saved Tools</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--nexora-muted)]">
                      Bookmark frequently used calculators for one-click launch from your dashboard.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeading
              headingId="workspace-heading"
              align="left"
              eyebrow="NEXORA Workspace"
              badgeVariant="cyan"
              title="Where discovery converts into shipped work"
              description="Pair everyday digital tools with a clean, user-owned workspace designed for focus rather than visual noise."
            />

            <div className="mt-7 flex flex-col gap-4">
              {WORKSPACE_MODULES.map((item) => (
                <div
                  key={item.title}
                  className="glass-panel rounded-2xl p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-[var(--nexora-text)]">
                      {item.title}
                    </h3>
                    <span className="text-xs font-medium text-[var(--nexora-cyan)]">
                      {item.metric}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--nexora-muted)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/workspace" variant="primary" size="md">
                Explore Workspace
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/dashboard" variant="glass" size="md">
                Open Dashboard
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
