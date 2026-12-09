/**
 * Pure helpers shared by the search code; no database access, so they can be
 * imported anywhere and unit-tested on their own.
 */

export const SEARCH_QUERY_MAX_LENGTH = 100;

/** Trim, collapse whitespace and cap the length of a raw query. */
export function normalizeSearchQuery(raw: string | null | undefined): string {
  return (raw ?? "").trim().replace(/\s+/g, " ").slice(0, SEARCH_QUERY_MAX_LENGTH);
}

/** An ILIKE pattern matching `query` anywhere, with its own %, _ and \ taken literally. */
export function containsPattern(query: string): string {
  return `%${query.replace(/[\\%_]/g, "\\$&")}%`;
}
