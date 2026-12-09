/**
 * Copy shared by every Kathmandu day hike: prices, inclusions, exclusions,
 * add-ons, the generated detail sections, the shared FAQs and SEO.
 *
 * Everything here is built from a hike's definition plus its measured route
 * (./routes/<slug>.json), so figures such as distance and ascent are the same
 * wherever they appear on the page.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { sectionId } from "../new-treks/content";
import { m, p } from "../new-treks/types";
import { type BaseCity, KATHMANDU } from "../shared/base-city";
import type { RouteFile } from "./trace";
import type { DayHike } from "./types";

export const CATEGORY_SLUG = "hiking";
export const REGION = { name: "Day Hike Around Kathmandu", slug: "day-hike-around-kathmandu" };
export const MAX_GROUP_SIZE = 20;

/** The city a hike runs from. */
export const baseOf = (h: { base?: BaseCity }): BaseCity => h.base ?? KATHMANDU;

const HERE = dirname(fileURLToPath(import.meta.url));

export function loadRoute(h: DayHike): RouteFile {
  try {
    return JSON.parse(readFileSync(join(HERE, "routes", `${h.slug}.json`), "utf8"));
  } catch {
    throw new Error(`${h.slug}: no route file — run scripts/kathmandu-day-hikes/build-routes.mts first`);
  }
}

// ── Facts ───────────────────────────────────────────────────────────────────

export type Facts = {
  start: DayHike["stops"][number];
  finish: DayHike["stops"][number];
  high: DayHike["stops"][number];
  loop: boolean;
  km: number;
  ascent: number;
  descent: number;
  feeUsd: number;
  hours: string;
  pickup: string;
  backAt: string;
};

const sameSpot = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) =>
  Math.abs(a.lat - b.lat) < 0.002 && Math.abs(a.lng - b.lng) < 0.002;

/** "5.5" → "5½", "6" → "6" */
const half = (n: number) => (Number.isInteger(n) ? String(n) : `${Math.floor(n)}½`);

export function facts(h: DayHike): Facts {
  const r = loadRoute(h);
  const start = h.stops[0];
  const finish = h.stops.at(-1)!;
  return {
    start,
    finish,
    high: h.stops[h.high],
    loop: sameSpot(start, finish),
    km: r.distanceKm,
    ascent: r.ascentM,
    descent: r.descentM,
    feeUsd: h.fees.reduce((a, f) => a + f.usd, 0),
    hours: h.walkHours[0] === h.walkHours[1] ? half(h.walkHours[0]) : `${half(h.walkHours[0])} to ${half(h.walkHours[1])}`,
    pickup: h.schedule[0][0],
    backAt: h.schedule.at(-1)![0],
  };
}

/** Distance as said on the page: whole kilometres above 10, halves below. */
export const kmText = (km: number) => (km >= 10 ? `${Math.round(km)} km` : `${Math.round(km * 2) / 2} km`);
/** Ascent as said on the page, to the nearest 50 m. */
export const roundM = (n: number) => m(Math.max(50, Math.round(n / 50) * 50));

/** "about 900 m up and 900 m down", or one side alone when the other is ridden (cable car, jeep). */
export function climbSentence(up: number, down: number) {
  if (down < 25) return `In total you climb ${roundM(up)}; there is no descent on foot.`;
  if (up < 25) return `There is almost no climbing, and about ${roundM(down)} of descent.`;
  return `In total you climb about ${roundM(up)} and descend about ${roundM(down)}.`;
}

export function climbText(up: number, down: number) {
  if (down < 25) return `about ${roundM(up)} up, with no descent on foot`;
  if (up < 25) return `about ${roundM(down)} down, with no climbing`;
  return `about ${roundM(up)} up and ${roundM(down)} down`;
}

// ── Prices ──────────────────────────────────────────────────────────────────

/**
 * Per-person price ladders by group size, before entry fees. "standard"
 * matches the Phulchoki Hill Day Hike, the existing page in this region
 * ($120 solo down to $75 in a large group); the others are scaled from it.
 * PLACEHOLDERS awaiting the company's own rates.
 */
const LADDER: Record<DayHike["priceClass"], [string, number][]> = {
  short: [["1-1", 95], ["2-5", 75], ["6-15", 65], ["16-100", 60]],
  standard: [["1-1", 120], ["2-5", 95], ["6-15", 80], ["16-100", 75]],
  long: [["1-1", 150], ["2-5", 115], ["6-15", 95], ["16-100", 85]],
};

/** Fees are added per person, rounded up to the next $5 so the ladder stays tidy. */
export function pricingTiers(h: DayHike): [string, number][] {
  const fee = Math.ceil(h.fees.reduce((a, f) => a + f.usd, 0) / 5) * 5;
  return LADDER[h.priceClass].map(([band, usd]) => [band, usd + fee]);
}

/** The "from" price: the largest group's rate. */
export const basePrice = (h: DayHike) => Math.min(...pricingTiers(h).map(([, usd]) => usd));

// ── Inclusions and exclusions ───────────────────────────────────────────────

export const labelled = (items: [string, string][]) =>
  `<ul>${items.map(([k, v]) => `<li><p><strong>${k}:</strong> ${v}</p></li>`).join("")}</ul><p></p>`;

export const list = (items: string[]) =>
  items.length <= 2 ? items.join(" and ") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
export const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
/** 40 → "40 minutes'", 60 → "an hour's", 165 → "2¾ hours'" */
export function driveText(min: number) {
  if (min < 60) return `${min} minutes'`;
  if (min === 60) return "an hour's";
  const q = Math.round((min / 60) * 4) / 4;
  const whole = Math.floor(q);
  const frac = ["", "¼", "½", "¾"][Math.round((q - whole) * 4)];
  return `${whole}${frac} hours'`;
}
/** A place as named in the facts: its map label, unless that already carries brackets. */
export const placeName = (s: { name: string; label?: string }) => (s.label && !s.label.includes("(") ? s.label : s.name);

export function buildInclusions(h: DayHike, f: Facts): string {
  const drive = f.loop
    ? `Private car, jeep or van from your hotel to ${f.start.name} and back, with the vehicle waiting at the trailhead.`
    : `Private car, jeep or van from your hotel to ${h.driveOut.to ?? `the trailhead at ${f.start.name}`}, and from ${h.driveBack.from ?? f.finish.name} back to your hotel at the end of the walk.`;
  const items: [string, string][] = [
    ["Hotel Pick-up and Drop", `Pick-up from your hotel ${baseOf(h).pickupArea}, and drop back at the end of the day.`],
    ["Transport", h.transport ? `${drive} ${h.transport}` : drive],
    ["Hiking Guide", "A government-licensed, English-speaking hiking guide who knows this trail, with their wages, insurance, food and transport covered."],
    [
      "Entry Fees and Tickets",
      h.fees.length
        ? `${cap(list(h.fees.map((x) => x.item)))}, paid by your guide on the day.`
        : "None are needed on this trail, so there is nothing extra to pay at the start.",
    ],
    ...(h.breakfast ? ([["Breakfast", h.breakfast]] as [string, string][]) : []),
    ["Lunch", "Lunch at a local restaurant, teahouse or homestay on the route, with tea or coffee."],
    ["Water and Fruit", "Purified drinking water to refill your bottle, and seasonal fruit and snacks for the trail."],
    ["First Aid", "A first-aid kit carried by your guide, who is trained to use it."],
    ["Gift and Souvenir", "A small gift from Big Sky Treks to remember the day."],
  ];
  return labelled(items);
}

export function buildExclusions(h: DayHike): string {
  const items: [string, string][] = [
    ["Other Meals", h.breakfast ? "Dinner, and any food beyond the breakfast and lunch named in the inclusions." : "Breakfast and dinner, and any food beyond the lunch named in the inclusions."],
    ["Drinks", "Soft drinks, bottled water you buy on the way, and alcohol."],
    ["Accommodation", `Hotel nights in ${baseOf(h).city} before or after the hike. We can book them on request.`],
    ["Travel Insurance", "Travel insurance that covers hiking. It is not compulsory for a day hike, but we recommend it."],
    ["Personal Gear", "Walking shoes, clothing, daypack, rain jacket and personal medicines."],
    ["Donations", "Offerings and donations at temples, monasteries and nunneries, which are up to you."],
    ["Tips", "Tips for your guide and driver. They are not compulsory, but they are customary and appreciated."],
  ];
  return labelled(items);
}

// ── Add-ons ─────────────────────────────────────────────────────────────────

export type Addon = { title: string; description: string; unit: string; pricePerUnit: number };

export const SHARED_ADDONS: Addon[] = [
  { title: "Porter for the Day", description: "A porter to carry spare clothes, a child's gear or camera equipment, so you walk with just a water bottle.", unit: "porter", pricePerUnit: 25 },
  { title: "Second Guide", description: "A second guide so a mixed group can walk at two paces, or split for a shorter and a longer finish.", unit: "guide", pricePerUnit: 35 },
];

export const buildAddons = (h: DayHike): Addon[] => [...(h.addons ?? []), ...SHARED_ADDONS];

// ── Detail sections ─────────────────────────────────────────────────────────

export const DIFFICULTY_TEXT: Record<DayHike["difficulty"], string> = {
  easy: "It is an easy hike that suits anyone who walks regularly, including families with children of eight or older and older walkers who are steady on steps. No trekking experience is needed.",
  moderate:
    "It is a moderate hike: no technical ground, but a full day on your feet with some long climbs and descents. Anyone who walks or exercises regularly will enjoy it, and children of ten or older who like walking usually manage well.",
  challenging:
    "It is a challenging day hike, with a lot of steep climbing, so it suits fit walkers who are used to hills. It is good training before a Himalayan trek, and your guide sets a pace that leaves time to turn back if the group needs to.",
};

function factsSection(h: DayHike, f: Facts): [string, string][] {
  const fee = h.fees.length ? cap(list(h.fees.map((x) => x.item))) + " (included)" : "None needed";
  const rows: [string, string][] = [
    ["Start", `${placeName(f.start)} (${m(f.start.elevation)}), ${driveText(h.driveOut.minutes)} drive from ${baseOf(h).hub}${h.driveOut.note ? ` ${h.driveOut.note}` : ""}`],
    ["Finish", f.loop ? `Back at ${f.finish.name}` : `${placeName(f.finish)} (${m(f.finish.elevation)}), ${driveText(h.driveBack.minutes)} drive back to ${baseOf(h).hub}${h.driveBack.note ? ` ${h.driveBack.note}` : ""}`],
    ["Highest Point", `${placeName(f.high)} (${m(f.high.elevation)})`],
    ["Distance on Foot", `About ${kmText(f.km)}`],
    ["Ascent and Descent", climbText(f.ascent, f.descent).replace(/^a/, "A")],
    ["Walking Time", `${f.hours} hours, plus stops and lunch`],
    ["Door to Door", `${f.pickup} pick-up, back at your hotel around ${f.backAt}`],
    ["Difficulty", h.difficulty[0].toUpperCase() + h.difficulty.slice(1)],
    ["Entry Fees and Tickets", fee],
    ["Group Departure", `Every ${h.departureDay[0].toUpperCase()}${h.departureDay.slice(1)}, or any day as a private hike`],
  ];
  return rows;
}

/** The Kathmandu season paragraph; each hike uses its own base city's. */
export const SEASON_SHARED = KATHMANDU.season;

function packingList(h: DayHike, f: Facts): string {
  const high = f.high.elevation >= 2300;
  const early = /^(4|5):/.test(f.pickup);
  const sacred = /temple|monastery|gompa|gumba|stupa|nunnery/i.test(h.paras.join(" "));
  const items: [string, string][] = [
    ["Footwear", "Walking shoes or light boots with a good grip, already worn in; the trail has dirt, stone steps and loose gravel."],
    [
      "Clothing",
      `Light, quick-drying layers, with a fleece or warm jacket for ${early ? "the cold pre-dawn start and " : ""}${high ? "the summit, which is several degrees colder than the city" : "the morning and any breeze on the ridge"}.`,
    ],
    ["Rain and Sun", "A rain jacket from June to September, and all year a sun hat, sunglasses and sunscreen — the sun is strong at this height."],
    ["Daypack", "A 15–25 litre daypack with a refillable water bottle of at least one litre, plus any snacks you like."],
    ["Personal Items", "Your own medicines, blister plasters, hand sanitiser, tissues, and some cash in small notes for drinks and donations."],
    ["Camera", "A camera or phone with a charged power bank — there is nowhere to charge on the trail."],
  ];
  if (sacred) items.push(["Respect", "Clothes that cover shoulders and knees for the temples and monasteries, and socks you can wear when you take your shoes off."]);
  if (/forest/i.test(h.trail + h.paras.join(" "))) items.push(["Monsoon Extras", "Leech socks or long socks tucked over trousers, and insect repellent, if you hike between June and September."]);
  return labelled(items);
}

function scheduleList(h: DayHike): string {
  return `<ul>${h.schedule.map(([t, s]) => `<li><p><strong>${t}:</strong> ${s}</p></li>`).join("")}</ul>`;
}

export type Section = { heading: string; content: string };

export function buildSections(h: DayHike, f: Facts): { highlights: Section; afterItinerary: Section; afterMap: Section; later: Section[] } {
  return {
    highlights: { heading: "Trip Highlights", content: labelled(h.highlights) },
    afterItinerary: { heading: "The Day at a Glance", content: p("Timings are a guide; your guide adjusts them to the group's pace and the weather.") + scheduleList(h) },
    afterMap: { heading: "Trail Facts", content: labelled(factsSection(h, f)) },
    later: [
      { heading: "The Trail and Difficulty", content: p(h.trail, DIFFICULTY_TEXT[h.difficulty]) },
      { heading: "Best Time for This Hike", content: p(h.season, baseOf(h).season) },
      { heading: "What to Bring", content: p(`Pack light — you are back at your hotel the same evening. For the ${h.title}, bring:`) + packingList(h, f) },
    ],
  };
}

export function buildCustomSections(h: DayHike, f: Facts) {
  const s = buildSections(h, f);
  const all = [s.highlights, s.afterItinerary, s.afterMap, ...s.later];
  return all.map((x, i) => ({
    id: sectionId(h.slug, i),
    type: "custom",
    visible: false,
    label: "Custom Section",
    data: { heading: x.heading, content: x.content },
  }));
}

export function buildSectionOrder(h: DayHike, f: Facts): string[] {
  const ids = buildCustomSections(h, f).map((s) => s.id);
  return [
    "details",
    "seo",
    "overview",
    ids[0], // Trip Highlights
    "itinerary",
    ids[1], // The Day at a Glance
    "inEx",
    "map",
    ids[2], // Trail Facts
    "pricing",
    "addons",
    ...ids.slice(3),
    "faqs",
    "gallery",
    "fixedDepartures",
    "similarTreks",
  ];
}

export function buildSectionData(h: DayHike, f: Facts) {
  const route = f.loop
    ? `A loop from ${f.start.name} over ${f.high.name}`
    : `From ${f.start.name} to ${f.finish.name}${f.high !== f.start && f.high !== f.finish ? ` over ${f.high.name}` : ""}`;
  return {
    itinerary: {
      heading: "Itinerary",
      description: `${route}, with hotel pick-up and drop in ${baseOf(h).city} — about ${kmText(f.km)} and ${f.hours} hours on foot.`,
    },
    inEx: {
      heading: "Inclusions & Exclusions",
      description: "The price covers your transport, guide, entry fees and lunch. Drinks, tips and anything personal are extra.",
    },
    pricing: {
      heading: "Pricing",
      description: "Per-person pricing by group size for the services listed in the inclusions, with no hidden charges.",
    },
    addons: { heading: "Add-ons", description: "Optional extras you can add to this hike at an additional cost." },
    faqs: { heading: "Frequently Asked Questions", description: `Quick answers to common questions about the ${h.title}.` },
    gallery: { heading: "Gallery", description: `Photos from the trail and the places you pass on the ${h.title}.` },
    map: {
      heading: "Route Map",
      description: h.untraced
        ? `This trail is not fully mapped on OpenStreetMap, so the dashed line joins the stops as an estimate. Tap a numbered pin to see the stop.`
        : f.loop
          ? `The walking route traced on OpenStreetMap trails, a loop from ${f.start.name}. Tap a numbered pin to see the stop.`
          : `The walking route traced on OpenStreetMap trails, from ${f.start.name} to ${f.finish.name}. Tap a numbered pin to see the stop.`,
    },
    fixedDepartures: {
      heading: "Fix Departure",
      description: "A group hike leaves every week on the day shown. Choose custom dates for a private hike on any other day.",
    },
  };
}

// ── FAQs ────────────────────────────────────────────────────────────────────

export function buildFaqs(h: DayHike, f: Facts): { question: string; answer: string }[] {
  const day = h.departureDay[0].toUpperCase() + h.departureDay.slice(1);
  const shared = [
    {
      question: `How long is the ${h.title}?`,
      answer:
        `The walk is about ${kmText(f.km)} and takes ${f.hours} hours on foot, plus stops and lunch. ` +
        `With the drive out and back, you are picked up at ${f.pickup} and back at your hotel around ${f.backAt}.`,
    },
    {
      question: "How difficult is the hike?",
      answer: `It is graded ${h.difficulty}. ${climbSentence(f.ascent, f.descent)} ${DIFFICULTY_TEXT[h.difficulty]}`,
    },
    {
      question: "Do I need a permit or an entry ticket?",
      answer: h.fees.length
        ? `Yes: ${list(h.fees.map((x) => x.item))}. ${h.fees.length > 1 ? "They are" : "It is"} included in the price, and your guide buys ${h.fees.length > 1 ? "them" : "it"} on the day. Bring your passport or a copy, as the counters sometimes ask for it.`
        : "No. The route does not enter a national park or a ticketed heritage site, so there is nothing to pay at the start.",
    },
    {
      question: "What is included in the price?",
      answer:
        `Hotel pick-up and drop in ${baseOf(h).city}, private transport to the trailhead and back, a licensed English-speaking guide, ` +
        (h.fees.length ? "the entry fees, " : "") +
        "lunch, drinking water and fruit. Drinks, tips and personal gear are not included.",
    },
    {
      question: "Can I join on my own, or is it private?",
      answer: `Both. A group hike leaves every ${day}, which solo travellers can join, and you can book a private hike for your own group on any day. The price per person falls as the group grows.`,
    },
    {
      question: "What happens if the weather is bad?",
      answer:
        "Light rain does not stop the hike, but your guide may shorten the route or turn back in heavy rain, thick cloud or when trails are slippery. If we cancel before setting out because of the weather, you can move to another day or get a full refund.",
    },
    {
      question: "Is the hike suitable for children?",
      answer:
        h.difficulty === "easy"
          ? "Yes. Children of about eight and older who are used to walking enjoy it, and the guide can shorten the day if small legs get tired. Let us know their ages when you book."
          : h.difficulty === "moderate"
            ? "Children of about ten and older who walk regularly usually manage it well. Younger children can join with a porter (see the add-ons), and we can suggest a shorter hike if you prefer."
            : "It is a long, steep day, so we recommend it for teenagers who hike regularly rather than younger children. For a family day out, ask us about an easier hike in the valley.",
    },
  ];
  return [...shared, ...h.faqs];
}

// ── SEO ─────────────────────────────────────────────────────────────────────

export function buildKeywords(h: DayHike): string {
  const base = h.title.replace(/ Day Hike$/, "");
  const all = [
    ...h.meta.keywords,
    h.title,
    `${base} hike`,
    `${base} hiking`,
    `${h.title} from ${baseOf(h).city}`,
    `day hike around ${baseOf(h).city}`,
    `${baseOf(h).city} day hiking`,
    `hiking near ${baseOf(h).city}`,
    `${baseOf(h).valley} hike`,
  ];
  return [...new Set(all.map((k) => k.trim()))].join(",");
}

export const buildTags = (h: DayHike) => ["Day Hike", baseOf(h).valley, h.difficulty[0].toUpperCase() + h.difficulty.slice(1)].join(",");
