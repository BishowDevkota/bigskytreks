/**
 * Trekking-only Annapurna treks. The circuit combinations start with the
 * morning drive out of Kathmandu; the Annapurna Base Camp combinations start
 * with a pickup from a Pokhara hotel. Both finish on arrival in Pokhara. There
 * is no arrival day, no city hotel and no return drive — the package is the trek.
 */

/** Where a night is spent. Coordinates are from OpenStreetMap, not estimated. */
export type Place = {
  /** e.g. "Chame" — used in day titles, as "Accommodation:" on the itinerary and as the map pin label. */
  name: string;
  /** Elevation of the place itself, in metres. */
  elevation: number;
  lat: number;
  lng: number;
  /** One short line about the place (map popup + altitude chart). */
  placeDescription: string;
};

/** One day of an itinerary, ready to write to the database. */
export type FullDay = {
  title: string;
  /** Elevation of the place the night is spent at, e.g. "2,670 m". */
  elevation: string;
  accommodation: string;
  placeDescription: string;
  lng: number;
  lat: number;
  html: string;
};

/**
 * A reusable leg of the route. Several treks share the same leg, which keeps
 * every itinerary that walks Chame to Pisang describing it the same way.
 */
export type Stage = {
  key: string;
  title: string;
  /** Where the night is spent. */
  stay: Place;
  /** Paragraphs of the day description (plain text with inline <strong>). */
  paras: string[];
  /** Hours on foot, used for the difficulty copy; 0 for drive-only days. */
  walkHours: number;
  /** Ground transport used today, listed under the inclusions. */
  transport?: string;
  /** Highest point reached today when it is above the overnight stop. */
  highPoint?: { name: string; elevation: number };
  /** Area tags used to pick FAQs, highlights and gallery photos. */
  tags: Tag[];
  /** A drive from Jomsom that a Jomsom–Pokhara flight can replace. */
  jomsomFlight?: boolean;
  /**
   * Places walked through today that get their own map pin. Only for the
   * one-day hike, whose single "stay" is Pokhara and would otherwise leave
   * the map with one dot.
   */
  via?: Place[];
};

export type Tag =
  | "circuit"
  | "lower-marsyangdi"
  | "acclimatisation"
  | "thorong-la"
  | "muktinath"
  | "kagbeni"
  | "jomsom"
  | "marpha"
  | "kali-gandaki"
  | "tatopani"
  | "poon-hill"
  | "ghandruk"
  | "landruk"
  | "nayapul"
  | "australian-camp"
  | "mardi"
  | "mardi-base-camp"
  | "abc"
  | "mbc-night"
  | "jhinu"
  | "tilicho"
  | "khopra"
  | "dhampus"
  | "astam"
  | "pokhara-night"
  | "nar-phu";

export type TrekGroup =
  | "exit"
  | "mardi"
  | "abc"
  | "mardi-abc"
  | "tilicho-exit"
  | "tilicho-mardi"
  | "tilicho-abc"
  | "tilicho-abc-mardi"
  | "abc-pokhara"
  | "abc-poon-hill"
  | "abc-mardi"
  | "abc-poon-hill-mardi"
  | "abc-khopra"
  | "poon-hill"
  | "poon-hill-mardi"
  | "foothills"
  | "ghandruk-astam"
  | "mardi-himal"
  | "nar-phu";

/** Where day 1 begins: the Kathmandu drive to Besisahar, or a Pokhara hotel pickup. */
export type TrekStart = "kathmandu" | "pokhara";

/** One product page, described by its route; the copy is derived from it. */
export type TrekDef = {
  title: string;
  group: TrekGroup;
  start: TrekStart;
  stages: Stage[];
  /** Cloudinary public id of the hero, reused from an existing Annapurna trek. */
  heroImage: string;
  /** One sentence that sets this route apart from its neighbours in the list. */
  angle: string;
};

/** Wraps paragraphs into the <p>…</p> shape the editor and page already use. */
export const p = (...paras: string[]) => paras.map((t) => `<p>${t}</p>`).join("");

/** "2670" → "2,670 m" */
export const m = (n: number) => `${n.toLocaleString("en-US")} m`;

/** "Chame (2,670 m)" */
export const at = (place: Place) => `${place.name} (${m(place.elevation)})`;
