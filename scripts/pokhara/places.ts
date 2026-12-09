/**
 * Places around Pokhara for the city tours, hikes and activities.
 *
 * Coordinates are OpenStreetMap nodes, ways or village centres (Nominatim and
 * Overpass, looked up 2026-11-11). Elevations follow the day-hike rule: a
 * widely quoted figure is used when it is within ~50 m of SRTM 30 m terrain,
 * otherwise the terrain figure rounded to 5 m. Places the Annapurna trek
 * pages already quote (Pokhara 822 m, Australian Camp 2,060 m, Dhampus
 * 1,650 m, Kande 1,770 m, Phedi 1,130 m, Astam 1,568 m, Ghandruk 1,940 m,
 * Kimche 1,640 m, Hemja 1,100 m) keep the same figure, so the site agrees
 * with itself.
 */
import type { Spot } from "../kathmandu-day-hikes/types";

const spot = (s: Spot) => s;

// ── Pokhara city ────────────────────────────────────────────────────────────

export const LAKESIDE = spot({
  name: "Lakeside",
  label: "Lakeside, Pokhara (Barahi Ghat)",
  elevation: 822,
  lat: 28.2093,
  lng: 83.9585,
  placeDescription: "Pokhara's hotel and restaurant district on the eastern shore of Phewa Lake, where the boats leave for Tal Barahi.",
});

export const TAL_BARAHI = spot({
  name: "Tal Barahi",
  label: "Tal Barahi Temple, Phewa Lake",
  elevation: 795,
  lat: 28.20745,
  lng: 83.95344,
  placeDescription: "Two-tiered pagoda of the goddess Barahi on a small island in Phewa Lake, reached by boat from Lakeside.",
});

export const RATNA_MANDIR = spot({
  name: "Ratna Mandir",
  label: "Ratna Mandir (Royal Palace)",
  elevation: 805,
  lat: 28.20624,
  lng: 83.95871,
  placeDescription: "The former royal palace on the shore of Phewa Lake, opened to visitors in 2023.",
});

export const BINDHYABASINI = spot({
  name: "Bindhyabasini",
  label: "Bindhyabasini Temple",
  elevation: 940,
  lat: 28.23745,
  lng: 83.98432,
  placeDescription: "Pokhara's best-known temple, of the goddess Bhagwati, on a terraced hilltop above the old bazaar.",
});

export const OLD_BAZAAR = spot({
  name: "Old Pokhara Bazaar",
  label: "Bhimsen Temple, Old Pokhara Bazaar",
  elevation: 910,
  lat: 28.23082,
  lng: 83.98483,
  placeDescription: "The old Newar trading street of Pokhara, with the carved two-tiered Bhimsen temple at its heart.",
});

export const BHAIRAB = spot({
  name: "Bhairab Temple",
  label: "Bhairab Temple, Bhairab Tole",
  elevation: 915,
  lat: 28.23284,
  lng: 83.98531,
  placeDescription: "Shrine of Bhairab, the fierce form of Shiva, in the old bazaar a short walk from the Bhimsen temple.",
});

export const SETI_GORGE = spot({
  name: "Seti River Gorge",
  label: "Seti River Gorge (K.I. Singh Bridge)",
  elevation: 925,
  lat: 28.24576,
  lng: 83.98886,
  placeDescription: "The Seti Gandaki runs in a slot gorge so deep and narrow under Pokhara that it is barely visible from the bridge.",
});

export const GURKHA_MUSEUM = spot({
  name: "Gurkha Memorial Museum",
  elevation: 930,
  lat: 28.24621,
  lng: 83.98853,
  placeDescription: "Museum of the Gurkha soldiers of the British and Indian armies, beside the K.I. Singh Bridge.",
});

export const MATEPANI = spot({
  name: "Matepani Gumba",
  label: "Matepani Gumba (Monastery)",
  elevation: 920,
  lat: 28.2165,
  lng: 84.0073,
  placeDescription: "Kagyu Buddhist monastery on a hill on the east side of the city, founded by monks from Manang.",
});

export const BHADRAKALI = spot({
  name: "Bhadrakali",
  label: "Bhadrakali Temple",
  elevation: 910,
  lat: 28.21252,
  lng: 84.0071,
  placeDescription: "Temple of the goddess Bhadrakali on a wooded knoll on the east side of the city, near Matepani.",
});

export const MOUNTAIN_MUSEUM = spot({
  name: "International Mountain Museum",
  elevation: 805,
  lat: 28.18931,
  lng: 83.98106,
  placeDescription: "Museum of the Himalaya, its peoples and the history of mountaineering, in the south of the city.",
});

export const DAVIS_FALLS = spot({
  name: "Davis Falls",
  label: "Davis Falls (Patale Chhango)",
  elevation: 785,
  lat: 28.1899,
  lng: 83.95888,
  placeDescription: "The outflow of Phewa Lake plunging into an underground channel, across the road from the Gupteshwor cave.",
});

export const GUPTESHWOR = spot({
  name: "Gupteshwor Mahadev Cave",
  elevation: 780,
  lat: 28.18919,
  lng: 83.95773,
  placeDescription: "Cave shrine of Shiva that leads down under the road to the foot of Davis Falls.",
});

export const TASHILING = spot({
  name: "Tashiling",
  label: "Tashiling Tibetan Settlement",
  elevation: 780,
  lat: 28.18752,
  lng: 83.95688,
  placeDescription: "Tibetan refugee settlement near Davis Falls, with a monastery, a carpet workshop and craft stalls.",
});

export const TASHI_PALKHEL = spot({
  name: "Tashi Palkhel",
  label: "Tashi Palkhel Tibetan Settlement, Hemja",
  elevation: 990,
  lat: 28.26096,
  lng: 83.95766,
  placeDescription: "The largest Tibetan settlement around Pokhara, with the Jangchub Choeling monastery and a Sakya monastic school.",
});

export const PEACE_PAGODA = spot({
  name: "World Peace Pagoda",
  elevation: 1100,
  lat: 28.20102,
  lng: 83.94474,
  placeDescription: "White Buddhist stupa on the ridge above the south shore of Phewa Lake, facing the Annapurna range.",
});

export const PUMDIKOT = spot({
  name: "Pumdikot",
  label: "Pumdikot Shiva Statue",
  elevation: 1350,
  lat: 28.19973,
  lng: 83.92961,
  placeDescription: "Hilltop above Phewa Lake crowned by a 51-foot statue of Shiva on a white stupa, with a view of the Annapurnas.",
});

export const MAHENDRA_CAVE = spot({
  name: "Mahendra Cave",
  elevation: 995,
  lat: 28.27237,
  lng: 83.97913,
  placeDescription: "Limestone cave north of the city with a small Shiva shrine inside.",
});

export const BAT_CAVE = spot({
  name: "Bat Cave",
  label: "Bat Cave (Chamero Gufa)",
  elevation: 995,
  lat: 28.26778,
  lng: 83.97546,
  placeDescription: "Dark limestone cave full of roosting bats, with a tight squeeze to the exit at the far end.",
});

export const SARANGKOT = spot({
  name: "Sarangkot",
  label: "Sarangkot View Tower",
  elevation: 1592,
  lat: 28.24615,
  lng: 83.94871,
  placeDescription: "The ridge-top viewpoint above Phewa Lake, Pokhara's classic sunrise point and the paragliding launch.",
});

// ── Lakes east of the city ──────────────────────────────────────────────────

export const BEGNAS = spot({
  name: "Begnas Lake",
  elevation: 700,
  lat: 28.16587,
  lng: 84.09351,
  placeDescription: "Pokhara's second lake, quieter than Phewa, with boats for hire at the dam on its western shore.",
});

export const PANCHBHAIYA = spot({
  name: "Panchbhaiya Danda",
  label: "Begnas–Rupa View Tower, Panchbhaiya Danda",
  elevation: 750,
  lat: 28.16659,
  lng: 84.11678,
  placeDescription: "Wooded ridge between Begnas and Rupa lakes, with a view tower over both.",
});

export const RUPA = spot({
  name: "Rupa Lake",
  elevation: 625,
  lat: 28.1504,
  lng: 84.10989,
  placeDescription: "Small reed-fringed lake below Begnas, managed by a local co-operative and good for waterbirds.",
});

// ── Activity sites ──────────────────────────────────────────────────────────

export const SARANGKOT_LAUNCH = spot({
  name: "Sarangkot Launch",
  label: "Sarangkot Paragliding Launch",
  elevation: 1505,
  lat: 28.244,
  lng: 83.9495,
  placeDescription: "The grassy take-off slope below the Sarangkot viewpoint, where the tandem paragliders launch over the valley.",
});

export const KHAPAUDI_LANDING = spot({
  name: "Khapaudi",
  label: "Paragliding Landing, Khapaudi (Phewa Lake)",
  elevation: 800,
  lat: 28.22732,
  lng: 83.94272,
  placeDescription: "The landing field by the north shore of Phewa Lake, a short drive from Lakeside.",
});

export const ZIPFLYER_TOP = spot({
  name: "ZipFlyer Launch at Sarangkot",
  label: "ZipFlyer Nepal Launch, Sarangkot",
  elevation: 1550,
  lat: 28.25141,
  lng: 83.94265,
  placeDescription: "The ZipFlyer's launch station on the north side of the Sarangkot ridge, also the base for the ATV rides.",
});

export const HEMJA_SETI = spot({
  name: "Hemja",
  label: "Hemja, on the Seti River",
  elevation: 1100,
  lat: 28.27194,
  lng: 83.94714,
  placeDescription: "Village on the Seti River below Sarangkot, where the ZipFlyer lands and the Hemja bungee tower stands.",
});

/** Approximate: the operator's address is Ratopahira, Pokhara-17, on the Seti gorge near the International Mountain Museum. */
export const GO_BUNGY_SITE = spot({
  name: "Seti River Gorge (Go Bungy)",
  label: "Go Bungy Nepal, Seti River Gorge (approximate)",
  elevation: 820,
  lat: 28.1905,
  lng: 83.9935,
  placeDescription: "The Go Bungy jump over the Seti River Gorge, about ten minutes from Lakeside near the International Mountain Museum.",
});

export const KUSHMA_BRIDGE = spot({
  name: "Kushma",
  label: "The Cliff, Kushma–Balewa Bridge",
  elevation: 690,
  lat: 28.22263,
  lng: 83.67224,
  placeDescription: "The 520 m suspension bridge across the Kali Gandaki gorge between Kushma and Balewa, 228 m above the river.",
});

export const SETI_PUTIN = spot({
  name: "Upper Seti put-in",
  label: "Upper Seti Put-in near Hemja",
  elevation: 1020,
  lat: 28.29177,
  lng: 83.93375,
  placeDescription: "Where the rafts launch on the Upper Seti, north of Pokhara above Hemja.",
});

export const SETI_DAM = spot({
  name: "Seti Dam",
  label: "Seti River Dam (take-out)",
  elevation: 920,
  lat: 28.2508,
  lng: 83.97285,
  placeDescription: "The weir on the Seti River at the north edge of Pokhara, where the Upper Seti day run ends.",
});

export const POKHARA_AIRPORT = spot({
  name: "Pokhara International Airport",
  elevation: 805,
  lat: 28.18787,
  lng: 84.01024,
  placeDescription: "Pokhara's airport, where the helicopter flights to the Annapurna Sanctuary take off.",
});

/** The same pin the Annapurna trek pages use. */
export const ANNAPURNA_BASE_CAMP = spot({
  name: "Annapurna Base Camp",
  elevation: 4130,
  lat: 28.53076,
  lng: 83.87785,
  placeDescription: "The heart of the Annapurna Sanctuary, ringed by Annapurna I, Annapurna South and Machhapuchhre.",
});

export const ANADU = spot({
  name: "Anadu",
  label: "Anadu, south shore of Phewa Lake",
  elevation: 822,
  lat: 28.20695,
  lng: 83.94762,
  placeDescription: "The boat landing on the forested south shore of Phewa Lake, below the World Peace Pagoda.",
});

export const PAME = spot({
  name: "Pame",
  label: "Pame, north end of Phewa Lake",
  elevation: 805,
  lat: 28.23585,
  lng: 83.90948,
  placeDescription: "Farming village at the quiet north-west end of Phewa Lake, among rice fields and reed beds.",
});

export const RANIBAN = spot({
  name: "Raniban",
  label: "Raniban Forest",
  elevation: 860,
  lat: 28.2018,
  lng: 83.95697,
  placeDescription: "The 'queen's forest' on the steep south shore of Phewa Lake, between the dam and the World Peace Pagoda.",
});

// ── Hills around the valley ─────────────────────────────────────────────────

export const KASKIKOT = spot({
  name: "Kaskikot",
  label: "Kaskikot Kalika Temple",
  elevation: 1735,
  lat: 28.27217,
  lng: 83.90462,
  placeDescription: "Hilltop seat of the old kings of Kaski, now a temple of Kalika, on the ridge west of Sarangkot.",
});

export const NAUDANDA = spot({
  name: "Naudanda",
  elevation: 1430,
  lat: 28.2817,
  lng: 83.86353,
  placeDescription: "Ridge-top bazaar on the Baglung highway west of Pokhara, with a wide view of the Annapurnas.",
});

export const BHADAURE = spot({
  name: "Bhadaure",
  label: "Bhadaure Tamagi",
  elevation: 1650,
  lat: 28.26448,
  lng: 83.82052,
  placeDescription: "Gurung village with homestays on the trail between Kande and Panchase.",
});

export const PANCHASE_BHANJYANG = spot({
  name: "Panchase Bhanjyang",
  elevation: 2065,
  lat: 28.21859,
  lng: 83.81149,
  placeDescription: "The pass below Panchase, with a few simple lodges, a temple and the end of the jeep road.",
});

export const PANCHASE = spot({
  name: "Panchase",
  label: "Panchase Peak",
  elevation: 2517,
  lat: 28.23003,
  lng: 83.79509,
  placeDescription: "The forested summit of the Panchase ridge, sacred to Hindus and Buddhists, with a view from Dhaulagiri to Manaslu.",
});

export const KANDE = spot({
  name: "Kande",
  elevation: 1770,
  lat: 28.29265,
  lng: 83.8233,
  placeDescription: "Roadside village on the Baglung highway where the trail to Australian Camp begins.",
});

export const AUSTRALIAN_CAMP = spot({
  name: "Australian Camp",
  elevation: 2060,
  lat: 28.30446,
  lng: 83.82829,
  placeDescription: "A grassy meadow with lodges on the ridge above Kande, facing Annapurna South, Hiunchuli and Machhapuchhre.",
});

export const DHAMPUS = spot({
  name: "Dhampus",
  elevation: 1650,
  lat: 28.3003,
  lng: 83.85868,
  placeDescription: "Gurung village of stone houses and terraces strung along a ridge facing the Annapurna range.",
});

export const DHAMPUS_TOWER = spot({
  name: "Dhampus View Tower",
  elevation: 1795,
  lat: 28.29886,
  lng: 83.8487,
  placeDescription: "A viewpoint tower above Dhampus, looking across to the Annapurnas and down the valley to Pokhara.",
});

export const PHEDI = spot({
  name: "Phedi",
  label: "Phedi (Dhampus Phedi)",
  elevation: 1130,
  lat: 28.29167,
  lng: 83.87168,
  placeDescription: "Roadside hamlet on the Baglung highway at the foot of the stone steps up to Dhampus.",
});

export const HYANGJAKOT = spot({
  name: "Hyangjakot",
  label: "Hyangjakot (Hemjakot)",
  elevation: 1550,
  lat: 28.30141,
  lng: 83.8814,
  placeDescription: "Small Gurung and Brahmin village with community homestays on the ridge between Dhampus and Astam.",
});

export const ASTAM = spot({
  name: "Astam",
  elevation: 1568,
  lat: 28.29369,
  lng: 83.90993,
  placeDescription: "Eco-village of homestays and a retreat on a ridge facing Machhapuchhre and the Annapurnas.",
});

export const KAHUN_TRAILHEAD = spot({
  name: "Kahun",
  label: "Kahun trailhead",
  elevation: 875,
  lat: 28.22196,
  lng: 83.99968,
  placeDescription: "The foot of the Kahun hill on the east side of the city, where the trail to the view tower starts.",
});

export const KAHUN_DANDA = spot({
  name: "Kahun Danda",
  label: "Kahun Danda View Tower",
  elevation: 1440,
  lat: 28.23812,
  lng: 84.01364,
  placeDescription: "Hilltop east of the city with an old view tower over the Pokhara valley and the Annapurna range.",
});

export const KALIKASTHAN = spot({
  name: "Kalikasthan",
  elevation: 1200,
  lat: 28.21406,
  lng: 84.07447,
  placeDescription: "Village on the hills between Pokhara and Begnas, where the trail up to Thulakot begins.",
});

export const THULAKOT = spot({
  name: "Thulakot",
  elevation: 1435,
  lat: 28.21697,
  lng: 84.09064,
  placeDescription: "Hilltop above Begnas Lake with a view of Begnas, Rupa and the Annapurna range.",
});

export const DAMSIDE = spot({
  name: "Damside",
  label: "Damside (Phewa Dam)",
  elevation: 855,
  lat: 28.19625,
  lng: 83.96664,
  placeDescription: "The southern end of Phewa Lake by the dam, where the forest trail along the south shore begins.",
});

export const SIMLE = spot({
  name: "Simle",
  label: "Simle, south shore of Phewa Lake",
  elevation: 825,
  lat: 28.21277,
  lng: 83.93613,
  placeDescription: "A quiet stretch of the south shore of Phewa Lake, where the forest trail meets the water.",
});

export const PUMDI_BHUMDI = spot({
  name: "Bhumdi",
  label: "Bhumdi village",
  elevation: 1525,
  lat: 28.21006,
  lng: 83.89067,
  placeDescription: "Hill village of the Pumdi Bhumdi area, with homestays and terraces above Phewa Lake.",
});

export const BHUMDIKOT = spot({
  name: "Bhumdikot",
  label: "Bhumdikot Temple",
  elevation: 1580,
  lat: 28.20999,
  lng: 83.89346,
  placeDescription: "Hilltop temple above Bhumdi village, the highest point on the ridge south-west of Phewa Lake.",
});

export const CHAPAKOT = spot({
  name: "Chapakot",
  elevation: 1060,
  lat: 28.23071,
  lng: 83.88809,
  placeDescription: "Farming village on the slopes west of Phewa Lake, above Pame and the Harpan valley.",
});

export const GHATICHHINA = spot({
  name: "Ghatichhina",
  elevation: 850,
  lat: 28.2384,
  lng: 83.86218,
  placeDescription: "Roadhead village west of Phewa Lake on the road towards Panchase.",
});

export const LUMLE = spot({
  name: "Lumle",
  elevation: 1600,
  lat: 28.29925,
  lng: 83.8023,
  placeDescription: "Ridge-top village on the Baglung highway, home of an agricultural research centre and one of the wettest places in Nepal.",
});

export const CHANDRAKOT = spot({
  name: "Chandrakot",
  elevation: 1570,
  lat: 28.30506,
  lng: 83.7856,
  placeDescription: "Village on a spur above the Modi Khola, looking up the valley to Annapurna South and Machhapuchhre.",
});

export const BIRETHANTI = spot({
  name: "Birethanti",
  elevation: 1035,
  lat: 28.3095,
  lng: 83.77482,
  placeDescription: "Old trailside village at the meeting of the Modi Khola and Bhurungdi Khola, the gateway to Ghandruk and Ghorepani.",
});

export const NAYAPUL = spot({
  name: "Nayapul",
  elevation: 1070,
  lat: 28.29814,
  lng: 83.76791,
  placeDescription: "Roadhead on the Baglung highway at the start of the Annapurna treks.",
});

export const KIMCHE = spot({
  name: "Kimche",
  elevation: 1640,
  lat: 28.3563,
  lng: 83.80473,
  placeDescription: "The end of the jeep road below Ghandruk, an hour's climb from the village.",
});

export const GHANDRUK = spot({
  name: "Ghandruk",
  elevation: 1940,
  lat: 28.37686,
  lng: 83.80779,
  placeDescription: "Large Gurung village of stone houses facing Annapurna South, Hiunchuli and Machhapuchhre.",
});

export const LWANG = spot({
  name: "Lwang",
  label: "Lwang-Ghalel village",
  elevation: 1460,
  lat: 28.32884,
  lng: 83.87269,
  placeDescription: "Gurung village of community homestays and tea gardens in the Mardi Khola valley, facing Machhapuchhre.",
});

export const MARDI_BRIDGE = spot({
  name: "Mardi Khola bridge",
  label: "Naya Pul, Mardi Khola",
  elevation: 1095,
  lat: 28.32772,
  lng: 83.89322,
  placeDescription: "The bridge over the Mardi Khola below Lwang, where the road back to Pokhara runs.",
});

export const GHACHOK = spot({
  name: "Ghachok",
  elevation: 1220,
  lat: 28.31464,
  lng: 83.94301,
  placeDescription: "Large Gurung village on the slopes north of Pokhara, the start of the trails to Hile Kharka and Khumai Danda.",
});

export const HILE_KHARKA = spot({
  name: "Hile Kharka",
  elevation: 2160,
  lat: 28.3562,
  lng: 83.92322,
  placeDescription: "A clearing in the forest on the ridge above Ghachok, with a simple lodge and views of Machhapuchhre.",
});

export const KHUMAI_DANDA = spot({
  name: "Khumai Danda",
  elevation: 3245,
  lat: 28.39063,
  lng: 83.93435,
  placeDescription: "Grassy ridge with a few simple lodges directly below Machhapuchhre, reached by a long forest climb from Ghachok.",
});

export const TANGTING = spot({
  name: "Tangting",
  elevation: 1650,
  lat: 28.32963,
  lng: 84.1117,
  placeDescription: "Gurung village of stone houses and homestays in the upper Madi valley, below the Lamjung Himal.",
});

/**
 * APPROXIMATE: Krapu Danda is not in OpenStreetMap. The pin is where the
 * mapped footpath from Tangting reaches the ridge east of the village (about
 * 3,000 m on SRTM), just below the 3,085 m that guides quote for the viewpoint.
 */
export const KRAPU_DANDA = spot({
  name: "Krapu Danda",
  label: "Krapu Danda (approximate)",
  elevation: 3085,
  lat: 28.3297,
  lng: 84.1675,
  placeDescription: "Grassy ridge-top viewpoint above Tangting facing Annapurna II, Lamjung Himal and Manaslu.",
});

export const LUMRE = spot({
  name: "Lumre",
  elevation: 1195,
  lat: 28.35065,
  lng: 83.8796,
  placeDescription: "Small farming village on the Mardi Khola below Lwang, on the old trail up the valley.",
});
