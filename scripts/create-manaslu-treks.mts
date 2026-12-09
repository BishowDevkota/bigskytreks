/**
 * Create the Manaslu-family trek pages defined in ./manaslu-treks: the Manaslu
 * Circuit (14, 15, 16 days), the Tsum Valley (12, 14, 16 days), the two
 * together (18, 20, 22 days), and both joined to the Annapurna Circuit with
 * each of its finishes. Every trek starts with the airport pickup in Kathmandu
 * and finishes with the airport drop on the last day.
 *
 * By default a slug that already exists is skipped. With --replace, every trek
 * in the Manaslu region is first saved to a JSON backup and deleted, so the
 * region holds exactly the treks defined here; the nav dropdown and home-page
 * picks that pointed at a deleted trek are moved to its replacement, and the
 * old URLs get legacy redirects.
 *
 *   npx tsx scripts/create-manaslu-treks.mts                       # dry run
 *   npx tsx scripts/create-manaslu-treks.mts --show [<slug> ...]   # print each trek's days
 *   npx tsx scripts/create-manaslu-treks.mts --replace             # dry run of the replacement
 *   npx tsx scripts/create-manaslu-treks.mts --replace --apply --publish
 *   npx tsx scripts/create-manaslu-treks.mts --apply [--publish] [<slug> ...]   # add missing ones only
 *   npx tsx scripts/create-manaslu-treks.mts --sync-prices [--apply]   # push price edits to existing treks
 *   npx tsx scripts/create-manaslu-treks.mts --sync-places [--apply]   # push places.ts edits to existing treks
 *   npx tsx scripts/create-manaslu-treks.mts --sync-content [--apply]  # replace FAQs, inclusions and add-ons
 */
import "dotenv/config";
import { writeFileSync } from "node:fs";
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
  pricingTiers,
} from "./manaslu-treks/content";
import { buildGallery } from "./manaslu-treks/photos";
import { KATHMANDU, TITLE_ELEVATIONS } from "./manaslu-treks/places";
import { MANASLU_TREKS, type ManasluTrek, type Stage } from "./manaslu-treks/stages";
import { slugify } from "./new-treks/content";
import { m, p, type Place } from "./new-treks/types";

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const PUBLISH = args.includes("--publish");
const SHOW = args.includes("--show");
const REPLACE = args.includes("--replace");
const SYNC_PRICES = args.includes("--sync-prices");
const SYNC_PLACES = args.includes("--sync-places");
const SYNC_CONTENT = args.includes("--sync-content");
const only = new Set(args.filter((a) => !a.startsWith("--")));

const CATEGORY_SLUG = "trekking";
const REGION_SLUG = "manaslu-region";
const REGION_NAME = "Manaslu Region";
const MAX_GROUP_SIZE = 12;
const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

/**
 * Where links to a replaced trek should now go: the old 16-day Manaslu Circuit
 * and 14-day Tsum Valley pages to the new versions of the same length, the
 * dropped 13-day Manaslu Circuit to the 14-day one.
 */
const REPLACED_BY: Record<string, string> = {
  "manaslu-circuit-trek": "manaslu-circuit-trek-16-days",
  "tsum-valley-trek": "tsum-valley-trek-14-days",
  "manaslu-circuit-trek-13-days": "manaslu-circuit-trek-14-days",
};

/** "Trek from Jagat (1,340m) to Deng (1,860m)" → [["Jagat", 1340], ["Deng", 1860]] */
function titlePlaces(title: string): [string, number][] {
  const found = [...title.matchAll(/(?:from |to |via |at |and )([A-Z][A-Za-z' ]+?) \(([\d,]+)m\)/g)];
  const city = title.match(/\((Kathmandu) – ([\d,]+)m\)/);
  // "and Drive to Pokhara" → "Pokhara": the name is whatever follows the last keyword.
  const name = (raw: string) => raw.split(/\b(?:from|to|via|at|and) /).at(-1)!;
  return [...found, ...(city ? [city] : [])].map((x) => [name(x[1]), Number(x[2].replace(/,/g, ""))]);
}

/** Where the day ends: the night stop, or the airport on the departure day. */
const endOf = (s: Stage): Place | undefined => s.stay ?? s.endsAt;

function buildDays(t: ManasluTrek) {
  return t.stages.map((s) => ({
    title: s.title,
    elevation: m((endOf(s) ?? KATHMANDU).elevation),
    accommodation: endOf(s)?.name ?? null,
    placeDescription: endOf(s)?.placeDescription ?? null,
    html: p(...s.paras),
  }));
}

/** One pin per day where it ends; pins at the same place share a marker on the map. */
function buildWaypoints(t: ManasluTrek) {
  return t.stages.flatMap((s, i) => {
    const end = endOf(s);
    return end ? [{ lng: end.lng, lat: end.lat, label: end.name, description: end.placeDescription, dayNumber: i + 1 }] : [];
  });
}

/** Centre of the route's pins, for the map's initial view. */
function mapCentre(t: ManasluTrek) {
  const pins = buildWaypoints(t).filter((w) => w.label !== KATHMANDU.name && !w.label.startsWith("Tribhuvan"));
  const lats = pins.map((w) => w.lat);
  const lngs = pins.map((w) => w.lng);
  const centre = { lat: (Math.min(...lats) + Math.max(...lats)) / 2, lng: (Math.min(...lngs) + Math.max(...lngs)) / 2 };
  const span = Math.max(Math.max(...lats) - Math.min(...lats), Math.max(...lngs) - Math.min(...lngs));
  return { ...centre, zoom: span > 1 ? 7.5 : span > 0.5 ? 8 : 8.5 };
}

function validate(t: ManasluTrek, errors: string[]) {
  const at = `[${slugify(t.title)}]`;
  const f = analyse(t);

  const titleDays = t.title.match(/(\d+) Days$/)?.[1];
  if (titleDays && Number(titleDays) !== f.days) errors.push(`${at} title says ${titleDays} days, itinerary has ${f.days}`);
  if (f.kathmanduNights + f.pokharaNights + f.teahouseNights !== f.days - 1) errors.push(`${at} nights do not add up`);
  if (t.stages[0].stay !== KATHMANDU || t.stages.at(-1)!.stay !== null) errors.push(`${at} must start and end in Kathmandu`);
  if (t.stages.at(-2)!.stay !== KATHMANDU) errors.push(`${at} the night before departure is not in Kathmandu`);
  if (t.kind !== "tsum" && !f.manaslu) errors.push(`${at} never crosses the Larke La`);
  if (t.kind.includes("tsum") && !f.tsum) errors.push(`${at} never reaches Mu Gompa`);
  if (t.kind.includes("annapurna") && (!f.annapurna || !t.exit)) errors.push(`${at} never crosses the Thorong La or has no finish`);
  if (new Set(t.stages.map((s) => s.key)).size !== t.stages.length) errors.push(`${at} walks the same leg twice`);

  for (const [i, s] of t.stages.entries()) {
    const n = `${at} day ${i + 1}`;
    const prev: Place | null = i > 0 ? t.stages[i - 1].stay : KATHMANDU;
    const from = s.title.match(/from (.+?) \(/)?.[1];
    if (from && from !== prev?.name) errors.push(`${n} starts at ${from} but day ${i} ended at ${prev?.name}`);
    const named = titlePlaces(s.title);
    if (!named.length) errors.push(`${n} has no place and elevation in "${s.title}"`);
    for (const [name, elev] of named) {
      const known = TITLE_ELEVATIONS.get(name);
      if (known === undefined) errors.push(`${n} title names ${name}, which is not in places.ts`);
      else if (known !== elev) errors.push(`${n} title gives ${name} as ${elev} m, places.ts has ${known} m`);
    }
    if (s.stay && !named.some(([name]) => name === s.stay!.name)) errors.push(`${n} title does not mention where the night is spent (${s.stay.name})`);
    if (s.stay !== null && !/\((\d+ km, \d+ (Hrs Walk|Hours Drive))\)$|^Arrival|^Rest Day|^Acclimatization|^Drive from Dharapani/.test(s.title)) {
      errors.push(`${n} title has no distance and time: "${s.title}"`);
    }
    const end = endOf(s);
    if (!end) errors.push(`${n} has no place on the map`);
    else if (end.lat < 26 || end.lat > 31 || end.lng < 79 || end.lng > 89) errors.push(`${n} coordinates outside Nepal`);
    const words = p(...s.paras).replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
    if (words < 90) errors.push(`${n} description is thin (${words} words)`);
    if (/This is where the trek ends|not part of the trekking package/.test(s.paras.join(" "))) errors.push(`${n} still says the trek ends in Pokhara`);
  }

  if (buildHighlights(f).length !== 5) errors.push(`${at} expected 5 highlights`);
  if (buildSections(f).length !== 5) errors.push(`${at} expected 5 detail sections`);
  const faqs = buildFaqs(f);
  if (faqs.length !== 20) errors.push(`${at} expected 20 FAQs, got ${faqs.length}`);
  if (new Set(faqs.map((q) => q.question)).size !== faqs.length) errors.push(`${at} has a repeated FAQ question`);
  if ((buildOverview(t, f).match(/<p>/g) ?? []).length !== 2) errors.push(`${at} overview must be 2 paragraphs`);
  const meta = buildMeta(t, f);
  if (meta.description.length > 160) errors.push(`${at} meta description is ${meta.description.length} chars`);
  const text = [buildOverview(t, f), ...buildSections(f).map((s) => s.content), ...faqs.map((q) => q.answer), buildInclusions(f)].join(" ");
  if (/undefined|NaN|\$\{/.test(text)) errors.push(`${at} copy contains an unfilled value`);
  if (buildGallery(f).length < 4) errors.push(`${at} has only ${buildGallery(f).length} gallery photos`);
}

function show(t: ManasluTrek) {
  const f = analyse(t);
  console.log(`\n${t.title}  (${t.kind}${t.exit ? `, ${t.exit}` : ""})`);
  console.log(
    `  from $${basePrice(f)} · ${f.walkingDays} walking days · high point ${f.highest.name} ${f.highest.elevation} m · ` +
      `${f.kathmanduNights} Kathmandu + ${f.pokharaNights} Pokhara + ${f.teahouseNights} teahouse nights`,
  );
  for (const [i, d] of buildDays(t).entries()) {
    console.log(`  Day ${String(i + 1).padStart(2)}  ${d.title}`);
    console.log(`          ${d.elevation} · ${d.accommodation ?? "—"}`);
  }
  console.log(`  Highlights: ${buildHighlights(f).map((h) => h[0]).join(" | ")}`);
  console.log(`  FAQs: ${buildFaqs(f).map((q) => q.question).join(" | ")}`);
  console.log(`  Gallery: ${buildGallery(f).length} photos · Add-ons: ${buildAddons(f).map((a) => a.title).join(", ")}`);
  console.log(`  Meta: ${buildMeta(t, f).title} — ${buildMeta(t, f).description}`);
}

/** Push price-list edits onto existing treks: the tiers and the "from" price. Nothing else is touched. */
async function syncPrices(wanted: ManasluTrek[]) {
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

/** Replace the FAQs, inclusions, exclusions and add-ons on existing treks; admin edits to those are lost. */
async function syncContent(wanted: ManasluTrek[]) {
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

/** Push places.ts edits onto existing treks: each day's elevation, accommodation and place line, and the map pins. */
async function syncPlaces(wanted: ManasluTrek[]) {
  let changed = 0;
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
    changed++;
    console.log(`SYNC    ${slug} · ${dayUpdates.length} day(s)${pinsChanged ? " · map pins" : ""}`);
    if (APPLY) {
      await prisma.$transaction([...dayUpdates, ...(pinsChanged ? [prisma.trek.update({ where: { id: trek.id }, data: { waypoints } })] : [])]);
    }
  }
  console.log(changed ? `\n${APPLY ? "Updated" : "Dry run — would update"} ${changed} trek(s).` : "\nPlaces already up to date.");
}

/** Similar treks: the closest relatives first, then the other versions of the same kind. */
function similarSlugs(t: ManasluTrek): string[] {
  const slug = slugify(t.title);
  const same = MANASLU_TREKS.filter((o) => o.kind === t.kind && o !== t).map((o) => slugify(o.title));
  // The same Annapurna finish with or without the Tsum Valley.
  const twin = MANASLU_TREKS.filter((o) => t.exit && o.exit === t.exit && o.kind !== t.kind).map((o) => slugify(o.title));
  const related: Record<ManasluTrek["kind"], string[]> = {
    manaslu: ["manaslu-circuit-and-tsum-valley-trek-20-days", "manaslu-circuit-and-annapurna-circuit-trek-via-muktinath"],
    tsum: ["manaslu-circuit-and-tsum-valley-trek-20-days", "manaslu-circuit-trek-14-days"],
    "manaslu-tsum": ["tsum-valley-trek-14-days", "manaslu-circuit-trek-15-days"],
    "manaslu-annapurna": [...twin, "manaslu-circuit-trek-16-days"],
    "manaslu-tsum-annapurna": [...twin, "manaslu-circuit-and-tsum-valley-trek-22-days"],
  };
  return [...new Set([...related[t.kind], ...same])].filter((s) => s !== slug).slice(0, 6);
}

async function main() {
  const wanted = MANASLU_TREKS.filter((t) => !only.size || only.has(slugify(t.title)));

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

  if (SHOW) return wanted.forEach(show);
  if (SYNC_PRICES) return syncPrices(wanted);
  if (SYNC_PLACES) return syncPlaces(wanted);
  if (SYNC_CONTENT) return syncContent(wanted);
  if (REPLACE && only.size) throw new Error("--replace rebuilds the whole region; do not name individual slugs");

  const category = await prisma.category.findUnique({ where: { slug: CATEGORY_SLUG }, select: { id: true } });
  if (!category) throw new Error(`no "${CATEGORY_SLUG}" category`);
  const region = await prisma.categoryRegion.findUnique({
    where: { slug_categoryId: { slug: REGION_SLUG, categoryId: category.id } },
    select: { id: true },
  });
  if (!region) throw new Error(`no "${REGION_SLUG}" region on the "${CATEGORY_SLUG}" category`);

  // --replace: everything currently in the region goes.
  const old = REPLACE
    ? await prisma.trek.findMany({
        where: { regionId: region.id },
        include: { itinerary: true, pricingTiers: true, availableDates: true, galleryImages: true, faqs: true, reviews: true },
        orderBy: { createdAt: "asc" },
      })
    : [];
  const oldSlugs = old.map((t) => t.slug);
  if (REPLACE) {
    const bookings = await prisma.booking.count({ where: { trekSlug: { in: oldSlugs } } });
    const availability = await prisma.trekAvailability.count({ where: { trekSlug: { in: oldSlugs } } });
    for (const t of old) {
      console.log(
        `DELETE  ${t.slug} · ${t.status} · ${t.itinerary.length} days · ${t.faqs.length} FAQs · ${t.galleryImages.length} photos · ` +
          `${t.reviews.length} reviews · ${t.availableDates.length} dates`,
      );
    }
    console.log(`        bookings on these slugs: ${bookings} · availability rows: ${availability} (kept; they reference the slug only)\n`);
  }

  const existing = new Set((await prisma.trek.findMany({ select: { slug: true } })).map((t) => t.slug));
  const toCreate = wanted.filter((t) => REPLACE ? !existing.has(slugify(t.title)) || oldSlugs.includes(slugify(t.title)) : !existing.has(slugify(t.title)));
  for (const t of wanted.filter((t) => !toCreate.includes(t))) console.log(`SKIP    ${slugify(t.title)} — already in the database`);
  for (const t of toCreate) {
    const f = analyse(t);
    console.log(`CREATE  ${slugify(t.title)}\n        ${t.title} · ${f.days} days · from $${basePrice(f)} · ${buildGallery(f).length} photos`);
  }

  if (!toCreate.length && !old.length) {
    console.log("\nNothing to do.");
    return;
  }
  if (!APPLY) {
    console.log(`\nDry run — ${old.length ? `${old.length} trek(s) would be deleted and ` : ""}${toCreate.length} trek(s) would be created. Re-run with --apply.`);
    return;
  }

  if (old.length) {
    const backup = `scripts/manaslu-treks/backup-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-")}.json`;
    writeFileSync(backup, JSON.stringify(old, null, 2));
    console.log(`Backed up ${old.length} trek(s) to ${backup}`);
    const deleted = await prisma.trek.deleteMany({ where: { id: { in: old.map((t) => t.id) } } });
    console.log(`Deleted ${deleted.count} trek(s)\n`);
  }

  for (const [i, t] of toCreate.entries()) {
    const slug = slugify(t.title);
    const f = analyse(t);
    const meta = buildMeta(t, f);
    const centre = mapCentre(t);
    await prisma.trek.create({
      data: {
        title: t.title,
        slug,
        categoryId: category.id,
        regionId: region.id,
        region: REGION_NAME,
        price: basePrice(f),
        duration: f.days,
        difficulty: t.kind === "tsum" ? "moderate" : "challenging",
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
        fixedDepartureDays: JSON.stringify([WEEKDAYS[i % WEEKDAYS.length]]),
        customStartDates: JSON.stringify([]),
        waypoints: JSON.stringify(buildWaypoints(t)),
        centerLat: centre.lat,
        centerLng: centre.lng,
        zoom: centre.zoom,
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
    (await prisma.trek.findMany({ where: { regionId: region.id }, select: { slug: true, id: true } })).map((r) => [r.slug, r.id]),
  );
  for (const t of toCreate) {
    const similar = similarSlugs(t).map((s) => ids.get(s)).filter((id): id is string => !!id);
    await prisma.trek.update({ where: { slug: slugify(t.title) }, data: { similarTrekIds: JSON.stringify(similar) } });
  }

  if (old.length) {
    // Move nav-dropdown and home-page picks of deleted treks to their replacements.
    const replacement = new Map(
      old.map((o) => [o.id, ids.get(REPLACED_BY[o.slug] ?? o.slug) ?? null] as const),
    );
    const remap = (list: string[]) => [...new Set(list.flatMap((id) => (replacement.has(id) ? (replacement.get(id) ? [replacement.get(id)!] : []) : [id])))];

    for (const s of await prisma.siteSetting.findMany({ select: { id: true, categoryDropdownTreks: true } })) {
      if (!s.categoryDropdownTreks) continue;
      const v = JSON.parse(s.categoryDropdownTreks) as Record<string, string[]>;
      const next = Object.fromEntries(Object.entries(v).map(([cat, list]) => [cat, remap(list)]));
      if (JSON.stringify(next) !== JSON.stringify(v)) {
        await prisma.siteSetting.update({ where: { id: s.id }, data: { categoryDropdownTreks: JSON.stringify(next) } });
        console.log("Updated the nav dropdown picks");
      }
    }
    for (const h of await prisma.homePageSettings.findMany({ select: { id: true, featuredSectionTrekIds: true } })) {
      if (!h.featuredSectionTrekIds) continue;
      const list = JSON.parse(h.featuredSectionTrekIds) as string[];
      const next = remap(list);
      if (JSON.stringify(next) !== JSON.stringify(list)) {
        await prisma.homePageSettings.update({ where: { id: h.id }, data: { featuredSectionTrekIds: JSON.stringify(next) } });
        console.log("Updated the home-page featured treks");
      }
    }

    // Old URLs that no longer exist redirect to their replacement; redirects into them are re-pointed.
    const newSlugs = new Set(toCreate.map((t) => slugify(t.title)));
    for (const o of old.filter((o) => !newSlugs.has(o.slug))) {
      const to = REPLACED_BY[o.slug];
      if (!to || !newSlugs.has(to)) continue;
      const oldPath = `/${CATEGORY_SLUG}/${o.slug}`;
      const newPath = `/${CATEGORY_SLUG}/${to}`;
      await prisma.legacyRedirect.upsert({
        where: { oldPath },
        create: { oldPath, newPath, permanent: true, active: true },
        update: { newPath, active: true },
      });
      const repointed = await prisma.legacyRedirect.updateMany({ where: { newPath: oldPath }, data: { newPath } });
      console.log(`Redirect ${oldPath} → ${newPath}${repointed.count ? ` (and ${repointed.count} older redirect(s) re-pointed)` : ""}`);
    }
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
