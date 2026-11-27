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

const DASHBOARD_LIMIT = 50;
const LIST_PAGE_SIZE = 20;

export type ProjectOption = Pick<ProjectRow, "id" | "title">;

function normalizePage(page: number, pageSize: number) {
  const safePageSize = Math.min(100, Math.max(1, Math.floor(pageSize) || LIST_PAGE_SIZE));
  const safePage = Math.max(1, Math.floor(page) || 1);
  const from = (safePage - 1) * safePageSize;
  const to = from + safePageSize - 1;
  return { safePage, safePageSize, from, to };
}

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
    projectsCountRes,
    projectsActiveCountRes,
    tasksCountRes,
    tasksCompletedCountRes,
    unreadNotificationsCountRes,
  ] = await Promise.all([
    supabase
      .from("projects")
      .select("*")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .limit(DASHBOARD_LIMIT),
    supabase
      .from("tasks")
      .select("*")
      .eq("user_id", user.id)
      .order("is_completed", { ascending: true })
      .order("due_date", { ascending: true, nullsFirst: false })
      .order("created_at", { ascending: false })
      .limit(DASHBOARD_LIMIT),
    supabase
      .from("notes")
      .select("*")
      .eq("user_id", user.id)
      .order("is_pinned", { ascending: false })
      .order("updated_at", { ascending: false })
      .limit(DASHBOARD_LIMIT),
    supabase
      .from("saved_tools")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(DASHBOARD_LIMIT),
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
    supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id),
    supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("status", "active"),
    supabase
      .from("tasks")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id),
    supabase
      .from("tasks")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("is_completed", true),
    supabase
      .from("notifications")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("is_read", false),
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
    projectsTotal: projectsCountRes.count ?? 0,
    projectsActive: projectsActiveCountRes.count ?? 0,
    tasksTotal: tasksCountRes.count ?? 0,
    tasksCompleted: tasksCompletedCountRes.count ?? 0,
    unreadNotificationsCount: unreadNotificationsCountRes.count ?? 0,
  };
}

export async function getUserProjectOptions(): Promise<ProjectOption[]> {
  const { user } = await requireAuthenticatedContext("/dashboard");
  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("id, title")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false })
    .limit(200);
  return (data ?? []) as ProjectOption[];
}

// Paginated queries for list pages
export async function getProjectsPage(page = 1, pageSize = LIST_PAGE_SIZE) {
  const { user } = await requireAuthenticatedContext("/dashboard/projects");
  const supabase = await createClient();
  const { safePage, safePageSize, from, to } = normalizePage(page, pageSize);

  const [dataRes, countRes] = await Promise.all([
    supabase
      .from("projects")
      .select("*")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .range(from, to),
    supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id),
  ]);

  const totalCount = countRes.count ?? 0;
  return {
    projects: (dataRes.data ?? []) as ProjectRow[],
    totalCount,
    page: safePage,
    pageSize: safePageSize,
    totalPages: Math.ceil(totalCount / safePageSize),
  };
}

export async function getTasksPage(page = 1, pageSize = LIST_PAGE_SIZE) {
  const { user } = await requireAuthenticatedContext("/dashboard/tasks");
  const supabase = await createClient();
  const { safePage, safePageSize, from, to } = normalizePage(page, pageSize);

  const [dataRes, countRes, projectsRes] = await Promise.all([
    supabase
      .from("tasks")
      .select("*")
      .eq("user_id", user.id)
      .order("is_completed", { ascending: true })
      .order("due_date", { ascending: true, nullsFirst: false })
      .order("created_at", { ascending: false })
      .range(from, to),
    supabase
      .from("tasks")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id),
    supabase
      .from("projects")
      .select("id, title")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .limit(200),
  ]);

  const totalCount = countRes.count ?? 0;
  return {
    tasks: (dataRes.data ?? []) as TaskRow[],
    projects: (projectsRes.data ?? []) as ProjectOption[],
    totalCount,
    page: safePage,
    pageSize: safePageSize,
    totalPages: Math.ceil(totalCount / safePageSize),
  };
}

export async function getNotesPage(page = 1, pageSize = LIST_PAGE_SIZE) {
  const { user } = await requireAuthenticatedContext("/dashboard/notes");
  const supabase = await createClient();
  const { safePage, safePageSize, from, to } = normalizePage(page, pageSize);

  const [dataRes, countRes, projectsRes] = await Promise.all([
    supabase
      .from("notes")
      .select("*")
      .eq("user_id", user.id)
      .order("is_pinned", { ascending: false })
      .order("updated_at", { ascending: false })
      .range(from, to),
    supabase
      .from("notes")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id),
    supabase
      .from("projects")
      .select("id, title")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .limit(200),
  ]);

  const totalCount = countRes.count ?? 0;
  return {
    notes: (dataRes.data ?? []) as NoteRow[],
    projects: (projectsRes.data ?? []) as ProjectOption[],
    totalCount,
    page: safePage,
    pageSize: safePageSize,
    totalPages: Math.ceil(totalCount / safePageSize),
  };
}

export async function getSavedToolsPage(page = 1, pageSize = LIST_PAGE_SIZE) {
  const { user } = await requireAuthenticatedContext("/dashboard/saved-tools");
  const supabase = await createClient();
  const { safePage, safePageSize, from, to } = normalizePage(page, pageSize);

  const [dataRes, countRes] = await Promise.all([
    supabase
      .from("saved_tools")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .range(from, to),
    supabase
      .from("saved_tools")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id),
  ]);

  const totalCount = countRes.count ?? 0;
  return {
    savedTools: (dataRes.data ?? []) as SavedToolRow[],
    totalCount,
    page: safePage,
    pageSize: safePageSize,
    totalPages: Math.ceil(totalCount / safePageSize),
  };
}

export async function getAiHistoryPage(page = 1, pageSize = LIST_PAGE_SIZE) {
  const { user } = await requireAuthenticatedContext("/dashboard/ai-history");
  const supabase = await createClient();
  const { safePage, safePageSize, from, to } = normalizePage(page, pageSize);

  const [dataRes, countRes] = await Promise.all([
    supabase
      .from("ai_conversations")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .range(from, to),
    supabase
      .from("ai_conversations")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id),
  ]);

  const totalCount = countRes.count ?? 0;
  return {
    aiConversations: (dataRes.data ?? []) as AiConversationRow[],
    totalCount,
    page: safePage,
    pageSize: safePageSize,
    totalPages: Math.ceil(totalCount / safePageSize),
  };
}

export async function getNotificationsPage(page = 1, pageSize = LIST_PAGE_SIZE) {
  const { user } = await requireAuthenticatedContext("/dashboard/notifications");
  const supabase = await createClient();
  const { safePage, safePageSize, from, to } = normalizePage(page, pageSize);

  const [dataRes, countRes] = await Promise.all([
    supabase
      .from("notifications")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .range(from, to),
    supabase
      .from("notifications")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id),
  ]);

  const totalCount = countRes.count ?? 0;
  return {
    notifications: (dataRes.data ?? []) as NotificationRow[],
    totalCount,
    page: safePage,
    pageSize: safePageSize,
    totalPages: Math.ceil(totalCount / safePageSize),
  };
}
