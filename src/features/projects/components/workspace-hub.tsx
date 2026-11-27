"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  CheckSquare,
  FolderKanban,
  NotebookPen,
  Search,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { ToolInput } from "@/features/tools/components/tool-ui";
import type {
  NoteRow,
  ProjectRow,
  SavedToolRow,
  TaskRow,
} from "@/types/database";

export function WorkspaceHub({
  projects,
  tasks,
  notes,
  savedTools,
}: {
  projects: ProjectRow[];
  tasks: TaskRow[];
  notes: NoteRow[];
  savedTools: SavedToolRow[];
}) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filteredProjects = projects.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
  const filteredTasks = tasks.filter(
    (t) => !q || t.title.toLowerCase().includes(q)
  );
  const filteredNotes = notes.filter(
    (n) =>
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q)
  );
  const filteredTools = savedTools.filter(
    (st) =>
      !q ||
      st.tool_name.toLowerCase().includes(q) ||
      st.category.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-8">
      <GlassCard variant="strong">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--nexora-muted)]"
              aria-hidden="true"
            />
            <ToolInput
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your projects, tasks, notes, and saved tools..."
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <ButtonLink href="/dashboard/projects" variant="primary" size="sm">
              Manage Projects
            </ButtonLink>
            <ButtonLink href="/dashboard/tasks" variant="glass" size="sm">
              Manage Tasks
            </ButtonLink>
            <ButtonLink href="/dashboard/notes" variant="glass" size="sm">
              Manage Notes
            </ButtonLink>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Projects */}
        <GlassCard variant="default">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FolderKanban className="h-4 w-4 text-[var(--nexora-accent)]" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-[var(--nexora-text)]">
                Projects ({filteredProjects.length})
              </h2>
            </div>
            <Link
              href="/dashboard/projects"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--nexora-cyan)] hover:underline"
            >
              Open <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          {filteredProjects.length === 0 ? (
            <p className="text-sm text-[var(--nexora-muted)]">No matching projects.</p>
          ) : (
            <div className="space-y-2.5">
              {filteredProjects.slice(0, 5).map((p) => (
                <div
                  key={p.id}
                  className="glass-pill flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[var(--nexora-text)]">
                      {p.title}
                    </p>
                    <p className="text-xs capitalize text-[var(--nexora-muted)]">
                      {p.status} · {p.progress}%
                    </p>
                  </div>
                  <Badge variant="cyan" className="capitalize">
                    {p.priority}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        {/* Tasks */}
        <GlassCard variant="default">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckSquare className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-[var(--nexora-text)]">
                Tasks ({filteredTasks.length})
              </h2>
            </div>
            <Link
              href="/dashboard/tasks"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--nexora-cyan)] hover:underline"
            >
              Open <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          {filteredTasks.length === 0 ? (
            <p className="text-sm text-[var(--nexora-muted)]">No matching tasks.</p>
          ) : (
            <div className="space-y-2.5">
              {filteredTasks.slice(0, 5).map((t) => (
                <div
                  key={t.id}
                  className="glass-pill flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5"
                >
                  <p
                    className={`truncate text-sm ${
                      t.is_completed
                        ? "text-[var(--nexora-muted)] line-through"
                        : "text-[var(--nexora-text)]"
                    }`}
                  >
                    {t.title}
                  </p>
                  <Badge variant={t.is_completed ? "default" : "accent"}>
                    {t.is_completed ? "Done" : t.due_date ?? "Open"}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        {/* Notes */}
        <GlassCard variant="default">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <NotebookPen className="h-4 w-4 text-[var(--nexora-accent)]" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-[var(--nexora-text)]">
                Notes ({filteredNotes.length})
              </h2>
            </div>
            <Link
              href="/dashboard/notes"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--nexora-cyan)] hover:underline"
            >
              Open <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          {filteredNotes.length === 0 ? (
            <p className="text-sm text-[var(--nexora-muted)]">No matching notes.</p>
          ) : (
            <div className="space-y-2.5">
              {filteredNotes.slice(0, 4).map((n) => (
                <div key={n.id} className="glass-pill rounded-xl px-3.5 py-2.5">
                  <p className="truncate text-sm font-medium text-[var(--nexora-text)]">
                    {n.title}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-[var(--nexora-muted)]">
                    {n.content || "Empty note"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        {/* Saved Tools */}
        <GlassCard variant="default">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bookmark className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-[var(--nexora-text)]">
                Saved Tools ({filteredTools.length})
              </h2>
            </div>
            <Link
              href="/dashboard/saved-tools"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--nexora-cyan)] hover:underline"
            >
              Open <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          {filteredTools.length === 0 ? (
            <p className="text-sm text-[var(--nexora-muted)]">
              No saved tools yet. Pin tools from the Tools Directory.
            </p>
          ) : (
            <div className="grid gap-2 sm:grid-cols-2">
              {filteredTools.slice(0, 6).map((st) => (
                <Link
                  key={st.id}
                  href={`/tools/${st.tool_slug}`}
                  className="glass-pill flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-[var(--nexora-text)] hover:border-[var(--nexora-border-strong)]"
                >
                  <span className="truncate">{st.tool_name}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--nexora-cyan)]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
