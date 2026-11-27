"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  noteSchema,
  profileUpdateSchema,
  projectSchema,
  taskSchema,
} from "@/lib/validations/workspace";

type ActionResult<T = undefined> =
  | { ok: true; data?: T; message?: string }
  | { ok: false; error: string };

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("Authentication required.");
  }

  return { supabase, user };
}

function revalidateWorkspaceRoutes() {
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/projects");
  revalidatePath("/dashboard/tasks");
  revalidatePath("/dashboard/notes");
  revalidatePath("/dashboard/saved-tools");
  revalidatePath("/dashboard/ai-history");
  revalidatePath("/dashboard/notifications");
  revalidatePath("/dashboard/settings");
  revalidatePath("/workspace");
  revalidatePath("/projects");
}

export async function createProjectAction(
  input: unknown
): Promise<ActionResult> {
  const parsed = projectSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid project data." };
  }

  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase.from("projects").insert({
      user_id: user.id,
      title: parsed.data.title,
      description: parsed.data.description,
      status: parsed.data.status,
      priority: parsed.data.priority,
      due_date: parsed.data.dueDate || null,
      progress: parsed.data.progress,
    });

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true, message: "Project created." };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to create project.",
    };
  }
}

export async function updateProjectAction(
  id: number,
  input: unknown
): Promise<ActionResult> {
  const parsed = projectSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid project update." };
  }

  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("projects")
      .update({
        title: parsed.data.title,
        description: parsed.data.description,
        status: parsed.data.status,
        priority: parsed.data.priority,
        due_date: parsed.data.dueDate || null,
        progress: parsed.data.progress,
      })
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true, message: "Project updated." };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to update project.",
    };
  }
}

export async function deleteProjectAction(id: number): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("projects")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to delete project.",
    };
  }
}

export async function createTaskAction(input: unknown): Promise<ActionResult> {
  const parsed = taskSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid task data." };
  }

  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase.from("tasks").insert({
      user_id: user.id,
      title: parsed.data.title,
      notes: parsed.data.notes,
      priority: parsed.data.priority,
      project_id: parsed.data.projectId ?? null,
      due_date: parsed.data.dueDate || null,
      is_completed: false,
    });

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true, message: "Task added." };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to create task.",
    };
  }
}

export async function toggleTaskAction(
  id: number,
  isCompleted: boolean
): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("tasks")
      .update({
        is_completed: isCompleted,
        completed_at: isCompleted ? new Date().toISOString() : null,
      })
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to update task.",
    };
  }
}

export async function deleteTaskAction(id: number): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("tasks")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to delete task.",
    };
  }
}

export async function createNoteAction(input: unknown): Promise<ActionResult> {
  const parsed = noteSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid note data." };
  }

  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase.from("notes").insert({
      user_id: user.id,
      title: parsed.data.title,
      content: parsed.data.content,
      project_id: parsed.data.projectId ?? null,
      is_pinned: parsed.data.isPinned,
      tags: parsed.data.tags,
    });

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true, message: "Note saved." };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to create note.",
    };
  }
}

export async function updateNoteAction(
  id: number,
  input: unknown
): Promise<ActionResult> {
  const parsed = noteSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid note update." };
  }

  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("notes")
      .update({
        title: parsed.data.title,
        content: parsed.data.content,
        project_id: parsed.data.projectId ?? null,
        is_pinned: parsed.data.isPinned,
        tags: parsed.data.tags,
      })
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to update note.",
    };
  }
}

export async function togglePinNoteAction(
  id: number,
  isPinned: boolean
): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("notes")
      .update({ is_pinned: isPinned })
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to update note pin.",
    };
  }
}

export async function deleteNoteAction(id: number): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("notes")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to delete note.",
    };
  }
}

export async function toggleSavedToolAction(payload: {
  toolSlug: string;
  toolName: string;
  category: string;
}): Promise<ActionResult<{ saved: boolean }>> {
  try {
    const { supabase, user } = await requireUser();
    const { data: existing } = await supabase
      .from("saved_tools")
      .select("id")
      .eq("user_id", user.id)
      .eq("tool_slug", payload.toolSlug)
      .maybeSingle();

    if (existing) {
      const { error } = await supabase
        .from("saved_tools")
        .delete()
        .eq("id", existing.id)
        .eq("user_id", user.id);
      if (error) return { ok: false, error: error.message };
      revalidateWorkspaceRoutes();
      return { ok: true, data: { saved: false } };
    }

    const { error } = await supabase.from("saved_tools").insert({
      user_id: user.id,
      tool_slug: payload.toolSlug,
      tool_name: payload.toolName,
      category: payload.category,
    });
    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true, data: { saved: true } };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to toggle saved tool.",
    };
  }
}

export async function markNotificationReadAction(
  id: number,
  isRead: boolean
): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("notifications")
      .update({ is_read: isRead })
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to update notification.",
    };
  }
}

export async function markAllNotificationsReadAction(): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("user_id", user.id)
      .eq("is_read", false);

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to mark all notifications read.",
    };
  }
}

export async function deleteNotificationAction(id: number): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("notifications")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to delete notification.",
    };
  }
}

export async function deleteAiConversationAction(
  id: number
): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("ai_conversations")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to remove AI entry.",
    };
  }
}

export async function updateProfileAction(
  input: unknown
): Promise<ActionResult> {
  const parsed = profileUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid profile inputs." };
  }

  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: parsed.data.fullName,
        bio: parsed.data.bio,
        avatar_url: parsed.data.avatarUrl,
      })
      .eq("id", user.id);

    if (error) return { ok: false, error: error.message };
    revalidateWorkspaceRoutes();
    return { ok: true, message: "Profile updated successfully." };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to update profile.",
    };
  }
}
