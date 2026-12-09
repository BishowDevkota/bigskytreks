import { describe, it, expect } from "vitest";
import { allEntries, buildSiteTree, type SiteTreeSource } from "@/lib/sitemap-tree";

const at = "2026-10-01T00:00:00.000Z";

const source = (extra: Partial<SiteTreeSource> = {}): SiteTreeSource => ({
  pages: [],
  categories: [],
  treks: [],
  posts: [],
  teamMembers: [],
  authors: [],
  ...extra,
});

const category = (extra: Partial<SiteTreeSource["categories"][number]> = {}) => ({
  id: "c-treks",
  name: "Trekking",
  slug: "treks",
  status: "published",
  updatedAt: at,
  regions: [
    { id: "r-annapurna", name: "Annapurna", sortOrder: 1 },
    { id: "r-everest", name: "Everest", sortOrder: 0 },
  ],
  ...extra,
});

const trek = (extra: Partial<SiteTreeSource["treks"][number]> = {}) => ({
  id: "t1",
  title: "Everest Base Camp",
  slug: "everest-base-camp",
  status: "published",
  duration: 14,
  categoryId: "c-treks",
  regionId: "r-everest",
  region: "Everest",
  updatedAt: at,
  ...extra,
});

describe("static pages", () => {
  it("lists Home, About, Blog and Contact first, each editing its Page Manager tab", () => {
    const { staticPages } = buildSiteTree(source());
    expect(staticPages.map((p) => [p.path, p.editHref])).toEqual([
      ["/", "/admin/page-manager?tab=home"],
      ["/about", "/admin/page-manager?tab=about"],
      ["/blog", "/admin/page-manager?tab=blog"],
      ["/contact", "/admin/page-manager?tab=contact"],
    ]);
  });

  it("puts team bios under About", () => {
    const { staticPages } = buildSiteTree(
      source({ teamMembers: [{ id: "m1", name: "Pasang", slug: "pasang", status: "published", updatedAt: at }] })
    );
    const about = staticPages.find((p) => p.path === "/about");
    expect(about?.children?.map((c) => [c.path, c.state])).toEqual([["/about/team/pasang", "live"]]);
  });

  it("follows pages made under Pages, and flags a slug another route answers first", () => {
    const { staticPages } = buildSiteTree(
      source({
        categories: [category({ status: "draft" })],
        pages: [
          { id: "p1", title: "Privacy Policy", slug: "privacy", status: "published", updatedAt: at },
          { id: "p2", title: "Treks Page", slug: "treks", status: "published", updatedAt: at },
          { id: "p3", title: "Old About", slug: "about", status: "published", updatedAt: at },
          { id: "p4", title: "Terms", slug: "terms", status: "draft", updatedAt: at },
        ],
      })
    );
    const pages = staticPages.slice(4);
    expect(pages.map((p) => [p.title, p.path, p.state])).toEqual([
      ["Old About", "/about", "unlisted"],
      ["Privacy Policy", "/privacy", "live"],
      ["Terms", "/terms", "draft"],
      ["Treks Page", "/treks", "unlisted"],
    ]);
    expect(pages[0].note).toMatch(/built-in page/);
    // A category answers its slug even while it is a draft.
    expect(pages[3].note).toMatch(/a category/);
    expect(pages[1].editHref).toBe("/admin/pages/p1");
  });
});

describe("products", () => {
  it("groups each category's products by region, in the category's region order", () => {
    const { categories } = buildSiteTree(
      source({
        categories: [category()],
        treks: [
          trek({ id: "t1", title: "Annapurna Circuit", slug: "annapurna-circuit", regionId: "r-annapurna", region: "Annapurna" }),
          trek({ id: "t2", title: "Gokyo Lakes", slug: "gokyo", regionId: "r-everest", region: "Everest" }),
          trek({ id: "t3", title: "Everest Base Camp", slug: "ebc", regionId: "r-everest", region: "Everest" }),
        ],
      })
    );
    const [group] = categories;
    expect(group.entry.path).toBe("/treks");
    expect(group.regions.map((r) => [r.name, r.products.map((p) => p.title)])).toEqual([
      ["Everest", ["Everest Base Camp", "Gokyo Lakes"]],
      ["Annapurna", ["Annapurna Circuit"]],
    ]);
    expect(group.regions[0].products[0]).toMatchObject({ path: "/treks/ebc", editHref: "/admin/treks/t3", meta: "14 days" });
    expect(group.regions[0].path).toBe("/treks?region=Everest");
  });

  it("matches a product with only region text by name, else groups it under its text, and puts no region last", () => {
    const { categories } = buildSiteTree(
      source({
        categories: [category()],
        treks: [
          trek({ id: "t1", title: "Langtang Valley", regionId: null, region: "Langtang" }),
          trek({ id: "t2", title: "Poon Hill", regionId: null, region: " annapurna " }),
          trek({ id: "t3", title: "Day Hike", regionId: null, region: null }),
        ],
      })
    );
    expect(categories[0].regions.map((r) => [r.name, r.products.map((p) => p.title)])).toEqual([
      ["Annapurna", ["Poon Hill"]],
      ["Langtang", ["Langtang Valley"]],
      ["No region", ["Day Hike"]],
    ]);
    expect(categories[0].regions[2].path).toBeNull();
  });

  it("links a region's filter only from a live product", () => {
    const { categories } = buildSiteTree(
      source({ categories: [category()], treks: [trek({ status: "draft" })] })
    );
    expect(categories[0].regions[0].path).toBeNull();
    expect(categories[0].regions[0].products[0].state).toBe("draft");
  });

  it("collects products without a category, which have no page", () => {
    const { categories } = buildSiteTree(
      source({ categories: [category()], treks: [trek({ categoryId: null }), trek({ id: "t2", categoryId: "gone" })] })
    );
    const loose = categories[1];
    expect(loose.entry.path).toBeNull();
    expect(loose.regions[0].products.map((p) => [p.path, p.state])).toEqual([
      [null, "unlisted"],
      [null, "unlisted"],
    ]);
  });
});

describe("blog", () => {
  it("lists posts newest first, with a scheduled post's go-live time", () => {
    const { posts } = buildSiteTree(
      source({
        posts: [
          { id: "b1", title: "Old", slug: "old", status: "published", author: "Asha", publishedDate: "2026-01-01T00:00:00Z", updatedAt: at },
          { id: "b2", title: "Soon", slug: "soon", status: "scheduled", author: "Asha", publishedDate: "2026-12-01T03:15:00Z", updatedAt: at },
          { id: "b3", title: "Idea", slug: "idea", status: "draft", author: "Ram", publishedDate: "2026-06-01T00:00:00Z", updatedAt: at },
        ],
      })
    );
    expect(posts.map((p) => [p.title, p.path, p.state])).toEqual([
      ["Soon", "/blog/soon", "scheduled"],
      ["Idea", "/blog/idea", "draft"],
      ["Old", "/blog/old", "live"],
    ]);
    expect(posts[0].note).toMatch(/^Goes live /);
    expect(posts[0].meta).toBe("Asha");
  });

  it("marks an author with no published posts as left out of sitemap.xml", () => {
    const { authors } = buildSiteTree(
      source({
        authors: [
          { id: "a1", name: "Ram", slug: "ram", updatedAt: at, publishedPosts: 0 },
          { id: "a2", name: "Asha", slug: "asha", updatedAt: at, publishedPosts: 1 },
        ],
      })
    );
    expect(authors.map((a) => [a.path, a.state, a.meta])).toEqual([
      ["/author/asha", "live", "1 post"],
      ["/author/ram", "unlisted", "0 posts"],
    ]);
  });
});

describe("allEntries", () => {
  it("counts every page once, team bios and products included, but not the stand-in for uncategorized products", () => {
    const tree = buildSiteTree(
      source({
        categories: [category()],
        treks: [trek(), trek({ id: "t2", categoryId: null })],
        teamMembers: [{ id: "m1", name: "Pasang", slug: "pasang", status: "published", updatedAt: at }],
        posts: [{ id: "b1", title: "Post", slug: "post", status: "published", author: "Asha", publishedDate: at, updatedAt: at }],
      })
    );
    // 4 static + 1 team bio + 1 category + 2 products + 1 post
    expect(allEntries(tree)).toHaveLength(9);
  });
});
