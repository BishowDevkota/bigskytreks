import Link from "next/link";
import { CLOUDINARY_CLOUD_NAME } from "@/lib/cloudinary-url";
import Image from "next/image";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SITE_URL } from "@/lib/seo";
import { Search, MapPin, Clock, ArrowLeft, Mountain, FileText } from "lucide-react";
import { MotionLink, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { BlogCard } from "@/components/blog/BlogCard";
import { Pagination } from "@/components/ui/Pagination";
import { SearchBar } from "@/components/search/SearchBar";
import { normalizeSearchQuery, searchPosts, searchTreks } from "@/lib/search";

export const revalidate = 0;

/** Packages and articles shown per page; both lists share the page number. */
const RESULTS_PER_PAGE = 25;

export const metadata: Metadata = {
  title: "Search",
  description: "Search Nepal trekking packages and travel articles. Find your perfect Himalayan adventure.",
  alternates: { canonical: `${SITE_URL}/search` },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Search | Green Compass Treks",
    description: "Search Nepal trekking packages and travel articles.",
  },
};

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
const searchHref = (q: string, page = 1) => `/search?q=${encodeURIComponent(q)}${page > 1 ? `&page=${page}` : ""}`;

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const query = normalizeSearchQuery(params.q);
  const requestedPage = Math.max(1, parseInt(params.page ?? "1", 10) || 1);
  const skip = (requestedPage - 1) * RESULTS_PER_PAGE;

  // Only this page of each list is read from the database.
  const [treks, posts] = query
    ? await Promise.all([searchTreks(query, skip, RESULTS_PER_PAGE), searchPosts(query, skip, RESULTS_PER_PAGE)])
    : [{ total: 0, rows: [] }, { total: 0, rows: [] }];

  const totalPages = Math.max(1, Math.ceil(Math.max(treks.total, posts.total) / RESULTS_PER_PAGE));
  if (requestedPage > totalPages) redirect(query ? searchHref(query, totalPages) : "/search");
  const totalResults = treks.total + posts.total;
  const range = (shown: number, total: number) =>
    totalPages > 1 ? `Showing ${skip + 1}–${skip + shown} of ${total}` : `${total} found`;

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <section className="border-b border-border bg-surface">
        <Stagger className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <StaggerItem from="left">
            <Link
              href="/"
              className="group mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-text-muted transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back to Home
            </Link>
          </StaggerItem>
          <StaggerItem className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Search className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                {query ? `Results for "${query}"` : "Search"}
              </h1>
              <p className="text-sm text-text-muted">
                {totalResults > 0
                  ? `${plural(treks.total, "package")} and ${plural(posts.total, "article")} found`
                  : query
                    ? "No packages or articles matched your search"
                    : "Enter a search term to find packages and articles"}
              </p>
            </div>
          </StaggerItem>
          <StaggerItem className="mt-5 max-w-xl">
            <SearchBar defaultQuery={query} placeholder="Search packages and articles" />
          </StaggerItem>
        </Stagger>
      </section>

      {/* Results */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {totalResults > 0 ? (
          <div className="space-y-12">
            {treks.total > 0 && (
              <div>
                <div className="mb-4 flex items-baseline justify-between gap-4">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
                    <MapPin className="h-5 w-5 text-primary" /> Packages
                  </h2>
                  <p className="text-sm text-text-muted">{range(treks.rows.length, treks.total)}</p>
                </div>
                {treks.rows.length > 0 ? (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {treks.rows.map((trek, i) => {
                      const categorySlug = trek.categorySlug || "treks";
                      return (
                        <Reveal key={trek.id} delay={(i % 3) * 0.07} className="h-full">
                          <MotionLink
                            href={`/${categorySlug}/${trek.slug}`}
                            lift={4}
                            press={0.98}
                            className="group block h-full overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-shadow hover:shadow-md"
                          >
                            {/* Image */}
                            <div className="aspect-[16/9] overflow-hidden bg-surface-alt">
                              {trek.heroImage ? (
                                <Image
                                  src={`https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/c_fill,w_600,q_auto,f_auto/${trek.heroImage}`}
                                  alt={trek.title}
                                  width={600}
                                  height={338}
                                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                              ) : (
                                <div className="flex h-full items-center justify-center">
                                  <Mountain className="h-12 w-12 text-text-muted" />
                                </div>
                              )}
                            </div>
                            {/* Info */}
                            <div className="p-4">
                              <div className="flex items-center gap-2">
                                {trek.region && (
                                  <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                                    {trek.region}
                                  </span>
                                )}
                                <span className="inline-flex items-center rounded-full bg-surface-alt px-2.5 py-0.5 text-[11px] font-medium capitalize text-text-muted">
                                  {trek.difficulty}
                                </span>
                              </div>
                              <h3 className="mt-2 text-base font-semibold text-foreground group-hover:text-primary">
                                {trek.title}
                              </h3>
                              <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                                <div className="flex items-center gap-3 text-xs text-text-muted">
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3.5 w-3.5" /> {trek.duration}d
                                  </span>
                                  {trek.region && (
                                    <span className="flex items-center gap-1">
                                      <MapPin className="h-3.5 w-3.5" /> {trek.region}
                                    </span>
                                  )}
                                </div>
                                <span className="text-sm font-bold text-primary">
                                  ${trek.price.toLocaleString()}
                                </span>
                              </div>
                            </div>
                          </MotionLink>
                        </Reveal>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-sm text-text-muted">
                    All {plural(treks.total, "matching package")} are on{" "}
                    <Link href={searchHref(query)} className="font-medium text-primary hover:underline">
                      earlier pages
                    </Link>
                    .
                  </p>
                )}
              </div>
            )}

            {posts.total > 0 && (
              <div>
                <div className="mb-4 flex items-baseline justify-between gap-4">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
                    <FileText className="h-5 w-5 text-primary" /> Articles
                  </h2>
                  <p className="text-sm text-text-muted">{range(posts.rows.length, posts.total)}</p>
                </div>
                {posts.rows.length > 0 ? (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.rows.map((post, i) => (
                      <Reveal key={post.slug} delay={(i % 3) * 0.07} className="h-full">
                        <BlogCard
                          slug={post.slug}
                          title={post.title}
                          excerpt={post.excerpt}
                          heroImage={post.heroImage}
                          tags={post.tags}
                          date={post.publishedDate.toISOString().split("T")[0]}
                          author={post.author}
                          authorSlug={post.authorSlug}
                        />
                      </Reveal>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-text-muted">
                    All {plural(posts.total, "matching article")} are on{" "}
                    <Link href={searchHref(query)} className="font-medium text-primary hover:underline">
                      earlier pages
                    </Link>
                    .
                  </p>
                )}
              </div>
            )}

            <Pagination
              currentPage={requestedPage}
              totalPages={totalPages}
              basePath="/search"
              query={{ q: query }}
              label="Search results pagination"
            />
          </div>
        ) : query ? (
          /* No results state */
          <Reveal from="scale" className="flex flex-col items-center py-20 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-alt">
              <Search className="h-8 w-8 text-text-muted" />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-foreground">No results found</h2>
            <p className="mt-2 text-sm text-text-muted">
              We couldn&apos;t find any packages or articles matching &ldquo;{query}&rdquo;. Try a different search term.
            </p>
            <MotionLink
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
            >
              <ArrowLeft className="h-4 w-4" /> Go to Home
            </MotionLink>
          </Reveal>
        ) : (
          /* Initial state (no query) */
          <Reveal from="scale" className="flex flex-col items-center py-20 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-alt">
              <Search className="h-8 w-8 text-text-muted" />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-foreground">Search packages and articles</h2>
            <p className="mt-2 text-sm text-text-muted">
              Type a trek name, region, destination or topic in the search bar above.
            </p>
            <MotionLink
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
            >
              <ArrowLeft className="h-4 w-4" /> Go to Home
            </MotionLink>
          </Reveal>
        )}
      </section>
    </main>
  );
}
