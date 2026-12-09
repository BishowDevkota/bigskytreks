/**
 * Pins, fees, prices and photos shared by the Chitwan and Bardia safaris.
 *
 * Kathmandu, Pokhara and Sauraha reuse the pins of the Pokhara Kathmandu
 * Chitwan Tour, so every page drops the same marker on the same spot.
 * Thakurdwara is the OpenStreetMap village node, among the lodges beside the
 * park gate (looked up 2026-11-12); its elevation is SRTM. Road distances are
 * OSRM figures, rounded; drive times are realistic Nepali-road times, not
 * OSRM's, which are about half.
 *
 *   Kathmandu – Sauraha (Prithvi Highway via Mugling)     161 km
 *   Pokhara – Sauraha (Prithvi Highway via Mugling)       145 km
 *   Nepalgunj airport – Thakurdwara                        76 km
 *   Pokhara – Thakurdwara (Siddhartha Hwy, East–West Hwy)  460 km (160 to Butwal + 300)
 *   Thakurdwara – Chisapani (Karnali Bridge)               28 km
 */
import type { GalleryPhoto, Stop } from "../tour-packages/types";

export const KATHMANDU: Stop = {
  name: "Kathmandu",
  label: "Kathmandu (Thamel)",
  elevation: 1400,
  lat: 27.71734,
  lng: 85.3104,
  placeDescription: "Your hotel in Kathmandu, where the safari starts and ends.",
};

export const POKHARA: Stop = {
  name: "Pokhara",
  label: "Pokhara (Lakeside)",
  elevation: 822,
  lat: 28.21084,
  lng: 83.96065,
  placeDescription: "Your hotel in Lakeside, Pokhara, where the safari starts and ends.",
};

export const CHITWAN: Stop = {
  name: "Chitwan",
  label: "Sauraha, Chitwan",
  elevation: 150,
  lat: 27.58016,
  lng: 84.50231,
  placeDescription: "Jungle resort in Sauraha, on the Rapti River at the edge of Chitwan National Park.",
};

export const BARDIA: Stop = {
  name: "Bardia",
  label: "Thakurdwara, Bardia",
  elevation: 160,
  lat: 28.4499,
  lng: 81.24325,
  placeDescription: "Jungle lodge in Thakurdwara, beside the headquarters and main gate of Bardia National Park.",
};

/** Named in day titles only: the flight lands here, so it gets no pin of its own. */
export const NEPALGUNJ = { name: "Nepalgunj", elevation: 165 };

// ── Fees ────────────────────────────────────────────────────────────────────

/**
 * Park entry for foreign visitors, per person per day, at NPR 135 to the US$.
 * Chitwan: NPR 2,000 (SAARC NPR 1,000), from the park's regulation page and
 * 2025–26 news reports. Bardia: NPR 1,500 (SAARC NPR 750), from a March 2025
 * Kathmandu Post report; the park's own site does not list it.
 */
export const NPR_PER_USD = 135;
export const CHITWAN_FEE_NPR = 2000;
export const BARDIA_FEE_NPR = 1500;

// ── Prices ──────────────────────────────────────────────────────────────────

/**
 * Placeholder cost model, so the prices hang together across the twelve
 * pages; review the inputs before relying on them. Each band is priced for
 * the fewest travellers in it, so the figure covers the whole band. The
 * vehicle is a car for one to three people, a jeep or van for four to six, a
 * minibus up to twelve and a coach beyond.
 */
export type Costing = {
  /** Whole trip, per vehicle: [car, jeep/van, minibus, coach]. */
  vehicle: [number, number, number, number];
  /** Per traveller: flights, park fees and activities. */
  perPerson: number;
  nights: number;
  /** Per person per night, twin sharing, full board; a solo traveller pays 1.7×. */
  lodge: number;
  /** Per group: naturalist guides and anything else the group shares. */
  group: number;
};

const BANDS = ["1-1", "2-3", "4-6", "7-12", "13-100"];
const FEWEST = [1, 2, 4, 7, 13];
const VEHICLE_FOR_BAND = [0, 0, 1, 2, 3];
const MARGIN = 1.25;

export function priceBands(c: Costing): [string, number][] {
  return BANDS.map((band, i) => {
    const room = c.nights * c.lodge * (i === 0 ? 1.7 : 1);
    const cost = c.vehicle[VEHICLE_FOR_BAND[i]] / FEWEST[i] + c.group / FEWEST[i] + c.perPerson + room;
    return [band, Math.round((cost * MARGIN) / 5) * 5];
  });
}

// ── Photos ──────────────────────────────────────────────────────────────────

/**
 * The library's only wildlife photos, uploaded for the Chitwan Tour. The
 * Chitwan pages use them as captioned there; the Bardia pages use the same
 * shots with captions that do not say where they were taken.
 */
const CTW = "big-sky-treks/chitwan-tour/";
export const PHOTO = {
  rhino: `${CTW}1777132445804-chitwan-tour-gallery-4`,
  tiger: `${CTW}1777132425246-chitwan-tour-gallery-3`,
  elephants: `${CTW}1777132413804-chitwan-tour-gallery-1`,
  mahouts: `${CTW}1777132451479-chitwan-tour-gallery-5`,
  deer: `${CTW}1777132390081-chitwan-tour-hero-image`,
  stags: `${CTW}1777132440836-chitwan-tour-hero-image`,
  vulture: `${CTW}1777132420165-chitwan-tour-gallery-2`,
} as const;

export const CHITWAN_GALLERY: GalleryPhoto[] = [
  { id: PHOTO.rhino, alt: "One-horned rhinoceros resting in water", caption: "A greater one-horned rhinoceros cooling off in the water, the animal Chitwan is best known for." },
  { id: PHOTO.tiger, alt: "Bengal tiger splashing through shallow water", caption: "A Bengal tiger bounding through the shallows. Chitwan counted 145 tigers in the 2026 census, the most of any park in Nepal." },
  { id: PHOTO.elephants, alt: "Elephant family with a calf wading across a river in Chitwan", caption: "A family of elephants with a calf crossing the river in Chitwan National Park." },
  { id: PHOTO.deer, alt: "Spotted deer stags with tall antlers standing in green grass at the forest edge", caption: "Spotted deer stags at the edge of the forest, the deer you meet most often on a Chitwan safari." },
  { id: PHOTO.mahouts, alt: "Mahouts riding elephants across a river at sunset", caption: "Elephants and their mahouts crossing the river at sunset on the edge of Chitwan." },
  { id: PHOTO.stags, alt: "Herd of spotted deer stags with large antlers in tall grass", caption: "Spotted deer, or chital, in the grasslands of Chitwan National Park." },
  { id: PHOTO.vulture, alt: "Vulture perched on a bare tree branch", caption: "A vulture perched in a bare tree. Chitwan is one of Nepal's strongholds for these endangered birds." },
];

export const BARDIA_GALLERY: GalleryPhoto[] = [
  { id: PHOTO.tiger, alt: "Bengal tiger splashing through shallow water", caption: "A Bengal tiger in the shallows. Bardia's tigers come down to the river channels to drink and cool off in the hot months." },
  { id: PHOTO.elephants, alt: "Elephant family with a calf wading across a river", caption: "An elephant family with a calf wading across a river. Bardia is one of the few places in Nepal with a resident herd of wild elephants." },
  { id: PHOTO.rhino, alt: "One-horned rhinoceros resting in water", caption: "A greater one-horned rhinoceros cooling off in the water. Bardia's small population descends from rhinos moved here from Chitwan." },
  { id: PHOTO.deer, alt: "Spotted deer stags with tall antlers standing in green grass at the forest edge", caption: "Spotted deer stags at the forest edge, the tiger's most common prey in the Terai." },
  { id: PHOTO.stags, alt: "Herd of spotted deer stags with large antlers in tall grass", caption: "Spotted deer in tall grass, the kind of open grassland (phanta) that the jeep tracks cross." },
  { id: PHOTO.mahouts, alt: "Mahouts riding elephants across a river at sunset", caption: "Elephants and their mahouts crossing a river at sunset. Domestic elephants carry the park's anti-poaching patrols." },
  { id: PHOTO.vulture, alt: "Vulture perched on a bare tree branch", caption: "A vulture perched in a bare tree, one of the endangered birds of Nepal's lowland forests." },
];

/** The gallery with the hero photo first. */
export const galleryLedBy = (gallery: GalleryPhoto[], hero: string) => [
  ...gallery.filter((g) => g.id === hero),
  ...gallery.filter((g) => g.id !== hero),
];
