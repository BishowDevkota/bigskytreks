/**
 * Overnight hikes near Kathmandu, published on /hiking: the "One Night Two
 * Days" and "Two Nights Three Days" regions (see ./sets.ts). Each leaves a
 * Kathmandu hotel on the morning of day 1, spends one night per day after the
 * first in a lodge, hotel, homestay or tented camp, and is back at the hotel
 * on the evening of the last day.
 *
 * Places, photos and the route tracer are shared with ../kathmandu-day-hikes.
 */
import type { GalleryPhoto, Spot, Weekday } from "../kathmandu-day-hikes/types";

/** One day's walking. */
export type Leg = {
  /** Itinerary day title. Every "(1,234 m)" must follow a known place at that elevation. */
  title: string;
  /** Pins in walking order. Each day ends, and the next starts, at that night's stop. */
  stops: Spot[];
  /** Hidden routing points inserted after the stop with the given index. */
  nudges?: { after: number; lat: number; lng: number }[];
  /** For a trail OpenStreetMap does not map end to end (see the day-hike type). */
  untraced?: { km: number; ascentM: number; descentM: number };
  /**
   * Set when a drive links this day's walk to a night's stop — e.g. a pre-dawn
   * drive from the hotel to a sunrise point — so the walk need not start or end
   * at that stop.
   */
  transfer?: string;
  /** Index into `stops` of the day's highest point. */
  high: number;
  /** Hours on foot, not counting stops, as [low, high]. */
  walkHours: [number, number];
  /** Paragraphs of the day description (inline <strong> allowed). */
  paras: string[];
  /** The day at a glance: [time, what happens]. */
  schedule: [string, string][];
};

/** Where a night is spent. */
export type Stay = {
  place: Spot;
  /** As it reads after "Accommodation:", e.g. "Lodge in Chisapani". */
  name: string;
  /** One or two sentences for the inclusions and the FAQ. */
  description: string;
  /** Sets that night's share of the price; "camp" adds tents, mats and a camp crew. */
  class: "lodge" | "hotel" | "camp";
};

export type MultiDayHike = {
  /** The city it runs from; Kathmandu when unset. */
  base?: import("../shared/base-city").BaseCity;
  /** Exactly as the user listed it. */
  title: string;
  slug: string;
  /** The user's tagline for the trek; stored as the page subtitle (shown in the home-page hero carousel). */
  subtitle?: string;
  difficulty: "easy" | "moderate" | "challenging";
  /** One per night: `stays[i]` is the night after `days[i]`. */
  stays: Stay[];
  /** Entry fees and tickets included, US$ per person. */
  fees: { item: string; usd: number }[];
  /** Extra US$ per person by group band (1, 2–5, 6–15, 16+) for long jeep transfers, e.g. to Helambu. */
  transportSurcharge?: [number, number, number, number];
  departureDay: Weekday;
  driveOut: { minutes: number; note?: string; to?: string };
  driveBack: { minutes: number; note?: string; from?: string };
  /** Extra ways the vehicle is used, shown in the inclusions. */
  transport?: string;
  days: Leg[];
  overview: string[];
  highlights: [string, string][];
  trail: string;
  season: string;
  faqs: { question: string; answer: string }[];
  addons?: { title: string; description: string; unit: string; pricePerUnit: number }[];
  heroImage: string;
  gallery: GalleryPhoto[];
  similar: string[];
  meta: { title: string; description: string; keywords: string[] };
};

/** A region of hikes and how its pages are labelled. */
export type HikeSet = {
  key: string;
  region: { name: string; slug: string };
  hikes: MultiDayHike[];
  /** Added to the Hiking mega menu when created. */
  menuPicks: string[];
  /** Strips the title's suffix for keyword variants, e.g. / 2-Day Hike$/. */
  titleSuffix: RegExp;
  /** Keywords added to every page in the set. */
  keywords: (base: string) => string[];
  /** Comma-separated tag line, before the difficulty. */
  tag: string;
};
