/**
 * Create the "Climbing" category, its five height-band regions, and the 83
 * climbs in scripts/climbing/catalog.ts.
 *
 * A slug that already exists in the database is skipped untouched, so the
 * script only adds; `--sync` updates the climbs it created earlier in place
 * (copy, itinerary, prices, FAQs) and keeps their id, status, hero and gallery.
 * Every climb gets a hero and gallery from photos already on the site, its
 * band's neighbours as similar trips, and the listing shows them in catalog
 * order (the category page sorts newest first, so createdAt is staggered).
 *
 *   npx tsx scripts/create-climbing.mts                      # dry run
 *   npx tsx scripts/create-climbing.mts --apply [--publish] [<slug> ...]
 *   npx tsx scripts/create-climbing.mts --sync --apply [<slug> ...]
 */
import "dotenv/config";
import { prisma } from "../lib/prisma";
import {
  buildAddons, buildCustomSections, buildExclusions, buildInclusions, buildPricingTiers, buildSectionData,
  buildSectionOrder,
} from "./climbing/build";
import { BAND_ORDER, CATALOG, adapt, allText, type Published } from "./climbing/catalog";
import { photosFor } from "./climbing/photos";
import type { Climb } from "./climbing/types";

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const PUBLISH = args.includes("--publish");
const SYNC = args.includes("--sync");
const only = new Set(args.filter((a) => !a.startsWith("--")));

const CATEGORY = {
  name: "Climbing",
  slug: "climbing",
  icon: "🧗",
  description: "Trekking peaks and Himalayan expeditions — from Pokalde and Island Peak to Everest, K2 and the combined trek-and-climb programmes.",
  metaTitle: "Peak Climbing & Expeditions – Nepal, Tibet and the Karakoram",
  metaDescription:
    "Climb with Big Sky Treks: peaks below 6,000 m, 6,000 m trekking peaks such as Island and Mera, 7,000 m expeditions, the 8,000 m giants from Everest to K2, and combined trek-and-climb programmes.",
  sort: 4,
};

const MAX_GROUP_SIZE = 12;
const MIN_DAY_WORDS = 60;
const WEEKDAYS = new Set(["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]);
const DIFFICULTIES = new Set(["moderate", "challenging", "difficult", "extreme"]);
const BOUNDS = {
  nepal: { lat: [26, 30.6], lng: [80, 88.3] },
  tibet: { lat: [26.5, 31.5], lng: [84, 88] },
  pakistan: { lat: [33, 36.5], lng: [72.5, 77] },
} as const;
/** What the published copy must never say again. */
const LEFTOVER = /Green Compass|our departures|our clients|our climbers|our returning|turned (?:climbers )?away|percent on our|of any peak we run/i;

function validate(p: Published, errors: string[]) {
  const t = p.climb;
  const c = t.content;
  const at = `[${p.slug}]`;
  if (!DIFFICULTIES.has(t.difficulty)) errors.push(`${at} bad difficulty "${t.difficulty}"`);
  if (c.highlights.length !== 5) errors.push(`${at} expected 5 highlights, got ${c.highlights.length}`);
  if (c.sections.length !== 5) errors.push(`${at} expected 5 detail sections, got ${c.sections.length}`);
  if (c.faqs.length !== 10) errors.push(`${at} expected 10 FAQs, got ${c.faqs.length}`);
  if (!WEEKDAYS.has(c.fixedDepartureDay)) errors.push(`${at} bad fixedDepartureDay "${c.fixedDepartureDay}"`);
  if ((c.overview.match(/<p>/g) ?? []).length !== 2) errors.push(`${at} overview must be exactly 2 paragraphs`);
  if (t.days.length < 8) errors.push(`${at} only ${t.days.length} days`);
  if (!/^Arrival in (Nepal|Pakistan)/.test(t.days[0]?.title ?? "")) errors.push(`${at} day 1 is not an arrival day`);
  if (!/^Departure from (Nepal|Pakistan)/.test(t.days.at(-1)?.title ?? "")) errors.push(`${at} last day is not a departure day`);

  const faqSeen = new Set<string>();
  for (const f of c.faqs) {
    if (faqSeen.has(f.question)) errors.push(`${at} duplicate FAQ "${f.question}"`);
    faqSeen.add(f.question);
    if (!f.answer.trim()) errors.push(`${at} empty FAQ answer "${f.question}"`);
  }

  const n = String(t.days.length);
  for (const [field, text] of [["itineraryDescription", c.itineraryDescription], ["meta.title", c.meta.title], ["meta.description", c.meta.description]] as const) {
    const q = text.match(/(\d+)[- ]day/i) ?? text.match(/[—–] (\d+) Days/);
    if (q && q[1] !== n) errors.push(`${at} ${field} says ${q[1]} days, itinerary has ${n}`);
  }
  if (c.meta.title.length > 70) errors.push(`${at} meta title is ${c.meta.title.length} characters`);

  const box = BOUNDS[t.country ?? "nepal"];
  let highest = 0;
  for (const [i, d] of t.days.entries()) {
    const dn = `${at} day ${i + 1}`;
    if (!d?.title || !d.html) { errors.push(`${dn} missing title or description`); continue; }
    if (!Number.isFinite(d.lat) || !Number.isFinite(d.lng)) errors.push(`${dn} missing coordinates`);
    if (d.lat < box.lat[0] || d.lat > box.lat[1] || d.lng < box.lng[0] || d.lng > box.lng[1]) errors.push(`${dn} coordinates outside ${t.country ?? "nepal"}`);
    const words = d.html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
    if (words < MIN_DAY_WORDS) errors.push(`${dn} description is thin (${words} words): ${d.title}`);
    const m = d.elevation.match(/([\d,]+)\s*m/);
    if (m) highest = Math.max(highest, Number(m[1].replace(/,/g, "")));
  }
  if (highest > t.maxAltitude) errors.push(`${at} a day reaches ${highest} m, above maxAltitude ${t.maxAltitude} m`);
  for (const text of allText(t)) {
    const hit = text.match(LEFTOVER);
    if (hit) errors.push(`${at} leftover claim "${hit[0]}": …${text.slice(Math.max(0, hit.index! - 60), hit.index! + 60)}…`);
  }
}

function trekData(p: Published, categoryId: string, regionId: string) {
  const t: Climb = p.climb;
  const c = t.content;
  return {
    title: p.title,
    subtitle: p.area,
    categoryId,
    regionId,
    region: p.band.name,
    price: t.price,
    duration: t.days.length,
    difficulty: t.difficulty,
    maxGroupSize: MAX_GROUP_SIZE,
    maxAltitude: t.maxAltitude,
    bestTime: c.bestTime,
    overview: c.overview,
    inclusions: buildInclusions(t),
    exclusions: buildExclusions(t),
    customSections: JSON.stringify(buildCustomSections(c)),
    sectionData: JSON.stringify(buildSectionData(t)),
    sectionOrder: JSON.stringify(buildSectionOrder(c)),
    addons: JSON.stringify(buildAddons(t)),
    fixedDepartureDays: JSON.stringify([c.fixedDepartureDay]),
    waypoints: JSON.stringify(
      t.days.map((d, i) => ({ lng: d.lng, lat: d.lat, label: d.accommodation, description: d.placeDescription, dayNumber: i + 1 })),
    ),
    centerLng: t.center[0],
    centerLat: t.center[1],
    zoom: t.zoom,
    pitch: 45,
    metaTitle: c.meta.title,
    metaDescription: c.meta.description,
    keywords: c.meta.keywords,
    tags: c.meta.tags,
  };
}

const children = (t: Climb) => ({
  itinerary: t.days.map((d, i) => ({
    dayNumber: i + 1,
    title: d.title,
    description: d.html,
    elevation: d.elevation,
    accommodation: d.accommodation,
    placeDescription: d.placeDescription,
  })),
  pricingTiers: buildPricingTiers(t.price),
  faqs: t.content.faqs.map((f) => ({ question: f.question, answer: f.answer })),
});

async function main() {
  const published = CATALOG.map(adapt);
  const wanted = published.filter((p) => !only.size || only.has(p.slug));

  const errors: string[] = [];
  const seen = new Set<string>();
  for (const p of published) {
    if (seen.has(p.slug)) errors.push(`[${p.slug}] duplicate slug in the catalog`);
    seen.add(p.slug);
  }
  for (const p of wanted) validate(p, errors);
  for (const s of only) if (!seen.has(s)) errors.push(`unknown slug "${s}"`);
  if (errors.length) {
    console.error(`Definition errors (${errors.length}):\n` + errors.map((e) => "  - " + e).join("\n"));
    process.exitCode = 1;
    return;
  }

  const clashes = await prisma.trek.findMany({
    where: { slug: { in: [...seen] }, OR: [{ category: { slug: { not: CATEGORY.slug } } }, { categoryId: null }] },
    select: { slug: true, category: { select: { slug: true } } },
  });
  for (const c of clashes) console.error(`Slug clash: "${c.slug}" already belongs to /${c.category?.slug ?? "(no category)"}`);
  if (clashes.length) {
    process.exitCode = 1;
    return;
  }

  // Every photo must already be on a page, which proves it is in Cloudinary.
  const gallery = new Map(published.map((p, i) => [p.slug, photosFor(p.photos, i)]));
  const photoIds = [...new Set([...gallery.values()].flat().map((g) => g.id))];
  const known = new Set([
    ...(await prisma.trekGalleryImage.findMany({ where: { imageId: { in: photoIds } }, select: { imageId: true } })).map((r) => r.imageId),
    ...(await prisma.trek.findMany({ where: { heroImage: { in: photoIds } }, select: { heroImage: true } })).map((r) => r.heroImage),
  ]);
  const missing = photoIds.filter((id) => !known.has(id));
  if (missing.length) {
    console.error(`Photos not found on any existing page:\n  ${missing.join("\n  ")}`);
    process.exitCode = 1;
    return;
  }

  const existing = new Map(
    (await prisma.trek.findMany({ where: { slug: { in: [...seen] } }, select: { slug: true, id: true } })).map((r) => [r.slug, r.id]),
  );

  for (const band of BAND_ORDER) {
    const list = wanted.filter((p) => p.band === band);
    console.log(`\n${band.name} — ${list.length} climb(s)`);
    for (const p of list) {
      const t = p.climb;
      const state = existing.has(p.slug) ? (SYNC ? "SYNC  " : "SKIP  ") : "CREATE";
      console.log(
        `  ${state} ${p.slug}\n          ${p.title} · ${p.area} · ${t.days.length} days · ${t.difficulty} · ${t.grade} · ` +
          `${t.maxAltitude} m · from $${t.price} · ${gallery.get(p.slug)!.length} photos`,
      );
    }
  }
  const toCreate = wanted.filter((p) => !existing.has(p.slug));
  const toSync = SYNC ? wanted.filter((p) => existing.has(p.slug)) : [];
  if (!APPLY) {
    console.log(`\nDry run — ${toCreate.length} to create${SYNC ? `, ${toSync.length} to sync` : ""}. Re-run with --apply.`);
    return;
  }

  // ── Category and regions ──
  let category = await prisma.category.findUnique({ where: { slug: CATEGORY.slug } });
  if (!category) {
    category = await prisma.category.create({ data: { ...CATEGORY, status: "published" } });
    console.log(`\ncreated category /${CATEGORY.slug}`);
  }
  const regionIds = new Map<string, string>();
  for (const [i, band] of BAND_ORDER.entries()) {
    const row = await prisma.categoryRegion.upsert({
      where: { slug_categoryId: { slug: band.slug, categoryId: category.id } },
      update: { name: band.name, sortOrder: i },
      create: { name: band.name, slug: band.slug, categoryId: category.id, sortOrder: i },
    });
    regionIds.set(band.slug, row.id);
  }

  // The listing sorts newest first, so the first climb in the catalog gets the latest timestamp.
  const base = Date.now();
  const createdAt = (p: Published) => new Date(base - published.indexOf(p) * 60_000);

  for (const p of toCreate) {
    const photos = gallery.get(p.slug)!;
    const kids = children(p.climb);
    await prisma.trek.create({
      data: {
        ...trekData(p, category.id, regionIds.get(p.band.slug)!),
        slug: p.slug,
        heroImage: photos[0].id,
        customStartDates: JSON.stringify([]),
        createdAt: createdAt(p),
        status: PUBLISH ? "published" : "draft",
        ...(PUBLISH ? { publishedAt: new Date() } : {}),
        itinerary: { create: kids.itinerary },
        pricingTiers: { create: kids.pricingTiers },
        faqs: { create: kids.faqs },
        galleryImages: { create: photos.map(({ id, alt, caption }) => ({ imageId: id, alt, caption })) },
      },
    });
    console.log(`  created ${p.slug}`);
  }

  for (const p of toSync) {
    const id = existing.get(p.slug)!;
    const kids = children(p.climb);
    await prisma.$transaction([
      prisma.itineraryDay.deleteMany({ where: { trekId: id } }),
      prisma.pricingTier.deleteMany({ where: { trekId: id } }),
      prisma.trekFaq.deleteMany({ where: { trekId: id } }),
      prisma.trek.update({
        where: { id },
        data: {
          ...trekData(p, category.id, regionIds.get(p.band.slug)!),
          itinerary: { create: kids.itinerary },
          pricingTiers: { create: kids.pricingTiers },
          faqs: { create: kids.faqs },
        },
      }),
    ]);
    console.log(`  synced ${p.slug}`);
  }

  // Similar trips: the neighbours in the same band and mountain group first, then the band.
  const ids = new Map(
    (await prisma.trek.findMany({ where: { categoryId: category.id }, select: { slug: true, id: true } })).map((r) => [r.slug, r.id]),
  );
  for (const p of [...toCreate, ...toSync]) {
    const sameArea = published.filter((q) => q !== p && q.band === p.band && q.area === p.area);
    const sameBand = published.filter((q) => q !== p && q.band === p.band && q.area !== p.area);
    const similar = [...sameArea, ...sameBand].map((q) => ids.get(q.slug)).filter((x): x is string => !!x).slice(0, 4);
    await prisma.trek.update({ where: { slug: p.slug }, data: { similarTrekIds: JSON.stringify(similar) } });
  }

  // The mega menu shows only the climbs picked for it, grouped by band.
  const settings = await prisma.siteSetting.findUnique({ where: { id: "site-settings" }, select: { categoryDropdownTreks: true } });
  if (settings) {
    const picks = JSON.parse(settings.categoryDropdownTreks || "{}") as Record<string, string[]>;
    const menu = published.filter((p) => p.menu).map((p) => ids.get(p.slug)).filter((x): x is string => !!x);
    const current = picks[CATEGORY.slug] ?? [];
    const merged = [...current, ...menu.filter((m) => !current.includes(m))];
    if (merged.length !== current.length) {
      picks[CATEGORY.slug] = merged;
      await prisma.siteSetting.update({ where: { id: "site-settings" }, data: { categoryDropdownTreks: JSON.stringify(picks) } });
      console.log(`  ${merged.length} climbs in the /${CATEGORY.slug} mega menu`);
    }
  }

  console.log(
    `\nCreated ${toCreate.length}${SYNC ? `, synced ${toSync.length}` : ""} climb(s)${toCreate.length ? ` as ${PUBLISH ? "published" : "drafts"}` : ""}.` +
      " Run `npm run cache:reset`, then revalidate the layout tags and /climbing.",
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
