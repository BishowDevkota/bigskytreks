/**
 * Placeholder costs for the trekking days of the trek-and-tour packages, fed
 * into the same cost model as the Nepal tours (scripts/nepal-tours/build.ts
 * `pricing`, which adds a 25% margin). The city, Chitwan and Pokhara days keep
 * their own costs from scripts/nepal-tours/days-city.ts.
 *
 * Review these before relying on the prices. They are set so that the trek
 * part lands near the site's own standalone trek prices: a teahouse day comes
 * to about US$65–75 per person for two trekkers before the margin.
 */
import type { V4 } from "../nepal-tours/places";

const npr = (n: number) => Math.round((n / 135) * 100) / 100;

export type Area = "annapurna" | "everest" | "langtang";

/** A licensed trekking guide's day: wages, food, lodging and insurance. Per group. */
export const TREK_GUIDE_DAY = 40;
/** One porter for every two trekkers, about US$24 a day with board: half of it per group, half per trekker. */
export const PORTER = { group: 12, perPerson: 12 };
/** Teahouse room, per person twin sharing. */
export const TEAHOUSE_ROOM: Record<Area, number> = { annapurna: 8, everest: 10, langtang: 8 };
/** Breakfast, lunch and dinner on the trail, per person. */
export const TRAIL_MEALS: Record<Area, number> = { annapurna: 25, everest: 30, langtang: 25 };
/** Lunch on the trail on a day that ends at a city hotel. */
export const TRAIL_LUNCH = 8;

/**
 * Permits per trekker, foreigners' rates. ACAP NPR 3,000 and the TIMS card
 * NPR 2,000; Sagarmatha and Langtang national parks NPR 3,000 plus 13% VAT;
 * the Khumbu Pasang Lhamu Rural Municipality permit NPR 3,000.
 */
export const PERMITS: Record<Area, number> = {
  annapurna: npr(3000) + npr(2000),
  everest: npr(3390) + npr(3000),
  langtang: npr(3390) + npr(2000),
};

/** Kathmandu–Lukla one way, as in scripts/remote-treks/common.ts. */
export const LUKLA_FARE = 220;
/** The guide flies at the Nepali fare, roughly NPR 12,000 one way (an estimate). */
export const LUKLA_GUIDE_FARE = 90;

/**
 * Trek transport, per transfer: [car, jeep/van, minibus, coach] in the
 * nepal-tours cost model. A 4WD jeep carries up to six, so the last two
 * columns are two and three jeeps.
 */
export const TREK_VEH: Record<string, V4> = {
  "pok-tikhedhunga": [30, 40, 55, 85], // Pokhara to Nayapul
  "tad-ghandruk-pokhara": [60, 60, 120, 180], // jeep from Ghandruk
  "pok-pitam": [30, 40, 55, 85], // Pokhara to Kande
  "high-sid-pokhara": [70, 70, 140, 210], // jeep from Siding
  "pok-kimche-ghandruk": [55, 55, 110, 165], // jeep to Kimche
  "bam-jhinu-pokhara": [60, 60, 120, 180], // jeep from Siwai
  "ktm-syabru-besi": [150, 150, 300, 450],
  "syabru-besi-ktm": [150, 150, 300, 450],
  "ktm-dhunche": [140, 140, 280, 420],
  "dhunche-ktm": [140, 140, 280, 420],
  // Kathmandu–Ramechhap and back, for the Lukla flights in the main seasons
  "fly-lukla-phakding": [90, 110, 140, 220],
  "fly-lukla-ktm-farewell": [90, 110, 140, 220],
};
