/**
 * Create the Everest region trek pages defined in ./everest-treks — Everest
 * Base Camp, Gokyo, the Cho La, Kongma La and Renjo La combinations, the
 * Three Passes, Everest View, the walk-ins from Jiri and Salleri, and the
 * Surke road options. Every package starts with the airport pickup in
 * Kathmandu and finishes with the airport drop on the last day, apart from the
 * Kathmandu-to-Kathmandu versions, which are the trek alone: a hotel pickup
 * for the Lukla flight on day 1 and a hotel drop-off after the flight back.
 *
 * A slug that already exists in the database is skipped untouched — this
 * script only ever adds treks. Each new trek gets its itinerary, map pins
 * (every overnight stop), hero image, gallery photos reused from the existing
 * Everest pages, pricing tiers, FAQs and similar treks.
 *
 *   npx tsx scripts/create-everest-treks.mts                      # dry run
 *   npx tsx scripts/create-everest-treks.mts --show [<slug> ...]  # print each trek's days
 *   npx tsx scripts/create-everest-treks.mts --apply
 *   npx tsx scripts/create-everest-treks.mts --apply <slug> ...   # only these
 *   npx tsx scripts/create-everest-treks.mts --apply --publish
 *   npx tsx scripts/create-everest-treks.mts --sync-prices [--apply]   # push price edits to existing treks
 *   npx tsx scripts/create-everest-treks.mts --sync-places [--apply]   # push places.ts edits to existing treks
 *   npx tsx scripts/create-everest-treks.mts --sync-content [--apply]  # replace FAQs, inclusions and add-ons
 */
import "dotenv/config";
import { prisma } from "../lib/prisma";
import {
  ALL_PHOTO_IDS,
  analyse,
  basePrice,
  buildAddons,
  buildCustomSections,
  buildExclusions,
  buildFaqs,
  buildGallery,
  buildHighlights,
  buildInclusions,
  buildMeta,
  buildOverview,
  buildSectionData,
  buildSectionOrder,
  buildSections,
  difficultyOf,
  pricingTiers,
} from "./everest-treks/content";
import { ALL_PLACES, KATHMANDU } from "./everest-treks/places";
import { EVEREST_TREKS, type EverestTrek, type Family, type Stage } from "./everest-treks/stages";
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
const REGION_SLUG = "everest-region";
const REGION_NAME = "Everest Region";
/** Same as the existing Everest pages. */
const MAX_GROUP_SIZE = 20;
const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

/** Existing Everest pages linked as similar treks after the same-family versions. */
const RELATED: Record<Family, string[]> = {
  ebc: ["everest-base-camp-trek", "everest-view-trek"],
  "ebc-gokyo": ["gokyo-lake-trek", "everest-base-camp-chola-pass-and-gokyo-lake-trek-17-days"],
  "cho-la": ["ebc-chola-pass-trek", "everest-base-camp-chola-pass-and-gokyo-lake-trek-19-days"],
  "high-pass": ["kongma-la-pass-ebc-trek", "renjo-la-pass-trek"],
  "three-passes": ["three-high-passes-treks", "kongma-la-pass-ebc-trek"],
  "everest-view": ["everest-view-trek", "everest-base-camp-trek"],
  jiri: ["everest-base-camp-trek", "three-high-passes-treks"],
  salleri: ["everest-base-camp-trek", "ebc-chola-pass-trek"],
  road: ["everest-base-camp-trek", "gokyo-lake-trek"],
};

/** Every named place with a known elevation, for checking the figures in the day titles. */
const ELEVATIONS = new Map<string, number>(ALL_PLACES.map((pl) => [pl.name, pl.elevation]));

/** "Trek from Lobuche (4,940m) to Gorak Shep (5,164m)" → [["Lobuche", 4940], ["Gorak Shep", 5164]] */
function titlePlaces(title: string): [string, number][] {
  const found = [...title.matchAll(/(?:from |to |via |at |and |in )([A-Z][a-z]+(?: [A-Z][a-z]+)*) \(([\d,]+)m\)/g)];
  const city = title.match(/\((Kathmandu) – ([\d,]+)m\)/);
  return [...found, ...(city ? [city] : [])].map((x) => [x[1], Number(x[2].replace(/,/g, ""))]);
}

/** Where the day ends: the night stop, or the airport on the departure day. */
const endOf = (s: Stage): Place | undefined => s.stay ?? s.endsAt;

function buildDays(t: EverestTrek) {
  return t.stages.map((s) => ({
    title: s.title,
    elevation: m((endOf(s) ?? KATHMANDU).elevation),
    accommodation: s.accommodation !== undefined ? s.accommodation : (endOf(s)?.name ?? null),
    placeDescription: endOf(s)?.placeDescription ?? null,
    html: p(...s.paras),
  }));
}

/**
 * One pin per day where it ends; pins at the same place share a marker. Kept
 * to one per day because the admin rebuilds the pins from the itinerary (one
 * per day) whenever a trek is saved, and would drop or misplace any extras.
 */
function buildWaypoints(t: EverestTrek) {
  return t.stages.flatMap((s, i) => {
    const end = endOf(s);
    return end ? [{ lng: end.lng, lat: end.lat, label: end.name, description: end.placeDescription, dayNumber: i + 1 }] : [];
  });
}

/** Centre the map on the trail itself, leaving out Kathmandu and the airport. */
function mapView(t: EverestTrek) {
  const pins = t.stages.flatMap((s) => (s.stay && s.stay !== KATHMANDU ? [s.stay] : []));
  const lats = pins.map((x) => x.lat);
  const lngs = pins.map((x) => x.lng);
  const span = Math.max(...lngs) - Math.min(...lngs);
  return {
    centerLat: Number(((Math.min(...lats) + Math.max(...lats)) / 2).toFixed(5)),
    centerLng: Number(((Math.min(...lngs) + Math.max(...lngs)) / 2).toFixed(5)),
    zoom: span > 0.4 ? 8.5 : 9.5,
  };
}

function validate(t: EverestTrek, errors: string[]) {
  const at = `[${slugify(t.title)}]`;
  const f = analyse(t);

  // Two titles were given without a day count; their length comes from the route alone.
  const titleDays = t.title.match(/(\d+) Days$/)?.[1];
  if (titleDays && Number(titleDays) !== f.days) errors.push(`${at} title says ${titleDays} days, itinerary has ${f.days}`);
  if (f.kathmanduNights + f.teahouseNights !== f.days - 1) errors.push(`${at} nights do not add up`);
  if (f.kathmanduToKathmandu) {
    // The trek on its own: leave Kathmandu on day 1, end back there with no night we provide.
    const last = t.stages.at(-1)!;
    if (!/^(Fly|Drive) from Kathmandu \(/.test(t.stages[0].title)) errors.push(`${at} must start by leaving Kathmandu, or with the arrival`);
    if (last.stay !== null || last.endsAt?.name !== KATHMANDU.name) errors.push(`${at} must end back in Kathmandu with no night stop`);
    if (last.accommodation !== null) errors.push(`${at} last day must hide the accommodation line — no Kathmandu hotel is included`);
  } else {
    if (t.stages[0].stay !== KATHMANDU) errors.push(`${at} must start with the arrival in Kathmandu`);
    if (t.stages.at(-1)!.key !== "departure") errors.push(`${at} must end with the departure`);
  }
  if (t.stages.slice(0, -1).some((s) => s.stay === null)) errors.push(`${at} has a day with no night stop before the last`);
  const repeated = t.stages.map((s) => s.key).filter((k, i, all) => all.indexOf(k) !== i);
  if (repeated.length) errors.push(`${at} repeats day(s): ${repeated.join(", ")}`);
  if (!ALL_PHOTO_IDS.includes(t.heroImage)) errors.push(`${at} hero is not one of the Everest gallery photos`);

  for (const [i, s] of t.stages.entries()) {
    const n = `${at} day ${i + 1}`;
    const prev: Place | null = i > 0 ? t.stages[i - 1].stay : KATHMANDU;
    const from = s.title.match(/from ([A-Z][a-z]+(?: [A-Z][a-z]+)*) \(/)?.[1];
    if (from && from !== prev?.name) errors.push(`${n} starts at ${from} but day ${i} ended at ${prev?.name}`);
    const named = titlePlaces(s.title);
    if (!named.length) errors.push(`${n} has no place and elevation in "${s.title}"`);
    for (const [name, elev] of named) {
      const known = ELEVATIONS.get(name);
      if (known === undefined) errors.push(`${n} title names ${name}, which is not in places.ts`);
      else if (known !== elev) errors.push(`${n} title gives ${name} as ${elev} m, places.ts has ${known} m`);
    }
    if (s.stay && !named.some(([name]) => name === s.stay!.name)) errors.push(`${n} title does not mention where the night is spent (${s.stay.name})`);
    if (s.highPoint && s.highPoint.elevation <= (s.stay?.elevation ?? 0)) errors.push(`${n} high point ${s.highPoint.name} is not above the night stop`);
    const hours = s.title.match(/(\d+) Hrs Walk\)$/)?.[1];
    if (hours && Number(hours) !== s.walkHours) errors.push(`${n} title says ${hours} hours, walkHours is ${s.walkHours}`);
    const end = endOf(s);
    if (!end) errors.push(`${n} has no place on the map`);
    else if (end.lat < 26 || end.lat > 31 || end.lng < 79 || end.lng > 89) errors.push(`${n} coordinates outside Nepal`);
    const words = p(...s.paras).replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
    if (words < 90) errors.push(`${n} description is thin (${words} words)`);
    if ((s.paras.join(" ").match(/<strong>/g) ?? []).length !== (s.paras.join(" ").match(/<\/strong>/g) ?? []).length) errors.push(`${n} has unbalanced <strong> tags`);
  }

  if (buildHighlights(f).length !== 5) errors.push(`${at} expected 5 highlights, got ${buildHighlights(f).length}`);
  if (buildSections(f).length !== 5) errors.push(`${at} expected 5 detail sections`);
  const faqs = buildFaqs(t, f);
  if (faqs.length !== 20) errors.push(`${at} expected 20 FAQs, got ${faqs.length}`);
  if (new Set(faqs.map((q) => q.question)).size !== faqs.length) errors.push(`${at} has a repeated FAQ question`);
  if ((buildOverview(t, f).match(/<p>/g) ?? []).length !== 2) errors.push(`${at} overview must be 2 paragraphs`);
  const meta = buildMeta(t, f);
  if (meta.description.length > 160) errors.push(`${at} meta description is ${meta.description.length} chars`);
  if (buildGallery(f).length < 6) errors.push(`${at} gallery has only ${buildGallery(f).length} photos`);
}

function show(t: EverestTrek) {
  const f = analyse(t);
  console.log(`\n${t.title}  →  /${slugify(t.title)}`);
  console.log(
    `  from $${basePrice(f)} · ${difficultyOf(f)} · max ${f.highest.name} ${f.highest.elevation} m · ${f.walkingDays} walking days · ` +
      `${f.kathmanduNights} Kathmandu + ${f.teahouseNights} teahouse nights` +
      (f.passes.length ? ` · ${f.passes.map((x) => `${x.name} day ${x.day}`).join(", ")}` : ""),
  );
  for (const [i, d] of buildDays(t).entries()) {
    console.log(`  Day ${String(i + 1).padStart(2)}  ${d.title}`);
    console.log(`          ${d.elevation} · ${d.accommodation ?? "—"}`);
  }
  console.log(`  Highlights: ${buildHighlights(f).map((h) => h[0]).join(" | ")}`);
  console.log(`  Tiers: ${pricingTiers(f).map(([g, usd]) => `${g}: $${usd}`).join(", ")}`);
  console.log(`  Gallery: ${buildGallery(f).length} photos · Meta (${buildMeta(t, f).description.length}): ${buildMeta(t, f).description}`);
}

async function syncPrices(wanted: EverestTrek[]) {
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

async function syncContent(wanted: EverestTrek[]) {
  for (const t of wanted) {
    const slug = slugify(t.title);
    const trek = await prisma.trek.findUnique({ where: { slug }, select: { id: true, _count: { select: { faqs: true } } } });
    if (!trek) {
      console.log(`SKIP    ${slug} — not in the database`);
      continue;
    }
    const f = analyse(t);
    const faqs = buildFaqs(t, f);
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

async function syncPlaces(wanted: EverestTrek[]) {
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

async function main() {
  const wanted = EVEREST_TREKS.filter((t) => !only.size || only.has(slugify(t.title)));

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

  // Gallery photos are reused from the existing Everest pages, captions and all.
  const photoRows = await prisma.trekGalleryImage.findMany({
    where: { imageId: { in: ALL_PHOTO_IDS } },
    select: { imageId: true, alt: true, caption: true },
  });
  const photos = new Map<string, { alt: string | null; caption: string | null }>(photoRows.map((r) => [r.imageId, r]));
  const missing = ALL_PHOTO_IDS.filter((id) => !photos.has(id));
  if (missing.length) throw new Error(`gallery photos not found in the database:\n  ${missing.join("\n  ")}`);

  const existing = new Set((await prisma.trek.findMany({ select: { slug: true } })).map((t) => t.slug));
  const toCreate = wanted.filter((t) => !existing.has(slugify(t.title)));
  for (const t of wanted.filter((t) => existing.has(slugify(t.title)))) {
    console.log(`SKIP    ${slugify(t.title)} — already in the database`);
  }
  for (const t of toCreate) {
    const f = analyse(t);
    console.log(`CREATE  ${slugify(t.title)}\n        ${t.title} · ${f.days} days · from $${basePrice(f)} · ${buildGallery(f).length} photos`);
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
    const price = basePrice(f);
    const meta = buildMeta(t, f);
    const days = buildDays(t);

    await prisma.trek.create({
      data: {
        title: t.title,
        slug,
        categoryId: category.id,
        regionId: region.id,
        region: REGION_NAME,
        price,
        duration: f.days,
        difficulty: difficultyOf(f),
        maxGroupSize: MAX_GROUP_SIZE,
        maxAltitude: f.highest.elevation,
        bestTime: "Mar-May, Sep-Nov",
        heroImage: t.heroImage,
        overview: buildOverview(t, f),
        inclusions: buildInclusions(f),
        exclusions: buildExclusions(f),
        customSections: JSON.stringify(buildCustomSections(slug, f)),
        sectionData: JSON.stringify(buildSectionData(t, f)),
        sectionOrder: JSON.stringify(buildSectionOrder(slug, f)),
        addons: JSON.stringify(buildAddons(f)),
        fixedDepartureDays: JSON.stringify([WEEKDAYS[EVEREST_TREKS.indexOf(t) % WEEKDAYS.length]]),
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
          create: days.map((d, n) => ({
            dayNumber: n + 1,
            title: d.title,
            description: d.html,
            elevation: d.elevation,
            accommodation: d.accommodation,
            placeDescription: d.placeDescription,
          })),
        },
        pricingTiers: { create: pricingTiers(f).map(([groupSize, pricePerPerson]) => ({ groupSize, pricePerPerson })) },
        faqs: { create: buildFaqs(t, f) },
        galleryImages: {
          create: buildGallery(f).map((id) => {
            const photo = photos.get(id)!;
            return { imageId: id, alt: photo.alt, caption: photo.caption };
          }),
        },
      },
    });
    console.log(`  created ${slug}`);
  }

  // Similar treks: the nearest versions in the same group, then the existing Everest pages.
  const ids = new Map(
    (
      await prisma.trek.findMany({
        where: { slug: { in: [...EVEREST_TREKS.map((t) => slugify(t.title)), ...Object.values(RELATED).flat()] } },
        select: { slug: true, id: true },
      })
    ).map((r) => [r.slug, r.id]),
  );
  for (const t of toCreate) {
    const group = EVEREST_TREKS.filter((g) => g.family === t.family);
    const i = group.indexOf(t);
    const neighbours = [group[i - 1], group[i + 1], group[i - 2], group[i + 2]].filter((g): g is EverestTrek => !!g).map((g) => slugify(g.title));
    const similar = [...new Set([...neighbours, ...RELATED[t.family]])]
      .map((s) => ids.get(s))
      .filter((id): id is string => !!id)
      .slice(0, 4);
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
