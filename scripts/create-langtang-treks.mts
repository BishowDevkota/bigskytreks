/**
 * Create the Langtang region trek pages defined in ./langtang-treks — the
 * Langtang Valley, Gosaikunda, the Tamang Heritage Trail, the Helambu
 * Circuit, Ama Yangri, the Ganja La, and the combinations of them. Every
 * package starts with the airport pickup in Kathmandu and finishes with the
 * airport drop on the last day.
 *
 * A slug that already exists in the database is skipped untouched — this
 * script only ever adds treks; the four original Langtang-region pages are
 * left as they are. Each new trek gets its itinerary, map pins (every
 * overnight stop), hero image, gallery photos reused from the existing
 * Langtang-region pages, pricing tiers, FAQs and similar treks.
 *
 *   npx tsx scripts/create-langtang-treks.mts                      # dry run
 *   npx tsx scripts/create-langtang-treks.mts --show [<slug> ...]  # print each trek's days
 *   npx tsx scripts/create-langtang-treks.mts --apply [--publish] [<slug> ...]
 *   npx tsx scripts/create-langtang-treks.mts --sync-prices [--apply]   # push price edits to existing treks
 *   npx tsx scripts/create-langtang-treks.mts --sync-places [--apply]   # push places.ts edits to existing treks
 *   npx tsx scripts/create-langtang-treks.mts --sync-content [--apply]  # replace FAQs, inclusions and add-ons
 */
import "dotenv/config";
import { prisma } from "../lib/prisma";
import {
  analyse,
  basePrice,
  buildAddons,
  buildCustomSections,
  buildExclusions,
  buildFaqs,
  buildHighlights,
  buildInclusions,
  buildMeta,
  buildOverview,
  buildSectionData,
  buildSectionOrder,
  buildSections,
  difficultyOf,
  familyOf,
  pricingTiers,
} from "./langtang-treks/content";
import { ALL_PHOTO_IDS, buildGallery } from "./langtang-treks/photos";
import { KATHMANDU, TITLE_ELEVATIONS } from "./langtang-treks/places";
import { LANGTANG_TREKS, type Area, type LangtangTrek, type Stage } from "./langtang-treks/stages";
import { slugify } from "./new-treks/content";
import { m, p, type Place } from "./new-treks/types";

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const PUBLISH = args.includes("--publish");
const SHOW = args.includes("--show");
const SYNC_PRICES = args.includes("--sync-prices");
const SYNC_PLACES = args.includes("--sync-places");
const SYNC_CONTENT = args.includes("--sync-content");
const only = new Set(args.filter((a) => !a.startsWith("--")));

const CATEGORY_SLUG = "trekking";
const REGION_SLUG = "langtang-region";
const REGION_NAME = "Langtang Region";
/** Same as the existing Langtang-region pages. */
const MAX_GROUP_SIZE = 20;
const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

/** The original Langtang-region pages, linked as similar treks after the new versions. */
const ORIGINAL: Partial<Record<Area, string>> = {
  langtang: "langtang-valley-trek",
  gosaikunda: "gosaikunda-lake-trek",
  tamang: "tamang-heritage-trek",
  helambu: "helambu-trek",
  "ama-yangri": "helambu-trek",
};

/** "Trek from Lama Hotel (2,470m) to Langtang Village (3,430m)" → [["Lama Hotel", 2470], ["Langtang Village", 3430]] */
function titlePlaces(title: string): [string, number][] {
  const found = [...title.matchAll(/(?:from |to |via |at |and )([A-Z][A-Za-z' ]+?) \(([\d,]+)m\)/g)];
  const city = title.match(/\((Kathmandu) – ([\d,]+)m\)/);
  // "and Back to Kyanjin Gompa" → "Kyanjin Gompa": the name is whatever follows the last keyword.
  const name = (raw: string) => raw.split(/\b(?:from|to|via|at|and|Back|Trek|Drive) /).at(-1)!.trim();
  return [...found, ...(city ? [city] : [])].map((x) => [name(x[1]), Number(x[2].replace(/,/g, ""))]);
}

/** Where the day ends: the night stop, or the airport on the departure day. */
const endOf = (s: Stage): Place | undefined => s.stay ?? s.endsAt;

function buildDays(t: LangtangTrek) {
  return t.stages.map((s) => ({
    title: s.title,
    elevation: m((endOf(s) ?? KATHMANDU).elevation),
    accommodation: endOf(s)?.name ?? null,
    placeDescription: endOf(s)?.placeDescription ?? null,
    html: p(...s.paras),
  }));
}

/**
 * One pin per day where it ends; pins at the same place share a marker. Kept
 * to one per day because the admin rebuilds the pins from the itinerary (one
 * per day) whenever a trek is saved, and would drop or misplace any extras.
 */
function buildWaypoints(t: LangtangTrek) {
  return t.stages.flatMap((s, i) => {
    const end = endOf(s);
    return end ? [{ lng: end.lng, lat: end.lat, label: end.name, description: end.placeDescription, dayNumber: i + 1 }] : [];
  });
}

/** Centre the map on the trail itself, leaving out Kathmandu and the airport. */
function mapView(t: LangtangTrek) {
  const pins = t.stages.flatMap((s) => (s.stay && s.stay !== KATHMANDU ? [s.stay] : []));
  const lats = pins.map((x) => x.lat);
  const lngs = pins.map((x) => x.lng);
  const span = Math.max(Math.max(...lats) - Math.min(...lats), Math.max(...lngs) - Math.min(...lngs));
  return {
    centerLat: Number(((Math.min(...lats) + Math.max(...lats)) / 2).toFixed(5)),
    centerLng: Number(((Math.min(...lngs) + Math.max(...lngs)) / 2).toFixed(5)),
    zoom: span > 0.35 ? 9 : span > 0.15 ? 9.5 : 10,
  };
}

function validate(t: LangtangTrek, errors: string[]) {
  const at = `[${slugify(t.title)}]`;
  const f = analyse(t);

  // Seven titles were given without a day count; their length comes from the route alone.
  const titleDays = t.title.match(/(\d+) Days$/)?.[1];
  if (titleDays && Number(titleDays) !== f.days) errors.push(`${at} title says ${titleDays} days, itinerary has ${f.days}`);
  if (f.kathmanduNights + f.lodgeNights + f.campNights !== f.days - 1) errors.push(`${at} nights do not add up`);
  if (t.stages[0].stay !== KATHMANDU || !t.stages[0].key.startsWith("arrival")) errors.push(`${at} must start with the arrival in Kathmandu`);
  if (t.stages.at(-1)!.key !== "departure") errors.push(`${at} must end with the departure`);
  if (t.stages.at(-2)!.stay !== KATHMANDU) errors.push(`${at} the night before departure is not in Kathmandu`);
  if (t.stages.slice(0, -1).some((s) => s.stay === null)) errors.push(`${at} has a day with no night stop before the last`);
  const repeated = t.stages.map((s) => s.key).filter((k, i, all) => all.indexOf(k) !== i);
  if (repeated.length) errors.push(`${at} repeats day(s): ${repeated.join(", ")}`);
  if (!ALL_PHOTO_IDS.includes(t.heroImage) && !/-hero(__1_)?$/.test(t.heroImage)) errors.push(`${at} hero is not one of the Langtang-region photos`);
  for (const a of t.areas) {
    const reached: Record<Area, boolean> = {
      langtang: f.kyanjin,
      gosaikunda: f.gosaikunda,
      tamang: f.briddim,
      helambu: f.tharepati || f.tarkeghyang,
      "ama-yangri": f.amaYangri,
      ganja: f.ganja,
    };
    if (!reached[a]) errors.push(`${at} is tagged ${a} but never gets there`);
  }

  for (const [i, s] of t.stages.entries()) {
    const n = `${at} day ${i + 1}`;
    const prev: Place | null = i > 0 ? t.stages[i - 1].stay : KATHMANDU;
    const from = s.title.match(/from ([A-Z][A-Za-z' ]+?) \(/)?.[1];
    if (from && from !== prev?.name) errors.push(`${n} starts at ${from} but day ${i} ended at ${prev?.name}`);
    if (/and Back to /.test(s.title) && s.stay !== prev) errors.push(`${n} is a day trip but ends somewhere new`);
    const named = titlePlaces(s.title);
    if (!named.length) errors.push(`${n} has no place and elevation in "${s.title}"`);
    for (const [name, elev] of named) {
      const known = TITLE_ELEVATIONS.get(name);
      if (known === undefined) errors.push(`${n} title names ${name}, which is not in places.ts`);
      else if (known !== elev) errors.push(`${n} title gives ${name} as ${elev} m, places.ts has ${known} m`);
    }
    if (s.stay && !named.some(([name]) => name === s.stay!.name)) errors.push(`${n} title does not mention where the night is spent (${s.stay.name})`);
    if (s.stay !== null && !/\(\d+ km, \d+ (Hrs Walk|Hours Drive)\)$|^Arrival|^Rest Day/.test(s.title)) errors.push(`${n} title has no distance and time: "${s.title}"`);
    if (s.highPoint && s.highPoint.elevation <= (s.stay?.elevation ?? 0)) errors.push(`${n} high point ${s.highPoint.name} is not above the night stop`);
    const hours = s.title.match(/(\d+) Hrs Walk\)$/)?.[1];
    if (hours && Number(hours) !== s.walkHours) errors.push(`${n} title says ${hours} hours, walkHours is ${s.walkHours}`);
    if (!hours && s.walkHours) errors.push(`${n} has walking hours but the title gives none`);
    const end = endOf(s);
    if (!end) errors.push(`${n} has no place on the map`);
    else if (end.lat < 27.6 || end.lat > 28.4 || end.lng < 85.1 || end.lng > 85.8) errors.push(`${n} coordinates outside the Langtang region`);
    const words = p(...s.paras).replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
    if (words < 90) errors.push(`${n} description is thin (${words} words)`);
    if ((s.paras.join(" ").match(/<strong>/g) ?? []).length !== (s.paras.join(" ").match(/<\/strong>/g) ?? []).length) errors.push(`${n} has unbalanced <strong> tags`);
  }
  const last = t.stages.at(-2)!;
  if (!/farewell dinner/.test(last.paras.join(" "))) errors.push(`${at} the return to Kathmandu has no farewell dinner`);

  if (buildHighlights(f).length !== 5) errors.push(`${at} expected 5 highlights, got ${buildHighlights(f).length}`);
  if (new Set(buildHighlights(f).map((h) => h[0])).size !== 5) errors.push(`${at} has a repeated highlight`);
  if (buildSections(f).length !== 5) errors.push(`${at} expected 5 detail sections`);
  const faqs = buildFaqs(f);
  if (faqs.length !== 20) errors.push(`${at} expected 20 FAQs, got ${faqs.length}`);
  if (new Set(faqs.map((q) => q.question)).size !== faqs.length) errors.push(`${at} has a repeated FAQ question`);
  if ((buildOverview(t, f).match(/<p>/g) ?? []).length !== 2) errors.push(`${at} overview must be 2 paragraphs`);
  const meta = buildMeta(t, f);
  if (meta.description.length > 160) errors.push(`${at} meta description is ${meta.description.length} chars`);
  if (meta.title.length > 75) errors.push(`${at} meta title is ${meta.title.length} chars`);
  const text = [buildOverview(t, f), ...buildSections(f).map((s) => s.content), ...faqs.map((q) => q.answer), buildInclusions(f), buildExclusions(f)].join(" ");
  if (/undefined|NaN|\$\{|\bnull\b/.test(text)) errors.push(`${at} copy contains an unfilled value`);
  if ((text.match(/<strong>/g) ?? []).length !== (text.match(/<\/strong>/g) ?? []).length) errors.push(`${at} copy has unbalanced <strong> tags`);
  if (buildGallery(f).length < 6) errors.push(`${at} gallery has only ${buildGallery(f).length} photos`);
}

function show(t: LangtangTrek) {
  const f = analyse(t);
  console.log(`\n${t.title}  →  /${CATEGORY_SLUG}/${slugify(t.title)}`);
  console.log(
    `  from $${basePrice(f)} · ${difficultyOf(f)} · max ${f.highest.name} ${f.highest.elevation} m · ${f.walkingDays} walking days · ` +
      `${f.kathmanduNights} Kathmandu + ${f.lodgeNights} lodge${f.campNights ? ` + ${f.campNights} camp` : ""} nights`,
  );
  for (const [i, d] of buildDays(t).entries()) {
    console.log(`  Day ${String(i + 1).padStart(2)}  ${d.title}`);
    console.log(`          ${d.elevation} · ${d.accommodation ?? "—"}`);
  }
  console.log(`  Highlights: ${buildHighlights(f).map((h) => h[0]).join(" | ")}`);
  console.log(`  FAQ 2-3: ${buildFaqs(f).slice(1, 3).map((q) => q.question).join(" | ")}`);
  console.log(`  Tiers: ${pricingTiers(f).map(([g, usd]) => `${g}: $${usd}`).join(", ")}`);
  console.log(`  Gallery: ${buildGallery(f).length} photos · Meta (${buildMeta(t, f).description.length}): ${buildMeta(t, f).title} — ${buildMeta(t, f).description}`);
}

async function syncPrices(wanted: LangtangTrek[]) {
  for (const t of wanted) {
    const slug = slugify(t.title);
    const trek = await prisma.trek.findUnique({ where: { slug }, select: { id: true, price: true } });
    if (!trek) {
      console.log(`SKIP    ${slug} — not in the database`);
      continue;
    }
    const f = analyse(t);
    const tiers = pricingTiers(f);
    console.log(`PRICES  ${slug} · from $${trek.price} → $${basePrice(f)} · ${tiers.map(([g, usd]) => `${g}: $${usd}`).join(", ")}`);
    if (APPLY) {
      await prisma.$transaction([
        prisma.pricingTier.deleteMany({ where: { trekId: trek.id } }),
        prisma.pricingTier.createMany({ data: tiers.map(([groupSize, pricePerPerson]) => ({ trekId: trek.id, groupSize, pricePerPerson })) }),
        prisma.trek.update({ where: { id: trek.id }, data: { price: basePrice(f) } }),
      ]);
    }
  }
  console.log(APPLY ? "\nPrices updated. Clear the cache so the pages pick them up." : "\nDry run — re-run with --apply.");
}

async function syncContent(wanted: LangtangTrek[]) {
  for (const t of wanted) {
    const slug = slugify(t.title);
    const trek = await prisma.trek.findUnique({ where: { slug }, select: { id: true, _count: { select: { faqs: true } } } });
    if (!trek) {
      console.log(`SKIP    ${slug} — not in the database`);
      continue;
    }
    const f = analyse(t);
    const faqs = buildFaqs(f);
    console.log(`CONTENT ${slug} · ${trek._count.faqs} → ${faqs.length} FAQs · inclusions · exclusions · add-ons`);
    if (APPLY) {
      await prisma.$transaction([
        prisma.trekFaq.deleteMany({ where: { trekId: trek.id } }),
        prisma.trekFaq.createMany({ data: faqs.map((q) => ({ trekId: trek.id, ...q })) }),
        prisma.trek.update({
          where: { id: trek.id },
          data: { inclusions: buildInclusions(f), exclusions: buildExclusions(f), addons: JSON.stringify(buildAddons(f)) },
        }),
      ]);
    }
  }
  console.log(APPLY ? "\nContent updated. Clear the cache so the pages pick it up." : "\nDry run — re-run with --apply.");
}

async function syncPlaces(wanted: LangtangTrek[]) {
  let changedTreks = 0;
  for (const t of wanted) {
    const slug = slugify(t.title);
    const trek = await prisma.trek.findUnique({
      where: { slug },
      select: { id: true, waypoints: true, itinerary: { select: { id: true, dayNumber: true, elevation: true, accommodation: true, placeDescription: true } } },
    });
    if (!trek) {
      console.log(`SKIP    ${slug} — not in the database`);
      continue;
    }
    const days = buildDays(t);
    const dayUpdates = trek.itinerary.flatMap((row) => {
      const d = days[row.dayNumber - 1];
      if (!d || (row.elevation === d.elevation && row.accommodation === d.accommodation && row.placeDescription === d.placeDescription)) return [];
      const data = { elevation: d.elevation, accommodation: d.accommodation, placeDescription: d.placeDescription };
      return [prisma.itineraryDay.update({ where: { id: row.id }, data })];
    });
    const waypoints = JSON.stringify(buildWaypoints(t));
    const pinsChanged = trek.waypoints !== waypoints;
    if (!dayUpdates.length && !pinsChanged) continue;

    changedTreks++;
    console.log(`SYNC    ${slug} · ${dayUpdates.length} day(s)${pinsChanged ? " · map pins" : ""}`);
    if (APPLY) {
      await prisma.$transaction([...dayUpdates, ...(pinsChanged ? [prisma.trek.update({ where: { id: trek.id }, data: { waypoints } })] : [])]);
    }
  }
  console.log(
    changedTreks
      ? `\n${APPLY ? "Updated" : "Dry run — would update"} ${changedTreks} trek(s).${APPLY ? " Clear the cache so the pages pick it up." : " Re-run with --apply."}`
      : "\nPlaces already up to date.",
  );
}

/** Similar treks: the other versions of the same trek, then the combinations sharing the most areas, then the original page. */
function similarSlugs(t: LangtangTrek): string[] {
  const slug = slugify(t.title);
  const family = familyOf(t.title);
  const same = LANGTANG_TREKS.filter((o) => familyOf(o.title) === family && o !== t);
  const shared = (o: LangtangTrek) => o.areas.filter((a) => t.areas.includes(a)).length / new Set([...o.areas, ...t.areas]).size;
  const others = LANGTANG_TREKS.filter((o) => familyOf(o.title) !== family && shared(o) > 0)
    .sort((a, b) => shared(b) - shared(a) || a.stages.length - b.stages.length)
    // One version of each other trek is enough.
    .filter((o, i, all) => all.findIndex((x) => familyOf(x.title) === familyOf(o.title)) === i);
  const originals = t.areas.flatMap((a) => (ORIGINAL[a] ? [ORIGINAL[a]!] : []));
  return [...new Set([...same.map((o) => slugify(o.title)), ...others.slice(0, 3).map((o) => slugify(o.title)), ...originals])]
    .filter((s) => s !== slug)
    .slice(0, 6);
}

async function main() {
  const wanted = LANGTANG_TREKS.filter((t) => !only.size || only.has(slugify(t.title)));

  const errors: string[] = [];
  const seen = new Set<string>();
  for (const t of wanted) {
    const slug = slugify(t.title);
    if (seen.has(slug)) errors.push(`[${slug}] duplicate slug in the definitions`);
    seen.add(slug);
    validate(t, errors);
  }
  if (errors.length) {
    console.error("Definition errors:\n" + errors.map((e) => "  - " + e).join("\n"));
    process.exitCode = 1;
    return;
  }

  if (SHOW) {
    wanted.forEach(show);
    return;
  }
  if (SYNC_PRICES) return syncPrices(wanted);
  if (SYNC_PLACES) return syncPlaces(wanted);
  if (SYNC_CONTENT) return syncContent(wanted);

  const category = await prisma.category.findUnique({ where: { slug: CATEGORY_SLUG }, select: { id: true } });
  if (!category) throw new Error(`no "${CATEGORY_SLUG}" category`);
  const region = await prisma.categoryRegion.findUnique({
    where: { slug_categoryId: { slug: REGION_SLUG, categoryId: category.id } },
    select: { id: true },
  });
  if (!region) throw new Error(`no "${REGION_SLUG}" region on the "${CATEGORY_SLUG}" category`);

  // Every photo must already be on one of the Langtang-region pages, which proves it exists in Cloudinary.
  const onPages = new Set(
    (await prisma.trekGalleryImage.findMany({ where: { imageId: { in: ALL_PHOTO_IDS } }, select: { imageId: true } })).map((r) => r.imageId),
  );
  const heroes = new Set((await prisma.trek.findMany({ where: { regionId: region.id }, select: { heroImage: true } })).map((r) => r.heroImage));
  const missing = [...ALL_PHOTO_IDS.filter((id) => !onPages.has(id)), ...wanted.map((t) => t.heroImage).filter((id) => !onPages.has(id) && !heroes.has(id))];
  if (missing.length) throw new Error(`photos not found on the existing Langtang pages:\n  ${[...new Set(missing)].join("\n  ")}`);

  const existing = new Set((await prisma.trek.findMany({ select: { slug: true } })).map((t) => t.slug));
  const toCreate = wanted.filter((t) => !existing.has(slugify(t.title)));
  for (const t of wanted.filter((t) => existing.has(slugify(t.title)))) {
    console.log(`SKIP    ${slugify(t.title)} — already in the database`);
  }
  for (const t of toCreate) {
    const f = analyse(t);
    console.log(`CREATE  ${slugify(t.title)}\n        ${t.title} · ${f.days} days · ${difficultyOf(f)} · from $${basePrice(f)} · ${buildGallery(f).length} photos`);
  }

  if (!toCreate.length) {
    console.log("\nNothing to create.");
    return;
  }
  if (!APPLY) {
    console.log(`\nDry run — ${toCreate.length} trek(s) would be created. Re-run with --apply.`);
    return;
  }

  for (const t of toCreate) {
    const slug = slugify(t.title);
    const f = analyse(t);
    const meta = buildMeta(t, f);

    await prisma.trek.create({
      data: {
        title: t.title,
        slug,
        categoryId: category.id,
        regionId: region.id,
        region: REGION_NAME,
        price: basePrice(f),
        duration: f.days,
        difficulty: difficultyOf(f),
        maxGroupSize: MAX_GROUP_SIZE,
        maxAltitude: f.highest.elevation,
        bestTime: f.ganja ? "Apr-May, Oct-Nov" : "Mar-May, Sep-Nov",
        heroImage: t.heroImage,
        overview: buildOverview(t, f),
        inclusions: buildInclusions(f),
        exclusions: buildExclusions(f),
        customSections: JSON.stringify(buildCustomSections(slug, f)),
        sectionData: JSON.stringify(buildSectionData(t, f)),
        sectionOrder: JSON.stringify(buildSectionOrder(slug, f)),
        addons: JSON.stringify(buildAddons(f)),
        fixedDepartureDays: JSON.stringify([WEEKDAYS[LANGTANG_TREKS.indexOf(t) % WEEKDAYS.length]]),
        customStartDates: JSON.stringify([]),
        waypoints: JSON.stringify(buildWaypoints(t)),
        ...mapView(t),
        pitch: 45,
        metaTitle: meta.title,
        metaDescription: meta.description,
        keywords: meta.keywords,
        tags: meta.tags,
        status: PUBLISH ? "published" : "draft",
        ...(PUBLISH ? { publishedAt: new Date() } : {}),
        itinerary: {
          create: buildDays(t).map((d, n) => ({
            dayNumber: n + 1,
            title: d.title,
            description: d.html,
            elevation: d.elevation,
            accommodation: d.accommodation,
            placeDescription: d.placeDescription,
          })),
        },
        pricingTiers: { create: pricingTiers(f).map(([groupSize, pricePerPerson]) => ({ groupSize, pricePerPerson })) },
        faqs: { create: buildFaqs(f) },
        galleryImages: { create: buildGallery(f).map(({ id, alt, caption }) => ({ imageId: id, alt, caption })) },
      },
    });
    console.log(`  created ${slug}`);
  }

  const ids = new Map(
    (
      await prisma.trek.findMany({
        where: { slug: { in: [...LANGTANG_TREKS.map((t) => slugify(t.title)), ...Object.values(ORIGINAL)] } },
        select: { slug: true, id: true },
      })
    ).map((r) => [r.slug, r.id]),
  );
  for (const t of toCreate) {
    const similar = similarSlugs(t).map((s) => ids.get(s)).filter((id): id is string => !!id);
    await prisma.trek.update({ where: { slug: slugify(t.title) }, data: { similarTrekIds: JSON.stringify(similar) } });
  }

  console.log(
    `\nCreated ${toCreate.length} trek(s) as ${PUBLISH ? "published" : "drafts"}.` +
      (PUBLISH ? " Run `npm run cache:reset` so listings pick them up." : " Publish from the admin or re-run with --publish."),
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
