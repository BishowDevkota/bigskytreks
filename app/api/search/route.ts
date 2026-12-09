import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { checkRateLimit, searchRateLimit } from "@/lib/rate-limit";
import { normalizeSearchQuery, searchPosts, searchTreks } from "@/lib/search";

/** How many of each kind the search bar's dropdown shows. */
const SUGGESTIONS_PER_GROUP = 3;

/**
 * GET /api/search?q=<text>[&author=<slug>]
 * Suggestions for the header search bar: the first three matching packages and
 * articles plus the total of each, so the dropdown can offer "Show all".
 * `author` limits the articles to one author (packages are always all shown).
 */
export async function GET(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const rateCheck = await checkRateLimit(searchRateLimit, ip);
  if (!rateCheck.success) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rateCheck.reset) } }
    );
  }

  const query = normalizeSearchQuery(request.nextUrl.searchParams.get("q"));
  const author = request.nextUrl.searchParams.get("author")?.trim() || undefined;
  if (author && !/^[a-z0-9-]{1,100}$/i.test(author)) {
    return NextResponse.json({ error: "Invalid author" }, { status: 400 });
  }
  if (!query) {
    return NextResponse.json({ treks: [], trekTotal: 0, posts: [], postTotal: 0 });
  }

  try {
    const [treks, posts] = await Promise.all([
      searchTreks(query, 0, SUGGESTIONS_PER_GROUP),
      searchPosts(query, 0, SUGGESTIONS_PER_GROUP, author),
    ]);
    return NextResponse.json(
      {
        treks: treks.rows.map((t) => ({
          title: t.title,
          slug: t.slug,
          region: t.region,
          difficulty: t.difficulty,
          duration: t.duration,
          categorySlug: t.categorySlug,
        })),
        trekTotal: treks.total,
        posts: posts.rows.map((p) => ({ slug: p.slug, title: p.title, tags: p.tags })),
        postTotal: posts.total,
      },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }
    );
  } catch (error) {
    console.error("Search failed:", error);
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}
