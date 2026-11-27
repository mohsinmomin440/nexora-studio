import { createClient, requireAdminContext } from "@/lib/supabase/server";
import type {
  AiConversationRow,
  ArticleRow,
  FeedbackRow,
  ManagedToolRow,
  ProfileRow,
  SubscriptionRow,
} from "@/types/database";

const ADMIN_PAGE_SIZE = 50;

function normalizeAdminPage(page: number, pageSize: number) {
  const safePageSize = Math.min(100, Math.max(1, Math.floor(pageSize) || ADMIN_PAGE_SIZE));
  const safePage = Math.max(1, Math.floor(page) || 1);
  const from = (safePage - 1) * safePageSize;
  const to = from + safePageSize - 1;
  return { safePage, safePageSize, from, to };
}

export async function getAdminBundle() {
  const ctx = await requireAdminContext("/admin");
  if (!ctx.isAdmin) {
    return { ...ctx, authorized: false as const };
  }

  const supabase = await createClient();

  const [
    usersRes,
    toolsRes,
    articlesRes,
    feedbackRes,
    subsRes,
    aiRes,
    usersCountRes,
    toolsCountRes,
    articlesCountRes,
    publishedArticlesCountRes,
    feedbackCountRes,
    openFeedbackCountRes,
    subsCountRes,
    aiCreditsRes,
  ] = await Promise.all([
    supabase.from("profiles").select("*").order("created_at", { ascending: false }).limit(ADMIN_PAGE_SIZE),
    supabase.from("tools").select("*").order("id", { ascending: true }).limit(ADMIN_PAGE_SIZE),
    supabase.from("articles").select("*").order("created_at", { ascending: false }).limit(ADMIN_PAGE_SIZE),
    supabase.from("feedback").select("*").order("created_at", { ascending: false }).limit(ADMIN_PAGE_SIZE),
    supabase.from("subscriptions").select("*").order("updated_at", { ascending: false }).limit(ADMIN_PAGE_SIZE),
    supabase.from("ai_conversations").select("*").order("created_at", { ascending: false }).limit(50),
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase.from("tools").select("id", { count: "exact", head: true }),
    supabase.from("articles").select("id", { count: "exact", head: true }),
    supabase.from("articles").select("id", { count: "exact", head: true }).eq("published", true),
    supabase.from("feedback").select("id", { count: "exact", head: true }),
    supabase.from("feedback").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("subscriptions").select("id", { count: "exact", head: true }),
    supabase.from("profiles").select("ai_credits_used").gt("ai_credits_used", 0).limit(5000),
  ]);

  const totalAiCredits = (aiCreditsRes.data ?? []).reduce(
    (sum, row) => sum + (row.ai_credits_used ?? 0),
    0
  );

  return {
    ...ctx,
    authorized: true as const,
    users: (usersRes.data ?? []) as ProfileRow[],
    tools: (toolsRes.data ?? []) as ManagedToolRow[],
    articles: (articlesRes.data ?? []) as ArticleRow[],
    feedback: (feedbackRes.data ?? []) as FeedbackRow[],
    subscriptions: (subsRes.data ?? []) as SubscriptionRow[],
    aiConversations: (aiRes.data ?? []) as AiConversationRow[],
    usersTotal: usersCountRes.count ?? 0,
    toolsTotal: toolsCountRes.count ?? 0,
    articlesTotal: articlesCountRes.count ?? 0,
    publishedArticlesTotal: publishedArticlesCountRes.count ?? 0,
    feedbackTotal: feedbackCountRes.count ?? 0,
    openFeedbackTotal: openFeedbackCountRes.count ?? 0,
    subscriptionsTotal: subsCountRes.count ?? 0,
    totalAiCredits,
  };
}

// Paginated admin queries
export async function getAdminUsersPage(page = 1, pageSize = ADMIN_PAGE_SIZE) {
  const ctx = await requireAdminContext("/admin/users");
  if (!ctx.isAdmin) {
    return { authorized: false as const, users: [], totalCount: 0, totalPages: 0, page: 1, pageSize: ADMIN_PAGE_SIZE };
  }
  const supabase = await createClient();
  const { safePage, safePageSize, from, to } = normalizeAdminPage(page, pageSize);

  const [dataRes, countRes] = await Promise.all([
    supabase.from("profiles").select("*").order("created_at", { ascending: false }).range(from, to),
    supabase.from("profiles").select("id", { count: "exact", head: true }),
  ]);

  const totalCount = countRes.count ?? 0;
  return {
    authorized: true as const,
    users: (dataRes.data ?? []) as ProfileRow[],
    totalCount,
    totalPages: Math.ceil(totalCount / safePageSize),
    page: safePage,
    pageSize: safePageSize,
  };
}

export async function getAdminToolsPage(page = 1, pageSize = ADMIN_PAGE_SIZE) {
  const ctx = await requireAdminContext("/admin/tools");
  if (!ctx.isAdmin) {
    return { authorized: false as const, tools: [], totalCount: 0, totalPages: 0, page: 1, pageSize: ADMIN_PAGE_SIZE };
  }
  const supabase = await createClient();
  const { safePage, safePageSize, from, to } = normalizeAdminPage(page, pageSize);

  const [dataRes, countRes] = await Promise.all([
    supabase.from("tools").select("*").order("id", { ascending: true }).range(from, to),
    supabase.from("tools").select("id", { count: "exact", head: true }),
  ]);

  const totalCount = countRes.count ?? 0;
  return {
    authorized: true as const,
    tools: (dataRes.data ?? []) as ManagedToolRow[],
    totalCount,
    totalPages: Math.ceil(totalCount / safePageSize),
    page: safePage,
    pageSize: safePageSize,
  };
}

export async function getAdminArticlesPage(page = 1, pageSize = ADMIN_PAGE_SIZE) {
  const ctx = await requireAdminContext("/admin/articles");
  if (!ctx.isAdmin) {
    return { authorized: false as const, articles: [], totalCount: 0, totalPages: 0, page: 1, pageSize: ADMIN_PAGE_SIZE };
  }
  const supabase = await createClient();
  const { safePage, safePageSize, from, to } = normalizeAdminPage(page, pageSize);

  const [dataRes, countRes] = await Promise.all([
    supabase.from("articles").select("*").order("created_at", { ascending: false }).range(from, to),
    supabase.from("articles").select("id", { count: "exact", head: true }),
  ]);

  const totalCount = countRes.count ?? 0;
  return {
    authorized: true as const,
    articles: (dataRes.data ?? []) as ArticleRow[],
    totalCount,
    totalPages: Math.ceil(totalCount / safePageSize),
    page: safePage,
    pageSize: safePageSize,
  };
}

export async function getAdminFeedbackPage(page = 1, pageSize = ADMIN_PAGE_SIZE) {
  const ctx = await requireAdminContext("/admin/feedback");
  if (!ctx.isAdmin) {
    return { authorized: false as const, feedback: [], totalCount: 0, totalPages: 0, page: 1, pageSize: ADMIN_PAGE_SIZE };
  }
  const supabase = await createClient();
  const { safePage, safePageSize, from, to } = normalizeAdminPage(page, pageSize);

  const [dataRes, countRes] = await Promise.all([
    supabase.from("feedback").select("*").order("created_at", { ascending: false }).range(from, to),
    supabase.from("feedback").select("id", { count: "exact", head: true }),
  ]);

  const totalCount = countRes.count ?? 0;
  return {
    authorized: true as const,
    feedback: (dataRes.data ?? []) as FeedbackRow[],
    totalCount,
    totalPages: Math.ceil(totalCount / safePageSize),
    page: safePage,
    pageSize: safePageSize,
  };
}

export async function getAdminSubscriptionsPage(page = 1, pageSize = ADMIN_PAGE_SIZE) {
  const ctx = await requireAdminContext("/admin/subscriptions");
  if (!ctx.isAdmin) {
    return {
      authorized: false as const,
      subscriptions: [],
      users: [] as Array<Pick<ProfileRow, "id" | "email">>,
      totalCount: 0,
      totalPages: 0,
      page: 1,
      pageSize: ADMIN_PAGE_SIZE,
    };
  }
  const supabase = await createClient();
  const { safePage, safePageSize, from, to } = normalizeAdminPage(page, pageSize);

  const [dataRes, countRes] = await Promise.all([
    supabase.from("subscriptions").select("*").order("updated_at", { ascending: false }).range(from, to),
    supabase.from("subscriptions").select("id", { count: "exact", head: true }),
  ]);

  const subscriptions = (dataRes.data ?? []) as SubscriptionRow[];
  const userIds = Array.from(new Set(subscriptions.map((s) => s.user_id)));

  const usersRes =
    userIds.length > 0
      ? await supabase.from("profiles").select("id, email").in("id", userIds)
      : { data: [] };

  const totalCount = countRes.count ?? 0;
  return {
    authorized: true as const,
    subscriptions,
    users: (usersRes.data ?? []) as Array<Pick<ProfileRow, "id" | "email">>,
    totalCount,
    totalPages: Math.ceil(totalCount / safePageSize),
    page: safePage,
    pageSize: safePageSize,
  };
}
