/**
 * Create the "Off the Beaten Track" region on /trekking and the trek pages
 * defined in ./offbeat-treks — Ruby Valley, the Ganesh Himal, Paldor, the
 * hidden upper Langtang, Yala, the Ganja La, Tilman's Pass, Panch Pokhari, the
 * Jugal Himal, Helambu, Manaslu Base Camp, the Rupina La, Tsum and the Ganesh
 * Himal, and the Kyimolung valley. Every trek starts with the airport pickup in
 * Kathmandu and finishes with the airport drop on the last day.
 *
 * A slug that already exists in the database is skipped untouched — this
 * script only ever adds treks. The region is created if it does not exist, and
 * a few of the new treks are added to the trekking mega menu, which only shows
 * a region when at least one of its treks is picked.
 *
 *   npx tsx scripts/create-offbeat-treks.mts                      # dry run
 *   npx tsx scripts/create-offbeat-treks.mts --show [<slug> ...]  # print each trek's days
 *   npx tsx scripts/create-offbeat-treks.mts --apply [--publish] [<slug> ...]
 *   npx tsx scripts/create-offbeat-treks.mts --sync-prices [--apply]
 *   npx tsx scripts/create-offbeat-treks.mts --sync-content [--apply]   # FAQs, inclusions, exclusions, add-ons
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
  buildInclusions,
  buildMeta,
  buildSectionData,
  buildSectionOrder,
  buildSections,
  MAX_GROUP_SIZE,
  pricingTiers,
  REGION_NAME,
} from "./offbeat-treks/content";
import { KATHMANDU, TITLE_ELEVATIONS } from "./offbeat-treks/places";
import { OFFBEAT_TREKS, type OffbeatTrek } from "./offbeat-treks/treks";
import type { Stage } from "./offbeat-treks/legs";
import { slugify } from "./new-treks/content";
import { m, p, type Place } from "./new-treks/types";

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const PUBLISH = args.includes("--publish");
const SHOW = args.includes("--show");
const SYNC_PRICES = args.includes("--sync-prices");
const SYNC_CONTENT = args.includes("--sync-content");
const only = new Set(args.filter((a) => !a.startsWith("--")));

const CATEGORY_SLUG = "trekking";
const REGION_SLUG = "off-the-beaten-track";
const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
/** Shown in the trekking mega menu under the new region. */
const MENU_PICKS = ["ruby-valley-trek", "panch-pokhari-trek", "tilman-pass-trek", "rupina-la-pass-trek", "manaslu-base-camp-trek"];

const isKathmandu = (pl: Place | null | undefined) => pl?.name === KATHMANDU.name;

/** "Trek from Lama Hotel (2,470m) to Langtang Village (3,430m)" → [["Lama Hotel", 2470], ["Langtang Village", 3430]] */
function titlePlaces(title: string): [string, number][] {
  const found = [...title.matchAll(/(?:from |to |via |at |and )([A-Z][A-Za-z' ]+?) \(([\d,]+)m\)/g)];
  const city = title.match(/\((Kathmandu) – ([\d,]+)m\)/);
  const name = (raw: string) => raw.split(/\b(?:from|to|via|at|and|Back|Trek|Drive) /).at(-1)!.trim();
  return [...found, ...(city ? [city] : [])].map((x) => [name(x[1]), Number(x[2].replace(/,/g, ""))]);
}

const endOf = (s: Stage): Place | undefined => s.stay ?? s.endsAt;

function buildDays(t: OffbeatTrek) {
  return t.stages.map((s) => ({
    title: s.title,
    elevation: m((endOf(s) ?? KATHMANDU).elevation),
    accommodation: endOf(s)?.name ?? null,
    placeDescription: endOf(s)?.placeDescription ?? null,
    html: p(...s.paras),
  }));
}

function buildWaypoints(t: OffbeatTrek) {
  return t.stages.flatMap((s, i) => {
    const end = endOf(s);
    return end ? [{ lng: end.lng, lat: end.lat, label: end.name, description: end.placeDescription, dayNumber: i + 1 }] : [];
  });
}

function mapView(t: OffbeatTrek) {
  const pins = t.stages.flatMap((s) => (s.stay && !isKathmandu(s.stay) ? [s.stay] : []));
  const lats = pins.map((x) => x.lat);
  const lngs = pins.map((x) => x.lng);
  const span = Math.max(Math.max(...lats) - Math.min(...lats), Math.max(...lngs) - Math.min(...lngs));
  return {
    centerLat: Number(((Math.min(...lats) + Math.max(...lats)) / 2).toFixed(5)),
    centerLng: Number(((Math.min(...lngs) + Math.max(...lngs)) / 2).toFixed(5)),
    zoom: span > 0.5 ? 8.5 : span > 0.25 ? 9 : span > 0.12 ? 9.5 : 10,
  };
}

function validate(t: OffbeatTrek, errors: string[]) {
  const at = `[${slugify(t.title)}]`;
  const f = analyse(t);

  if (f.kathmanduNights + f.lodgeNights + f.campNights !== f.days - 1) errors.push(`${at} nights do not add up`);
  if (!isKathmandu(t.stages[0].stay) || !t.stages[0].key.startsWith("arrival")) errors.push(`${at} must start with the arrival in Kathmandu`);
  if (t.stages.at(-1)!.key !== "departure") errors.push(`${at} must end with the departure`);
  if (!isKathmandu(t.stages.at(-2)!.stay)) errors.push(`${at} the night before departure is not in Kathmandu`);
  if (t.stages.slice(0, -1).some((s) => s.stay === null)) errors.push(`${at} has a day with no night stop before the last`);
  const repeated = t.stages.map((s) => s.key).filter((k, i, all) => all.indexOf(k) !== i);
  if (repeated.length) errors.push(`${at} repeats day(s): ${repeated.join(", ")}`);
  if (t.highlights.length !== 5) errors.push(`${at} expected 5 highlights, got ${t.highlights.length}`);

  for (const [i, s] of t.stages.entries()) {
    const n = `${at} day ${i + 1}`;
    const prev: Place | null = i > 0 ? t.stages[i - 1].stay : KATHMANDU;
    const from = s.title.match(/from ([A-Z][A-Za-z' ]+?) \(/)?.[1];
    if (from && from !== prev?.name) errors.push(`${n} starts at ${from} but day ${i} ended at ${prev?.name}`);
    if ((/and Back to /.test(s.title) || /^(Exploration|Acclimatization)/.test(s.title)) && s.stay?.name !== prev?.name) errors.push(`${n} is a day trip but ends somewhere new`);
    if (!from && !/and Back to |^(Exploration|Acclimatization|Arrival|Rest Day|Departure)/.test(s.title)) errors.push(`${n} has no starting point in "${s.title}"`);
    const named = titlePlaces(s.title);
    if (!named.length) errors.push(`${n} has no place and elevation in "${s.title}"`);
    for (const [name, elev] of named) {
      const known = TITLE_ELEVATIONS.get(name);
      if (known === undefined) errors.push(`${n} title names ${name}, which is not in places.ts`);
      else if (known !== elev) errors.push(`${n} title gives ${name} as ${elev} m, places.ts has ${known} m`);
    }
    if (s.stay && !named.some(([name]) => name === s.stay!.name)) errors.push(`${n} title does not mention where the night is spent (${s.stay.name})`);
    if (s.stay !== null && !/\(\d+ km, \d+ (Hrs Walk|Hours Drive)\)$|^Arrival|^Rest Day|^Acclimatization|^Exploration|^Drive from Dharapani/.test(s.title)) {
      errors.push(`${n} title has no distance and time: "${s.title}"`);
    }
    if (s.highPoint && s.highPoint.elevation <= (s.stay?.elevation ?? 0)) errors.push(`${n} high point ${s.highPoint.name} is not above the night stop`);
    const hours = s.title.match(/(\d+) Hrs Walk\)$/)?.[1];
    if (hours && Number(hours) !== s.walkHours) errors.push(`${n} title says ${hours} hours, walkHours is ${s.walkHours}`);
    const end = endOf(s);
    if (!end) errors.push(`${n} has no place on the map`);
    else if (end.lat < 27.6 || end.lat > 28.7 || end.lng < 84.0 || end.lng > 85.9) errors.push(`${n} coordinates outside the region`);
    const words = p(...s.paras).replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
    if (words < 90) errors.push(`${n} description is thin (${words} words)`);
    const html = s.paras.join(" ");
    if ((html.match(/<strong>/g) ?? []).length !== (html.match(/<\/strong>/g) ?? []).length) errors.push(`${n} has unbalanced <strong> tags`);
  }
  if (!/farewell dinner/.test(t.stages.at(-2)!.paras.join(" "))) errors.push(`${at} the return to Kathmandu has no farewell dinner`);

  const faqs = buildFaqs(t, f);
  if (faqs.length !== 20) errors.push(`${at} expected 20 FAQs, got ${faqs.length}`);
  if (new Set(faqs.map((q) => q.question)).size !== faqs.length) errors.push(`${at} has a repeated FAQ question`);
  if (buildSections(t, f).length !== 5) errors.push(`${at} expected 5 detail sections`);
  const meta = buildMeta(t, f);
  if (meta.description.length > 160) errors.push(`${at} meta description is ${meta.description.length} chars`);
  const text = [...t.overview, ...buildSections(t, f).map((s) => s.content), ...faqs.map((q) => q.answer), buildInclusions(t, f), buildExclusions(t, f)].join(" ");
  if (/undefined|NaN|\$\{|\bnull\b/.test(text)) errors.push(`${at} copy contains an unfilled value`);
  if ((text.match(/<strong>/g) ?? []).length !== (text.match(/<\/strong>/g) ?? []).length) errors.push(`${at} copy has unbalanced <strong> tags`);
  if (t.gallery.length < 4) errors.push(`${at} gallery has only ${t.gallery.length} photos`);
  // The overview's night counts must match the itinerary.
  const nightClaims = t.overview[1].match(/(\w+) (?:village and teahouse|teahouse and homestay|teahouse and monastery-guesthouse|teahouse and lodge|teahouse|lodge|village) nights/);
  const claimed = nightClaims ? ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen"].indexOf(nightClaims[1]) : -1;
  if (nightClaims && claimed !== f.lodgeNights) errors.push(`${at} overview says ${nightClaims[1]} lodge nights, itinerary has ${f.lodgeNights}`);
  const campClaim = t.overview[1].match(/(\w+) nights? camping/);
  const campCount = campClaim ? ["zero", "a", "two", "three", "four", "five"].indexOf(campClaim[1]) : -1;
  if (campClaim && campCount !== f.campNights) errors.push(`${at} overview says ${campClaim[1]} camping nights, itinerary has ${f.campNights}`);
  if (!campClaim && f.campNights) errors.push(`${at} overview does not mention the ${f.campNights} camping nights`);
  const ktmClaim = t.overview[1].match(/(\w+) hotel nights in Kathmandu/)?.[1];
  if (ktmClaim && ["zero", "one", "two", "three"].indexOf(ktmClaim) !== f.kathmanduNights) errors.push(`${at} overview says ${ktmClaim} Kathmandu nights, itinerary has ${f.kathmanduNights}`);
}

function show(t: OffbeatTrek) {
  const f = analyse(t);
  console.log(`\n${t.title}  →  /${CATEGORY_SLUG}/${slugify(t.title)}`);
  console.log(
    `  ${f.days} days · from $${basePrice(t, f)} · ${t.difficulty} · max ${f.highest.name} ${f.highest.elevation} m · ${f.walkingDays} walking days · ` +
      `${f.kathmanduNights} Kathmandu + ${f.lodgeNights} lodge${f.campNights ? ` + ${f.campNights} camp` : ""} nights`,
  );
  for (const [i, d] of buildDays(t).entries()) console.log(`  Day ${String(i + 1).padStart(2)}  ${d.title}\n          ${d.elevation} · ${d.accommodation ?? "—"}`);
  console.log(`  Tiers: ${pricingTiers(t, f).map(([g, usd]) => `${g}: $${usd}`).join(", ")}`);
  console.log(`  Meta (${buildMeta(t, f).description.length}): ${buildMeta(t, f).title} — ${buildMeta(t, f).description}`);
}

async function syncPrices(wanted: OffbeatTrek[]) {
  for (const t of wanted) {
    const slug = slugify(t.title);
    const trek = await prisma.trek.findUnique({ where: { slug }, select: { id: true, price: true } });
    if (!trek) {
      console.log(`SKIP    ${slug} — not in the database`);
      continue;
    }
    const f = analyse(t);
    const tiers = pricingTiers(t, f);
    console.log(`PRICES  ${slug} · from $${trek.price} → $${basePrice(t, f)} · ${tiers.map(([g, usd]) => `${g}: $${usd}`).join(", ")}`);
    if (APPLY) {
      await prisma.$transaction([
        prisma.pricingTier.deleteMany({ where: { trekId: trek.id } }),
        prisma.pricingTier.createMany({ data: tiers.map(([groupSize, pricePerPerson]) => ({ trekId: trek.id, groupSize, pricePerPerson })) }),
        prisma.trek.update({ where: { id: trek.id }, data: { price: basePrice(t, f) } }),
      ]);
    }
  }
  console.log(APPLY ? "\nPrices updated. Clear the cache so the pages pick them up." : "\nDry run — re-run with --apply.");
}

async function syncContent(wanted: OffbeatTrek[]) {
  for (const t of wanted) {
    const slug = slugify(t.title);
    const trek = await prisma.trek.findUnique({ where: { slug }, select: { id: true } });
    if (!trek) {
      console.log(`SKIP    ${slug} — not in the database`);
      continue;
    }
    const f = analyse(t);
    console.log(`CONTENT ${slug} · FAQs · inclusions · exclusions · add-ons`);
    if (APPLY) {
      await prisma.$transaction([
        prisma.trekFaq.deleteMany({ where: { trekId: trek.id } }),
        prisma.trekFaq.createMany({ data: buildFaqs(t, f).map((q) => ({ trekId: trek.id, ...q })) }),
        prisma.trek.update({
          where: { id: trek.id },
          data: { inclusions: buildInclusions(t, f), exclusions: buildExclusions(t, f), addons: JSON.stringify(buildAddons(f)) },
        }),
      ]);
    }
  }
  console.log(APPLY ? "\nContent updated. Clear the cache so the pages pick it up." : "\nDry run — re-run with --apply.");
}

/** Similar treks: the off-beat routes on the same side sharing the most stops, then the related existing pages. */
function similarSlugs(t: OffbeatTrek): string[] {
  const mine = new Set(t.stages.flatMap((s) => (s.stay && !isKathmandu(s.stay) ? [s.stay.name] : [])));
  const score = (o: OffbeatTrek) => o.stages.filter((s) => s.stay && mine.has(s.stay.name)).length;
  const others = OFFBEAT_TREKS.filter((o) => o !== t && score(o) > 0).sort((a, b) => score(b) - score(a));
  return [...new Set([...others.slice(0, 4).map((o) => slugify(o.title)), ...t.related])].slice(0, 6);
}

async function main() {
  const wanted = OFFBEAT_TREKS.filter((t) => !only.size || only.has(slugify(t.title)));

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
  if (SYNC_CONTENT) return syncContent(wanted);

  const category = await prisma.category.findUnique({ where: { slug: CATEGORY_SLUG }, select: { id: true } });
  if (!category) throw new Error(`no "${CATEGORY_SLUG}" category`);
  const region = await prisma.categoryRegion.findUnique({
    where: { slug_categoryId: { slug: REGION_SLUG, categoryId: category.id } },
    select: { id: true },
  });

  // Every photo must already be on an existing page, which proves it exists in Cloudinary.
  const photoIds = [...new Set(wanted.flatMap((t) => [t.heroImage, ...t.gallery.map((g) => g.id)]))];
  const known = new Set([
    ...(await prisma.trekGalleryImage.findMany({ where: { imageId: { in: photoIds } }, select: { imageId: true } })).map((r) => r.imageId),
    ...(await prisma.trek.findMany({ where: { heroImage: { in: photoIds } }, select: { heroImage: true } })).map((r) => r.heroImage),
  ]);
  const missing = photoIds.filter((id) => !known.has(id));
  if (missing.length) throw new Error(`photos not found on any existing page:\n  ${missing.join("\n  ")}`);

  const existing = new Set((await prisma.trek.findMany({ select: { slug: true } })).map((t) => t.slug));
  const toCreate = wanted.filter((t) => !existing.has(slugify(t.title)));
  console.log(region ? `REGION  ${REGION_NAME} already exists` : `REGION  ${REGION_NAME} (${REGION_SLUG}) will be created on /${CATEGORY_SLUG}`);
  for (const t of wanted.filter((t) => existing.has(slugify(t.title)))) console.log(`SKIP    ${slugify(t.title)} — already in the database`);
  for (const t of toCreate) {
    const f = analyse(t);
    console.log(`CREATE  ${slugify(t.title)}\n        ${t.title} · ${f.days} days · ${t.difficulty} · from $${basePrice(t, f)} · ${t.gallery.length} photos`);
  }
  if (!toCreate.length) {
    console.log("\nNothing to create.");
    return;
  }
  if (!APPLY) {
    console.log(`\nDry run — ${toCreate.length} trek(s) would be created. Re-run with --apply [--publish].`);
    return;
  }

  const regionId =
    region?.id ??
    (await (async () => {
      const last = await prisma.categoryRegion.aggregate({ where: { categoryId: category.id }, _max: { sortOrder: true } });
      const row = await prisma.categoryRegion.create({
        data: { name: REGION_NAME, slug: REGION_SLUG, categoryId: category.id, sortOrder: (last._max.sortOrder ?? -1) + 1 },
      });
      console.log(`  created region ${REGION_NAME}`);
      return row.id;
    })());

  for (const t of toCreate) {
    const slug = slugify(t.title);
    const f = analyse(t);
    const meta = buildMeta(t, f);
    await prisma.trek.create({
      data: {
        title: t.title,
        slug,
        categoryId: category.id,
        regionId,
        region: REGION_NAME,
        price: basePrice(t, f),
        duration: f.days,
        difficulty: t.difficulty,
        maxGroupSize: MAX_GROUP_SIZE,
        maxAltitude: f.highest.elevation,
        bestTime: f.campNights || f.passes.some((x) => x.elevation >= 4500) ? "Apr-May, Oct-Nov" : "Mar-May, Sep-Nov",
        heroImage: t.heroImage,
        overview: p(...t.overview),
        inclusions: buildInclusions(t, f),
        exclusions: buildExclusions(t, f),
        customSections: JSON.stringify(buildCustomSections(slug, t, f)),
        sectionData: JSON.stringify(buildSectionData(t, f)),
        sectionOrder: JSON.stringify(buildSectionOrder(slug, t, f)),
        addons: JSON.stringify(buildAddons(f)),
        fixedDepartureDays: JSON.stringify([WEEKDAYS[OFFBEAT_TREKS.indexOf(t) % WEEKDAYS.length]]),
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
        pricingTiers: { create: pricingTiers(t, f).map(([groupSize, pricePerPerson]) => ({ groupSize, pricePerPerson })) },
        faqs: { create: buildFaqs(t, f) },
        galleryImages: { create: t.gallery.map(({ id, alt, caption }) => ({ imageId: id, alt, caption })) },
      },
    });
    console.log(`  created ${slug}`);
  }

  const allSlugs = [...OFFBEAT_TREKS.map((t) => slugify(t.title)), ...OFFBEAT_TREKS.flatMap((t) => t.related)];
  const ids = new Map((await prisma.trek.findMany({ where: { slug: { in: allSlugs } }, select: { slug: true, id: true } })).map((r) => [r.slug, r.id]));
  for (const t of toCreate) {
    const similar = similarSlugs(t).map((s) => ids.get(s)).filter((id): id is string => !!id);
    await prisma.trek.update({ where: { slug: slugify(t.title) }, data: { similarTrekIds: JSON.stringify(similar) } });
  }

  // The mega menu lists only the treks picked for it, so a region with no pick never appears there.
  const settings = await prisma.siteSetting.findUnique({ where: { id: "site-settings" }, select: { categoryDropdownTreks: true } });
  if (settings) {
    const picks = JSON.parse(settings.categoryDropdownTreks || "{}") as Record<string, string[]>;
    const current = picks[CATEGORY_SLUG] ?? [];
    const added = MENU_PICKS.map((s) => ids.get(s)).filter((id): id is string => !!id && !current.includes(id));
    if (added.length) {
      picks[CATEGORY_SLUG] = [...current, ...added];
      await prisma.siteSetting.update({ where: { id: "site-settings" }, data: { categoryDropdownTreks: JSON.stringify(picks) } });
      console.log(`  added ${added.length} trek(s) to the ${CATEGORY_SLUG} mega menu`);
    }
  }

  console.log(
    `\nCreated ${toCreate.length} trek(s) as ${PUBLISH ? "published" : "drafts"}.` +
      " Run `npm run cache:reset`, then revalidate the layout so the menu shows the new region.",
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
