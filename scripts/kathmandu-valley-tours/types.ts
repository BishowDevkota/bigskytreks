/**
 * Guided heritage tours of the Kathmandu Valley, published on /tour in the
 * "City Tour in Kathmandu Valley" region by scripts/create-kathmandu-valley-tours.mts.
 *
 * Most are day tours: a guide and a private vehicle collect you from your
 * Kathmandu hotel in the morning and bring you back in the afternoon or
 * evening, so there is no arrival day and no hotel in the price. The longer
 * ones string several of those days together; only the Complete Cultural Tour
 * includes hotel nights, because one of them is spent in Bhaktapur.
 */
import type { GalleryPhoto, Spot, Weekday } from "../kathmandu-day-hikes/types";

export type { GalleryPhoto, Spot, Weekday };

export type Addon = { title: string; description: string; unit: string; pricePerUnit: number };

export type TourDay = {
  /** Every "(1,234 m)" in it must follow one of the day's stops, at that elevation. */
  title: string;
  /** Map pins for the sites visited, in the order of the day. */
  stops: Spot[];
  paras: string[];
  /** As shown after "Meals:" at the foot of the day. */
  meals: string;
  /** The hotel the tour books for that night; null means you sleep at your own Kathmandu hotel (or fly out, on the last day). */
  stay: string | null;
};

export type ValleyTour = {
  /** The city it runs from; Kathmandu when unset. */
  base?: import("../shared/base-city").BaseCity;
  /** Exactly as the user listed it. */
  title: string;
  slug: string;
  difficulty: "easy" | "moderate" | "challenging";
  bestTime: string;
  /** Weekly group departure; any other day runs as a private tour. */
  departureDay: Weekday;
  maxGroupSize: number;
  /** Cloudinary public id. */
  heroImage: string;
  gallery: GalleryPhoto[];
  days: TourDay[];
  /** Day tours only: "The Day at a Glance", [time, what happens]. */
  schedule?: [string, string][];
  /** Entry tickets the price includes, US$ per person; an empty list means none are charged. */
  fees: { item: string; usd: number }[];
  /** [group-size band, US$ per person], smallest group first, bands running 1…100. */
  pricing: [string, number][];
  /** Exactly two paragraphs. */
  overview: [string, string];
  /** Exactly five. */
  highlights: [string, string][];
  /** The "Tour Facts" table under the map. */
  facts: [string, string][];
  /** Detail sections after the add-ons. */
  sections: { heading: string; paras: string[] }[];
  /** Specific to this tour; the shared pick-up, guide, fees and water lines are added in content.ts. */
  inclusions: [string, string][];
  exclusions: [string, string][];
  addons: Addon[];
  /** Specific to this tour; the shared booking, fees and dress questions are added in content.ts. */
  faqs: { question: string; answer: string }[];
  /** Slugs of related tours, most similar first. */
  similar: string[];
  sectionText: { itinerary: string; map: string };
  meta: { title: string; description: string; keywords: string; tags: string };
};
