import type { Place } from "./types";

/**
 * Every overnight stop on the Annapurna treks.
 *
 * Coordinates were looked up in OpenStreetMap (Nominatim / Overpass) on
 * 2026-11-01 and point at the village or lodge cluster itself. Elevations are
 * the figures used on trail signs and in the guidebooks, so they match what
 * trekkers read on the ground.
 */
const place = (p: Place) => p;

/** Start pin only — nobody sleeps here on these treks. */
export const KATHMANDU = place({
  name: "Kathmandu",
  elevation: 1400,
  lat: 27.71734,
  lng: 85.3104,
  placeDescription: "Start of the trek — an early-morning departure by road to Besisahar.",
});

export const BESISAHAR = place({
  name: "Besisahar",
  elevation: 760,
  lat: 28.23132,
  lng: 84.37614,
  placeDescription: "Lamjung's district town and the traditional start of the Annapurna Circuit.",
});

export const DHARAPANI = place({
  name: "Dharapani",
  elevation: 1860,
  lat: 28.519,
  lng: 84.35838,
  placeDescription: "Stone village where the Manaslu and Annapurna trails meet.",
});

export const CHAME = place({
  name: "Chame",
  elevation: 2670,
  lat: 28.55073,
  lng: 84.24235,
  placeDescription: "Manang's district headquarters, beneath Annapurna II and Lamjung Himal.",
});

export const UPPER_PISANG = place({
  name: "Upper Pisang",
  elevation: 3300,
  lat: 28.61636,
  lng: 84.15303,
  placeDescription: "Tibetan-style hill village below its monastery, facing Annapurna II.",
});

export const MANANG = place({
  name: "Manang",
  elevation: 3540,
  lat: 28.66611,
  lng: 84.02312,
  placeDescription: "The main village of the upper Marsyangdi, below Gangapurna and its glacier lake.",
});

export const YAK_KHARKA = place({
  name: "Yak Kharka",
  elevation: 4050,
  lat: 28.72272,
  lng: 83.9738,
  placeDescription: "Yak pastures above the tree line — the first night over 4,000 m.",
});

export const THORONG_PHEDI = place({
  name: "Thorong Phedi",
  elevation: 4450,
  lat: 28.77678,
  lng: 83.97264,
  placeDescription: "Lodges at the foot of the Thorong La, the last stop before the pass.",
});

export const MUKTINATH = place({
  name: "Muktinath",
  elevation: 3800,
  lat: 28.81619,
  lng: 83.86459,
  placeDescription: "Temple town sacred to Hindus and Buddhists, with lodges in Ranipauwa below the shrine.",
});

export const KAGBENI = place({
  name: "Kagbeni",
  elevation: 2810,
  lat: 28.83776,
  lng: 83.78431,
  placeDescription: "Medieval mud-brick village at the gateway to Upper Mustang.",
});

export const JOMSOM = place({
  name: "Jomsom",
  elevation: 2720,
  lat: 28.78381,
  lng: 83.7305,
  placeDescription: "Mustang's district headquarters and airstrip, beneath Nilgiri.",
});

export const MARPHA = place({
  name: "Marpha",
  elevation: 2670,
  lat: 28.75191,
  lng: 83.68623,
  placeDescription: "Whitewashed Thakali village famous for its apples and apple brandy.",
});

export const KALOPANI = place({
  name: "Kalopani",
  elevation: 2530,
  lat: 28.64328,
  lng: 83.5978,
  placeDescription: "Thakali village between Dhaulagiri and Annapurna I.",
});

export const TATOPANI = place({
  name: "Tatopani",
  elevation: 1190,
  lat: 28.49674,
  lng: 83.65427,
  placeDescription: "Subtropical riverside village with natural hot springs.",
});

export const SHIKHA = place({
  name: "Shikha",
  elevation: 1935,
  lat: 28.4442,
  lng: 83.67196,
  placeDescription: "Terraced Magar village halfway up from Tatopani to Ghorepani.",
});

export const GHOREPANI = place({
  name: "Ghorepani",
  elevation: 2860,
  lat: 28.40249,
  lng: 83.69993,
  placeDescription: "Ridge-top village in rhododendron forest, below Poon Hill.",
});

export const TIKHEDHUNGA = place({
  name: "Tikhedhunga",
  elevation: 1540,
  lat: 28.34906,
  lng: 83.74226,
  placeDescription: "Riverside village at the foot of the Ulleri stone staircase.",
});

export const TADAPANI = place({
  name: "Tadapani",
  elevation: 2630,
  lat: 28.39652,
  lng: 83.76527,
  placeDescription: "Forest clearing facing Machhapuchhre and Annapurna South.",
});

export const GHANDRUK = place({
  name: "Ghandruk",
  elevation: 1940,
  lat: 28.37686,
  lng: 83.80779,
  placeDescription: "Large Gurung village facing Annapurna South and Machhapuchhre.",
});

export const LANDRUK = place({
  name: "Landruk",
  elevation: 1565,
  lat: 28.37127,
  lng: 83.82582,
  placeDescription: "Quiet Gurung village across the Modi Khola from Ghandruk.",
});

export const AUSTRALIAN_CAMP = place({
  name: "Australian Camp",
  elevation: 2060,
  lat: 28.30446,
  lng: 83.82829,
  placeDescription: "Grassy ridge-top meadow with a wide Annapurna panorama.",
});

export const PITAM_DEURALI = place({
  name: "Pitam Deurali",
  elevation: 2100,
  lat: 28.32551,
  lng: 83.82908,
  placeDescription: "Ridge saddle where the Mardi Himal trail begins.",
});

export const FOREST_CAMP = place({
  name: "Forest Camp",
  elevation: 2550,
  lat: 28.38355,
  lng: 83.84321,
  placeDescription: "Lodges in a clearing in deep rhododendron forest on the Mardi Himal ridge.",
});

export const LOW_CAMP = place({
  name: "Low Camp",
  elevation: 2970,
  lat: 28.40316,
  lng: 83.85704,
  placeDescription: "Top of the forest, with the first close view of Machhapuchhre.",
});

export const HIGH_CAMP = place({
  name: "High Camp",
  elevation: 3580,
  lat: 28.43349,
  lng: 83.86776,
  placeDescription: "Highest lodges on the Mardi Himal ridge, face to face with Machhapuchhre.",
});

export const CHHOMRONG = place({
  name: "Chhomrong",
  elevation: 2170,
  lat: 28.42426,
  lng: 83.81853,
  placeDescription: "The last Gurung village before the Annapurna Sanctuary.",
});

export const SINUWA = place({
  name: "Sinuwa",
  elevation: 2340,
  lat: 28.43531,
  lng: 83.8385,
  placeDescription: "Hillside lodges above the Chhomrong Khola, at the mouth of the Modi Khola gorge.",
});

export const BAMBOO = place({
  name: "Bamboo",
  elevation: 2310,
  lat: 28.45702,
  lng: 83.85693,
  placeDescription: "Lodges in bamboo forest deep in the Modi Khola gorge.",
});

export const DOVAN = place({
  name: "Dovan",
  elevation: 2600,
  lat: 28.46988,
  lng: 83.86994,
  placeDescription: "Forest lodges above Bamboo in the Modi Khola gorge.",
});

export const HIMALAYA = place({
  name: "Himalaya",
  elevation: 2920,
  lat: 28.48477,
  lng: 83.88866,
  placeDescription: "Small lodge stop where the gorge opens towards the sanctuary.",
});

export const DEURALI = place({
  name: "Deurali",
  elevation: 3230,
  lat: 28.49756,
  lng: 83.89833,
  placeDescription: "The last lodges below the Annapurna Sanctuary.",
});

export const MBC = place({
  name: "Machhapuchhre Base Camp",
  elevation: 3700,
  lat: 28.52657,
  lng: 83.9078,
  placeDescription: "Entrance to the Annapurna Sanctuary, beneath the fishtail peak.",
});

export const ABC = place({
  name: "Annapurna Base Camp",
  elevation: 4130,
  lat: 28.53076,
  lng: 83.87785,
  placeDescription: "The heart of the Annapurna Sanctuary, ringed by Annapurna I, Annapurna South and Machhapuchhre.",
});

export const JHINU = place({
  name: "Jhinu Danda",
  elevation: 1780,
  lat: 28.40963,
  lng: 83.82413,
  placeDescription: "Hillside village above natural hot springs on the Modi Khola.",
});

// Tilicho Lake detour from Manang.

export const SHREE_KHARKA = place({
  name: "Shree Kharka",
  elevation: 4060,
  lat: 28.68037,
  lng: 83.95323,
  placeDescription: "Lodges on a high pasture above Khangsar, on the trail to Tilicho Lake.",
});

export const TILICHO_BC = place({
  name: "Tilicho Base Camp",
  elevation: 4150,
  lat: 28.68018,
  lng: 83.90692,
  placeDescription: "The last lodges below Tilicho Lake, under the walls of Tilicho Peak.",
});

// Khopra Danda, as on our Khopra Ridge Trek.

export const BAYELI_KHARKA = place({
  name: "Bayeli Kharka",
  elevation: 3420,
  lat: 28.4408,
  lng: 83.73457,
  placeDescription: "Herders' pasture on the ridge above Tadapani, on the community trail to Khopra.",
});

export const CHISTIBUNG = place({
  name: "Chistibung",
  elevation: 3000,
  lat: 28.45839,
  lng: 83.71336,
  placeDescription: "Community lodge in a forest clearing below the Khopra ridge.",
});

export const KHOPRA = place({
  name: "Khopra Danda",
  elevation: 3660,
  lat: 28.47208,
  lng: 83.70834,
  placeDescription: "Ridge-top community lodge facing Dhaulagiri, Annapurna South and Nilgiri.",
});

export const SWANTA = place({
  name: "Swanta",
  elevation: 2200,
  lat: 28.43521,
  lng: 83.69098,
  placeDescription: "Magar farming village on the slope below Khopra, off the main trekking trail.",
});

export const ULLERI = place({
  name: "Ulleri",
  elevation: 2070,
  lat: 28.35673,
  lng: 83.73538,
  placeDescription: "Magar village at the top of the famous stone staircase below Ghorepani.",
});

export const DHAMPUS = place({
  name: "Dhampus",
  elevation: 1650,
  lat: 28.3003,
  lng: 83.85868,
  placeDescription: "Gurung village in the Annapurna foothills with a wide mountain view.",
});

/**
 * Astam has no village node in OpenStreetMap; the pin is the Annapurna Eco
 * Village lodge in the middle of the lodge cluster (looked up 2026-11-04).
 * 1,568 m is the figure most operators quote; SRTM puts the ridge top at
 * about 1,530 m.
 */
export const ASTAM = place({
  name: "Astam",
  elevation: 1568,
  lat: 28.29369,
  lng: 83.90993,
  placeDescription: "Small eco-village on a ridge east of Dhampus, facing Machhapuchhre and the Annapurnas.",
});

// The restricted Nar Phu valley, from Koto on the circuit to Ngawal over the
// Kang La. Looked up in OpenStreetMap (Overpass) on 2026-11-04; each pin is
// the village node, or for Nar Phedi the Sartek gompa guesthouse.

export const KOTO = place({
  name: "Koto",
  elevation: 2600,
  lat: 28.55223,
  lng: 84.25928,
  placeDescription: "Circuit village below Chame where the trail into the restricted Nar Phu valley begins.",
});

export const META = place({
  name: "Meta",
  elevation: 3560,
  lat: 28.65543,
  lng: 84.2373,
  placeDescription: "The first settlement inside the Nar Phu valley, on an open shelf above the gorge.",
});

export const KYANG = place({
  name: "Kyang",
  elevation: 3820,
  lat: 28.7171,
  lng: 84.26209,
  placeDescription: "Stone winter settlement on a bare shelf high above the Phu Khola.",
});

export const PHU = place({
  name: "Phu",
  elevation: 4080,
  lat: 28.77298,
  lng: 84.27275,
  placeDescription: "Fortified Tibetan village beneath the ruins of an old fort, at the head of the Phu Khola.",
});

export const NAR_PHEDI = place({
  name: "Nar Phedi",
  elevation: 3490,
  lat: 28.66407,
  lng: 84.22805,
  placeDescription: "The Sartek monastery at the foot of the climb to Nar, whose nuns run a guesthouse for trekkers.",
});

export const NAR = place({
  name: "Nar",
  elevation: 4110,
  lat: 28.68108,
  lng: 84.19863,
  placeDescription: "Tibetan village of stone houses and barley fields on a high shelf facing Pisang Peak.",
});

export const NGAWAL = place({
  name: "Ngawal",
  elevation: 3660,
  lat: 28.64902,
  lng: 84.10125,
  placeDescription: "Old Tibetan-style village on the circuit's high trail, facing the Annapurnas.",
});

/**
 * The pass from Nar to Ngawal. 5,320 m is the figure operators and most
 * guidebooks quote; OpenStreetMap's node (28.68836, 84.12414) carries 5,306 m.
 */
export const KANG_LA = { name: "Kang La", elevation: 5320 };

const POKHARA_PIN = { name: "Pokhara", elevation: 822, lat: 28.21084, lng: 83.96065 };

/** Start pin only, for the treks that begin with a Pokhara hotel pickup. */
export const POKHARA_START = place({
  ...POKHARA_PIN,
  placeDescription: "Start of the trek — your guide collects you from your Lakeside hotel.",
});

/** A hotel night in Pokhara between two sections of the trek — included. */
export const POKHARA_REST = place({
  ...POKHARA_PIN,
  placeDescription: "Lakeside city below the Annapurnas — a hotel night between trek sections.",
});

/** Where every trek finishes — the package ends on arrival. */
export const POKHARA_END = place({
  ...POKHARA_PIN,
  placeDescription: "Lakeside city where the trek ends (hotel not included).",
});
