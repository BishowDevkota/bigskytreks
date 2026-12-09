/**
 * Gallery photos for the trek-and-tour packages. Every photo is already on a
 * page of this site, with the alt text and caption it has there: the trek
 * photos from the standalone Poon Hill, Mardi Himal, Annapurna Base Camp,
 * Everest View, Everest Base Camp, Langtang Valley and Gosaikunda pages, and
 * the Kathmandu, Pokhara and Chitwan photos from the Nepal tours. There is no
 * photo of the Seti River in the library, so the rafting page has none.
 */
import { GOSAIKUNDA, LANGTANG } from "../langtang-treks/photos";
import { PHOTO } from "../new-treks/photos";
import { photo } from "../nepal-tours/places";
import type { GalleryPhoto } from "../tour-packages/types";
import type { Trek } from "./days";

const g = (id: string, alt: string, caption: string): GalleryPhoto => ({ id: `big-sky-treks/${id}`, alt, caption });
const a = (p: { id: string; alt: string; caption: string }): GalleryPhoto => ({ id: p.id, alt: p.alt, caption: p.caption });

const EV = "everest-view-trek/";
const EBC = "everest-base-camp-trek/";
const ABC = "annapurna-base-camp-trek/";

/** The trek's photos, the hero first. */
export const TREK_PHOTOS: Record<Trek, GalleryPhoto[]> = {
  poonHill: [
    a(PHOTO.poonHillFlags),
    g("ghorepani-poonhill-trek/1774970573509-ghorepani-poon-hill-trek-gallery-5", "Trekker standing by the Poon Hill 3210 m sign and viewing tower, with Dhaulagiri behind", "At the top of Poon Hill (3,210 m), with Dhaulagiri rising to the west."),
    a(PHOTO.annapurnaSouthSunrise),
    a(PHOTO.ghorepaniNight),
    a(PHOTO.rhododendrons),
    a(PHOTO.tadapaniFishtail),
  ],
  mardi: [a(PHOTO.mardiFishtail), a(PHOTO.mardiSunrise), a(PHOTO.mardiSunset), a(PHOTO.mardiTeaHouse), a(PHOTO.mardiAnnapurnas)],
  abc: [
    a(PHOTO.abcSunrise),
    a(PHOTO.abcTrail),
    a(PHOTO.mbc),
    a(PHOTO.fishtailSunset),
    g(`${ABC}1774884875845-annapurna-base-camp-gallery-4`, "Group of trekkers posing on the trail below Machhapuchhre, with cloud filling the valley", "A trekking group near Annapurna Base Camp, with Machhapuchhre above and cloud pooling in the valley below."),
  ],
  everestView: [
    g(`${EV}1776668319949-everest-view-trek-gallery-4`, "Trail traversing a pine-covered hillside toward Everest and Lhotse", "The trail contouring above the Dudh Koshi, with Everest and Lhotse at the head of the valley."),
    g(`${EV}1776668310331-everest-view-trek-gallery-3`, "Namche Bazaar seen from the hillside above, with snow peaks behind", "Namche Bazaar from the hill above town, the climb that leads on to the Everest View Hotel."),
    g(`${EV}1776668305065-everest-view-trek-gallery-2`, "Ama Dablam rising through the clouds", "Ama Dablam rising out of the clouds, one of the finest views on the Everest View trek."),
    g(`${EV}1776668301027-everest-view-trek-gallery-1`, "Two trekkers walking across a dry grassy plateau toward snow peaks", "Crossing the open plateau above Namche Bazaar on the way to the Everest View Hotel."),
    g(`${EV}1776668314400-everest-view-trek-hero`, "Snow peaks glowing at sunset above a pine forest and lodges", "Evening light on the peaks above the pine forest of the Everest View trek."),
  ],
  ebc: [
    g(`${EBC}1776048781910-everest-base-camp-trek-hero`, "Trekker with a camera on the trail, with Ama Dablam behind", "A trekker on the trail through the Khumbu, with Ama Dablam behind."),
    g(`${EBC}1776048759254-everest-base-camp-trek-gallery-2`, "Colourful houses of Namche Bazaar in a horseshoe-shaped valley below snow peaks", "Namche Bazaar, the Sherpa trading town where trekkers spend an acclimatisation day."),
    g(`${EBC}1776048766301-everest-base-camp-trek-gallery-3`, "Ama Dablam's pointed summit against a clear blue sky", "Ama Dablam (6,812 m), the most striking peak on the Everest Base Camp trail."),
    g("ebc-chola-pass-trek/1776482642246-chola-pass-trek-gallery-2", "Pumori rising above the lodges of Gorak Shep", "Pumori rising above the lodges of Gorak Shep, the last settlement before Everest Base Camp."),
    g(`${EBC}1776048787313-everest-base-camp-trek-gallery-4`, "Smiling trekker giving a thumbs-up on a snowy trail", "A thumbs-up on the snowy trail high in the Khumbu valley."),
    g(`${EBC}1776048754580-everest-base-camp-trek-gallery-1`, "Snow peak glowing in late sun above the clouds", "A Khumbu peak lit by the late afternoon sun on the way to Everest Base Camp."),
  ],
  langtang: [LANGTANG[1], LANGTANG[0], LANGTANG[2], LANGTANG[3], LANGTANG[4]],
  gosaikunda: [GOSAIKUNDA[0], GOSAIKUNDA[1], GOSAIKUNDA[2], GOSAIKUNDA[3], GOSAIKUNDA[4]],
};

/** The tour's photos, after the trek's. */
export const CITY_PHOTOS = {
  chitwan: [photo("rhino"), photo("elephants"), photo("deer")],
  pokhara: [photo("phewaDawn"), photo("paraglider"), photo("peacePagoda")],
  /** For the Poon Hill and rafting trip, which has Pokhara but no sightseeing day there. */
  lakeside: [photo("phewaBoats"), photo("paraglider")],
  kathmandu: [photo("boudhaEvening"), photo("bhaktapurSquare")],
};
