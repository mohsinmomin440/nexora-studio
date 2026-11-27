"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { formatSafeDatabaseError } from "@/lib/supabase/errors";
import { createClient } from "@/lib/supabase/server";
import {
  noteSchema,
  positiveIdSchema,
  profileUpdateSchema,
  projectSchema,
  savedToolSchema,
  taskSchema,
} from "@/lib/validations/workspace";

type ActionResult<T = undefined> =
  | { ok: true; data?: T; message?: string }
  | { ok: false; error: string };

const booleanSchema = z.boolean();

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

async function verifyOwnedProject(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
  projectId: number | null | undefined
): Promise<boolean> {
  if (!projectId) return true;
  const { data } = await supabase
    .from("projects")
    .select("id")
    .eq("id", projectId)
    .eq("user_id", userId)
    .maybeSingle();
  return Boolean(data);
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
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid project data.",
    };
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

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to create project."),
      };
    }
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
  const parsedId = positiveIdSchema.safeParse(id);
  if (!parsedId.success) {
    return { ok: false, error: "Invalid project ID." };
  }

  const parsed = projectSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid project update.",
    };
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
      .eq("id", parsedId.data)
      .eq("user_id", user.id);

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to update project."),
      };
    }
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
  const parsedId = positiveIdSchema.safeParse(id);
  if (!parsedId.success) {
    return { ok: false, error: "Invalid project ID." };
  }

  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("projects")
      .delete()
      .eq("id", parsedId.data)
      .eq("user_id", user.id);

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to delete project."),
      };
    }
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
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid task data.",
    };
  }

  try {
    const { supabase, user } = await requireUser();
    const ownsProject = await verifyOwnedProject(
      supabase,
      user.id,
      parsed.data.projectId
    );
    if (!ownsProject) {
      return { ok: false, error: "Selected project was not found." };
    }

    const { error } = await supabase.from("tasks").insert({
      user_id: user.id,
      title: parsed.data.title,
      notes: parsed.data.notes,
      priority: parsed.data.priority,
      project_id: parsed.data.projectId ?? null,
      due_date: parsed.data.dueDate || null,
      is_completed: false,
    });

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to create task."),
      };
    }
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
  const parsedId = positiveIdSchema.safeParse(id);
  const parsedCompleted = booleanSchema.safeParse(isCompleted);
  if (!parsedId.success || !parsedCompleted.success) {
    return { ok: false, error: "Invalid task update parameters." };
  }

  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("tasks")
      .update({
        is_completed: parsedCompleted.data,
        completed_at: parsedCompleted.data ? new Date().toISOString() : null,
      })
      .eq("id", parsedId.data)
      .eq("user_id", user.id);

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to update task."),
      };
    }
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
  const parsedId = positiveIdSchema.safeParse(id);
  if (!parsedId.success) {
    return { ok: false, error: "Invalid task ID." };
  }

  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("tasks")
      .delete()
      .eq("id", parsedId.data)
      .eq("user_id", user.id);

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to delete task."),
      };
    }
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
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid note data.",
    };
  }

  try {
    const { supabase, user } = await requireUser();
    const ownsProject = await verifyOwnedProject(
      supabase,
      user.id,
      parsed.data.projectId
    );
    if (!ownsProject) {
      return { ok: false, error: "Selected project was not found." };
    }

    const { error } = await supabase.from("notes").insert({
      user_id: user.id,
      title: parsed.data.title,
      content: parsed.data.content,
      project_id: parsed.data.projectId ?? null,
      is_pinned: parsed.data.isPinned,
      tags: parsed.data.tags,
    });

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to create note."),
      };
    }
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
  const parsedId = positiveIdSchema.safeParse(id);
  if (!parsedId.success) {
    return { ok: false, error: "Invalid note ID." };
  }

  const parsed = noteSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid note update.",
    };
  }

  try {
    const { supabase, user } = await requireUser();
    const ownsProject = await verifyOwnedProject(
      supabase,
      user.id,
      parsed.data.projectId
    );
    if (!ownsProject) {
      return { ok: false, error: "Selected project was not found." };
    }

    const { error } = await supabase
      .from("notes")
      .update({
        title: parsed.data.title,
        content: parsed.data.content,
        project_id: parsed.data.projectId ?? null,
        is_pinned: parsed.data.isPinned,
        tags: parsed.data.tags,
      })
      .eq("id", parsedId.data)
      .eq("user_id", user.id);

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to update note."),
      };
    }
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
  const parsedId = positiveIdSchema.safeParse(id);
  const parsedPinned = booleanSchema.safeParse(isPinned);
  if (!parsedId.success || !parsedPinned.success) {
    return { ok: false, error: "Invalid note pin parameters." };
  }

  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("notes")
      .update({ is_pinned: parsedPinned.data })
      .eq("id", parsedId.data)
      .eq("user_id", user.id);

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to update note pin."),
      };
    }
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
  const parsedId = positiveIdSchema.safeParse(id);
  if (!parsedId.success) {
    return { ok: false, error: "Invalid note ID." };
  }

  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("notes")
      .delete()
      .eq("id", parsedId.data)
      .eq("user_id", user.id);

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to delete note."),
      };
    }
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
  const parsed = savedToolSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid tool payload.",
    };
  }

  try {
    const { supabase, user } = await requireUser();
    const { data: existing } = await supabase
      .from("saved_tools")
      .select("id")
      .eq("user_id", user.id)
      .eq("tool_slug", parsed.data.toolSlug)
      .maybeSingle();

    if (existing) {
      const { error } = await supabase
        .from("saved_tools")
        .delete()
        .eq("id", existing.id)
        .eq("user_id", user.id);
      if (error) {
        return {
          ok: false,
          error: formatSafeDatabaseError(error, "Failed to remove saved tool."),
        };
      }
      revalidateWorkspaceRoutes();
      return { ok: true, data: { saved: false } };
    }

    const { error } = await supabase.from("saved_tools").insert({
      user_id: user.id,
      tool_slug: parsed.data.toolSlug,
      tool_name: parsed.data.toolName,
      category: parsed.data.category,
    });
    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to save tool."),
      };
    }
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
  const parsedId = positiveIdSchema.safeParse(id);
  const parsedRead = booleanSchema.safeParse(isRead);
  if (!parsedId.success || !parsedRead.success) {
    return { ok: false, error: "Invalid notification parameters." };
  }

  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("notifications")
      .update({ is_read: parsedRead.data })
      .eq("id", parsedId.data)
      .eq("user_id", user.id);

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to update notification."),
      };
    }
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

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(
          error,
          "Failed to mark all notifications read."
        ),
      };
    }
    revalidateWorkspaceRoutes();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? err.message
          : "Failed to mark all notifications read.",
    };
  }
}

export async function deleteNotificationAction(id: number): Promise<ActionResult> {
  const parsedId = positiveIdSchema.safeParse(id);
  if (!parsedId.success) {
    return { ok: false, error: "Invalid notification ID." };
  }

  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("notifications")
      .delete()
      .eq("id", parsedId.data)
      .eq("user_id", user.id);

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to delete notification."),
      };
    }
    revalidateWorkspaceRoutes();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error ? err.message : "Failed to delete notification.",
    };
  }
}

export async function deleteAiConversationAction(
  id: number
): Promise<ActionResult> {
  const parsedId = positiveIdSchema.safeParse(id);
  if (!parsedId.success) {
    return { ok: false, error: "Invalid AI conversation ID." };
  }

  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("ai_conversations")
      .delete()
      .eq("id", parsedId.data)
      .eq("user_id", user.id);

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to remove AI entry."),
      };
    }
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
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid profile inputs.",
    };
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

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to update profile."),
      };
    }
    revalidateWorkspaceRoutes();
    return { ok: true, message: "Profile updated successfully." };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to update profile.",
    };
  }
}
