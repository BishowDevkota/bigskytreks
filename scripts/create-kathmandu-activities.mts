/**
 * Create the "Activities" category (/activities) and one of its regions with
 * its one-day activities:
 *
 *   --set kathmandu (default)  "Outdoor Activities in Kathmandu", from ./kathmandu-activities
 *   --set pokhara              "Outdoor Activities in Pokhara", from ./pokhara/activities.ts
 *
 * The category and region are created if they do not exist yet; the category
 * goes after the existing ones, so it appears last in the main navigation.
 *
 * A slug that already exists is skipped unless --sync is given, which rewrites
 * every generated field of the existing page (itinerary, copy, FAQs, prices,
 * add-ons, map and SEO) but leaves the hero image, gallery and status alone.
 * Admin edits to the rewritten fields are lost.
 *
 * No photos are set: the library has none of these activities, so the hero
 * and gallery are left for the admin to upload.
 *
 *   npx tsx scripts/kathmandu-activities/build-routes.mts          # first: the bike and river lines
 *   npx tsx scripts/create-kathmandu-activities.mts                # dry run: validate and summarise
 *   npx tsx scripts/create-kathmandu-activities.mts --show [<slug>]
 *   npx tsx scripts/create-kathmandu-activities.mts --compare      # generated fields vs the database
 *   npx tsx scripts/create-kathmandu-activities.mts --apply [--publish] [<slug> ...]
 *   npx tsx scripts/create-kathmandu-activities.mts --sync [--apply] [<slug> ...]
 *
 * New pages are added to the Activities mega menu. Afterwards run
 * `npm run cache:reset` and revalidate the layout and /activities (see the output).
 */
import "dotenv/config";
import { prisma } from "../lib/prisma";
import { ACTIVITIES as KATHMANDU_ACTIVITIES } from "./kathmandu-activities/activities";
import { baseOf } from "./kathmandu-day-hikes/content";
import { POKHARA_ACTIVITIES } from "./pokhara/activities";
import {
  buildCustomSections,
  buildExclusions,
  buildFaqs,
  buildInclusions,
  buildSectionData,
  buildSectionOrder,
  loadRoute,
} from "./kathmandu-activities/content";
import type { Activity } from "./kathmandu-activities/types";
import { m, p } from "./new-treks/types";

const CATEGORY = {
  name: "Activities",
  slug: "activities",
  icon: "🪂",
  description: "Bungee jumping, white water rafting, paragliding, rock climbing, mountain biking and ziplining, as day trips from Kathmandu.",
  metaTitle: "Adventure Activities in Nepal | Big Sky Treks",
  metaDescription:
    "Outdoor activities from Kathmandu with Big Sky Treks: the 160 m Bhote Koshi bungee, white water rafting, tandem paragliding, rock climbing, mountain biking and the Dhulikhel zipline.",
};
const SETS: Record<string, { region: { name: string; slug: string }; activities: Activity[] }> = {
  kathmandu: { region: { name: "Outdoor Activities in Kathmandu", slug: "outdoor-activities-in-kathmandu" }, activities: KATHMANDU_ACTIVITIES },
  pokhara: { region: { name: "Outdoor Activities in Pokhara", slug: "outdoor-activities-in-pokhara" }, activities: POKHARA_ACTIVITIES },
};
const WEEKDAYS = new Set(["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]);

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const PUBLISH = args.includes("--publish");
const SYNC = args.includes("--sync");
const SHOW = args.includes("--show");
const COMPARE = args.includes("--compare");
const setKey = args.includes("--set") ? args[args.indexOf("--set") + 1] : "kathmandu";
if (!SETS[setKey]) {
  console.error(`Unknown set "${setKey}"; choose ${Object.keys(SETS).join(" | ")}`);
  process.exit(1);
}
const { region: REGION, activities: ACTIVITIES } = SETS[setKey];
const ALL_ACTIVITIES = Object.values(SETS).flatMap((x) => x.activities);
const only = new Set(args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--set"));

const words = (html: string) => html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;

// ── Builders ────────────────────────────────────────────────────────────────

function buildDay(a: Activity) {
  return {
    dayNumber: 1,
    title: a.dayTitle,
    description: p(...a.paras) + `<p><em>Meals: ${a.meals} | Accommodation: Your ${baseOf(a).city} hotel</em></p>`,
    elevation: m(a.site.elevation),
    accommodation: null,
    placeDescription: a.site.placeDescription,
  };
}

/** One numbered pin per stop, in the order of the day. */
const buildWaypoints = (a: Activity) =>
  a.stops.map((s) => ({ lng: s.lng, lat: s.lat, label: s.label ?? s.name, description: s.placeDescription }));

/** Fit the pins and any traced line; a single pin gets a close local view. */
function mapView(a: Activity) {
  const line = loadRoute(a)?.geojson?.geometry.coordinates ?? [];
  const pts = [...a.stops.map((s) => [s.lng, s.lat] as [number, number]), ...line];
  const lats = pts.map(([, lat]) => lat);
  const lngs = pts.map(([lng]) => lng);
  const span = Math.max(Math.max(...lats) - Math.min(...lats), Math.max(...lngs) - Math.min(...lngs));
  return {
    centerLat: Number(((Math.min(...lats) + Math.max(...lats)) / 2).toFixed(5)),
    centerLng: Number(((Math.min(...lngs) + Math.max(...lngs)) / 2).toFixed(5)),
    zoom: span === 0 ? 12.5 : span > 0.08 ? 11.5 : span > 0.04 ? 12.5 : 13.5,
  };
}

/** "From" price: the per-person rate for the largest group. */
const basePrice = (a: Activity) => Math.min(...a.pricing.map(([, usd]) => usd));

/** Every generated column, shared by create, --sync and --compare. */
function generatedFields(a: Activity) {
  const route = loadRoute(a);
  return {
    title: a.title,
    price: basePrice(a),
    duration: 1,
    difficulty: a.difficulty,
    maxGroupSize: a.maxGroupSize,
    maxAltitude: a.site.elevation,
    bestTime: a.bestTime,
    overview: p(...a.overview),
    inclusions: buildInclusions(a),
    exclusions: buildExclusions(a),
    customSections: JSON.stringify(buildCustomSections(a)),
    sectionData: JSON.stringify(buildSectionData(a)),
    sectionOrder: JSON.stringify(buildSectionOrder(a)),
    addons: JSON.stringify(a.addons),
    fixedDepartureDays: JSON.stringify([a.departureDay]),
    waypoints: JSON.stringify(buildWaypoints(a)),
    geoJsonData: route?.geojson ? JSON.stringify(route.geojson) : null,
    ...mapView(a),
    pitch: 45,
    metaTitle: a.meta.title,
    metaDescription: a.meta.description,
    keywords: a.meta.keywords,
    tags: a.meta.tags,
  };
}

// ── Validation ──────────────────────────────────────────────────────────────

function validate(a: Activity, errors: string[]) {
  const at = `[${a.slug}]`;
  const known = new Map([...a.stops, a.site].flatMap((s) => [[s.name, s.elevation], ...(s.label ? [[s.label, s.elevation]] : [])] as [string, number][]));

  if (!WEEKDAYS.has(a.departureDay)) errors.push(`${at} bad departureDay "${a.departureDay}"`);
  if (a.overview.length !== 2) errors.push(`${at} overview must be 2 paragraphs`);
  if (a.highlights.length !== 5) errors.push(`${at} expected 5 highlights, got ${a.highlights.length}`);
  if (a.facts.length < 6) errors.push(`${at} only ${a.facts.length} activity facts`);
  if (a.schedule.length < 4) errors.push(`${at} only ${a.schedule.length} schedule rows`);
  if (a.sections.length < 3) errors.push(`${at} only ${a.sections.length} detail sections`);
  const faqs = buildFaqs(a);
  if (new Set(faqs.map((f) => f.question)).size !== faqs.length) errors.push(`${at} has a repeated FAQ question`);
  if (a.meta.description.length > 160) errors.push(`${at} meta description is ${a.meta.description.length} chars`);
  if (a.meta.title.length > 70) errors.push(`${at} meta title is ${a.meta.title.length} chars`);
  if (a.similar.includes(a.slug)) errors.push(`${at} lists itself as similar`);
  if (!a.stops.includes(a.site)) errors.push(`${at} the site is not one of the map stops`);

  // Pricing bands must run 1…100 without gaps or overlaps, cheaper as the group grows.
  let next = 1;
  let last = Infinity;
  for (const [band, usd] of a.pricing) {
    const [lo, hi] = band.split("-").map(Number);
    if (lo !== next || !(hi >= lo)) errors.push(`${at} pricing band "${band}" does not follow on from ${next - 1}`);
    if (usd >= last) errors.push(`${at} pricing band "${band}" ($${usd}) is not cheaper than the band before`);
    next = hi + 1;
    last = usd;
  }
  if (next !== 101) errors.push(`${at} pricing bands must end at 100`);

  // Every "(1,234 m)" in the day title must follow a known place, at the elevation the definition gives it.
  for (const match of a.dayTitle.matchAll(/\(([\d,]+) m\)/g)) {
    const elev = Number(match[1].replace(/,/g, ""));
    const before = a.dayTitle.slice(0, match.index).trimEnd();
    const place = [...known.keys()].find((name) => before.endsWith(name));
    if (!place) errors.push(`${at} day title gives ${elev} m after "${before.split(" ").at(-1)}", which is not a known place`);
    else if (known.get(place) !== elev) errors.push(`${at} day title gives ${place} as ${elev} m, the definition has ${known.get(place)} m`);
  }
  for (const s of a.stops) if (s.lat < 26 || s.lat > 31 || s.lng < 79 || s.lng > 89) errors.push(`${at} ${s.name} is outside Nepal`);
  const w = words(p(...a.paras));
  if (w < 90) errors.push(`${at} day description is thin (${w} words)`);

  try {
    const r = loadRoute(a);
    if (a.hasRoute && !r?.geojson) errors.push(`${at} route file has no line`);
  } catch (err) {
    errors.push((err as Error).message);
  }

  const text = JSON.stringify(generatedFields(a)) + JSON.stringify(faqs);
  if (/undefined|NaN|\$\{/.test(text)) errors.push(`${at} copy contains an unfilled value`);
}

function show(a: Activity, full: boolean) {
  const f = generatedFields(a);
  const r = loadRoute(a);
  console.log(`\n${a.title}  /${CATEGORY.slug}/${a.slug}`);
  console.log(
    `  ${a.difficulty} · ${m(a.site.elevation)} at ${a.site.label ?? a.site.name} · ${a.departureDay} · max ${a.maxGroupSize} · from $${f.price} · ` +
      a.pricing.map(([g, usd]) => `${g}: $${usd}`).join(", "),
  );
  console.log(`  map: ${a.stops.map((s) => s.name).join(" → ")}${r ? ` + line ${r.distanceKm} km` : ""} · zoom ${f.zoom} · Meta (${a.meta.description.length}): ${a.meta.title}`);
  if (!full) return;
  console.log(`  Day 1  ${a.dayTitle} (${words(buildDay(a).description)} words)`);
  console.log(`  Sections: ${buildCustomSections(a).map((s) => s.data.heading).join(" | ")}`);
  console.log(`  FAQs (${buildFaqs(a).length}): ${buildFaqs(a).map((q) => q.question).join(" | ")}`);
  console.log(`  Add-ons: ${a.addons.map((x) => `${x.title} $${x.pricePerUnit}/${x.unit}`).join(", ") || "none"}`);
  console.log(`  Similar: ${a.similar.join(", ")}`);
}

// ── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const wanted = ACTIVITIES.filter((a) => !only.size || only.has(a.slug));
  if (only.size && wanted.length !== only.size) {
    const missing = [...only].filter((s) => !ACTIVITIES.some((a) => a.slug === s));
    throw new Error(`no definition for: ${missing.join(", ")}`);
  }

  const errors: string[] = [];
  for (const a of wanted) validate(a, errors);
  if (errors.length) {
    console.error("Definition errors:\n" + errors.map((e) => "  - " + e).join("\n"));
    process.exitCode = 1;
    return;
  }
  for (const a of wanted) show(a, SHOW);

  // /activities must not already be a CMS page, or the page and the category would fight over the URL.
  const page = await prisma.page.findFirst({ where: { slug: CATEGORY.slug }, select: { id: true } });
  if (page) throw new Error(`a CMS page already uses the slug "${CATEGORY.slug}"`);

  const category = await prisma.category.findUnique({ where: { slug: CATEGORY.slug }, select: { id: true } });

  // A slug is unique across categories, so a clash anywhere stops the run.
  const existing = await prisma.trek.findMany({
    where: { slug: { in: wanted.map((a) => a.slug) } },
    select: { id: true, slug: true, categoryId: true },
  });
  const clash = existing.filter((e) => e.categoryId !== category?.id);
  if (clash.length) throw new Error(`slug already used in another category: ${clash.map((c) => c.slug).join(", ")}`);
  const existingSlugs = new Set(existing.map((e) => e.slug));

  const similarIds = async (a: Activity) => {
    const rows = await prisma.trek.findMany({ where: { slug: { in: a.similar } }, select: { id: true, slug: true } });
    const ids = new Map(rows.map((r) => [r.slug, r.id]));
    const missing = a.similar.filter((s) => !ids.has(s) && !ALL_ACTIVITIES.some((x) => x.slug === s));
    if (missing.length) console.log(`  note: similar pages not found, skipped: ${missing.join(", ")}`);
    return a.similar.flatMap((s) => (ids.has(s) ? [ids.get(s)!] : []));
  };

  if (COMPARE) {
    console.log("");
    for (const a of wanted) {
      const row = await prisma.trek.findUnique({
        where: { slug: a.slug },
        include: { itinerary: { orderBy: { dayNumber: "asc" } }, faqs: true, pricingTiers: true },
      });
      if (!row) {
        console.log(`MISSING ${a.slug}`);
        continue;
      }
      const gen = generatedFields(a) as Record<string, unknown>;
      const diffs = Object.keys(gen).filter((k) => JSON.stringify(gen[k] ?? null) !== JSON.stringify((row as Record<string, unknown>)[k] ?? null));
      const day = row.itinerary.map((d) => ({ dayNumber: d.dayNumber, title: d.title, description: d.description, elevation: d.elevation, accommodation: d.accommodation, placeDescription: d.placeDescription }));
      if (JSON.stringify([buildDay(a)]) !== JSON.stringify(day)) diffs.push("itinerary");
      if (JSON.stringify(buildFaqs(a).map((q) => [q.question, q.answer]).sort()) !== JSON.stringify(row.faqs.map((q) => [q.question, q.answer]).sort())) diffs.push("faqs");
      if (JSON.stringify([...a.pricing].sort()) !== JSON.stringify(row.pricingTiers.map((t) => [t.groupSize, t.pricePerPerson]).sort())) diffs.push("pricing");
      console.log(`${diffs.length ? "DIFFERS" : "SAME   "} ${a.slug}${diffs.length ? ` · ${diffs.join(", ")}` : ""}`);
    }
    return;
  }

  if (SYNC) {
    for (const a of wanted) {
      const trek = existing.find((e) => e.slug === a.slug);
      if (!trek) {
        console.log(`\nSKIP    ${a.slug} — not in the database`);
        continue;
      }
      console.log(`\nSYNC    ${a.slug} · itinerary, copy, FAQs, prices, add-ons, map, SEO (hero, gallery and status kept)`);
      if (!APPLY) continue;
      await prisma.$transaction([
        prisma.itineraryDay.deleteMany({ where: { trekId: trek.id } }),
        prisma.trekFaq.deleteMany({ where: { trekId: trek.id } }),
        prisma.pricingTier.deleteMany({ where: { trekId: trek.id } }),
        prisma.trek.update({
          where: { id: trek.id },
          data: {
            ...generatedFields(a),
            similarTrekIds: JSON.stringify(await similarIds(a)),
            itinerary: { create: [buildDay(a)] },
            faqs: { create: buildFaqs(a) },
            pricingTiers: { create: a.pricing.map(([groupSize, pricePerPerson]) => ({ groupSize, pricePerPerson })) },
          },
        }),
      ]);
    }
    console.log(APPLY ? "\nSynced. Clear the cache so the pages pick it up." : "\nDry run — re-run with --apply.");
    return;
  }

  const region = category
    ? await prisma.categoryRegion.findUnique({ where: { slug_categoryId: { slug: REGION.slug, categoryId: category.id } }, select: { id: true } })
    : null;
  const toCreate = wanted.filter((a) => !existingSlugs.has(a.slug));
  console.log("");
  if (!category) console.log(`CATEGORY ${CATEGORY.name} (/${CATEGORY.slug}) will be created`);
  if (!region) console.log(`REGION  ${REGION.name} (${REGION.slug}) will be created in /${CATEGORY.slug}`);
  for (const a of wanted.filter((x) => existingSlugs.has(x.slug))) console.log(`SKIP    ${a.slug} — already in the database`);
  for (const a of toCreate) console.log(`CREATE  ${a.slug} as ${PUBLISH ? "published" : "draft"}`);

  if (!APPLY) {
    console.log("\nDry run — re-run with --apply [--publish].");
    return;
  }

  const categoryId =
    category?.id ??
    (await (async () => {
      const last = await prisma.category.aggregate({ _max: { sort: true } });
      const row = await prisma.category.create({ data: { ...CATEGORY, status: "published", sort: (last._max.sort ?? -1) + 1 } });
      console.log(`  created category ${CATEGORY.name}`);
      return row.id;
    })());

  const regionId =
    region?.id ??
    (await (async () => {
      const last = await prisma.categoryRegion.aggregate({ where: { categoryId }, _max: { sortOrder: true } });
      const row = await prisma.categoryRegion.create({
        data: { name: REGION.name, slug: REGION.slug, categoryId, sortOrder: (last._max.sortOrder ?? -1) + 1 },
      });
      console.log(`  created region ${REGION.name}`);
      return row.id;
    })());

  // Create every page first, then fill in similar pages, which point at each other.
  const created: { id: string; a: Activity }[] = [];
  for (const a of toCreate) {
    const row = await prisma.trek.create({
      data: {
        ...generatedFields(a),
        slug: a.slug,
        categoryId,
        regionId,
        region: REGION.name,
        customStartDates: JSON.stringify([]),
        ...(a.heroImage ? { heroImage: a.heroImage } : {}),
        ...(a.gallery?.length ? { galleryImages: { create: a.gallery.map(({ id, alt, caption }) => ({ imageId: id, alt, caption })) } } : {}),
        status: PUBLISH ? "published" : "draft",
        ...(PUBLISH ? { publishedAt: new Date() } : {}),
        itinerary: { create: [buildDay(a)] },
        pricingTiers: { create: a.pricing.map(([groupSize, pricePerPerson]) => ({ groupSize, pricePerPerson })) },
        faqs: { create: buildFaqs(a) },
      },
      select: { id: true },
    });
    created.push({ id: row.id, a });
    console.log(`  created ${a.slug}`);
  }
  for (const { id, a } of created) await prisma.trek.update({ where: { id }, data: { similarTrekIds: JSON.stringify(await similarIds(a)) } });

  // The mega menu lists only the pages picked for it, so a category with no pick has an empty dropdown.
  if (created.length) {
    const settings = await prisma.siteSetting.findUnique({ where: { id: "site-settings" }, select: { categoryDropdownTreks: true } });
    if (settings) {
      const picks = JSON.parse(settings.categoryDropdownTreks || "{}") as Record<string, string[]>;
      const list = picks[CATEGORY.slug] ?? [];
      const added = created.map((c) => c.id).filter((id) => !list.includes(id));
      if (added.length) {
        picks[CATEGORY.slug] = [...list, ...added];
        await prisma.siteSetting.update({ where: { id: "site-settings" }, data: { categoryDropdownTreks: JSON.stringify(picks) } });
        console.log(`  added ${added.length} page(s) to the ${CATEGORY.slug} mega menu`);
      }
    }
  }

  console.log(
    `\nCreated ${created.length} page(s) as ${PUBLISH ? "published" : "drafts"}. ` +
      `Run \`npm run cache:reset\`, then revalidate: POST /api/revalidate {"path":"/","type":"layout"} and {"path":"/${CATEGORY.slug}"}.`,
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
