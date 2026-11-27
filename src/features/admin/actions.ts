"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { formatSafeDatabaseError } from "@/lib/supabase/errors";
import { createClient } from "@/lib/supabase/server";
import {
  adminArticleSchema,
  adminFeedbackStatusSchema,
  adminIdSchema,
  adminSubscriptionUpdateSchema,
  adminToolSchema,
  adminUserUpdateSchema,
} from "@/lib/validations/admin";

type AdminResult = { ok: true; message?: string } | { ok: false; error: string };

const booleanSchema = z.boolean();

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("Authentication required.");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") {
    throw new Error("Forbidden: verified admin role required.");
  }

  return { supabase, user };
}

function revalidateAdminPaths() {
  revalidatePath("/admin");
  revalidatePath("/admin/users");
  revalidatePath("/admin/tools");
  revalidatePath("/admin/articles");
  revalidatePath("/admin/feedback");
  revalidatePath("/admin/subscriptions");
  revalidatePath("/admin/settings");
  revalidatePath("/tools");
  revalidatePath("/knowledge");
}

export async function adminUpdateUserAction(input: unknown): Promise<AdminResult> {
  const parsed = adminUserUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid user input.",
    };
  }

  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase.rpc("admin_update_user_account", {
      p_target_user_id: parsed.data.targetUserId,
      p_role: parsed.data.role,
      p_plan: parsed.data.plan,
    });
    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to update user."),
      };
    }
    revalidateAdminPaths();
    return { ok: true, message: "User account updated." };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to update user.",
    };
  }
}

export async function adminUpsertToolAction(
  id: number | null,
  input: unknown
): Promise<AdminResult> {
  if (id !== null && !adminIdSchema.safeParse(id).success) {
    return { ok: false, error: "Invalid tool ID." };
  }

  const parsed = adminToolSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid tool data.",
    };
  }

  try {
    const { supabase } = await requireAdmin();
    const payload = {
      slug: parsed.data.slug,
      name: parsed.data.name,
      category: parsed.data.category,
      short_description: parsed.data.shortDescription,
      formula: parsed.data.formula,
      is_active: parsed.data.isActive,
      is_featured: parsed.data.isFeatured,
    };

    const { error } = id
      ? await supabase.from("tools").update(payload).eq("id", id)
      : await supabase.from("tools").insert(payload);

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to save tool."),
      };
    }
    revalidateAdminPaths();
    return { ok: true, message: id ? "Tool updated." : "Tool added." };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to save tool.",
    };
  }
}

export async function adminDeleteToolAction(id: number): Promise<AdminResult> {
  const parsedId = adminIdSchema.safeParse(id);
  if (!parsedId.success) {
    return { ok: false, error: "Invalid tool ID." };
  }

  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from("tools")
      .delete()
      .eq("id", parsedId.data);
    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to delete tool."),
      };
    }
    revalidateAdminPaths();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to delete tool.",
    };
  }
}

export async function adminUpsertArticleAction(
  id: number | null,
  input: unknown
): Promise<AdminResult> {
  if (id !== null && !adminIdSchema.safeParse(id).success) {
    return { ok: false, error: "Invalid article ID." };
  }

  const parsed = adminArticleSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid article data.",
    };
  }

  try {
    const { supabase, user } = await requireAdmin();
    const basePayload = {
      slug: parsed.data.slug,
      title: parsed.data.title,
      category: parsed.data.category,
      excerpt: parsed.data.excerpt,
      content: parsed.data.content,
      read_time: parsed.data.readTime,
      featured: parsed.data.featured,
      published: parsed.data.published,
      tags: parsed.data.tags,
    };

    const { error } = id
      ? await supabase.from("articles").update(basePayload).eq("id", id)
      : await supabase
          .from("articles")
          .insert({ ...basePayload, author_id: user.id });

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to save article."),
      };
    }
    revalidateAdminPaths();
    return { ok: true, message: id ? "Article updated." : "Article created." };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to save article.",
    };
  }
}

export async function adminToggleArticlePublishAction(
  id: number,
  published: boolean
): Promise<AdminResult> {
  const parsedId = adminIdSchema.safeParse(id);
  const parsedPublished = booleanSchema.safeParse(published);
  if (!parsedId.success || !parsedPublished.success) {
    return { ok: false, error: "Invalid article publish parameters." };
  }

  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from("articles")
      .update({ published: parsedPublished.data })
      .eq("id", parsedId.data);
    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to update publish state."),
      };
    }
    revalidateAdminPaths();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error ? err.message : "Failed to update publish state.",
    };
  }
}

export async function adminDeleteArticleAction(id: number): Promise<AdminResult> {
  const parsedId = adminIdSchema.safeParse(id);
  if (!parsedId.success) {
    return { ok: false, error: "Invalid article ID." };
  }

  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from("articles")
      .delete()
      .eq("id", parsedId.data);
    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to delete article."),
      };
    }
    revalidateAdminPaths();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to delete article.",
    };
  }
}

export async function adminUpdateFeedbackStatusAction(
  input: unknown
): Promise<AdminResult> {
  const parsed = adminFeedbackStatusSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid feedback status." };
  }

  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from("feedback")
      .update({ status: parsed.data.status })
      .eq("id", parsed.data.feedbackId);

    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(
          error,
          "Failed to update feedback status."
        ),
      };
    }
    revalidateAdminPaths();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error ? err.message : "Failed to update feedback status.",
    };
  }
}

export async function adminUpdateSubscriptionAction(
  input: unknown
): Promise<AdminResult> {
  const parsed = adminSubscriptionUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid subscription payload." };
  }

  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase.rpc("admin_update_subscription", {
      p_sub_id: parsed.data.subscriptionId,
      p_plan: parsed.data.plan,
      p_status: parsed.data.status,
      p_billing_cycle: parsed.data.billingCycle,
      p_verified_payment: parsed.data.verifiedPayment,
    });
    if (error) {
      return {
        ok: false,
        error: formatSafeDatabaseError(error, "Failed to update subscription."),
      };
    }
    revalidateAdminPaths();
    return { ok: true, message: "Subscription record updated." };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error ? err.message : "Failed to update subscription.",
    };
  }
}
