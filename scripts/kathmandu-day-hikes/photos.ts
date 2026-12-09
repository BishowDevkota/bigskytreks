import type { GalleryPhoto } from "./types";

/**
 * Gallery photos for the Kathmandu day hikes. Every one is already on a page
 * of this site, so it is known to be in Cloudinary.
 *
 * The library has Big Sky Treks' own photos of Nagarkot, Bhaktapur,
 * Boudhanath, Champadevi and Phulchoki, which are used where the hike goes
 * there. It has none yet of Changu Narayan, Shivapuri, Nagarjun, Chandragiri,
 * Namobuddha, Panauti, Sankhu, Kakani, Seto Gumba, Kopan or Pharping, so those
 * galleries also use photos of the middle hills from other routes, with
 * captions that do not claim to show the place. Replace them with the
 * company's own photos of each hike as they become available.
 */
type Photo = { id: string; alt: string };
const ph = (id: string, alt: string): Photo => ({ id: `big-sky-treks/${id}`, alt });

/** A photo with the caption it carries on this page. */
export const g = (p: Photo, caption: string): GalleryPhoto => ({ id: p.id, alt: p.alt, caption });

export const P = {
  // Nagarkot and Bhaktapur — from the Kathmandu Nagarkot Tour
  nagarkotSunrise: ph("kathmandu-nagarkot-tour/1776758280347-kathmandu-nagarkot-tour-gallery-1", "Sun rising over silhouetted hills at Nagarkot"),
  nagarkotRidge: ph("kathmandu-nagarkot-tour/1776856069675-Nagarkot", "Hotels on a forested ridge at Nagarkot below a range of snow peaks"),
  nagarkotHillside: ph("kathmandu-nagarkot-tour/1776758290295-kathmandu-nagarkot-tour-hero", "Nagarkot hillside with a hotel tower, below snow-capped Himalayan peaks"),
  bhaktapurSquare: ph("kathmandu-nagarkot-tour/1776758295928-kathmandu-nagarkot-tour-gallery-3", "Bhaktapur Durbar Square with the stone Vatsala Durga temple and King Bhupatindra Malla's column"),
  nyatapola: ph("kathmandu-nagarkot-tour/1776758301067-kathmandu-nagarkot-tour-gallery-4", "Five-tiered Nyatapola temple in Bhaktapur lit up at night"),
  // Kathmandu — from the Kathmandu City Tour
  boudhaWheel: ph("kathmandu-city-tour/1776757367406-kathmandu-city-tour-gallery-2", "Golden Dharma wheel and deer statues in front of Boudhanath Stupa at dusk"),
  boudhaEvening: ph("kathmandu-city-tour/1776757383651-kathmandu-city-tour-hero", "Boudhanath Stupa with prayer flags under an orange evening sky"),
  boudhaLit: ph("kathmandu-city-tour/1776757378980-kathmandu-city-tour-gallery4", "Boudhanath Stupa lit with lights and prayer flags at dusk"),
  valleyCity: ph("kathmandu-city-tour/1776757371490-kathmandu-city-tour-gallery-3", "Kathmandu's dense city spreading across the valley, ringed by hills"),
  pagodaArch: ph("kathmandu-city-tour/1776757363305-kathmandu-city-tour-gallery-1", "Tiered pagoda temples of a Durbar Square framed by a carved archway"),
  brickTemple: ph("kathmandu-city-tour/1776757388021-kathmandu-city-tour-gallery-5", "Red brick shikhara temple on a stepped plinth with stone guardian statues"),
  // Champadevi — from the Champadevi Day Hike
  cdForest: ph("champadevi-day-hike/1776856527338-Champadevi-gallery-1", "Hiker walking a leaf-covered trail through a misty forest"),
  cdSign: ph("champadevi-day-hike/1776856549407-champadevi-galley-3", "Wooden Department of Tourism signpost to Champa Devi and Deurali Machhegaun"),
  cdDeity: ph("champadevi-day-hike/1776856564007-champadevi-gallery-4", "Red-painted stone deity with flower offerings at the Champadevi temple"),
  cdShrine: ph("champadevi-day-hike/1776856531552-champadevi-gallery-2", "Small stone shrine with a trident, red cloth and offerings on Champadevi hill"),
  cdHiker: ph("champadevi-day-hike/1776856558558-champadevi-hero", "Hiker with a backpack looking out over a forested valley"),
  rimTown: ph("champadevi-day-hike/1776856568228-champadevi-gallery-5", "Hillside town of brick houses below a snow-capped Himalayan peak"),
  // Phulchoki — from the Phulchoki Hill Day Hike
  phulchokiFlags: ph("phulchoki-hill-day-hike/1782057066453-pulchoki-galley-1", "Prayer flags at the top of Phulchoki with the distant Himalaya on the horizon"),
  phulchokiBird: ph("phulchoki-hill-day-hike/1782057080359-pulchoki-hero-image", "Small bird with a pink breast perched on a mossy branch"),
  phulchokiRoad: ph("phulchoki-hill-day-hike/1782057070641-pulchoki-galley-2", "Road winding through a tall forest on Phulchoki"),
  // The middle hills — from other routes, captioned without naming a place
  terraces: ph("mohare-danda-trek/1775749298584-mohare-danda-trek-gallery-2", "Terraced farmland and houses on a sunlit hillside"),
  hillTrail: ph("helambu-trek/1775650191337-helambu-trek-gallery-1", "Hiker on a hillside trail looking across a valley to a range of snow peaks"),
  hilltopFlags: ph("helambu-trek/1775650203238-helambu-trek-hero", "Prayer flags on a hilltop in front of a Himalayan panorama"),
  flagsHillside: ph("tamang-heritage-trek/1775629247822-tamang-heritage-trek-gallery-1", "Prayer flags strung across a hillside below snow-capped peaks"),
  whiteStupa: ph("langtang-valley-trek/1775561727221-langtang-valley-trek-gallery-4", "White stupa and tall prayer flags below snow-covered peaks"),
  rhododendronFamily: ph("mardi-himal-trek/1774957976042-mardi-hiaml-trek-gallery-5", "Family of three in warm hats among blooming rhododendrons"),
  rhododendronForest: ph("annapurna-archive/03-rhododendron-from-ghorepani", "Red rhododendron forest below a line of snow peaks"),
  stoneSteps: ph("annapurna-archive/best-trekking-route-in-nepal-khopra-20", "Stone-paved trail climbing a rocky ridge"),
  predawn: ph("ghorepani-poonhill-trek/1774970392838-ghorepani-poon-hill-trek-gallery-4", "Silhouetted Himalayan ridge in blue pre-dawn light"),
  langtangPeaks: ph("langtang-valley-trek/1775561862416-langtang-valley-trek-gallery-1", "Snow-capped peaks of the Langtang range above a brown hillside"),
  shrineMan: ph("gosaikunda-lake-trek/1775622084033-gosaikunda-lake-trek", "Man praying with folded hands at a Shiva shrine"),
  // Helambu and the Tamang hills — from the Helambu Trek and Tamang Heritage Trek pages
  helambuLodges: ph("helambu-trek/1775650194500-helambu-trek-gallery-2", "Mountain village of colourful lodges below snow peaks and cloud"),
  helambuSnowStupa: ph("helambu-trek/1775650197295-helambu-trek-gallery-3", "Trekkers walking a snow-covered trail past a white stupa"),
  helambuTimberLodges: ph("helambu-trek/1775650200766-helambu-trek-gallery-4", "Stone and timber lodges of a high village below a snow-capped peak"),
  helambuSnowVillage: ph("helambu-trek/1775650206204-helambu-trek-gallery-5", "Village of lodges covered in fresh snow below steep mountains"),
  tamangWoman: ph("tamang-heritage-trek/1775629250191-tamang-heritage-trek-gallery-2", "Woman in a traditional striped apron looking out at a snow-covered mountain under prayer flags"),
  tamangHouses: ph("tamang-heritage-trek/1775629261313-tamang-heritage-trek-gallery-3", "Stone houses with wooden shingle roofs crowded on a hillside"),
};

/** Captions reused on several pages. */
export const C = {
  terraces: "Terraced fields and farmhouses on the hillsides around the Kathmandu Valley rim.",
  hillTrail: "Walking a hillside trail with the snow peaks lined up across the northern horizon.",
  hilltopFlags: "Prayer flags on a hilltop, with the Himalaya stretched across the horizon.",
  flagsHillside: "Prayer flags strung across a hillside, a common sight on the Buddhist trails of the hills.",
  whiteStupa: "A white stupa and tall prayer flags, a landmark on the Tibetan Buddhist trails.",
  rhododendronFamily: "A family walk among rhododendrons, which flower on the higher hills in March and April.",
  rhododendronForest: "Rhododendron forest in flower, as on the upper slopes of the valley rim in spring.",
  stoneSteps: "Stone steps on a ridge trail, typical of the old paths between hill villages.",
  predawn: "The Himalayan skyline in the blue light before sunrise.",
  valleyCity: "Kathmandu spreading across the valley floor, ringed by the green hills you walk.",
  rimTown: "Brick houses on the rim of the Kathmandu Valley, with a snow peak beyond.",
  cdHiker: "Looking out over the forested hills of the valley rim.",
  cdForest: "A leaf-covered forest trail on the valley rim, misty in the early morning.",
  pagodaArch: "Pagoda temples framed by a carved archway, the Newar architecture of the valley's old towns.",
  brickTemple: "A brick shikhara temple raised on a stepped plinth, guarded by stone figures.",
  langtangPeaks: "The Langtang range, which fills the northern skyline from the valley rim on a clear day.",
  shrineMan: "A moment of prayer at a Shiva shrine.",
};
