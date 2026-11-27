/**
 * Parses and bounds a `page` search parameter into a valid positive integer (>= 1).
 */
export function parsePageParam(
  raw: string | string[] | null | undefined,
  maxPage = 10_000
): number {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return 1;
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed < 1) return 1;
  return Math.min(parsed, maxPage);
}
