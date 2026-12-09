/**
 * Create multi-day packages (a day-by-day itinerary with overnight stays) from
 * one of these sets:
 *
 *   --set packages (default)  multi-city tours in /tour, "Nepal Tour Packages", from ./tour-packages
 *   --set jungle-safari       Chitwan and Bardia safaris in /activities, from ./jungle-safaris,
 *                             in the regions "Jungle Safari in Chitwan Nepal" and "… in Bardia Nepal"
 *   --set nepal-tours         the multi-city, pilgrim, jeep, holiday, educational and family tours
 *                             in /tour, from ./nepal-tours, one region per group
 *   --set trek-tours          treks combined with Chitwan, Pokhara or Seti rafting, in /tour,
 *                             "Trekking and Tour", from ./trek-tours
 *
 * A region is created if it does not exist yet, after the category's existing
 * regions. A slug that already exists is skipped unless --sync is given, which
 * rewrites every generated field of the existing page (itinerary, copy, FAQs,
 * prices, add-ons, map pins and SEO) but leaves the hero image, gallery and
 * status alone. Admin edits to the rewritten fields are lost.
 *
 *   npx tsx scripts/create-tour-packages.mts [--set X]                     # dry run: validate and print each tour
 *   npx tsx scripts/create-tour-packages.mts [--set X] --compare           # generated fields vs the database
 *   npx tsx scripts/create-tour-packages.mts [--set X] --apply [--publish] [<slug> ...]
 *   npx tsx scripts/create-tour-packages.mts [--set X] --sync [--apply] [<slug> ...]
 *
 * New pages are also added to the category's mega menu so their region shows
 * up there. Afterwards run `npm run cache:reset` and revalidate (see the output).
 */
import "dotenv/config";
import { prisma } from "../lib/prisma";
import { JUNGLE_SAFARIS } from "./jungle-safaris";
import { sectionId } from "./new-treks/content";
import { NEPAL_TOURS } from "./nepal-tours";
import { m, p } from "./new-treks/types";
import { pokharaKathmanduChitwanTour } from "./tour-packages/pokhara-kathmandu-chitwan";
import type { TourPackage } from "./tour-packages/types";
import { REGION as TREK_TOUR_REGION, TREK_TOURS } from "./trek-tours/tours";

type Region = { name: string; slug: string };
type SetConfig = {
  category: string;
  /** For tours that name no region of their own. */
  region: Region;
  tours: TourPackage[];
  /** Category copy rewritten on --apply, so the listing describes what the set adds. */
  categoryCopy?: { description: string; metaDescription: string };
};

const SETS: Record<string, SetConfig> = {
  packages: {
    category: "tour",
    region: { name: "Nepal Tour Packages", slug: "nepal-tour-packages" },
    tours: [pokharaKathmanduChitwanTour],
  },
  "jungle-safari": {
    category: "activities",
    region: { name: "Jungle Safari in Chitwan Nepal", slug: "jungle-safari-in-chitwan-nepal" },
    tours: JUNGLE_SAFARIS,
    categoryCopy: {
      description:
        "Paragliding, bungee jumping, white water rafting, ziplining, mountain biking and more, as day trips from Kathmandu and Pokhara, plus jungle safaris in Chitwan and Bardia national parks.",
      metaDescription:
        "Outdoor activities and jungle safaris with Big Sky Treks: paragliding over Phewa Lake, bungee, rafting, and wildlife safaris in Chitwan and Bardia.",
    },
  },
  "nepal-tours": {
    category: "tour",
    region: { name: "Nepal Tour Packages", slug: "nepal-tour-packages" },
    tours: NEPAL_TOURS,
    categoryCopy: {
      description:
        "Cultural, wildlife and sightseeing tours across Nepal: Kathmandu, Pokhara, Chitwan, Bardiya and Lumbini, plus pilgrim tours, jeep tours to Mustang, Manang and Rara, and complete holiday packages.",
      metaDescription:
        "Nepal tour packages from Big Sky Treks: Kathmandu, Pokhara, Chitwan and Bardiya, pilgrim tours, jeep tours to Mustang and Rara, and family holidays.",
    },
  },
  "trek-tours": {
    category: "tour",
    region: TREK_TOUR_REGION,
    tours: TREK_TOURS,
  },
};
const WEEKDAYS = new Set(["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]);

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const PUBLISH = args.includes("--publish");
const SYNC = args.includes("--sync");
const COMPARE = args.includes("--compare");
const setKey = args.includes("--set") ? args[args.indexOf("--set") + 1] : "packages";
if (!SETS[setKey]) {
  console.error(`Unknown set "${setKey}"; choose ${Object.keys(SETS).join(" | ")}`);
  process.exit(1);
}
const SET = SETS[setKey];
const CATEGORY_SLUG = SET.category;
const TOURS = SET.tours;
const regionOf = (t: TourPackage) => t.region ?? SET.region;
const only = new Set(args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--set"));

const labelled = (items: [string, string][]) =>
  `<ul>${items.map(([k, v]) => `<li><p><strong>${k}:</strong> ${v}</p></li>`).join("")}</ul><p></p>`;

const words = (html: string) => html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;

// ── Builders ────────────────────────────────────────────────────────────────

function buildDays(t: TourPackage) {
  return t.days.map((d, i) => ({
    dayNumber: i + 1,
    title: d.title,
    description: p(...d.paras),
    elevation: m(d.ends.elevation),
    accommodation: d.stay,
    placeDescription: d.ends.placeDescription,
  }));
}

/** The start pin, then one pin per day where it ends; pins at the same spot merge into one marker. */
function buildWaypoints(t: TourPackage) {
  const pin = (s: TourPackage["start"], dayNumber: number) => ({
    lng: s.lng,
    lat: s.lat,
    label: s.label,
    description: s.placeDescription,
    dayNumber,
  });
  return [pin(t.start, 1), ...t.days.map((d, i) => pin(d.ends, i + 1))];
}

function mapCentre(t: TourPackage) {
  const pins = buildWaypoints(t);
  const lats = pins.map((w) => w.lat);
  const lngs = pins.map((w) => w.lng);
  const span = Math.max(Math.max(...lats) - Math.min(...lats), Math.max(...lngs) - Math.min(...lngs));
  return {
    lat: (Math.min(...lats) + Math.max(...lats)) / 2,
    lng: (Math.min(...lngs) + Math.max(...lngs)) / 2,
    zoom: span > 3 ? 6.6 : span > 1.5 ? 7.2 : span > 1 ? 7.5 : span > 0.5 ? 8 : 8.5,
  };
}

/** Trip Highlights, then the facts table if any, then the detail sections. */
function buildCustomSections(t: TourPackage) {
  const all = [
    { heading: "Trip Highlights", content: labelled(t.highlights) },
    ...(t.facts ? [{ heading: t.facts.heading, content: labelled(t.facts.rows) }] : []),
    ...t.sections.map((s) => ({ heading: s.heading, content: p(...s.paras) })),
  ];
  return all.map((s, i) => ({
    id: sectionId(t.slug, i),
    type: "custom",
    visible: false,
    label: "Custom Section",
    data: { heading: s.heading, content: s.content },
  }));
}

function buildSectionOrder(t: TourPackage): string[] {
  const ids = buildCustomSections(t).map((s) => s.id);
  const later = t.facts ? 2 : 1;
  return [
    "details",
    "seo",
    "overview",
    ids[0], // Trip Highlights directly under the overview
    "itinerary",
    "inEx",
    "map",
    ...(t.facts ? [ids[1]] : []), // the facts table directly under the map
    "pricing",
    "addons",
    ...ids.slice(later),
    "faqs",
    "gallery",
    "fixedDepartures",
    "similarTreks",
  ];
}

function buildSectionData(t: TourPackage) {
  return {
    itinerary: { heading: "Itinerary", description: t.sectionText.itinerary },
    inEx: { heading: "Inclusions & Exclusions", description: t.sectionText.inEx },
    pricing: {
      heading: "Pricing",
      description: "Per-person pricing by group size for the services listed in the inclusions, with no hidden charges.",
    },
    addons: { heading: "Add-ons", description: "Optional extras you can add to this tour at an additional cost." },
    faqs: { heading: "Frequently Asked Questions", description: `Quick answers to common questions about the ${t.title}.` },
    gallery: { heading: "Gallery", description: t.sectionText.gallery },
    map: { heading: "Route Map", description: t.sectionText.map },
    fixedDepartures: {
      heading: "Fix Departure",
      description: "This tour runs every week on the selected day. Choose custom dates for one-off departures.",
    },
  };
}

/** "From" price: the per-person rate for the largest group. */
const basePrice = (t: TourPackage) => Math.min(...t.pricing.map(([, usd]) => usd));

/** Every generated column, shared by create, --sync and --compare. */
function generatedFields(t: TourPackage) {
  const centre = mapCentre(t);
  return {
    title: t.title,
    price: basePrice(t),
    duration: t.days.length,
    difficulty: t.difficulty,
    maxGroupSize: t.maxGroupSize,
    maxAltitude: Math.max(t.start.elevation, ...t.days.map((d) => d.ends.elevation), ...t.titlePlaces.map((x) => x.elevation)),
    bestTime: t.bestTime,
    overview: p(...t.overview),
    inclusions: labelled(t.inclusions),
    exclusions: labelled(t.exclusions),
    customSections: JSON.stringify(buildCustomSections(t)),
    sectionData: JSON.stringify(buildSectionData(t)),
    sectionOrder: JSON.stringify(buildSectionOrder(t)),
    addons: JSON.stringify(t.addons),
    fixedDepartureDays: JSON.stringify([t.fixedDepartureDay]),
    waypoints: JSON.stringify(buildWaypoints(t)),
    centerLat: centre.lat,
    centerLng: centre.lng,
    zoom: centre.zoom,
    pitch: 45,
    metaTitle: t.meta.title,
    metaDescription: t.meta.description,
    keywords: t.meta.keywords,
    tags: t.meta.tags,
  };
}

// ── Validation ──────────────────────────────────────────────────────────────

function validate(t: TourPackage, errors: string[]) {
  const at = `[${t.slug}]`;
  const known = new Map(t.titlePlaces.map((x) => [x.name, x.elevation]));

  if (!WEEKDAYS.has(t.fixedDepartureDay)) errors.push(`${at} bad fixedDepartureDay "${t.fixedDepartureDay}"`);
  if (t.overview.length !== 2) errors.push(`${at} overview must be 2 paragraphs`);
  if (t.highlights.length !== 5) errors.push(`${at} expected 5 highlights, got ${t.highlights.length}`);
  if (new Set(t.highlights.map(([h]) => h)).size !== t.highlights.length) errors.push(`${at} repeats a highlight`);
  if (new Set(t.faqs.map((f) => f.question)).size !== t.faqs.length) errors.push(`${at} has a repeated FAQ question`);
  if (t.gallery.length < 4) errors.push(`${at} has only ${t.gallery.length} gallery photos`);
  if (new Set(t.gallery.map((g) => g.id)).size !== t.gallery.length) errors.push(`${at} repeats a gallery photo`);
  if (t.meta.description.length > 160) errors.push(`${at} meta description is ${t.meta.description.length} chars`);
  if (t.meta.title.length > 70) errors.push(`${at} meta title is ${t.meta.title.length} chars`);
  if (t.similar.includes(t.slug)) errors.push(`${at} lists itself as similar`);

  // Pricing bands must run 1…100 without gaps or overlaps, cheaper as the group grows.
  let next = 1;
  let last = Infinity;
  for (const [band, usd] of t.pricing) {
    const [lo, hi] = band.split("-").map(Number);
    if (lo !== next || !(hi >= lo)) errors.push(`${at} pricing band "${band}" does not follow on from ${next - 1}`);
    if (usd >= last) errors.push(`${at} pricing band "${band}" ($${usd}) is not cheaper than the band before`);
    next = hi + 1;
    last = usd;
  }
  if (next !== 101) errors.push(`${at} pricing bands must end at 100`);

  for (const [i, d] of t.days.entries()) {
    const n = `${at} day ${i + 1}`;
    for (const match of d.title.matchAll(/\(([\d,]+) m\)/g)) {
      const elev = Number(match[1].replace(/,/g, ""));
      const before = d.title.slice(0, match.index).trimEnd();
      const place = [...known.keys()].find((name) => before.endsWith(name));
      if (!place) errors.push(`${n} title gives ${elev} m after "${before.split(" ").at(-1)}", which is not a known place`);
      else if (known.get(place) !== elev) errors.push(`${n} title gives ${place} as ${elev} m, the definition has ${known.get(place)} m`);
    }
    if (d.stay !== null && !d.title.includes(d.ends.name)) errors.push(`${n} title does not mention ${d.ends.name}, where the night is spent`);
    if (d.ends.lat < 26 || d.ends.lat > 31 || d.ends.lng < 79 || d.ends.lng > 89) errors.push(`${n} coordinates outside Nepal`);
    const w = words(p(...d.paras));
    if (w < 90) errors.push(`${n} description is thin (${w} words)`);
  }
  if (t.days.at(-1)!.stay !== null) errors.push(`${at} the last day should have no accommodation`);
  if (t.days.slice(0, -1).some((d) => d.stay === null)) errors.push(`${at} only the last day may have no accommodation`);

  const text = JSON.stringify(generatedFields(t)) + JSON.stringify(t.faqs);
  if (/undefined|NaN|\$\{|\[object/.test(text)) errors.push(`${at} copy contains an unfilled value`);
}

function show(t: TourPackage) {
  const f = generatedFields(t);
  console.log(`\n${t.title}  /${CATEGORY_SLUG}/${t.slug}`);
  console.log(
    `  ${regionOf(t).name} · ${f.duration} days · ${f.difficulty} · max ${m(f.maxAltitude)} · from $${f.price} · ` +
      t.pricing.map(([g, usd]) => `${g}: $${usd}`).join(", "),
  );
  for (const d of buildDays(t)) {
    console.log(`  Day ${d.dayNumber}  ${d.title}`);
    console.log(`         ${d.elevation} · ${d.accommodation ?? "—"} · ${words(d.description)} words`);
  }
  console.log(`  Map: ${buildWaypoints(t).map((w) => `${w.dayNumber}:${w.label}`).join(" → ")} · zoom ${f.zoom}`);
  console.log(`  Sections: ${buildCustomSections(t).map((s) => s.data.heading).join(" | ")}`);
  console.log(`  FAQs (${t.faqs.length}): ${t.faqs.map((q) => q.question).join(" | ")}`);
  console.log(`  Add-ons: ${t.addons.map((a) => `${a.title} $${a.pricePerUnit}/${a.unit}`).join(", ")}`);
  console.log(`  Gallery: ${t.gallery.length} photos · Similar: ${t.similar.join(", ")}`);
  console.log(`  Meta: ${t.meta.title} (${t.meta.title.length}) — ${t.meta.description} (${t.meta.description.length})`);
}

// ── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const wanted = TOURS.filter((t) => !only.size || only.has(t.slug));
  if (only.size && wanted.length !== only.size) {
    const missing = [...only].filter((s) => !TOURS.some((t) => t.slug === s));
    throw new Error(`no definition for: ${missing.join(", ")}`);
  }

  const errors: string[] = [];
  for (const t of wanted) validate(t, errors);
  if (new Set(TOURS.map((t) => t.slug)).size !== TOURS.length) errors.push("two tours share a slug");
  if (errors.length) {
    console.error("Definition errors:\n" + errors.map((e) => "  - " + e).join("\n"));
    process.exitCode = 1;
    return;
  }
  wanted.forEach(show);

  const category = await prisma.category.findUnique({ where: { slug: CATEGORY_SLUG }, select: { id: true, description: true, metaDescription: true } });
  if (!category) throw new Error(`no "${CATEGORY_SLUG}" category`);

  // A slug is unique across categories, so a clash anywhere stops the run.
  const existing = await prisma.trek.findMany({
    where: { slug: { in: wanted.map((t) => t.slug) } },
    select: { id: true, slug: true, categoryId: true },
  });
  const clash = existing.filter((e) => e.categoryId !== category.id);
  if (clash.length) throw new Error(`slug already used in another category: ${clash.map((c) => c.slug).join(", ")}`);
  const existingSlugs = new Set(existing.map((e) => e.slug));

  const similarIds = async (t: TourPackage) => {
    const rows = await prisma.trek.findMany({ where: { slug: { in: t.similar } }, select: { id: true, slug: true } });
    const ids = new Map(rows.map((r) => [r.slug, r.id]));
    const missing = t.similar.filter((s) => !ids.has(s));
    if (missing.length) console.log(`  note: similar tours not found, skipped: ${missing.join(", ")}`);
    return t.similar.flatMap((s) => (ids.has(s) ? [ids.get(s)!] : []));
  };

  if (COMPARE) {
    console.log("");
    for (const t of wanted) {
      const row = await prisma.trek.findUnique({
        where: { slug: t.slug },
        include: { itinerary: { orderBy: { dayNumber: "asc" } }, faqs: true, pricingTiers: true },
      });
      if (!row) {
        console.log(`MISSING ${t.slug}`);
        continue;
      }
      const gen = generatedFields(t) as Record<string, unknown>;
      // Numbers come back from the database rounded in the last digits (84.90635499999999 → 84.906355).
      const same = (a: unknown, b: unknown) =>
        typeof a === "number" && typeof b === "number" ? Math.abs(a - b) < 1e-9 : JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
      const diffs = Object.keys(gen).filter((k) => !same(gen[k], (row as Record<string, unknown>)[k]));
      const days = row.itinerary.map((d) => ({ dayNumber: d.dayNumber, title: d.title, description: d.description, elevation: d.elevation, accommodation: d.accommodation, placeDescription: d.placeDescription }));
      if (JSON.stringify(buildDays(t)) !== JSON.stringify(days)) diffs.push("itinerary");
      if (JSON.stringify(t.faqs.map((q) => [q.question, q.answer]).sort()) !== JSON.stringify(row.faqs.map((q) => [q.question, q.answer]).sort())) diffs.push("faqs");
      if (JSON.stringify([...t.pricing].sort()) !== JSON.stringify(row.pricingTiers.map((x) => [x.groupSize, x.pricePerPerson]).sort())) diffs.push("pricing");
      console.log(`${diffs.length ? "DIFFERS" : "SAME   "} ${t.slug}${diffs.length ? ` · ${diffs.join(", ")}` : ""}`);
    }
    return;
  }

  if (SYNC) {
    for (const t of wanted) {
      if (!existingSlugs.has(t.slug)) {
        console.log(`\nSKIP    ${t.slug} — not in the database`);
        continue;
      }
      console.log(`\nSYNC    ${t.slug} · itinerary, copy, FAQs, prices, add-ons, map, SEO (hero, gallery and status kept)`);
      if (!APPLY) continue;
      const trek = existing.find((e) => e.slug === t.slug)!;
      await prisma.$transaction([
        prisma.itineraryDay.deleteMany({ where: { trekId: trek.id } }),
        prisma.trekFaq.deleteMany({ where: { trekId: trek.id } }),
        prisma.pricingTier.deleteMany({ where: { trekId: trek.id } }),
        prisma.trek.update({
          where: { id: trek.id },
          data: {
            ...generatedFields(t),
            similarTrekIds: JSON.stringify(await similarIds(t)),
            itinerary: { create: buildDays(t) },
            faqs: { create: t.faqs },
            pricingTiers: { create: t.pricing.map(([groupSize, pricePerPerson]) => ({ groupSize, pricePerPerson })) },
          },
        }),
      ]);
    }
    console.log(APPLY ? "\nSynced. Clear the cache so the pages pick it up." : "\nDry run — re-run with --apply.");
    return;
  }

  // The regions these tours need, in the order they first appear.
  const regions = [...new Map(wanted.map((t) => [regionOf(t).slug, regionOf(t)])).values()];
  const regionIds = new Map<string, string>();
  for (const r of regions) {
    const row = await prisma.categoryRegion.findUnique({
      where: { slug_categoryId: { slug: r.slug, categoryId: category.id } },
      select: { id: true },
    });
    if (row) regionIds.set(r.slug, row.id);
  }
  const toCreate = wanted.filter((t) => !existingSlugs.has(t.slug));
  const copy = SET.categoryCopy;
  const copyChanges = copy && (copy.description !== category.description || copy.metaDescription !== category.metaDescription);

  console.log("");
  if (copy && copy.metaDescription.length > 160) throw new Error(`category meta description is ${copy.metaDescription.length} chars`);
  if (copyChanges) console.log(`CATEGORY /${CATEGORY_SLUG} description and meta description will be updated`);
  for (const r of regions.filter((r) => !regionIds.has(r.slug))) console.log(`REGION  ${r.name} (${r.slug}) will be created in /${CATEGORY_SLUG}`);
  for (const t of wanted.filter((t) => existingSlugs.has(t.slug))) console.log(`SKIP    ${t.slug} — already in the database`);
  for (const t of toCreate) console.log(`CREATE  ${t.slug} as ${PUBLISH ? "published" : "draft"} in ${regionOf(t).name}`);

  if (!APPLY) {
    console.log("\nDry run — re-run with --apply [--publish].");
    return;
  }

  if (copyChanges) {
    await prisma.category.update({ where: { id: category.id }, data: copy });
    console.log(`  updated the /${CATEGORY_SLUG} category copy`);
  }

  for (const r of regions.filter((r) => !regionIds.has(r.slug))) {
    const last = await prisma.categoryRegion.aggregate({ where: { categoryId: category.id }, _max: { sortOrder: true } });
    const row = await prisma.categoryRegion.create({
      data: { name: r.name, slug: r.slug, categoryId: category.id, sortOrder: (last._max.sortOrder ?? -1) + 1 },
    });
    regionIds.set(r.slug, row.id);
    console.log(`  created region ${r.name}`);
  }

  // Create every tour first, then fill in similar tours, which may point at each other.
  const created: { id: string; t: TourPackage }[] = [];
  for (const t of toCreate) {
    const row = await prisma.trek.create({
      data: {
        ...generatedFields(t),
        slug: t.slug,
        categoryId: category.id,
        regionId: regionIds.get(regionOf(t).slug)!,
        region: regionOf(t).name,
        heroImage: t.heroImage,
        customStartDates: JSON.stringify([]),
        status: PUBLISH ? "published" : "draft",
        ...(PUBLISH ? { publishedAt: new Date() } : {}),
        itinerary: { create: buildDays(t) },
        pricingTiers: { create: t.pricing.map(([groupSize, pricePerPerson]) => ({ groupSize, pricePerPerson })) },
        faqs: { create: t.faqs },
        galleryImages: { create: t.gallery.map(({ id, alt, caption }) => ({ imageId: id, alt, caption })) },
      },
      select: { id: true },
    });
    created.push({ id: row.id, t });
    console.log(`  created ${t.slug}`);
  }
  for (const { id, t } of created) await prisma.trek.update({ where: { id }, data: { similarTrekIds: JSON.stringify(await similarIds(t)) } });

  // The mega menu lists only the tours picked for it, so a region with no pick never appears there.
  if (created.length) {
    const settings = await prisma.siteSetting.findUnique({ where: { id: "site-settings" }, select: { categoryDropdownTreks: true } });
    if (settings) {
      const picks = JSON.parse(settings.categoryDropdownTreks || "{}") as Record<string, string[]>;
      const list = picks[CATEGORY_SLUG] ?? [];
      const added = created.map((c) => c.id).filter((id) => !list.includes(id));
      if (added.length) {
        picks[CATEGORY_SLUG] = [...list, ...added];
        await prisma.siteSetting.update({ where: { id: "site-settings" }, data: { categoryDropdownTreks: JSON.stringify(picks) } });
        console.log(`  added ${added.length} tour(s) to the ${CATEGORY_SLUG} mega menu`);
      }
    }
  }

  console.log(
    `\nCreated ${created.length} tour(s) as ${PUBLISH ? "published" : "drafts"}. ` +
      `Run \`npm run cache:reset\`, then revalidate: POST /api/revalidate {"path":"/","type":"layout"} and {"path":"/${CATEGORY_SLUG}"}.`,
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
