/**
 * Validates that a redirect path is strictly a safe same-origin relative path.
 * Rejects protocol-relative URLs (`//`), backslashes (`/\`), control characters,
 * and external origins normalized by URL parsers.
 */
export function sanitizeRedirectPath(
  rawNext: string | null | undefined,
  fallback = "/dashboard"
): string {
  if (!rawNext) return fallback;

  const trimmed = rawNext.trim();
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.includes("\\") ||
    /[\x00-\x1F\x7F]/.test(trimmed)
  ) {
    return fallback;
  }

  try {
    const parsed = new URL(trimmed, "https://nexora.invalid");
    if (parsed.origin !== "https://nexora.invalid") {
      return fallback;
    }
    const normalized = `${parsed.pathname}${parsed.search}${parsed.hash}`;
    return normalized.startsWith("/") && !normalized.startsWith("//")
      ? normalized
      : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Checks whether an internal navigation href (such as notification action_href)
 * is a safe relative path before passing to Next.js <Link>.
 */
export function isSafeInternalHref(href: string | null | undefined): href is string {
  if (!href) return false;
  return sanitizeRedirectPath(href, "") === href.trim();
}

/**
 * Safely parses a JSON request body while enforcing a strict maximum payload size.
 */
export async function readBoundedJson(
  request: Request,
  maxBytes: number
): Promise<
  | { ok: true; data: unknown }
  | { ok: false; status: 400 | 413; message: string }
> {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredBytes = Number.parseInt(contentLengthHeader, 10);
    if (Number.isFinite(declaredBytes) && declaredBytes > maxBytes) {
      return {
        ok: false,
        status: 413,
        message: "Request payload exceeds maximum allowed size.",
      };
    }
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return { ok: false, status: 400, message: "Unable to read request body." };
  }

  if (Buffer.byteLength(rawText, "utf8") > maxBytes) {
    return {
      ok: false,
      status: 413,
      message: "Request payload exceeds maximum allowed size.",
    };
  }

  try {
    return { ok: true, data: JSON.parse(rawText) as unknown };
  } catch {
    return { ok: false, status: 400, message: "Invalid JSON request body." };
  }
}

/**
 * Resolves a bounded client IP identifier preferring proxy-injected headers
 * over easily spoofed client-supplied X-Forwarded-For leftmost entries.
 */
export function getClientIp(request: Request): string {
  const candidates = [
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0],
    request.headers.get("cf-connecting-ip"),
    request.headers.get("x-real-ip"),
    request.headers.get("x-forwarded-for")?.split(",")[0],
  ];

  for (const candidate of candidates) {
    const cleaned = candidate?.trim();
    if (cleaned && /^[a-fA-F0-9:.]{3,45}$/.test(cleaned)) {
      return cleaned;
    }
  }

  return "local-client";
}
