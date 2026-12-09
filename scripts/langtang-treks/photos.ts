import type { Facts } from "./content";

/**
 * Gallery photos for the Langtang region: the photos already on the
 * Langtang Valley, Gosaikunda, Tamang Heritage and Helambu pages, with the
 * alt text and captions written for them there.
 */
export type GalleryPhoto = { id: string; alt: string; caption: string };

const photo = (id: string, alt: string, caption: string): GalleryPhoto => ({ id, alt, caption });

const LV = "big-sky-treks/langtang-valley-trek/";
const GK = "big-sky-treks/gosaikunda-lake-trek/";
const TH = "big-sky-treks/tamang-heritage-trek/";
const HE = "big-sky-treks/helambu-trek/";

export const LANGTANG = [
  photo(`${LV}1775561737723-langtang-valley-trek-hero`, "Trekker sitting at the end of a suspension bridge in a mountain valley", "A suspension bridge in the Langtang valley, one of several river crossings on the way to Kyanjin Gompa."),
  photo(`${LV}1775561727221-langtang-valley-trek-gallery-4`, "White stupa and tall prayer flags below snow-covered peaks", "A white stupa and tall prayer flags in the upper Langtang valley."),
  photo(`${LV}1775561862416-langtang-valley-trek-gallery-1`, "Snow-capped Langtang peaks above a brown hillside", "The snow peaks of the Langtang range above the open upper slopes of the valley."),
  photo(`${LV}1775561721367-langtang-valley-trek-gallery-3`, "Trekker in a blue jacket standing on a rocky riverbank below snow peaks", "A trekker beside the Langtang Khola, with snow peaks at the head of the valley."),
  photo(`${LV}1775561758805-langtang-valley-trek-gallery-1`, "Child riding a horse led along a stone trail toward a mountain village", "Riding toward a village in the upper Langtang valley, under the glaciers of the Langtang range."),
  photo(`${LV}1775561732410-langtang-valley-trek-gallery-5`, "Father and son smiling in a selfie on the trail", "A father and son on the Langtang Valley trail."),
];

export const GOSAIKUNDA = [
  photo(`${GK}1775622101511-gosaikunda-lake-trek-gallery-4`, "Person in a red jacket sitting on rocks above a green alpine lake", "Gosaikunda (4,380 m) in its rocky basin, the lake thousands of pilgrims visit at Janai Purnima."),
  photo(`${GK}1775622084033-gosaikunda-lake-trek`, "Man praying with folded hands at a Shiva shrine beside Gosaikunda lake", "Prayers at the Shiva shrine on the shore of Gosaikunda, a lake sacred to Hindus and Buddhists alike."),
  photo(`${GK}1775622089632-gosaikunda-lake-trek-gallery-2`, "Hiker with trekking poles on a snowy ridge facing the Langtang range", "Climbing the snowy ridge toward Gosaikunda, with the Langtang range across the valley."),
  photo(`${GK}1775622079536-gosaikunda-lake-trek-gallery-1`, "Trekker stacking stones into a cairn on the shore of Gosaikunda lake", "Adding a stone to the cairns on the shore of Gosaikunda, a custom among visitors to the lake."),
  photo(`${GK}1775622108643-gosaikunda-lake-trek-gallery-5`, "Two trekkers climbing a snow-covered ridge under a blue sky", "Trekkers climbing a snow-covered ridge on the way to Gosaikunda."),
  photo(`${GK}1775622096856-gosaikunda-lake-trek-gallery-3`, "Trekker in a green jacket standing by a small white shrine in the snow", "A greeting from a snowy ridge on the Gosaikunda trail, beside a small wayside shrine."),
];

export const TAMANG = [
  photo(`${TH}1775629261313-tamang-heritage-trek-gallery-3`, "Stone houses with wooden shingle roofs crowded on a hillside", "Stone houses with timber-shingle roofs in a traditional Tamang village."),
  photo(`${TH}1775629250191-tamang-heritage-trek-gallery-2`, "Woman in a traditional striped apron looking out at a snow-covered mountain under prayer flags", "A woman in traditional dress looking out to the snow peaks, under strings of prayer flags."),
  photo(`${TH}1775629932753-tamang-heritage-trek-hero__1_`, "Tall prayer flag poles on a grassy hilltop in front of a snow peak", "A forest of prayer flags on a hilltop, a landmark of the Tamang villages along the trail."),
  photo(`${TH}1775629247822-tamang-heritage-trek-gallery-1`, "Prayer flags strung across a hillside below snow-capped peaks", "Prayer flags above the valley on the Tamang Heritage Trail, with the Langtang peaks beyond."),
  photo(`${TH}1775629924749-tamang-heritage-trek-gallery-5__1_`, "Stone wall and grassland with grazing cattle below a range of snow peaks", "Grazing land and stone walls high on the Tamang Heritage Trail, facing a range of snow peaks."),
  photo(`${TH}1775629267983-tamang-heritage-trek-gallery-5`, "Porters carrying loads past a white stupa below snow peaks", "Porters carrying loads past a white stupa, with the Himalaya rising behind."),
];

export const HELAMBU = [
  photo(`${HE}1775650203238-helambu-trek-hero`, "Prayer flags on a hilltop in front of a Himalayan panorama", "Prayer flags on a hilltop, with the Himalaya stretching across the horizon."),
  photo(`${HE}1775650191337-helambu-trek-gallery-1`, "Trekker on a hillside trail looking across a valley to a range of snow peaks", "A trekker pausing on the trail to take in a long wall of Himalayan snow peaks."),
  photo(`${HE}1775650200766-helambu-trek-gallery-4`, "Stone and timber lodges of a high village below a snow-capped peak", "Lodges of a high Himalayan village under a snow-capped peak in clear autumn light."),
  photo(`${HE}1775650194500-helambu-trek-gallery-2`, "Mountain village of colourful lodges below snow peaks and cloud", "A mountain village of lodges with coloured roofs, beneath snow peaks and drifting cloud."),
  photo(`${HE}1775650197295-helambu-trek-gallery-3`, "Trekkers walking a snow-covered trail past a white stupa", "Walking past a white Buddhist stupa on a snow-covered trail."),
  photo(`${HE}1775650206204-helambu-trek-gallery-5`, "Village of lodges covered in fresh snow below steep mountains", "A Himalayan village under fresh snow, with steep peaks closing in on both sides."),
];

/** Every photo id used, for checking that each one exists in Cloudinary. */
export const ALL_PHOTO_IDS = [...LANGTANG, ...GOSAIKUNDA, ...TAMANG, ...HELAMBU].map((ph) => ph.id);

/**
 * Photos for the gallery, in display order: all six for a single-area trek,
 * an even share of each area's photos for a combination. Ama Yangri and the
 * Ganja La use the Helambu photos, whose snowy stupa and village suit the
 * descent from the pass.
 */
export function buildGallery(f: Facts): GalleryPhoto[] {
  const sets: GalleryPhoto[][] = [];
  if (f.area("tamang")) sets.push(TAMANG);
  if (f.area("langtang")) sets.push(LANGTANG);
  if (f.area("gosaikunda")) sets.push(GOSAIKUNDA);
  if (f.area("ganja")) sets.push([HELAMBU[4], HELAMBU[5], HELAMBU[0], HELAMBU[1]]);
  else if (f.area("helambu") || f.area("ama-yangri")) sets.push(HELAMBU);
  const share = sets.length === 1 ? 6 : sets.length === 2 ? 4 : 3;
  const photos = sets.flatMap((s) => s.slice(0, share));
  return [...new Map(photos.map((ph) => [ph.id, ph])).values()];
}
