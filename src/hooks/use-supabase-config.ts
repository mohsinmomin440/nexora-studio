import { getSupabasePublicEnv } from "@/lib/supabase/env";

/**
 * Synchronous Supabase configuration check derived from public env vars.
 * Avoids cascading renders from synchronous setState inside useEffect.
 */
export function useSupabaseConfig(): {
  isConfigured: boolean;
  error: string | null;
} {
  const isConfigured = getSupabasePublicEnv().isConfigured;
  return {
    isConfigured,
    error: isConfigured
      ? null
      : "Supabase environment variables are not configured. Please check your .env.local file.",
  };
}
