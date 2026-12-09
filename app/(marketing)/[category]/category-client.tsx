"use client";

import { CLOUDINARY_CLOUD_NAME } from "@/lib/cloudinary-url";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Clock,
  Mountain,
  Star,
  SlidersHorizontal,
  X,
  ChevronDown,
} from "lucide-react";
import * as m from "framer-motion/m";
import { Reveal } from "@/components/motion";
import { SPRING_SNAPPY } from "@/components/motion/presets";
import { MobileFilterSheet } from "@/components/filters/MobileFilterSheet";
import { Pagination } from "@/components/ui/Pagination";
import {
  FILTER_KEYS,
  categoryHref,
  filterQuery,
  type CategoryFilters,
  type FilterKey,
  type FilterOption,
} from "@/lib/category-filters";
import type { TrekCard } from "@/lib/category-treks";

const difficultyStyles: Record<string, { badge: string; dot: string }> = {
  easy: { badge: "bg-[#EEF3E8] text-[#4C6B45]", dot: "bg-[#6B8E5F]" },
  moderate: { badge: "bg-[#FBF0DE] text-[#9A6A1F]", dot: "bg-[#DB8A3A]" },
  challenging: { badge: "bg-[#FBE7DD] text-[#A24E2E]", dot: "bg-[#C25B36]" },
  difficult: { badge: "bg-[#F8DEDE] text-[#9C3939]", dot: "bg-[#B23F3F]" },
  extreme: { badge: "bg-[#EBE1F2] text-[#6B4C8A]", dot: "bg-[#7E5AA3]" },
};

// Extracted to module level to avoid React "Components created during render" error
function FilterSection({
  title,
  isActive,
  children,
}: {
  title: string;
  filterKey: string;
  isActive: boolean;
  children: React.ReactNode;
}) {
  return (
    <details className="group" open={isActive}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-1 marker:content-none [&::-webkit-details-marker]:hidden">
        <h3 className="text-[13px] font-semibold uppercase tracking-wide text-text-muted group-open:text-secondary">
          {title}
        </h3>
        <ChevronDown className="h-4 w-4 text-text-muted transition-transform duration-200 group-open:rotate-180 group-open:text-primary" />
      </summary>
      <div className="mt-3 space-y-1 pb-1">{children}</div>
    </details>
  );
}

type SelectedFilters = Record<FilterKey, string>;

// Pinned Apply / Clear-all buttons, used at the bottom of both the desktop
// sidebar (fixed footer) and the mobile sheet (end of the scroll content).
function FilterActions({
  onApply,
  onClear,
}: {
  onApply: () => void;
  onClear: () => void;
}) {
  return (
    <div className="flex flex-col gap-2 py-4">
      <m.button
        whileTap={{ scale: 0.97 }}
        type="button"
        onClick={onApply}
        className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
      >
        Apply Filter
      </m.button>
      <m.button
        whileTap={{ scale: 0.97 }}
        type="button"
        onClick={onClear}
        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-border py-2.5 text-xs font-semibold text-text-muted transition-colors hover:bg-surface-alt hover:text-foreground"
      >
        <X className="h-3 w-3" /> Clear all filters
      </m.button>
    </div>
  );
}

// Shared filter panel used by both the mobile sheet and the desktop sidebar.
// Options are toggled locally and only applied to the URL when "Apply Filter"
// is clicked, so selecting filters never triggers a slow page navigation.
function FilterControls({
  allCount,
  regions,
  difficulties,
  durations,
  priceRanges,
  ratingOptions,
  selected,
  onToggle,
  onApply,
  onClear,
  hideActions = false,
}: {
  allCount: number;
  regions: FilterOption[];
  difficulties: FilterOption[];
  durations: FilterOption[];
  priceRanges: FilterOption[];
  ratingOptions: FilterOption[];
  selected: SelectedFilters;
  onToggle: (key: FilterKey, value: string) => void;
  onApply: () => void;
  onClear: () => void;
  /** When true the Apply/Clear footer is omitted (desktop sidebar pins it separately). */
  hideActions?: boolean;
}) {
  return (
    <div className="divide-y divide-border">
      <div className="py-4">
        <FilterSection title="Region" filterKey="region" isActive={!!selected.region}>
          <m.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => onToggle("region", "")}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors ${!selected.region ? "bg-primary text-white font-medium" : "text-text hover:bg-surface-alt"}`}
          >
            <span>All Regions</span>
            <span className={`text-xs ${!selected.region ? "text-white/70" : "text-text-muted"}`}>{allCount}</span>
          </m.button>
          {regions.map((r) => (
            <m.button
              whileTap={{ scale: 0.97 }}
              key={r.value}
              type="button"
              onClick={() => onToggle("region", r.value)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors ${selected.region === r.value ? "bg-primary text-white font-medium" : "text-text hover:bg-surface-alt"}`}
            >
              <span>{r.label}</span>
              <span className={`text-xs ${selected.region === r.value ? "text-white/70" : "text-text-muted"}`}>{r.count}</span>
            </m.button>
          ))}
        </FilterSection>
      </div>

      <div className="py-4">
        <FilterSection title="Difficulty" filterKey="difficulty" isActive={!!selected.difficulty}>
          {difficulties.map((d) => (
            <m.button
              whileTap={{ scale: 0.97 }}
              key={d.value}
              type="button"
              onClick={() => onToggle("difficulty", d.value)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors ${selected.difficulty === d.value ? "bg-primary/10 text-primary font-medium" : "text-text hover:bg-surface-alt"}`}
            >
              <span className="flex items-center gap-2">
                <span className={`inline-block h-2 w-2 rounded-full ${difficultyStyles[d.value]?.dot ?? "bg-secondary-light"}`} />
                {d.label}
              </span>
              <span className="text-xs text-text-muted">{d.count}</span>
            </m.button>
          ))}
        </FilterSection>
      </div>

      <div className="py-4">
        <FilterSection title="Duration" filterKey="duration" isActive={!!selected.duration}>
          {durations.map((d) => (
            <m.button
              whileTap={{ scale: 0.97 }}
              key={d.value}
              type="button"
              onClick={() => onToggle("duration", d.value)}
              className={`flex w-full items-center rounded-xl px-3 py-2 text-sm transition-colors ${selected.duration === d.value ? "bg-primary text-white font-medium" : "text-text hover:bg-surface-alt"}`}
            >
              {d.label}
            </m.button>
          ))}
        </FilterSection>
      </div>

      <div className="py-4">
        <FilterSection title="Price Range" filterKey="price" isActive={!!selected.price}>
          {priceRanges.map((p) => (
            <m.button
              whileTap={{ scale: 0.97 }}
              key={p.value}
              type="button"
              onClick={() => onToggle("price", p.value)}
              className={`flex w-full items-center rounded-xl px-3 py-2 text-sm transition-colors ${selected.price === p.value ? "bg-primary text-white font-medium" : "text-text hover:bg-surface-alt"}`}
            >
              {p.label}
            </m.button>
          ))}
        </FilterSection>
      </div>

      <div className="py-4">
        <FilterSection title="Review Rating" filterKey="rating" isActive={!!selected.rating}>
          {ratingOptions.map((r) => (
            <m.button
              whileTap={{ scale: 0.97 }}
              key={r.value}
              type="button"
              onClick={() => onToggle("rating", r.value)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors ${selected.rating === r.value ? "bg-primary/10 text-primary font-medium" : "text-text hover:bg-surface-alt"}`}
            >
              <span className="flex items-center gap-1">
                {Array.from({ length: Number(r.value) }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-primary text-primary" />
                ))}
              </span>
              <span className="text-xs">{r.label}</span>
            </m.button>
          ))}
        </FilterSection>
      </div>

      {!hideActions && <FilterActions onApply={onApply} onClear={onClear} />}
    </div>
  );
}

interface CategoryClientProps {
  catSlug: string;
  /** The treks on this page only — the server has already filtered and paged them. */
  treks: TrekCard[];
  /** The filters and search text the server applied. */
  filters: CategoryFilters;
  /** Treks matching the filters, across all pages. */
  total: number;
  /** Published treks in the category, unfiltered. */
  categoryTotal: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  regions: FilterOption[];
  difficulties: FilterOption[];
  durations: FilterOption[];
  priceRanges: FilterOption[];
  ratingOptions: FilterOption[];
}

/** Pause in typing before the search box asks the server. */
const SEARCH_DEBOUNCE_MS = 400;

const selectionOf = (filters: CategoryFilters): SelectedFilters =>
  Object.fromEntries(FILTER_KEYS.map((key) => [key, filters[key] ?? ""])) as SelectedFilters;

export function CategoryClient({
  catSlug,
  treks,
  filters,
  total,
  categoryTotal,
  currentPage,
  totalPages,
  pageSize,
  regions,
  difficulties,
  durations,
  priceRanges,
  ratingOptions,
}: CategoryClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const q = filters.q ?? "";
  const applied = selectionOf(filters);

  // Locally selected filters, only sent to the server on "Apply Filter".
  const [selected, setSelected] = useState<SelectedFilters>(applied);
  const [prevApplied, setPrevApplied] = useState<SelectedFilters>(applied);
  // Reset the pending selection whenever the applied filters change — after
  // Apply, a removed chip, or back/forward — by adjusting state during render.
  if (FILTER_KEYS.some((key) => prevApplied[key] !== applied[key])) {
    setPrevApplied(applied);
    setSelected(applied);
  }

  // The search box. `sentQuery` is the text this box last asked for, so the
  // server's answer to it never overwrites what has been typed since; any
  // other change to the URL's query (a link, back/forward) refills the box.
  const [searchText, setSearchText] = useState(q);
  const [sentQuery, setSentQuery] = useState(q);
  const [prevQ, setPrevQ] = useState(q);
  if (prevQ !== q) {
    setPrevQ(q);
    if (q !== sentQuery) {
      setSentQuery(q);
      setSearchText(q);
    }
  }

  const debounce = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(debounce.current), []);

  const navigate = (next: CategoryFilters) => {
    startTransition(() => router.replace(categoryHref(catSlug, next), { scroll: false }));
  };

  const runSearch = (text: string) => {
    clearTimeout(debounce.current);
    const query = text.trim();
    if (query === q) return;
    setSentQuery(query);
    navigate({ ...filters, q: query || undefined });
  };

  const toggleFilter = (key: FilterKey, value: string) => {
    setSelected((prev) => ({ ...prev, [key]: prev[key] === value ? "" : value }));
  };

  const applyFilters = () => {
    const next: CategoryFilters = { q: q || undefined };
    for (const key of FILTER_KEYS) next[key] = selected[key] || undefined;
    navigate(next);
  };

  const clearAllFilters = () => {
    setSelected(selectionOf({}));
    navigate({ q: q || undefined });
  };

  const hasActiveFilters = FILTER_KEYS.some((key) => !!filters[key]);
  const activeChips: { key: FilterKey; label: string }[] = [];
  if (filters.region) activeChips.push({ key: "region", label: filters.region.charAt(0).toUpperCase() + filters.region.slice(1) });
  if (filters.difficulty) activeChips.push({ key: "difficulty", label: filters.difficulty.charAt(0).toUpperCase() + filters.difficulty.slice(1) });
  if (filters.duration) activeChips.push({ key: "duration", label: durations.find((d) => d.value === filters.duration)?.label ?? filters.duration });
  if (filters.price) activeChips.push({ key: "price", label: priceRanges.find((p) => p.value === filters.price)?.label ?? filters.price });
  if (filters.rating) activeChips.push({ key: "rating", label: ratingOptions.find((r) => r.value === filters.rating)?.label ?? `${filters.rating}★ & up` });

  const firstShown = (currentPage - 1) * pageSize + 1;
  const lastShown = firstShown + treks.length - 1;

  return (
    <>
      {/* Search bar — searched on the server once typing pauses */}
      <div className="mt-6 mx-auto max-w-md relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />
        <input
          type="search"
          value={searchText}
          onChange={(e) => {
            const value = e.target.value;
            setSearchText(value);
            clearTimeout(debounce.current);
            debounce.current = setTimeout(() => runSearch(value), SEARCH_DEBOUNCE_MS);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") runSearch(searchText);
          }}
          placeholder="Search treks..."
          aria-label="Search treks in this category"
          className="w-full rounded-full border border-border bg-surface py-3 pl-12 pr-5 text-sm text-foreground placeholder:text-text-muted shadow-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
        />
      </div>

      {/* Result count */}
      <p className="mt-5 mb-5 text-sm text-text-muted" aria-live="polite">
        {total > 0 ? (
          <>
            Showing{" "}
            <span className="font-semibold text-foreground">
              {totalPages > 1 ? `${firstShown}–${lastShown}` : total}
            </span>
            {totalPages > 1 && (
              <>
                {" "}of <span className="font-semibold text-foreground">{total}</span>
              </>
            )}{" "}
            {total === 1 ? "trek" : "treks"}
          </>
        ) : (
          <>No treks</>
        )}
        {q && <span className="text-text-muted"> for &ldquo;{q}&rdquo;</span>}
      </p>

      {/* Active filter chips */}
      {hasActiveFilters && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-text-muted">Filtering by:</span>
          {activeChips.map((chip) => (
            <m.span
              key={chip.key}
              className="inline-flex"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={SPRING_SNAPPY}
            >
              <Link
                href={categoryHref(catSlug, { ...filters, [chip.key]: undefined })}
                scroll={false}
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition hover:bg-primary/20"
              >
                {chip.label}
                <X className="h-3 w-3" />
              </Link>
            </m.span>
          ))}
          <Link
            href={categoryHref(catSlug, { q: q || undefined })}
            scroll={false}
            className="text-xs font-medium text-text-muted underline decoration-dotted underline-offset-2 hover:text-foreground"
          >
            Clear all
          </Link>
        </div>
      )}

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* ===== FILTER SIDEBAR ===== */}
        <aside className="w-full shrink-0 lg:w-72">
          <div className="sticky top-24 space-y-5">
            {/* Mobile filter sheet (trigger + portal overlay) */}
            <MobileFilterSheet resultsCount={total}>
              {({ close }) => (
                <FilterControls
                  allCount={categoryTotal}
                  regions={regions}
                  difficulties={difficulties}
                  durations={durations}
                  priceRanges={priceRanges}
                  ratingOptions={ratingOptions}
                  selected={selected}
                  onToggle={toggleFilter}
                  onApply={() => {
                    applyFilters();
                    close();
                  }}
                  onClear={clearAllFilters}
                />
              )}
            </MobileFilterSheet>

            {/* Desktop static sidebar */}
            <Reveal from="left" className="hidden lg:block">
              <div className="flex max-h-[calc(100vh-9rem)] flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
                <div className="flex shrink-0 items-center gap-2 border-b border-border px-5 py-4">
                  <SlidersHorizontal className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wide text-secondary">Filters</h2>
                </div>

                {/* Only the filter sections scroll — header and actions stay pinned */}
                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">
                  <FilterControls
                    allCount={categoryTotal}
                    regions={regions}
                    difficulties={difficulties}
                    durations={durations}
                    priceRanges={priceRanges}
                    ratingOptions={ratingOptions}
                    selected={selected}
                    onToggle={toggleFilter}
                    onApply={applyFilters}
                    onClear={clearAllFilters}
                    hideActions
                  />
                </div>

                <div className="shrink-0 border-t border-border px-5">
                  <FilterActions onApply={applyFilters} onClear={clearAllFilters} />
                </div>
              </div>
            </Reveal>
          </div>
        </aside>

        {/* ===== TREK GRID ===== */}
        <div className={`flex-1 transition-opacity duration-200 ${isPending ? "opacity-60" : ""}`} aria-busy={isPending}>
          {treks.length === 0 ? (
            <m.div
              className="rounded-2xl border-2 border-dashed border-border bg-surface p-14 text-center"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={SPRING_SNAPPY}
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-alt">
                <Mountain className="h-6 w-6 text-text-muted" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {q ? "No treks match your search" : "No treks found"}
              </h3>
              <p className="mt-1 text-sm text-text-muted">
                {q ? "Try a different search term." : "Try widening your filters."}
              </p>
              {q && (
                <m.button
                  onClick={() => {
                    setSearchText("");
                    runSearch("");
                  }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SNAPPY}
                  className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
                >
                  Clear search
                </m.button>
              )}
            </m.div>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {treks.map((trek, i) => {
                  const rating = trek.avgRating;
                  return (
                    <Reveal key={trek.id} delay={(i % 3) * 0.08} className="h-full">
                      <Link
                        href={`/${catSlug}/${trek.slug}`}
                        className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-surface shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(234,88,12,0.25)]"
                      >
                        {/* Image — only the first row loads eagerly */}
                        <div className="relative aspect-[4/3] overflow-hidden">
                          {trek.heroImage ? (
                            <img
                              src={`https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/c_fill,w_600,q_auto,f_auto/${trek.heroImage}`}
                              alt={trek.title}
                              width={600}
                              height={450}
                              loading={i < 3 ? "eager" : "lazy"}
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-surface">
                              <Mountain className="h-12 w-12 text-text-muted" />
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                          {rating !== null && (
                            <div className="absolute bottom-3 left-3 z-10 text-lg font-bold text-amber-400 drop-shadow-lg">
                              {"★".repeat(Math.round(rating))}
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex flex-1 flex-col p-6">
                          <div className="flex items-center gap-2 mb-4">
                            <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                              {trek.difficulty}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold leading-tight text-foreground transition-colors group-hover:text-primary">
                            {trek.title}
                          </h3>
                          <div className="mt-auto pt-6 flex items-end justify-between">
                            <div className="flex flex-col gap-1 text-xs text-text-muted font-medium">
                              <span className="flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5" /> {trek.duration} Days
                              </span>
                            </div>
                            <div className="flex flex-col items-end">
                              <span className="text-[10px] uppercase tracking-widest text-text-muted font-bold">From</span>
                              <span className="text-xl font-black text-foreground">${trek.price.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                basePath={`/${catSlug}`}
                query={filterQuery(filters)}
                label="Trek pagination"
              />
            </>
          )}
        </div>
      </div>
    </>
  );
}
