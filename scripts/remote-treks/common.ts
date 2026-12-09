import { EVEREST_TREKS } from "../everest-treks/stages";
import * as A from "../new-treks/stages";
import type { Place } from "../new-treks/types";
import { JOMSOM, KATHMANDU, POKHARA, POKHARA_AIRPORT, TRIBHUVAN_AIRPORT } from "./places";

/**
 * Shared building blocks for the remote treks: the day type, title helpers
 * (so every title follows the site's "Trek from X (1,234m) to Y (2,345m)
 * (12 km, 6 Hrs Walk)" pattern), the Kathmandu days, flights, and the days
 * already written for the Annapurna and Everest pages that these routes reuse.
 */

export type Pt = { name: string; elevation: number };

export type Stage = {
  key: string;
  /** Day title exactly as it appears on the itinerary. */
  title: string;
  /** Where the night is spent; null on the departure day. */
  stay: Place | null;
  /** Where a day with no night stop ends, shown on the map in place of a stay. */
  endsAt?: Place;
  /** Paragraphs of the day description (plain text with inline <strong>). */
  paras: string[];
  /** Hours on foot; 0 for drive, flight, city and rest days. */
  walkHours: number;
  /** Ground transport used today, listed under the inclusions. */
  transport?: string;
  /** Highest point reached today when it is above the overnight stop. */
  highPoint?: Pt;
  /** Domestic flight taken today: the route shown in the inclusions and the fare per person in US$. */
  flight?: { route: string; usd: number };
};

/** "Chame (2,670m)" */
export const at = (p: Pt) => `${p.name} (${p.elevation.toLocaleString("en-US")}m)`;
/** "Chame (2,670 m)", for the body copy. */
export const atm = (p: Pt) => `${p.name} (${p.elevation.toLocaleString("en-US")} m)`;
export const strong = (p: Pt) => `<strong>${atm(p)}</strong>`;

const viaList = (via: Pt[]) => via.map(at).join(" and ");
const walk = (km: number, h: number) => `(${km} km, ${h} Hrs Walk)`;
const drv = (km: number, h: number) => `(${km} km, ${h} Hours Drive)`;
const flightTime = (min: number) => (min % 60 === 0 ? `(${min / 60} Hr${min > 60 ? "s" : ""} Flight)` : `(${min} Min Flight)`);

export const T = {
  trek: (from: Pt, to: Pt, km: number, h: number, via?: Pt[]) =>
    `Trek from ${at(from)} to ${at(to)}${via?.length ? ` via ${viaList(via)}` : ""} ${walk(km, h)}`,
  drive: (from: Pt, to: Pt, km: number, h: number) => `Drive from ${at(from)} to ${at(to)} ${drv(km, h)}`,
  fly: (from: Pt, to: Pt, min: number) => `Fly from ${at(from)} to ${at(to)} ${flightTime(min)}`,
  /** Two flights the same day, changing planes on the way. */
  fly2: (from: Pt, to: Pt, via: Pt) => `Fly from ${at(from)} to ${at(to)} via ${at(via)} (2 Flights)`,
  flyTrek: (from: Pt, strip: Pt, to: Pt, km: number, h: number) => `Fly from ${at(from)} to ${at(strip)} and Trek to ${at(to)} ${walk(km, h)}`,
  flyDrive: (from: Pt, strip: Pt, to: Pt, km: number, h: number) => `Fly from ${at(from)} to ${at(strip)} and Drive to ${at(to)} ${drv(km, h)}`,
  driveTrek: (from: Pt, roadEnd: Pt, to: Pt, km: number, h: number) => `Drive from ${at(from)} to ${at(roadEnd)} and Trek to ${at(to)} ${walk(km, h)}`,
  trekDrive: (from: Pt, to: Pt, driveTo: Pt, km: number, h: number) => `Trek from ${at(from)} to ${at(to)} and Drive to ${at(driveTo)} ${walk(km, h)}`,
  driveFly: (from: Pt, strip: Pt, to: Pt, km: number, h: number) => `Drive from ${at(from)} to ${at(strip)} and Fly to ${at(to)} ${drv(km, h)}`,
  hike: (target: Pt, base: Pt) => `Hike to ${at(target)} and Back to ${at(base)}`,
  acclim: (pl: Pt) => `Acclimatization Day at ${at(pl)}`,
  explore: (pl: Pt) => `Exploration Day at ${at(pl)}`,
};

// ---------------------------------------------------------------------------
// Fares (US$ per person, foreign nationals, one way; a 2026 working estimate)
// ---------------------------------------------------------------------------

export const FARE = {
  ktmNepalgunj: 190,
  nepalgunjJuphal: 175,
  nepalgunjJumla: 150,
  nepalgunjTalcha: 175,
  nepalgunjSimikot: 200,
  nepalgunjKolti: 160,
  ktmBhadrapur: 190,
  ktmTumlingtar: 170,
  ktmBiratnagar: 140,
  ktmDhangadhi: 210,
  ktmLukla: 220,
  pokharaJomsom: 130,
  ktmPokhara: 120,
};

// ---------------------------------------------------------------------------
// Kathmandu: arrival, the sightseeing and permit day, farewell and departure
// ---------------------------------------------------------------------------

/** What the arrival, tour and departure days need to know about a trek. */
export type Ctx = {
  /** "tomorrow's flight to Nepalgunj", "the drive to Koto" … */
  next: string;
  /** The hardest part, for the briefing. */
  crux: string;
  /** Restricted-area permits, as named in the briefing. */
  restricted?: string;
  camping: boolean;
  technical: boolean;
  /** One sentence for the departure day. */
  send: string;
  /** The city the trip starts and ends in. */
  city: "kathmandu" | "pokhara";
};

const WELCOME =
  "Welcome to Nepal. A Big Sky Treks representative meets you at Tribhuvan International Airport in <strong>Kathmandu (1,400 m)</strong> and takes you to your hotel by private vehicle — look for the Big Sky Treks name board as you leave the arrivals hall.";

const kitFor = (c: Ctx) =>
  c.technical
    ? "a down jacket, a four-season sleeping bag, boots that take crampons"
    : c.camping
      ? "a down jacket, a four-season sleeping bag, gaiters"
      : "a down jacket, a warm sleeping bag, trekking poles";

export function arrival(c: Ctx, tourNext: boolean): Stage {
  if (c.city === "pokhara") {
    return {
      key: "arrival",
      title: "Arrival in Pokhara and Transfer to Hotel (Pokhara – 822m)",
      stay: POKHARA,
      walkHours: 0,
      paras: [
        "Welcome to Pokhara. A Big Sky Treks representative meets you at Pokhara Airport, the tourist bus park or your Kathmandu connection, and takes you to your lakeside hotel by private vehicle.",
        `The rest of the day is free to walk along <strong>Phewa Lake</strong>, hire a boat out to the Tal Barahi temple or sit in a lakeside café with the Annapurnas above the town. ${cap(c.next)} leaves tomorrow morning.`,
        `In the evening your guide meets you at the hotel for a briefing on the route, ${c.crux}, the flights and the kit you need. We arrange the national park permit from the passport details you send before you travel, so please bring your passport and two passport photos. Overnight in Pokhara.`,
      ],
    };
  }
  const permits = c.restricted
    ? `The <strong>${c.restricted}</strong> can only be issued once you hold a Nepal visa, so we finalise ${tourNext ? "it tomorrow" : "it today"} from the passport and visa details you bring — please send us a passport scan and photo before you travel.${tourNext ? "" : " If your flight lands late, or on a Saturday when government offices are closed, ask us about arriving a day earlier."}`
    : "We arrange your permits from the passport details you send us before you travel, so please bring your passport and two passport photos.";
  return {
    key: tourNext ? "arrival-tour" : "arrival",
    title: "Arrival in Nepal and Transfer to Hotel (Kathmandu – 1,400m)",
    stay: KATHMANDU,
    walkHours: 0,
    paras: [
      WELCOME,
      `${tourNext ? "Tomorrow is kept free for sightseeing and preparation, so there is no need to rush anything today." : `${cap(c.next)} leaves tomorrow morning.`} ${permits}`,
      `In the evening your guide meets you at the hotel for a briefing: the daily stages, ${c.crux}, ${c.camping ? "how the camps work, " : ""}and a check of your kit. Anything missing — ${kitFor(c)} — can be bought or hired in Thamel. Overnight in Kathmandu.`,
    ],
  };
}

export function kathmanduTour(c: Ctx): Stage {
  return {
    key: "kathmandu-tour",
    title: "Rest Day, Trekking Preparation and Kathmandu City Tour (Kathmandu – 1,400m)",
    stay: KATHMANDU,
    walkHours: 0,
    paras: [
      `A day to recover from the flight, finish your preparation and see something of the Kathmandu Valley${c.restricted ? ", while your guide completes the restricted-area permits at the Department of Immigration" : ""}. After breakfast you set out on a guided sightseeing tour by private vehicle.`,
      "The tour usually takes in four of the valley's UNESCO World Heritage Sites: <strong>Pashupatinath</strong>, the great Hindu temple on the Bagmati River; <strong>Boudhanath</strong>, one of the largest stupas in the world and the heart of Kathmandu's Tibetan community; <strong>Swayambhunath</strong>, the hilltop 'Monkey Temple' looking out over the city; and the palaces and temples of <strong>Kathmandu Durbar Square</strong>.",
      `Back at the hotel in the afternoon there is time for last-minute shopping in Thamel and to repack${c.camping ? ", and your guide checks your sleeping bag and cold-weather kit for the camps" : ""}. An early night is a good idea: ${c.next} leaves early tomorrow. Overnight in Kathmandu.`,
    ],
  };
}

export function departure(c: Ctx): Stage {
  if (c.city === "pokhara") {
    return {
      key: "departure",
      title: "Departure from Pokhara (822m)",
      stay: null,
      endsAt: POKHARA_AIRPORT,
      walkHours: 0,
      paras: [
        "Your last morning in Pokhara. If you have time before you leave, take an early walk along the lakeshore for the sunrise on Machhapuchhre, or a taxi up to Sarangkot for the view of the whole Annapurna range.",
        "A Big Sky Treks representative collects you from your hotel and drives you to Pokhara Airport or the tourist bus park by private vehicle, in good time for your onward journey.",
        `${c.send} We hope to welcome you back to the Himalaya soon. Safe travels.`,
      ],
    };
  }
  return {
    key: "departure",
    title: "Departure from Kathmandu (1,400m)",
    stay: null,
    endsAt: TRIBHUVAN_AIRPORT,
    walkHours: 0,
    paras: [
      "Your last day in Nepal. If your flight leaves later in the day there is time for a final walk around Thamel, some souvenir shopping — prayer flags, singing bowls and pashmina are all easy to find — or a visit to one of the heritage sites near the city.",
      "A Big Sky Treks representative collects you from your hotel and drives you to Tribhuvan International Airport by private vehicle, around three hours before your international flight.",
      `${c.send} We hope to welcome you back to the Himalaya soon. Safe travels.`,
    ],
  };
}

export const FAREWELL =
  "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel for a long hot shower. In the evening we celebrate the end of the trek together over a farewell dinner of Nepali food. Overnight in Kathmandu.";

export const FAREWELL_POKHARA =
  "Back in <strong>Pokhara (822 m)</strong> you are dropped at your lakeside hotel for a long hot shower. In the evening we celebrate the end of the trip together over a farewell dinner of Nepali food. Overnight in Pokhara.";

export const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

// ---------------------------------------------------------------------------
// Reused days
// ---------------------------------------------------------------------------

type AnyStage = { key: string; title: string; stay: Place | null; paras: string[]; walkHours: number; transport?: string; highPoint?: Pt };

/** An Annapurna-page day with a title in this site's format; the description is kept word for word. */
export function retitle(stage: AnyStage, key: string, title: string, extra: Partial<Stage> = {}): Stage {
  return {
    key,
    title,
    stay: stage.stay,
    paras: stage.paras,
    walkHours: stage.walkHours,
    ...(stage.transport ? { transport: stage.transport } : {}),
    ...(stage.highPoint ? { highPoint: { name: stage.highPoint.name, elevation: stage.highPoint.elevation } } : {}),
    ...extra,
  };
}

/** An Everest-page day, reused exactly as written. */
export function everest(key: string, extra: Partial<Stage> = {}): Stage {
  for (const t of EVEREST_TREKS) {
    const s = t.stages.find((x) => x.key === key);
    if (s) {
      return {
        key: s.key,
        title: s.title,
        stay: s.stay,
        paras: s.paras,
        walkHours: s.walkHours,
        ...(s.highPoint ? { highPoint: { name: s.highPoint.name, elevation: s.highPoint.elevation } } : {}),
        ...extra,
      };
    }
  }
  throw new Error(`no Everest day "${key}"`);
}

export { A };

/** The flight back from Lukla, with the farewell dinner, as on the Everest pages. */
export const FLY_OUT_LUKLA = everest("fly-lukla-ktm-farewell", { flight: { route: "Lukla–Kathmandu", usd: FARE.ktmLukla } });

/** Jomsom to Pokhara and the drive back to Kathmandu, shared by the Mustang and Dolpo–Mustang routes. */
export const JOMSOM_POKHARA: Stage = {
  key: "jomsom-pokhara",
  title: T.fly(JOMSOM, POKHARA, 20),
  stay: POKHARA,
  walkHours: 0,
  flight: { route: "Jomsom–Pokhara", usd: FARE.pokharaJomsom },
  paras: [
    "Flights out of Jomsom leave early in the morning, before the strong wind that funnels up the Kali Gandaki every day from late morning, so breakfast is early and the airstrip is a short walk from the lodge.",
    "The twenty-minute flight is one of the most dramatic in Nepal: the little plane threads the deepest gorge on earth between <strong>Dhaulagiri (8,167 m)</strong> on one side and the <strong>Annapurna</strong> massif on the other, then drops over the forested foothills to Pokhara. If wind or cloud holds the flights, your guide arranges a jeep down the valley road instead.",
    "Back in <strong>Pokhara (822 m)</strong> you have the rest of the day by Phewa Lake — a hot shower, a lakeside lunch and an afternoon of doing very little after days in the high desert. Overnight in a hotel in Pokhara.",
  ],
};

export const POKHARA_KTM: Stage = {
  key: "pokhara-ktm",
  title: T.drive(POKHARA, KATHMANDU, 200, 7),
  stay: KATHMANDU,
  walkHours: 0,
  transport: "Tourist bus from Pokhara to Kathmandu",
  paras: [
    "After breakfast you leave Pokhara on the <strong>Prithvi Highway</strong>, the main road east to the capital, following the Seti and then the Trishuli River through terraced hills, roadside fruit stalls and rafting beaches.",
    "There are stops for tea and a riverside lunch on the way, and the drive takes six to seven hours depending on traffic on the climb into the Kathmandu Valley. If you would rather fly, the 25-minute flight from Pokhara can replace the drive at extra cost.",
    FAREWELL,
  ],
};

export const KTM_POKHARA: Stage = {
  key: "ktm-pokhara",
  title: T.drive(KATHMANDU, POKHARA, 200, 7),
  stay: POKHARA,
  walkHours: 0,
  transport: "Tourist bus from Kathmandu to Pokhara",
  paras: [
    "An early start from Kathmandu on the <strong>Prithvi Highway</strong>, the road west out of the valley. It drops to the <strong>Trishuli River</strong> and follows it through gorge country of terraced hillsides, suspension bridges and rafting beaches, with stops for tea and a riverside lunch.",
    "Beyond Mugling the road climbs gently through the middle hills to <strong>Pokhara (822 m)</strong>, which you reach after six to seven hours. The 25-minute flight can replace the drive at extra cost if you prefer.",
    "The evening is free on the shore of <strong>Phewa Lake</strong>, with the Annapurnas and Machhapuchhre above the town if the sky is clear — the last comfortable night before the mountains. Overnight in a hotel in Pokhara.",
  ],
};
