/**
 * Map pins, title elevations, fees, fares and photos for the Nepal tour
 * packages, pilgrim tours and jeep tours (scripts/create-tour-packages.mts
 * --set nepal-tours).
 *
 * Pins reuse the ones the site already drops for the same places, so every
 * page puts the marker on the same spot: Kathmandu, Pokhara, Sauraha and
 * Thakurdwara from the Chitwan and Bardia safaris, the Nagarkot, Dhulikhel
 * and Namobuddha pins from the Kathmandu hikes, Australian Camp from the
 * Pokhara hikes, and the Kali Gandaki, Manang and Karnali pins from the
 * remote treks. New pins (Surkhet, Manma, Butwal, Janakpur, the Manakamana
 * cable car, Bhairahawa airport, Tilaurakot) are OpenStreetMap nodes
 * (Nominatim, 2026-11-12) with SRTM 30 m elevations rounded to 5 m. The
 * site's "Muktinath" pin is really Ranipauwa, the village below the temple,
 * so it is labelled that way here and used for the night there.
 *
 * Road distances are OSRM figures, rounded. OSRM has no road across the
 * Jomsom bridge, so legs past Jomsom add the 8 km Marpha–Jomsom, 11 km
 * Jomsom–Kagbeni and 9–12 km Kagbeni–Muktinath stretches by hand. Drive
 * times are realistic Nepali-road times, roughly twice OSRM's.
 */
import type { GalleryPhoto, Stop } from "../tour-packages/types";

// ── Pins ────────────────────────────────────────────────────────────────────

export const KATHMANDU: Stop = {
  name: "Kathmandu",
  label: "Kathmandu (Thamel)",
  elevation: 1400,
  lat: 27.71734,
  lng: 85.3104,
  placeDescription: "Your hotel in Thamel, close to the old city and the valley's heritage sites.",
};
export const POKHARA: Stop = {
  name: "Pokhara",
  label: "Pokhara (Lakeside)",
  elevation: 822,
  lat: 28.21084,
  lng: 83.96065,
  placeDescription: "Lakeside hotel on Phewa Lake, the base for the Sarangkot sunrise and the city sights.",
};
export const POKHARA_AIRPORT: Stop = {
  name: "Pokhara International Airport",
  label: "Pokhara International Airport",
  elevation: 805,
  lat: 28.18787,
  lng: 84.01024,
  placeDescription: "Pokhara's international airport, where this tour starts and ends.",
};
export const CHITWAN: Stop = {
  name: "Chitwan",
  label: "Sauraha, Chitwan",
  elevation: 150,
  lat: 27.58016,
  lng: 84.50231,
  placeDescription: "Jungle resort in Sauraha, on the Rapti River at the edge of Chitwan National Park.",
};
export const BARDIYA: Stop = {
  name: "Bardiya",
  label: "Thakurdwara, Bardiya",
  elevation: 160,
  lat: 28.4499,
  lng: 81.24325,
  placeDescription: "Jungle lodge in Thakurdwara, beside the headquarters and main gate of Bardiya National Park.",
};
export const NAGARKOT: Stop = {
  name: "Nagarkot",
  label: "Nagarkot",
  elevation: 1950,
  lat: 27.71838,
  lng: 85.51793,
  placeDescription: "Hill resort on the eastern rim of the Kathmandu Valley, its hotels facing the Himalaya from Langtang to Everest.",
};
export const NAMOBUDDHA: Stop = {
  name: "Namobuddha",
  label: "Thrangu Tashi Yangtse Monastery, Namobuddha",
  elevation: 1750,
  lat: 27.57128,
  lng: 85.58276,
  placeDescription: "Hilltop monastery and stupa south-east of Dhulikhel, one of Nepal's three great Buddhist pilgrimage sites.",
};
export const AUSTRALIAN_CAMP: Stop = {
  name: "Australian Camp",
  label: "Australian Camp",
  elevation: 2060,
  lat: 28.30446,
  lng: 83.82829,
  placeDescription: "Grassy meadow on the ridge above Kande, facing Annapurna South, Hiunchuli and Machhapuchhre.",
};
export const LUMBINI: Stop = {
  name: "Lumbini",
  label: "Lumbini",
  elevation: 100,
  lat: 27.4833,
  lng: 83.2767,
  placeDescription: "The birthplace of the Buddha, a UNESCO World Heritage Site of temples and monasteries.",
};
export const JANAKPUR: Stop = {
  name: "Janakpur",
  label: "Janaki Mandir, Janakpur",
  elevation: 85,
  lat: 26.73041,
  lng: 85.92566,
  placeDescription: "The city of King Janak and Sita, on the plains of the eastern Terai, around the white Janaki Mandir.",
};
export const JOMSOM: Stop = {
  name: "Jomsom",
  label: "Jomsom",
  elevation: 2720,
  lat: 28.78381,
  lng: 83.7305,
  placeDescription: "Mustang's district headquarters and airstrip on the Kali Gandaki, beneath Nilgiri.",
};
export const TATOPANI: Stop = {
  name: "Tatopani",
  label: "Tatopani (Myagdi)",
  elevation: 1190,
  lat: 28.49674,
  lng: 83.65427,
  placeDescription: "Village of hot springs on the Kali Gandaki, at the foot of the gorge.",
};
export const MARPHA: Stop = {
  name: "Marpha",
  label: "Marpha",
  elevation: 2670,
  lat: 28.75191,
  lng: 83.68623,
  placeDescription: "Whitewashed Thakali village of flagstone lanes and apple orchards below a cliff monastery.",
};
export const KAGBENI: Stop = {
  name: "Kagbeni",
  label: "Kagbeni",
  elevation: 2810,
  lat: 28.83776,
  lng: 83.78431,
  placeDescription: "Mud-brick village at the meeting of the Kali Gandaki and the Jhong Khola, the gateway to Upper Mustang.",
};
export const RANIPAUWA: Stop = {
  name: "Ranipauwa",
  label: "Ranipauwa, below Muktinath Temple",
  elevation: 3710,
  lat: 28.81619,
  lng: 83.86459,
  placeDescription: "The village of lodges and pilgrim rest houses a short walk below the Muktinath temple.",
};
export const LO_MANTHANG: Stop = {
  name: "Lo Manthang",
  label: "Lo Manthang",
  elevation: 3840,
  lat: 29.18284,
  lng: 83.9563,
  placeDescription: "The walled capital of the old kingdom of Lo, with its palace and 15th-century monasteries.",
};
export const BESISAHAR: Stop = {
  name: "Besisahar",
  label: "Besisahar",
  elevation: 760,
  lat: 28.23132,
  lng: 84.37614,
  placeDescription: "Lamjung's district headquarters on the Marsyangdi, where the road to Manang begins.",
};
export const CHAME: Stop = {
  name: "Chame",
  label: "Chame",
  elevation: 2670,
  lat: 28.55073,
  lng: 84.24235,
  placeDescription: "Manang's district headquarters in the pine forest of the upper Marsyangdi, with hot springs by the river.",
};
export const MANANG: Stop = {
  name: "Manang",
  label: "Manang",
  elevation: 3540,
  lat: 28.66611,
  lng: 84.02312,
  placeDescription: "Stone village in the high, dry valley of the upper Marsyangdi, facing Gangapurna and the Annapurnas.",
};
export const GHANDRUK: Stop = {
  name: "Ghandruk",
  label: "Ghandruk",
  elevation: 1940,
  lat: 28.37686,
  lng: 83.80779,
  placeDescription: "Large Gurung village of stone houses and terraces facing Annapurna South and Machhapuchhre.",
};
export const SURKHET: Stop = {
  name: "Surkhet",
  label: "Birendranagar, Surkhet",
  elevation: 710,
  lat: 28.59539,
  lng: 81.62849,
  placeDescription: "Karnali's provincial capital in a broad inner-Terai valley, where the Karnali Highway begins.",
};
export const MANMA: Stop = {
  name: "Manma",
  label: "Manma, Kalikot",
  elevation: 1805,
  lat: 29.14813,
  lng: 81.61485,
  placeDescription: "Kalikot's small district headquarters on a ridge above the Karnali gorge.",
};
export const JUMLA: Stop = {
  name: "Jumla",
  label: "Jumla",
  elevation: 2370,
  lat: 29.27361,
  lng: 82.19282,
  placeDescription: "Karnali's old capital, with the Chandannath temple and fields of red rice and apples.",
};
export const GUTHICHAUR: Stop = {
  name: "Guthichaur",
  label: "Guthichaur (Gothichaur)",
  elevation: 2780,
  lat: 29.21429,
  lng: 82.30685,
  placeDescription: "Wide high meadow east of Jumla where herders bring their flocks in summer.",
};
export const RARA: Stop = {
  name: "Rara Lake",
  label: "Rara Lake",
  elevation: 2990,
  lat: 29.5226,
  lng: 82.0952,
  placeDescription: "Nepal's largest lake, ringed by pine and juniper forest in Rara National Park.",
};
export const BUTWAL: Stop = {
  name: "Butwal",
  label: "Butwal",
  elevation: 185,
  lat: 27.7004,
  lng: 83.46577,
  placeDescription: "Busy town where the Siddhartha Highway leaves the hills for the plains of the Terai.",
};

/** Named with an elevation in day titles, but never a night's stop. */
export const SPOT = {
  bhaktapur: { name: "Bhaktapur", elevation: 1400 },
  changu: { name: "Changu Narayan", elevation: 1541 },
  sarangkot: { name: "Sarangkot", elevation: 1592 },
  dhampus: { name: "Dhampus", elevation: 1650 },
  kande: { name: "Kande", elevation: 1770 },
  phedi: { name: "Phedi", elevation: 1130 },
  dhulikhel: { name: "Dhulikhel", elevation: 1550 },
  panauti: { name: "Panauti", elevation: 1450 },
  manakamana: { name: "Manakamana", elevation: 1302 },
  muktinath: { name: "Muktinath", elevation: 3800 },
  nepalgunj: { name: "Nepalgunj", elevation: 165 }, // as on the Bardia safari pages
  murmaTop: { name: "Murma Top", elevation: 3700 },
  dhumba: { name: "Dhumba Lake", elevation: 2830 },
} as const;

// ── Fees, fares and costs (US$) ─────────────────────────────────────────────

/** NPR 135 to the US$, as on the other tour pages. */
const npr = (n: number) => Math.round((n / 135) * 100) / 100;

/**
 * Entry fees for foreign (non-SAARC) visitors. Valley and Pokhara tickets
 * follow scripts/kathmandu-valley-tours/fees.ts and scripts/pokhara/fees.ts;
 * Chitwan NPR 2,000 a day and Bardiya NPR 1,500 a day follow
 * scripts/jungle-safaris/places.ts. ACAP is NPR 3,000 (2026 sources agree),
 * Rara National Park NPR 3,000 plus 13% VAT (Nepal Tourism Board page).
 *
 * Upper Mustang: a Cabinet decision announced on 19 November 2025 (amending
 * Schedule 12 of the Immigration Regulations) replaced the US$500 permit for
 * the first ten days with a flat US$50 a day for the days spent there.
 * Agency blogs still quote both rules, so the page says US$50 a day and asks
 * travellers to confirm.
 *
 * Lumbini's sacred garden and Tilaurakot sell tickets, but no source agrees
 * on the foreigners' price; the figures here are allowances, not quotes.
 */
export const FEE = {
  ktmDay: npr(200 + 1000 + 1000 + 400), // Swayambhunath, Kathmandu Durbar Square, Pashupatinath, Boudhanath
  patan: npr(1000 + 100), // Patan Durbar Square and Museum, Golden Temple
  bhaktapur: npr(1800),
  changu: npr(350),
  pashupati: npr(1000),
  boudha: npr(400),
  swayambhu: npr(200),
  panauti: npr(300),
  pokharaDay: npr(100 + 100 + 200) + 4, // Sarangkot, Davis Falls, Gupteshwor, and a share of the boat
  pokharaMuseums: npr(500 + 100 + 100 + 200), // Mountain Museum, Mahendra and Bat caves, Gurkha Museum
  chitwanDay: npr(2000),
  bardiyaDay: npr(1500),
  acap: npr(3000),
  rara: npr(3390),
  upperMustangDay: 50,
  lumbini: 6,
  tilaurakot: 4,
  manakamanaCableCar: 35,
};

/** One-way foreigner fares, in line with scripts/remote-treks/common.ts. Janakpur and Bhairahawa are estimates. */
export const FARE = { ktmPokhara: 120, pokharaJomsom: 130, ktmNepalgunj: 190, ktmBhairahawa: 130, ktmJanakpur: 125 };

/**
 * Per person per night, twin sharing. City hotels are 3-star with breakfast;
 * jungle resorts and the lodges on the jeep tours are full board.
 */
export const ROOM = {
  kathmandu: 35,
  pokhara: 30,
  nagarkot: 35,
  namobuddha: 40,
  chitwan: 35,
  bardiya: 35,
  lumbini: 35,
  janakpur: 35,
  jomsom: 35,
  australianCamp: 25,
  mountainLodge: 40,
  loManthang: 45,
  karnali: 35,
  ghandruk: 35,
};

/** Private vehicle with driver, per day or per transfer: [car, jeep/van, minibus, coach]. */
export type V4 = [number, number, number, number];
export const VEH = {
  transfer: [25, 30, 45, 70] as V4,
  cityDay: [50, 60, 80, 130] as V4,
  halfDay: [35, 45, 60, 90] as V4,
  ktmPokhara: [130, 160, 200, 320] as V4,
  ktmChitwan: [100, 130, 160, 250] as V4,
  chitwanPokhara: [95, 125, 150, 240] as V4,
  longWest: [230, 290, 360, 540] as V4, // Pokhara or Chitwan to Bardiya, about 450 km
  nepalgunjBardiya: [60, 75, 100, 150] as V4,
  pokharaLumbini: [130, 160, 200, 320] as V4,
};

export const GUIDE_DAY = 30;
export const NATURALIST_DAY = 20;
/** Hired 4WD jeep with driver, per day, fuel and driver's board included. */
export const JEEP_DAY = { mustang: 160, karnali: 180, ghandruk: 110 };
/** A guide's daily wage and board on the jeep tours. */
export const JEEP_GUIDE_DAY = 50;

// ── Photos ──────────────────────────────────────────────────────────────────

/**
 * Every photo is in Cloudinary: all but four are already on a page of this
 * site, and those four archive photos (Kalopani, the Kali Gandaki bed,
 * Manang village and Braga) were checked by URL on 2026-11-12. The library has the company's own photos of Kathmandu
 * (Boudhanath, Bhaktapur, a Durbar Square), Nagarkot, Pokhara, Australian
 * Camp, Dhampus, Ghandruk, Chitwan's wildlife, Lumbini, the Kali Gandaki,
 * Mustang and Manang. It has none of Bardiya, Rara, Karnali, Janakpur,
 * Manakamana, Muktinath's temple, Namobuddha or Lo Manthang, so those pages
 * use the nearest general photo, captioned without claiming the place.
 */
type Photo = { id: string; alt: string };
const ph = (id: string, alt: string): Photo => ({ id: `big-sky-treks/${id}`, alt });
export const g = (p: Photo, caption: string): GalleryPhoto => ({ id: p.id, alt: p.alt, caption });

const ARCH = "annapurna-archive/";
export const PH = {
  // Kathmandu Valley
  boudhaEvening: ph("kathmandu-city-tour/1776757383651-kathmandu-city-tour-hero", "Boudhanath Stupa with prayer flags under an orange evening sky"),
  boudhaSunset: ph("kathmandu-city-tour/1776757199069-kathmandu-city-tour-hero", "Boudhanath Stupa and its prayer flags in golden late-afternoon light"),
  boudhaWheel: ph("kathmandu-city-tour/1776757367406-kathmandu-city-tour-gallery-2", "Golden Dharma wheel and deer statues in front of Boudhanath Stupa at dusk"),
  boudhaLit: ph("kathmandu-city-tour/1776757378980-kathmandu-city-tour-gallery4", "Boudhanath Stupa lit with lights and prayer flags at dusk"),
  pagodaArch: ph("kathmandu-city-tour/1776757363305-kathmandu-city-tour-gallery-1", "Tiered pagoda temples of a Durbar Square framed by a carved archway"),
  brickTemple: ph("kathmandu-city-tour/1776757388021-kathmandu-city-tour-gallery-5", "Red brick shikhara temple on a stepped plinth with stone guardian statues"),
  valleyCity: ph("kathmandu-city-tour/1776757371490-kathmandu-city-tour-gallery-3", "Kathmandu's dense city spreading across the valley, ringed by hills"),
  bhaktapurSquare: ph("kathmandu-nagarkot-tour/1776758295928-kathmandu-nagarkot-tour-gallery-3", "Bhaktapur Durbar Square with the stone Vatsala Durga temple and King Bhupatindra Malla's column"),
  nyatapola: ph("kathmandu-nagarkot-tour/1776758301067-kathmandu-nagarkot-tour-gallery-4", "Five-tiered Nyatapola temple in Bhaktapur lit up at night"),
  riversideGhat: ph("kathmandu-nagarkot-tour/1776758304914-kathmandu-nagarkot-tour-gallery-5", "Two-tiered pagoda temple and white shikhara shrines above a river ghat hung with festival flags"),
  rimTown: ph("champadevi-day-hike/1776856568228-champadevi-gallery-5", "Hillside town of brick houses below a snow-capped Himalayan peak"),
  shrineMan: ph("gosaikunda-lake-trek/1775622084033-gosaikunda-lake-trek", "Man praying with folded hands at a Shiva shrine"),
  whiteStupa: ph("langtang-valley-trek/1775561727221-langtang-valley-trek-gallery-4", "White stupa and tall prayer flags below snow-covered peaks"),
  hilltopFlags: ph("helambu-trek/1775650203238-helambu-trek-hero", "Prayer flags on a hilltop in front of a Himalayan panorama"),
  // Nagarkot
  nagarkotSunrise: ph("kathmandu-nagarkot-tour/1776758280347-kathmandu-nagarkot-tour-gallery-1", "Sun rising over silhouetted hills at Nagarkot"),
  nagarkotRidge: ph("kathmandu-nagarkot-tour/1776856069675-Nagarkot", "Hotels on a forested ridge at Nagarkot below a range of snow peaks"),
  nagarkotHillside: ph("kathmandu-nagarkot-tour/1776758290295-kathmandu-nagarkot-tour-hero", "Nagarkot hillside with a hotel tower, below snow-capped Himalayan peaks"),
  // Pokhara and the foothills
  phewaBoats: ph("pokhara-city-tour/1776858086849-pokhara-city-tour-hero", "Colourful wooden rowing boats moored on Phewa Lake"),
  phewaMist: ph("pokhara-city-tour/1776858094079-pokhara-city-tour-gallery-1", "Canopied boats on misty Phewa Lake behind red flowers"),
  paraglider: ph("pokhara-city-tour/1776858101086-pokhara-city-tour-gallery-2", "Paraglider soaring above the Pokhara valley, with Machhapuchhre and the Annapurnas behind"),
  phewaDawn: ph("pokhara-city-tour/1776858107044-pokhara-city-tour-gallery-3", "Annapurna range glowing pink at dawn, reflected in Phewa Lake with a rowing boat"),
  peacePagoda: ph("pokhara-city-tour/1776858113289-pokhara-city-tour-gallery-4", "White World Peace Pagoda with a golden Buddha and snow peaks in the distance"),
  sarangkotTower: ph("pokhara-city-tour/1776858119698-pokhara-city-tour-gallery-5", "Golden statue in front of a view tower, below the Annapurna range"),
  australianCamp: ph(`${ARCH}australian-camp-1`, "Prayer flags over the meadow at Australian Camp with the Annapurna range and Machhapuchhre"),
  dhampus: ph(`${ARCH}annapurna-base-camp-trek-with-dhampus-11-days`, "Dhampus farmhouses and fields below the Annapurna range and Machhapuchhre"),
  ghandrukNight: ph(`${ARCH}annapurna-base-camp-trek-with-ghandruk-11-days`, "Annapurna South glowing under a starry night sky"),
  chhomrong: ph(`${ARCH}chhomrong`, "Group of trekkers outside a guest house below Annapurna South and Hiunchuli"),
  stoneHouses: ph("mohare-danda-trek/1775749315253-mohare-danda-trek-gallery-4", "Stone houses with slate roofs in a hill village"),
  terraces: ph("mohare-danda-trek/1775749298584-mohare-danda-trek-gallery-2", "Terraced farmland and houses on a sunlit hillside"),
  sunriseClouds: ph("mohare-danda-trek/1775749321787-mohare-danda-trek-gallery-5", "Annapurna range glowing pink at sunrise above a sea of clouds"),
  fishtailGold: ph(`${ARCH}04-tadapani-fishtail`, "Machhapuchhre glowing gold in the low sun against a deep blue sky"),
  rhododendronFamily: ph("mardi-himal-trek/1774957976042-mardi-hiaml-trek-gallery-5", "Family of three in warm hats among blooming rhododendrons"),
  // Chitwan's wildlife
  rhino: ph("chitwan-tour/1777132445804-chitwan-tour-gallery-4", "One-horned rhinoceros resting in water"),
  tiger: ph("chitwan-tour/1777132425246-chitwan-tour-gallery-3", "Bengal tiger splashing through shallow water"),
  elephants: ph("chitwan-tour/1777132413804-chitwan-tour-gallery-1", "Elephant family with a calf wading across a river"),
  mahouts: ph("chitwan-tour/1777132451479-chitwan-tour-gallery-5", "Mahouts riding elephants across a river at sunset"),
  deer: ph("chitwan-tour/1777132390081-chitwan-tour-hero-image", "Spotted deer stags with tall antlers standing in green grass at the forest edge"),
  stags: ph("chitwan-tour/1777132440836-chitwan-tour-hero-image", "Herd of spotted deer stags with large antlers in tall grass"),
  vulture: ph("chitwan-tour/1777132420165-chitwan-tour-gallery-2", "Vulture perched on a bare tree branch"),
  // Lumbini
  mayaDevi: ph("lumbini-tour/1778296873267-lumbini-tour-hero", "The white Maya Devi Temple with ancient brick ruins in front"),
  lumbiniHero: ph("lumbini-tour/1778296909959-lumbini-tour-hero", "Lumbini, the birthplace of the Buddha"),
  koreanTemple: ph("lumbini-tour/1778296848698-lumbini-tour-gallery-1", "Large multi-storey Korean-style temple in the Lumbini monastic zone"),
  burmesePagoda: ph("lumbini-tour/1778296858270-lumbini-tour-gallery-3", "Golden Burmese-style pagoda against a blue sky"),
  monasteryPond: ph("lumbini-tour/1778296883872-lumbini-tour-gallery-5", "Monastery with a tiered tower reflected in a pond"),
  lumbiniPeacePagoda: ph("lumbini-tour/1778296879211-lumbini-tour-gallery-4", "White World Peace Pagoda with a golden Buddha statue in its dome"),
  // The Kali Gandaki and Mustang
  kagbeni: ph(`${ARCH}14-kagbeni-village`, "Kagbeni's mud-brick houses on a cliff above the Kali Gandaki, with Nilgiri behind"),
  kagbeniFields: ph(`${ARCH}20-kagbeni-with-nilgiri`, "Green terraced fields of Kagbeni beside the Kali Gandaki riverbed below Nilgiri"),
  jomsom: ph(`${ARCH}14-jomsom`, "Jomsom's rooftops and airstrip below Nilgiri"),
  marpha: ph(`${ARCH}14-marpha`, "Whitewashed houses of Marpha stacked below a cliff with a chorten"),
  kaliGandakiBed: ph(`${ARCH}14-kaligandaki`, "Braided channels of the Kali Gandaki across a wide gravel riverbed"),
  kaliGandakiGorge: ph(`${ARCH}13-kaligandaki-george`, "The Kali Gandaki river running through a deep forested gorge"),
  kalopani: ph(`${ARCH}13-kalopani`, "Snow-covered ridge rising above pine-forested slopes at Kalopani"),
  tatopani: ph(`${ARCH}13-tatopani`, "Tatopani's houses at the foot of a gorge with a snow peak above"),
  muktinathView: ph(`${ARCH}14-muktinath`, "Dhaulagiri range rising beyond the dry hills of the Muktinath valley"),
  mustangVillage: ph("jomsom-muktinath-trek/1775719282054-jomsom-muktinath-trek-gallery-4", "Flat-roofed stone houses of a Mustang village below snow peaks"),
  mustangRoad: ph("jomsom-muktinath-trek/1775719290643-jomsom-muktinath-trek-gallery-1", "Porter carrying a large bag on a gravel road above the Kali Gandaki valley"),
  // Manang
  pisangView: ph(`${ARCH}15-pisang-view`, "Snow-capped Annapurna II above the forested upper Marsyangdi valley near Pisang"),
  braga: ph(`${ARCH}15-brakha-manang`, "Braga's terraced stone houses below eroded cliffs in the Manang valley"),
  manangVillage: ph(`${ARCH}16-manang-village`, "Flat-roofed houses of Manang below glaciated peaks and a turquoise lake"),
  gangapurnaLake: ph(`${ARCH}16-gangapurna-lake`, "Stone cairn beside the turquoise Gangapurna Lake below snow peaks"),
  manangPanorama: ph(`${ARCH}16-top-view-from-manang`, "Panorama of the Manang valley, Gangapurna and the Annapurna range with a glacial lake"),
  manangSunset: ph(`${ARCH}16-sunset-from-manang`, "Evening light on a great snow face of the Annapurna range above Manang"),
  // General hills and lakes, for the places the library lacks
  lakeReflection: ph("gokyo-lake-trek/1776612031282-gokyo-lake-trek-gallery-2", "Snow-covered peaks reflected in the still water of a Gokyo lake"),
  herdersHuts: ph("mohare-danda-trek/1775749304887-mohare-danda-trek-gallery-3", "Wooden herders' huts on a ridge with Dhaulagiri behind"),
  hillTrail: ph("helambu-trek/1775650191337-helambu-trek-gallery-1", "Hiker on a hillside trail looking across a valley to a range of snow peaks"),
  flagsHillside: ph("tamang-heritage-trek/1775629247822-tamang-heritage-trek-gallery-1", "Prayer flags strung across a hillside below snow-capped peaks"),
};

/** Captions, one per photo, written for these pages. */
export const CAP: Record<keyof typeof PH, string> = {
  boudhaEvening: "Boudhanath Stupa under the evening sky, the centre of Tibetan Buddhist life in Kathmandu.",
  boudhaSunset: "Boudhanath and its prayer flags in the late-afternoon light, when pilgrims walk the circuit around the dome.",
  boudhaWheel: "The golden Dharma wheel and deer at the foot of Boudhanath, lit at dusk.",
  boudhaLit: "Boudhanath lit up after dark, when the evening circuit of the stupa is at its busiest.",
  pagodaArch: "Pagoda temples of one of the Kathmandu Valley's royal Durbar Squares, seen through a carved archway.",
  brickTemple: "A brick shikhara temple on a stepped plinth, guarded by stone figures: a pattern repeated across the valley's Newar towns.",
  valleyCity: "Kathmandu spreading across the valley floor, ringed by the hills that hold its old towns and temples.",
  bhaktapurSquare: "Bhaktapur Durbar Square, with the stone Vatsala Durga temple and King Bhupatindra Malla's column.",
  nyatapola: "The five-tiered Nyatapola temple in Bhaktapur, the tallest pagoda in Nepal, lit up at night.",
  riversideGhat: "A riverside temple and its white shrines decked in festival flags. Every river confluence in the valley is a sacred bathing place.",
  rimTown: "Brick houses on a hillside at the edge of the Kathmandu Valley, with a snow peak beyond.",
  shrineMan: "A pilgrim praying at a Shiva shrine. Devotion like this fills Nepal's temples from dawn to dusk.",
  whiteStupa: "A white stupa and tall prayer flags beneath the snow peaks, a sight repeated across Buddhist Nepal.",
  hilltopFlags: "Prayer flags on a hilltop in front of the Himalaya, carrying their prayers on the wind.",
  nagarkotSunrise: "Sunrise over the hills from Nagarkot, the classic dawn viewpoint on the rim of the Kathmandu Valley.",
  nagarkotRidge: "Hotels on the forested Nagarkot ridge, facing the long wall of the Himalaya.",
  nagarkotHillside: "Nagarkot's hillside and viewing tower below the snow peaks of the Langtang and Jugal ranges.",
  phewaBoats: "Painted rowing boats waiting for passengers on the shore of Phewa Lake at Lakeside, Pokhara.",
  phewaMist: "Canopied boats drifting on Phewa Lake in the morning haze.",
  paraglider: "Paragliding over the Pokhara valley from Sarangkot, with Machhapuchhre and the Annapurnas behind.",
  phewaDawn: "Dawn on the Annapurna range, reflected in Phewa Lake with a lone boat on the water.",
  peacePagoda: "The World Peace Pagoda on the hill above Phewa Lake, facing the Annapurna range.",
  sarangkotTower: "The viewing tower at Sarangkot, the classic sunrise point above Pokhara, beneath the Annapurna range.",
  australianCamp: "The view of the Annapurnas and Machhapuchhre from the meadow at Australian Camp.",
  dhampus: "Dhampus, a Gurung village on the ridge north-west of Pokhara, below the Annapurna range.",
  ghandrukNight: "Annapurna South under the stars from Ghandruk.",
  chhomrong: "Annapurna South and Hiunchuli above the Gurung villages of the Modi Khola, Ghandruk's valley.",
  stoneHouses: "Stone houses with slate roofs, typical of the Gurung villages in the hills above Pokhara.",
  terraces: "Terraced fields and farmhouses on the hills of the middle hills.",
  sunriseClouds: "Sunrise on the Annapurna range above a sea of cloud, a common sight from the ridges above Pokhara in autumn and winter.",
  fishtailGold: "Machhapuchhre, the Fishtail, glowing in the low sun: the mountain that towers over Pokhara.",
  rhododendronFamily: "A family walk among the spring rhododendrons on a ridge in the Annapurna foothills.",
  rhino: "A greater one-horned rhinoceros cooling off in the water, the animal Chitwan is best known for.",
  tiger: "A Bengal tiger bounding through the shallows. Chitwan counted 145 tigers in the 2026 census, the most of any park in Nepal.",
  elephants: "A family of elephants with a calf crossing the river in Chitwan National Park.",
  mahouts: "Elephants and their mahouts crossing the river at sunset on the edge of Chitwan.",
  deer: "Spotted deer stags at the edge of the forest, the deer you meet most often on a safari in the Terai.",
  stags: "Spotted deer, or chital, in the tall grasslands of the Terai.",
  vulture: "A vulture perched in a bare tree, one of the endangered birds of Nepal's lowland forests.",
  mayaDevi: "Maya Devi Temple, built over the spot where the Buddha is believed to have been born.",
  lumbiniHero: "Lumbini, the birthplace of the Buddha and a UNESCO World Heritage Site.",
  koreanTemple: "The Korean temple in the Lumbini monastic zone, one of the largest monasteries there.",
  burmesePagoda: "The golden Burmese-style pagoda of the Myanmar monastery in Lumbini.",
  monasteryPond: "One of the international monasteries of Lumbini, reflected in still water.",
  lumbiniPeacePagoda: "The white World Peace Pagoda, built by Japanese Buddhists at Lumbini.",
  kagbeni: "Kagbeni, the gateway to Upper Mustang, on a cliff above the Kali Gandaki with Nilgiri behind.",
  kagbeniFields: "Kagbeni's barley fields beside the Kali Gandaki, beneath Nilgiri.",
  jomsom: "Jomsom, Mustang's district headquarters, with its airstrip under Nilgiri.",
  marpha: "Marpha, the whitewashed Thakali village of apples, stacked below its cliff monastery.",
  kaliGandakiBed: "The wide, wind-swept bed of the Kali Gandaki, along which the Mustang road runs.",
  kaliGandakiGorge: "The Kali Gandaki gorge between Dhaulagiri and Annapurna, the deepest on earth.",
  kalopani: "The view from Kalopani, between Dhaulagiri and Annapurna I.",
  tatopani: "Tatopani, the hot-spring village on the Kali Gandaki.",
  muktinathView: "Dhaulagiri from the Muktinath valley, on the dry Mustang side of the Annapurnas.",
  mustangVillage: "Flat-roofed stone houses below the snow peaks, typical of Mustang's villages.",
  mustangRoad: "The gravel road through the wide, dry valley of the Kali Gandaki.",
  pisangView: "The upper Marsyangdi valley from Pisang, with Annapurna II on the left.",
  braga: "Braga, the old monastery village just before Manang, below eroded cliffs.",
  manangVillage: "Manang village, with Gangapurna's glacier lake behind.",
  gangapurnaLake: "Gangapurna Lake, the turquoise glacier lake a short walk from Manang.",
  manangPanorama: "The Manang valley and the Annapurna range from the hillside above the village.",
  manangSunset: "Sunset on the Annapurnas from Manang.",
  lakeReflection: "Snow peaks mirrored in the still water of a high Himalayan lake.",
  herdersHuts: "Herders' huts on a high ridge, with the snow peaks behind.",
  hillTrail: "A walker on a hillside trail above a deep valley, with the snow peaks beyond.",
  flagsHillside: "Prayer flags strung across a hillside below the snow peaks.",
};

export type PhotoKey = keyof typeof PH;
export const photo = (k: PhotoKey, caption = CAP[k]): GalleryPhoto => g(PH[k], caption);
