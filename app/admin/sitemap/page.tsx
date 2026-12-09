import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { FileCode2, FileText, FolderKanban, Globe, Newspaper } from "lucide-react";
import { allEntries, buildSiteTree } from "@/lib/sitemap-tree";
import { SitemapExplorer } from "./client";

export default async function AdminSitemapPage() {
  const [pages, categories, treks, posts, teamMembers, authors] = await Promise.all([
    prisma.page.findMany({
      select: { id: true, title: true, slug: true, status: true, updatedAt: true },
    }),
    prisma.category.findMany({
      orderBy: { sort: "asc" },
      select: {
        id: true, name: true, slug: true, status: true, updatedAt: true,
        regions: { select: { id: true, name: true, sortOrder: true } },
      },
    }),
    prisma.trek.findMany({
      select: {
        id: true, title: true, slug: true, status: true, duration: true,
        categoryId: true, regionId: true, region: true, updatedAt: true,
      },
    }),
    prisma.blogPost.findMany({
      select: { id: true, title: true, slug: true, status: true, author: true, publishedDate: true, updatedAt: true },
    }),
    prisma.teamMember.findMany({
      select: { id: true, name: true, slug: true, status: true, updatedAt: true },
    }),
    prisma.author.findMany({
      select: {
        id: true, name: true, slug: true, updatedAt: true,
        _count: { select: { blogPosts: { where: { status: "published" } } } },
      },
    }),
  ]);

  const tree = buildSiteTree({
    pages,
    categories,
    treks,
    posts,
    teamMembers,
    authors: authors.map(({ _count, ...author }) => ({ ...author, publishedPosts: _count.blogPosts })),
  });
  const entries = allEntries(tree);
  const productCount = tree.categories.reduce(
    (sum, group) => sum + group.regions.reduce((n, region) => n + region.products.length, 0),
    0
  );

  const stats = [
    { label: "Live Pages", value: `${entries.filter((e) => e.state === "live").length} / ${entries.length}`, icon: Globe, color: "bg-emerald-50 text-emerald-600" },
    { label: "Static Pages", value: tree.staticPages.length, icon: FileText, color: "bg-teal-50 text-teal-600" },
    { label: `Products in ${tree.categories.filter((g) => g.entry.path).length} Categories`, value: productCount, icon: FolderKanban, color: "bg-blue-50 text-blue-600" },
    { label: "Blog Posts", value: tree.posts.length, icon: Newspaper, color: "bg-amber-50 text-amber-600" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Sitemap</h1>
          <p className="mt-1 text-sm text-slate-500">
            Every page on the site, grouped the way visitors find it.
          </p>
        </div>
        <Link
          href="/sitemap.xml"
          target="_blank"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition-all hover:bg-slate-50 hover:text-teal-600"
        >
          <FileCode2 className="h-4 w-4" /> sitemap.xml
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`rounded-lg p-2 ${s.color}`}><s.icon className="h-4 w-4" /></div>
              <div>
                <p className="text-lg font-bold text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <SitemapExplorer tree={tree} />
    </div>
  );
}
