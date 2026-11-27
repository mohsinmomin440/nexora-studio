import { ArrowRight, Bookmark, CheckCircle2, CheckSquare, FolderKanban, NotebookPen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/motion-primitives";
import { SectionHeading } from "@/components/ui/section-heading";
import { WORKSPACE_MODULES } from "@/lib/constants/homepage-data";

export function WorkspaceSection() {
  return (
    <section aria-labelledby="workspace-heading" className="overflow-x-clip py-5 sm:py-7">
      <Container>
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="relative order-2 lg:order-1 lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -left-8 -z-10 h-52 w-52 rounded-full bg-[#7565DB]/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -bottom-8 -z-10 h-52 w-52 rounded-full bg-[#22C5E8]/28 blur-3xl"
            />
            <Reveal>
              <GlassCard variant="strong" padding="sm" className="p-4 shadow-[var(--nexora-shadow-glow)] sm:p-5">
                <div className="flex items-center justify-between border-b border-[var(--nexora-border)] pb-2.5">
                  <h3 className="font-display text-sm font-semibold text-[var(--nexora-text)] sm:text-base">
                    Personal Command Center
                  </h3>
                  <Badge variant="default">Database Synced</Badge>
                </div>

                <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                  <div className="glass-pill rounded-xl p-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-[var(--nexora-text)] sm:text-sm">
                      <FolderKanban className="h-4 w-4 text-[var(--nexora-accent)]" aria-hidden="true" />
                      <span>Projects</span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--nexora-muted)]">
                      Milestones & progress tracking.
                    </p>
                  </div>

                  <div className="glass-pill rounded-xl p-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-[var(--nexora-text)] sm:text-sm">
                      <CheckSquare className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
                      <span>Tasks & Deadlines</span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--nexora-muted)]">
                      Checklists, dates & priorities.
                    </p>
                  </div>

                  <div className="glass-pill rounded-xl p-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-[var(--nexora-text)] sm:text-sm">
                      <NotebookPen className="h-4 w-4 text-[var(--nexora-accent)]" aria-hidden="true" />
                      <span>Structured Notes</span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--nexora-muted)]">
                      Specs & research linked to work.
                    </p>
                  </div>

                  <div className="glass-pill rounded-xl p-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-[var(--nexora-text)] sm:text-sm">
                      <Bookmark className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
                      <span>Saved Tools</span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--nexora-muted)]">
                      Pin calculators for 1-click launch.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          </div>

          <Reveal delay={0.06} className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeading
              headingId="workspace-heading"
              align="left"
              eyebrow="NEXORA Workspace"
              badgeVariant="cyan"
              title="Where ideas become shipped work"
              description="Manage projects, deadlines, notes, and saved tools without clutter."
            />

            <ul className="mt-4 space-y-2">
              {WORKSPACE_MODULES.map((item) => (
                <li
                  key={item.title}
                  className="flex items-center gap-2.5 text-xs text-[var(--nexora-muted)] sm:text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--nexora-cyan)]" aria-hidden="true" />
                  <span>
                    <strong className="font-medium text-[var(--nexora-text)]">{item.title}:</strong>{" "}
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <ButtonLink href="/workspace" variant="primary" size="md">
                Explore Workspace
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/dashboard" variant="glass" size="md">
                Open Dashboard
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
