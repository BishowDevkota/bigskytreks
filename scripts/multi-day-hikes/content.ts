/**
 * Copy shared by every overnight hike: prices, inclusions, exclusions,
 * add-ons, the generated sections, the shared FAQs and SEO. Built from a
 * hike's definition plus each day's measured route (./routes/<slug>-<day>.json).
 * Wording scales with the number of days, so a two-day page reads "both days"
 * and a three-day page "all three days".
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { sectionId } from "../new-treks/content";
import { m, p } from "../new-treks/types";
import type { RouteFile } from "../kathmandu-day-hikes/trace";
import { baseOf, cap, climbSentence, climbText, DIFFICULTY_TEXT, driveText, kmText, labelled, list, placeName } from "../kathmandu-day-hikes/content";
import type { HikeSet, Leg, MultiDayHike, Stay } from "./types";

export const CATEGORY_SLUG = "hiking";
export const MAX_GROUP_SIZE = 16;

const HERE = dirname(fileURLToPath(import.meta.url));
export const routePath = (slug: string, day: number) => join(HERE, "routes", `${slug}-${day}.json`);

export function loadRoute(slug: string, day: number): RouteFile {
  try {
    return JSON.parse(readFileSync(routePath(slug, day), "utf8"));
  } catch {
    throw new Error(`${slug}: no route file for day ${day} — run scripts/multi-day-hikes/build-routes.mts first`);
  }
}

const NUM = ["zero", "one", "two", "three", "four", "five"];
/** 2 → "both days", 3 → "all three days" */
const allDays = (n: number) => (n === 2 ? "both days" : `all ${NUM[n]} days`);
/** 1 → "one night", 2 → "two nights" */
const nightsText = (n: number) => `${NUM[n]} night${n === 1 ? "" : "s"}`;
const has = (h: MultiDayHike, c: Stay["class"]) => h.stays.some((s) => s.class === c);

// ── Facts ───────────────────────────────────────────────────────────────────

const half = (n: number) => (Number.isInteger(n) ? String(n) : `${Math.floor(n)}½`);
const hoursText = ([a, b]: [number, number]) => (a === b ? half(a) : `${half(a)} to ${half(b)}`);

export type DayFacts = { km: number; ascent: number; descent: number; hours: string; high: Leg["stops"][number]; untraced: boolean };
export type Facts = {
  days: DayFacts[];
  start: Leg["stops"][number];
  finish: Leg["stops"][number];
  high: Leg["stops"][number];
  km: number;
  ascent: number;
  descent: number;
  pickup: string;
  backAt: string;
  anyUntraced: boolean;
};

export function facts(h: MultiDayHike): Facts {
  const days = h.days.map((leg, i): DayFacts => {
    const r = loadRoute(h.slug, i + 1);
    return { km: r.distanceKm, ascent: r.ascentM, descent: r.descentM, hours: hoursText(leg.walkHours), high: leg.stops[leg.high], untraced: !!leg.untraced };
  });
  const high = days.reduce((best, d) => (d.high.elevation > best.elevation ? d.high : best), days[0].high);
  return {
    days,
    start: h.days[0].stops[0],
    finish: h.days.at(-1)!.stops.at(-1)!,
    high,
    km: Math.round(days.reduce((a, d) => a + d.km, 0) * 10) / 10,
    ascent: days.reduce((a, d) => a + d.ascent, 0),
    descent: days.reduce((a, d) => a + d.descent, 0),
    pickup: h.days[0].schedule[0][0],
    backAt: h.days.at(-1)!.schedule.at(-1)![0],
    anyUntraced: days.some((d) => d.untraced),
  };
}

// ── Prices ──────────────────────────────────────────────────────────────────

/**
 * Per-person price by group size = a rate per day (guide, transport, lunch)
 * plus a rate for each night by its kind (room, dinner, breakfast; a camp
 * adds tents and crew). PLACEHOLDERS, calibrated so a two-day lodge trip is
 * $220–125 and a two-day hotel trip $250–145.
 */
const BANDS = ["1-1", "2-5", "6-15", "16-100"];
const DAY_RATE = [85, 65, 55, 50];
const NIGHT_RATE: Record<Stay["class"], number[]> = {
  lodge: [50, 35, 30, 25],
  hotel: [80, 55, 50, 45],
  camp: [90, 65, 55, 50],
};

export function pricingTiers(h: MultiDayHike): [string, number][] {
  const fee = Math.ceil(h.fees.reduce((a, f) => a + f.usd, 0) / 5) * 5;
  return BANDS.map((band, i) => [band, DAY_RATE[i] * h.days.length + h.stays.reduce((a, s) => a + NIGHT_RATE[s.class][i], 0) + (h.transportSurcharge?.[i] ?? 0) + fee]);
}

export const basePrice = (h: MultiDayHike) => Math.min(...pricingTiers(h).map(([, usd]) => usd));

// ── Inclusions, exclusions, add-ons ─────────────────────────────────────────

const accommodationText = (h: MultiDayHike) =>
  h.stays.length === 1 ? h.stays[0].description : h.stays.map((s, i) => `Night ${i + 1}: ${s.description}`).join(" ");

function mealsText(n: number) {
  if (n === 2) return "Lunch and dinner on day 1, and breakfast and lunch on day 2, with tea or coffee.";
  const nights = Array.from({ length: n - 1 }, (_, i) => i + 1);
  return `Lunch every day, dinner on days ${list(nights.map(String))}, and breakfast on days ${list(nights.map((d) => String(d + 1)))}, with tea or coffee.`;
}

export function buildInclusions(h: MultiDayHike, f: Facts): string {
  const n = h.days.length;
  const drive = `Private car, jeep or van from your hotel to ${h.driveOut.to ?? `the trailhead at ${f.start.name}`} on day 1, and from ${h.driveBack.from ?? f.finish.name} back to your hotel on day ${n}.`;
  const camps = h.stays.filter((s) => s.class === "camp").length;
  const items: [string, string][] = [
    ["Hotel Pick-up and Drop", `Pick-up from your hotel ${baseOf(h).pickupArea}, and drop back at the end of day ${n}.`],
    ["Transport", h.transport ? `${drive} ${h.transport}` : drive],
    ["Hiking Guide", `A government-licensed, English-speaking hiking guide for ${allDays(n)}, with their wages, insurance, food, room and transport covered.`],
    ["Accommodation", accommodationText(h)],
    ...(camps
      ? ([["Camping Gear and Crew", `Two-person tents, sleeping mats, a dining tent and a camp crew who carry the camp, set it up and cook on the ${camps === 1 ? "camping night" : "camping nights"}.`]] as [string, string][])
      : []),
    ["Meals", mealsText(n)],
    [
      "Entry Fees and Tickets",
      h.fees.length ? `${cap(list(h.fees.map((x) => x.item)))}, paid by your guide on the day.` : "None are needed on this route, so there is nothing extra to pay on the way.",
    ],
    ["Water and Fruit", "Purified drinking water to refill your bottle, and seasonal fruit and snacks for the trail."],
    ["First Aid", "A first-aid kit carried by your guide, who is trained to use it."],
    ["Gift and Souvenir", "A small gift from Big Sky Treks to remember the trip."],
  ];
  return labelled(items);
}

export function buildExclusions(h: MultiDayHike): string {
  const n = h.days.length;
  const lodge = has(h, "lodge");
  const hotel = has(h, "hotel");
  const camp = has(h, "camp");
  const extras = lodge && hotel
    ? "Hot showers, phone charging and Wi-Fi where a lodge or homestay charges for them, and hotel extras such as laundry and minibar."
    : lodge
      ? "Hot showers, phone charging and Wi-Fi where the lodge or homestay charges for them."
      : hotel
        ? "Hotel extras such as laundry, minibar and spa."
        : "Phone charging, which is limited in camp; bring a power bank.";
  const items: [string, string][] = [
    ["Other Meals", `Breakfast on day 1 and dinner on day ${n}, and any food beyond the meals named in the inclusions.`],
    ["Drinks", "Soft drinks, bottled water and alcohol, including at dinner."],
    [
      "Single Room",
      `${camp ? "Rooms and tents" : "Rooms"} are twin-share; ${camp ? "a room or tent" : "a room"} of your own costs extra (see the add-ons)${lodge ? ", and in small lodges and homestays may not always be available" : ""}.`,
    ],
    [lodge || hotel ? "Lodge Extras" : "Camp Extras", extras],
    ...(camp ? ([["Sleeping Bag", `A sleeping bag for ${h.stays.filter((x) => x.class === "camp").length > 1 ? "the nights" : "the night"} in camp — bring your own, or hire one from us (see the add-ons).`]] as [string, string][]) : []),
    [`${baseOf(h).city} Hotel`, `Hotel nights in ${baseOf(h).city} before or after the hike. We can book them, and your hotel can keep your main luggage while you are away.`],
    ["Travel Insurance", "Travel insurance that covers hiking, which we recommend."],
    ["Personal Gear", "Walking shoes, clothing, daypack, rain jacket, toiletries and personal medicines."],
    ["Donations and Tips", "Offerings at temples and monasteries, and tips for your guide and driver, which are customary and appreciated."],
  ];
  return labelled(items);
}

const SINGLE_RATE: Record<Stay["class"], number> = { lodge: 20, hotel: 40, camp: 15 };

export function buildAddons(h: MultiDayHike) {
  const n = h.days.length;
  const nights = h.stays.length;
  return [
    ...(h.addons ?? []),
    {
      title: "Single Room",
      description:
        nights === 1
          ? "A room of your own for the night instead of twin-share, where one is available."
          : `A ${has(h, "camp") ? "room or tent" : "room"} of your own for ${nights === 2 ? "both" : `all ${NUM[nights]}`} nights instead of twin-share, where one is available.`,
      unit: "person",
      pricePerUnit: h.stays.reduce((a, s) => a + SINGLE_RATE[s.class], 0),
    },
    ...(has(h, "camp") ? [{ title: "Sleeping Bag Hire", description: "A warm down sleeping bag for the night in camp, cleaned after every trip.", unit: "person", pricePerUnit: 10 }] : []),
    {
      title: `Porter for ${n === 2 ? "Both Days" : `All ${cap(NUM[n])} Days`}`,
      description: "A porter to carry your overnight bag, so you walk with just a daypack. One porter carries for two people.",
      unit: "porter",
      pricePerUnit: 20 * n + 5,
    },
    { title: "Second Guide", description: `A second guide for ${allDays(n)}, so a mixed group can walk at two paces.`, unit: "guide", pricePerUnit: 30 * n },
  ];
}

// ── Sections ────────────────────────────────────────────────────────────────

const dayLine = (d: DayFacts) => `about ${kmText(d.km)}${d.untraced ? " (estimated)" : ""} in ${d.hours} hours on foot (${climbText(d.ascent, d.descent)})`;

function factsRows(h: MultiDayHike, f: Facts): [string, string][] {
  const n = h.days.length;
  const nightRows: [string, string][] = h.stays.map((s, i) => [h.stays.length === 1 ? "Overnight" : `Night ${i + 1}`, `${s.name}, ${placeName(s.place)} (${m(s.place.elevation)})`]);
  return [
    ["Start", `${placeName(f.start)} (${m(f.start.elevation)}), ${driveText(h.driveOut.minutes)} drive from ${baseOf(h).hub}${h.driveOut.note ? ` ${h.driveOut.note}` : ""}`],
    ...nightRows,
    ["Finish", `${placeName(f.finish)} (${m(f.finish.elevation)}), ${driveText(h.driveBack.minutes)} drive back to ${baseOf(h).hub}${h.driveBack.note ? ` ${h.driveBack.note}` : ""}`],
    ["Highest Point", `${placeName(f.high)} (${m(f.high.elevation)})`],
    ...f.days.map((d, i): [string, string] => [`Day ${i + 1}`, cap(dayLine(d))]),
    ["Door to Door", `${f.pickup} pick-up on day 1, back at your hotel around ${f.backAt} on day ${n}`],
    ["Difficulty", cap(h.difficulty)],
    ["Entry Fees and Tickets", h.fees.length ? `${cap(list(h.fees.map((x) => x.item)))} (included)` : "None needed"],
    ["Group Departure", `Every ${cap(h.departureDay)}, or any day as a private trip`],
  ];
}

const scheduleList = (s: [string, string][]) => `<ul>${s.map(([t, x]) => `<li><p><strong>${t}:</strong> ${x}</p></li>`).join("")}</ul>`;

function packingList(h: MultiDayHike, f: Facts): string {
  const high = f.high.elevation >= 2000;
  const text = [...h.days.flatMap((d) => d.paras), h.trail].join(" ");
  const items: [string, string][] = [
    ["Footwear", "Walking shoes or light boots with a good grip, already worn in, and sandals or light shoes for the evening."],
    ["Clothing", `Light, quick-drying layers for walking, a change of clothes for the evening, and a warm fleece or down jacket — ${high ? "evenings and dawn on the rim are cold, often near freezing in winter" : "the evening and the early morning are cool"}.`],
    ["Rain and Sun", "A rain jacket from June to September, and all year a sun hat, sunglasses and sunscreen."],
    ["Daypack", `A 25–30 litre daypack for ${allDays(h.days.length)} (or a separate overnight bag if you book a porter), with a refillable water bottle of at least one litre.`],
    ["Overnight Kit", `Toiletries, a small quick-dry towel, a head torch for the evening and the walk to the sunrise point${has(h, "lodge") ? ", and a sleeping-bag liner if you like your own bedding in lodges" : ""}.`],
    ...(has(h, "camp") ? ([["Sleeping Bag", "A sleeping bag rated to about −5°C for the night in camp, or hire one from us."]] as [string, string][]) : []),
    ["Personal Items", "Your own medicines, blister plasters, hand sanitiser, tissues, and some cash in small notes for drinks, extras and donations."],
    ["Camera", "A camera or phone and a charged power bank; charging may be limited or cost extra at the lodge."],
  ];
  if (/temple|monastery|gompa|gumba|stupa|nunnery/i.test(text)) items.push(["Respect", "Clothes that cover shoulders and knees for the temples and monasteries."]);
  if (/forest/i.test(text)) items.push(["Monsoon Extras", "Leech socks or long socks tucked over trousers, and insect repellent, if you hike between June and September."]);
  return labelled(items);
}

export function buildSections(h: MultiDayHike, f: Facts) {
  const n = h.days.length;
  return {
    highlights: { heading: "Trip Highlights", content: labelled(h.highlights) },
    glance: {
      heading: `${cap(NUM[n])} Days at a Glance`,
      content:
        p("Timings are a guide; your guide adjusts them to the group's pace, the weather and the time of sunrise and sunset.") +
        h.days.map((d, i) => `<p><strong>Day ${i + 1}</strong></p>${scheduleList(d.schedule)}`).join(""),
    },
    facts: { heading: "Trail Facts", content: labelled(factsRows(h, f)) },
    later: [
      { heading: "The Trail and Difficulty", content: p(h.trail, DIFFICULTY_TEXT[h.difficulty]) },
      { heading: "Best Time for This Hike", content: p(h.season, baseOf(h).season) },
      { heading: "What to Bring", content: p(`You carry what you need for ${nightsText(h.stays.length)}. For the ${h.title}, bring:`) + packingList(h, f) },
    ],
  };
}

export function buildCustomSections(h: MultiDayHike, f: Facts) {
  const s = buildSections(h, f);
  return [s.highlights, s.glance, s.facts, ...s.later].map((x, i) => ({
    id: sectionId(h.slug, i),
    type: "custom",
    visible: false,
    label: "Custom Section",
    data: { heading: x.heading, content: x.content },
  }));
}

export function buildSectionOrder(h: MultiDayHike, f: Facts): string[] {
  const ids = buildCustomSections(h, f).map((s) => s.id);
  return ["details", "seo", "overview", ids[0], "itinerary", ids[1], "inEx", "map", ids[2], "pricing", "addons", ...ids.slice(3), "faqs", "gallery", "fixedDepartures", "similarTreks"];
}

function nightsPlaces(h: MultiDayHike) {
  const names = h.stays.map((s) => s.place.name);
  if (names.length === 1) return `a night in ${names[0]}`;
  if (new Set(names).size === 1) return `${nightsText(names.length)} in ${names[0]}`;
  return `nights in ${list(names)}`;
}

export function buildSectionData(h: MultiDayHike, f: Facts) {
  const n = h.days.length;
  const nights = h.stays.length;
  const rooms = nights === 1 ? "room for the night" : `${has(h, "camp") ? "rooms or tents" : "rooms"} for ${nights === 2 ? "both" : `all ${NUM[nights]}`} nights`;
  return {
    itinerary: {
      heading: "Itinerary",
      description: `${cap(NUM[n])} days on foot from ${f.start.name} to ${f.finish.name}, with ${nightsPlaces(h)} and hotel pick-up and drop in ${baseOf(h).city}.`,
    },
    inEx: {
      heading: "Inclusions & Exclusions",
      description: `The price covers your transport, guide, ${rooms}, meals on the trail and entry fees. Drinks, tips and anything personal are extra.`,
    },
    pricing: { heading: "Pricing", description: "Per-person pricing by group size for the services listed in the inclusions, with no hidden charges." },
    addons: { heading: "Add-ons", description: "Optional extras you can add to this hike at an additional cost." },
    faqs: { heading: "Frequently Asked Questions", description: `Quick answers to common questions about the ${h.title}.` },
    gallery: { heading: "Gallery", description: `Photos from the trail and the places you pass on the ${h.title}.` },
    map: {
      heading: "Route Map",
      description: f.anyUntraced
        ? "Part of this route is not fully mapped on OpenStreetMap, so the dashed line joins the stops as an estimate. Tap a numbered pin to see the stop."
        : `${n === 2 ? "Both days'" : `All ${NUM[n]} days'`} walking traced on OpenStreetMap trails. Tap a numbered pin to see the stop; the overnight ${nights === 1 ? "stop is" : "stops are"} marked.`,
    },
    fixedDepartures: {
      heading: "Fix Departure",
      description: "A group trip leaves every week on the day shown. Choose custom dates for a private trip on any other day.",
    },
  };
}

// ── FAQs ────────────────────────────────────────────────────────────────────

export function buildFaqs(h: MultiDayHike, f: Facts) {
  const n = h.days.length;
  const lines = f.days.map((d, i) => `${i === 0 ? "Day" : "day"} ${i + 1} is ${dayLine(d)}`).join("; ");
  const stayAnswer =
    h.stays.length === 1
      ? `${h.stays[0].description} Rooms are twin-share; a single room is available as an add-on where the ${h.stays[0].class === "hotel" ? "hotel" : "lodge"} has one.`
      : `${accommodationText(h)} ${has(h, "camp") ? "Rooms and tents" : "Rooms"} are twin-share; a single ${has(h, "camp") ? "room or tent" : "room"} is available as an add-on where one is free.`;
  const shared = [
    {
      question: `How long do we walk each day on the ${h.title}?`,
      answer: `${lines}. You are picked up at ${f.pickup} on day 1 and are back at your hotel around ${f.backAt} on day ${n}.`,
    },
    {
      question: "How difficult is the hike?",
      answer: `It is graded ${h.difficulty}. ${climbSentence(f.ascent, f.descent).replace("In total you", `Over the ${NUM[n]} days you`)} ${DIFFICULTY_TEXT[h.difficulty]}`,
    },
    { question: "Where do we stay overnight?", answer: stayAnswer },
    {
      question: "Do I need a permit or an entry ticket?",
      answer: h.fees.length
        ? `Yes: ${list(h.fees.map((x) => x.item))}. ${h.fees.length > 1 ? "They are" : "It is"} included in the price, and your guide buys ${h.fees.length > 1 ? "them" : "it"} on the way. Bring your passport or a copy.`
        : "No. The route does not enter a national park or a ticketed heritage site, so there is nothing to pay on the way.",
    },
    {
      question: "What should I do with my main luggage?",
      answer: `Leave it at your ${baseOf(h).city} hotel — almost every hotel stores luggage for guests who go hiking — and carry a daypack with what you need for ${nightsText(h.stays.length)}. Book a porter if you would rather not carry it.`,
    },
    {
      question: "Can I join on my own, or is it private?",
      answer: `Both. A group trip leaves every ${cap(h.departureDay)}, which solo travellers can join, and you can book a private trip for your own group on any day. The price per person falls as the group grows.`,
    },
    {
      question: "What happens if the weather is bad?",
      answer:
        "Light rain does not stop the hike, but your guide may shorten a day or change the route in heavy rain, thick cloud or when trails are slippery. If we cancel before setting out because of the weather, you can move to other dates or get a full refund.",
    },
  ];
  return [...shared, ...h.faqs];
}

// ── SEO ─────────────────────────────────────────────────────────────────────

export function buildKeywords(set: HikeSet, h: MultiDayHike): string {
  const base = h.title.replace(set.titleSuffix, "");
  return [...new Set([...h.meta.keywords, h.title, ...set.keywords(base)].map((k) => k.trim()))].join(",");
}

export const buildTags = (set: HikeSet, h: MultiDayHike) => [set.tag, baseOf(h).valley, cap(h.difficulty)].join(",");
