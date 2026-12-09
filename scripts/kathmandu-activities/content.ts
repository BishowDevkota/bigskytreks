/**
 * Shared copy and page structure for the Kathmandu activities: the lines every
 * page carries (pick-up, guide, first aid, booking and weather answers) and the
 * section layout, which follows the day hikes so the two read alike.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { baseOf } from "../kathmandu-day-hikes/content";
import type { RouteFile } from "../kathmandu-day-hikes/trace";
import { sectionId } from "../new-treks/content";
import { p } from "../new-treks/types";
import type { Activity } from "./types";

const HERE = dirname(fileURLToPath(import.meta.url));

export const routePath = (slug: string) => join(HERE, "routes", `${slug}.json`);

export function loadRoute(a: Activity): RouteFile | null {
  if (!a.hasRoute) return null;
  const file = routePath(a.slug);
  if (!existsSync(file)) throw new Error(`${a.slug}: no route file — run scripts/kathmandu-activities/build-routes.mts first`);
  return JSON.parse(readFileSync(file, "utf8"));
}

export const labelled = (items: [string, string][]) =>
  `<ul>${items.map(([k, v]) => `<li><p><strong>${k}:</strong> ${v}</p></li>`).join("")}</ul><p></p>`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
export const dayName = (a: Activity) => cap(a.departureDay);

// ── Inclusions and exclusions ───────────────────────────────────────────────

export function buildInclusions(a: Activity): string {
  return labelled([
    ["Hotel Pick-up and Drop", `Pick-up from your hotel ${baseOf(a).pickupArea}, and drop back at the end of the day.`],
    ...a.inclusions,
    a.guide ?? ["Big Sky Treks Guide", "An English-speaking guide who is with you all day and handles the tickets, timings and arrangements, with their wages, insurance, food and transport covered."],
    ["Water and Fruit", "Purified drinking water to refill your bottle, and seasonal fruit and snacks in the vehicle."],
    ["First Aid", "A first-aid kit carried by your guide, alongside the operator's own safety team and equipment."],
  ]);
}

export function buildExclusions(a: Activity): string {
  return labelled([
    ...a.exclusions,
    ["Drinks", "Soft drinks, bottled water you buy on the way, and alcohol."],
    ["Accommodation", `Hotel nights in ${baseOf(a).city} before or after the day. We can book them on request.`],
    ["Tips", "Tips for your guide, driver and the operator's crew. They are not compulsory, but they are customary and appreciated."],
  ]);
}

// ── FAQs ────────────────────────────────────────────────────────────────────

export function buildFaqs(a: Activity): { question: string; answer: string }[] {
  return [
    ...a.faqs,
    {
      question: "Can I join on my own, or is it private?",
      answer: `Both. A group leaves every ${dayName(a)}, which solo travellers can join, and you can book a private trip for your own group on any other day the operator is running. The price per person falls as the group grows.`,
    },
    {
      question: "What happens if the weather is bad?",
      answer:
        "The operator decides on the day whether it is safe to run, and their call is final. If the day is cancelled before you set out because of the weather, you can move to another day or get a full refund.",
    },
  ];
}

// ── Page structure ──────────────────────────────────────────────────────────

type Section = { heading: string; content: string };

function sections(a: Activity): { highlights: Section; glance: Section; facts: Section; later: Section[] } {
  return {
    highlights: { heading: "Trip Highlights", content: labelled(a.highlights) },
    glance: {
      heading: "The Day at a Glance",
      content:
        p("Timings are a guide; traffic, the operator's schedule and the weather move them on the day.") +
        `<ul>${a.schedule.map(([t, s]) => `<li><p><strong>${t}:</strong> ${s}</p></li>`).join("")}</ul>`,
    },
    facts: { heading: "Activity Facts", content: labelled(a.facts) },
    later: a.sections.map((s) => ({ heading: s.heading, content: p(...s.paras) })),
  };
}

export function buildCustomSections(a: Activity) {
  const s = sections(a);
  return [s.highlights, s.glance, s.facts, ...s.later].map((x, i) => ({
    id: sectionId(a.slug, i),
    type: "custom",
    visible: false,
    label: "Custom Section",
    data: { heading: x.heading, content: x.content },
  }));
}

export function buildSectionOrder(a: Activity): string[] {
  const ids = buildCustomSections(a).map((s) => s.id);
  return [
    "details",
    "seo",
    "overview",
    ids[0], // Trip Highlights
    "itinerary",
    ids[1], // The Day at a Glance
    "inEx",
    "map",
    ids[2], // Activity Facts
    "pricing",
    "addons",
    ...ids.slice(3),
    "faqs",
    "gallery",
    "fixedDepartures",
    "similarTreks",
  ];
}

export function buildSectionData(a: Activity) {
  return {
    itinerary: { heading: "Itinerary", description: a.sectionText.itinerary },
    inEx: {
      heading: "Inclusions & Exclusions",
      description: "The price covers your transport, guide, the activity itself with its safety equipment, and lunch. Drinks, tips and anything personal are extra.",
    },
    pricing: {
      heading: "Pricing",
      description: "Per-person pricing by group size for the services listed in the inclusions, with no hidden charges.",
    },
    addons: { heading: "Add-ons", description: "Optional extras you can add to this activity at an additional cost." },
    faqs: { heading: "Frequently Asked Questions", description: `Quick answers to common questions about ${a.title}.` },
    gallery: { heading: "Gallery", description: `Photos from ${a.title}.` },
    map: { heading: "Map", description: a.sectionText.map },
    fixedDepartures: {
      heading: "Fix Departure",
      description: "A group leaves every week on the day shown. Choose custom dates for a private trip on any other day.",
    },
  };
}
