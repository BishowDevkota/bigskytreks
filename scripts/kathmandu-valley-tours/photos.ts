/**
 * Photos for the Kathmandu Valley tours. Every one is already on a page of
 * this site, so it is known to be in Cloudinary.
 *
 * The library has the company's own photos of Boudhanath, Bhaktapur and one
 * Durbar Square (through the arch; it looks like Patan, but nothing records
 * which). It has none of Swayambhunath, Pashupatinath, Patan's temples,
 * Changu Narayan, Kirtipur, Chobhar, Bungamati, Khokana, Panauti or Pharping.
 * Those galleries fill out with general valley photos, captioned without
 * claiming a place. Replace them with the company's own photos of each tour
 * as they become available.
 *
 * The Kathmandu Nagarkot Tour captions its riverside photo as Pashupatinath,
 * but the pagoda in it has a dark roof, not Pashupatinath's gilded one, so it
 * is captioned here without a place name.
 */
import { P as HIKE_PHOTOS } from "../kathmandu-day-hikes/photos";
import type { GalleryPhoto } from "./types";

type Photo = { id: string; alt: string };
const ph = (id: string, alt: string): Photo => ({ id: `big-sky-treks/${id}`, alt });

/** A photo with the caption it carries on this page. */
export const g = (p: Photo, caption: string): GalleryPhoto => ({ id: p.id, alt: p.alt, caption });

export const P = {
  ...HIKE_PHOTOS,
  boudhaSunset: ph("kathmandu-city-tour/1776757199069-kathmandu-city-tour-hero", "Boudhanath Stupa and its prayer flags in golden late-afternoon light"),
  riversideGhat: ph(
    "kathmandu-nagarkot-tour/1776758304914-kathmandu-nagarkot-tour-gallery-5",
    "Two-tiered pagoda temple and white shikhara shrines above a river ghat hung with festival flags",
  ),
};

/** Captions reused on several pages. */
export const C = {
  pagodaArch: "Pagoda temples and a king's column in one of the valley's royal Durbar Squares, framed by a carved archway.",
  brickTemple: "A brick shikhara temple on a stepped plinth, guarded by stone figures: a pattern repeated across the valley's Newar towns.",
  valleyCity: "Kathmandu spreading across the valley floor, ringed by the hills that hold its old towns and villages.",
  rimTown: "Brick houses on a hillside at the edge of the valley, with a snow peak beyond.",
  terraces: "Terraced fields and farmhouses, the countryside between the valley's old Newar towns.",
  riversideGhat: "A riverside temple and its white shrines decked in festival flags. Every river confluence in the valley is a sacred bathing place.",
  boudhaWheel: "The golden Dharma wheel and deer at the foot of Boudhanath, lit at dusk.",
  boudhaLit: "Boudhanath lit up after dark, when the evening circuit of the stupa is at its busiest.",
};
