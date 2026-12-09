import { arrival, departure, kathmanduTour, type Ctx, type Stage } from "./common";
import type { GalleryPhoto } from "./photos";
import { CAMPS } from "./places";

export type Faq = { question: string; answer: string };
export type Difficulty = "easy" | "moderate" | "challenging" | "difficult";

/** One product page. The itinerary is the list of stages; the rest of the page is derived from it in ./content. */
export type RemoteTrek = {
  title: string;
  difficulty: Difficulty;
  heroImage: string;
  /** Permits, as named in the inclusions. */
  permits: string[];
  /** What the permits cost a foreign trekker, in US$, for the price model. */
  permitUsd: number;
  /** Restricted-area permits need a registered agency, a guide and at least two trekkers. */
  restricted: boolean;
  /** Crampons, rope and glacier travel on the crux. */
  technical: boolean;
  /** North of the main range, where the trek can be walked in the monsoon. */
  rainShadow?: boolean;
  /** A sentence about a festival or pilgrimage season, added to the best-time section. */
  festival?: string;
  /** The city the trip starts and ends in. */
  city: "kathmandu" | "pokhara";
  stages: Stage[];
  /** Two paragraphs; the sentence listing what is included is appended to the second. */
  overview: [string, string];
  highlights: [string, string][];
  /** Two questions about this route, shown after "Where does the trek start and finish?". */
  faqs: [Faq, Faq];
  hardest: Faq;
  /** The hardest part, for the difficulty section. */
  crux: string;
  gallery: GalleryPhoto[];
  /** One sentence describing the gallery, shown above it. */
  galleryNote: string;
  /** Where the walking starts and ends, for the FAQ. */
  walkFrom: string;
  walkTo: string;
  /** Existing pages linked as similar treks after the other remote routes. */
  related: string[];
};

type Def = Omit<RemoteTrek, "stages" | "restricted" | "technical" | "city"> & {
  /** "the flight to Nepalgunj", "the drive to Koto" — for the arrival day. */
  next: string;
  /** The hardest part, for the arrival-day briefing. */
  brief: string;
  /** One sentence for the departure day. */
  send: string;
  /** Restricted-area permits, named as in the briefing; adds the Kathmandu permit and tour day. */
  restrictedName?: string;
  technical?: boolean;
  city?: "kathmandu" | "pokhara";
  /** Add the Kathmandu tour day even when no restricted permit is needed. */
  tourDay?: boolean;
};

export type Builder = (c: Ctx, begin: Stage[], end: Stage) => Stage[];

export function trek(d: Def, build: Builder): RemoteTrek {
  const city = d.city ?? "kathmandu";
  const ctx = (camping: boolean): Ctx => ({
    next: d.next,
    crux: d.brief,
    restricted: d.restrictedName,
    camping,
    technical: !!d.technical,
    send: d.send,
    city,
  });
  const tour = city === "kathmandu" && (!!d.restrictedName || !!d.tourDay);
  const make = (c: Ctx) => build(c, tour ? [arrival(c, true), kathmanduTour(c)] : [arrival(c, false)], departure(c));
  const camping = make(ctx(false)).some((s) => s.stay && CAMPS.has(s.stay.name));
  const { next: _n, brief: _b, send: _s, restrictedName, technical, tourDay: _t, ...rest } = d;
  return { ...rest, city, restricted: !!restrictedName, technical: !!technical, stages: make(ctx(camping)) };
}
