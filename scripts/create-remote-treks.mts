/**
 * Add the remote treks defined in ./remote-treks to the "Off the Beaten Track"
 * region on /trekking: sections 3–8 of the list (Annapurna and Mustang, Dolpo,
 * Kanchenjunga and the east, the Khumbu's remote trails, Rara and western
 * Nepal, and the far west). Every trek starts with the airport pickup in
 * Kathmandu (or, for the Rara tour from Pokhara, in Pokhara) and finishes with
 * the drop for your departure.
 *
 * A slug that already exists in the database is skipped untouched — this
 * script only ever adds treks. The region already exists (created by
 * create-offbeat-treks.mts); a few of the new treks are added to the trekking
 * mega menu.
 *
 *   npx tsx scripts/create-remote-treks.mts                      # dry run
 *   npx tsx scripts/create-remote-treks.mts --show [<slug> ...]  # print each trek's days
 *   npx tsx scripts/create-remote-treks.mts --apply [--publish] [<slug> ...]
 *   npx tsx scripts/create-remote-treks.mts --sync-prices [--apply]
 *   npx tsx scripts/create-remote-treks.mts --sync-content [--apply]   # FAQs, inclusions, exclusions, add-ons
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
  includedSentence,
  MAX_GROUP_SIZE,
  pricingTiers,
  REGION_NAME,
} from "./remote-treks/content";
import type { Stage } from "./remote-treks/common";
import { KATHMANDU, POKHARA, TITLE_ELEVATIONS } from "./remote-treks/places";
import { REMOTE_TREKS, type RemoteTrek } from "./remote-treks/treks";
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
/** Shown in the trekking mega menu under the region. */
const MENU_PICKS = ["upper-dolpo-trek", "kanchenjunga-circuit-trek", "makalu-base-camp-trek"];

const cityOf = (t: RemoteTrek) => (t.city === "pokhara" ? POKHARA : KATHMANDU);

/** "Trek from Lama Hotel (2,470m) to Langtang Village (3,430m)" → [["Lama Hotel", 2470], ["Langtang Village", 3430]] */
function titlePlaces(title: string): [string, number][] {
  const found = [...title.matchAll(/(?:from |to |via |at |and |in |Back to )([A-Z][A-Za-z' ]+?) \(([\d,]+)m\)/g)];
  const city = title.match(/\((Kathmandu|Pokhara) – ([\d,]+)m\)/);
  const name = (raw: string) => raw.split(/\b(?:from|to|via|at|and|Back|Trek|Drive|Fly) /).at(-1)!.trim();
  return [...found, ...(city ? [city] : [])].map((x) => [name(x[1]), Number(x[2].replace(/,/g, ""))]);
}

const endOf = (s: Stage): Place | undefined => s.stay ?? s.endsAt;
const SUFFIX = /\((\d+ km, \d+ (Hrs Walk|Hours Drive)|\d+ (Min|Hr|Hrs) Flight|2 Flights)\)$/;

function buildDays(t: RemoteTrek) {
  return t.stages.map((s) => ({
    title: s.title,
    elevation: m((endOf(s) ?? cityOf(t)).elevation),
    accommodation: endOf(s)?.name ?? null,
    placeDescription: endOf(s)?.placeDescription ?? null,
    html: p(...s.paras),
  }));
}

function buildWaypoints(t: RemoteTrek) {
  return t.stages.flatMap((s, i) => {
    const end = endOf(s);
    return end ? [{ lng: end.lng, lat: end.lat, label: end.name, description: end.placeDescription, dayNumber: i + 1 }] : [];
  });
}

function mapView(t: RemoteTrek) {
  const city = cityOf(t);
  const pins = t.stages.flatMap((s) => (s.stay && s.stay.name !== city.name && s.stay.name !== KATHMANDU.name ? [s.stay] : []));
  const lats = pins.map((x) => x.lat);
  const lngs = pins.map((x) => x.lng);
  const span = Math.max(Math.max(...lats) - Math.min(...lats), Math.max(...lngs) - Math.min(...lngs));
  return {
    centerLat: Number(((Math.min(...lats) + Math.max(...lats)) / 2).toFixed(5)),
    centerLng: Number(((Math.min(...lngs) + Math.max(...lngs)) / 2).toFixed(5)),
    zoom: span > 2 ? 7 : span > 1 ? 7.5 : span > 0.5 ? 8.5 : span > 0.25 ? 9 : span > 0.12 ? 9.5 : 10,
  };
}

const overviewHtml = (t: RemoteTrek) => p(t.overview[0], `${t.overview[1]} ${includedSentence(t, analyse(t))}`);

function validate(t: RemoteTrek, errors: string[]) {
  const at = `[${slugify(t.title)}]`;
  const f = analyse(t);
  const city = cityOf(t);

  if (f.cityNights + f.townNights + f.lodgeNights + f.campNights !== f.days - 1) errors.push(`${at} nights do not add up`);
  if (t.stages[0].stay?.name !== city.name || !t.stages[0].key.startsWith("arrival")) errors.push(`${at} must start with the arrival in ${city.name}`);
  if (t.stages.at(-1)!.key !== "departure") errors.push(`${at} must end with the departure`);
  if (t.stages.at(-2)!.stay?.name !== city.name) errors.push(`${at} the night before departure is not in ${city.name}`);
  if (t.stages.slice(0, -1).some((s) => s.stay === null)) errors.push(`${at} has a day with no night stop before the last`);
  const repeated = t.stages.map((s) => s.key).filter((k, i, all) => all.indexOf(k) !== i);
  if (repeated.length) errors.push(`${at} repeats day(s): ${repeated.join(", ")}`);
  if (t.highlights.length !== 5) errors.push(`${at} expected 5 highlights, got ${t.highlights.length}`);
  if (t.restricted && !f.tourDay) errors.push(`${at} is restricted but has no permit day in Kathmandu`);

  for (const [i, s] of t.stages.entries()) {
    const n = `${at} day ${i + 1}`;
    const prev: Place | null = i > 0 ? t.stages[i - 1].stay : city;
    const from = s.title.match(/from ([A-Z][A-Za-z' ]+?) \(/)?.[1];
    if (from && from !== prev?.name) errors.push(`${n} starts at ${from} but day ${i} ended at ${prev?.name}`);
    if ((/and Back to /.test(s.title) || /^(Exploration|Acclimatization)/.test(s.title)) && s.stay?.name !== prev?.name) errors.push(`${n} is a day trip but ends somewhere new`);
    if (!from && !/and Back to |^(Exploration|Acclimatization|Arrival|Rest Day|Departure|Hike to)/.test(s.title)) errors.push(`${n} has no starting point in "${s.title}"`);
    const named = titlePlaces(s.title);
    if (!named.length) errors.push(`${n} has no place and elevation in "${s.title}"`);
    for (const [name, elev] of named) {
      const known = TITLE_ELEVATIONS.get(name);
      if (known === undefined) errors.push(`${n} title names ${name}, which is not in places.ts`);
      else if (known !== elev) errors.push(`${n} title gives ${name} as ${elev} m, places.ts has ${known} m`);
    }
    if (s.stay && !named.some(([name]) => name === s.stay!.name)) errors.push(`${n} title does not mention where the night is spent (${s.stay.name})`);
    if (s.stay !== null && !SUFFIX.test(s.title) && !/^(Arrival|Rest Day|Acclimatization|Exploration)|and Back to |Overnight in /.test(s.title) && !/^Fly from Lukla/.test(s.title)) {
      errors.push(`${n} title has no distance and time: "${s.title}"`);
    }
    if (/\bFly\b/.test(s.title) !== !!s.flight && s.key !== "fly-lukla-ktm-farewell") errors.push(`${n} flight title and flight data disagree`);
    if (/^Drive/.test(s.title) && !s.transport) errors.push(`${n} is a drive with no transport listed`);
    if (s.highPoint && s.highPoint.elevation <= (s.stay?.elevation ?? 0)) errors.push(`${n} high point ${s.highPoint.name} is not above the night stop`);
    const hours = s.title.match(/(\d+) Hrs Walk\)$/)?.[1];
    if (hours && Number(hours) !== s.walkHours) errors.push(`${n} title says ${hours} hours, walkHours is ${s.walkHours}`);
    const end = endOf(s);
    if (!end) errors.push(`${n} has no place on the map`);
    else if (end.lat < 26.3 || end.lat > 30.5 || end.lng < 80.0 || end.lng > 88.3) errors.push(`${n} coordinates outside Nepal`);
    const words = p(...s.paras).replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
    if (words < 90) errors.push(`${n} description is thin (${words} words)`);
    const html = s.paras.join(" ");
    for (const tag of ["strong", "em"]) {
      if ((html.match(new RegExp(`<${tag}>`, "g")) ?? []).length !== (html.match(new RegExp(`</${tag}>`, "g")) ?? []).length) errors.push(`${n} has unbalanced <${tag}> tags`);
    }
  }
  if (!/farewell dinner/.test(t.stages.at(-2)!.paras.join(" "))) errors.push(`${at} the return to ${city.name} has no farewell dinner`);

  const faqs = buildFaqs(t, f);
  if (faqs.length !== 20) errors.push(`${at} expected 20 FAQs, got ${faqs.length}`);
  if (new Set(faqs.map((q) => q.question)).size !== faqs.length) errors.push(`${at} has a repeated FAQ question`);
  if (buildSections(t, f).length !== 5) errors.push(`${at} expected 5 detail sections`);
  const meta = buildMeta(t, f);
  if (meta.description.length > 160) errors.push(`${at} meta description is ${meta.description.length} chars`);
  const text = [overviewHtml(t), ...buildSections(t, f).map((s) => s.content), ...faqs.map((q) => q.answer), buildInclusions(t, f), buildExclusions(t, f)].join(" ");
  if (/undefined|NaN|\$\{|\bnull\b/.test(text)) errors.push(`${at} copy contains an unfilled value`);
  if ((text.match(/<strong>/g) ?? []).length !== (text.match(/<\/strong>/g) ?? []).length) errors.push(`${at} copy has unbalanced <strong> tags`);
  if (t.gallery.length < 4) errors.push(`${at} gallery has only ${t.gallery.length} photos`);
}

function show(t: RemoteTrek) {
  const f = analyse(t);
  console.log(`\n${t.title}  →  /${CATEGORY_SLUG}/${slugify(t.title)}`);
  console.log(
    `  ${f.days} days · from $${basePrice(t, f)} · ${t.difficulty} · max ${f.highest.name} ${f.highest.elevation} m · ${f.walkingDays} walking days · ` +
      `${f.cityNights} ${f.city.name} + ${f.townNights} town + ${f.lodgeNights} lodge${f.campNights ? ` + ${f.campNights} camp` : ""} nights · fares $${f.fares}`,
  );
  for (const [i, d] of buildDays(t).entries()) console.log(`  Day ${String(i + 1).padStart(2)}  ${d.title}\n          ${d.elevation} · ${d.accommodation ?? "—"}`);
  console.log(`  Tiers: ${pricingTiers(t, f).map(([g, usd]) => `${g}: $${usd}`).join(", ")}`);
  console.log(`  Meta (${buildMeta(t, f).description.length}): ${buildMeta(t, f).title} — ${buildMeta(t, f).description}`);
}

async function syncPrices(wanted: RemoteTrek[]) {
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

async function syncContent(wanted: RemoteTrek[]) {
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

/** Similar treks: the remote routes sharing the most overnight stops, then the related existing pages. */
function similarSlugs(t: RemoteTrek): string[] {
  const skip = new Set([KATHMANDU.name, POKHARA.name, "Nepalgunj"]);
  const mine = new Set(t.stages.flatMap((s) => (s.stay && !skip.has(s.stay.name) ? [s.stay.name] : [])));
  const score = (o: RemoteTrek) => o.stages.filter((s) => s.stay && mine.has(s.stay.name)).length;
  const others = REMOTE_TREKS.filter((o) => o !== t && score(o) > 0).sort((a, b) => score(b) - score(a));
  return [...new Set([...others.slice(0, 4).map((o) => slugify(o.title)), ...t.related])].slice(0, 6);
}

async function main() {
  const wanted = REMOTE_TREKS.filter((t) => !only.size || only.has(slugify(t.title)));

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
  if (!region) throw new Error(`no "${REGION_SLUG}" region — run create-offbeat-treks.mts first`);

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
  console.log(`REGION  ${REGION_NAME}`);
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
        price: basePrice(t, f),
        duration: f.days,
        difficulty: t.difficulty,
        maxGroupSize: MAX_GROUP_SIZE,
        maxAltitude: f.highest.elevation,
        bestTime: t.rainShadow ? "May-Oct" : f.campNights || f.highPass ? "Apr-May, Oct-Nov" : "Mar-May, Sep-Nov",
        heroImage: t.heroImage,
        overview: overviewHtml(t),
        inclusions: buildInclusions(t, f),
        exclusions: buildExclusions(t, f),
        customSections: JSON.stringify(buildCustomSections(slug, t, f)),
        sectionData: JSON.stringify(buildSectionData(t, f)),
        sectionOrder: JSON.stringify(buildSectionOrder(slug, t, f)),
        addons: JSON.stringify(buildAddons(f)),
        fixedDepartureDays: JSON.stringify([WEEKDAYS[REMOTE_TREKS.indexOf(t) % WEEKDAYS.length]]),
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

  const allSlugs = [...REMOTE_TREKS.map((t) => slugify(t.title)), ...REMOTE_TREKS.flatMap((t) => t.related)];
  const ids = new Map((await prisma.trek.findMany({ where: { slug: { in: allSlugs } }, select: { slug: true, id: true } })).map((r) => [r.slug, r.id]));
  for (const t of toCreate) {
    const similar = similarSlugs(t).map((s) => ids.get(s)).filter((id): id is string => !!id);
    await prisma.trek.update({ where: { slug: slugify(t.title) }, data: { similarTrekIds: JSON.stringify(similar) } });
  }
  const unknownRelated = [...new Set(REMOTE_TREKS.flatMap((t) => t.related))].filter((s) => !ids.has(s));
  if (unknownRelated.length) console.log(`  note: related slugs not in the database: ${unknownRelated.join(", ")}`);

  // The mega menu lists only the treks picked for it.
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
      " Run `npm run cache:reset`, then revalidate the layout so the menu shows the new treks.",
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
