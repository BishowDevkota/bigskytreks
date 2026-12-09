import { HELAMBU, LANGTANG, TAMANG } from "../langtang-treks/photos";
import { MANASLU, TSUM } from "../manaslu-treks/photos";
import { PHOTO, SITE_PHOTO } from "../new-treks/photos";

/**
 * Gallery photos for the remote routes. Every photo is already on an existing
 * page of the site, which proves it is in Cloudinary.
 *
 * The library has photos of Mustang, Manang, the Annapurnas and the Khumbu,
 * but none yet of Dolpo, Kanchenjunga, Makalu, Karnali, the far west or
 * Humla. For those routes the galleries use photos from other parts of the
 * Himalaya with neutral captions that do not name a place — replace them with
 * the company's own photos of each route when they are available.
 */

export type GalleryPhoto = { id: string; alt: string; caption: string };

const ph = (id: string, alt: string, caption: string): GalleryPhoto => ({ id, alt, caption });
const recaption = (p: { id: string; alt: string }, caption: string): GalleryPhoto => ({ id: p.id, alt: p.alt, caption });

const ANNAPURNA = "big-sky-treks/annapurna-circuit-trek/";
const NABC = "big-sky-treks/north-annapurna-base-camp-trek/";
const JM = "big-sky-treks/jomsom-muktinath-trek/";
const MOHARE = "big-sky-treks/mohare-danda-trek/";
const EBC = "big-sky-treks/everest-base-camp-trek/";
const TPT = "big-sky-treks/three-pass-trek/";
const CHO = "big-sky-treks/ebc-chola-pass-trek/";
const KONGMA = "big-sky-treks/ebc-kongma-la-pass-trek/";
const GOKYO = "big-sky-treks/gokyo-lake-trek/";

// Neutral photos, captioned so they suit any remote Himalayan route.
const G = {
  tentsPool: ph(`${NABC}1775731796422-north-abc-gallery-1`, "Tents beside a still pool below a wall of snow-covered peaks", "A tented camp beside a still pool, below a wall of snow peaks."),
  glacialLake: ph(`${NABC}1775731756723-north-abc-gallery-3`, "Turquoise glacial lake in a valley below steep glaciated peaks", "A glacial lake held in a valley of moraine and ice."),
  lakeBoulder: ph(`${NABC}1775731766993-north-abc-hero`, "Trekker standing on a boulder above a turquoise glacial lake below snow peaks", "A trekker on a boulder above a turquoise glacial lake beneath the snow peaks."),
  sunsetCamp: ph(`${NABC}1775731787916-north-abc-gallery-5`, "Snow peak glowing red at sunset above lodges with red roofs", "Sunset turning a summit fiery red above a high base camp."),
  flagsCairn: ph(`${NABC}1775731863644-notrh-abc-gallery-6`, "Prayer flags on a snow-covered cairn with Himalayan peaks behind", "Prayer flags streaming from a cairn in the snow, surrounded by high peaks."),
  lakeShore: ph(`${NABC}1775731778972-north-abc-gallery-4`, "Trekker in a red jacket sitting on rocks beside a turquoise lake below a huge snow peak", "Resting on the shore of a glacial lake beneath a great snow-covered wall."),
  stoneVillage: ph(`${JM}1775719282054-jomsom-muktinath-trek-gallery-4`, "Flat-roofed stone houses of a Mustang village below snow peaks", "Flat-roofed stone houses below the snow peaks, typical of Nepal's trans-Himalayan villages."),
  porterValley: ph(`${JM}1775719290643-jomsom-muktinath-trek-gallery-1`, "Porter carrying a large bag on a gravel road above the Kali Gandaki valley", "A porter on the trail through a wide, dry Himalayan valley."),
  herdersHuts: ph(`${MOHARE}1775749304887-mohare-danda-trek-gallery-3`, "Wooden herders' huts on a ridge with Dhaulagiri behind", "Herders' huts on a high ridge, with the snow peaks behind."),
  terraces: ph(`${MOHARE}1775749298584-mohare-danda-trek-gallery-2`, "Terraced farmland and houses on a sunlit hillside", "Terraced fields and farmhouses on the hillsides of the middle hills."),
  slateVillage: ph(`${MOHARE}1775749315253-mohare-danda-trek-gallery-4`, "Stone houses with slate roofs in a hill village", "Stone houses with slate roofs in a traditional hill village."),
  cloudSunrise: ph(`${MOHARE}1775749321787-mohare-danda-trek-gallery-5`, "Annapurna range glowing pink at sunrise above a sea of clouds", "Sunrise on the high peaks over a sea of cloud."),
  peakLateSun: ph(`${EBC}1776048754580-everest-base-camp-trek-gallery-1`, "Snow peak glowing in late sun above the clouds", "A Himalayan peak lit by the late afternoon sun above the clouds."),
  snowyPass: ph(`${TPT}1776480464618-three-pass-trek-gallery-1`, "Trekker standing on a snowy pass between cairns hung with prayer flags", "Standing on a snowbound pass among the prayer flags."),
  flagsSnow: ph(`${TPT}1776480611696-three-pass-trek-gallery-3`, "Prayer flags strung from a cairn on a snowy pass", "Prayer flags streaming from a cairn on a snow-covered pass."),
  cairnPlateau: ph(`${TPT}1776479776263-three-pass-trek-gallery-4`, "Tall stone cairn with prayer flags on a snowy plateau", "A stone cairn hung with prayer flags on the snowfield of a high pass."),
  glacierLakeTrekker: ph(`${TPT}1776479721261-three-pass-trek-gallery-2`, "Trekker standing on a rock above a turquoise glacial lake below a towering peak", "A trekker on a boulder above a glacial lake, with the peaks towering overhead."),
  snowfield: ph(`${CHO}1776482638147-chola-pass-trek-gallery-1`, "Trekkers crossing a snowfield on the Cho La glacier under bright sun", "Trekkers crossing the snow of a glacier pass under a bright sun."),
  iceWall: ph(`${CHO}1776482652232-chola-pass-trek-gallery-3`, "Two trekkers walking on snow below a steep rock and ice face", "Trekkers in the snow beneath a steep wall of rock and ice."),
  eveningPeaks: ph(`${CHO}1776482658630-chola-pass-trek-hero`, "Jagged Khumbu peaks catching the evening light", "Jagged peaks catching the last light of evening."),
  moraine: ph(`${KONGMA}1776313183317-Kongma-La-pass-gallery-1`, "Lone trekker crossing a rocky moraine valley below snow peaks", "A lone trekker crossing a moraine valley below the snow peaks."),
  cloudFlags: ph(`${KONGMA}1776313214904-kongma-la-pass-gallery-2`, "Prayer flags on a stone cairn below a cloud-wrapped snow peak", "Prayer flags on a cairn beneath a cloud-wrapped snow peak."),
  basinLake: ph(`${KONGMA}1776313159246-kongma-la-pass-trek-hero`, "Turquoise glacial lake in a rocky basin below a wall of snow peaks", "A glacial lake in a rocky basin below a wall of snow peaks."),
  reflection: ph(`${GOKYO}1776612031282-gokyo-lake-trek-gallery-2`, "Snow-covered peaks reflected in the still water of a Gokyo lake", "Snow peaks mirrored in the still water of a high lake."),
  thumbsUp: ph(`${EBC}1776048787313-everest-base-camp-trek-gallery-4`, "Smiling trekker giving a thumbs-up on a snowy trail", "A thumbs-up on a snowy high trail."),
  celebrate: ph(`${ANNAPURNA}1775036194139-annapurna-circuit-trek-gallery-3`, "Smiling trekker with arms outstretched on a rocky high trail with prayer flags", "A trekker celebrating on a rocky high trail marked out with prayer flags."),
  polesSnow: ph(`${ANNAPURNA}1775036175973-annapurna-circuit-trek-gallery-5`, "Trekking poles planted in snow, facing a range of snow-capped mountains", "Trekking poles planted in the snow above the tree line."),
  rhododendron: recaption(PHOTO.rhododendrons, "Rhododendrons in bloom in the forests of the middle hills."),
  muleBridge: recaption(MANASLU.muleBridge, "Mule trains crossing a wooden bridge on an old trade route."),
  stoneWalls: recaption(MANASLU.stoneWalls, "Walking between stone walls toward the snow peaks of a high valley."),
  chorten: recaption(TSUM.stupa, "A chorten hung with prayer flags beside the trail, a landmark of the Tibetan Buddhist valleys."),
  whiteChorten: recaption(TSUM.chorten, "A whitewashed chorten beside a stone house in a Tibetan Buddhist village."),
  autumnHill: recaption(TSUM.autumn, "Climbing a hillside of autumn colour toward a glaciated peak."),
  snowPass: recaption(TSUM.snowPass, "Prayer flags on a snowbound pass beneath a huge wall of ice and rock."),
  footprints: recaption(TSUM.snowFootprints, "Footprints in fresh snow leading to the prayer flags on a high pass."),
  tamangHouses: recaption(TAMANG[0], "Stone houses with timber-shingle roofs crowded on a hillside."),
  flagHill: recaption(TAMANG[2], "A forest of prayer flags on a hilltop in front of a snow peak."),
  grazing: recaption(TAMANG[4], "Grazing land and stone walls high on the hills, facing a range of snow peaks."),
  stupaPorters: recaption(TAMANG[5], "Porters carrying loads past a white stupa, with the Himalaya rising behind."),
  hilltopPanorama: recaption(HELAMBU[0], "Prayer flags on a hilltop, with the Himalaya stretching across the horizon."),
  trailPanorama: recaption(HELAMBU[1], "A trekker pausing on the trail to take in a long wall of snow peaks."),
  bridge: recaption(LANGTANG[0], "A suspension bridge over a mountain river, one of many crossings on a Himalayan trail."),
  horseTrail: recaption(LANGTANG[4], "Riding a pony along a stone trail toward a mountain village."),
  khopraYak: recaption(PHOTO.khopraYak, "A yak in the mossy rhododendron forest of the middle hills."),
  khopraSteps: recaption(PHOTO.khopraSteps, "Stone steps on a forest ridge trail."),
};

/** Mustang, the Kali Gandaki and Manang: Big Sky Treks' own photos of those places. */
export const MUSTANG_PHOTOS: GalleryPhoto[] = [PHOTO.kagbeni, PHOTO.kagbeniFields, PHOTO.jomsom, PHOTO.kaliGandakiGorge, PHOTO.muktinathView, G.stoneVillage].map(
  ({ id, alt, caption }) => ({ id, alt, caption }),
);
export const DHAULAGIRI_PHOTOS: GalleryPhoto[] = [
  recaption(PHOTO.muktinathView, "The Dhaulagiri range, the mountains this trek circles."),
  recaption(PHOTO.marpha, "Marpha, the whitewashed Thakali village of apples, where the circuit comes down to the Kali Gandaki."),
  recaption(PHOTO.jomsom, "Jomsom, Mustang's district headquarters, at the end of the trek."),
  G.tentsPool,
  G.herdersHuts,
  G.snowPass,
];
export const GURJA_PHOTOS: GalleryPhoto[] = [G.herdersHuts, G.slateVillage, G.terraces, G.cloudSunrise, G.khopraYak, G.rhododendron];
export const MANANG_PHOTOS: GalleryPhoto[] = [
  ...[PHOTO.manangSunset, PHOTO.gangapurnaLake, PHOTO.manangPanorama, PHOTO.pisangView].map(({ id, alt, caption }) => ({ id, alt, caption })),
  ph(SITE_PHOTO.tilichoCairn, "Stone cairn above the turquoise water of Tilicho Lake", "A stone cairn above the turquoise water of Tilicho Lake."),
  ph(SITE_PHOTO.tilichoHero, "Trekker with poles standing on rocks beside the frozen surface of Tilicho Lake", "Tilicho Lake frozen over in winter, beneath the snow slopes of Tilicho Peak."),
];
export const NARPHU_PHOTOS: GalleryPhoto[] = [
  ...[PHOTO.manangSunset, PHOTO.pisangView, PHOTO.manangPanorama, PHOTO.gangapurnaLake].map(({ id, alt, caption }) => ({ id, alt, caption })),
  G.whiteChorten,
  G.snowPass,
];
export const SARIBUNG_PHOTOS: GalleryPhoto[] = [...MUSTANG_PHOTOS.slice(0, 4), G.snowfield, G.iceWall];
export const DAMODAR_PHOTOS: GalleryPhoto[] = [...MUSTANG_PHOTOS.slice(0, 5), G.basinLake];
export const LAPCHI_PHOTOS: GalleryPhoto[] = [G.chorten, G.whiteChorten, G.stupaPorters, G.flagHill, G.bridge, G.autumnHill];

/** Neutral sets for the routes the library has no photos of yet. */
export const DOLPO_PHOTOS: GalleryPhoto[] = [G.stoneVillage, G.porterValley, G.chorten, G.lakeBoulder, G.snowPass, G.tentsPool];
export const DOLPO_HIGH_PHOTOS: GalleryPhoto[] = [G.stoneVillage, G.chorten, G.footprints, G.flagsCairn, G.tentsPool, G.porterValley];
export const KANCHENJUNGA_PHOTOS: GalleryPhoto[] = [G.peakLateSun, G.moraine, G.sunsetCamp, G.bridge, G.glacialLake, G.cloudFlags];
export const EAST_HILLS_PHOTOS: GalleryPhoto[] = [G.rhododendron, G.terraces, G.slateVillage, G.cloudSunrise, G.hilltopPanorama, G.khopraSteps];
export const MAKALU_PHOTOS: GalleryPhoto[] = [G.eveningPeaks, G.moraine, G.glacierLakeTrekker, G.autumnHill, G.bridge, G.sunsetCamp];
export const SHERPANI_PHOTOS: GalleryPhoto[] = [G.iceWall, G.snowfield, G.snowyPass, G.eveningPeaks, G.moraine, G.cairnPlateau];
export const KHUMBU_PHOTOS: GalleryPhoto[] = [G.snowyPass, G.flagsSnow, G.basinLake, G.eveningPeaks, G.thumbsUp, G.moraine];
export const ROLWALING_PHOTOS: GalleryPhoto[] = [G.glacierLakeTrekker, G.iceWall, G.snowyPass, G.cairnPlateau, G.whiteChorten, G.bridge];
export const NUMBUR_PHOTOS: GalleryPhoto[] = [G.grazing, G.khopraYak, G.rhododendron, G.herdersHuts, G.trailPanorama, G.flagHill];
export const RARA_PHOTOS: GalleryPhoto[] = [G.reflection, G.terraces, G.slateVillage, G.horseTrail, G.khopraSteps, G.trailPanorama];
export const FARWEST_PHOTOS: GalleryPhoto[] = [G.herdersHuts, G.terraces, G.hilltopPanorama, G.autumnHill, G.tentsPool, G.peakLateSun];
export const PILGRIM_PHOTOS: GalleryPhoto[] = [G.flagHill, G.hilltopPanorama, G.cloudSunrise, G.terraces, G.tentsPool, G.grazing];
export const HUMLA_PHOTOS: GalleryPhoto[] = [G.stoneVillage, G.porterValley, G.chorten, G.muleBridge, G.stoneWalls, G.flagsCairn];
export const EVEREST_ROUTE_PHOTOS: GalleryPhoto[] = [G.trailPanorama, G.terraces, G.bridge, G.stupaPorters, G.rhododendron, G.eveningPeaks];
export const TILICHO_PHOTOS = MANANG_PHOTOS;
