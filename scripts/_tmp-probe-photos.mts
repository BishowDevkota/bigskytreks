import "dotenv/config";
import { prisma } from "../lib/prisma";
const rows = await prisma.trekGalleryImage.findMany({ select: { imageId: true, alt: true, caption: true, trek: { select: { slug: true } } } });
const by = new Map<string, { alt: string | null; caption: string | null; n: number; slug: string }>();
for (const r of rows) { const e = by.get(r.imageId); if (e) e.n++; else by.set(r.imageId, { alt: r.alt, caption: r.caption, n: 1, slug: r.trek.slug }); }
const heroes = await prisma.trek.findMany({ select: { heroImage: true, slug: true } });
console.log("distinct gallery", by.size);
const prefixes = new Map<string, number>();
for (const id of by.keys()) { const pre = id.split("/").slice(0, 2).join("/"); prefixes.set(pre, (prefixes.get(pre) ?? 0) + 1); }
console.log([...prefixes].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${v}\t${k}`).join("\n"));
const want = process.argv[2];
if (want) for (const [id, e] of by) if (id.includes(want) || e.slug.includes(want)) console.log(id, "|", e.slug, "|", e.alt, "|", e.caption);
await prisma.$disconnect();
