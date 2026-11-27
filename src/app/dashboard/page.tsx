import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Calendar,
  CheckSquare,
  FolderKanban,
  NotebookPen,
  Plus,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { DashboardActivityCharts } from "@/features/projects/components/dashboard-charts";
import { getDashboardOverviewData } from "@/features/projects/queries";

async function DashboardOverviewContent() {
  const {
    user,
    profile,
    projects,
    tasks,
    notes,
    savedTools,
    aiConversations,
    projectsTotal,
    projectsActive,
    tasksTotal,
    tasksCompleted,
  } = await getDashboardOverviewData();

  const displayName =
    profile?.full_name?.trim() || user.email.split("@")[0] || "Builder";
  const openTasks = tasks.filter((t) => !t.is_completed);
  const upcomingDeadlines = openTasks
    .filter((t) => Boolean(t.due_date))
    .slice(0, 5);
  const openTasksTotal = Math.max(0, tasksTotal - tasksCompleted);

  const stats = [
    {
      label: "Total Projects",
      value: String(projectsTotal),
      sub: `${projectsActive} active`,
      icon: FolderKanban,
      accent: "text-[var(--nexora-accent)]",
    },
    {
      label: "Tasks Progress",
      value: `${tasksCompleted}/${tasksTotal}`,
      sub: `${openTasksTotal} remaining`,
      icon: CheckSquare,
      accent: "text-[var(--nexora-cyan)]",
    },
    {
      label: "Saved Tools",
      value: String(savedTools.length),
      sub: "Bookmarked utilities",
      icon: Bookmark,
      accent: "text-[var(--nexora-cyan)]",
    },
    {
      label: "AI Generations",
      value: String(profile?.ai_credits_used ?? aiConversations.length),
      sub: `${aiConversations.length} saved threads`,
      icon: Sparkles,
      accent: "text-[var(--nexora-accent)]",
    },
  ];

  return (
    <div className="space-y-6">
      <GlassCard variant="strong" className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <Badge variant="cyan" className="uppercase">
            {profile?.plan ?? "free"} workspace
          </Badge>
          <h1 className="mt-3 font-display text-2xl font-bold text-[var(--nexora-text)] sm:text-3xl">
            Welcome back, {displayName}
          </h1>
          <p className="mt-1 text-sm text-[var(--nexora-muted)]">
            Track your projects, tasks, notes, saved tools, and AI usage in one place.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <ButtonLink href="/dashboard/projects" variant="primary" size="sm">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            New Project
          </ButtonLink>
          <ButtonLink href="/dashboard/tasks" variant="glass" size="sm">
            Add Task
          </ButtonLink>
          <ButtonLink href="/tools" variant="glass" size="sm">
            Browse Tools
          </ButtonLink>
        </div>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <GlassCard key={stat.label} variant="interactive">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium tracking-wider text-[var(--nexora-muted)] uppercase">
                  {stat.label}
                </p>
                <Icon className={`h-4 w-4 ${stat.accent}`} aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-3xl font-bold text-[var(--nexora-text)]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-[var(--nexora-muted)]">{stat.sub}</p>
            </GlassCard>
          );
        })}
      </div>

      <DashboardActivityCharts projects={projects} tasks={tasks} />

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Upcoming Deadlines */}
        <GlassCard variant="default">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-[var(--nexora-text)]">
              Upcoming Deadlines
            </h2>
            <Link
              href="/dashboard/tasks"
              className="text-xs font-medium text-[var(--nexora-cyan)] hover:underline"
            >
              All tasks
            </Link>
          </div>
          {upcomingDeadlines.length === 0 ? (
            <p className="text-xs text-[var(--nexora-muted)]">
              No upcoming task deadlines set.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {upcomingDeadlines.map((t) => (
                <li
                  key={t.id}
                  className="glass-pill flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs"
                >
                  <span className="truncate font-medium text-[var(--nexora-text)]">
                    {t.title}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[var(--nexora-cyan)]">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {t.due_date}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </GlassCard>

        {/* Saved Tools */}
        <GlassCard variant="default">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-[var(--nexora-text)]">
              Saved Tools
            </h2>
            <Link
              href="/dashboard/saved-tools"
              className="text-xs font-medium text-[var(--nexora-cyan)] hover:underline"
            >
              Manage
            </Link>
          </div>
          {savedTools.length === 0 ? (
            <p className="text-xs text-[var(--nexora-muted)]">
              Save tools from the Tools Directory to see quick shortcuts here.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {savedTools.slice(0, 5).map((tool) => (
                <li key={tool.id}>
                  <Link
                    href={`/tools/${tool.tool_slug}`}
                    className="glass-pill flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-[var(--nexora-text)] hover:border-[var(--nexora-border-strong)]"
                  >
                    <span className="truncate">{tool.tool_name}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--nexora-cyan)]" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </GlassCard>

        {/* Recent Notes */}
        <GlassCard variant="default">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-[var(--nexora-text)]">
              Recent Notes
            </h2>
            <Link
              href="/dashboard/notes"
              className="text-xs font-medium text-[var(--nexora-cyan)] hover:underline"
            >
              All notes
            </Link>
          </div>
          {notes.length === 0 ? (
            <p className="text-xs text-[var(--nexora-muted)]">
              Capture specs, ideas, or snippets inside Notes.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {notes.slice(0, 4).map((note) => (
                <li key={note.id} className="glass-pill rounded-xl px-3 py-2">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--nexora-text)]">
                    <NotebookPen className="h-3.5 w-3.5 shrink-0 text-[var(--nexora-accent)]" aria-hidden="true" />
                    <span className="truncate">{note.title}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </GlassCard>
      </div>
    </div>
  );
}

export default function DashboardOverviewPage() {
  return (
    <Suspense
      fallback={
        <GlassCard variant="default">
          <p className="text-sm text-[var(--nexora-muted)]">Loading overview...</p>
        </GlassCard>
      }
    >
      <DashboardOverviewContent />
    </Suspense>
  );
}
