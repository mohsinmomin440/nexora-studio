"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { getSupabasePublicEnv } from "@/lib/supabase/env";

export interface AuthUserSummary {
  id: string;
  email: string;
}

export function useAuthUser() {
  const [user, setUser] = useState<AuthUserSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(() => getSupabasePublicEnv().isConfigured);

  useEffect(() => {
    if (!getSupabasePublicEnv().isConfigured) {
      return;
    }

    const supabase = createClient();
    let active = true;

    supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      setUser(
        data.user ? { id: data.user.id, email: data.user.email ?? "" } : null
      );
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setUser(
        session?.user
          ? { id: session.user.id, email: session.user.email ?? "" }
          : null
      );
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return { user, loading };
}
