import { BHAKTAPUR, CHANGU_NARAYAN, NAGARKOT, PHULBARI_GATE, TELKOT } from "../kathmandu-day-hikes/places";
import type { Spot } from "./types";

/**
 * Activity sites. Coordinates are OpenStreetMap nodes (Overpass, looked up
 * 2026-11-08) and elevations SRTM 30 m terrain (OpenTopoData), rounded to 5 m.
 *
 * Two quoted figures are deliberately not used:
 *   - The Shankharapur paragliding launch is often quoted at 2,100 m; the
 *     terrain at the OSM take-off node is 1,894 m (the ridge peaks at about
 *     2,010 m 600 m west), so the page says 1,895 m.
 *   - The Dhulikhel zipline node sits on the slope at about 1,330 m. OSM does
 *     not say whether it marks the top or the bottom station, so the page
 *     quotes only the operator's ~100 m drop, not station heights.
 *
 * The rafting run follows the OSM river line: OSM names the river Bhote Koshi
 * down to Barhabise and Sun Koshi below it, so Khadichaur–Sukute is mapped as
 * the Sun Koshi although every operator sells it as the Bhote Koshi.
 */
const spot = (s: Spot) => s;

export { BHAKTAPUR, CHANGU_NARAYAN, NAGARKOT, PHULBARI_GATE, TELKOT };

export const LAST_RESORT = spot({
  name: "The Last Resort",
  label: "The Last Resort (Bhote Koshi bungee)",
  elevation: 1225,
  lat: 27.87659,
  lng: 85.89237,
  placeDescription: "Riverside resort at Panglang in Sindhupalchok, where a suspension bridge over the Bhote Koshi gorge carries the 160 m bungee.",
});

export const KHADICHAUR = spot({
  name: "Khadichaur",
  label: "Khadichaur (put-in)",
  elevation: 750,
  lat: 27.75431,
  lng: 85.8269,
  placeDescription: "Village on the Araniko Highway below Lamosangu, where the rafts go in.",
});

export const SUKUTE = spot({
  name: "Sukute Beach",
  label: "Sukute Beach (take-out)",
  elevation: 670,
  lat: 27.71186,
  lng: 85.76572,
  placeDescription: "Sandy bend of the river lined with rafting camps, where the run ends and lunch is served.",
});

export const SHANKHARAPUR_LAUNCH = spot({
  name: "Shankharapur",
  label: "Shankharapur paragliding take-off",
  elevation: 1895,
  lat: 27.77514,
  lng: 85.50196,
  placeDescription: "Grassy launch on the ridge above Sankhu, on the north-eastern rim of the Kathmandu Valley.",
});

export const DHULIKHEL_ZIPLINE = spot({
  name: "Dhulikhel Zipline",
  label: "Dhulikhel Zipline (Thakle Danda)",
  elevation: 1330,
  lat: 27.62491,
  lng: 85.57514,
  placeDescription: "Zipline on the slope below Dhulikhel, running 1.1 km from Thakle Danda down towards Khawa.",
});

/** The Nagarjun crag is a short walk inside the forest from this gate; OSM has no node for the crag itself. */
export const NAGARJUN_CRAG = spot({
  ...PHULBARI_GATE,
  name: "Nagarjun Forest",
  label: "Nagarjun Forest Gate (Phulbari), for the crag",
  placeDescription: "Phulbari entrance to the Nagarjun forest, above Balaju; the climbing cliffs are a short walk inside.",
});
