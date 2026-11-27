export interface SupabasePublicEnv {
  url: string;
  key: string;
  isConfigured: boolean;
}

/**
 * Resolves Supabase URL and client key, supporting both modern publishable keys
 * (`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) and legacy anon keys (`NEXT_PUBLIC_SUPABASE_ANON_KEY`).
 */
export function getSupabasePublicEnv(): SupabasePublicEnv {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    "";

  return {
    url,
    key,
    isConfigured: Boolean(url && key),
  };
}
