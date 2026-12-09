/**
 * Sites on the Kathmandu Valley tours.
 *
 * Places the day hikes already pin (Boudhanath, Bhaktapur, Changu Narayan,
 * Panauti, Balthali, Kopan, Budhanilkantha, Pharping, Dakshinkali, Kirtipur)
 * are re-exported from there, so every page drops the same marker on the same
 * spot. The rest are OpenStreetMap nodes or way centres (Nominatim and
 * Overpass, looked up 2026-11-11), with elevations from SRTM 30 m terrain
 * (OpenTopoData) rounded to 5 m. Guhyeshwari has no usable node and sits a
 * few hundred metres up the Bagmati from Pashupatinath, so it shares that pin.
 */
import {
  BALTHALI,
  BHAKTAPUR,
  BOUDHANATH,
  BUDHANILKANTHA,
  CHANGU_NARAYAN,
  DAKSHINKALI,
  KOPAN,
  PANAUTI,
  YANGLESHO,
} from "../kathmandu-day-hikes/places";
import { KIRTIPUR } from "../multi-day-hikes/places";
import type { Spot } from "./types";

export { BALTHALI, BHAKTAPUR, BOUDHANATH, BUDHANILKANTHA, CHANGU_NARAYAN, DAKSHINKALI, KIRTIPUR, KOPAN, PANAUTI, YANGLESHO };

const spot = (s: Spot) => s;

// ── Kathmandu ───────────────────────────────────────────────────────────────

export const SWAYAMBHUNATH = spot({
  name: "Swayambhunath",
  label: "Swayambhunath Stupa",
  elevation: 1410,
  lat: 27.71494,
  lng: 85.29039,
  placeDescription: "Hilltop stupa on the west side of the city, the Monkey Temple, with the widest view over Kathmandu.",
});

export const KATHMANDU_DURBAR_SQUARE = spot({
  name: "Kathmandu Durbar Square",
  label: "Kathmandu Durbar Square (Hanuman Dhoka)",
  elevation: 1310,
  lat: 27.70429,
  lng: 85.30656,
  placeDescription: "The old royal palace square of Kathmandu, with the Kumari Ghar, Kasthamandap and the Hanuman Dhoka palace.",
});

export const PASHUPATINATH = spot({
  name: "Pashupatinath",
  label: "Pashupatinath Temple",
  elevation: 1315,
  lat: 27.71046,
  lng: 85.34867,
  placeDescription: "Nepal's holiest Shiva temple, with the cremation ghats on the Bagmati and Guhyeshwari a short walk upstream.",
});

export const SHECHEN = spot({
  name: "Shechen Monastery",
  elevation: 1345,
  lat: 27.72443,
  lng: 85.36067,
  placeDescription: "Large Tibetan monastery of the Nyingma school, a few minutes' walk from the Boudhanath stupa.",
});

// ── Patan ───────────────────────────────────────────────────────────────────

export const PATAN_DURBAR_SQUARE = spot({
  name: "Patan Durbar Square",
  label: "Patan Durbar Square and Patan Museum",
  elevation: 1325,
  lat: 27.67345,
  lng: 85.32503,
  placeDescription: "The royal square of Lalitpur, with the stone Krishna Mandir and the Patan Museum in the old palace.",
});

export const GOLDEN_TEMPLE = spot({
  name: "Golden Temple",
  label: "Golden Temple (Hiranya Varna Mahavihar)",
  elevation: 1325,
  lat: 27.67522,
  lng: 85.32471,
  placeDescription: "Twelfth-century Buddhist monastery behind a gilded facade, a short walk north of Patan Durbar Square.",
});

export const KUMBHESHWAR = spot({
  name: "Kumbheshwar",
  label: "Kumbheshwar Temple",
  elevation: 1320,
  lat: 27.67637,
  lng: 85.32627,
  placeDescription: "Five-tiered Shiva temple in north Patan, one of only two five-roofed pagodas in the valley.",
});

export const MAHABOUDDHA = spot({
  name: "Mahabouddha",
  label: "Mahabouddha Temple",
  elevation: 1330,
  lat: 27.6689,
  lng: 85.32728,
  placeDescription: "Terracotta temple of a thousand Buddhas, hidden in a courtyard among Patan's metalworking lanes.",
});

// ── South of the city: Chobhar, Bungamati, Khokana ──────────────────────────

export const ADINATH = spot({
  name: "Chobhar",
  label: "Adinath Lokeshwar Temple, Chobhar",
  elevation: 1435,
  lat: 27.66578,
  lng: 85.29139,
  placeDescription: "Hilltop temple above the Chobhar Gorge, its walls hung with pots and pans offered by newly-weds.",
});

export const BUNGAMATI = spot({
  name: "Bungamati",
  label: "Rato Machhindranath Temple, Bungamati",
  elevation: 1355,
  lat: 27.62966,
  lng: 85.30212,
  placeDescription: "Newar woodcarving village and the home of Rato Machhindranath, whose temple was rebuilt after 2015.",
});

export const KHOKANA = spot({
  name: "Khokana",
  elevation: 1345,
  lat: 27.63589,
  lng: 85.29903,
  placeDescription: "Newar farming village known for its mustard oil presses and the Rudrayani temple.",
});

// ── Pharping ────────────────────────────────────────────────────────────────

export const PHARPING_VAJRAYOGINI = spot({
  name: "Pharping",
  label: "Vajrayogini Temple and Asura Cave, Pharping",
  elevation: 1630,
  lat: 27.61371,
  lng: 85.26166,
  placeDescription: "Hillside above Pharping with the Vajrayogini temple and the Asura Cave, where Guru Rinpoche meditated.",
});
