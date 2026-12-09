/**
 * Shared copy and page structure for the Kathmandu Valley tours: the lines
 * every page carries (pick-up, guide, entry fees, water, booking and dress
 * answers), the price ladders and the section layout. The layout follows the
 * Kathmandu activities and day hikes, so the three regions read alike.
 */
import { baseOf } from "../kathmandu-day-hikes/content";
import { sectionId } from "../new-treks/content";
import { m, p } from "../new-treks/types";
import type { TourDay, ValleyTour } from "./types";

export const labelled = (items: [string, string][]) =>
  `<ul>${items.map(([k, v]) => `<li><p><strong>${k}:</strong> ${v}</p></li>`).join("")}</ul><p></p>`;

export const list = (items: string[]) =>
  items.length <= 2 ? items.join(" and ") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
export const dayName = (t: ValleyTour) => cap(t.departureDay);
export const isDayTour = (t: ValleyTour) => t.days.length === 1;
export const booksHotels = (t: ValleyTour) => t.days.some((d) => d.stay !== null);

// ── Prices ──────────────────────────────────────────────────────────────────

/**
 * Per-person price ladders by group size, before entry fees: a private vehicle,
 * a licensed guide and lunch, shared by the group. "half" is five or six hours
 * close to the city, "full" a whole day or a longer drive, "two" two full days.
 * They sit beside the day hikes' ladders ($120 solo down to $75 for a full day).
 * PLACEHOLDERS awaiting the company's own rates.
 */
const LADDER = {
  half: [["1-1", 85], ["2-5", 65], ["6-15", 55], ["16-100", 50]],
  full: [["1-1", 115], ["2-5", 85], ["6-15", 70], ["16-100", 65]],
  two: [["1-1", 220], ["2-5", 165], ["6-15", 135], ["16-100", 125]],
} satisfies Record<string, [string, number][]>;

/** The ladder plus the tour's entry fees, rounded up to the next $5 so the figures stay tidy. */
export function priced(kind: keyof typeof LADDER, fees: ValleyTour["fees"]): [string, number][] {
  const fee = Math.ceil(fees.reduce((a, f) => a + f.usd, 0) / 5) * 5;
  return LADDER[kind].map(([band, usd]) => [band, usd + fee]);
}

/** The "from" price: the largest group's rate. */
export const basePrice = (t: ValleyTour) => Math.min(...t.pricing.map(([, usd]) => usd));

// ── Itinerary and map ───────────────────────────────────────────────────────

/** Where you sleep, as the foot of each day reads. */
function stayText(t: ValleyTour, d: TourDay, i: number) {
  if (d.stay) return d.stay;
  if (i === t.days.length - 1 && booksHotels(t)) return "Not included (drop at your hotel or the airport)";
  return `Your ${baseOf(t).city} hotel`;
}

export function buildDays(t: ValleyTour) {
  return t.days.map((d, i) => {
    const top = d.stops.reduce((a, s) => (s.elevation > a.elevation ? s : a));
    const last = d.stops.at(-1)!;
    return {
      dayNumber: i + 1,
      title: d.title,
      description: p(...d.paras) + `<p><em>Meals: ${d.meals} | Accommodation: ${stayText(t, d, i)}</em></p>`,
      elevation: m(top.elevation),
      accommodation: d.stay,
      placeDescription: last.placeDescription,
    };
  });
}

/** One pin per site in the order of the tour; multi-day tours number each pin by its day. */
export function buildWaypoints(t: ValleyTour) {
  const multi = !isDayTour(t);
  const pins: { lng: number; lat: number; label: string; description: string; dayNumber?: number }[] = [];
  t.days.forEach((d, i) => {
    for (const s of d.stops) {
      const prev = pins.at(-1);
      if (prev && prev.lat === s.lat && prev.lng === s.lng) continue;
      pins.push({ lng: s.lng, lat: s.lat, label: s.label ?? s.name, description: s.placeDescription, ...(multi ? { dayNumber: i + 1 } : {}) });
    }
  });
  return pins;
}

export function mapView(t: ValleyTour) {
  const pins = buildWaypoints(t);
  const lats = pins.map((w) => w.lat);
  const lngs = pins.map((w) => w.lng);
  const span = Math.max(Math.max(...lats) - Math.min(...lats), Math.max(...lngs) - Math.min(...lngs));
  return {
    centerLat: Number(((Math.min(...lats) + Math.max(...lats)) / 2).toFixed(5)),
    centerLng: Number(((Math.min(...lngs) + Math.max(...lngs)) / 2).toFixed(5)),
    zoom: span > 0.2 ? 10.5 : span > 0.1 ? 11 : span > 0.05 ? 12 : span > 0.02 ? 13 : 14,
  };
}

// ── Inclusions and exclusions ───────────────────────────────────────────────

function feeLine(t: ValleyTour): string {
  if (!t.fees.length)
    return "None of the places on this tour charges a fixed entry fee at present. If a local heritage fee is asked for on the day, your guide pays it.";
  return `Entry tickets for ${list(t.fees.map((f) => f.item))}, bought by your guide on the day.`;
}

export function buildInclusions(t: ValleyTour): string {
  const days = isDayTour(t) ? "the day" : `all ${t.days.length} days`;
  return labelled([
    ["Hotel Pick-up and Drop", `Pick-up from your hotel ${baseOf(t).pickupArea}, each morning, and drop back at the end of ${isDayTour(t) ? "the day" : "each day"}.`],
    ...t.inclusions,
    ["Tour Guide", `A government-licensed, English-speaking tour guide with you for ${days}, who explains the history and rituals of each site and handles the tickets and timings.`],
    ["Entry Fees", feeLine(t)],
    ["Drinking Water", "Purified water to refill your bottle, carried in the vehicle."],
  ]);
}

export function buildExclusions(t: ValleyTour): string {
  return labelled([
    ...t.exclusions,
    ["Drinks", "Soft drinks, bottled water you buy on the way, and alcohol."],
    ["Personal Expenses", "Souvenirs, temple offerings and donations, and camera or video fees that a few shrines charge on the spot."],
    ["Tips", "Tips for your guide and driver. They are not compulsory, but they are customary and appreciated."],
  ]);
}

// ── FAQs ────────────────────────────────────────────────────────────────────

export function buildFaqs(t: ValleyTour): { question: string; answer: string }[] {
  const fees = t.fees.length
    ? `Yes: ${list(t.fees.map((f) => f.item))}. ${t.fees.length > 1 ? "They are" : "It is"} in the price, and your guide buys ${t.fees.length > 1 ? "them" : "it"} on the day. Bring your passport or a copy, because SAARC and Chinese visitors pay different rates and the counters sometimes ask for proof.`
    : "None of the places on this tour charges a fixed entry fee at present. If a local heritage fee is asked for on the day, your guide pays it, so there is nothing extra to budget for.";
  // A tour that answers the fee question in its own words (Kirtipur, the villages) keeps only that answer.
  const asksFees = t.faqs.some((f) => /entry fee/i.test(f.question));
  return [
    ...t.faqs,
    ...(asksFees ? [] : [{ question: "Are the entry fees included?", answer: fees }]),
    {
      question: "Can I join on my own, or is it private?",
      answer: `Both. A group tour leaves every ${dayName(t)}, which solo travellers can join, and you can book it as a private tour for your own group on any other day. The price per person falls as the group grows.`,
    },
    {
      question: "What should I wear?",
      answer:
        "Clothes that cover your shoulders and knees, which every temple and monastery expects, and shoes that slip on and off easily, because you take them off at many shrines. Some Hindu temples do not allow leather inside, so a canvas belt or bag saves trouble. Add a hat and sunscreen, and a light rain jacket from June to September.",
    },
  ];
}

// ── Page structure ──────────────────────────────────────────────────────────

type Section = { heading: string; content: string };

function sections(t: ValleyTour): { highlights: Section; glance: Section | null; facts: Section; later: Section[] } {
  return {
    highlights: { heading: "Trip Highlights", content: labelled(t.highlights) },
    glance: t.schedule
      ? {
          heading: "The Day at a Glance",
          content:
            p("Timings are a guide; traffic, crowds and the length of your stops move them on the day.") +
            `<ul>${t.schedule.map(([time, s]) => `<li><p><strong>${time}:</strong> ${s}</p></li>`).join("")}</ul>`,
        }
      : null,
    facts: { heading: "Tour Facts", content: labelled(t.facts) },
    later: t.sections.map((s) => ({ heading: s.heading, content: p(...s.paras) })),
  };
}

export function buildCustomSections(t: ValleyTour) {
  const s = sections(t);
  return [s.highlights, ...(s.glance ? [s.glance] : []), s.facts, ...s.later].map((x, i) => ({
    id: sectionId(t.slug, i),
    type: "custom",
    visible: false,
    label: "Custom Section",
    data: { heading: x.heading, content: x.content },
  }));
}

export function buildSectionOrder(t: ValleyTour): string[] {
  const ids = buildCustomSections(t).map((s) => s.id);
  const glance = t.schedule ? [ids[1]] : [];
  const rest = ids.slice(glance.length + 1);
  return [
    "details",
    "seo",
    "overview",
    ids[0], // Trip Highlights
    "itinerary",
    ...glance, // The Day at a Glance
    "inEx",
    "map",
    rest[0], // Tour Facts
    "pricing",
    "addons",
    ...rest.slice(1),
    "faqs",
    "gallery",
    "fixedDepartures",
    "similarTreks",
  ];
}

export function buildSectionData(t: ValleyTour) {
  const covers = booksHotels(t)
    ? "The price covers your hotels, transport, guide, entry fees and the meals listed. Drinks, tips and anything personal are extra."
    : "The price covers your transport, guide, entry fees and lunch. Drinks, tips and anything personal are extra.";
  return {
    itinerary: { heading: "Itinerary", description: t.sectionText.itinerary },
    inEx: { heading: "Inclusions & Exclusions", description: covers },
    pricing: {
      heading: "Pricing",
      description: "Per-person pricing by group size for the services listed in the inclusions, with no hidden charges.",
    },
    addons: { heading: "Add-ons", description: "Optional extras you can add to this tour at an additional cost." },
    faqs: { heading: "Frequently Asked Questions", description: `Quick answers to common questions about the ${t.title}.` },
    gallery: { heading: "Gallery", description: `Photos from the ${t.title}.` },
    map: { heading: "Map", description: t.sectionText.map },
    fixedDepartures: {
      heading: "Fix Departure",
      description: "A group tour leaves every week on the day shown. Choose custom dates for a private tour on any other day.",
    },
  };
}
