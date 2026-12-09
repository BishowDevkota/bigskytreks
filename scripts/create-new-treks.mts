/**
 * Create the trek pages defined in ./new-treks — the trekking-only Annapurna
 * combinations: the circuit and Nar Phu treks that start with the drive out
 * of Kathmandu, and the Annapurna Base Camp, Poon Hill and Mardi Himal treks
 * that start with a Pokhara hotel pickup. All finish on arrival in Pokhara.
 *
 * A slug that already exists in the database is skipped untouched — this
 * script only ever adds treks. Each new trek gets its itinerary, map pins
 * (Kathmandu or Pokhara start + every overnight stop), hero image, gallery
 * photos copied from the existing Annapurna treks, pricing tiers, FAQs and
 * similar treks.
 *
 *   npx tsx scripts/create-new-treks.mts                      # dry run
 *   npx tsx scripts/create-new-treks.mts --show <slug>        # print one trek's days
 *   npx tsx scripts/create-new-treks.mts --apply
 *   npx tsx scripts/create-new-treks.mts --apply <slug> ...   # only these
 *   npx tsx scripts/create-new-treks.mts --apply --publish
 *   npx tsx scripts/create-new-treks.mts --sync-places [--apply]  # push places.ts edits to existing treks
 *   npx tsx scripts/create-new-treks.mts --rebuild <slug> ... [--apply]  # push changed stages to existing treks
 */
import "dotenv/config";
import { prisma } from "../lib/prisma";
import {
  analyse,
  basePrice,
  buildAddons,
  buildCustomSections,
  buildDays,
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
  buildWaypoints,
  difficultyOf,
  GROUP_LABEL,
  pricingTiers,
  slugify,
} from "./new-treks/content";
import { ALL_NEW_TREKS } from "./new-treks/index";
import { ARCHIVE_PHOTOS } from "./new-treks/photos";
import { POKHARA_END } from "./new-treks/places";
import type { TrekDef } from "./new-treks/types";

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const PUBLISH = args.includes("--publish");
const SHOW = args.includes("--show");
const SYNC_PLACES = args.includes("--sync-places");
const REBUILD = args.includes("--rebuild");
const only = new Set(args.filter((a) => !a.startsWith("--")));

const CATEGORY_SLUG = "trekking";
const REGION_SLUG = "annapurna-region";
const REGION_NAME = "Annapurna Region";
const MAX_GROUP_SIZE = 12;
const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

/** Where the day starts, read from its title, so the route can be checked for gaps. */
function startOf(title: string): string | null {
  const from = title.match(/from (.+?) \(/);
  if (from) return from[1];
  const stay = title.match(/(?:Day in|Explore|Hot Springs in) (.+?) \(/);
  if (stay) return stay[1];
  if (/^Hike to Poon Hill/.test(title)) return "Ghorepani";
  if (/^Hike to Mardi Himal/.test(title)) return "High Camp";
  if (/^Hike to Tilicho Lake/.test(title)) return "Tilicho Base Camp";
  if (/^Hike to Ice Lake/.test(title)) return "Manang";
  if (/^Hike to Khayer Lake/.test(title)) return "Khopra Danda";
  return null;
}

function validate(t: TrekDef, errors: string[]) {
  const slug = slugify(t.title);
  const at = `[${slug}]`;
  const f = analyse(t);
  const days = buildDays(t);

  // A few titles were given without a day count; their length comes from the route alone.
  const titleDays = t.title.match(/(\d+) Days$/)?.[1];
  if (titleDays && Number(titleDays) !== days.length) errors.push(`${at} title says ${titleDays} days, itinerary has ${days.length}`);
  if (t.start === "pokhara") {
    if (!/^Drive from Pokhara \(822 m\) to /.test(days[0].title)) errors.push(`${at} day 1 is not the drive out of Pokhara`);
    if (t.group.startsWith("abc-") && f.abcDay < 1) errors.push(`${at} never reaches Annapurna Base Camp`);
    if (f.passDay > 0) errors.push(`${at} starts in Pokhara but crosses the Thorong La`);
  } else {
    if (!/^Drive from Kathmandu \(1,400 m\) to Besisahar/.test(days[0].title)) errors.push(`${at} day 1 is not the Kathmandu–Besisahar drive`);
    // The Nar Phu treks all cross the Kang La; the shortest drives out from Manang without the Thorong La.
    if (t.group === "nar-phu") {
      if (f.kangLaDay < 1) errors.push(`${at} never crosses the Kang La`);
    } else if (f.passDay < 1) errors.push(`${at} never crosses the Thorong La`);
  }
  const last = t.stages[t.stages.length - 1];
  if (last.stay !== POKHARA_END) errors.push(`${at} last day does not end in Pokhara`);
  if (t.stages.slice(0, -1).some((s) => s.stay === POKHARA_END)) errors.push(`${at} trek "ends" before the last day`);

  for (const [i, s] of t.stages.entries()) {
    const n = `${at} day ${i + 1}`;
    const prev = i > 0 ? t.stages[i - 1].stay.name : t.start === "pokhara" ? "Pokhara" : "Kathmandu";
    const start = startOf(s.title);
    if (start && start !== prev) errors.push(`${n} starts at ${start} but day ${i} ended at ${prev}`);
    if (!start) errors.push(`${n} has no recognisable start in "${s.title}"`);
    const d = days[i];
    if (d.lat < 26 || d.lat > 31 || d.lng < 79 || d.lng > 89) errors.push(`${n} coordinates outside Nepal`);
    const words = d.html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
    if (words < 90) errors.push(`${n} description is thin (${words} words)`);
  }

  if (buildHighlights(f).length !== 5) errors.push(`${at} expected 5 highlights`);
  if (buildSections(f).length !== 5) errors.push(`${at} expected 5 detail sections`);
  if (buildFaqs(t, f).length !== 10) errors.push(`${at} expected 10 FAQs, got ${buildFaqs(t, f).length}`);
  if ((buildOverview(t, f).match(/<p>/g) ?? []).length !== 2) errors.push(`${at} overview must be 2 paragraphs`);
  const meta = buildMeta(t, f);
  if (meta.description.length > 160) errors.push(`${at} meta description is ${meta.description.length} chars`);
}

function show(t: TrekDef) {
  const f = analyse(t);
  console.log(`\n${t.title}  (${GROUP_LABEL[t.group]})`);
  console.log(
    `  from $${basePrice(f)} · ${difficultyOf(f)} · max ${f.highest.name} ${f.highest.elevation} m · ` +
      `${f.walkingDays} walking days · nights ≥3,500 m: ${f.coldNights.join(", ")}`,
  );
  for (const [i, d] of buildDays(t).entries()) {
    console.log(`  Day ${String(i + 1).padStart(2)}  ${d.title}`);
    console.log(`          ${d.elevation} · ${d.accommodation} · ${d.lat}, ${d.lng}`);
  }
  console.log(`  Highlights: ${buildHighlights(f).map((h) => h[0]).join(" | ")}`);
  console.log(`  FAQs: ${buildFaqs(t, f).map((q) => q.question).join(" | ")}`);
  console.log(`  Gallery: ${buildGallery(f).length} photos · Meta: ${buildMeta(t, f).description}`);
}

/**
 * Push edits to ./new-treks/places.ts onto treks that already exist: each
 * day's accommodation and place description, and the map pins. Nothing else
 * on the page is touched, so admin edits to the copy survive.
 */
async function syncPlaces(wanted: TrekDef[]) {
  let changedTreks = 0;
  for (const t of wanted) {
    const slug = slugify(t.title);
    const trek = await prisma.trek.findUnique({
      where: { slug },
      select: { id: true, waypoints: true, itinerary: { select: { id: true, dayNumber: true, accommodation: true, placeDescription: true } } },
    });
    if (!trek) {
      console.log(`SKIP    ${slug} — not in the database`);
      continue;
    }
    const days = buildDays(t);
    const dayUpdates = trek.itinerary.flatMap((row) => {
      const d = days[row.dayNumber - 1];
      if (!d || (row.accommodation === d.accommodation && row.placeDescription === d.placeDescription)) return [];
      return [prisma.itineraryDay.update({ where: { id: row.id }, data: { accommodation: d.accommodation, placeDescription: d.placeDescription } })];
    });
    const waypoints = JSON.stringify(buildWaypoints(t));
    const pinsChanged = trek.waypoints !== waypoints;
    if (!dayUpdates.length && !pinsChanged) continue;

    changedTreks++;
    console.log(`SYNC    ${slug} · ${dayUpdates.length} day(s)${pinsChanged ? " · map pins" : ""}`);
    if (APPLY) {
      await prisma.$transaction([
        ...dayUpdates,
        ...(pinsChanged ? [prisma.trek.update({ where: { id: trek.id }, data: { waypoints } })] : []),
      ]);
    }
  }
  console.log(
    changedTreks
      ? `\n${APPLY ? "Updated" : "Dry run — would update"} ${changedTreks} trek(s).${APPLY ? " Clear the cache so the pages pick it up." : " Re-run with --apply."}`
      : "\nPlaces already up to date.",
  );
}

/**
 * Regenerate existing treks from their definitions after their stages change:
 * the itinerary, FAQs, overview, detail sections, meta, map and trip facts.
 * The id, slug, status, price, pricing tiers, gallery, departures and similar
 * treks are kept. Admin edits to the regenerated fields are overwritten, which
 * is why the slugs must be named.
 */
async function rebuild(wanted: TrekDef[]) {
  if (!only.size) throw new Error("--rebuild rewrites whole pages; name the slugs to rebuild");
  for (const t of wanted) {
    const slug = slugify(t.title);
    const trek = await prisma.trek.findUnique({
      where: { slug },
      select: { id: true, price: true, _count: { select: { itinerary: true, faqs: true } } },
    });
    if (!trek) {
      console.log(`SKIP    ${slug} — not in the database`);
      continue;
    }
    const f = analyse(t);
    const days = buildDays(t);
    const faqs = buildFaqs(t, f);
    const meta = buildMeta(t, f);
    const modelPrice = basePrice(f);
    console.log(
      `REBUILD ${slug} · ${trek._count.itinerary} → ${days.length} days · ${trek._count.faqs} → ${faqs.length} FAQs` +
        (modelPrice !== trek.price ? ` · price kept at $${trek.price} (the cost model now gives $${modelPrice})` : ""),
    );
    if (!APPLY) continue;
    await prisma.$transaction([
      prisma.itineraryDay.deleteMany({ where: { trekId: trek.id } }),
      prisma.itineraryDay.createMany({
        data: days.map((d, n) => ({
          trekId: trek.id,
          dayNumber: n + 1,
          title: d.title,
          description: d.html,
          elevation: d.elevation,
          accommodation: d.accommodation,
          placeDescription: d.placeDescription,
        })),
      }),
      prisma.trekFaq.deleteMany({ where: { trekId: trek.id } }),
      prisma.trekFaq.createMany({ data: faqs.map((q) => ({ trekId: trek.id, ...q })) }),
      prisma.trek.update({
        where: { id: trek.id },
        data: {
          duration: f.days,
          difficulty: difficultyOf(f),
          maxAltitude: f.highest.elevation,
          overview: buildOverview(t, f),
          inclusions: buildInclusions(f),
          exclusions: buildExclusions(f),
          customSections: JSON.stringify(buildCustomSections(slug, f)),
          sectionData: JSON.stringify(buildSectionData(t, f)),
          sectionOrder: JSON.stringify(buildSectionOrder(slug, f)),
          addons: JSON.stringify(buildAddons(f)),
          waypoints: JSON.stringify(buildWaypoints(t)),
          centerLat: days[0].lat,
          centerLng: days[0].lng,
          metaTitle: meta.title,
          metaDescription: meta.description,
          keywords: meta.keywords,
          tags: meta.tags,
        },
      }),
    ]);
  }
  console.log(APPLY ? "\nRebuilt. Clear the cache so the pages pick it up." : "\nDry run — re-run with --apply.");
}

async function main() {
  const wanted = ALL_NEW_TREKS.filter((t) => !only.size || only.has(slugify(t.title)));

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
  if (SYNC_PLACES) {
    await syncPlaces(wanted);
    return;
  }
  if (REBUILD) {
    await rebuild(wanted);
    return;
  }

  const category = await prisma.category.findUnique({ where: { slug: CATEGORY_SLUG }, select: { id: true } });
  if (!category) throw new Error(`no "${CATEGORY_SLUG}" category`);
  const region = await prisma.categoryRegion.findUnique({
    where: { slug_categoryId: { slug: REGION_SLUG, categoryId: category.id } },
    select: { id: true },
  });
  if (!region) throw new Error(`no "${REGION_SLUG}" region on the "${CATEGORY_SLUG}" category`);

  // Gallery photos are reused from the existing Annapurna pages, captions and all.
  const photoIds = [...new Set(wanted.flatMap((t) => buildGallery(analyse(t))))];
  const photoRows = await prisma.trekGalleryImage.findMany({
    where: { imageId: { in: photoIds } },
    select: { imageId: true, alt: true, caption: true },
  });
  const photos = new Map<string, { alt: string | null; caption: string | null }>(photoRows.map((r) => [r.imageId, r]));
  for (const p of ARCHIVE_PHOTOS) photos.set(p.id, { alt: p.alt, caption: p.caption });
  const missing = photoIds.filter((id) => !photos.has(id));
  if (missing.length) throw new Error(`gallery photos not found in the database:\n  ${missing.join("\n  ")}`);

  const existing = new Set((await prisma.trek.findMany({ select: { slug: true } })).map((t) => t.slug));
  const toCreate = wanted.filter((t) => !existing.has(slugify(t.title)));
  for (const t of wanted.filter((t) => existing.has(slugify(t.title)))) {
    console.log(`SKIP    ${slugify(t.title)} — already in the database`);
  }

  for (const t of toCreate) {
    const f = analyse(t);
    console.log(
      `CREATE  ${slugify(t.title)}\n` +
        `        ${t.title} · ${f.days} days · from $${basePrice(f)} · ${buildGallery(f).length} photos · ` +
        `add-ons: ${buildAddons(f).map((a) => a.title).join(", ")}`,
    );
  }

  if (!toCreate.length) {
    console.log("\nNothing to create.");
    return;
  }
  if (!APPLY) {
    console.log(`\nDry run — ${toCreate.length} trek(s) would be created. Re-run with --apply.`);
    return;
  }

  const created = new Map<string, string>(); // slug -> id
  for (const [i, t] of toCreate.entries()) {
    const slug = slugify(t.title);
    const f = analyse(t);
    const price = basePrice(f);
    const meta = buildMeta(t, f);
    const firstDay = buildDays(t)[0];

    const trek = await prisma.trek.create({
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
        fixedDepartureDays: JSON.stringify([WEEKDAYS[i % WEEKDAYS.length]]),
        customStartDates: JSON.stringify([]),
        waypoints: JSON.stringify(buildWaypoints(t)),
        centerLat: firstDay.lat,
        centerLng: firstDay.lng,
        zoom: 8.5,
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
        pricingTiers: {
          create: pricingTiers(price, !f.narPhu).map(([groupSize, pricePerPerson]) => ({ groupSize, pricePerPerson })),
        },
        faqs: { create: buildFaqs(t, f) },
        galleryImages: {
          create: buildGallery(f).map((id) => {
            const photo = photos.get(id)!;
            return { imageId: id, alt: photo.alt, caption: photo.caption };
          }),
        },
      },
      select: { id: true },
    });
    created.set(slug, trek.id);
    console.log(`  created ${slug}`);
  }

  // Similar treks: the neighbours in the same group (two either side), once all ids exist.
  const ids = new Map(
    (await prisma.trek.findMany({ where: { slug: { in: ALL_NEW_TREKS.map((t) => slugify(t.title)) } }, select: { slug: true, id: true } })).map(
      (r) => [r.slug, r.id],
    ),
  );
  for (const t of toCreate) {
    const group = ALL_NEW_TREKS.filter((g) => g.group === t.group);
    const at = group.indexOf(t);
    const neighbours = [group[at - 2], group[at - 1], group[at + 1], group[at + 2]]
      .filter((g): g is TrekDef => !!g)
      .map((g) => ids.get(slugify(g.title)))
      .filter((id): id is string => !!id);
    await prisma.trek.update({ where: { id: created.get(slugify(t.title))! }, data: { similarTrekIds: JSON.stringify(neighbours) } });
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
