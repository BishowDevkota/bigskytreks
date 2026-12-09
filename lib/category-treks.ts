import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getCachedOrFetch, cacheKeys, CACHE_TTL } from "@/lib/redis";
import { CATEGORY_PAGE_SIZE, filterKey, parseRange, type CategoryFilters, type FilterOption } from "@/lib/category-filters";

/**
 * Category listing queries. Filtering, search and paging all happen in the
 * database, so a page reads and renders only the treks it shows. Without search
 * text the count and each page are cached in Redis under `category:`, which
 * every trek and category save already clears; searched pages are not cached,
 * since the text makes the key space unbounded.
 */

export interface TrekCard {
  id: string;
  title: string;
  slug: string;
  heroImage: string | null;
  difficulty: string;
  duration: number;
  price: number;
  region: string | null;
  avgRating: number | null;
}

export interface CategoryFacets {
  /** Published treks in the category, unfiltered. */
  total: number;
  regions: FilterOption[];
  difficulties: FilterOption[];
}

const DIFFICULTY_ORDER = ["easy", "moderate", "challenging", "difficult", "extreme"];
const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Unfiltered totals for the filter sidebar. */
export function getCategoryFacets(categoryId: string): Promise<CategoryFacets> {
  return getCachedOrFetch(
    cacheKeys.categoryFacets(categoryId),
    async () => {
      const where = { status: "published", categoryId };
      const [total, byRegion, byDifficulty] = await Promise.all([
        prisma.trek.count({ where }),
        prisma.trek.groupBy({ by: ["region"], where, _count: { _all: true } }),
        prisma.trek.groupBy({ by: ["difficulty"], where, _count: { _all: true } }),
      ]);
      const rank = (d: string) => (DIFFICULTY_ORDER.indexOf(d) + 1 || DIFFICULTY_ORDER.length + 1);
      return {
        total,
        regions: byRegion
          .filter((r): r is typeof r & { region: string } => !!r.region)
          .sort((a, b) => b._count._all - a._count._all || a.region.localeCompare(b.region))
          .map((r) => ({ value: r.region, label: capitalise(r.region), count: r._count._all })),
        difficulties: byDifficulty
          .sort((a, b) => rank(a.difficulty) - rank(b.difficulty))
          .map((d) => ({ value: d.difficulty, label: capitalise(d.difficulty), count: d._count._all })),
      };
    },
    CACHE_TTL.MODERATE
  );
}

function rangeFilter(value: string): { gte: number; lte?: number } {
  const { min, max } = parseRange(value);
  return Number.isFinite(max) ? { gte: min, lte: max } : { gte: min };
}

/** Treks whose approved reviews average at least `min` stars. */
async function treksRatedAtLeast(min: number): Promise<string[]> {
  const rows = await prisma.trekReview.groupBy({
    by: ["trekId"],
    where: { approved: true },
    having: { rating: { _avg: { gte: min } } },
  });
  return rows.map((r) => r.trekId);
}

async function whereFor(categoryId: string, filters: CategoryFilters): Promise<Prisma.TrekWhereInput> {
  const and: Prisma.TrekWhereInput[] = [{ status: "published", categoryId }];
  if (filters.region) and.push({ region: filters.region });
  if (filters.difficulty) and.push({ difficulty: filters.difficulty });
  if (filters.duration) and.push({ duration: rangeFilter(filters.duration) });
  if (filters.price) and.push({ price: rangeFilter(filters.price) });
  if (filters.rating) and.push({ id: { in: await treksRatedAtLeast(Number(filters.rating)) } });
  if (filters.q) {
    const contains = { contains: filters.q, mode: "insensitive" } as const;
    and.push({ OR: [{ title: contains }, { region: contains }, { difficulty: contains }] });
  }
  return { AND: and };
}

/** Uncached for searches, cached per filter combination otherwise. */
function cachedUnlessSearched<T>(filters: CategoryFilters, key: string, fetch: () => Promise<T>): Promise<T> {
  return filters.q ? fetch() : getCachedOrFetch(key, fetch, CACHE_TTL.MODERATE);
}

/** How many treks match the filters. */
export function countCategoryTreks(categoryId: string, filters: CategoryFilters): Promise<number> {
  return cachedUnlessSearched(filters, cacheKeys.categoryTreksCount(categoryId, filterKey(filters)), async () =>
    prisma.trek.count({ where: await whereFor(categoryId, filters) })
  );
}

/** One page of matching treks, newest first. Call with a page inside the range from countCategoryTreks. */
export function getCategoryTreksPage(categoryId: string, filters: CategoryFilters, page: number): Promise<TrekCard[]> {
  return cachedUnlessSearched(
    filters,
    cacheKeys.categoryTreksPage(categoryId, filterKey(filters), page, CATEGORY_PAGE_SIZE),
    async () => {
      const rows = await prisma.trek.findMany({
        where: await whereFor(categoryId, filters),
        orderBy: [{ createdAt: "desc" }, { id: "asc" }],
        skip: (page - 1) * CATEGORY_PAGE_SIZE,
        take: CATEGORY_PAGE_SIZE,
        select: {
          id: true,
          title: true,
          slug: true,
          heroImage: true,
          difficulty: true,
          duration: true,
          price: true,
          region: true,
          reviews: { where: { approved: true }, select: { rating: true } },
        },
      });
      return rows.map(({ reviews, ...trek }) => ({
        ...trek,
        avgRating: reviews.length
          ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10
          : null,
      }));
    }
  );
}
