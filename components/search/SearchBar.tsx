"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useMemo, useRef, useLayoutEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Search, MapPin, ArrowRight, FileText } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { EASE_OUT, SPRING_SNAPPY } from "@/components/motion/presets";

const subscribeNoop = () => () => undefined;

/** The /api/search response: the first few matches of each kind and how many there are in all. */
interface SearchResults {
  treks: { title: string; slug: string; region: string | null; difficulty: string; duration: number; categorySlug: string | null }[];
  trekTotal: number;
  posts: { slug: string; title: string; tags: string[] }[];
  postTotal: number;
}

interface Suggestion {
  kind: "trek" | "blog" | "all";
  key: string;
  title: string;
  href: string;
  meta: string;
}

interface SearchBarProps {
  /** Only suggest this author's articles (packages are always all shown). */
  authorSlug?: string;
  placeholder?: string;
  /** Pre-fills the input, e.g. with the current query on the /search page. */
  defaultQuery?: string;
}

/** Shorter queries match nearly everything, so the dropdown waits for a second character. */
const MIN_QUERY_LENGTH = 2;
/** Pause in typing before asking the server. */
const DEBOUNCE_MS = 200;

const searchHref = (q: string) => `/search?q=${encodeURIComponent(q.trim())}`;
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export function SearchBar({ authorSlug, placeholder, defaultQuery = "" }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(defaultQuery);
  // The last response and the query it answers.
  const [results, setResults] = useState<{ query: string; data: SearchResults } | null>(null);
  const [focused, setFocused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const barRef = useRef<HTMLDivElement>(null);
  const debounce = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const inflight = useRef<AbortController | null>(null);
  const [position, setPosition] = useState<{ top: number; left: number; width: number; maxHeight: number } | null>(null);
  // The portal target only exists in the browser.
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);

  useEffect(
    () => () => {
      clearTimeout(debounce.current);
      inflight.current?.abort();
    },
    []
  );

  // Ask the server once typing pauses; a newer request cancels the one in flight.
  function requestSuggestions(value: string) {
    clearTimeout(debounce.current);
    inflight.current?.abort();
    const q = value.trim();
    if (q.length < MIN_QUERY_LENGTH) return;
    debounce.current = setTimeout(async () => {
      const controller = new AbortController();
      inflight.current = controller;
      try {
        const params = new URLSearchParams({ q });
        if (authorSlug) params.set("author", authorSlug);
        const response = await fetch(`/api/search?${params}`, { signal: controller.signal });
        if (!response.ok) return;
        setResults({ query: q, data: await response.json() });
      } catch {
        // Cancelled by newer typing, or offline: Enter and "Explore Now" still open /search.
      }
    }, DEBOUNCE_MS);
  }

  // Packages first, then articles, then "Show all"; keyboard navigation walks this flat list.
  const suggestions = useMemo<Suggestion[]>(() => {
    const q = query.trim();
    if (!results || q.length < MIN_QUERY_LENGTH) return [];
    const { treks, trekTotal, posts, postTotal } = results.data;

    const list: Suggestion[] = [
      ...treks.map((t): Suggestion => ({
        kind: "trek",
        key: `trek:${t.slug}`,
        title: t.title,
        href: `/${t.categorySlug || "treks"}/${t.slug}`,
        meta: `${t.region || "Nepal"} · ${t.duration} days · ${t.difficulty}`,
      })),
      ...posts.map((p): Suggestion => ({
        kind: "blog",
        key: `blog:${p.slug}`,
        title: p.title,
        href: `/blog/${p.slug}`,
        meta: p.tags.slice(0, 3).join(" · ") || "Article",
      })),
    ];
    if (trekTotal > treks.length || postTotal > posts.length) {
      list.push({
        kind: "all",
        key: "all",
        title: `Show all ${trekTotal + postTotal} results`,
        href: searchHref(q),
        meta: `${plural(trekTotal, "package")} · ${plural(postTotal, "article")}`,
      });
    }
    return list;
  }, [query, results]);

  const showNoResults =
    !!results && results.query === query.trim() && results.data.trekTotal + results.data.postTotal === 0;
  const open = focused && (suggestions.length > 0 || showNoResults);

  // The dropdown is portalled to <body> so hero sections with overflow-hidden
  // can't clip it. It is position: fixed and re-measured every frame while
  // open, so it stays glued to the input through scrolling, the header's
  // shrink animation and hero transforms. z-40 keeps it under the sticky
  // header (z-50) instead of drawing over the nav.
  useLayoutEffect(() => {
    if (!open) return;
    let frame = 0;
    const update = () => {
      const rect = barRef.current?.getBoundingClientRect();
      if (rect) {
        const next = {
          top: rect.bottom,
          left: rect.left,
          width: rect.width,
          maxHeight: Math.max(160, Math.min(448, window.innerHeight - rect.bottom - 16)),
        };
        setPosition((prev) =>
          prev &&
          prev.top === next.top &&
          prev.left === next.left &&
          prev.width === next.width &&
          prev.maxHeight === next.maxHeight
            ? prev
            : next
        );
      }
      frame = requestAnimationFrame(update);
    };
    update();
    return () => cancelAnimationFrame(frame);
  }, [open]);

  function handleSearch(val: string) {
    if (!val.trim()) return;
    router.push(searchHref(val));
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
        router.push(suggestions[selectedIndex].href);
      } else {
        handleSearch(query);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, -1));
    } else if (e.key === "Escape") {
      setFocused(false);
    }
  }

  const q = query.trim().toLowerCase();

  const dropdown = open && position && (
    <m.div
      key="search-dropdown"
      initial={{ opacity: 0, y: -6, scaleY: 0.98 }}
      animate={{ opacity: 1, y: 0, scaleY: 1, transition: { duration: 0.2, ease: EASE_OUT } }}
      exit={{ opacity: 0, y: -4, transition: { duration: 0.14 } }}
      style={{
        originY: 0,
        position: "fixed",
        top: position.top,
        left: position.left,
        width: position.width,
        maxHeight: position.maxHeight,
      }}
      className="z-40 overflow-y-auto rounded-b-2xl rounded-t-lg border border-border bg-surface shadow-xl"
      onMouseLeave={() => setSelectedIndex(-1)}
    >
      {showNoResults ? (
        <p className="px-4 py-3 text-sm text-text-muted">No packages or articles found for &ldquo;{query.trim()}&rdquo;</p>
      ) : (
        suggestions.map((item, i) => {
          if (item.kind === "all") {
            return (
              <m.div
                key={item.key}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay: Math.min(i, 8) * 0.025, ease: EASE_OUT }}
                className="border-t border-border"
              >
                <button
                  type="button"
                  onMouseDown={() => router.push(item.href)}
                  onMouseEnter={() => setSelectedIndex(i)}
                  className={`flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors sm:px-4 sm:py-3 ${
                    i === selectedIndex ? "bg-primary/10" : ""
                  }`}
                >
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-primary sm:text-sm">{item.title}</span>
                    <span className="mt-px block truncate text-[11px] text-text-muted sm:text-xs">{item.meta}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
                </button>
              </m.div>
            );
          }
          const matchIdx = item.title.toLowerCase().indexOf(q);
          const before = matchIdx > 0 ? item.title.slice(0, matchIdx) : "";
          const match = matchIdx >= 0 ? item.title.slice(matchIdx, matchIdx + q.length) : "";
          const after = matchIdx >= 0 ? item.title.slice(matchIdx + q.length) : item.title;
          const Icon = item.kind === "blog" ? FileText : MapPin;
          const startsGroup = i === 0 || suggestions[i - 1].kind !== item.kind;

          return (
            <m.div
              key={item.key}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: Math.min(i, 8) * 0.025, ease: EASE_OUT }}
            >
              {startsGroup && (
                <p
                  className={`bg-surface-alt px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-text-muted sm:px-4 ${
                    i > 0 ? "border-t border-border" : ""
                  }`}
                >
                  {item.kind === "blog" ? "Articles" : "Packages"}
                </p>
              )}
              <button
                type="button"
                onMouseDown={() => router.push(item.href)}
                onMouseEnter={() => setSelectedIndex(i)}
                className={`flex w-full items-center gap-2 px-3 py-2.5 text-left transition-colors sm:gap-3 sm:px-4 sm:py-3 ${
                  i === selectedIndex ? "bg-primary/10" : ""
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0 text-primary sm:h-4 sm:w-4" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-foreground sm:text-sm">
                    {before}
                    <span className="bg-primary/20 font-semibold text-primary">{match}</span>
                    {after}
                  </p>
                  <p className="mt-px truncate text-[11px] text-text-muted sm:text-xs">{item.meta}</p>
                </div>
                <ArrowRight className="hidden h-4 w-4 shrink-0 text-text-muted sm:block" />
              </button>
            </m.div>
          );
        })
      )}
    </m.div>
  );

  return (
    <div ref={barRef} className="relative w-full">
      <div className="flex w-full items-center gap-0 overflow-hidden rounded-full border border-white/20 bg-white shadow-lg shadow-black/20 backdrop-blur-sm transition-all focus-within:border-primary/50 focus-within:shadow-primary/10">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedIndex(-1);
            requestSuggestions(e.target.value);
          }}
          onFocus={() => {
            setFocused(true);
            // A pre-filled query (on /search) gets its suggestions on first focus.
            if (!results) requestSuggestions(query);
          }}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder ?? "Where do you want to go?"}
          aria-label="Search packages and articles"
          className="flex-1 border-none bg-transparent px-4 py-3 text-sm placeholder:text-sm sm:px-5 sm:py-4 sm:text-base sm:placeholder:text-base text-foreground placeholder-text-muted outline-none"
        />
        <m.button
          type="button"
          onClick={() => handleSearch(query)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          transition={SPRING_SNAPPY}
          className="group mr-1 flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark sm:mr-1.5 sm:px-5 sm:py-2.5 sm:text-sm"
        >
          <Search className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12 sm:h-4 sm:w-4" />
          <span className="hidden sm:inline">Explore Now</span>
        </m.button>
      </div>

      {mounted && createPortal(<AnimatePresence>{dropdown}</AnimatePresence>, document.body)}
    </div>
  );
}
