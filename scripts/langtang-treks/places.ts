import type { Place } from "../new-treks/types";

/**
 * Every overnight stop in the Langtang region: the Langtang Valley, the
 * Gosaikunda lakes, the Tamang Heritage Trail, Helambu, Ama Yangri and the
 * Ganja La.
 *
 * Coordinates were looked up in OpenStreetMap (Overpass) on 2026-11-06 and
 * point at the village, lodge or shrine itself. The three Ganja La camps
 * (Ngegang, Keldang, Dukpu) have no named node, so they are placed on the
 * OSM GPS trace of the trail at the points where the trace is split, which
 * match the camp sites' positions on the route. Elevations are the figures
 * used in the itineraries, so day titles, the altitude chart and the map all
 * read the same.
 */
const place = (p: Place) => p;

export const KATHMANDU = place({
  name: "Kathmandu",
  elevation: 1400,
  lat: 27.71734,
  lng: 85.3104,
  placeDescription: "Nepal's capital — hotel nights before and after the trek.",
});

/** Where the departure day ends — nobody sleeps here. */
export const TRIBHUVAN_AIRPORT = place({
  name: "Tribhuvan International Airport",
  elevation: 1338,
  lat: 27.69372,
  lng: 85.35913,
  placeDescription: "Nepal's main international airport, on the edge of Kathmandu — the transfer for your flight home.",
});

// ---------------------------------------------------------------------------
// The Langtang Valley
// ---------------------------------------------------------------------------

export const SYABRU_BESI = place({
  name: "Syabru Besi",
  elevation: 1460,
  lat: 28.16463,
  lng: 85.34266,
  placeDescription: "Riverside roadhead where the Langtang Khola meets the Bhote Koshi — the start of the Langtang trails.",
});

export const LAMA_HOTEL = place({
  name: "Lama Hotel",
  elevation: 2470,
  lat: 28.16143,
  lng: 85.43027,
  placeDescription: "A cluster of lodges in the forest of the Langtang Khola gorge, home to red pandas and langur monkeys.",
});

export const LANGTANG_VILLAGE = place({
  name: "Langtang Village",
  elevation: 3430,
  lat: 28.21582,
  lng: 85.50902,
  placeDescription: "The Tamang village of the upper valley, rebuilt beside the site destroyed by the 2015 earthquake.",
});

export const KYANJIN_GOMPA = place({
  name: "Kyanjin Gompa",
  elevation: 3870,
  lat: 28.21238,
  lng: 85.56656,
  placeDescription: "Monastery, cheese factory and lodges at the head of the valley, ringed by Langtang Lirung and its glaciers.",
});

export const GHODA_TABELA = place({
  name: "Ghoda Tabela",
  elevation: 3030,
  lat: 28.20062,
  lng: 85.46096,
  placeDescription: "Clearing with a few lodges and the national park post where the gorge opens into the upper valley.",
});

export const THULO_SYABRU = place({
  name: "Thulo Syabru",
  elevation: 2210,
  lat: 28.14292,
  lng: 85.36045,
  placeDescription: "Tamang village strung along a ridge above the Langtang Khola, between the valley and Gosaikunda.",
});

// ---------------------------------------------------------------------------
// Gosaikunda
// ---------------------------------------------------------------------------

export const DHUNCHE = place({
  name: "Dhunche",
  elevation: 1960,
  lat: 28.1128,
  lng: 85.29614,
  placeDescription: "Rasuwa's district headquarters and the gateway to Langtang National Park and Gosaikunda.",
});

export const CHANDANBARI = place({
  name: "Chandanbari",
  elevation: 3330,
  lat: 28.11087,
  lng: 85.33911,
  placeDescription: "Also called Sing Gompa — lodges, a small monastery and a cheese factory in fir and rhododendron forest.",
});

export const LAUREBINA = place({
  name: "Laurebina",
  elevation: 3920,
  lat: 28.09242,
  lng: 85.37982,
  placeDescription: "Lodges on an open ridge facing Langtang Lirung, Ganesh Himal and, on clear days, the Annapurnas.",
});

export const GOSAIKUNDA = place({
  name: "Gosaikunda",
  elevation: 4380,
  lat: 28.08394,
  lng: 85.40984,
  placeDescription: "The sacred lake of Shiva in a high rocky basin, with its temple and pilgrim lodges on the shore.",
});

export const PHEDI = place({
  name: "Phedi",
  elevation: 3630,
  lat: 28.05742,
  lng: 85.45751,
  placeDescription: "A few lodges in a narrow valley at the foot of the Laurebina La, on the Helambu side.",
});

export const GHOPTE = place({
  name: "Ghopte",
  elevation: 3430,
  lat: 28.03462,
  lng: 85.48152,
  placeDescription: "Small lodge stop under an overhanging rock, in rhododendron forest between the pass and Tharepati.",
});

// ---------------------------------------------------------------------------
// Helambu
// ---------------------------------------------------------------------------

export const SUNDARIJAL = place({
  name: "Sundarijal",
  elevation: 1350,
  lat: 27.75757,
  lng: 85.41938,
  placeDescription: "Village on the northern rim of the Kathmandu Valley and the gateway to Shivapuri National Park.",
});

export const CHISAPANI = place({
  name: "Chisapani",
  elevation: 2215,
  lat: 27.82555,
  lng: 85.44839,
  placeDescription: "Hilltop village on the edge of Shivapuri National Park with a long view of the Himalaya.",
});

export const KUTUMSANG = place({
  name: "Kutumsang",
  elevation: 2470,
  lat: 27.92978,
  lng: 85.4852,
  placeDescription: "Sherpa and Tamang village on the Helambu ridge, with lodges facing the Jugal and Langtang ranges.",
});

export const THAREPATI = place({
  name: "Tharepati",
  elevation: 3640,
  lat: 28.01361,
  lng: 85.49272,
  placeDescription: "High pass village where the Gosaikunda trail meets the Helambu ridge, with views of the Jugal Himal.",
});

export const MELAMCHI_GAON = place({
  name: "Melamchi Gaon",
  elevation: 2530,
  lat: 28.01766,
  lng: 85.52326,
  placeDescription: "Hyolmo village of stone houses and an old gompa on a terrace above the Melamchi Khola.",
});

export const TARKEGHYANG = place({
  name: "Tarkeghyang",
  elevation: 2600,
  lat: 27.99848,
  lng: 85.55376,
  placeDescription: "The largest Hyolmo village of Helambu, built around its 'hundred horses' monastery.",
});

export const SERMATHANG = place({
  name: "Sermathang",
  elevation: 2620,
  lat: 27.94413,
  lng: 85.5955,
  placeDescription: "Hyolmo village spread along a ridge of apple orchards and gompas at the south end of Helambu.",
});

export const TIMBU = place({
  name: "Timbu",
  elevation: 1580,
  lat: 27.95372,
  lng: 85.54788,
  placeDescription: "Roadside village on the Melamchi Khola where the trail climbs to Tarkeghyang.",
});

// ---------------------------------------------------------------------------
// The Tamang Heritage Trail
// ---------------------------------------------------------------------------

export const GATLANG = place({
  name: "Gatlang",
  elevation: 2238,
  lat: 28.16284,
  lng: 85.26838,
  placeDescription: "One of the largest Tamang villages in Nepal, its slate-roofed houses packed onto a hillside.",
});

export const TATOPANI = place({
  name: "Tatopani",
  elevation: 2607,
  lat: 28.22011,
  lng: 85.29879,
  placeDescription: "Hot-spring hamlet in the forest, with bathing pools fed by natural spouts.",
});

export const NAGTHALI = place({
  name: "Nagthali",
  elevation: 3165,
  lat: 28.20791,
  lng: 85.31583,
  placeDescription: "Open meadow on the ridge, once a meditation retreat, facing Langtang Lirung and Ganesh Himal.",
});

export const THUMAN = place({
  name: "Thuman",
  elevation: 2338,
  lat: 28.21026,
  lng: 85.33817,
  placeDescription: "Traditional Tamang village with an old gompa and terraced fields above the Bhote Koshi.",
});

export const TIMURE = place({
  name: "Timure",
  elevation: 1762,
  lat: 28.25277,
  lng: 85.36673,
  placeDescription: "Riverside village on the old trade route to Tibet, an hour from the fort at Rasuwagadhi.",
});

export const BRIDDIM = place({
  name: "Briddim",
  elevation: 2229,
  lat: 28.19951,
  lng: 85.36699,
  placeDescription: "Tamang village known for its community homestays, on a shelf above the Bhote Koshi.",
});

// ---------------------------------------------------------------------------
// The Ganja La (camps)
// ---------------------------------------------------------------------------

export const NGEGANG = place({
  name: "Ngegang",
  elevation: 4000,
  lat: 28.1954,
  lng: 85.5681,
  placeDescription: "Yak pasture below the Ganja La — the first camp, with Langtang Lirung across the valley.",
});

export const KELDANG = place({
  name: "Keldang",
  elevation: 4270,
  lat: 28.14125,
  lng: 85.57307,
  placeDescription: "Camp in a high, empty valley on the Helambu side of the Ganja La.",
});

export const DUKPU = place({
  name: "Dukpu",
  elevation: 4040,
  lat: 28.07758,
  lng: 85.57324,
  placeDescription: "Camp on the long ridge between the Ganja La and Tarkeghyang, facing the Jugal Himal.",
});

// ---------------------------------------------------------------------------
// High points — climbed or crossed, never slept at
// ---------------------------------------------------------------------------

export const KYANJIN_RI = { name: "Kyanjin Ri", elevation: 4773 };
export const TSERKO_RI = { name: "Tserko Ri", elevation: 4984 };
export const LANGSHISA_KHARKA = { name: "Langshisa Kharka", elevation: 4160 };
export const LAUREBINA_LA = { name: "Laurebina La Pass", elevation: 4610 };
export const GANJA_LA = { name: "Ganja La Pass", elevation: 5122 };
export const AMA_YANGRI = { name: "Ama Yangri", elevation: 3771 };
export const PARVATI_KUNDA = { name: "Parvati Kunda", elevation: 2600 };

export const ALL_PLACES: Place[] = [
  KATHMANDU,
  SYABRU_BESI,
  LAMA_HOTEL,
  LANGTANG_VILLAGE,
  KYANJIN_GOMPA,
  GHODA_TABELA,
  THULO_SYABRU,
  DHUNCHE,
  CHANDANBARI,
  LAUREBINA,
  GOSAIKUNDA,
  PHEDI,
  GHOPTE,
  SUNDARIJAL,
  CHISAPANI,
  KUTUMSANG,
  THAREPATI,
  MELAMCHI_GAON,
  TARKEGHYANG,
  SERMATHANG,
  TIMBU,
  GATLANG,
  TATOPANI,
  NAGTHALI,
  THUMAN,
  TIMURE,
  BRIDDIM,
  NGEGANG,
  KELDANG,
  DUKPU,
];

/** The nights spent in tents on the Ganja La. */
export const CAMPS = new Set([NGEGANG.name, KELDANG.name, DUKPU.name]);

/**
 * Every named place with a known elevation, for checking the figures in the
 * day titles: the stops above, the high points, and places a day only passes
 * through.
 */
export const TITLE_ELEVATIONS = new Map<string, number>([
  ...ALL_PLACES.map((pl): [string, number] => [pl.name, pl.elevation]),
  ...[KYANJIN_RI, TSERKO_RI, LANGSHISA_KHARKA, LAUREBINA_LA, GANJA_LA, AMA_YANGRI, PARVATI_KUNDA].map(
    (pl): [string, number] => [pl.name, pl.elevation],
  ),
  ["Cholangpati", 3584],
]);
