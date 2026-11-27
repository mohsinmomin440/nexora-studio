"use client";

import { useState, useTransition } from "react";
import { Calendar, FolderKanban, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PaginationControls } from "@/components/ui/pagination-controls";
import {
  createProjectAction,
  deleteProjectAction,
  updateProjectAction,
} from "@/features/projects/actions";
import {
  ToolErrorBanner,
  ToolField,
  ToolInput,
  ToolSelect,
  ToolTextarea,
} from "@/features/tools/components/tool-ui";
import type { ProjectRow } from "@/types/database";

interface ProjectsManagerProps {
  projects: ProjectRow[];
  totalCount?: number;
  currentPage?: number;
  totalPages?: number;
}

export function ProjectsManager({
  projects,
  totalCount,
  currentPage = 1,
  totalPages = 1,
}: ProjectsManagerProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"idea" | "active" | "paused" | "completed">("active");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [dueDate, setDueDate] = useState("");
  const [progress, setProgress] = useState("25");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setStatus("active");
    setPriority("medium");
    setDueDate("");
    setProgress("25");
    setEditingId(null);
    setError(null);
  };

  const handleEdit = (project: ProjectRow) => {
    setEditingId(project.id);
    setTitle(project.title);
    setDescription(project.description);
    setStatus(project.status as "idea" | "active" | "paused" | "completed");
    setPriority(project.priority as "low" | "medium" | "high");
    setDueDate(project.due_date ?? "");
    setProgress(String(project.progress));
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const payload = {
        title,
        description,
        status,
        priority,
        dueDate: dueDate || null,
        progress: Number(progress) || 0,
      };

      const res = editingId
        ? await updateProjectAction(editingId, payload)
        : await createProjectAction(payload);

      if (!res.ok) {
        setError(res.error);
        return;
      }
      resetForm();
    });
  };

  const visibleProjects = projects.filter(
    (p) => filterStatus === "all" || p.status === filterStatus
  );

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-[var(--nexora-text)]">
            {editingId ? "Edit Project" : "New Project"}
          </h2>
          {editingId && (
            <Button variant="ghost" size="sm" onClick={resetForm}>
              Cancel Edit
            </Button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <ToolField id="proj-title" label="Project Title">
            <ToolInput
              id="proj-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. NEXORA Analytics Launch"
              required
            />
          </ToolField>

          <ToolField id="proj-desc" label="Description">
            <ToolTextarea
              id="proj-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Scope, goals, or milestone summary..."
            />
          </ToolField>

          <div className="grid gap-3 sm:grid-cols-2">
            <ToolField id="proj-status" label="Status">
              <ToolSelect
                id="proj-status"
                value={status}
                onChange={(e) =>
                  setStatus(
                    e.target.value as "idea" | "active" | "paused" | "completed"
                  )
                }
              >
                <option value="idea" className="bg-[var(--nexora-bg-secondary)]">Idea</option>
                <option value="active" className="bg-[var(--nexora-bg-secondary)]">Active</option>
                <option value="paused" className="bg-[var(--nexora-bg-secondary)]">Paused</option>
                <option value="completed" className="bg-[var(--nexora-bg-secondary)]">Completed</option>
              </ToolSelect>
            </ToolField>

            <ToolField id="proj-priority" label="Priority">
              <ToolSelect
                id="proj-priority"
                value={priority}
                onChange={(e) =>
                  setPriority(e.target.value as "low" | "medium" | "high")
                }
              >
                <option value="low" className="bg-[var(--nexora-bg-secondary)]">Low</option>
                <option value="medium" className="bg-[var(--nexora-bg-secondary)]">Medium</option>
                <option value="high" className="bg-[var(--nexora-bg-secondary)]">High</option>
              </ToolSelect>
            </ToolField>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <ToolField id="proj-due" label="Target Date">
              <ToolInput
                id="proj-due"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </ToolField>

            <ToolField id="proj-progress" label={`Progress (${progress}%)`}>
              <input
                id="proj-progress"
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={(e) => setProgress(e.target.value)}
                className="mt-2.5 w-full accent-[var(--nexora-cyan)] cursor-pointer"
              />
            </ToolField>
          </div>

          {error && <ToolErrorBanner message={error} />}

          <Button type="submit" variant="primary" size="md" className="w-full" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Saving...
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden="true" />
                {editingId ? "Update Project" : "Create Project"}
              </>
            )}
          </Button>
        </form>
      </GlassCard>

      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-[var(--nexora-text)]">
            Your Projects ({visibleProjects.length})
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {(["all", "idea", "active", "paused", "completed"] as const).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setFilterStatus(st)}
                  className={`glass-pill rounded-lg px-3 py-1 text-xs font-medium capitalize cursor-pointer ${
                    filterStatus === st
                      ? "border-[var(--nexora-cyan)]/50 text-[var(--nexora-cyan)]"
                      : "text-[var(--nexora-muted)]"
                  }`}
                >
                  {st}
                </button>
              )
            )}
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <GlassCard variant="default" className="text-center">
            <FolderKanban className="mx-auto h-8 w-8 text-[var(--nexora-muted)]" aria-hidden="true" />
            <p className="mt-3 font-display text-base font-semibold text-[var(--nexora-text)]">
              No projects here yet
            </p>
            <p className="mt-1 text-xs text-[var(--nexora-muted)]">
              Create your first project on the left to start tracking milestones.
            </p>
          </GlassCard>
        ) : (
          <div className="space-y-3">
            {visibleProjects.map((project) => {
              const clampedProgress = Math.min(100, Math.max(0, project.progress));
              return (
                <GlassCard key={project.id} variant="interactive">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="cyan" className="capitalize">
                          {project.status}
                        </Badge>
                        <Badge variant="default" className="capitalize">
                          {project.priority} priority
                        </Badge>
                        {project.due_date && (
                          <span className="inline-flex items-center gap-1 text-xs text-[var(--nexora-muted)]">
                            <Calendar className="h-3 w-3" aria-hidden="true" />
                            {project.due_date}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold text-[var(--nexora-text)]">
                        {project.title}
                      </h3>
                      {project.description && (
                        <p className="mt-1 text-sm text-[var(--nexora-muted)]">
                          {project.description}
                        </p>
                      )}

                      <div className="mt-4 space-y-1">
                        <div className="flex justify-between text-xs text-[var(--nexora-muted)]">
                          <span>Progress</span>
                          <span className="font-mono text-[var(--nexora-cyan)]">
                            {clampedProgress}%
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-white/15">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[var(--nexora-accent)] to-[var(--nexora-cyan)]"
                            style={{ width: `${clampedProgress}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleEdit(project)}
                        aria-label={`Edit ${project.title}`}
                        className="glass-pill inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--nexora-muted)] hover:text-[var(--nexora-cyan)] cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => {
                          setError(null);
                          startTransition(async () => {
                            const res = await deleteProjectAction(project.id);
                            if (!res.ok) setError(res.error);
                          });
                        }}
                        aria-label={`Delete ${project.title}`}
                        className="glass-pill inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--nexora-muted)] hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        )}

        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          totalCount={totalCount}
        />
      </div>
    </div>
  );
}
