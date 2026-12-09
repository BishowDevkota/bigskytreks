import { normalizeSearchQuery } from "@/lib/search-query";

/**
 * Filters, validation and URLs for the category listing (/trekking, /tours, …).
 * No database access, so the client component and the server page share it.
 */

export const CATEGORY_PAGE_SIZE = 50;

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

// Range values are a closed range ("1000-1499") or open-ended ("2000+").
export const DURATION_OPTIONS: FilterOption[] = [
  { value: "1-7", label: "1-7 Days" },
  { value: "8-12", label: "8-12 Days" },
  { value: "13-16", label: "13-16 Days" },
  { value: "17+", label: "17+ Days" },
];

export const PRICE_OPTIONS: FilterOption[] = [
  { value: "0-999", label: "Under $1,000" },
  { value: "1000-1499", label: "$1,000 – $1,499" },
  { value: "1500-1999", label: "$1,500 – $1,999" },
  { value: "2000+", label: "$2,000+" },
];

export const RATING_OPTIONS: FilterOption[] = [
  { value: "5", label: "5 stars" },
  { value: "4", label: "4 stars & up" },
  { value: "3", label: "3 stars & up" },
  { value: "2", label: "2 stars & up" },
  { value: "1", label: "1 star & up" },
];

export const FILTER_KEYS = ["region", "difficulty", "duration", "price", "rating"] as const;
export type FilterKey = (typeof FILTER_KEYS)[number];

/** The applied filters and search text; absent keys are not filtered on. */
export type CategoryFilters = Partial<Record<FilterKey | "q", string>>;

/** "1000-1499" → { min: 1000, max: 1499 }; "2000+" → { min: 2000, max: Infinity }. */
export function parseRange(value: string): { min: number; max: number } {
  if (value.endsWith("+")) {
    const min = Number(value.slice(0, -1));
    return { min: Number.isFinite(min) ? min : 0, max: Infinity };
  }
  const [min, max] = value.split("-").map(Number);
  return {
    min: Number.isFinite(min) ? min : 0,
    max: Number.isFinite(max) ? max : Infinity,
  };
}

type RawParams = Record<string, string | string[] | undefined>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() || undefined;

/** The requested ?page=, at least 1. */
export const pageParam = (params: RawParams) => Math.max(1, parseInt(first(params.page) ?? "1", 10) || 1);

/** True when the URL asks for any filter or search text, valid or not. */
export const hasFilterParams = (params: RawParams) => [...FILTER_KEYS, "q"].some((key) => !!first(params[key]));

/**
 * Reads the filters and page from the URL. Values that are not offered are
 * dropped rather than queried: they could only match nothing, and keeping them
 * out bounds the number of distinct cached pages.
 */
export function parseCategoryParams(
  params: RawParams,
  known: { regions: string[]; difficulties: string[] }
): { filters: CategoryFilters; page: number } {
  const offered = (options: FilterOption[], value: string | undefined) =>
    value && options.some((o) => o.value === value) ? value : undefined;
  const region = first(params.region);
  const difficulty = first(params.difficulty);
  const q = normalizeSearchQuery(first(params.q));
  const filters: CategoryFilters = {
    region: region && known.regions.includes(region) ? region : undefined,
    difficulty: difficulty && known.difficulties.includes(difficulty) ? difficulty : undefined,
    duration: offered(DURATION_OPTIONS, first(params.duration)),
    price: offered(PRICE_OPTIONS, first(params.price)),
    rating: offered(RATING_OPTIONS, first(params.rating)),
    q: q || undefined,
  };
  return { filters, page: pageParam(params) };
}

/** True when anything narrows the listing (filters or search text). */
export const isFiltered = (filters: CategoryFilters) => Object.values(filters).some(Boolean);

/** Stable cache-key fragment for the filters, excluding the search text. */
export function filterKey(filters: CategoryFilters): string {
  return FILTER_KEYS.map((key) => encodeURIComponent(filters[key] ?? "")).join("|");
}

/** Query parameters for the filters and search text, in a fixed order. */
export function filterQuery(filters: CategoryFilters): Record<string, string | undefined> {
  return { ...Object.fromEntries(FILTER_KEYS.map((key) => [key, filters[key]])), q: filters.q };
}

/** Listing URL for the filters and page; page 1 has no ?page parameter. */
export function categoryHref(catSlug: string, filters: CategoryFilters, page = 1): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filterQuery(filters))) {
    if (value) params.set(key, value);
  }
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return `/${catSlug}${qs ? `?${qs}` : ""}`;
}
