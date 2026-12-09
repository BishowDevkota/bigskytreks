/**
 * Hero and gallery photos for the Climbing category.
 *
 * The library has no climbing photos yet — no ropes, crampons or summits — so
 * every climb borrows from the trek galleries of the valley it is climbed
 * from. A photo that names a place is used only on climbs that pass that
 * place (Ama Dablam and Namche for the Everest-trail climbs, the Sanctuary for
 * the Sanctuary peaks); the Tibet, Karakoram and remote pools use photos whose
 * captions name nowhere. The runner checks every id is already on a page,
 * which proves it is in Cloudinary. Replace these with the company's own
 * climbing photos as they become available.
 */
import { PHOTO } from "../new-treks/photos";
import { LANGTANG } from "../langtang-treks/photos";
import { MANASLU } from "../manaslu-treks/photos";
import {
  DHAULAGIRI_PHOTOS, DOLPO_HIGH_PHOTOS, GURJA_PHOTOS, KANCHENJUNGA_PHOTOS, KHUMBU_PHOTOS, LAPCHI_PHOTOS,
  MAKALU_PHOTOS, MANANG_PHOTOS, NARPHU_PHOTOS, ROLWALING_PHOTOS, SARIBUNG_PHOTOS, SHERPANI_PHOTOS,
  type GalleryPhoto,
} from "../remote-treks/photos";

const ph = (id: string, alt: string, caption: string): GalleryPhoto => ({ id, alt, caption });
const recaption = (p: { id: string; alt: string }, caption: string): GalleryPhoto => ({ id: p.id, alt: p.alt, caption });

const EBC = "big-sky-treks/everest-base-camp-trek/";
const CHO = "big-sky-treks/ebc-chola-pass-trek/";
const TPT = "big-sky-treks/three-pass-trek/";
const KONGMA = "big-sky-treks/ebc-kongma-la-pass-trek/";
const GOKYO = "big-sky-treks/gokyo-lake-trek/";
const EVV = "big-sky-treks/everest-view-trek/";
const MARDI = "big-sky-treks/mardi-himal-trek/";
const ABC = "big-sky-treks/annapurna-base-camp-trek/";
const LANG = "big-sky-treks/langtang-valley-trek/";
const NABC = "big-sky-treks/north-annapurna-base-camp-trek/";
const JM = "big-sky-treks/jomsom-muktinath-trek/";

const K = {
  amaDablam: ph(`${EBC}1776048766301-everest-base-camp-trek-gallery-3`, "Ama Dablam's pointed summit against a clear blue sky", "Ama Dablam (6,812 m), the most striking peak on the Everest trail."),
  trekkerAmaDablam: ph(`${EBC}1776048781910-everest-base-camp-trek-hero`, "Trekker with a camera on the trail, with Ama Dablam behind", "On the trail through the Khumbu, with Ama Dablam behind."),
  everestNuptse: ph(`${EBC}1776048794241-everest-base-camp-trek-gallery-5`, "Mount Everest and Nuptse above the Khumbu Glacier", "Everest (8,849 m) rising behind Nuptse, above the Khumbu Glacier near Base Camp."),
  pumori: ph(`${CHO}1776482642246-chola-pass-trek-gallery-2`, "Pumori rising above the lodges of Gorak Shep", "Pumori rising above the lodges of Gorak Shep, the last settlement below Everest Base Camp."),
  trailAboveNamche: ph(`${CHO}1776482666560-chola-pass-trek-gallery-5`, "Trekker walking a dry hillside trail toward Everest, Lhotse and Ama Dablam", "The trail above Namche Bazaar, with Everest, Lhotse and Ama Dablam ahead."),
  everestSunrise: ph(`${TPT}1776479803092-three-pass-trek-gallery-5`, "Everest and Nuptse summits glowing orange at sunrise", "First light on the summits of Everest and Nuptse, seen from the upper Khumbu."),
  khumbuLodges: ph(`${KONGMA}1776313282982-kongma-la-pass-trek-gallery-4`, "Lodges on the moraine of the Khumbu Glacier below snow-capped peaks", "Lodges at the edge of the Khumbu Glacier, below the snow peaks."),
  namche: ph(`${EVV}1776668325808-everest-view-trek-gallery-5`, "Lodges and houses of Namche Bazaar below snow-capped peaks", "Namche Bazaar, the Sherpa capital and the first acclimatisation stop in the Khumbu."),
  gokyo: ph(`${GOKYO}1776612041442-gokyo-lake-trek-hero`, "Gokyo village on the shore of a blue lake below snow peaks", "Gokyo village on the shore of Dudh Pokhari, the third of the Gokyo lakes."),
  gokyoSunset: ph(`${GOKYO}1776612036084-gokyo-lake-trek-gallery-3`, "Orange sunset sky over a Gokyo lake and the Ngozumpa Glacier", "Sunset over the Gokyo lakes and the rubble of the Ngozumpa Glacier."),
  ngozumpa: ph(`${KONGMA}1776313306271-kongma-la-pass-trek-gallery-5`, "The Ngozumpa Glacier beside a turquoise Gokyo lake, below snow peaks", "The Ngozumpa Glacier, the longest in Nepal, beside the Gokyo lakes."),
  gokyoYak: ph(`${GOKYO}1776612052017-gokyo-lake-trek-gallery-5`, "Yak resting on a ridge above a turquoise Gokyo lake and the Ngozumpa Glacier", "A yak resting above a Gokyo lake, with the Ngozumpa Glacier below."),
};

const A = {
  mardiHero: ph(`${MARDI}1774957945711-mardi-himal-trek-hero`, "Trekker holding the Nepal flag on a snowy rock ridge below Annapurna peaks", "The Nepali flag raised on the Mardi Himal ridge, below the Annapurna range."),
  mardiBinoculars: ph(`${MARDI}1774957955170-mardi-hiaml-trek-gallery-1`, "Two trekkers looking through binoculars in front of Annapurna South", "Scanning the face of Annapurna South from the Mardi Himal ridge."),
  mardiRidge: ph(`${MARDI}1774957959707-mardi-hiaml-trek-gallery-2`, "Two trekkers on a ridge facing Machhapuchhre", "Walking the Mardi Himal ridge straight toward the fishtail peak of Machhapuchhre."),
  mardiRocks: ph(`${MARDI}1774957971403-mardi-hiaml-trek-gallery-4`, "Two trekkers sitting on rocks below a snow-covered peak", "A rest on the rocks below the snowfields of the Annapurna range."),
  abcCouple: ph(`${ABC}1774884940270-annapurna-base-camp-gallery-5`, "Couple embracing beside prayer flags at Annapurna Base Camp, with Machhapuchhre behind", "Prayer flags at Annapurna Base Camp, with Machhapuchhre behind."),
};

const LANGTANG_EXTRA = [
  ph(`${LANG}1775561862416-langtang-valley-trek-gallery-1`, "Snow-capped peaks of the Langtang range above a brown hillside", "The Langtang range, which fills the northern skyline above the valley."),
  ph(`${LANG}1775561721367-langtang-valley-trek-gallery-3`, "Trekker in a blue jacket standing on a rocky riverbank below snow peaks", "Beside the Langtang Khola, with snow peaks at the head of the valley."),
  ph(`${LANG}1775561727221-langtang-valley-trek-gallery-4`, "White stupa and tall prayer flags below snow-covered peaks", "A white stupa and tall prayer flags, a landmark of the Langtang valley."),
];

// Neutral photos whose captions name no place — for the Hinku, Tibet and the Karakoram.
const N = {
  snowfield: ph(`${CHO}1776482638147-chola-pass-trek-gallery-1`, "Climbers crossing a snowfield on a glacier under bright sun", "Crossing the snow of a glacier under a bright sun."),
  iceWall: ph(`${CHO}1776482652232-chola-pass-trek-gallery-3`, "Two climbers walking on snow below a steep rock and ice face", "On the snow beneath a steep wall of rock and ice."),
  eveningPeaks: ph(`${CHO}1776482658630-chola-pass-trek-hero`, "Jagged peaks catching the evening light", "Jagged peaks catching the last light of evening."),
  moraine: ph(`${KONGMA}1776313183317-Kongma-La-pass-gallery-1`, "Lone figure crossing a rocky moraine valley below snow peaks", "Crossing a moraine valley below the snow peaks."),
  peakLateSun: ph(`${EBC}1776048754580-everest-base-camp-trek-gallery-1`, "Snow peak glowing in late sun above the clouds", "A Himalayan peak lit by the late afternoon sun above the clouds."),
  tentsPool: ph(`${NABC}1775731796422-north-abc-gallery-1`, "Tents beside a still pool below a wall of snow-covered peaks", "A tented camp beside a still pool, below a wall of snow peaks."),
  glacialLake: ph(`${NABC}1775731756723-north-abc-gallery-3`, "Turquoise glacial lake in a valley below steep glaciated peaks", "A glacial lake held in a valley of moraine and ice."),
  flagsCairn: ph(`${NABC}1775731863644-notrh-abc-gallery-6`, "Prayer flags on a snow-covered cairn with high peaks behind", "Prayer flags streaming from a cairn in the snow, surrounded by high peaks."),
  stoneVillage: ph(`${JM}1775719282054-jomsom-muktinath-trek-gallery-4`, "Flat-roofed stone houses of a trans-Himalayan village below snow peaks", "Flat-roofed stone houses below the snow peaks, typical of the villages of the Tibetan plateau's edge."),
  cairnPlateau: ph(`${TPT}1776479776263-three-pass-trek-gallery-4`, "Tall stone cairn with prayer flags on a snowy plateau", "A stone cairn hung with prayer flags on a high snowfield."),
};

export type PhotoArea =
  | "khumbu" | "gokyo" | "hinku" | "makalu" | "rolwaling" | "manang" | "thorong" | "sanctuary" | "mardi"
  | "langtang" | "jugal" | "manaslu" | "narphu" | "mustang" | "dhaulagiri" | "dolpo" | "gurja"
  | "kanchenjunga" | "tibet" | "karakoram";

const POOLS: Record<PhotoArea, GalleryPhoto[]> = {
  khumbu: [K.amaDablam, K.everestNuptse, K.trailAboveNamche, K.pumori, K.everestSunrise, K.trekkerAmaDablam, K.namche, K.khumbuLodges, ...KHUMBU_PHOTOS],
  gokyo: [K.gokyo, K.ngozumpa, K.gokyoSunset, K.gokyoYak, K.trailAboveNamche, K.namche, ...KHUMBU_PHOTOS.slice(0, 2)],
  hinku: [...SHERPANI_PHOTOS, N.peakLateSun, N.glacialLake],
  makalu: MAKALU_PHOTOS,
  rolwaling: ROLWALING_PHOTOS,
  manang: [recaption(PHOTO.pisangView, PHOTO.pisangView.caption), ...MANANG_PHOTOS],
  thorong: [recaption(PHOTO.thorongLaSnow, PHOTO.thorongLaSnow.caption), recaption(PHOTO.pisangView, PHOTO.pisangView.caption), ...MANANG_PHOTOS],
  sanctuary: [PHOTO.abcSunrise, PHOTO.sanctuaryPanorama, PHOTO.mbc, PHOTO.abcTrail, PHOTO.fishtailDovan, A.abcCouple, PHOTO.fishtailSunset, PHOTO.deurali],
  mardi: [A.mardiRidge, A.mardiHero, A.mardiBinoculars, PHOTO.mardiFishtail, PHOTO.mardiSunset, A.mardiRocks],
  langtang: [...LANGTANG_EXTRA, ...LANGTANG],
  jugal: LAPCHI_PHOTOS,
  manaslu: Object.values(MANASLU),
  narphu: NARPHU_PHOTOS,
  mustang: SARIBUNG_PHOTOS,
  dhaulagiri: DHAULAGIRI_PHOTOS,
  dolpo: DOLPO_HIGH_PHOTOS,
  gurja: GURJA_PHOTOS,
  kanchenjunga: KANCHENJUNGA_PHOTOS,
  tibet: [N.stoneVillage, N.flagsCairn, N.snowfield, N.iceWall, N.eveningPeaks, N.cairnPlateau, N.peakLateSun, N.tentsPool],
  karakoram: [N.moraine, N.iceWall, N.snowfield, N.eveningPeaks, N.tentsPool, N.glacialLake, N.peakLateSun],
};

/**
 * Six photos for a climb from its area's pool, rotated by `offset` so climbs
 * from the same valley do not open on the same picture. The first is the hero.
 */
export function photosFor(area: PhotoArea, offset: number): GalleryPhoto[] {
  const pool = POOLS[area];
  const seen = new Set<string>();
  const unique = pool.filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)));
  const n = Math.min(6, unique.length);
  return Array.from({ length: n }, (_, i) => unique[(offset + i) % unique.length]);
}
