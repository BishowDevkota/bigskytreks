/**
 * Photos for the Pokhara tours, hikes and activities. Every one is already on
 * a page of this site, so it is known to be in Cloudinary.
 *
 * The library has the company's own photos of Phewa Lake, the World Peace
 * Pagoda, the Sarangkot tower, a paraglider over the valley, Australian Camp,
 * Dhampus and Ghandruk, and the Mardi Himal ridge. It has none of Pokhara's
 * temples, museums, caves or Davis Falls, of Begnas, Panchase, Kahun Danda,
 * Khumai Danda or Krapu Danda, or of the bungee sites, the ZipFlyer, the
 * ultralights, the balloon, rafting, ATVs, horses or birds. Those pages use
 * the nearest general photo, captioned without claiming to show the thing
 * itself. Replace them with the company's own photos as they become available.
 */
import type { GalleryPhoto } from "../kathmandu-day-hikes/types";

type Photo = { id: string; alt: string };
const ph = (id: string, alt: string): Photo => ({ id: `big-sky-treks/${id}`, alt });

/** A photo with the caption it carries on this page. */
export const g = (p: Photo, caption: string): GalleryPhoto => ({ id: p.id, alt: p.alt, caption });

export const P = {
  // Pokhara — from the Pokhara City Tour
  phewaBoats: ph("pokhara-city-tour/1776858086849-pokhara-city-tour-hero", "Colourful wooden rowing boats moored on Phewa Lake"),
  phewaMist: ph("pokhara-city-tour/1776858094079-pokhara-city-tour-gallery-1", "Canopied boats on misty Phewa Lake behind red flowers"),
  paraglider: ph("pokhara-city-tour/1776858101086-pokhara-city-tour-gallery-2", "Paraglider soaring above the Pokhara valley, with Machhapuchhre and the Annapurnas behind"),
  phewaDawn: ph("pokhara-city-tour/1776858107044-pokhara-city-tour-gallery-3", "Annapurna range glowing pink at dawn, reflected in Phewa Lake with a rowing boat"),
  peacePagoda: ph("pokhara-city-tour/1776858113289-pokhara-city-tour-gallery-4", "White World Peace Pagoda with a golden Buddha and snow peaks in the distance"),
  sarangkotTower: ph("pokhara-city-tour/1776858119698-pokhara-city-tour-gallery-5", "Golden statue in front of a view tower, below the Annapurna range"),
  // The Annapurna foothills — from the Annapurna trek pages
  australianCamp: ph("annapurna-archive/australian-camp-1", "Prayer flags over the meadow at Australian Camp with the Annapurna range and Machhapuchhre"),
  dhampus: ph("annapurna-archive/annapurna-base-camp-trek-with-dhampus-11-days", "Dhampus farmhouses and fields below the Annapurna range and Machhapuchhre"),
  ghandrukNight: ph("annapurna-archive/annapurna-base-camp-trek-with-ghandruk-11-days", "Annapurna South glowing under a starry night sky"),
  mardiFishtail: ph("annapurna-archive/2-fishtail-mardi-himal-trek", "Machhapuchhre above a brown grassy ridge on the Mardi Himal trail"),
  mardiSunrise: ph("annapurna-archive/2-mardi-himal-trek-sunrise", "Red rhododendron slopes below Machhapuchhre and Annapurna South at sunrise"),
  mardiSunset: ph("annapurna-archive/2-mardi-himal-sunset", "Machhapuchhre glowing red at sunset"),
  mardiTeahouse: ph("annapurna-archive/2-tea-house-in-mardi-himal-trek", "Simple tea house below Machhapuchhre on the Mardi Himal ridge"),
  mardiRidge: ph("mardi-himal-trek/1774957959707-mardi-hiaml-trek-gallery-2", "Two trekkers on a ridge facing Machhapuchhre"),
  rhododendronFamily: ph("mardi-himal-trek/1774957976042-mardi-hiaml-trek-gallery-5", "Family of three in warm hats among blooming rhododendrons"),
  cloudSea: ph("mardi-himal-trek/1774957966385-mardi-hiaml-trek-gallery-3", "Two women trekkers smiling above a sea of clouds"),
  terraces: ph("mohare-danda-trek/1775749298584-mohare-danda-trek-gallery-2", "Terraced farmland and houses on a sunlit hillside"),
  stoneHouses: ph("mohare-danda-trek/1775749315253-mohare-danda-trek-gallery-4", "Stone houses with slate roofs in a hill village"),
  annapurnaGlow: ph("mohare-danda-trek/1775749309980-mohare-danda-trek-hero", "Lodge on a grassy ridge below Annapurna South in golden light"),
  sunriseClouds: ph("mohare-danda-trek/1775749321787-mohare-danda-trek-gallery-5", "Annapurna range glowing pink at sunrise above a sea of clouds"),
  poonHillDawn: ph("ghorepani-poonhill-trek/1774970392838-ghorepani-poon-hill-trek-gallery-4", "Silhouetted Himalayan ridge in blue pre-dawn light"),
  rhododendronForest: ph("annapurna-archive/03-rhododendron-from-ghorepani", "Red rhododendron forest below a line of snow peaks"),
  fishtailGold: ph("annapurna-archive/04-tadapani-fishtail", "Machhapuchhre glowing gold in the low sun against a deep blue sky"),
  trekkersAnnapurnaSouth: ph("annapurna-archive/chhomrong", "Group of trekkers outside a guest house below Annapurna South and Hiunchuli"),
};

/** Captions reused on several pages. */
export const C = {
  phewaBoats: "Painted rowing boats waiting for passengers on the shore of Phewa Lake at Lakeside.",
  phewaMist: "Canopied boats drifting on Phewa Lake in the morning haze.",
  phewaDawn: "Dawn on the Annapurna range, reflected in Phewa Lake with a lone boat on the water.",
  peacePagoda: "The World Peace Pagoda on the hill above Phewa Lake, facing the Annapurna range.",
  sarangkotTower: "The viewing tower at Sarangkot, the classic sunrise point above Pokhara, beneath the Annapurna range.",
  paraglider: "A paraglider over the Pokhara valley, with Machhapuchhre and the Annapurnas behind.",
  terraces: "Terraced fields and farmhouses on the hills around the Pokhara valley.",
  stoneHouses: "Stone houses with slate roofs, typical of the Gurung villages in the hills above Pokhara.",
  australianCamp: "The view of the Annapurnas and Machhapuchhre from the meadow at Australian Camp.",
  dhampus: "Dhampus, a Gurung village on the ridge north-west of Pokhara, below the Annapurna range.",
  sunriseClouds: "Sunrise on the Annapurna range above a sea of cloud, a common sight from the ridges above Pokhara in autumn and winter.",
  annapurnaGlow: "Golden evening light on Annapurna South from a ridge-top lodge in the Annapurna foothills.",
  rhododendronForest: "Rhododendron forest in flower below the snow peaks, as on the higher ridges above Pokhara in March and April.",
  rhododendronFamily: "A family walk among the spring rhododendrons on a ridge in the Annapurna foothills.",
  mardiFishtail: "Machhapuchhre, the Fishtail, the mountain that towers over Pokhara.",
};

/** The Annapurna Sanctuary — from the Annapurna Base Camp trek pages. */
export const SANCTUARY = {
  annapurnaSunrise: ph("annapurna-archive/12-abc", "Golden sunrise light on the south face of Annapurna I"),
  sanctuaryPano: ph("annapurna-archive/10-annapurna-pano", "Snow-covered Annapurna Sanctuary panorama under a bright sun"),
  fishtailGorge: ph("annapurna-archive/07-fishtail-from-dovan", "The steep face of Machhapuchhre against a deep blue sky"),
  hiunchuli: ph("annapurna-archive/12-himchuli", "Snow-covered Hiunchuli above dark rock"),
  mbc: ph("annapurna-archive/08-mbc", "Snow peaks above the lodges at Machhapuchhre Base Camp"),
};
