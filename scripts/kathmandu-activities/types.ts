/**
 * One-day outdoor activities from Kathmandu, published on /activities in the
 * "Outdoor Activities in Kathmandu" region by scripts/create-kathmandu-activities.mts.
 *
 * Each one leaves a Kathmandu hotel in the morning and is back the same
 * evening, like the day hikes. The difference is that the day is built around
 * an operator's site (a bungee bridge, a launch, a crag, a river) rather than a
 * trail, so the page carries the operator's limits and safety rules.
 */
import type { Spot, Weekday } from "../kathmandu-day-hikes/types";

export type { Spot, Weekday };

export type Addon = { title: string; description: string; unit: string; pricePerUnit: number };

export type Activity = {
  /** The city it runs from; Kathmandu when unset. */
  base?: import("../shared/base-city").BaseCity;
  /** The user's name for the activity, with where it is ("near Kathmandu" when outside the valley). */
  title: string;
  slug: string;
  difficulty: "easy" | "moderate" | "challenging";
  bestTime: string;
  /** Weekly group departure; any other day runs as a private trip. */
  departureDay: Weekday;
  maxGroupSize: number;
  /** Map pins, in the order of the day. */
  stops: Spot[];
  /** Where the activity happens: the page's max altitude and the day's elevation. */
  site: Spot;
  /** A traced line in ./routes/<slug>.json (see build-routes.mts); without one the map shows pins only. */
  hasRoute?: boolean;
  /** Itinerary: one day, back at the hotel the same evening. */
  dayTitle: string;
  paras: string[];
  /** As shown after "Meals:" on the day. */
  meals: string;
  /** "The Day at a Glance": [time, what happens]. */
  schedule: [string, string][];
  /** [group-size band, US$ per person], smallest group first, bands running 1…100. */
  pricing: [string, number][];
  /** Exactly two paragraphs. */
  overview: [string, string];
  /** Exactly five. */
  highlights: [string, string][];
  /** The "Activity Facts" table under the map. */
  facts: [string, string][];
  /** Detail sections after the add-ons, each a heading and paragraphs. */
  sections: { heading: string; paras: string[] }[];
  /** Specific to this activity; the shared pick-up, guide and first-aid lines are added in content.ts. */
  inclusions: [string, string][];
  /** Cloudinary public id; without one the page shows the placeholder until the admin uploads a photo. */
  heroImage?: string;
  gallery?: import("../kathmandu-day-hikes/types").GalleryPhoto[];
  /** Replaces the shared "with you all day" guide line, for activities of a few hours. */
  guide?: [string, string];
  exclusions: [string, string][];
  addons: Addon[];
  /** Specific to this activity; the shared booking and weather questions are added in content.ts. */
  faqs: { question: string; answer: string }[];
  /** Slugs of related pages, most similar first. */
  similar: string[];
  sectionText: { itinerary: string; map: string };
  meta: { title: string; description: string; keywords: string; tags: string };
};
