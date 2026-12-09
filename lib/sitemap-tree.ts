/**
 * The admin Sitemap page (app/admin/sitemap): every page of the public site,
 * grouped the way visitors reach it — the fixed pages and those made under
 * Pages, the products by category and then region, and the blog.
 *
 * Each entry says whether it is live and, when it isn't, why. The rules
 * follow the routes: a published product, post or page is live at its own
 * address unless something else answers that address first.
 *
 * Pure functions only: the admin page loads the rows and the tests feed them in.
 */

import { formatNepalDateTime } from "@/lib/blog-schedule";

/** Slugs a page made under Pages can't take: real routes answer them first. */
export const RESERVED_PAGE_SLUGS = new Set([
  "about", "contact", "blog", "search", "admin", "dashboard", "api", "author", "book", "payment",
]);

/**
 * live: public at its address. draft, scheduled, archived: not public yet.
 * unlisted: published, but visitors can't reach it at its own address, or it
 * is left out of /sitemap.xml — `note` says which.
 */
export type EntryState = "live" | "draft" | "scheduled" | "archived" | "unlisted";

export interface SitemapEntry {
  id: string;
  title: string;
  /** Public path, or null for something with no page of its own. */
  path: string | null;
  /** Where the admin edits it. */
  editHref: string;
  state: EntryState;
  note?: string;
  /** A short detail shown beside the title: a duration, an author. */
  meta?: string;
  updatedAt?: string;
  /** Pages under this one, such as the team bios under About. */
  children?: SitemapEntry[];
}

export interface RegionGroup {
  id: string;
  name: string;
  /** The category page filtered to this region, when it has a live product. */
  path: string | null;
  products: SitemapEntry[];
}

export interface CategoryGroup {
  /** The category's own listing page. */
  entry: SitemapEntry;
  regions: RegionGroup[];
}

export interface SiteTree {
  staticPages: SitemapEntry[];
  categories: CategoryGroup[];
  posts: SitemapEntry[];
  authors: SitemapEntry[];
}

type Stamp = Date | string;

interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  status: string;
  updatedAt: Stamp;
  regions: { id: string; name: string; sortOrder: number }[];
}

interface TrekRow {
  id: string;
  title: string;
  slug: string;
  status: string;
  duration: number;
  categoryId: string | null;
  regionId: string | null;
  /** The region's name as the category page filters on it. */
  region: string | null;
  updatedAt: Stamp;
}

/** The rows the tree is built from, as the admin page selects them. */
export interface SiteTreeSource {
  pages: { id: string; title: string; slug: string; status: string; updatedAt: Stamp }[];
  categories: CategoryRow[];
  treks: TrekRow[];
  posts: { id: string; title: string; slug: string; status: string; author: string; publishedDate: Stamp; updatedAt: Stamp }[];
  teamMembers: { id: string; name: string; slug: string; status: string; updatedAt: Stamp }[];
  authors: { id: string; name: string; slug: string; updatedAt: Stamp; publishedPosts: number }[];
}

const PAGE_MANAGER = "/admin/page-manager";
/** Products with no region of their own, listed last in their category. */
const NO_REGION = "none";

export function buildSiteTree(source: SiteTreeSource): SiteTree {
  return {
    staticPages: staticPages(source),
    categories: categoryGroups(source),
    posts: [...source.posts]
      .sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime())
      .map((post) => {
        const entry: SitemapEntry = {
          id: post.id,
          title: post.title,
          path: `/blog/${post.slug}`,
          editHref: `/admin/blog/${post.id}`,
          state: stateOf(post.status),
          meta: post.author,
          updatedAt: iso(post.updatedAt),
        };
        return entry.state === "scheduled" ? { ...entry, note: `Goes live ${formatNepalDateTime(post.publishedDate)}` } : entry;
      }),
    authors: [...source.authors].sort(byName).map((author) => ({
      id: author.id,
      title: author.name,
      path: `/author/${author.slug}`,
      editHref: `/admin/authors/${author.id}`,
      // An author page with no articles is left out of /sitemap.xml.
      ...(author.publishedPosts > 0
        ? { state: "live" as const }
        : { state: "unlisted" as const, note: "Left out of sitemap.xml until they have a published post" }),
      meta: `${author.publishedPosts} ${author.publishedPosts === 1 ? "post" : "posts"}`,
      updatedAt: iso(author.updatedAt),
    })),
  };
}

/** Every entry in the tree, nested ones included. */
export function allEntries(tree: SiteTree): SitemapEntry[] {
  const withChildren = (entry: SitemapEntry): SitemapEntry[] => [entry, ...(entry.children ?? [])];
  return [
    ...tree.staticPages.flatMap(withChildren),
    ...tree.categories.flatMap((group) => [
      // The stand-in group for products without a category isn't a page.
      ...(group.entry.path ? [group.entry] : []),
      ...group.regions.flatMap((region) => region.products),
    ]),
    ...tree.posts,
    ...tree.authors,
  ];
}

/** Home, About (with the team bios), Blog and Contact, then the pages made under Pages. */
function staticPages(source: SiteTreeSource): SitemapEntry[] {
  // The category route answers a category's slug whatever its status.
  const categorySlugs = new Set(source.categories.map((category) => category.slug));
  const fixed = (id: string, title: string, path: string, children: SitemapEntry[] = []): SitemapEntry => ({
    id,
    title,
    path,
    editHref: `${PAGE_MANAGER}?tab=${id}`,
    state: "live",
    ...(children.length > 0 && { children }),
  });

  const team = [...source.teamMembers].sort(byName).map((member) => ({
    id: member.id,
    title: member.name,
    path: `/about/team/${member.slug}`,
    editHref: `${PAGE_MANAGER}?tab=about`,
    state: stateOf(member.status),
    updatedAt: iso(member.updatedAt),
  }));

  const pages = [...source.pages].sort(byTitle).map((page): SitemapEntry => {
    const entry: SitemapEntry = {
      id: page.id,
      title: page.title,
      path: `/${page.slug}`,
      editHref: `/admin/pages/${page.id}`,
      state: stateOf(page.status),
      updatedAt: iso(page.updatedAt),
    };
    const takenBy = RESERVED_PAGE_SLUGS.has(page.slug) ? "a built-in page" : categorySlugs.has(page.slug) ? "a category" : null;
    if (entry.state !== "live" || !takenBy) return entry;
    return { ...entry, state: "unlisted", note: `/${page.slug} opens ${takenBy}, not this page — change its slug` };
  });

  return [
    fixed("home", "Home", "/"),
    fixed("about", "About Us", "/about", team),
    fixed("blog", "Blog", "/blog"),
    fixed("contact", "Contact", "/contact"),
    ...pages,
  ];
}

/** Each category's products by region, then any products without a category. */
function categoryGroups(source: SiteTreeSource): CategoryGroup[] {
  const known = new Set(source.categories.map((category) => category.id));
  const treksIn = (categoryId: string | null) =>
    source.treks.filter((trek) => (trek.categoryId && known.has(trek.categoryId) ? trek.categoryId : null) === categoryId);

  const groups: CategoryGroup[] = source.categories.map((category) => ({
    entry: {
      id: category.id,
      title: category.name,
      path: `/${category.slug}`,
      editHref: `/admin/categories/${category.id}`,
      state: stateOf(category.status),
      updatedAt: iso(category.updatedAt),
    },
    regions: regionGroups(category, treksIn(category.id)),
  }));

  const loose = treksIn(null);
  if (loose.length > 0) {
    groups.push({
      entry: {
        id: "uncategorized",
        title: "No category",
        path: null,
        editHref: "/admin/treks",
        state: "unlisted",
        note: "A product's page lives under its category, so these have none until they're given one",
      },
      regions: regionGroups(null, loose),
    });
  }
  return groups;
}

/**
 * A category's products by region, in the category's region order (as the
 * site menu has them). A product is placed by its region; one from before
 * regions were set up per category is matched to one by name, or grouped
 * under its own region text. Products with no region come last.
 */
function regionGroups(category: CategoryRow | null, treks: TrekRow[]): RegionGroup[] {
  const defined = [...(category?.regions ?? [])].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));
  const groups = new Map<string, RegionGroup>();

  for (const trek of [...treks].sort(byTitle)) {
    const text = trek.region?.trim() || null;
    const region =
      defined.find((r) => r.id === trek.regionId) ??
      (text ? defined.find((r) => r.name.toLowerCase() === text.toLowerCase()) : undefined);
    const id = region?.id ?? (text ? `text:${text.toLowerCase()}` : NO_REGION);

    let group = groups.get(id);
    if (!group) {
      group = { id, name: region?.name ?? text ?? "No region", path: null, products: [] };
      groups.set(id, group);
    }
    const product = productEntry(trek, category);
    group.products.push(product);
    // The category page's region filter matches a product's region text exactly.
    if (!group.path && category && trek.region && product.state === "live") {
      group.path = `/${category.slug}?region=${encodeURIComponent(trek.region)}`;
    }
  }

  const rank = (group: RegionGroup) => {
    if (group.id === NO_REGION) return Infinity;
    const index = defined.findIndex((r) => r.id === group.id);
    return index === -1 ? defined.length : index;
  };
  return [...groups.values()].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}

function productEntry(trek: TrekRow, category: CategoryRow | null): SitemapEntry {
  const entry: SitemapEntry = {
    id: trek.id,
    title: trek.title,
    path: category ? `/${category.slug}/${trek.slug}` : null,
    editHref: `/admin/treks/${trek.id}`,
    state: stateOf(trek.status),
    meta: `${trek.duration} ${trek.duration === 1 ? "day" : "days"}`,
    updatedAt: iso(trek.updatedAt),
  };
  if (category || entry.state !== "live") return entry;
  return { ...entry, state: "unlisted", note: "No category, so it has no page on the site" };
}

/** Published is live; anything else is shown as it is. */
function stateOf(status: string): EntryState {
  if (status === "published") return "live";
  if (status === "scheduled" || status === "archived") return status;
  return "draft";
}

function iso(stamp: Stamp): string {
  return new Date(stamp).toISOString();
}

function byTitle(a: { title: string }, b: { title: string }) {
  return a.title.localeCompare(b.title);
}

function byName(a: { name: string }, b: { name: string }) {
  return a.name.localeCompare(b.name);
}
