import type { Spot } from "./types";

/**
 * Places on the Kathmandu day hikes.
 *
 * Coordinates are OpenStreetMap nodes or way centres (Overpass, looked up
 * 2026-11-07). Elevations were checked against SRTM 30 m terrain
 * (OpenTopoData); where a widely quoted figure is within ~50 m of the terrain
 * it is used, so the page matches what hikers read elsewhere (Nagarkot View
 * Tower 2,175 m, Champadevi 2,278 m, Bhaktapur 1,400 m). Otherwise the
 * terrain figure is used, rounded to 5 m — which is why some places read
 * lower than the figures in older guidebooks (Nagi Gompa 1,990 m, Balthali
 * 1,560 m, Chitlang 1,760 m).
 */
const spot = (s: Spot) => s;

// ── Nagarkot ridge, Changu Narayan and Bhaktapur ────────────────────────────

export const NAGARKOT_TOWER = spot({
  name: "Nagarkot View Tower",
  elevation: 2175,
  lat: 27.69217,
  lng: 85.5199,
  placeDescription: "Viewing tower on the hilltop at the south end of the Nagarkot ridge, the classic sunrise point east of Kathmandu.",
});

export const NAGARKOT = spot({
  name: "Nagarkot",
  elevation: 1950,
  lat: 27.71838,
  lng: 85.51793,
  placeDescription: "Hill resort village on the eastern rim of the Kathmandu Valley, its hotels facing the Himalaya from Langtang to Everest.",
});

export const TELKOT = spot({
  name: "Telkot",
  elevation: 1525,
  lat: 27.71246,
  lng: 85.47509,
  placeDescription: "Saddle on the ridge between Nagarkot and Changu Narayan, with tea shops where the old village trail meets the road.",
});

export const CHANGU_NARAYAN = spot({
  name: "Changu Narayan",
  label: "Changu Narayan Temple",
  elevation: 1541,
  lat: 27.71635,
  lng: 85.4279,
  placeDescription: "The oldest temple in the Kathmandu Valley, a UNESCO World Heritage monument on a ridge above Bhaktapur.",
});

export const BHAKTAPUR = spot({
  name: "Bhaktapur",
  label: "Bhaktapur Durbar Square",
  elevation: 1400,
  lat: 27.67219,
  lng: 85.4281,
  placeDescription: "The best-preserved of the valley's three royal cities, with its Durbar Square, the Nyatapola pagoda and the potters' square.",
});

export const KARTIKE = spot({
  name: "Kartike",
  elevation: 1745,
  lat: 27.73188,
  lng: 85.51544,
  placeDescription: "Tamang farming village below Nagarkot where the village section of the Nagarkot Panoramic Hiking Trail begins.",
});

export const DANDAGAUN = spot({
  name: "Dandagaun",
  elevation: 1675,
  lat: 27.73657,
  lng: 85.53302,
  placeDescription: "Ridge-top hamlet of terraced fields and farmhouses on the north side of Nagarkot.",
});

export const PANORAMIC_VIEWPOINT = spot({
  name: "Panoramic Trail Viewpoint",
  elevation: 1825,
  lat: 27.7202,
  lng: 85.52852,
  placeDescription: "Open viewpoint at the end of the panoramic forest section, looking north to the Jugal and Langtang Himal.",
});

export const KAFLENIGAUN = spot({
  name: "Kaflenigaun",
  elevation: 1765,
  lat: 27.71445,
  lng: 85.5277,
  placeDescription: "Farming village on the eastern slope of Nagarkot, on the way back up to the ridge.",
});

export const RAVI_OPI = spot({
  name: "Ravi Opi",
  elevation: 1570,
  lat: 27.64225,
  lng: 85.53838,
  placeDescription: "Village of terraced rice and mustard fields halfway along the ridge walk from Nagarkot to Dhulikhel.",
});

export const DHULIKHEL = spot({
  name: "Dhulikhel",
  elevation: 1550,
  lat: 27.61892,
  lng: 85.55292,
  placeDescription: "Old Newar trading town on the Araniko Highway, known for its Himalayan view from Langtang to Gaurishankar.",
});

export const SANKHU = spot({
  name: "Sankhu",
  elevation: 1410,
  lat: 27.73006,
  lng: 85.46355,
  placeDescription: "Newar town in the north-east corner of the valley, once a stop on the old trade route to Tibet.",
});

export const BAJRAYOGINI = spot({
  name: "Bajrayogini",
  label: "Bajrayogini Temple",
  elevation: 1585,
  lat: 27.74382,
  lng: 85.46723,
  placeDescription: "Pagoda temple of the tantric goddess Bajrayogini in the forest on the hill above Sankhu.",
});

export const SALINADI = spot({
  name: "Salinadi",
  label: "Salinadi River",
  elevation: 1460,
  lat: 27.74367,
  lng: 85.47859,
  placeDescription: "River below Sankhu where thousands gather for the month-long Swasthani festival each winter.",
});

// ── Dhulikhel, Namobuddha, Panauti and Balthali ─────────────────────────────

export const KAVRE_BHANJYANG = spot({
  name: "Kavre Bhanjyang",
  elevation: 1545,
  lat: 27.6023,
  lng: 85.57379,
  placeDescription: "Village on the saddle south of Dhulikhel where the trail to Namobuddha leaves the road.",
});

export const NAMOBUDDHA = spot({
  name: "Namobuddha",
  label: "Thrangu Tashi Yangtse Monastery, Namobuddha",
  elevation: 1750,
  lat: 27.57128,
  lng: 85.58276,
  placeDescription: "Hilltop monastery above the Namobuddha stupa, where the Buddha in an earlier life gave his body to a starving tigress.",
});

export const PANAUTI = spot({
  name: "Panauti",
  label: "Indreshwar Mahadev Temple, Panauti",
  elevation: 1450,
  lat: 27.58518,
  lng: 85.51746,
  placeDescription: "Medieval Newar town at the meeting of two rivers, with one of the oldest pagoda temples in Nepal.",
});

export const KHOPASI = spot({
  name: "Khopasi",
  elevation: 1460,
  lat: 27.56475,
  lng: 85.53354,
  placeDescription: "Small bazaar and hydropower dam on the Roshi Khola, at the foot of the climb to Balthali.",
});

export const BALTHALI = spot({
  name: "Balthali",
  elevation: 1560,
  lat: 27.55149,
  lng: 85.54333,
  placeDescription: "Farming village with homestays on a terraced ridge above the Roshi Khola, facing the Himalaya.",
});

// ── North rim: Sundarijal, Shivapuri, Budhanilkantha and Gokarna ────────────

export const SUNDARIJAL = spot({
  name: "Sundarijal",
  elevation: 1390,
  lat: 27.75757,
  lng: 85.41938,
  placeDescription: "Village at the north-east edge of the valley where the Bagmati leaves Shivapuri, and the start of the Helambu trail.",
});

export const MULKHARKA = spot({
  name: "Mulkharka",
  elevation: 1890,
  lat: 27.77767,
  lng: 85.4327,
  placeDescription: "Tamang village spread across a steep hillside above the Sundarijal reservoir, with tea shops on the trail.",
});

/**
 * APPROXIMATE — no OpenStreetMap node. Placed on the crest of the ridge on the
 * line from Mulkharka to Chisapani, at the highest SRTM terrain; the elevation
 * is the figure trek itineraries give (2,420–2,430 m).
 */
export const BORLANG_BHANJYANG = spot({
  name: "Borlang Bhanjyang",
  elevation: 2425,
  lat: 27.80638,
  lng: 85.44212,
  placeDescription: "Forested pass on the Shivapuri ridge, the high point of the old trail from Sundarijal to Chisapani.",
});

export const CHISAPANI = spot({
  name: "Chisapani",
  elevation: 2175,
  lat: 27.82555,
  lng: 85.44839,
  placeDescription: "Lodge village on the northern rim of Shivapuri, facing the Langtang, Jugal and Ganesh Himal.",
});

export const BUDHANILKANTHA = spot({
  name: "Budhanilkantha",
  label: "Budhanilkantha Temple",
  elevation: 1440,
  lat: 27.77813,
  lng: 85.36234,
  placeDescription: "Temple of the Sleeping Vishnu, a 5 m stone figure lying on a bed of serpents in a sacred pool.",
});

export const SHIVAPURI_GATE = spot({
  name: "Shivapuri Gate",
  label: "Shivapuri Nagarjun National Park Gate (Panimuhan)",
  elevation: 1665,
  lat: 27.79139,
  lng: 85.37137,
  placeDescription: "Panimuhan entrance to Shivapuri Nagarjun National Park above Budhanilkantha, where the park fee is paid.",
});

export const NAGI_GOMPA = spot({
  name: "Nagi Gompa",
  elevation: 1990,
  lat: 27.7833,
  lng: 85.38168,
  placeDescription: "Buddhist nunnery and hermitage in the Shivapuri forest, long the home of the teacher Tulku Urgyen Rinpoche.",
});

export const BAGHDWAR = spot({
  name: "Baghdwar",
  elevation: 2520,
  lat: 27.81081,
  lng: 85.39074,
  placeDescription: "Source of the holy Bagmati River, where the spring flows from a stone tiger's mouth below Shivapuri peak.",
});

export const SHIVAPURI_PEAK = spot({
  name: "Shivapuri Peak",
  elevation: 2732,
  lat: 27.81225,
  lng: 85.38436,
  placeDescription: "Summit of Shivapuri, the second-highest point on the Kathmandu Valley rim, in the national park's oak forest.",
});

export const TAREBHIR = spot({
  name: "Tarebhir",
  elevation: 1830,
  lat: 27.7775,
  lng: 85.39022,
  placeDescription: "Clifftop hamlet and viewpoint on the edge of Shivapuri, looking straight down over the north-east of the valley.",
});

export const JAGDOL = spot({
  name: "Jagdol",
  elevation: 1400,
  lat: 27.74084,
  lng: 85.38148,
  placeDescription: "Village at the foot of Shivapuri above Gokarna, where the trails up to Tarebhir begin.",
});

export const GOKARNA = spot({
  name: "Gokarna",
  label: "Gokarneshwar Mahadev Temple",
  elevation: 1340,
  lat: 27.73949,
  lng: 85.38784,
  placeDescription: "Pagoda temple of Shiva on the bank of the Bagmati, known for its stone carvings and its Father's Day festival, Gokarna Aunsi.",
});

export const BOUDHANATH = spot({
  name: "Boudhanath",
  label: "Boudhanath Stupa",
  elevation: 1340,
  lat: 27.72148,
  lng: 85.36201,
  placeDescription: "The great stupa of Boudha, one of the largest in the world and the heart of Tibetan Buddhist life in Kathmandu.",
});

export const KOPAN_NUNNERY = spot({
  name: "Kopan Nunnery",
  label: "Khachoe Ghakyil Ling Nunnery",
  elevation: 1340,
  lat: 27.73681,
  lng: 85.3657,
  placeDescription: "Kopan's nunnery on the lower slope of the hill, home to several hundred Tibetan Buddhist nuns.",
});

export const KOPAN = spot({
  name: "Kopan Monastery",
  elevation: 1440,
  lat: 27.74241,
  lng: 85.36422,
  placeDescription: "Hilltop Tibetan Buddhist monastery north of Boudha, known around the world for its meditation courses.",
});

// ── West and south-west: Nagarjun, Kakani, Seto Gumba, Chandragiri, Pharping ─

export const PHULBARI_GATE = spot({
  name: "Phulbari Gate",
  label: "Nagarjun Forest Gate (Phulbari)",
  elevation: 1380,
  lat: 27.73914,
  lng: 85.2835,
  placeDescription: "Phulbari entrance to the Nagarjun section of Shivapuri Nagarjun National Park, above Balaju.",
});

export const JAMACHO = spot({
  name: "Jamacho",
  label: "Jamacho Gumba, Nagarjun summit",
  elevation: 2128,
  lat: 27.74515,
  lng: 85.26709,
  placeDescription: "Summit of Nagarjun with a small Buddhist shrine, a stupa and a viewing tower over the whole Himalayan range.",
});

export const KAKANI = spot({
  name: "Kakani",
  elevation: 2050,
  lat: 27.81393,
  lng: 85.26963,
  placeDescription: "Hill village on the north-west rim of the valley, facing the Ganesh Himal, Langtang and Manaslu across the Trishuli valley.",
});

export const KAKANI_VILLAGE = spot({
  name: "Kakani Village",
  elevation: 1845,
  lat: 27.81565,
  lng: 85.24696,
  placeDescription: "Farming village of strawberry and vegetable fields below the Kakani ridge.",
});

export const SURYACHAUR = spot({
  name: "Suryachaur",
  elevation: 1975,
  lat: 27.82321,
  lng: 85.31057,
  placeDescription: "Grassy hilltop meadow and paragliding launch on the northern rim of Shivapuri, with a wide view of the Langtang range.",
});

export const BATASE_DANDA = spot({
  name: "Batase Danda",
  label: "Batase Danda, Ramkot",
  elevation: 1500,
  lat: 27.7297,
  lng: 85.25521,
  placeDescription: "Windy ridge viewpoint above Ramkot on the western rim of the valley.",
});

export const SETO_GUMBA = spot({
  name: "Seto Gumba",
  label: "Seto Gumba (Druk Amitabha Mountain)",
  elevation: 1570,
  lat: 27.72469,
  lng: 85.262,
  placeDescription: "The White Monastery, a Drukpa Buddhist nunnery on the hill west of Kathmandu, home of the 'kung fu nuns'.",
});

export const ICHANGU_NARAYAN = spot({
  name: "Ichangu Narayan",
  elevation: 1465,
  lat: 27.73005,
  lng: 85.26413,
  placeDescription: "One of the valley's four ancient Narayan temples, set among farms in a quiet side valley below Nagarjun.",
});

export const HALCHOK = spot({
  name: "Halchok",
  label: "Halchok Danda",
  elevation: 1495,
  lat: 27.7183,
  lng: 85.27635,
  placeDescription: "Low hill above Sitapaila and Swayambhu, where the walk comes back down to the edge of the city.",
});

export const HATTIBAN = spot({
  name: "Hattiban",
  elevation: 1780,
  lat: 27.62808,
  lng: 85.2763,
  placeDescription: "Forested ridge above the Pharping road where the trail to Champadevi begins.",
});

export const CHAMPADEVI = spot({
  name: "Champadevi",
  elevation: 2278,
  lat: 27.64601,
  lng: 85.25407,
  placeDescription: "Summit of the south-western valley rim, crowned by a shrine to the goddess Champadevi hung with prayer flags.",
});

export const CHANDRAGIRI_BASE = spot({
  name: "Thankot",
  label: "Chandragiri Cable Car Base Station, Thankot",
  elevation: 1570,
  lat: 27.68621,
  lng: 85.21459,
  placeDescription: "Lower station of the Chandragiri cable car at Thankot, at the western exit of the Kathmandu Valley.",
});

export const CHANDRAGIRI = spot({
  name: "Chandragiri",
  label: "Chandragiri Hill (Bhaleshwor Mahadev)",
  elevation: 2551,
  lat: 27.66602,
  lng: 85.20543,
  placeDescription: "Summit of Chandragiri with the Bhaleshwor Mahadev temple and one of the widest Himalayan views from the valley rim.",
});

export const CHITLANG = spot({
  name: "Chitlang",
  elevation: 1760,
  lat: 27.65328,
  lng: 85.17404,
  placeDescription: "Farming valley on the old porters' route between Kathmandu and the plains, known for its goat cheese.",
});

export const PHARPING = spot({
  name: "Pharping",
  elevation: 1550,
  lat: 27.61164,
  lng: 85.26701,
  placeDescription: "Newar town on the southern rim of the valley, ringed by Tibetan monasteries and the caves of Guru Rinpoche.",
});

export const YANGLESHO = spot({
  name: "Yanglesho",
  label: "Yanglesho Cave and Shesh Narayan",
  elevation: 1550,
  lat: 27.61641,
  lng: 85.26404,
  placeDescription: "Cave where Guru Rinpoche meditated, beside the Shesh Narayan temple and its spring-fed ponds.",
});

export const DAKSHINKALI = spot({
  name: "Dakshinkali",
  label: "Dakshinkali Temple",
  elevation: 1480,
  lat: 27.60526,
  lng: 85.26349,
  placeDescription: "Temple of the goddess Kali in a forested gorge below Pharping, the valley's most important place of animal sacrifice.",
});

export const PHARPING_RESERVOIR = spot({
  name: "Pharping Reservoir",
  elevation: 1460,
  lat: 27.61497,
  lng: 85.28136,
  placeDescription: "Reservoir of the Pharping hydropower station, the first in Nepal, built in 1911.",
});

// ── South-east rim: Suryabinayak, Ranikot, Lakuri Bhanjyang and Godawari ────

export const SURYABINAYAK = spot({
  name: "Suryabinayak",
  label: "Suryabinayak Temple",
  elevation: 1410,
  lat: 27.65631,
  lng: 85.42349,
  placeDescription: "Hillside temple of Ganesh in the forest south of Bhaktapur, reached by a long stone stairway.",
});

export const GHYAMPE_DANDA = spot({
  name: "Ghyampe Danda",
  elevation: 1715,
  lat: 27.63669,
  lng: 85.42673,
  placeDescription: "Ridge-top viewpoint on the forest trail from Suryabinayak to Ranikot, looking across the valley to the Himalaya.",
});

export const RANIKOT = spot({
  name: "Ranikot",
  elevation: 1945,
  lat: 27.62359,
  lng: 85.43084,
  placeDescription: "Hilltop farming village beside an old fort site (gadhi), with a viewpoint over the whole valley.",
});

export const RANIKOT_VIEWPOINT = spot({
  name: "Ranikot Viewpoint",
  label: "Ranikot Gadhi Viewpoint",
  elevation: 1995,
  lat: 27.6245,
  lng: 85.4281,
  placeDescription: "The fort hill above Ranikot village, the top of the ridge between Bhaktapur and Lalitpur.",
});

export const LAKURI_BHANJYANG = spot({
  name: "Lakuri Bhanjyang",
  elevation: 1960,
  lat: 27.61852,
  lng: 85.41294,
  placeDescription: "Pass and viewpoint on the south-east rim of the valley, where the road from Lalitpur crosses to Panauti.",
});

export const LAMATAR = spot({
  name: "Lamatar",
  elevation: 1410,
  lat: 27.63296,
  lng: 85.39002,
  placeDescription: "Village at the foot of the south-east rim on the Lalitpur side, where the ridge trails come down to the road.",
});

export const LUBHU = spot({
  name: "Lubhu",
  elevation: 1350,
  lat: 27.64348,
  lng: 85.3715,
  placeDescription: "Newar town of handloom weavers on the south-east edge of Lalitpur, with an old Mahalaxmi temple.",
});

export const CHAPAKHARKA = spot({
  name: "Chapakharka",
  elevation: 2085,
  lat: 27.59507,
  lng: 85.40354,
  placeDescription: "Herders' clearing on the forested shoulder of Phulchowki, the high point of the ridge walk from Lakuri Bhanjyang.",
});

export const GODAWARI = spot({
  name: "Godawari",
  label: "National Botanical Garden, Godawari",
  elevation: 1520,
  lat: 27.59699,
  lng: 85.38327,
  placeDescription: "Nepal's National Botanical Garden, at the foot of Phulchowki in the far south-east of the valley.",
});

export const GODAWARI_KUNDA = spot({
  name: "Godawari Kunda",
  elevation: 1530,
  lat: 27.59771,
  lng: 85.38665,
  placeDescription: "Sacred spring-fed pool at Godawari, the site of a great pilgrimage fair held once every twelve years.",
});
