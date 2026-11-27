import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabasePublicEnv } from "@/lib/supabase/env";
import { sanitizeRedirectPath } from "@/lib/utils/security";
import type { Database } from "@/types/database";

const PROTECTED_PREFIXES = ["/dashboard", "/workspace", "/projects", "/admin"];
const AUTH_ENTRY_ROUTES = ["/login", "/register"];

function matchesPrefix(pathname: string, prefixes: string[]): boolean {
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

function copyCookies(source: NextResponse, target: NextResponse): NextResponse {
  source.cookies.getAll().forEach((cookie) => {
    target.cookies.set(cookie);
  });
  return target;
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const { url, key, isConfigured } = getSupabasePublicEnv();
  if (!isConfigured) {
    return supabaseResponse;
  }

  const supabase = createServerClient<Database>(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
        if (headers) {
          Object.entries(headers).forEach(([headerKey, headerValue]) =>
            supabaseResponse.headers.set(headerKey, headerValue)
          );
        }
      },
    },
  });

  // Always verify session token via getClaims() before reading user state
  let claims: Record<string, unknown> | undefined;
  try {
    const { data, error } = await supabase.auth.getClaims();
    if (!error) {
      claims = data?.claims;
    }
  } catch (err) {
    console.error("[proxy] Failed to verify session claims:", err);
  }

  const pathname = request.nextUrl.pathname;

  if (!claims && matchesPrefix(pathname, PROTECTED_PREFIXES)) {
    const redirectUrl = request.nextUrl.clone();
    const safeNext = sanitizeRedirectPath(
      `${pathname}${request.nextUrl.search}`,
      "/dashboard"
    );
    redirectUrl.pathname = "/login";
    redirectUrl.search = "";
    redirectUrl.searchParams.set("next", safeNext);
    return copyCookies(supabaseResponse, NextResponse.redirect(redirectUrl));
  }

  if (claims && matchesPrefix(pathname, AUTH_ENTRY_ROUTES)) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/dashboard";
    redirectUrl.search = "";
    return copyCookies(supabaseResponse, NextResponse.redirect(redirectUrl));
  }

  return supabaseResponse;
}
