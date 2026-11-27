import { createClient, requireAdminContext } from "@/lib/supabase/server";
import type {
  AiConversationRow,
  ArticleRow,
  FeedbackRow,
  ManagedToolRow,
  ProfileRow,
  SubscriptionRow,
} from "@/types/database";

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
  ] = await Promise.all([
    supabase.from("profiles").select("*").order("created_at", { ascending: false }),
    supabase.from("tools").select("*").order("id", { ascending: true }),
    supabase.from("articles").select("*").order("created_at", { ascending: false }),
    supabase.from("feedback").select("*").order("created_at", { ascending: false }),
    supabase.from("subscriptions").select("*").order("updated_at", { ascending: false }),
    supabase.from("ai_conversations").select("*").order("created_at", { ascending: false }).limit(50),
  ]);

  return {
    ...ctx,
    authorized: true as const,
    users: (usersRes.data ?? []) as ProfileRow[],
    tools: (toolsRes.data ?? []) as ManagedToolRow[],
    articles: (articlesRes.data ?? []) as ArticleRow[],
    feedback: (feedbackRes.data ?? []) as FeedbackRow[],
    subscriptions: (subsRes.data ?? []) as SubscriptionRow[],
    aiConversations: (aiRes.data ?? []) as AiConversationRow[],
  };
}
