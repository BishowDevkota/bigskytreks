import type { Spot } from "../kathmandu-day-hikes/types";

/**
 * Places the overnight hikes need beyond ../kathmandu-day-hikes/places.
 * OpenStreetMap coordinates (Overpass, 2026-11-07), elevations from SRTM 30 m
 * unless noted.
 */
const spot = (s: Spot) => s;

export const JHULE = spot({
  name: "Jhule",
  elevation: 2025,
  lat: 27.77494,
  lng: 85.49012,
  placeDescription: "Ridge-top village on the old trail between Chisapani and Nagarkot, halfway along the walk.",
});

export const KIRTIPUR = spot({
  name: "Kirtipur",
  label: "Bagh Bhairab Temple, Kirtipur",
  elevation: 1400,
  lat: 27.6794,
  lng: 85.27647,
  placeDescription: "Hilltop Newar town south-west of Kathmandu, famous for its long resistance to Prithvi Narayan Shah.",
});

export const MARKHU = spot({
  name: "Markhu",
  elevation: 1535,
  lat: 27.61946,
  lng: 85.14818,
  placeDescription: "Village at the head of the Kulekhani reservoir, Indrasarobar, with boats on the lake.",
});

export const KULEKHANI = spot({
  name: "Kulekhani",
  elevation: 1335,
  lat: 27.5792,
  lng: 85.16927,
  placeDescription: "Village below the Kulekhani dam, on the road that winds back over the hills to Pharping and Kathmandu.",
});

export const BISHANKHU_NARAYAN = spot({
  name: "Bishankhu Narayan",
  elevation: 1570,
  lat: 27.61676,
  lng: 85.37556,
  placeDescription: "One of the four ancient Narayan temples of the valley, a shrine of Vishnu in a cleft of rock on a forested hill.",
});

/** The OSM summit node gives 2,782 m, the figure on the existing Phulchoki Hill Day Hike page; SRTM reads 2,762 m. */
export const PHULCHOWKI = spot({
  name: "Phulchowki",
  label: "Phulchowki summit",
  elevation: 2782,
  lat: 27.57104,
  lng: 85.40671,
  placeDescription: "Summit of Phulchowki, the highest point on the Kathmandu Valley rim, with its small temple of Phulchowki Mai.",
});

// ── Helambu (Kutumsang, Tharepati, Melamchi Gaon, Tarkeghyang and Sermathang come from ../langtang-treks/places) ──

export { KUTUMSANG, MELAMCHI_GAON, SERMATHANG, TARKEGHYANG, THAREPATI } from "../langtang-treks/places";

/**
 * SRTM reads 1,381 m at the OSM node, on the floor of the Melamchi valley.
 * The Langtang region pages quote 1,580 m, which is too high for the village.
 */
export const TIMBU = spot({
  name: "Timbu",
  elevation: 1380,
  lat: 27.95372,
  lng: 85.54788,
  placeDescription: "Roadside village on the Melamchi Khola where the old stone trail climbs to Tarkeghyang.",
});

export const GUL_BHANJYANG = spot({
  name: "Gul Bhanjyang",
  elevation: 2140,
  lat: 27.90233,
  lng: 85.47936,
  placeDescription: "Tamang village in a saddle on the Helambu ridge between Chisapani and Kutumsang, with teahouses and prayer flags.",
});

/** OSM summit node (Nominatim); SRTM reads 3,749 m, the quoted 3,771 m is used. */
export const AMA_YANGRI_SUMMIT = spot({
  name: "Ama Yangri",
  label: "Ama Yangri summit",
  elevation: 3771,
  lat: 28.01425,
  lng: 85.56929,
  placeDescription: "Summit above Tarkeghyang that the Hyolmo people regard as the home of their protector goddess, hung with prayer flags.",
});

export const DHULIKHEL_KALI_TEMPLE = spot({
  name: "Kali Temple",
  label: "Kali Temple, Dhulikhel",
  elevation: 1710,
  lat: 27.61057,
  lng: 85.56808,
  placeDescription: "Hilltop temple of Kali above Dhulikhel, reached by a long stairway, with a wide view of the Himalaya.",
});
