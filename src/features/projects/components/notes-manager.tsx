"use client";

import { useState, useTransition } from "react";
import { Loader2, NotebookPen, Pencil, Pin, Plus, Search, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PaginationControls } from "@/components/ui/pagination-controls";
import {
  createNoteAction,
  deleteNoteAction,
  togglePinNoteAction,
  updateNoteAction,
} from "@/features/projects/actions";
import {
  ToolErrorBanner,
  ToolField,
  ToolInput,
  ToolSelect,
  ToolTextarea,
} from "@/features/tools/components/tool-ui";
import type { NoteRow, ProjectRow } from "@/types/database";

interface NotesManagerProps {
  notes: NoteRow[];
  projects?: Array<Pick<ProjectRow, "id" | "title">>;
  totalCount?: number;
  currentPage?: number;
  totalPages?: number;
}

export function NotesManager({
  notes,
  projects = [],
  totalCount,
  currentPage = 1,
  totalPages = 1,
}: NotesManagerProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagsRaw, setTagsRaw] = useState("");
  const [projectId, setProjectId] = useState("");
  const [isPinned, setIsPinned] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const resetForm = () => {
    setTitle("");
    setContent("");
    setTagsRaw("");
    setProjectId("");
    setIsPinned(false);
    setEditingId(null);
    setError(null);
  };

  const handleEdit = (note: NoteRow) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setTagsRaw(note.tags.join(", "));
    setProjectId(note.project_id ? String(note.project_id) : "");
    setIsPinned(note.is_pinned);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsedTags = tagsRaw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 10);

    startTransition(async () => {
      const payload = {
        title,
        content,
        projectId: projectId ? Number(projectId) : null,
        isPinned,
        tags: parsedTags,
      };

      const res = editingId
        ? await updateNoteAction(editingId, payload)
        : await createNoteAction(payload);

      if (!res.ok) {
        setError(res.error);
        return;
      }

      resetForm();
    });
  };

  const q = search.trim().toLowerCase();
  const visibleNotes = notes.filter((n) => {
    if (!q) return true;
    return (
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q) ||
      n.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-[var(--nexora-text)]">
            {editingId ? "Edit Note" : "Create Note"}
          </h2>
          {editingId && (
            <Button variant="ghost" size="sm" onClick={resetForm}>
              Cancel
            </Button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <ToolField id="note-title" label="Title">
            <ToolInput
              id="note-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Architecture notes, product specs..."
              required
            />
          </ToolField>

          <ToolField id="note-content" label="Content">
            <ToolTextarea
              id="note-content"
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write ideas, findings, or checklists..."
            />
          </ToolField>

          <div className="grid gap-3 sm:grid-cols-2">
            <ToolField id="note-project" label="Linked Project">
              <ToolSelect
                id="note-project"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
              >
                <option value="" className="bg-[var(--nexora-bg-secondary)]">None</option>
                {projects.map((p) => (
                  <option key={p.id} value={String(p.id)} className="bg-[var(--nexora-bg-secondary)]">
                    {p.title}
                  </option>
                ))}
              </ToolSelect>
            </ToolField>

            <ToolField id="note-tags" label="Tags (comma separated)">
              <ToolInput
                id="note-tags"
                value={tagsRaw}
                onChange={(e) => setTagsRaw(e.target.value)}
                placeholder="design, roadmap"
              />
            </ToolField>
          </div>

          <label className="glass-pill flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--nexora-text)]">
            <input
              type="checkbox"
              checked={isPinned}
              onChange={(e) => setIsPinned(e.target.checked)}
              className="h-4 w-4 accent-[var(--nexora-cyan)]"
            />
            Pin this note to top
          </label>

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
                {editingId ? "Update Note" : "Save Note"}
              </>
            )}
          </Button>
        </form>
      </GlassCard>

      <div className="space-y-4 lg:col-span-7">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--nexora-muted)]"
            aria-hidden="true"
          />
          <ToolInput
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes by title, content, or tag..."
            className="pl-10"
          />
        </div>

        {visibleNotes.length === 0 ? (
          <GlassCard variant="default" className="text-center">
            <NotebookPen className="mx-auto h-8 w-8 text-[var(--nexora-muted)]" aria-hidden="true" />
            <p className="mt-3 font-display text-base font-semibold text-[var(--nexora-text)]">
              No notes found
            </p>
          </GlassCard>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {visibleNotes.map((note) => (
              <GlassCard key={note.id} variant="interactive" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[var(--nexora-text)]">
                      {note.title}
                    </h3>
                    <div className="flex shrink-0 gap-1">
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => {
                          setError(null);
                          startTransition(async () => {
                            const res = await togglePinNoteAction(
                              note.id,
                              !note.is_pinned
                            );
                            if (!res.ok) setError(res.error);
                          });
                        }}
                        aria-label={note.is_pinned ? "Unpin note" : "Pin note"}
                        className={`glass-pill inline-flex h-7 w-7 items-center justify-center rounded-lg cursor-pointer ${
                          note.is_pinned
                            ? "text-[var(--nexora-cyan)]"
                            : "text-[var(--nexora-muted)]"
                        }`}
                      >
                        <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEdit(note)}
                        aria-label={`Edit ${note.title}`}
                        className="glass-pill inline-flex h-7 w-7 items-center justify-center rounded-lg text-[var(--nexora-muted)] hover:text-[var(--nexora-cyan)] cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => {
                          setError(null);
                          startTransition(async () => {
                            const res = await deleteNoteAction(note.id);
                            if (!res.ok) setError(res.error);
                          });
                        }}
                        aria-label={`Delete ${note.title}`}
                        className="glass-pill inline-flex h-7 w-7 items-center justify-center rounded-lg text-[var(--nexora-muted)] hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-2 line-clamp-4 whitespace-pre-line text-sm text-[var(--nexora-muted)]">
                    {note.content || "No content"}
                  </p>
                </div>

                {note.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--nexora-border)] pt-3">
                    {note.tags.map((tag) => (
                      <Badge key={tag} variant="default">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </GlassCard>
            ))}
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
