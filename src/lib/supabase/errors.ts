interface DbErrorLike {
  code?: string;
  message?: string;
}

/**
 * Maps Supabase/PostgreSQL errors into safe user-facing messages while
 * logging unexpected internal details only on the server.
 */
export function formatSafeDatabaseError(
  error: DbErrorLike | null | undefined,
  fallbackMessage: string
): string {
  if (!error) return fallbackMessage;

  switch (error.code) {
    case "23505":
      return "A record with that unique identifier already exists.";
    case "23503":
      return "The referenced record does not exist or is inaccessible.";
    case "23514":
      return "Submitted values do not meet data validation requirements.";
    case "42501":
      return "You do not have permission to perform this action.";
    case "22023":
      return error.message || "Invalid input parameter.";
    case "P0001":
      return error.message || fallbackMessage;
    case "P0002":
      return "The requested account or record was not found.";
    default:
      console.error("[db] Operation failed:", error.code ?? "unknown", error.message);
      return fallbackMessage;
  }
}
