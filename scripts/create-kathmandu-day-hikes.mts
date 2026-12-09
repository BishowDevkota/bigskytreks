/**
 * Build the "Day Hike Around Kathmandu" region on /hiking from the 29 hikes
 * defined in ./kathmandu-day-hikes, plus the existing Phulchoki Hill Day Hike.
 *
 * The region: Hiking had one region, "Kathmandu Valley", holding only the
 * hand-written phulchoki-hill-day-hike page. --apply renames that region to
 * "Day Hike Around Kathmandu" (slug day-hike-around-kathmandu) so the
 * Phulchoki page — the "Phulchowki Hill Day Hike" of the list — sits in it
 * with the new hikes rather than being duplicated. If neither region exists,
 * it is created.
 *
 * A slug that already exists is skipped unless --sync is given, which
 * rewrites every generated field of an existing page (itinerary, copy, FAQs,
 * prices, add-ons, map and SEO) but keeps its hero, gallery and status.
 * Admin edits to the rewritten fields are lost.
 *
 * --set pokhara builds "Day Hike Around Pokhara" from ./pokhara/day-hikes.ts
 * instead; it has no old region to rename and no existing page to adopt.
 * Without --set the Kathmandu region is used.
 *
 *   npx tsx scripts/kathmandu-day-hikes/build-routes.mts          # first: trace the routes (network)
 *   npx tsx scripts/create-kathmandu-day-hikes.mts                 # dry run: validate and summarise
 *   npx tsx scripts/create-kathmandu-day-hikes.mts --show [<slug>] # print the generated page text
 *   npx tsx scripts/create-kathmandu-day-hikes.mts --apply [--publish] [<slug> ...]
 *   npx tsx scripts/create-kathmandu-day-hikes.mts --sync [--apply] [<slug> ...]
 *
 * Afterwards run `npm run cache:reset` and revalidate the layout (see the output).
 */
import "dotenv/config";
import { prisma } from "../lib/prisma";
import { slugify } from "./new-treks/content";
import { m, p } from "./new-treks/types";
import {
  basePrice,
  buildAddons,
  buildCustomSections,
  buildExclusions,
  buildFaqs,
  buildInclusions,
  buildKeywords,
  buildSectionData,
  buildSectionOrder,
  buildTags,
  CATEGORY_SLUG,
  facts,
  kmText,
  loadRoute,
  MAX_GROUP_SIZE,
  pricingTiers,
  REGION as KATHMANDU_REGION,
  baseOf,
} from "./kathmandu-day-hikes/content";
import { EXISTING_PHULCHOKI, HIKES as KATHMANDU_HIKES } from "./kathmandu-day-hikes/hikes";
import * as PLACES from "./kathmandu-day-hikes/places";
import type { DayHike, Spot } from "./kathmandu-day-hikes/types";
import { POKHARA_DAY_HIKES, POKHARA_DAY_MENU } from "./pokhara/day-hikes";
import * as POKHARA_PLACES from "./pokhara/places";

const WEEKDAYS = new Set(["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]);
/** Shown in the Hiking mega menu next to the Phulchoki page. */
const MENU_PICKS = [
  "nagarkot-sunrise-view-and-changu-narayan-day-hike",
  "shivapuri-peak-day-hike",
  "champadevi-hill-day-hike",
  "chandragiri-hill-day-hike",
  "dhulikhel-to-namobuddha-day-hike",
  "nagarjun-jamacho-gumba-day-hike",
  "sundarijal-to-chisapani-day-hike",
];
/** The Phulchoki page has no similar treks set; these are filled in only while it is empty. */
const PHULCHOKI_SIMILAR = [
  "godawari-botanical-garden-and-phulchowki-forest-day-hike",
  "lakuri-bhanjyang-ridge-day-hike",
  "champadevi-hill-day-hike",
  "chandragiri-hill-day-hike",
];

type HikeRegionSet = {
  region: { name: string; slug: string };
  hikes: DayHike[];
  menuPicks: string[];
  /** A region to rename into this one, if it exists. */
  oldRegionSlug?: string;
  /** A hand-written page that belongs in the region, and the similar hikes it gets while it has none. */
  existing?: { slug: string; similar: string[] };
};

const args = process.argv.slice(2);
const SETS: Record<string, HikeRegionSet> = {
  kathmandu: {
    region: KATHMANDU_REGION,
    hikes: KATHMANDU_HIKES,
    menuPicks: MENU_PICKS,
    oldRegionSlug: "kathmandu-valley",
    existing: { slug: EXISTING_PHULCHOKI, similar: PHULCHOKI_SIMILAR },
  },
  pokhara: { region: { name: "Day Hike Around Pokhara", slug: "day-hike-around-pokhara" }, hikes: POKHARA_DAY_HIKES, menuPicks: POKHARA_DAY_MENU },
};
const setKey = args.includes("--set") ? args[args.indexOf("--set") + 1] : "kathmandu";
if (!SETS[setKey]) {
  console.error(`Unknown set "${setKey}"; choose ${Object.keys(SETS).join(" | ")}`);
  process.exit(1);
}
const { region: REGION, hikes: HIKES, menuPicks: SET_MENU_PICKS, oldRegionSlug: OLD_REGION_SLUG, existing: EXISTING } = SETS[setKey];
const APPLY = args.includes("--apply");
const PUBLISH = args.includes("--publish");
const SYNC = args.includes("--sync");
const SHOW = args.includes("--show");
const only = new Set(args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--set"));

const words = (html: string) => html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
/** Place names and map labels, with the elevation the page quotes for each. */
const SPOTS = new Map<string, number>(
  [...Object.values(PLACES), ...Object.values(POKHARA_PLACES)].flatMap((s: Spot) => [[s.name, s.elevation], ...(s.label ? [[s.label, s.elevation]] : [])] as [string, number][]),
);

// ── Builders ────────────────────────────────────────────────────────────────

function buildDay(h: DayHike) {
  const f = facts(h);
  const meals = h.breakfast ? "Breakfast and Lunch" : "Lunch";
  return {
    dayNumber: 1,
    title: h.dayTitle,
    description: p(...h.paras) + `<p><em>Meals: ${meals} | Accommodation: Your ${baseOf(h).city} hotel</em></p>`,
    elevation: m(f.high.elevation),
    accommodation: null,
    placeDescription: f.high.placeDescription,
  };
}

/** One numbered pin per stop, in walking order; a loop's start and finish share a marker. */
function buildWaypoints(h: DayHike) {
  return h.stops.map((s) => ({ lng: s.lng, lat: s.lat, label: s.label ?? s.name, description: s.placeDescription }));
}

function mapView(h: DayHike) {
  const lats = h.stops.map((s) => s.lat);
  const lngs = h.stops.map((s) => s.lng);
  const span = Math.max(Math.max(...lats) - Math.min(...lats), Math.max(...lngs) - Math.min(...lngs));
  return {
    centerLat: Number(((Math.min(...lats) + Math.max(...lats)) / 2).toFixed(5)),
    centerLng: Number(((Math.min(...lngs) + Math.max(...lngs)) / 2).toFixed(5)),
    zoom: span > 0.08 ? 11.5 : span > 0.04 ? 12.5 : 13.5,
  };
}

function generatedFields(h: DayHike) {
  const f = facts(h);
  const r = loadRoute(h);
  return {
    title: h.title,
    price: basePrice(h),
    duration: 1,
    difficulty: h.difficulty,
    maxGroupSize: MAX_GROUP_SIZE,
    maxAltitude: f.high.elevation,
    bestTime: "Oct-May",
    overview: p(...h.overview),
    inclusions: buildInclusions(h, f),
    exclusions: buildExclusions(h),
    customSections: JSON.stringify(buildCustomSections(h, f)),
    sectionData: JSON.stringify(buildSectionData(h, f)),
    sectionOrder: JSON.stringify(buildSectionOrder(h, f)),
    addons: JSON.stringify(buildAddons(h)),
    fixedDepartureDays: JSON.stringify([h.departureDay]),
    waypoints: JSON.stringify(buildWaypoints(h)),
    geoJsonData: r.geojson ? JSON.stringify(r.geojson) : null,
    ...mapView(h),
    pitch: 45,
    metaTitle: h.meta.title,
    metaDescription: h.meta.description,
    keywords: buildKeywords(h),
    tags: buildTags(h),
  };
}

// ── Validation ──────────────────────────────────────────────────────────────

const toMinutes = (t: string) => {
  const [, hh, mm, ap] = t.match(/^(\d{1,2}):(\d{2}) (am|pm)$/) ?? [];
  if (!hh) return NaN;
  return ((Number(hh) % 12) + (ap === "pm" ? 12 : 0)) * 60 + Number(mm);
};

function validate(h: DayHike, known: Set<string>, errors: string[]) {
  const at = `[${h.slug}]`;
  if (h.slug !== slugify(h.title)) errors.push(`${at} slug should be ${slugify(h.title)}`);
  if (!WEEKDAYS.has(h.departureDay)) errors.push(`${at} bad departure day ${h.departureDay}`);
  if (h.stops.length < 2) errors.push(`${at} needs at least two stops`);
  if (!h.stops[h.high]) errors.push(`${at} high index ${h.high} is out of range`);
  else if (h.stops.some((s) => s.elevation > h.stops[h.high].elevation)) errors.push(`${at} a stop is higher than the high point ${h.stops[h.high].name}`);
  const [minLat, maxLat, minLng, maxLng] = baseOf(h).bbox;
  for (const s of h.stops) if (s.lat < minLat || s.lat > maxLat || s.lng < minLng || s.lng > maxLng) errors.push(`${at} ${s.name} is outside the ${baseOf(h).city} area`);
  if (h.overview.length < 2 || h.overview.length > 3) errors.push(`${at} overview must be 2–3 paragraphs`);
  if (h.highlights.length !== 5) errors.push(`${at} expected 5 highlights, got ${h.highlights.length}`);
  if (h.gallery.length < 4) errors.push(`${at} gallery has only ${h.gallery.length} photos`);
  if (new Set(h.gallery.map((x) => x.id)).size !== h.gallery.length) errors.push(`${at} gallery repeats a photo`);
  if (h.meta.title.length > 70) errors.push(`${at} meta title is ${h.meta.title.length} chars`);
  if (h.meta.description.length > 160) errors.push(`${at} meta description is ${h.meta.description.length} chars`);
  for (const s of h.similar) if (!known.has(s)) errors.push(`${at} similar hike ${s} does not exist`);
  if (h.similar.includes(h.slug)) errors.push(`${at} lists itself as similar`);

  // Every "(1,234 m)" in the day title must follow a known place at that elevation.
  for (const match of h.dayTitle.matchAll(/\(([\d,]+) m\)/g)) {
    const elev = Number(match[1].replace(/,/g, ""));
    const before = h.dayTitle.slice(0, match.index).trimEnd();
    const name = [...SPOTS.keys()].filter((n) => before.endsWith(n)).sort((a, b) => b.length - a.length)[0];
    if (!name) errors.push(`${at} day title gives ${elev} m after an unknown place`);
    else if (SPOTS.get(name) !== elev) errors.push(`${at} day title gives ${name} as ${elev} m, places.ts has ${SPOTS.get(name)} m`);
  }
  // The same for bold place names in the day description.
  for (const match of h.paras.join(" ").matchAll(/<strong>([^<]+?) \(([\d,]+) m\)<\/strong>/g)) {
    const known = SPOTS.get(match[1]);
    const elev = Number(match[2].replace(/,/g, ""));
    if (known === undefined) errors.push(`${at} description names ${match[1]}, which is not in places.ts`);
    else if (known !== elev) errors.push(`${at} description gives ${match[1]} as ${elev} m, places.ts has ${known} m`);
  }
  const w = words(p(...h.paras));
  if (w < 200) errors.push(`${at} day description is thin (${w} words)`);
  const html = [...h.paras, ...h.overview, h.trail, h.season].join(" ");
  if ((html.match(/<strong>/g) ?? []).length !== (html.match(/<\/strong>/g) ?? []).length) errors.push(`${at} unbalanced <strong> tags`);

  const times = h.schedule.map(([t]) => toMinutes(t));
  if (times.some(Number.isNaN)) errors.push(`${at} schedule has a time not in "h:mm am" form`);
  if (times.some((t, i) => i > 0 && t <= times[i - 1])) errors.push(`${at} schedule times are not in order`);

  let r;
  try {
    r = loadRoute(h);
  } catch (e) {
    errors.push((e as Error).message);
    return;
  }
  // Walking hours against a Naismith-style estimate: 4.5 km/h on the flat, plus an hour per 500 m up and 1,500 m down.
  const mid = (h.walkHours[0] + h.walkHours[1]) / 2;
  const expected = r.distanceKm / 4.5 + r.ascentM / 500 + r.descentM / 1500;
  if (mid / expected < 0.6 || mid / expected > 1.8) errors.push(`${at} ${mid} h on foot looks wrong for ${r.distanceKm} km, +${r.ascentM}/-${r.descentM} m (estimate ${expected.toFixed(1)} h)`);
  if (!h.untraced && Math.abs(r.terrainMax - h.stops[h.high].elevation) > 120)
    errors.push(`${at} the traced line reaches ${r.terrainMax} m but the high point is ${h.stops[h.high].name} at ${h.stops[h.high].elevation} m`);

  const faqs = buildFaqs(h, facts(h));
  if (new Set(faqs.map((q) => q.question)).size !== faqs.length) errors.push(`${at} has a repeated FAQ question`);
  const text = JSON.stringify(generatedFields(h)) + JSON.stringify(faqs);
  if (/undefined|NaN|\$\{/.test(text)) errors.push(`${at} copy contains an unfilled value`);
}

function summary(h: DayHike) {
  const f = facts(h);
  const r = loadRoute(h);
  const tiers = pricingTiers(h).map(([g, usd]) => `${g}: $${usd}`).join(", ");
  console.log(
    `\n${h.title}  /${CATEGORY_SLUG}/${h.slug}\n` +
      `  ${h.difficulty} · ${kmText(f.km)}${h.untraced ? " (estimated)" : ""} · +${f.ascent}/-${f.descent} m · ${f.hours} h · ` +
      `max ${f.high.name} ${f.high.elevation} m (terrain ${r.terrainMin}–${r.terrainMax}) · ${h.departureDay}\n` +
      `  from $${basePrice(h)} · ${tiers}${h.fees.length ? ` · fees $${f.feeUsd}` : ""}\n` +
      `  ${h.stops.map((s) => s.name).join(" → ")}\n` +
      `  Meta (${h.meta.description.length}): ${h.meta.title}`,
  );
}

function show(h: DayHike) {
  const f = facts(h);
  const strip = (s: string) => s.replace(/<\/(p|li)>/g, "\n").replace(/<[^>]+>/g, "").replace(/\n+/g, "\n  ").trim();
  const d = buildDay(h);
  console.log(`\n${"=".repeat(80)}\n${h.title}\n${"=".repeat(80)}`);
  console.log(`OVERVIEW\n  ${strip(p(...h.overview))}`);
  console.log(`DAY 1: ${d.title}  [${d.elevation}]\n  ${strip(d.description)}`);
  for (const s of buildCustomSections(h, f)) console.log(`${s.data.heading.toUpperCase()}\n  ${strip(s.data.content)}`);
  console.log(`INCLUSIONS\n  ${strip(buildInclusions(h, f))}`);
  console.log(`FAQS`);
  for (const q of buildFaqs(h, f)) console.log(`  Q: ${q.question}\n     ${q.answer}`);
}

// ── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const wanted = HIKES.filter((h) => !only.size || only.has(h.slug));
  if (only.size && wanted.length !== only.size) throw new Error(`no definition for: ${[...only].filter((s) => !HIKES.some((h) => h.slug === s)).join(", ")}`);

  // Similar hikes may be any day hike, or an existing page elsewhere on the site (such as a short trek).
  const dbSlugs = (await prisma.trek.findMany({ select: { slug: true } })).map((t) => t.slug);
  const known = new Set([...Object.values(SETS).flatMap((x) => x.hikes.map((h) => h.slug)), EXISTING_PHULCHOKI, ...dbSlugs]);
  const errors: string[] = [];
  for (const h of wanted) validate(h, known, errors);
  if (errors.length) {
    console.error("Definition errors:\n" + errors.map((e) => "  - " + e).join("\n"));
    process.exitCode = 1;
    return;
  }
  if (SHOW) {
    wanted.forEach(show);
    return;
  }
  wanted.forEach(summary);

  const category = await prisma.category.findUnique({ where: { slug: CATEGORY_SLUG }, select: { id: true } });
  if (!category) throw new Error(`no "${CATEGORY_SLUG}" category`);

  const existing = await prisma.trek.findMany({
    where: { slug: { in: wanted.map((h) => h.slug) } },
    select: { id: true, slug: true, categoryId: true },
  });
  const clash = existing.filter((e) => e.categoryId !== category.id);
  if (clash.length) throw new Error(`slug already used in another category: ${clash.map((c) => c.slug).join(", ")}`);
  const existingSlugs = new Set(existing.map((e) => e.slug));

  const idsFor = async (slugs: string[]) => {
    const rows = await prisma.trek.findMany({ where: { slug: { in: slugs } }, select: { id: true, slug: true } });
    const ids = new Map(rows.map((r) => [r.slug, r.id]));
    return slugs.flatMap((s) => (ids.has(s) ? [ids.get(s)!] : []));
  };

  if (SYNC) {
    for (const h of wanted) {
      const trek = existing.find((e) => e.slug === h.slug);
      if (!trek) {
        console.log(`\nSKIP    ${h.slug} — not in the database`);
        continue;
      }
      console.log(`\nSYNC    ${h.slug} · itinerary, copy, FAQs, prices, add-ons, map, SEO (hero, gallery and status kept)`);
      if (!APPLY) continue;
      await prisma.$transaction([
        prisma.itineraryDay.deleteMany({ where: { trekId: trek.id } }),
        prisma.trekFaq.deleteMany({ where: { trekId: trek.id } }),
        prisma.pricingTier.deleteMany({ where: { trekId: trek.id } }),
        prisma.trek.update({
          where: { id: trek.id },
          data: {
            ...generatedFields(h),
            similarTrekIds: JSON.stringify(await idsFor(h.similar)),
            itinerary: { create: [buildDay(h)] },
            faqs: { create: buildFaqs(h, facts(h)) },
            pricingTiers: { create: pricingTiers(h).map(([groupSize, pricePerPerson]) => ({ groupSize, pricePerPerson })) },
          },
        }),
      ]);
    }
    console.log(APPLY ? "\nSynced. Run `npm run cache:reset` so the pages pick it up." : "\nDry run — re-run with --apply.");
    return;
  }

  // ── Region ──
  const regions = await prisma.categoryRegion.findMany({ where: { categoryId: category.id }, select: { id: true, name: true, slug: true } });
  const target = regions.find((r) => r.slug === REGION.slug);
  const old = OLD_REGION_SLUG ? regions.find((r) => r.slug === OLD_REGION_SLUG) : undefined;
  const toCreate = wanted.filter((h) => !existingSlugs.has(h.slug));
  console.log("");
  if (target) console.log(`REGION  ${REGION.name} already exists`);
  else if (old) console.log(`REGION  rename "${old.name}" (${old.slug}) → "${REGION.name}" (${REGION.slug}); its treks move with it`);
  else console.log(`REGION  ${REGION.name} (${REGION.slug}) will be created in /${CATEGORY_SLUG}`);
  for (const h of wanted.filter((h) => existingSlugs.has(h.slug))) console.log(`SKIP    ${h.slug} — already in the database`);
  for (const h of toCreate) console.log(`CREATE  ${h.slug} as ${PUBLISH ? "published" : "draft"}`);

  if (!APPLY) {
    console.log("\nDry run — re-run with --apply [--publish].");
    return;
  }

  let regionId: string;
  if (target) regionId = target.id;
  else if (old && OLD_REGION_SLUG) {
    await prisma.categoryRegion.update({ where: { id: old.id }, data: { name: REGION.name, slug: REGION.slug } });
    const moved = await prisma.trek.updateMany({ where: { regionId: old.id }, data: { region: REGION.name } });
    console.log(`  renamed region ${old.name} → ${REGION.name} (${moved.count} existing trek(s) relabelled)`);
    regionId = old.id;
  } else {
    const last = await prisma.categoryRegion.aggregate({ where: { categoryId: category.id }, _max: { sortOrder: true } });
    regionId = (await prisma.categoryRegion.create({ data: { name: REGION.name, slug: REGION.slug, categoryId: category.id, sortOrder: (last._max.sortOrder ?? -1) + 1 } })).id;
    console.log(`  created region ${REGION.name}`);
  }

  // A hand-written page that belongs in the region (Phulchoki for Kathmandu); make sure it is in it.
  const phulchoki = EXISTING ? await prisma.trek.findUnique({ where: { slug: EXISTING.slug }, select: { id: true, regionId: true, similarTrekIds: true } }) : null;
  if (EXISTING && phulchoki && phulchoki.regionId !== regionId) {
    await prisma.trek.update({ where: { id: phulchoki.id }, data: { regionId, region: REGION.name } });
    console.log(`  moved ${EXISTING.slug} into ${REGION.name}`);
  }

  const created: { id: string; slug: string }[] = [];
  for (const h of toCreate) {
    const row = await prisma.trek.create({
      data: {
        ...generatedFields(h),
        slug: h.slug,
        categoryId: category.id,
        regionId,
        region: REGION.name,
        heroImage: h.heroImage,
        customStartDates: JSON.stringify([]),
        similarTrekIds: JSON.stringify([]),
        status: PUBLISH ? "published" : "draft",
        ...(PUBLISH ? { publishedAt: new Date() } : {}),
        itinerary: { create: [buildDay(h)] },
        pricingTiers: { create: pricingTiers(h).map(([groupSize, pricePerPerson]) => ({ groupSize, pricePerPerson })) },
        faqs: { create: buildFaqs(h, facts(h)) },
        galleryImages: { create: h.gallery.map(({ id, alt, caption }) => ({ imageId: id, alt, caption })) },
      },
      select: { id: true },
    });
    created.push({ id: row.id, slug: h.slug });
    console.log(`  created ${h.slug}`);
  }

  // Similar hikes are linked once every page exists, so links between new pages resolve.
  for (const c of created) {
    const h = HIKES.find((x) => x.slug === c.slug)!;
    await prisma.trek.update({ where: { id: c.id }, data: { similarTrekIds: JSON.stringify(await idsFor(h.similar)) } });
  }
  if (EXISTING && phulchoki && (!phulchoki.similarTrekIds || phulchoki.similarTrekIds === "[]")) {
    await prisma.trek.update({ where: { id: phulchoki.id }, data: { similarTrekIds: JSON.stringify(await idsFor(EXISTING.similar)) } });
    console.log(`  set similar hikes on ${EXISTING.slug}`);
  }

  // The mega menu lists only the treks picked for it.
  if (created.length) {
    const settings = await prisma.siteSetting.findUnique({ where: { id: "site-settings" }, select: { categoryDropdownTreks: true } });
    if (settings) {
      const picks = JSON.parse(settings.categoryDropdownTreks || "{}") as Record<string, string[]>;
      const list = picks[CATEGORY_SLUG] ?? [];
      const add = created.filter((c) => SET_MENU_PICKS.includes(c.slug)).map((c) => c.id).filter((id) => !list.includes(id));
      if (add.length) {
        picks[CATEGORY_SLUG] = [...list, ...add];
        await prisma.siteSetting.update({ where: { id: "site-settings" }, data: { categoryDropdownTreks: JSON.stringify(picks) } });
        console.log(`  added ${add.length} hike(s) to the ${CATEGORY_SLUG} mega menu`);
      }
    }
  }

  console.log(
    `\nCreated ${created.length} hike(s) as ${PUBLISH ? "published" : "drafts"}. ` +
      'Run `npm run cache:reset`, then revalidate the layout: POST /api/revalidate {"path":"/","type":"layout"}.',
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
