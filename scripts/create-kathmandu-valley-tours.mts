/**
 * Build a city-tour region of the Tour category (/tour) from a set of tours:
 *
 *   --set kathmandu (default)  "City Tour in Kathmandu Valley", from ./kathmandu-valley-tours
 *   --set pokhara              "Pokhara City Tour", from ./pokhara/city-tours.ts
 *
 * Each set renames the city's old region (e.g. "Kathmandu", "Pokhara") so the
 * tours already in it sit with the new ones.
 *
 * The region: /tour had a "Kathmandu" region (slug kathmandu) holding the
 * Kathmandu City Tour, the Kathmandu Nagarkot Tour and the Champadevi Day
 * Hike. --apply renames it to "City Tour in Kathmandu Valley" (slug
 * city-tour-in-kathmandu-valley) and relabels those three pages, so they sit
 * with the new tours rather than beside a second Kathmandu tab in the mega
 * menu. If neither region exists, it is created after the others.
 *
 * A slug that already exists is skipped unless --sync is given, which rewrites
 * every generated field of the existing page (itinerary, copy, FAQs, prices,
 * add-ons, map and SEO) but leaves the hero image, gallery and status alone.
 * Admin edits to the rewritten fields are lost.
 *
 * Every command takes --set <key>; without it the Kathmandu set is used.
 *
 *   npx tsx scripts/create-kathmandu-valley-tours.mts                    # dry run: validate and summarise
 *   npx tsx scripts/create-kathmandu-valley-tours.mts --show [<slug>]    # also print days, sections and FAQs
 *   npx tsx scripts/create-kathmandu-valley-tours.mts --compare          # generated fields vs the database
 *   npx tsx scripts/create-kathmandu-valley-tours.mts --apply [--publish] [<slug> ...]
 *   npx tsx scripts/create-kathmandu-valley-tours.mts --sync [--apply] [<slug> ...]
 *
 * New tours are added to the Tour mega menu. Afterwards run `npm run cache:reset`
 * and revalidate the layout and /tour (see the output).
 */
import "dotenv/config";
import { prisma } from "../lib/prisma";
import {
  basePrice,
  buildCustomSections,
  buildDays,
  buildExclusions,
  buildFaqs,
  buildInclusions,
  buildSectionData,
  buildSectionOrder,
  buildWaypoints,
  isDayTour,
  mapView,
} from "./kathmandu-valley-tours/content";
import { TOURS as KATHMANDU_TOURS } from "./kathmandu-valley-tours/tours";
import type { ValleyTour } from "./kathmandu-valley-tours/types";
import { m } from "./new-treks/types";
import { POKHARA_TOURS } from "./pokhara/city-tours";

const CATEGORY_SLUG = "tour";
const SETS: Record<string, { region: { name: string; slug: string }; oldRegionSlug: string; tours: ValleyTour[] }> = {
  kathmandu: { region: { name: "City Tour in Kathmandu Valley", slug: "city-tour-in-kathmandu-valley" }, oldRegionSlug: "kathmandu", tours: KATHMANDU_TOURS },
  pokhara: { region: { name: "Pokhara City Tour", slug: "pokhara-city-tour" }, oldRegionSlug: "pokhara", tours: POKHARA_TOURS },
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
const { region: REGION, oldRegionSlug: OLD_REGION_SLUG, tours: TOURS } = SETS[setKey];
/** Every tour in every set, for checking similar-tour links across cities. */
const ALL_TOURS = Object.values(SETS).flatMap((x) => x.tours);
const only = new Set(args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--set"));

const words = (html: string) => html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;

/** Every generated column, shared by create, --sync and --compare. */
function generatedFields(t: ValleyTour) {
  return {
    title: t.title,
    price: basePrice(t),
    duration: t.days.length,
    difficulty: t.difficulty,
    maxGroupSize: t.maxGroupSize,
    maxAltitude: Math.max(...t.days.flatMap((d) => d.stops.map((s) => s.elevation))),
    bestTime: t.bestTime,
    overview: t.overview.map((x) => `<p>${x}</p>`).join(""),
    inclusions: buildInclusions(t),
    exclusions: buildExclusions(t),
    customSections: JSON.stringify(buildCustomSections(t)),
    sectionData: JSON.stringify(buildSectionData(t)),
    sectionOrder: JSON.stringify(buildSectionOrder(t)),
    addons: JSON.stringify(t.addons),
    fixedDepartureDays: JSON.stringify([t.departureDay]),
    waypoints: JSON.stringify(buildWaypoints(t)),
    geoJsonData: null,
    ...mapView(t),
    pitch: 45,
    metaTitle: t.meta.title,
    metaDescription: t.meta.description,
    keywords: t.meta.keywords,
    tags: t.meta.tags,
  };
}

// ── Validation ──────────────────────────────────────────────────────────────

/** Hand-written pages a generated tour may list as similar. */
const EXISTING_PAGES = ["kathmandu-city-tour", "kathmandu-nagarkot-tour", "pokhara-city-tour", "pokhara-kathmandu-chitwan-tour", "chitwan-tour", "lumbini-tour"];

function validate(t: ValleyTour, errors: string[]) {
  const at = `[${t.slug}]`;
  const known = new Set(ALL_TOURS.map((x) => x.slug));

  if (!WEEKDAYS.has(t.departureDay)) errors.push(`${at} bad departureDay "${t.departureDay}"`);
  if (t.overview.length !== 2) errors.push(`${at} overview must be 2 paragraphs`);
  if (t.highlights.length !== 5) errors.push(`${at} expected 5 highlights, got ${t.highlights.length}`);
  if (t.facts.length < 6) errors.push(`${at} only ${t.facts.length} tour facts`);
  if (t.sections.length < 3) errors.push(`${at} only ${t.sections.length} detail sections`);
  if (isDayTour(t) !== Boolean(t.schedule)) errors.push(`${at} a day tour needs a schedule, and only a day tour has one`);
  if (t.schedule && t.schedule.length < 4) errors.push(`${at} only ${t.schedule.length} schedule rows`);
  const faqs = buildFaqs(t);
  if (new Set(faqs.map((f) => f.question)).size !== faqs.length) errors.push(`${at} has a repeated FAQ question`);
  if (t.meta.description.length > 160) errors.push(`${at} meta description is ${t.meta.description.length} chars`);
  if (t.meta.title.length > 70) errors.push(`${at} meta title is ${t.meta.title.length} chars`);
  if (t.similar.includes(t.slug)) errors.push(`${at} lists itself as similar`);
  if (t.gallery.length < 4) errors.push(`${at} has only ${t.gallery.length} gallery photos`);
  if (new Set(t.gallery.map((x) => x.id)).size !== t.gallery.length) errors.push(`${at} repeats a gallery photo`);
  if (!t.heroImage.startsWith("big-sky-treks/")) errors.push(`${at} hero image "${t.heroImage}" is not a library photo`);
  if (t.days.at(-1)!.stay !== null) errors.push(`${at} the last day should not book a hotel`);
  if (t.fees.some((f) => !(f.usd > 0))) errors.push(`${at} has a fee without a price`);
  for (const s of t.similar) if (!known.has(s) && !EXISTING_PAGES.includes(s)) errors.push(`${at} similar "${s}" is not a known tour`);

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
    // Every "(1,234 m)" in a title must follow one of the day's stops, at the elevation the definition gives it.
    const names = new Map(d.stops.map((s) => [s.name, s.elevation]));
    for (const match of d.title.matchAll(/\(([\d,]+) m\)/g)) {
      const elev = Number(match[1].replace(/,/g, ""));
      const before = d.title.slice(0, match.index).trimEnd();
      const place = [...names.keys()].find((name) => before.endsWith(name));
      if (!place) errors.push(`${n} title gives ${elev} m after "${before.split(" ").at(-1)}", which is not one of the day's stops`);
      else if (names.get(place) !== elev) errors.push(`${n} title gives ${place} as ${elev} m, the definition has ${names.get(place)} m`);
    }
    if (!d.stops.length) errors.push(`${n} has no stops`);
    for (const s of d.stops) if (s.lat < 26 || s.lat > 31 || s.lng < 79 || s.lng > 89) errors.push(`${n} ${s.name} is outside Nepal`);
    const w = words(d.paras.join(" "));
    if (w < 150) errors.push(`${n} description is thin (${w} words)`);
  }

  const text = JSON.stringify(generatedFields(t)) + JSON.stringify(faqs) + JSON.stringify(buildDays(t));
  if (/undefined|NaN|\$\{/.test(text)) errors.push(`${at} copy contains an unfilled value`);
}

function show(t: ValleyTour, full: boolean) {
  const f = generatedFields(t);
  const fee = t.fees.reduce((a, x) => a + x.usd, 0);
  console.log(`\n${t.title}  /${CATEGORY_SLUG}/${t.slug}`);
  console.log(
    `  ${f.duration} day(s) · ${t.difficulty} · max ${m(f.maxAltitude)} · ${t.departureDay} · max ${t.maxGroupSize} · from $${f.price} · ` +
      t.pricing.map(([band, usd]) => `${band}: $${usd}`).join(", ") +
      ` · fees $${fee.toFixed(2)}`,
  );
  console.log(`  map: ${buildWaypoints(t).map((w) => (w.dayNumber ? `${w.dayNumber}:` : "") + w.label).join(" → ")} · zoom ${f.zoom}`);
  console.log(`  meta (${t.meta.title.length}/${t.meta.description.length}): ${t.meta.title}`);
  if (!full) return;
  for (const d of buildDays(t)) console.log(`  Day ${d.dayNumber}  ${d.title} (${words(d.description)} words · ${d.elevation} · ${d.accommodation ?? "own hotel"})`);
  console.log(`  Sections: ${buildCustomSections(t).map((s) => s.data.heading).join(" | ")}`);
  console.log(`  FAQs (${buildFaqs(t).length}): ${buildFaqs(t).map((q) => q.question).join(" | ")}`);
  console.log(`  Add-ons: ${t.addons.map((x) => `${x.title} $${x.pricePerUnit}/${x.unit}`).join(", ") || "none"}`);
  console.log(`  Hero: ${t.heroImage} · Gallery: ${t.gallery.length} · Similar: ${t.similar.join(", ")}`);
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
  if (errors.length) {
    console.error("Definition errors:\n" + errors.map((e) => "  - " + e).join("\n"));
    process.exitCode = 1;
    return;
  }
  for (const t of wanted) show(t, SHOW);

  const category = await prisma.category.findUnique({ where: { slug: CATEGORY_SLUG }, select: { id: true } });
  if (!category) throw new Error(`no "${CATEGORY_SLUG}" category`);

  // A slug is unique across categories, so a clash anywhere stops the run.
  const existing = await prisma.trek.findMany({
    where: { slug: { in: wanted.map((t) => t.slug) } },
    select: { id: true, slug: true, categoryId: true },
  });
  const clash = existing.filter((e) => e.categoryId !== category.id);
  if (clash.length) throw new Error(`slug already used in another category: ${clash.map((c) => c.slug).join(", ")}`);
  const existingSlugs = new Set(existing.map((e) => e.slug));

  const similarIds = async (t: ValleyTour) => {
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
      const diffs = Object.keys(gen).filter((k) => JSON.stringify(gen[k] ?? null) !== JSON.stringify((row as Record<string, unknown>)[k] ?? null));
      const days = row.itinerary.map((d) => ({
        dayNumber: d.dayNumber,
        title: d.title,
        description: d.description,
        elevation: d.elevation,
        accommodation: d.accommodation,
        placeDescription: d.placeDescription,
      }));
      if (JSON.stringify(buildDays(t)) !== JSON.stringify(days)) diffs.push("itinerary");
      if (JSON.stringify(buildFaqs(t).map((q) => [q.question, q.answer]).sort()) !== JSON.stringify(row.faqs.map((q) => [q.question, q.answer]).sort())) diffs.push("faqs");
      if (JSON.stringify([...t.pricing].sort()) !== JSON.stringify(row.pricingTiers.map((x) => [x.groupSize, x.pricePerPerson]).sort())) diffs.push("pricing");
      console.log(`${diffs.length ? "DIFFERS" : "SAME   "} ${t.slug}${diffs.length ? ` · ${diffs.join(", ")}` : ""}`);
    }
    return;
  }

  if (SYNC) {
    for (const t of wanted) {
      const trek = existing.find((e) => e.slug === t.slug);
      if (!trek) {
        console.log(`\nSKIP    ${t.slug} — not in the database`);
        continue;
      }
      console.log(`\nSYNC    ${t.slug} · itinerary, copy, FAQs, prices, add-ons, map, SEO (hero, gallery and status kept)`);
      if (!APPLY) continue;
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
            faqs: { create: buildFaqs(t) },
            pricingTiers: { create: t.pricing.map(([groupSize, pricePerPerson]) => ({ groupSize, pricePerPerson })) },
          },
        }),
      ]);
    }
    console.log(APPLY ? "\nSynced. Clear the cache so the pages pick it up." : "\nDry run — re-run with --apply.");
    return;
  }

  const regions = await prisma.categoryRegion.findMany({ where: { categoryId: category.id }, select: { id: true, name: true, slug: true } });
  const target = regions.find((r) => r.slug === REGION.slug);
  const old = regions.find((r) => r.slug === OLD_REGION_SLUG);
  const toCreate = wanted.filter((t) => !existingSlugs.has(t.slug));
  console.log("");
  if (target) console.log(`REGION  ${REGION.name} already exists`);
  else if (old) console.log(`REGION  rename "${old.name}" (${old.slug}) → "${REGION.name}" (${REGION.slug}); its tours move with it`);
  else console.log(`REGION  ${REGION.name} (${REGION.slug}) will be created in /${CATEGORY_SLUG}`);
  for (const t of wanted.filter((x) => existingSlugs.has(x.slug))) console.log(`SKIP    ${t.slug} — already in the database`);
  for (const t of toCreate) console.log(`CREATE  ${t.slug} as ${PUBLISH ? "published" : "draft"}`);

  if (!APPLY) {
    console.log("\nDry run — re-run with --apply [--publish].");
    return;
  }

  let regionId: string;
  if (target) regionId = target.id;
  else if (old) {
    await prisma.categoryRegion.update({ where: { id: old.id }, data: { name: REGION.name, slug: REGION.slug } });
    const moved = await prisma.trek.updateMany({ where: { regionId: old.id }, data: { region: REGION.name } });
    console.log(`  renamed region ${old.name} → ${REGION.name} (${moved.count} existing tour(s) relabelled)`);
    regionId = old.id;
  } else {
    const last = await prisma.categoryRegion.aggregate({ where: { categoryId: category.id }, _max: { sortOrder: true } });
    regionId = (
      await prisma.categoryRegion.create({
        data: { name: REGION.name, slug: REGION.slug, categoryId: category.id, sortOrder: (last._max.sortOrder ?? -1) + 1 },
      })
    ).id;
    console.log(`  created region ${REGION.name}`);
  }

  // Create every page first, then fill in similar tours, which point at each other.
  const created: { id: string; t: ValleyTour }[] = [];
  for (const t of toCreate) {
    const row = await prisma.trek.create({
      data: {
        ...generatedFields(t),
        slug: t.slug,
        categoryId: category.id,
        regionId,
        region: REGION.name,
        heroImage: t.heroImage,
        customStartDates: JSON.stringify([]),
        status: PUBLISH ? "published" : "draft",
        ...(PUBLISH ? { publishedAt: new Date() } : {}),
        itinerary: { create: buildDays(t) },
        pricingTiers: { create: t.pricing.map(([groupSize, pricePerPerson]) => ({ groupSize, pricePerPerson })) },
        faqs: { create: buildFaqs(t) },
        galleryImages: { create: t.gallery.map(({ id, alt, caption }) => ({ imageId: id, alt, caption })) },
      },
      select: { id: true },
    });
    created.push({ id: row.id, t });
    console.log(`  created ${t.slug}`);
  }
  for (const { id, t } of created) await prisma.trek.update({ where: { id }, data: { similarTrekIds: JSON.stringify(await similarIds(t)) } });

  // The mega menu lists only the tours picked for it, grouped by region in pick order.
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
