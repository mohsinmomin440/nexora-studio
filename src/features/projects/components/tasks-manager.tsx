"use client";

import { useState, useTransition } from "react";
import { Calendar, CheckCircle2, Circle, Loader2, Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PaginationControls } from "@/components/ui/pagination-controls";
import {
  createTaskAction,
  deleteTaskAction,
  toggleTaskAction,
} from "@/features/projects/actions";
import {
  ToolErrorBanner,
  ToolField,
  ToolInput,
  ToolSelect,
} from "@/features/tools/components/tool-ui";
import type { ProjectRow, TaskRow } from "@/types/database";

interface TasksManagerProps {
  tasks: TaskRow[];
  projects?: Array<Pick<ProjectRow, "id" | "title">>;
  totalCount?: number;
  currentPage?: number;
  totalPages?: number;
}

export function TasksManager({
  tasks,
  projects = [],
  totalCount,
  currentPage = 1,
  totalPages = 1,
}: TasksManagerProps) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [projectId, setProjectId] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState<"all" | "open" | "completed">("all");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const projectMap = new Map(projects.map((p) => [p.id, p.title]));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await createTaskAction({
        title,
        priority,
        projectId: projectId ? Number(projectId) : null,
        dueDate: dueDate || null,
      });

      if (!res.ok) {
        setError(res.error);
        return;
      }

      setTitle("");
      setDueDate("");
      setProjectId("");
    });
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "open") return !t.is_completed;
    if (filter === "completed") return t.is_completed;
    return true;
  });

  return (
    <div className="space-y-6">
      <GlassCard variant="strong">
        <h2 className="font-display text-lg font-semibold text-[var(--nexora-text)]">
          Add Task
        </h2>
        <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-4">
            <ToolField id="task-title" label="Task Title">
              <ToolInput
                id="task-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Review database indexes"
                required
              />
            </ToolField>
          </div>

          <div className="sm:col-span-3">
            <ToolField id="task-project" label="Project (Optional)">
              <ToolSelect
                id="task-project"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
              >
                <option value="" className="bg-[var(--nexora-bg-secondary)]">
                  Standalone Task
                </option>
                {projects.map((p) => (
                  <option key={p.id} value={String(p.id)} className="bg-[var(--nexora-bg-secondary)]">
                    {p.title}
                  </option>
                ))}
              </ToolSelect>
            </ToolField>
          </div>

          <div className="sm:col-span-2">
            <ToolField id="task-priority" label="Priority">
              <ToolSelect
                id="task-priority"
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

          <div className="sm:col-span-2">
            <ToolField id="task-due" label="Due Date">
              <ToolInput
                id="task-due"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </ToolField>
          </div>

          <div className="sm:col-span-1">
            <Button type="submit" variant="primary" size="md" className="w-full" disabled={isPending}>
              {isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="sr-only sm:not-sr-only">Add</span>
            </Button>
          </div>
        </form>
        {error && (
          <div className="mt-3">
            <ToolErrorBanner message={error} />
          </div>
        )}
      </GlassCard>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg font-semibold text-[var(--nexora-text)]">
          Tasks ({filteredTasks.length})
        </h2>
        <div className="flex gap-1.5">
          {(["all", "open", "completed"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`glass-pill rounded-lg px-3 py-1 text-xs font-medium capitalize cursor-pointer ${
                filter === tab
                  ? "border-[var(--nexora-cyan)]/50 text-[var(--nexora-cyan)]"
                  : "text-[var(--nexora-muted)]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <GlassCard variant="default" className="text-center">
          <p className="font-display text-base font-semibold text-[var(--nexora-text)]">
            No tasks in this view
          </p>
          <p className="mt-1 text-xs text-[var(--nexora-muted)]">
            Add a task above to start organizing your deliverables.
          </p>
        </GlassCard>
      ) : (
        <div className="space-y-2.5">
          {filteredTasks.map((task) => {
            const linkedProject = task.project_id
              ? projectMap.get(task.project_id)
              : null;

            return (
              <GlassCard key={task.id} variant="default" padding="sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => {
                        setError(null);
                        startTransition(async () => {
                          const res = await toggleTaskAction(
                            task.id,
                            !task.is_completed
                          );
                          if (!res.ok) setError(res.error);
                        });
                      }}
                      aria-label={
                        task.is_completed
                          ? `Mark "${task.title}" incomplete`
                          : `Mark "${task.title}" complete`
                      }
                      className="shrink-0 text-[var(--nexora-cyan)] cursor-pointer"
                    >
                      {task.is_completed ? (
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Circle className="h-5 w-5 text-[var(--nexora-muted)]" aria-hidden="true" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`truncate text-sm font-medium ${
                          task.is_completed
                            ? "text-[var(--nexora-muted)] line-through"
                            : "text-[var(--nexora-text)]"
                        }`}
                      >
                        {task.title}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--nexora-muted)]">
                        <Badge variant="default" className="capitalize">
                          {task.priority}
                        </Badge>
                        {linkedProject && (
                          <span className="text-[var(--nexora-accent)]">
                            {linkedProject}
                          </span>
                        )}
                        {task.due_date && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" aria-hidden="true" />
                            {task.due_date}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => {
                      setError(null);
                      startTransition(async () => {
                        const res = await deleteTaskAction(task.id);
                        if (!res.ok) setError(res.error);
                      });
                    }}
                    aria-label={`Delete task ${task.title}`}
                    className="glass-pill inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--nexora-muted)] hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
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
  );
}
