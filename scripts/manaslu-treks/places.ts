import * as ANNAPURNA from "../new-treks/places";
import type { Place } from "../new-treks/types";

/**
 * Every overnight stop on the Manaslu Circuit and in the Tsum Valley.
 *
 * Coordinates were looked up in OpenStreetMap (Overpass) — the Manaslu
 * Circuit stops on 2026-11-03, the Tsum Valley stops on 2026-11-05 — and
 * point at the village, lodge cluster or monastery itself. Elevations are the
 * figures used in the itineraries, so day titles, the altitude chart and the
 * map all read the same. The Annapurna stops come from ../new-treks/places.
 */
const place = (p: Place) => p;

export const KATHMANDU = place({
  name: "Kathmandu",
  elevation: 1400,
  lat: 27.71734,
  lng: 85.3104,
  placeDescription: "Nepal's capital — hotel nights before and after the trek.",
});

export const MACHHA_KHOLA = place({
  name: "Machha Khola",
  elevation: 850,
  lat: 28.22931,
  lng: 84.87377,
  placeDescription: "Riverside village of lodges on the Budhi Gandaki where the walking begins.",
});

export const JAGAT = place({
  name: "Jagat",
  elevation: 1340,
  lat: 28.35141,
  lng: 84.89586,
  placeDescription: "Flagstone village at the entrance to the Manaslu Conservation Area.",
});

export const DENG = place({
  name: "Deng",
  elevation: 1860,
  lat: 28.47941,
  lng: 84.86726,
  placeDescription: "Small, quiet settlement deep in the Budhi Gandaki gorge.",
});

export const NAMRUNG = place({
  name: "Namrung",
  elevation: 2630,
  lat: 28.54506,
  lng: 84.76788,
  placeDescription: "Checkpost village where the first big Himalayan peaks come into view.",
});

export const LHO = place({
  name: "Lho",
  elevation: 3180,
  lat: 28.57405,
  lng: 84.70199,
  placeDescription: "Village below Ribung Gompa with the classic head-on view of Manaslu.",
});

export const SAMAGAUN = place({
  name: "Samagaun",
  elevation: 3500,
  lat: 28.58467,
  lng: 84.64404,
  placeDescription: "The largest Tibetan Buddhist village of the upper valley, beneath Manaslu.",
});

export const SAMDO = place({
  name: "Samdo",
  elevation: 3860,
  lat: 28.65087,
  lng: 84.63414,
  placeDescription: "The last village before the pass, a few hours from the Tibetan border.",
});

export const DHARAMSALA = place({
  name: "Dharamsala",
  elevation: 4480,
  lat: 28.65892,
  lng: 84.58443,
  placeDescription: "Basic lodges at the foot of the Larke La, also called Larke Phedi.",
});

export const BHIMTANG = place({
  name: "Bhimtang",
  elevation: 3720,
  lat: 28.63384,
  lng: 84.47129,
  placeDescription: "Lodges on a glacial valley floor below the Ponkar Glacier and Manaslu.",
});

// ---------------------------------------------------------------------------
// Tsum Valley
// ---------------------------------------------------------------------------

export const LOKPA = place({
  name: "Lokpa",
  elevation: 2240,
  lat: 28.44213,
  lng: 84.91851,
  placeDescription: "The first village of the Tsum Valley, a few lodges above the Siyar Khola gorge.",
});

export const CHUMLING = place({
  name: "Chumling",
  elevation: 2386,
  lat: 28.47398,
  lng: 84.96269,
  placeDescription: "The main village of lower Tsum, with an old gompa, chortens and terraced fields.",
});

export const CHHOKANGPARO = place({
  name: "Chhokangparo",
  elevation: 3010,
  lat: 28.48959,
  lng: 85.04219,
  placeDescription: "Twin villages on a broad terrace of barley fields at the start of upper Tsum.",
});

export const NILE = place({
  name: "Nile",
  elevation: 3361,
  lat: 28.54369,
  lng: 85.10553,
  placeDescription: "Village facing Chhule across the river, near the head of the valley and the Tibetan border.",
});

export const MU_GOMPA = place({
  name: "Mu Gompa",
  elevation: 3700,
  lat: 28.58616,
  lng: 85.10939,
  placeDescription: "The largest monastery in the Tsum Valley, at the end of the trail near Tibet.",
});

export const GUMBA_LUNGDANG = place({
  name: "Gumba Lungdang",
  elevation: 3200,
  lat: 28.46047,
  lng: 85.04574,
  placeDescription: "Nunnery on a ridge in a side valley, facing the Ganesh Himal range.",
});

// ---------------------------------------------------------------------------
// The way out, and the Annapurna side
// ---------------------------------------------------------------------------

/** Where the departure day ends — nobody sleeps here. */
export const TRIBHUVAN_AIRPORT = place({
  name: "Tribhuvan International Airport",
  elevation: 1338,
  lat: 27.69372,
  lng: 85.35913,
  placeDescription: "Nepal's main international airport, on the edge of Kathmandu — the transfer for your flight home.",
});

/** The included hotel night in Pokhara at the end of the Annapurna combinations. */
export const POKHARA_HOTEL = place({
  name: "Pokhara",
  elevation: 822,
  lat: 28.21084,
  lng: 83.96065,
  placeDescription: "Lakeside city below the Annapurnas — a hotel night after the trek, before the return to Kathmandu.",
});

export const { BESISAHAR, DHARAPANI } = ANNAPURNA;

/** The high points — crossed, never slept at. */
export const LARKE_LA = { name: "Larke La Pass", elevation: 5106 };
export const THORONG_LA = { name: "Thorong La Pass", elevation: 5416 };

/**
 * Every named place with a known elevation, for checking the figures in the
 * day titles: the stops above, the Annapurna stops, and the places a day only
 * passes through.
 */
export const TITLE_ELEVATIONS = new Map<string, number>([
  ...Object.values(ANNAPURNA)
    .filter((v): v is Place => typeof v === "object" && "elevation" in v && "name" in v)
    .map((pl): [string, number] => [pl.name, pl.elevation]),
  ...[KATHMANDU, MACHHA_KHOLA, JAGAT, DENG, NAMRUNG, LHO, SAMAGAUN, SAMDO, DHARAMSALA, BHIMTANG]
    .concat([LOKPA, CHUMLING, CHHOKANGPARO, NILE, MU_GOMPA, GUMBA_LUNGDANG, POKHARA_HOTEL])
    .map((pl): [string, number] => [pl.name, pl.elevation]),
  [LARKE_LA.name, LARKE_LA.elevation],
  [THORONG_LA.name, THORONG_LA.elevation],
  ["Besisahar", 760],
  ["Poon Hill", 3210],
  ["Kande", 1770],
  ["Siding", 1750],
  ["Phedi", 1130],
  ["Mardi Himal Upper Viewpoint", 4200],
  ["Mardi Himal Base Camp", 4500],
]);
