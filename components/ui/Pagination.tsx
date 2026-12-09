import { ChevronLeft, ChevronRight } from "lucide-react";
import { MotionLink, Reveal } from "@/components/motion";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  /** Other query parameters to keep on every page link, e.g. the search text and filters. */
  query?: Record<string, string | undefined>;
  /** Accessible name of the navigation landmark. */
  label?: string;
}

export function Pagination({ currentPage, totalPages, basePath, query, label = "Blog pagination" }: PaginationProps) {
  if (totalPages <= 1) return null;

  // Page 1 is the plain URL, so it never competes with a ?page=1 duplicate.
  function href(page: number) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query ?? {})) {
      if (value) params.set(key, value);
    }
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  }

  function buildPages(): (number | "ellipsis")[] {
    const pages: (number | "ellipsis")[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    pages.push(1);

    if (currentPage > 3) pages.push("ellipsis");

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) pages.push(i);

    if (currentPage < totalPages - 2) pages.push("ellipsis");

    pages.push(totalPages);

    return pages;
  }

  const pages = buildPages();

  return (
    <Reveal as="nav" className="mt-12 flex items-center justify-center gap-1.5" aria-label={label}>
      {/* Previous */}
      {currentPage > 1 ? (
        <MotionLink
          href={href(currentPage - 1)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-text-muted transition-colors hover:border-primary/30 hover:text-primary"
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </MotionLink>
      ) : (
        <span className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-xl border border-border bg-surface text-text-muted/40">
          <ChevronLeft className="h-4 w-4" />
        </span>
      )}

      {/* Page numbers */}
      {pages.map((page, i) =>
        page === "ellipsis" ? (
          <span key={`ellipsis-${i}`} className="flex h-10 w-10 items-center justify-center text-sm text-text-muted">
            ...
          </span>
        ) : (
          <MotionLink
            key={page}
            href={href(page)}
            className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-semibold transition-colors ${
              page === currentPage
                ? "bg-primary text-white shadow-sm"
                : "border border-border bg-surface text-foreground hover:border-primary/30 hover:text-primary"
            }`}
            aria-current={page === currentPage ? "page" : undefined}
            aria-label={`Page ${page}`}
          >
            {page}
          </MotionLink>
        )
      )}

      {/* Next */}
      {currentPage < totalPages ? (
        <MotionLink
          href={href(currentPage + 1)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-text-muted transition-colors hover:border-primary/30 hover:text-primary"
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </MotionLink>
      ) : (
        <span className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-xl border border-border bg-surface text-text-muted/40">
          <ChevronRight className="h-4 w-4" />
        </span>
      )}
    </Reveal>
  );
}
