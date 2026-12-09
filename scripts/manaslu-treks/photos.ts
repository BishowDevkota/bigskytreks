import { PHOTO } from "../new-treks/photos";
import type { Exit } from "./stages";

/**
 * Gallery photos for the Manaslu family. The Manaslu and Tsum photos are the
 * ones on the original Manaslu Circuit and Tsum Valley pages; their alt text
 * and captions are kept here because those pages (and with them their gallery
 * rows) are replaced. The Annapurna photos are Big Sky Treks' own archive.
 */
export type GalleryPhoto = { id: string; alt: string; caption: string };

const MCT = "big-sky-treks/manaslu-circuit-trek/";
const TVT = "big-sky-treks/tsum-valley-trek/";

export const MANASLU = {
  larkeLa: {
    id: `${MCT}1775907095650-manaslu-circuit-trek-hero`,
    alt: "Group of trekkers under the Larke Pass 5106 m sign with prayer flags",
    caption: "A trekking group at Larke Pass (5,106 m), the high point of the Manaslu Circuit.",
  },
  summit: {
    id: `${MCT}1775907101956-manaslu-circuit-trek-gallery-4`,
    alt: "Twin summits of Manaslu against a deep blue sky",
    caption: "Manaslu (8,163 m), the eighth-highest mountain in the world.",
  },
  birendraLake: {
    id: `${MCT}1775907084438-manaslu-circuit-trek-gallery-2`,
    alt: "Turquoise glacial lake below a snow-capped peak",
    caption: "Birendra Lake beneath the Manaslu massif, a side trip from Samagaun.",
  },
  muleBridge: {
    id: `${MCT}1775907076889-manaslu-circuit-trek-galley-1`,
    alt: "Horses and people crossing a wooden bridge below a snow-covered peak",
    caption: "Mule trains crossing a wooden bridge in the shadow of the Manaslu range.",
  },
  stoneWalls: {
    id: `${MCT}1775907089563-manaslu-circuit-trek-galley-3`,
    alt: "Trekker in a red jacket walking a stone-walled path toward a snow peak",
    caption: "Walking between stone walls toward the snow peaks of the upper Budhi Gandaki valley.",
  },
  monastery: {
    id: `${MCT}1775907107915-manaslu-circuit-trek-galley-5`,
    alt: "Monastery roof and golden finial with Manaslu beyond",
    caption: "A monastery roof framing Manaslu, in the Tibetan Buddhist villages of the upper valley.",
  },
} satisfies Record<string, GalleryPhoto>;

export const TSUM = {
  village: {
    id: `${TVT}1775911093724-tsum-valley-trek-gallery-1`,
    alt: "Stone houses in a mountain village below snow-capped peaks",
    caption: "Stone houses of a Tsum valley village beneath snow-capped peaks.",
  },
  stupa: {
    id: `${TVT}1775911104276-tsum-valley-trek-gallery-3`,
    alt: "Stone chorten with a golden spire and prayer flags below snow peaks",
    caption: "A chorten hung with prayer flags, one of the many Buddhist monuments of the Tsum valley.",
  },
  chorten: {
    id: `${TVT}1775911109935-tsum-valley-trek-hero`,
    alt: "Whitewashed chorten beside a stone house below cloud-wrapped peaks",
    caption: "A whitewashed chorten beside a stone house, typical of the Tibetan Buddhist settlements of the Tsum valley.",
  },
  autumn: {
    id: `${TVT}1775911098605-tsum-valley-trek-gallery-2`,
    alt: "Hiker with a pink backpack on a red autumn hillside facing a glaciated peak",
    caption: "Climbing a hillside of autumn colour toward a glaciated peak.",
  },
  // The two snowbound pass photos are shown only on treks that cross the Larke La.
  snowFootprints: {
    id: `${TVT}1775911119493-tsum-valley-trek-gallery-5`,
    alt: "Prayer flags over a snowfield with footprints below a mountain wall",
    caption: "Footprints in fresh snow leading to the prayer flags on a high pass.",
  },
  snowPass: {
    id: `${TVT}1775911114534-tsum-valley-trek-gallery-4`,
    alt: "Trekkers at a cairn of prayer flags on a snowy pass below a vast ice wall",
    caption: "Prayer flags on a snowbound pass beneath a huge wall of ice and rock.",
  },
} satisfies Record<string, GalleryPhoto>;

const ANNAPURNA_CIRCUIT = [PHOTO.thorongLaGroup, PHOTO.manangPanorama, PHOTO.gangapurnaLake, PHOTO.muktinathTemple];

const EXIT_PHOTOS: Record<Exit, GalleryPhoto[]> = {
  muktinath: [PHOTO.muktinathSpouts, PHOTO.kagbeni, PHOTO.jomsom],
  poonHill: [PHOTO.tatopani, PHOTO.poonHillFlags, PHOTO.annapurnaSouthSunrise, PHOTO.ghorepaniNight],
  ghandruk: [PHOTO.poonHillFlags, PHOTO.tadapaniFishtail, PHOTO.ghandrukNight],
  australianCamp: [PHOTO.poonHillFlags, PHOTO.ghandrukNight, PHOTO.australianCamp, PHOTO.dhampus],
  abc: [PHOTO.abcSunrise, PHOTO.mbc, PHOTO.sanctuaryPanorama, PHOTO.chhomrong, PHOTO.jhinu],
  mardi: [PHOTO.mardiFishtail, PHOTO.mardiSunrise, PHOTO.mardiTeaHouse, PHOTO.mardiSunset],
  abcMardi: [PHOTO.mardiFishtail, PHOTO.mardiSunrise, PHOTO.abcSunrise, PHOTO.mbc, PHOTO.sanctuaryPanorama],
};

const strip = ({ id, alt, caption }: GalleryPhoto): GalleryPhoto => ({ id, alt, caption });

/** Photos for the gallery, in display order. */
export function buildGallery(f: { manaslu: boolean; tsum: boolean; annapurna: boolean; exit?: Exit }): GalleryPhoto[] {
  const m = MANASLU;
  const t = TSUM;
  const photos: GalleryPhoto[] = !f.manaslu
    ? [t.village, t.stupa, t.chorten, t.autumn]
    : f.annapurna
      ? [
          ...(f.tsum ? [t.village, t.stupa] : []),
          m.larkeLa,
          m.summit,
          ...(f.tsum ? [] : [m.birendraLake]),
          m.monastery,
          t.snowPass,
          ...ANNAPURNA_CIRCUIT,
          ...EXIT_PHOTOS[f.exit!],
        ]
      : f.tsum
        ? [t.village, t.stupa, t.chorten, t.autumn, m.larkeLa, m.summit, m.birendraLake, m.monastery, t.snowPass]
        : [m.larkeLa, m.summit, m.birendraLake, m.muleBridge, m.stoneWalls, m.monastery, t.snowPass, t.snowFootprints];
  return [...new Map(photos.map((ph) => [ph.id, strip(ph)])).values()];
}
