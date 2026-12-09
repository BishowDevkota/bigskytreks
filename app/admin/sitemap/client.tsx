"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Search, ExternalLink, Pencil, ChevronRight, ChevronsDownUp, ChevronsUpDown,
  Home, FileText, Users, FolderKanban, Mountain, MapPin, Newspaper, UserRound,
  type LucideIcon,
} from "lucide-react";
import { formatDateShort } from "@/lib/utils";
import type { EntryState, SiteTree, SitemapEntry } from "@/lib/sitemap-tree";

type Filter = "all" | "live" | "hidden";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "live", label: "Live" },
  { id: "hidden", label: "Not live" },
];

/** Unlisted is the error colour: its note says what to fix. */
const STATE_STYLES: Record<EntryState, { label: string; badge: string; dot: string; note: string }> = {
  live: { label: "Live", badge: "border-emerald-200 bg-emerald-50 text-emerald-700", dot: "bg-emerald-500", note: "text-slate-500" },
  draft: { label: "Draft", badge: "border-amber-200 bg-amber-50 text-amber-700", dot: "bg-amber-500", note: "text-slate-500" },
  scheduled: { label: "Scheduled", badge: "border-blue-200 bg-blue-50 text-blue-700", dot: "bg-blue-500", note: "text-slate-500" },
  archived: { label: "Archived", badge: "border-slate-200 bg-slate-100 text-slate-600", dot: "bg-slate-400", note: "text-slate-500" },
  unlisted: { label: "Unlisted", badge: "border-red-200 bg-red-50 text-red-700", dot: "bg-red-500", note: "text-red-600" },
};

export function SitemapExplorer({ tree }: { tree: SiteTree }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());

  const query = search.trim().toLowerCase();
  const narrowed = query !== "" || filter !== "all";
  const matchesQuery = (text: string) => text.toLowerCase().includes(query);
  const entryMatches = (entry: SitemapEntry) => matchesQuery(`${entry.title} ${entry.path ?? ""} ${entry.meta ?? ""}`);
  /** Passes the filter, and matches the search itself or sits under a group that does. */
  const shows = (entry: SitemapEntry, groupMatched = false) =>
    (filter === "all" || (filter === "live") === (entry.state === "live")) && (groupMatched || entryMatches(entry));

  // A group stays in view while anything inside it does.
  const staticPages = tree.staticPages.flatMap((page) => {
    const children = (page.children ?? []).filter((child) => shows(child, entryMatches(page)));
    return shows(page) || children.length > 0 ? [{ page, children }] : [];
  });
  const categories = tree.categories.flatMap((group) => {
    const groupMatched = entryMatches(group.entry);
    const regions = group.regions.flatMap((region) => {
      const products = region.products.filter((product) => shows(product, groupMatched || matchesQuery(region.name)));
      return products.length > 0 ? [{ ...region, products }] : [];
    });
    return shows(group.entry) || regions.length > 0 ? [{ ...group, regions }] : [];
  });
  const posts = tree.posts.filter((post) => shows(post));
  const authors = tree.authors.filter((author) => shows(author));

  const toggle = (id: string) =>
    setCollapsed((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  const allCollapsed = tree.categories.every((group) => collapsed.has(group.entry.id));
  const empty = narrowed ? "Nothing here matches." : null;

  return (
    <>
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pages, products, posts or URLs..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm placeholder-slate-400 shadow-sm focus:border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-100"
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  filter === f.id ? "bg-teal-500 text-white shadow-sm" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setCollapsed(allCollapsed ? new Set() : new Set(tree.categories.map((group) => group.entry.id)))}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm transition-colors hover:bg-slate-50"
          >
            {allCollapsed ? <ChevronsUpDown className="h-4 w-4" /> : <ChevronsDownUp className="h-4 w-4" />}
            {allCollapsed ? "Expand all" : "Collapse all"}
          </button>
        </div>
      </div>

      {/* Static pages */}
      <Section
        icon={FileText}
        title="Static Pages"
        description="Home, About, Blog and Contact, and the pages made under Pages."
        count={staticPages.length}
      >
        {staticPages.length === 0 && <EmptyRow text={empty ?? "No pages yet."} />}
        {staticPages.map(({ page, children }) => (
          <div key={page.id}>
            <EntryRow entry={page} icon={page.path === "/" ? Home : FileText} />
            {children.length > 0 && (
              <Branch>
                {children.map((child) => <EntryRow key={child.id} entry={child} icon={Users} />)}
              </Branch>
            )}
          </div>
        ))}
      </Section>

      {/* Products */}
      <Section
        icon={FolderKanban}
        title="Products"
        description="Each category's listing page, then its products by region."
        count={categories.reduce((sum, group) => sum + group.regions.reduce((n, region) => n + region.products.length, 0), 0)}
      >
        {categories.length === 0 && <EmptyRow text={empty ?? "No categories yet."} />}
        {categories.map((group) => {
          // A search shows everything it found, collapsed or not.
          const open = query !== "" || !collapsed.has(group.entry.id);
          const productCount = group.regions.reduce((n, region) => n + region.products.length, 0);
          const meta = `${productCount} ${productCount === 1 ? "product" : "products"}`;
          return (
            <div key={group.entry.id}>
              <EntryRow
                entry={{ ...group.entry, meta }}
                icon={FolderKanban}
                lead={
                  <button
                    type="button"
                    onClick={() => toggle(group.entry.id)}
                    aria-expanded={open}
                    aria-label={`${open ? "Collapse" : "Expand"} ${group.entry.title}`}
                    className="-ml-1 mt-1.5 rounded-md p-0.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                  >
                    <ChevronRight className={`h-4 w-4 transition-transform ${open ? "rotate-90" : ""}`} />
                  </button>
                }
              />
              {open && (
                <Branch>
                  {group.regions.length === 0 && <EmptyRow text={narrowed ? "No products here match." : "No products yet."} />}
                  {group.regions.map((region) => (
                    <div key={region.id}>
                      <div className="flex items-center gap-2 bg-slate-50/50 px-4 py-2">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                        <span className="truncate text-xs font-semibold uppercase tracking-wider text-slate-600">{region.name}</span>
                        <span className="rounded-full bg-slate-100 px-2 text-[11px] font-semibold text-slate-500">{region.products.length}</span>
                        {region.path && (
                          <Link
                            href={region.path}
                            target="_blank"
                            aria-label={`View ${region.name} on the site`}
                            className="ml-auto inline-flex shrink-0 items-center gap-1 text-xs font-medium text-slate-400 transition-colors hover:text-teal-600"
                          >
                            <span className="hidden sm:inline">Region filter</span> <ExternalLink className="h-3 w-3" />
                          </Link>
                        )}
                      </div>
                      {region.products.map((product) => <EntryRow key={product.id} entry={product} icon={Mountain} />)}
                    </div>
                  ))}
                </Branch>
              )}
            </div>
          );
        })}
      </Section>

      {/* Blog */}
      <Section
        icon={Newspaper}
        title="Blog"
        description="Every post, newest first, then the author pages."
        count={posts.length}
      >
        {posts.length === 0 && <EmptyRow text={empty ?? "No blog posts yet."} />}
        {posts.map((post) => <EntryRow key={post.id} entry={post} icon={Newspaper} />)}
        {authors.length > 0 && (
          <>
            <div className="flex items-center gap-2 bg-slate-50/50 px-4 py-2">
              <UserRound className="h-3.5 w-3.5 text-teal-600" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">Authors</span>
              <span className="rounded-full bg-slate-100 px-2 text-[11px] font-semibold text-slate-500">{authors.length}</span>
            </div>
            {authors.map((author) => <EntryRow key={author.id} entry={author} icon={UserRound} />)}
          </>
        )}
      </Section>
    </>
  );
}

function Section({
  icon: Icon,
  title,
  description,
  count,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  count: number;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className="flex items-center gap-3 border-b border-slate-100 bg-slate-50/50 px-4 py-3.5">
        <div className="rounded-lg bg-teal-50 p-2">
          <Icon className="h-4 w-4 text-teal-600" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
          <p className="text-xs text-slate-500">{description}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">{count}</span>
      </header>
      <div className="divide-y divide-slate-100">{children}</div>
    </section>
  );
}

/** Rows nested under the one above, on a tree line. */
function Branch({ children }: { children: ReactNode }) {
  return <div className="ml-7 divide-y divide-slate-100 border-l border-slate-200 sm:ml-9">{children}</div>;
}

function EmptyRow({ text }: { text: string }) {
  return <p className="px-4 py-6 text-center text-sm text-slate-400">{text}</p>;
}

function EntryRow({ entry, icon: Icon, lead }: { entry: SitemapEntry; icon: LucideIcon; lead?: ReactNode }) {
  const state = STATE_STYLES[entry.state];
  // Drafts answer 404 to visitors; an unlisted page still opens, and shows why it's unlisted.
  const viewable = entry.path && (entry.state === "live" || entry.state === "unlisted");

  return (
    <div className="flex flex-col gap-2 px-4 py-3 transition-colors hover:bg-slate-50/50 sm:flex-row sm:items-center sm:gap-4">
      <div className="flex min-w-0 flex-1 items-start gap-2.5">
        {lead}
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100">
          <Icon className="h-4 w-4 text-slate-500" />
        </div>
        <div className="min-w-0">
          <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
            <span className="font-medium text-slate-900">{entry.title}</span>
            {entry.meta && <span className="text-xs text-slate-400">{entry.meta}</span>}
          </p>
          {entry.path ? (
            <code className="mt-0.5 block truncate text-xs text-slate-500">{entry.path}</code>
          ) : (
            <span className="mt-0.5 block text-xs text-slate-400">No page of its own</span>
          )}
          {entry.note && <p className={`mt-1 text-xs ${state.note}`}>{entry.note}</p>}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3 pl-[2.625rem] sm:pl-0">
        <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${state.badge}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${state.dot}`} />
          {state.label}
        </span>
        <span className="hidden w-24 text-right text-xs text-slate-400 lg:inline">
          {entry.updatedAt ? formatDateShort(entry.updatedAt) : ""}
        </span>
        <div className="flex items-center gap-1">
          {viewable ? (
            <Link
              href={entry.path!}
              target="_blank"
              aria-label={`View ${entry.title}`}
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-blue-600"
            >
              <ExternalLink className="h-4 w-4" />
            </Link>
          ) : (
            <span className="w-7" aria-hidden="true" />
          )}
          <Link
            href={entry.editHref}
            aria-label={`Edit ${entry.title}`}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-teal-600"
          >
            <Pencil className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
