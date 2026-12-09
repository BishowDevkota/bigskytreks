/**
 * Create an overnight-hike region on /hiking and its hikes, from
 * ./multi-day-hikes. Each region is a "set" (see ./multi-day-hikes/sets.ts):
 *
 *   two-day    One Night Two Days Hike Near Kathmandu   (10 hikes)
 *   three-day  Two Nights Three Days Hike Near Kathmandu (10 treks)
 *
 * The region is created after the existing Hiking regions if it does not
 * exist. A slug that already exists is skipped unless --sync is given, which
 * rewrites every generated field of an existing page (itinerary, copy, FAQs,
 * prices, add-ons, map and SEO) but keeps its hero, gallery and status.
 *
 *   npx tsx scripts/multi-day-hikes/build-routes.mts                  # first: trace every day (network)
 *   npx tsx scripts/create-multi-day-hikes.mts --set <key>            # dry run: validate and summarise
 *   npx tsx scripts/create-multi-day-hikes.mts --set <key> --show [<slug>]
 *   npx tsx scripts/create-multi-day-hikes.mts --set <key> --apply [--publish] [<slug> ...]
 *   npx tsx scripts/create-multi-day-hikes.mts --set <key> --sync [--apply] [<slug> ...]
 *
 * Afterwards run `npm run cache:reset` and revalidate the layout and /hiking.
 */
import "dotenv/config";
import { prisma } from "../lib/prisma";
import { slugify } from "./new-treks/content";
import { m, p } from "./new-treks/types";
import { HIKES as DAY_HIKES, EXISTING_PHULCHOKI } from "./kathmandu-day-hikes/hikes";
import * as DAY_PLACES from "./kathmandu-day-hikes/places";
import type { Spot } from "./kathmandu-day-hikes/types";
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
  loadRoute,
  MAX_GROUP_SIZE,
  pricingTiers,
} from "./multi-day-hikes/content";
import * as MULTI_PLACES from "./multi-day-hikes/places";
import { baseOf } from "./kathmandu-day-hikes/content";
import { POKHARA_DAY_HIKES } from "./pokhara/day-hikes";
import * as POKHARA_PLACES from "./pokhara/places";
import { SETS } from "./multi-day-hikes/sets";
import type { Leg, MultiDayHike } from "./multi-day-hikes/types";

const WEEKDAYS = new Set(["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]);

const args = process.argv.slice(2);
const setKey = args[args.indexOf("--set") + 1];
const SET = SETS.find((s) => s.key === setKey)!;
if (!args.includes("--set") || !SET) {
  console.error(`Choose a set: --set ${SETS.map((s) => s.key).join(" | ")}`);
  process.exit(1);
}
const HIKES = SET.hikes;
const REGION = SET.region;
const MENU_PICKS = SET.menuPicks;
const APPLY = args.includes("--apply");
const PUBLISH = args.includes("--publish");
const SYNC = args.includes("--sync");
const SHOW = args.includes("--show");
const only = new Set(args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--set"));

const words = (html: string) => html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
const SPOTS = new Map<string, number>(
  [...Object.values(DAY_PLACES), ...Object.values(MULTI_PLACES), ...Object.values(POKHARA_PLACES)].flatMap(
    (s: Spot) => [[s.name, s.elevation], ...(s.label ? [[s.label, s.elevation]] : [])] as [string, number][],
  ),
);

// ── Builders ────────────────────────────────────────────────────────────────

function buildDays(h: MultiDayHike) {
  const last = h.days.length - 1;
  return h.days.map((d, i) => {
    const stay = h.stays[i];
    const meals = i === 0 ? "Lunch and Dinner" : i === last ? "Breakfast and Lunch" : "Breakfast, Lunch and Dinner";
    return {
      dayNumber: i + 1,
      title: d.title,
      description: p(...d.paras) + `<p><em>Meals: ${meals} | Accommodation: ${stay ? stay.name : `Your ${baseOf(h).city} hotel`}</em></p>`,
      elevation: m(stay ? stay.place.elevation : d.stops[d.high].elevation),
      accommodation: stay ? stay.name : null,
      placeDescription: stay ? stay.place.placeDescription : d.stops[d.high].placeDescription,
    };
  });
}

/** Numbered pins in walking order over all days; each overnight stop appears once and is marked. */
function buildWaypoints(h: MultiDayHike) {
  const pins = h.days.reduce<Leg["stops"]>((all, d) => [...all, ...(all.length && d.stops[0] === all.at(-1) ? d.stops.slice(1) : d.stops)], []);
  return pins.map((s) => {
    const overnight = h.stays.some((st) => st.place === s);
    return {
      lng: s.lng,
      lat: s.lat,
      label: `${s.label ?? s.name}${overnight ? " (overnight)" : ""}`,
      description: overnight ? `${s.placeDescription} You spend the night here.` : s.placeDescription,
    };
  });
}

/** All days' lines as one collection; an untraced day means no line at all, so the map shows its dashed estimate. */
function buildGeoJson(h: MultiDayHike): string | null {
  const lines = h.days.map((_, i) => loadRoute(h.slug, i + 1).geojson);
  if (lines.some((l) => !l)) return null;
  return JSON.stringify({
    type: "FeatureCollection",
    features: lines.map((f, i) => ({ ...f!, properties: { day: i + 1 } })),
  });
}

function mapView(h: MultiDayHike) {
  const stops = h.days.flatMap((d) => d.stops);
  const lats = stops.map((s) => s.lat);
  const lngs = stops.map((s) => s.lng);
  const span = Math.max(Math.max(...lats) - Math.min(...lats), Math.max(...lngs) - Math.min(...lngs));
  return {
    centerLat: Number(((Math.min(...lats) + Math.max(...lats)) / 2).toFixed(5)),
    centerLng: Number(((Math.min(...lngs) + Math.max(...lngs)) / 2).toFixed(5)),
    zoom: span > 0.1 ? 11 : span > 0.05 ? 12 : 12.5,
  };
}

function generatedFields(h: MultiDayHike) {
  const f = facts(h);
  return {
    title: h.title,
    ...(h.subtitle ? { subtitle: h.subtitle } : {}),
    price: basePrice(h),
    duration: h.days.length,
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
    geoJsonData: buildGeoJson(h),
    ...mapView(h),
    pitch: 45,
    metaTitle: h.meta.title,
    metaDescription: h.meta.description,
    keywords: buildKeywords(SET, h),
    tags: buildTags(SET, h),
  };
}

// ── Validation ──────────────────────────────────────────────────────────────

const toMinutes = (t: string) => {
  const [, hh, mm, ap] = t.match(/^(\d{1,2}):(\d{2}) (am|pm)$/) ?? [];
  return hh ? ((Number(hh) % 12) + (ap === "pm" ? 12 : 0)) * 60 + Number(mm) : NaN;
};

function validateLeg(h: MultiDayHike, n: number, leg: Leg, errors: string[]) {
  const at = `[${h.slug} day ${n}]`;
  if (leg.stops.length < 2) errors.push(`${at} needs at least two stops`);
  if (!leg.stops[leg.high]) errors.push(`${at} high index out of range`);
  else if (leg.stops.some((s) => s.elevation > leg.stops[leg.high].elevation)) errors.push(`${at} a stop is higher than the high point`);
  // The hills around the hike's base city (for Kathmandu, north to Helambu).
  const [minLat, maxLat, minLng, maxLng] = baseOf(h).bboxOvernight;
  for (const s of leg.stops) if (s.lat < minLat || s.lat > maxLat || s.lng < minLng || s.lng > maxLng) errors.push(`${at} ${s.name} is outside the area these hikes cover`);
  for (const match of leg.title.matchAll(/\(([\d,]+) m\)/g)) {
    const elev = Number(match[1].replace(/,/g, ""));
    const before = leg.title.slice(0, match.index).trimEnd();
    const name = [...SPOTS.keys()].filter((x) => before.endsWith(x)).sort((a, b) => b.length - a.length)[0];
    if (!name) errors.push(`${at} title gives ${elev} m after an unknown place`);
    else if (SPOTS.get(name) !== elev) errors.push(`${at} title gives ${name} as ${elev} m, places have ${SPOTS.get(name)} m`);
  }
  for (const match of leg.paras.join(" ").matchAll(/<strong>([^<]+?) \(([\d,]+) m\)<\/strong>/g)) {
    const known = SPOTS.get(match[1]);
    if (known === undefined) errors.push(`${at} description names ${match[1]}, which is not in the places`);
    else if (known !== Number(match[2].replace(/,/g, ""))) errors.push(`${at} description gives ${match[1]} as ${match[2]} m, places have ${known} m`);
  }
  const w = words(p(...leg.paras));
  if (w < 180) errors.push(`${at} description is thin (${w} words)`);
  const html = leg.paras.join(" ");
  if ((html.match(/<strong>/g) ?? []).length !== (html.match(/<\/strong>/g) ?? []).length) errors.push(`${at} unbalanced <strong> tags`);
  const times = leg.schedule.map(([t]) => toMinutes(t));
  if (times.some(Number.isNaN)) errors.push(`${at} schedule has a time not in "h:mm am" form`);
  if (times.some((t, i) => i > 0 && t <= times[i - 1])) errors.push(`${at} schedule times are not in order`);
  let r;
  try {
    r = loadRoute(h.slug, n);
  } catch (e) {
    errors.push((e as Error).message);
    return;
  }
  const mid = (leg.walkHours[0] + leg.walkHours[1]) / 2;
  const expected = r.distanceKm / 4.5 + r.ascentM / 500 + r.descentM / 1500;
  if (mid / expected < 0.6 || mid / expected > 1.8) errors.push(`${at} ${mid} h on foot looks wrong for ${r.distanceKm} km, +${r.ascentM}/-${r.descentM} m (estimate ${expected.toFixed(1)} h)`);
  if (!leg.untraced && Math.abs(r.terrainMax - leg.stops[leg.high].elevation) > 120)
    errors.push(`${at} the traced line reaches ${r.terrainMax} m but the high point is ${leg.stops[leg.high].name} at ${leg.stops[leg.high].elevation} m`);
}

function validate(h: MultiDayHike, known: Set<string>, errors: string[]) {
  const at = `[${h.slug}]`;
  if (h.slug !== slugify(h.title)) errors.push(`${at} slug should be ${slugify(h.title)}`);
  if (!WEEKDAYS.has(h.departureDay)) errors.push(`${at} bad departure day`);
  if (h.stays.length !== h.days.length - 1) errors.push(`${at} has ${h.days.length} days but ${h.stays.length} nights`);
  h.stays.forEach((st, i) => {
    const before = h.days[i];
    const after = h.days[i + 1];
    if (before && before.stops.at(-1) !== st.place && !before.transfer) errors.push(`${at} day ${i + 1} does not end at the night's stop ${st.place.name}`);
    if (after && after.stops[0] !== st.place && !after.transfer) errors.push(`${at} day ${i + 2} does not start at the night's stop ${st.place.name}`);
    if (before && !/night|dinner/i.test(before.paras.join(" "))) errors.push(`${at} day ${i + 1} never mentions the night`);
  });
  if (h.overview.length < 2 || h.overview.length > 3) errors.push(`${at} overview must be 2–3 paragraphs`);
  if (h.highlights.length !== 5) errors.push(`${at} expected 5 highlights`);
  if (h.gallery.length < 4) errors.push(`${at} gallery has only ${h.gallery.length} photos`);
  if (new Set(h.gallery.map((x) => x.id)).size !== h.gallery.length) errors.push(`${at} gallery repeats a photo`);
  if (h.meta.title.length > 70) errors.push(`${at} meta title is ${h.meta.title.length} chars`);
  if (h.meta.description.length > 160) errors.push(`${at} meta description is ${h.meta.description.length} chars`);
  for (const s of h.similar) if (!known.has(s)) errors.push(`${at} similar hike ${s} does not exist`);
  h.days.forEach((leg, i) => validateLeg(h, i + 1, leg, errors));
  if (errors.some((e) => e.startsWith(at) && e.includes("route file"))) return;
  const faqs = buildFaqs(h, facts(h));
  if (new Set(faqs.map((q) => q.question)).size !== faqs.length) errors.push(`${at} has a repeated FAQ question`);
  if (/undefined|NaN|\$\{/.test(JSON.stringify(generatedFields(h)) + JSON.stringify(faqs) + JSON.stringify(buildDays(h)))) errors.push(`${at} copy contains an unfilled value`);
}

function summary(h: MultiDayHike) {
  const f = facts(h);
  const day = (d: (typeof f.days)[number], n: number) => `day ${n}: ${d.km} km${d.untraced ? " (est.)" : ""} +${d.ascent}/-${d.descent} m ${d.hours} h`;
  console.log(
    `\n${h.title}  /${CATEGORY_SLUG}/${h.slug}\n` +
      `  ${h.difficulty} · ${f.days.map((d, i) => day(d, i + 1)).join(" · ")}\n` +
      `  max ${f.high.name} ${f.high.elevation} m · nights: ${h.stays.map((x) => `${x.name} (${x.class})`).join(", ")} · ${h.departureDay}\n` +
      `  from $${basePrice(h)} · ${pricingTiers(h).map(([g, usd]) => `${g}: $${usd}`).join(", ")}${h.fees.length ? ` · fees $${h.fees.reduce((a, x) => a + x.usd, 0)}` : ""}\n` +
      `  map: ${buildGeoJson(h) ? "traced" : "estimated"} · Meta (${h.meta.description.length}): ${h.meta.title}`,
  );
}

function show(h: MultiDayHike) {
  const f = facts(h);
  const strip = (s: string) => s.replace(/<\/(p|li)>/g, "\n").replace(/<[^>]+>/g, "").replace(/\n+/g, "\n  ").trim();
  console.log(`\n${"=".repeat(80)}\n${h.title}\n${"=".repeat(80)}`);
  console.log(`OVERVIEW\n  ${strip(p(...h.overview))}`);
  for (const d of buildDays(h)) console.log(`DAY ${d.dayNumber}: ${d.title}  [${d.elevation}${d.accommodation ? ` · ${d.accommodation}` : ""}]\n  ${strip(d.description)}`);
  for (const s of buildCustomSections(h, f)) console.log(`${s.data.heading.toUpperCase()}\n  ${strip(s.data.content)}`);
  console.log(`INCLUSIONS\n  ${strip(buildInclusions(h, f))}\nEXCLUSIONS\n  ${strip(buildExclusions(h))}\nFAQS`);
  for (const q of buildFaqs(h, f)) console.log(`  Q: ${q.question}\n     ${q.answer}`);
}

// ── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const wanted = HIKES.filter((h) => !only.size || only.has(h.slug));
  if (only.size && wanted.length !== only.size) throw new Error(`no definition for: ${[...only].filter((s) => !HIKES.some((h) => h.slug === s)).join(", ")}`);

  // Similar hikes may also be existing pages elsewhere on the site, such as the Trekking treks.
  const dbSlugs = (await prisma.trek.findMany({ select: { slug: true } })).map((t) => t.slug);
  const known = new Set([...SETS.flatMap((x) => x.hikes.map((h) => h.slug)), ...DAY_HIKES.map((h) => h.slug), ...POKHARA_DAY_HIKES.map((h) => h.slug), EXISTING_PHULCHOKI, ...dbSlugs]);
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
  const existing = await prisma.trek.findMany({ where: { slug: { in: wanted.map((h) => h.slug) } }, select: { id: true, slug: true, categoryId: true } });
  const clash = existing.filter((e) => e.categoryId !== category.id);
  if (clash.length) throw new Error(`slug already used in another category: ${clash.map((c) => c.slug).join(", ")}`);
  const existingSlugs = new Set(existing.map((e) => e.slug));

  const idsFor = async (slugs: string[]) => {
    const rows = await prisma.trek.findMany({ where: { slug: { in: slugs } }, select: { id: true, slug: true } });
    const ids = new Map(rows.map((r) => [r.slug, r.id]));
    return slugs.flatMap((s) => (ids.has(s) ? [ids.get(s)!] : []));
  };

  // --compare: report which generated fields differ from what is in the database (nothing is written).
  if (args.includes("--compare")) {
    for (const h of wanted) {
      const row = await prisma.trek.findUnique({
        where: { slug: h.slug },
        include: { itinerary: { orderBy: { dayNumber: "asc" } }, faqs: true, pricingTiers: true },
      });
      if (!row) {
        console.log(`MISSING ${h.slug}`);
        continue;
      }
      const gen = generatedFields(h) as Record<string, unknown>;
      const diffs = Object.keys(gen).filter((k) => JSON.stringify(gen[k] ?? null) !== JSON.stringify((row as Record<string, unknown>)[k] ?? null));
      const days = buildDays(h);
      if (JSON.stringify(days) !== JSON.stringify(row.itinerary.map((d) => ({ dayNumber: d.dayNumber, title: d.title, description: d.description, elevation: d.elevation, accommodation: d.accommodation, placeDescription: d.placeDescription }))))
        diffs.push("itinerary");
      const faqs = buildFaqs(h, facts(h));
      if (JSON.stringify(faqs.map((q) => [q.question, q.answer]).sort()) !== JSON.stringify(row.faqs.map((q) => [q.question, q.answer]).sort())) diffs.push("faqs");
      if (JSON.stringify(pricingTiers(h).sort()) !== JSON.stringify(row.pricingTiers.map((t) => [t.groupSize, t.pricePerPerson]).sort())) diffs.push("pricing");
      console.log(`${diffs.length ? "DIFFERS" : "SAME   "} ${h.slug}${diffs.length ? ` · ${diffs.join(", ")}` : ""}`);
    }
    return;
  }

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
            itinerary: { create: buildDays(h) },
            faqs: { create: buildFaqs(h, facts(h)) },
            pricingTiers: { create: pricingTiers(h).map(([groupSize, pricePerPerson]) => ({ groupSize, pricePerPerson })) },
          },
        }),
      ]);
    }
    console.log(APPLY ? "\nSynced. Run `npm run cache:reset` so the pages pick it up." : "\nDry run — re-run with --apply.");
    return;
  }

  const region = await prisma.categoryRegion.findUnique({ where: { slug_categoryId: { slug: REGION.slug, categoryId: category.id } }, select: { id: true } });
  const toCreate = wanted.filter((h) => !existingSlugs.has(h.slug));
  console.log("");
  if (!region) console.log(`REGION  ${REGION.name} (${REGION.slug}) will be created in /${CATEGORY_SLUG}`);
  for (const h of wanted.filter((h) => existingSlugs.has(h.slug))) console.log(`SKIP    ${h.slug} — already in the database`);
  for (const h of toCreate) console.log(`CREATE  ${h.slug} as ${PUBLISH ? "published" : "draft"}`);
  if (!APPLY) {
    console.log("\nDry run — re-run with --apply [--publish].");
    return;
  }

  const regionId =
    region?.id ??
    (await (async () => {
      const last = await prisma.categoryRegion.aggregate({ where: { categoryId: category.id }, _max: { sortOrder: true } });
      const row = await prisma.categoryRegion.create({ data: { name: REGION.name, slug: REGION.slug, categoryId: category.id, sortOrder: (last._max.sortOrder ?? -1) + 1 } });
      console.log(`  created region ${REGION.name}`);
      return row.id;
    })());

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
        itinerary: { create: buildDays(h) },
        pricingTiers: { create: pricingTiers(h).map(([groupSize, pricePerPerson]) => ({ groupSize, pricePerPerson })) },
        faqs: { create: buildFaqs(h, facts(h)) },
        galleryImages: { create: h.gallery.map(({ id, alt, caption }) => ({ imageId: id, alt, caption })) },
      },
      select: { id: true },
    });
    created.push({ id: row.id, slug: h.slug });
    console.log(`  created ${h.slug}`);
  }
  for (const c of created) {
    const h = HIKES.find((x) => x.slug === c.slug)!;
    await prisma.trek.update({ where: { id: c.id }, data: { similarTrekIds: JSON.stringify(await idsFor(h.similar)) } });
  }

  if (created.length) {
    const settings = await prisma.siteSetting.findUnique({ where: { id: "site-settings" }, select: { categoryDropdownTreks: true } });
    if (settings) {
      const picks = JSON.parse(settings.categoryDropdownTreks || "{}") as Record<string, string[]>;
      const list = picks[CATEGORY_SLUG] ?? [];
      const add = created.filter((c) => MENU_PICKS.includes(c.slug)).map((c) => c.id).filter((id) => !list.includes(id));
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
