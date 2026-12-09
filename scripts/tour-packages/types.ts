/**
 * Multi-day packages with a day-by-day itinerary and overnight stays, built by
 * scripts/create-tour-packages.mts:
 *
 *   --set packages (default)  multi-city tours in /tour, "Nepal Tour Packages".
 *                             The single-city regions (Kathmandu, Pokhara,
 *                             Chitwan, Lumbini) hold tours that stay in one place.
 *   --set jungle-safari       Chitwan and Bardia safaris in /activities, from
 *                             ./jungle-safaris, one region per park.
 */

/** A place on the route: an overnight stop, or where the tour starts or ends. */
export type Stop = {
  /** As written in day titles, e.g. "Pokhara". */
  name: string;
  /** Map pin label, e.g. "Pokhara (Lakeside)". */
  label: string;
  elevation: number;
  lat: number;
  lng: number;
  /** One line for the map popup. */
  placeDescription: string;
};

export type PackageDay = {
  /** Every "(1,234 m)" in it must follow a place listed in `titlePlaces`, at that elevation. */
  title: string;
  /** Where the day ends: its map pin and its elevation on the altitude chart. */
  ends: Stop;
  /** Shown as "Accommodation:"; null on the last day. */
  stay: string | null;
  /** Paragraphs of the day description (inline <strong> allowed). */
  paras: string[];
};

export type GalleryPhoto = { id: string; alt: string; caption: string };

export type TourPackage = {
  title: string;
  slug: string;
  /** The region it is listed under; the set's default region when unset. */
  region?: { name: string; slug: string };
  difficulty: "easy" | "moderate" | "challenging";
  bestTime: string;
  fixedDepartureDay: string;
  maxGroupSize: number;
  /** Cloudinary public id. */
  heroImage: string;
  /** The first map pin, before day 1's overnight stop. */
  start: Stop;
  /** Every place named with an elevation in a day title. */
  titlePlaces: { name: string; elevation: number }[];
  /** [group-size band, US$ per person], smallest group first. */
  pricing: [string, number][];
  days: PackageDay[];
  /** Exactly two paragraphs. */
  overview: [string, string];
  highlights: [string, string][];
  /** A key–value table placed directly under the map, e.g. "Safari Facts". */
  facts?: { heading: string; rows: [string, string][] };
  sections: { heading: string; paras: string[] }[];
  inclusions: [string, string][];
  exclusions: [string, string][];
  addons: { title: string; description: string; unit: string; pricePerUnit: number }[];
  faqs: { question: string; answer: string }[];
  gallery: GalleryPhoto[];
  /** Slugs of related tours, most similar first. */
  similar: string[];
  sectionText: { itinerary: string; inEx: string; gallery: string; map: string };
  meta: { title: string; description: string; keywords: string; tags: string };
};
