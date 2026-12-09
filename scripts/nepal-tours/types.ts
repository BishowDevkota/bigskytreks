/**
 * Building blocks for the Nepal tour packages, pilgrim tours and jeep tours.
 *
 * A tour is a list of segments, one per day. Each segment carries the day as
 * it appears on the page, the places its title names with an elevation, what
 * it costs, and tags that pick the highlights, FAQs, inclusions, photos and
 * add-ons for the pages it appears on. The same day reads the same on every
 * page that uses it.
 */
import type { PackageDay } from "../tour-packages/types";
import type { V4 } from "./places";

export type Tag =
  // Kathmandu Valley
  | "ktm"
  | "ktmSights"
  | "patan"
  | "bhaktapur"
  | "villages"
  | "nagarkot"
  | "changuHike"
  | "dhulikhel"
  | "namobuddha"
  | "panauti"
  | "welcomeDinner"
  // Pokhara and the hills
  | "pokhara"
  | "driveKtmPokhara"
  | "pokharaSights"
  | "pokharaValley"
  | "hike1"
  | "hike2"
  | "pia"
  | "flyPokharaKtm"
  // The parks
  | "chitwan"
  | "chitwanFullJeep"
  | "bardiya"
  | "bardiyaWalk"
  | "bardiyaRaft"
  | "flyNepalgunj"
  | "longDriveWest"
  // Pilgrimage
  | "pashupatiAarti"
  | "hinduTemples"
  | "manakamana"
  | "muktinath"
  | "jomsomFlight"
  | "janakpur"
  | "lumbini"
  | "kapilvastu"
  | "buddhistKtm"
  | "pharping"
  | "kopan"
  // Jeep tours
  | "jeep"
  | "kaliGandaki"
  | "tatopani"
  | "marpha"
  | "kagbeni"
  | "upperMustang"
  | "manang"
  | "rara"
  | "karnali"
  | "jumla"
  | "guthichaur"
  | "ghandruk"
  | "acap"
  | "altitude"
  // Special interest
  | "education"
  | "family";

export type Cost = {
  /** Private car, van, minibus or coach for the day: [car, jeep/van, minibus, coach]. */
  vehicle?: V4;
  /** Hired 4WD jeep days at this rate; one jeep per six travellers. */
  jeep?: { days: number; rate: number };
  /** Per traveller: fees, fares, activities, meals not in the room rate. */
  perPerson?: number;
  /** The night's room, per person twin sharing (meals as the room type says). */
  room?: number;
  /** Per group: guides and anything else the group shares. */
  group?: number;
};

export type Seg = {
  day: PackageDay;
  /** Places the title names with an elevation, other than where the day ends. */
  places?: { name: string; elevation: number }[];
  cost: Cost;
  tags: Tag[];
};
