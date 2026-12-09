import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { containsPattern } from "@/lib/search-query";

export { normalizeSearchQuery } from "@/lib/search-query";

/**
 * Site search for the header search bar and the /search page.
 *
 * Each list is one SQL query: it filters, ranks title matches above matches
 * on a secondary field (a trek's region; a post's tags or excerpt), pages with
 * OFFSET/LIMIT and returns the total alongside the rows via count(*) OVER ().
 * One round trip per list matters: the serverless pool holds two connections,
 * and queries queued behind it count against the connect timeout.
 */

export interface TrekSearchResult {
  id: string;
  title: string;
  slug: string;
  region: string | null;
  difficulty: string;
  duration: number;
  price: number;
  heroImage: string | null;
  categorySlug: string | null;
}

export interface PostSearchResult {
  slug: string;
  title: string;
  excerpt: string;
  heroImage: string | null;
  tags: string[];
  author: string;
  authorSlug: string | null;
  publishedDate: Date;
}

/** Blog posts store their tags as a JSON array in a text column. */
export function parseTags(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((t): t is string => typeof t === "string") : [];
  } catch {
    return [];
  }
}

type Counted = { total: bigint };

/** The total rides on every row; past the last page there are no rows, so count separately. */
async function totalOf(rows: Counted[], skip: number, count: () => Promise<{ n: bigint }[]>): Promise<number> {
  if (rows.length) return Number(rows[0].total);
  if (skip === 0) return 0;
  const [{ n }] = await count();
  return Number(n);
}

/** Published treks matching `query` by title, then by region. */
export async function searchTreks(query: string, skip: number, take: number) {
  const pattern = containsPattern(query);
  const where = Prisma.sql`t.status = 'published' AND (t.title ILIKE ${pattern} OR t.region ILIKE ${pattern})`;
  const rows = await prisma.$queryRaw<(TrekSearchResult & Counted)[]>`
    SELECT t.id, t.title, t.slug, t.region, t.difficulty, t.duration, t.price, t."heroImage",
           c.slug AS "categorySlug", count(*) OVER () AS total
    FROM treks t
    LEFT JOIN categories c ON c.id = t."categoryId"
    WHERE ${where}
    ORDER BY (t.title ILIKE ${pattern}) DESC, t.title ASC, t.id ASC
    OFFSET ${skip} LIMIT ${take}`;
  const total = await totalOf(rows, skip, () => prisma.$queryRaw`SELECT count(*) AS n FROM treks t WHERE ${where}`);
  return {
    total,
    rows: rows.map(({ id, title, slug, region, difficulty, duration, price, heroImage, categorySlug }): TrekSearchResult => ({
      id, title, slug, region, difficulty, duration, price, heroImage, categorySlug,
    })),
  };
}

/** Published posts matching `query` by title, then by tag or excerpt; newest first within each. */
export async function searchPosts(query: string, skip: number, take: number, authorSlug?: string) {
  const pattern = containsPattern(query);
  const where = Prisma.sql`p.status = 'published'
    ${authorSlug ? Prisma.sql`AND p."authorSlug" = ${authorSlug}` : Prisma.empty}
    AND (p.title ILIKE ${pattern} OR p.tags ILIKE ${pattern} OR p.excerpt ILIKE ${pattern})`;
  const rows = await prisma.$queryRaw<(Omit<PostSearchResult, "tags"> & { tags: string } & Counted)[]>`
    SELECT p.slug, p.title, p.excerpt, p."heroImage", p.tags, p.author, p."authorSlug", p."publishedDate",
           count(*) OVER () AS total
    FROM blog_posts p
    WHERE ${where}
    ORDER BY (p.title ILIKE ${pattern}) DESC, p."publishedDate" DESC, p.slug ASC
    OFFSET ${skip} LIMIT ${take}`;
  const total = await totalOf(rows, skip, () => prisma.$queryRaw`SELECT count(*) AS n FROM blog_posts p WHERE ${where}`);
  return {
    total,
    rows: rows.map(({ slug, title, excerpt, heroImage, tags, author, authorSlug: by, publishedDate }): PostSearchResult => ({
      slug, title, excerpt, heroImage, tags: parseTags(tags), author, authorSlug: by, publishedDate,
    })),
  };
}
