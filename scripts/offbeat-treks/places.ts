import * as LANGTANG from "../langtang-treks/places";
import * as MANASLU from "../manaslu-treks/places";
import type { Place } from "../new-treks/types";

/**
 * Overnight stops on the off-the-beaten-track routes that are not already in
 * ../langtang-treks/places or ../manaslu-treks/places.
 *
 * Coordinates come from OpenStreetMap (Overpass, looked up 2026-11-07) and
 * elevations were checked against SRTM 30 m terrain data (OpenTopoData). Where
 * the itineraries quote a figure within ~50 m of the terrain, the quoted figure
 * is used so the page matches what trekkers read elsewhere.
 *
 * APPROXIMATE: camps with no OpenStreetMap node — Thulo Dhunga, Nojet Kharka
 * (Ganesh Himal base camp), Ganesh Himal Base Camp on the Tsum side, Yala Peak
 * Base Camp, Moraine Camp below Tilman's Pass, Jugal Himal Base Camp, Nambai
 * Kharka and the upper Hindung (Gomba Danda) — are placed on the line of the
 * route at the point where the SRTM terrain matches the elevation the
 * itineraries give. Check them against the crew's own camp positions.
 */
const place = (p: Place) => p;

// ---------------------------------------------------------------------------
// Ruby Valley, Paldor and the Ganesh Himal (Rasuwa and Dhading)
// ---------------------------------------------------------------------------

export const SOMDANG = place({
  name: "Somdang",
  elevation: 3270,
  lat: 28.18997,
  lng: 85.19948,
  placeDescription: "High valley settlement of lodges below Paldor Peak, the last stop before the Pangsang La.",
});

export const TIPLING = place({
  name: "Tipling",
  elevation: 2078,
  lat: 28.1802,
  lng: 85.1066,
  placeDescription: "Large Tamang village of Ruby Valley, with Buddhist gompas and a Christian church side by side.",
});

export const CHALISH = place({
  name: "Chalish",
  elevation: 1690,
  lat: 28.1852,
  lng: 85.0833,
  placeDescription: "Village of Tamang and Gurung families on the terraced slopes below the Ganesh Himal.",
});

export const JHARLANG = place({
  name: "Jharlang",
  elevation: 1690,
  lat: 28.1105,
  lng: 85.024,
  placeDescription: "Tamang village at the southern end of Ruby Valley, where the road to Dhading Besi begins.",
});

/** APPROXIMATE — the monastery ridge (Gomba Danda) above the OSM Hindung node. */
export const HINDUNG = place({
  name: "Hindung",
  elevation: 2400,
  lat: 28.225,
  lng: 85.08,
  placeDescription: "Hamlet and gompa on Gomba Danda, the ridge above Chalish on the way to the Ganesh Himal.",
});

/** APPROXIMATE */
export const THULO_DHUNGA = place({
  name: "Thulo Dhunga",
  elevation: 3340,
  lat: 28.291,
  lng: 85.08,
  placeDescription: "Herders' camp beneath a great boulder in the forest below the Ganesh Himal.",
});

/** APPROXIMATE — the base camp meadow on the south side of the Ganesh Himal. */
export const NOJET_KHARKA = place({
  name: "Nojet Kharka",
  elevation: 3690,
  lat: 28.3,
  lng: 85.08,
  placeDescription: "Summer pasture used as the base camp for the Ganesh Himal, facing Pabil (Ganesh IV) and its glaciers.",
});

export const PALDOR_BASE_CAMP = place({
  name: "Paldor Base Camp",
  elevation: 4480,
  lat: 28.23298,
  lng: 85.19391,
  placeDescription: "Camp in a high, open valley at the foot of Paldor Peak (5,896 m).",
});

// ---------------------------------------------------------------------------
// Langtang additions
// ---------------------------------------------------------------------------

export const LANGSHISA_CAMP = place({
  name: "Langshisa Kharka",
  elevation: 4160,
  lat: 28.21311,
  lng: 85.66974,
  placeDescription: "Summer yak pasture at the end of the Langtang Valley trail, below Langshisa Ri and the Langtang Glacier.",
});

/** APPROXIMATE */
export const YALA_BASE_CAMP = place({
  name: "Yala Peak Base Camp",
  elevation: 4760,
  lat: 28.222,
  lng: 85.602,
  placeDescription: "High meadow camp below Yala Peak, between Tserko Ri and the glaciers above Kyanjin.",
});

/** APPROXIMATE */
export const MORAINE_CAMP = place({
  name: "Moraine Camp",
  elevation: 4560,
  lat: 28.199,
  lng: 85.679,
  placeDescription: "Camp on the moraine of the Langshisa Glacier, the north side of Tilman's Pass.",
});

/** APPROXIMATE */
export const JUGAL_BASE_CAMP = place({
  name: "Jugal Himal Base Camp",
  elevation: 4660,
  lat: 28.094,
  lng: 85.705,
  placeDescription: "Camp in the high valley north of Panch Pokhari, below Dorje Lakpa and the Jugal peaks.",
});

// ---------------------------------------------------------------------------
// Panch Pokhari and the Jugal Himal (Sindhupalchok)
// ---------------------------------------------------------------------------

export const BHOTANG = place({
  name: "Bhotang",
  elevation: 1840,
  lat: 27.96534,
  lng: 85.64491,
  placeDescription: "Tamang and Sherpa village at the end of the road up the Indrawati valley, the start of the Panch Pokhari trail.",
});

export const NASIM_PATI = place({
  name: "Nasim Pati",
  elevation: 3700,
  lat: 28.00936,
  lng: 85.72839,
  placeDescription: "Pilgrim lodge on the open ridge below Panch Pokhari, with the Jugal Himal across the valley.",
});

export const PANCH_POKHARI = place({
  name: "Panch Pokhari",
  elevation: 4100,
  lat: 28.04098,
  lng: 85.71448,
  placeDescription: "Five sacred lakes in a high basin below the Jugal Himal, with a temple and pilgrim lodges.",
});

// ---------------------------------------------------------------------------
// Gorkha: Barpak and the Rupina La
// ---------------------------------------------------------------------------

export const BARPAK = place({
  name: "Barpak",
  elevation: 1920,
  lat: 28.20291,
  lng: 84.74451,
  placeDescription: "Large Gurung village of stone houses, the epicentre of the 2015 earthquake, since rebuilt.",
});

export const LAPRAK = place({
  name: "Laprak",
  elevation: 2130,
  lat: 28.2163,
  lng: 84.80226,
  placeDescription: "Gurung village on a ridge above the Daraudi valley, rebuilt on new ground after the 2015 earthquake.",
});

/** APPROXIMATE */
export const NAMBAI_KHARKA = place({
  name: "Nambai Kharka",
  elevation: 2900,
  lat: 28.2558,
  lng: 84.7764,
  placeDescription: "Summer grazing ground in the forest above Laprak, the first camp on the way to the Rupina La.",
});

export const RUPINA_FOREST_CAMP = place({
  name: "Rupina Forest Camp",
  elevation: 3400,
  lat: 28.325,
  lng: 84.73127,
  placeDescription: "Camp in a clearing of the rhododendron and birch forest below the Rupina La.",
});

export const RUPINA_PHEDI = place({
  name: "Rupina Phedi",
  elevation: 4000,
  lat: 28.34686,
  lng: 84.73178,
  placeDescription: "High camp on grass and rock at the foot of the Rupina La.",
});

export const RUPINA_NORTH_CAMP = place({
  name: "Rupina North Camp",
  elevation: 3970,
  lat: 28.37912,
  lng: 84.72217,
  placeDescription: "Camp on the north side of the Rupina La, above the valley that drains to the Budhi Gandaki.",
});

export const NYAK = place({
  name: "Nyak",
  elevation: 2300,
  lat: 28.44353,
  lng: 84.89369,
  placeDescription: "Village high above the Budhi Gandaki, where the Rupina route meets the Manaslu trail.",
});

// ---------------------------------------------------------------------------
// The Kyimolung valley (Serang Gompa) and the Tsum side of the Ganesh Himal
// ---------------------------------------------------------------------------

export const BIHI = place({
  name: "Bihi",
  elevation: 2150,
  lat: 28.50828,
  lng: 84.86247,
  placeDescription: "Small village above Bihi Phedi where the trail to Serang Gompa leaves the Manaslu Circuit.",
});

export const SERANG_GOMPA = place({
  name: "Serang Gompa",
  elevation: 3050,
  lat: 28.5506,
  lng: 84.89318,
  placeDescription: "Monastery and retreat in the Kyimolung valley, one of the hidden valleys of Tibetan Buddhist tradition.",
});

// ---------------------------------------------------------------------------
// Pass-through and day-trip high points
// ---------------------------------------------------------------------------

export const KHURPU_BHANJYANG = { name: "Khurpu Bhanjyang", elevation: 3719 };
export const PANGSANG_LA = { name: "Pangsang La", elevation: 3842 };
export const PALDOR_HIGH_CAMP = { name: "Paldor High Camp", elevation: 4750 };
export const PALDOR_VIEWPOINT = { name: "Paldor Viewpoint", elevation: 3800 };
export const GANESH_VIEWPOINT = { name: "Ganesh Himal Viewpoint", elevation: 4000 };
export const GANESH_BASE_CAMP_TSUM = { name: "Ganesh Himal Base Camp", elevation: 4200 };
export const TILMAN_PASS = { name: "Tilman Pass", elevation: 5320 };
export const RUPINA_LA = { name: "Rupina La Pass", elevation: 4720 };
export const MANASLU_BASE_CAMP = { name: "Manaslu Base Camp", elevation: 4800 };
export const DUDH_POKHARI = { name: "Dudh Pokhari", elevation: 4970 };
export const PANCH_POKHARI_RIDGE = { name: "Panch Pokhari Ridge", elevation: 4400 };
export const KYIMOLUNG_VIEWPOINT = { name: "Kyimolung Viewpoint", elevation: 3500 };

const NEW_PLACES: Place[] = [
  SOMDANG,
  TIPLING,
  CHALISH,
  JHARLANG,
  HINDUNG,
  THULO_DHUNGA,
  NOJET_KHARKA,
  PALDOR_BASE_CAMP,
  LANGSHISA_CAMP,
  YALA_BASE_CAMP,
  MORAINE_CAMP,
  JUGAL_BASE_CAMP,
  BHOTANG,
  NASIM_PATI,
  PANCH_POKHARI,
  BARPAK,
  LAPRAK,
  NAMBAI_KHARKA,
  RUPINA_FOREST_CAMP,
  RUPINA_PHEDI,
  RUPINA_NORTH_CAMP,
  NYAK,
  BIHI,
  SERANG_GOMPA,
];

/** Nights spent in tents with a camping crew. */
export const CAMPS = new Set([
  ...LANGTANG.CAMPS,
  ...[THULO_DHUNGA, NOJET_KHARKA, PALDOR_BASE_CAMP, LANGSHISA_CAMP, YALA_BASE_CAMP, MORAINE_CAMP, JUGAL_BASE_CAMP].map((x) => x.name),
  ...[NAMBAI_KHARKA, RUPINA_FOREST_CAMP, RUPINA_PHEDI, RUPINA_NORTH_CAMP].map((x) => x.name),
]);

/** Nights in a village house with a family. */
export const HOMESTAYS = new Set([LANGTANG.BRIDDIM.name, CHALISH.name, HINDUNG.name, JHARLANG.name, LAPRAK.name, BARPAK.name, NYAK.name]);

const isPlace = (v: unknown): v is Place => typeof v === "object" && v !== null && "elevation" in v && "lat" in v;

/** Every named place with a known elevation, for checking the figures in the day titles. */
export const TITLE_ELEVATIONS = new Map<string, number>([
  ...LANGTANG.TITLE_ELEVATIONS,
  ...MANASLU.TITLE_ELEVATIONS,
  ...NEW_PLACES.map((pl): [string, number] => [pl.name, pl.elevation]),
  ...[
    KHURPU_BHANJYANG,
    PANGSANG_LA,
    PALDOR_HIGH_CAMP,
    PALDOR_VIEWPOINT,
    GANESH_VIEWPOINT,
    GANESH_BASE_CAMP_TSUM,
    TILMAN_PASS,
    RUPINA_LA,
    MANASLU_BASE_CAMP,
    DUDH_POKHARI,
    PANCH_POKHARI_RIDGE,
    KYIMOLUNG_VIEWPOINT,
  ].map((pl): [string, number] => [pl.name, pl.elevation]),
  ["Sertung", 1950],
  ["Bihi Phedi", 2010],
]);

/** Every stop on every route, for the region bounds check. */
export const ALL_PLACES: Place[] = [
  ...Object.values(LANGTANG).filter(isPlace),
  ...Object.values(MANASLU).filter(isPlace),
  ...NEW_PLACES,
];

export const { KATHMANDU, TRIBHUVAN_AIRPORT } = LANGTANG;
