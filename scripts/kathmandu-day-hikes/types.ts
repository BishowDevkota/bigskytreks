/**
 * Guided day hikes around the Kathmandu Valley, published on /hiking in the
 * "Day Hike Around Kathmandu" region. Each one leaves a Kathmandu hotel in the
 * morning, walks a single trail and is back at the hotel the same evening —
 * there is no arrival day, no night away and no airport transfer.
 */

/** A named place on the trail: a map pin, and the elevation quoted in titles. */
export type Spot = {
  /** As written in titles and copy, e.g. "Nagarkot". */
  name: string;
  /** Map pin label when it should differ from the name, e.g. "Nagarkot View Tower". */
  label?: string;
  /** Metres, as quoted on the page (checked against SRTM terrain, see places.ts). */
  elevation: number;
  lat: number;
  lng: number;
  /** One line for the map popup. */
  placeDescription: string;
};

export type Weekday = "sunday" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday";

export type GalleryPhoto = { id: string; alt: string; caption: string };

export type DayHike = {
  /** The city it runs from; Kathmandu when unset. */
  base?: import("../shared/base-city").BaseCity;
  /** Exactly as the user listed it. */
  title: string;
  slug: string;
  difficulty: "easy" | "moderate" | "challenging";
  /**
   * Sets the base price ladder (see content.ts): "short" is a half day close
   * to the city, "standard" a full day, "long" an early start, a long drive or
   * seven hours or more on foot.
   */
  priceClass: "short" | "standard" | "long";
  /** Entry fees and tickets the price includes, US$ per person, with what each is. */
  fees: { item: string; usd: number }[];
  /** Weekly group departure. */
  departureDay: Weekday;
  /** How long the drive from Thamel takes; `to` names the drop-off when it is not the first stop (a cable car station). */
  driveOut: { minutes: number; note?: string; to?: string };
  /** The drive back to the hotel; `from` names the pick-up when it is not the last stop. */
  driveBack: { minutes: number; note?: string; from?: string };
  /** Pins in walking order: the trailhead first, the finish last. */
  stops: Spot[];
  /**
   * Extra routing points, in order, inserted after the stop with the given
   * index so the traced line keeps to the trail rather than the road. They are
   * not pinned on the map.
   */
  nudges?: { after: number; lat: number; lng: number }[];
  /**
   * For a trail OpenStreetMap does not map end to end: no line is traced, the
   * map joins the pins with its dashed "estimated route", and these figures
   * (from the published route descriptions) stand in for the measured ones.
   */
  untraced?: { km: number; ascentM: number; descentM: number };
  /** Index into `stops` of the highest point reached. */
  high: number;
  /** Hours on foot, not counting stops, as [low, high]. */
  walkHours: [number, number];
  /** How the cable car, a bus or a jeep fits in, if it does. Shown in the inclusions. */
  transport?: string;
  /** Breakfast is part of the day (the sunrise hikes), so it moves from the exclusions to the inclusions. */
  breakfast?: string;
  /** Extras specific to this hike, listed before the shared porter and second-guide add-ons. */
  addons?: { title: string; description: string; unit: string; pricePerUnit: number }[];
  /** Itinerary day title. */
  dayTitle: string;
  /** Itinerary day description, paragraph by paragraph (inline <strong> allowed). */
  paras: string[];
  /** The day at a glance: [time, what happens]. */
  schedule: [string, string][];
  /** Two or three paragraphs. */
  overview: string[];
  /** Exactly five [label, detail] pairs. */
  highlights: [string, string][];
  /** One paragraph on the trail itself: surface, gradient, shade, crowds. */
  trail: string;
  /** One paragraph on when to go, specific to this hike. */
  season: string;
  /** Questions specific to this hike; the shared ones are added in content.ts. */
  faqs: { question: string; answer: string }[];
  heroImage: string;
  gallery: GalleryPhoto[];
  /** Slugs of related hikes, most similar first. */
  similar: string[];
  meta: { title: string; description: string; keywords: string[] };
};
