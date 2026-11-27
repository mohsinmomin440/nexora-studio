import { createClient, requireAuthenticatedContext } from "@/lib/supabase/server";
import type {
  AiConversationRow,
  NoteRow,
  NotificationRow,
  ProjectRow,
  SavedToolRow,
  SubscriptionRow,
  TaskRow,
} from "@/types/database";

export async function getDashboardOverviewData() {
  const { user, profile } = await requireAuthenticatedContext("/dashboard");
  const supabase = await createClient();

  const [
    projectsRes,
    tasksRes,
    notesRes,
    savedToolsRes,
    aiRes,
    notificationsRes,
    subscriptionRes,
  ] = await Promise.all([
    supabase
      .from("projects")
      .select("*")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false }),
    supabase
      .from("tasks")
      .select("*")
      .eq("user_id", user.id)
      .order("is_completed", { ascending: true })
      .order("due_date", { ascending: true, nullsFirst: false })
      .order("created_at", { ascending: false }),
    supabase
      .from("notes")
      .select("*")
      .eq("user_id", user.id)
      .order("is_pinned", { ascending: false })
      .order("updated_at", { ascending: false }),
    supabase
      .from("saved_tools")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("ai_conversations")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20),
    supabase
      .from("notifications")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20),
    supabase
      .from("subscriptions")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle(),
  ]);

  return {
    user,
    profile,
    projects: (projectsRes.data ?? []) as ProjectRow[],
    tasks: (tasksRes.data ?? []) as TaskRow[],
    notes: (notesRes.data ?? []) as NoteRow[],
    savedTools: (savedToolsRes.data ?? []) as SavedToolRow[],
    aiConversations: (aiRes.data ?? []) as AiConversationRow[],
    notifications: (notificationsRes.data ?? []) as NotificationRow[],
    subscription: (subscriptionRes.data ?? null) as SubscriptionRow | null,
  };
}
