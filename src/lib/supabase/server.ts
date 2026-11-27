import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { getSupabasePublicEnv } from "@/lib/supabase/env";
import type { Database, ProfileRow } from "@/types/database";

export async function createClient() {
  const { url, key, isConfigured } = getSupabasePublicEnv();
  if (!isConfigured) {
    throw new Error(
      "Supabase environment variables are missing. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local."
    );
  }

  const cookieStore = await cookies();

  return createServerClient<Database>(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Ignored when called from a Server Component; proxy.ts handles cookie refresh.
        }
      },
    },
  });
}

export async function getAuthenticatedContext(): Promise<{
  user: { id: string; email: string } | null;
  profile: ProfileRow | null;
}> {
  const { isConfigured } = getSupabasePublicEnv();
  if (!isConfigured) {
    return { user: null, profile: null };
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return { user: null, profile: null };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    return {
      user: { id: user.id, email: user.email ?? "" },
      profile: profile ?? null,
    };
  } catch (err) {
    unstable_rethrow(err);
    console.error("[auth] Failed to resolve authenticated context:", err);
    return { user: null, profile: null };
  }
}

export async function requireAuthenticatedContext(redirectPath = "/dashboard") {
  const ctx = await getAuthenticatedContext();
  if (!ctx.user) {
    redirect(`/login?next=${encodeURIComponent(redirectPath)}`);
  }
  return ctx as {
    user: { id: string; email: string };
    profile: ProfileRow | null;
  };
}

export async function requireAdminContext(redirectPath = "/admin") {
  const ctx = await requireAuthenticatedContext(redirectPath);
  return {
    ...ctx,
    isAdmin: ctx.profile?.role === "admin",
  };
}
