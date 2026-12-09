import * as EVEREST from "../everest-treks/places";
import { KATHMANDU, TRIBHUVAN_AIRPORT } from "../langtang-treks/places";
import * as ANNAPURNA from "../new-treks/places";
import type { Place } from "../new-treks/types";

/**
 * Overnight stops on the remote routes of western, central and eastern Nepal:
 * Mustang, the Dhaulagiri, Dolpo, Kanchenjunga, Makalu, the Khumbu's side
 * valleys, Rolwaling, Karnali and the far west.
 *
 * Coordinates come from OpenStreetMap (Overpass and Nominatim, looked up
 * 2026-11-07). Every elevation was checked against SRTM 30 m terrain data
 * (OpenTopoData). Where the published trekking figure is within ~60 m of the
 * terrain, the published figure is used; for well-known lodges whose map node
 * sits a little off the village (Ghunsa, Khare, Thangnak, Ramche, Kermi) the
 * published figure is kept. Otherwise the terrain figure is used.
 *
 * APPROXIMATE — stops with no map node are placed on the line of the route at
 * the point where the terrain matches the elevation the itineraries give. They
 * are marked below and should be checked against the crew's own camp
 * positions: the Dhaulagiri glacier camps, Mesokanto Phedi, the Saribung and
 * Nagoru camps, Lumnang, the Dolpo pass camps, the Beni–Dhorpatan–Jang La
 * camps, Kambachen, Oktang, the Lumba Sumba camps, Dobato, Shershong, the
 * Sherpani Col camps, the Hongu camps, Kothe, Chhatra Khola, Pangkongma,
 * Najing Dingma, the Rolwaling glacier camps, the Numbur kharkas, the Milke
 * and Jaljale ridge camps, the Rara-route camps, Kaigaon, the Kagmara camps,
 * the Mugu camp, the Saipal camps, Ratapani, Badimalika Patan, the Budhinanda
 * camps and the Limi camps.
 */
const REGISTRY: Place[] = [];
const POINTS: { name: string; elevation: number }[] = [];
const place = (p: Place) => (REGISTRY.push(p), p);
/** A pass, summit or viewpoint passed during a day; it is never slept at. */
const point = (name: string, elevation: number) => {
  const pt = { name, elevation };
  POINTS.push(pt);
  return pt;
};

export { KATHMANDU, TRIBHUVAN_AIRPORT };
export const { BESISAHAR, CHAME, UPPER_PISANG, MANANG, SHREE_KHARKA, TILICHO_BC, KOTO, META, KYANG, PHU, NAR_PHEDI, NAR, NGAWAL, KAGBENI, JOMSOM, MARPHA } = ANNAPURNA;
export const { LUKLA, PAIYA, THAME, NAMCHE, CHHUKUNG } = EVEREST;
const REUSED: Place[] = [KATHMANDU, BESISAHAR, CHAME, UPPER_PISANG, MANANG, SHREE_KHARKA, TILICHO_BC, KOTO, META, KYANG, PHU, NAR_PHEDI, NAR, NGAWAL, KAGBENI, JOMSOM, MARPHA, LUKLA, PAIYA, THAME, NAMCHE, CHHUKUNG];

// ---------------------------------------------------------------------------
// Towns with hotels on the way in and out
// ---------------------------------------------------------------------------

export const POKHARA = place({ name: "Pokhara", elevation: 822, lat: 28.21084, lng: 83.96065, placeDescription: "Lakeside city at the foot of the Annapurnas, and the gateway to Mustang and the Dhaulagiri." });
export const POKHARA_AIRPORT = place({ name: "Pokhara Airport", elevation: 822, lat: 28.20061, lng: 83.98219, placeDescription: "Pokhara's domestic airport, where the trip ends." });
export const NEPALGUNJ = place({ name: "Nepalgunj", elevation: 150, lat: 28.0523, lng: 81.6161, placeDescription: "Hot border town on the plains, the hub for flights into Dolpo, Karnali and Humla." });
export const LUMBINI = place({ name: "Lumbini", elevation: 100, lat: 27.4833, lng: 83.2767, placeDescription: "The birthplace of the Buddha, a UNESCO World Heritage Site of temples and monasteries." });
export const BHADRAPUR = place({ name: "Bhadrapur", elevation: 90, lat: 26.57077, lng: 88.07832, placeDescription: "Small town on the eastern plains with the airport for Ilam and Taplejung." });
export const ILAM = place({ name: "Ilam", elevation: 1200, lat: 26.91039, lng: 87.92819, placeDescription: "Hill town surrounded by the tea gardens of eastern Nepal." });
export const TAPLEJUNG = place({ name: "Taplejung", elevation: 1820, lat: 27.3587, lng: 87.67273, placeDescription: "District headquarters on a ridge above the Tamor, the starting point for Kanchenjunga." });
export const TUMLINGTAR = place({ name: "Tumlingtar", elevation: 410, lat: 27.31528, lng: 87.19526, placeDescription: "Airstrip town on a flat terrace above the Arun River, the gateway to Makalu." });
export const BASANTAPUR = place({ name: "Basantapur", elevation: 2200, lat: 27.13567, lng: 87.40768, placeDescription: "Ridge-top bazaar on the road north from Dharan, at the southern end of the Milke ridge." });
export const CHAINPUR = place({ name: "Chainpur", elevation: 1275, lat: 27.2934, lng: 87.31949, placeDescription: "Old Newar bazaar town above the Arun, known for its brass-work." });
export const DHANGADHI = place({ name: "Dhangadhi", elevation: 180, lat: 28.7541, lng: 80.5832, placeDescription: "The largest town of the far-western plains, with the airport for Darchula, Bajhang and Doti." });
export const DARCHULA = place({ name: "Darchula", elevation: 940, lat: 29.8436, lng: 80.5399, placeDescription: "District town on the Mahakali River, which forms the border with India." });
export const CHAINPUR_BAJHANG = place({ name: "Chainpur Bajhang", elevation: 1250, lat: 29.55089, lng: 81.19632, placeDescription: "Headquarters of Bajhang district on the Seti River, the way in to Saipal." });
export const SILGADHI = place({ name: "Silgadhi", elevation: 1300, lat: 29.26705, lng: 80.98334, placeDescription: "Old ridge-top town of Doti, with a temple-lined bazaar, at the foot of the Khaptad plateau." });
export const MARTADI = place({ name: "Martadi", elevation: 1580, lat: 29.458, lng: 81.47951, placeDescription: "Small district headquarters of Bajura, the starting point for Badimalika and Budhinanda." });
export const JUMLA = place({ name: "Jumla", elevation: 2370, lat: 29.27361, lng: 82.19282, placeDescription: "Karnali's old capital, with the Chandannath temple and fields of red rice and apples." });
export const SIMIKOT = place({ name: "Simikot", elevation: 2910, lat: 29.97059, lng: 81.81839, placeDescription: "Humla's hilltop headquarters and airstrip, reached only by air." });
export const TALCHA = place({ name: "Talcha", elevation: 2700, lat: 29.52056, lng: 82.14671, placeDescription: "Airstrip and lodges in the pine forest three hours' walk from Rara Lake." });

// ---------------------------------------------------------------------------
// Dhaulagiri, Myagdi and Gurja
// ---------------------------------------------------------------------------

export const DARBANG = place({ name: "Darbang", elevation: 1180, lat: 28.4712, lng: 83.3753, placeDescription: "Roadside bazaar on the Myagdi Khola, where the Dhaulagiri trails begin." });
export const MURI = place({ name: "Muri", elevation: 1850, lat: 28.51573, lng: 83.34484, placeDescription: "Large Magar village on a shelf above the Myagdi Khola, with the first view of Dhaulagiri." });
export const BOGHARA = place({ name: "Boghara", elevation: 2080, lat: 28.56237, lng: 83.38058, placeDescription: "Last sizeable village of the Myagdi gorge, built on a ledge above the river." });
export const DOBANG = place({ name: "Dobang", elevation: 2520, lat: 28.6199, lng: 83.3949, placeDescription: "Clearing in the forest of the upper Myagdi gorge, the last settlement below the glacier." }); // APPROXIMATE
export const SALLAGHARI = place({ name: "Sallaghari", elevation: 3110, lat: 28.66811, lng: 83.41861, placeDescription: "Camp in the pine forest below the Chhonbardan Glacier." });
export const ITALIAN_BC = place({ name: "Italian Base Camp", elevation: 3660, lat: 28.69247, lng: 83.43755, placeDescription: "Meadow camp at the snout of the Chhonbardan Glacier, below the west face of Dhaulagiri." });
export const GLACIER_CAMP = place({ name: "Glacier Camp", elevation: 4200, lat: 28.7356, lng: 83.45, placeDescription: "Camp on the moraine of the Chhonbardan Glacier, between Italian Base Camp and Dhaulagiri Base Camp." }); // APPROXIMATE
export const DHAULAGIRI_BC = place({ name: "Dhaulagiri Base Camp", elevation: 4740, lat: 28.7506, lng: 83.5026, placeDescription: "Camp on the glacier beneath the north-east face of Dhaulagiri I (8,167 m)." }); // APPROXIMATE
export const HIDDEN_VALLEY = place({ name: "Hidden Valley", elevation: 5050, lat: 28.79771, lng: 83.56119, placeDescription: "High, uninhabited basin between the French and Dhampus passes, ringed by snow peaks." });
export const YAK_KHARKA_DH = place({ name: "Yak Kharka", elevation: 3680, lat: 28.7557, lng: 83.6691, placeDescription: "Summer pasture on the slope above Marpha, looking across the Kali Gandaki to Nilgiri." }); // APPROXIMATE
export const LULANG = place({ name: "Lulang", elevation: 2460, lat: 28.52345, lng: 83.28091, placeDescription: "Hill village of homestays on the trail from Darbang to the Gurja Pass." });
export const GURJA_KHANI = place({ name: "Gurja Khani", elevation: 2620, lat: 28.58865, lng: 83.23577, placeDescription: "Chhantyal village of slate-roofed houses beneath the glaciers of Gurja Himal and Dhaulagiri." });

export const FRENCH_PASS = point("French Pass", 5360);
export const DHAMPUS_PASS = point("Dhampus Pass", 5240);
export const GURJA_PASS = point("Gurja Pass", 3250);
export const GURJA_VIEWPOINT = point("Gurja Himal Viewpoint", 3560);

// ---------------------------------------------------------------------------
// Mustang, Damodar Kunda, Saribung and Tilicho
// ---------------------------------------------------------------------------

export const CHELE = place({ name: "Chele", elevation: 3050, lat: 28.93106, lng: 83.827, placeDescription: "First village of Upper Mustang, on a cliff above the Kali Gandaki gorge." });
export const GHAMI = place({ name: "Ghami", elevation: 3520, lat: 29.06308, lng: 83.87301, placeDescription: "Whitewashed village of Upper Mustang beside the longest mani wall in Nepal." });
export const CHARANG = place({ name: "Charang", elevation: 3560, lat: 29.09261, lng: 83.93227, placeDescription: "Large village with a red monastery and a five-storey palace on the edge of a canyon." });
export const LO_MANTHANG = place({ name: "Lo Manthang", elevation: 3840, lat: 29.18284, lng: 83.9563, placeDescription: "The walled capital of the old kingdom of Lo, with its palace and 15th-century monasteries." });
export const YARA = place({ name: "Yara", elevation: 3650, lat: 29.09594, lng: 84.0001, placeDescription: "Village of Upper Mustang below eroded cliffs pitted with ancient caves." });
export const LURI_GOMPA = place({ name: "Luri Gompa", elevation: 3840, lat: 29.08531, lng: 84.03515, placeDescription: "Cave monastery set in a cliff, with 14th-century murals and a painted chorten." });
export const GHUMA_THANTI = place({ name: "Ghuma Thanti", elevation: 4750, lat: 29.02862, lng: 84.06537, placeDescription: "Pilgrims' camp with stone shelters on a high plateau on the way to Damodar Kunda." });
export const DAMODAR_KUNDA = place({ name: "Damodar Kunda", elevation: 4890, lat: 28.9737, lng: 84.1596, placeDescription: "Sacred lakes beneath the Damodar Himal, a Hindu pilgrimage site in the far north of Mustang." });
export const SARIBUNG_BC = place({ name: "Saribung Base Camp", elevation: 5250, lat: 28.9591, lng: 84.169, placeDescription: "Camp at the foot of the Khumjungar Glacier, the approach to the Saribung La." }); // APPROXIMATE
export const NAGORU = place({ name: "Nagoru", elevation: 4400, lat: 28.805, lng: 84.2772, placeDescription: "Camp in the upper Phu valley below the glaciers of the Saribung La." }); // APPROXIMATE
export const TILICHO_LAKE_CAMP = place({ name: "Tilicho Lake Camp", elevation: 4920, lat: 28.6905, lng: 83.8916, placeDescription: "Camp on the eastern shore of Tilicho Lake, beneath the ice of Tilicho Peak." }); // APPROXIMATE
export const MESOKANTO_PHEDI = place({ name: "Mesokanto Phedi", elevation: 3780, lat: 28.7408, lng: 83.783, placeDescription: "Camp in the pastures on the Jomsom side of the Mesokanto La, above Thini." }); // APPROXIMATE
export const HIMLUNG_BC = place({ name: "Himlung Base Camp", elevation: 4920, lat: 28.77135, lng: 84.33885, placeDescription: "Expedition camp on the moraine above Phu, beneath Himlung Himal (7,126 m)." });

export const SARIBUNG_LA = point("Saribung La", 6042);
export const MESOKANTO_LA = point("Mesokanto La", 5240);
export const TILICHO_LAKE = point("Tilicho Lake", 4919);
export const KANG_LA = ANNAPURNA.KANG_LA;
POINTS.push(KANG_LA);
export const HIMLUNG_VIEWPOINT = point("Himlung Glacier Viewpoint", 5250);
export const CHHOSER = point("Chhoser", 3900);

// ---------------------------------------------------------------------------
// Lapchi and Rolwaling (Dolakha)
// ---------------------------------------------------------------------------

export const LAMABAGAR = place({ name: "Lamabagar", elevation: 1980, lat: 27.8998, lng: 86.2155, placeDescription: "Sherpa and Tamang village on the Tamakoshi, near the border, the way in to Lapchi." });
export const LUMNANG = place({ name: "Lumnang", elevation: 2780, lat: 28.0134, lng: 86.1907, placeDescription: "Small settlement in the forest of the upper Tamakoshi, on the pilgrim trail to Lapchi." }); // APPROXIMATE
export const LAPCHI = place({ name: "Lapchi", elevation: 3860, lat: 28.12035, lng: 86.16453, placeDescription: "Hidden valley of Milarepa's caves and the Chora Gephel monastery, beside the Tibetan border." });
export const GONGAR = place({ name: "Gongar", elevation: 1440, lat: 27.845, lng: 86.21, placeDescription: "Roadside village where the Rolwaling Khola meets the Tamakoshi." }); // APPROXIMATE
export const SIMIGAON = place({ name: "Simigaon", elevation: 2000, lat: 27.882, lng: 86.2365, placeDescription: "Sherpa and Tamang village on a shelf above the Rolwaling gorge, facing Gaurishankar." }); // APPROXIMATE
export const DONGANG = place({ name: "Dongang", elevation: 2790, lat: 27.90343, lng: 86.2881, placeDescription: "Clearing with a few lodges in the forest of the Rolwaling valley." });
export const BEDING = place({ name: "Beding", elevation: 3690, lat: 27.90281, lng: 86.37554, placeDescription: "The main Sherpa village of Rolwaling, with a monastery and a cave of Guru Rinpoche." });
export const NA = place({ name: "Na", elevation: 4180, lat: 27.88149, lng: 86.42678, placeDescription: "Summer yak village at the head of the Rolwaling valley, below Tsho Rolpa." });
export const TRAKARDING_CAMP = place({ name: "Trakarding Glacier Camp", elevation: 4800, lat: 27.8576, lng: 86.4871, placeDescription: "Camp on the moraine at the head of Tsho Rolpa, at the foot of the Trakarding Glacier." }); // APPROXIMATE
export const NGOLE = place({ name: "Ngole", elevation: 4940, lat: 27.8347, lng: 86.5687, placeDescription: "Camp on rock and ice on the Drolambau Glacier, below the Tashi Lapcha." }); // APPROXIMATE
export const TASHI_LAPCHA_HC = place({ name: "Tashi Lapcha High Camp", elevation: 5150, lat: 27.8385, lng: 86.5664, placeDescription: "Camp on a rock ledge above the glacier, the last stop before the pass." }); // APPROXIMATE
export const THENGBO = place({ name: "Thengbo", elevation: 4340, lat: 27.82506, lng: 86.6033, placeDescription: "Yak pasture and lodge on the Khumbu side of the Tashi Lapcha, above Thame." });

export const TSHO_ROLPA = point("Tsho Rolpa", 4580);
export const TASHI_LAPCHA = point("Tashi Lapcha", 5755);

// ---------------------------------------------------------------------------
// Numbur Cheese Circuit (Dolakha)
// ---------------------------------------------------------------------------

export const SHIVALAYA = place({ name: "Shivalaya", elevation: 1790, lat: 27.60911, lng: 86.29534, placeDescription: "Village on the Khimti Khola, on the old trail from Jiri to the Everest region." });
export const KHAHARE = place({ name: "Khahare", elevation: 2160, lat: 27.68065, lng: 86.33897, placeDescription: "Sherpa farming hamlet at the bottom of the Numbur valley." });
export const PANIPAKHA = place({ name: "Panipakha", elevation: 3105, lat: 27.6896, lng: 86.3798, placeDescription: "Herders' clearing in rhododendron forest on the climb towards Numbur." }); // APPROXIMATE
export const TARE_KHARKA = place({ name: "Tare Kharka", elevation: 4140, lat: 27.7286, lng: 86.4794, placeDescription: "Summer pasture where yak herders make cheese below the glaciers of Numbur." }); // APPROXIMATE
export const NGEJU_KHARKA = place({ name: "Ngeju Kharka", elevation: 4325, lat: 27.7593, lng: 86.474, placeDescription: "The highest of the Numbur pastures, beneath the Gyajo La and the peaks of Numbur and Karyolung." }); // APPROXIMATE
export const THODUNG = place({ name: "Thodung", elevation: 3090, lat: 27.58966, lng: 86.34166, placeDescription: "Ridge with a monastery and Nepal's first cheese factory, opened with Swiss help in the 1950s." });
export const GYAJO_LA = point("Gyajo La", 4880);

// ---------------------------------------------------------------------------
// Dolpo
// ---------------------------------------------------------------------------

export const JUPHAL = place({ name: "Juphal", elevation: 2475, lat: 28.97972, lng: 82.82014, placeDescription: "Village with the Dolpo airstrip, on a hillside above the Thuli Bheri." });
export const DUNAI = place({ name: "Dunai", elevation: 2140, lat: 28.95429, lng: 82.89422, placeDescription: "Dolpa's district headquarters, a bazaar on the Thuli Bheri River." });
export const CHHEPKA = place({ name: "Chhepka", elevation: 2665, lat: 29.05675, lng: 82.89706, placeDescription: "Riverside lodges in the walnut and pine forest of the Phoksundo Khola." });
export const SUMDUWA = place({ name: "Sumduwa", elevation: 3100, lat: 29.13444, lng: 82.89678, placeDescription: "National park post and a few lodges where the trails to Phoksundo and Pungmo divide." });
export const RINGMO = place({ name: "Ringmo", elevation: 3640, lat: 29.17028, lng: 82.93649, placeDescription: "Bon village of stone houses on the shore of the turquoise Phoksundo Lake." });
export const PHOKSUNDO_KHOLA = place({ name: "Phoksundo Khola Camp", elevation: 3700, lat: 29.25545, lng: 82.90775, placeDescription: "Camp in the wild valley north of Phoksundo Lake, on the way to the Nangdalo La." });
export const NANGDALO_HC = place({ name: "Nangdalo High Camp", elevation: 4640, lat: 29.28569, lng: 82.93565, placeDescription: "Camp on open slopes below the Nangdalo La, the pass into Upper Dolpo." });
export const SHEY_GOMPA = place({ name: "Shey Gompa", elevation: 4360, lat: 29.35259, lng: 82.96586, placeDescription: "The 'Crystal Monastery' of Upper Dolpo, below the sacred Crystal Mountain." });
export const NAMGUNG = place({ name: "Namgung", elevation: 4360, lat: 29.40053, lng: 83.03374, placeDescription: "Red monastery built into a cliff above a small Dolpo hamlet." });
export const SALDANG = place({ name: "Saldang", elevation: 3980, lat: 29.42462, lng: 83.07227, placeDescription: "The largest village of Upper Dolpo, spread along a terrace above the Nam Khong." });
export const JENG_LA_PHEDI = place({ name: "Jeng La Phedi", elevation: 4370, lat: 29.3107, lng: 83.1076, placeDescription: "Camp at the foot of the Jeng La, between Saldang and the Tarap valley." }); // APPROXIMATE
export const TOKYU = place({ name: "Tokyu", elevation: 4209, lat: 29.16206, lng: 83.16105, placeDescription: "Village of the upper Tarap valley with an old monastery." });
export const DHO_TARAP = place({ name: "Dho Tarap", elevation: 4090, lat: 29.12847, lng: 83.18673, placeDescription: "The main village of the Tarap valley, a Buddhist and Bon community of stone houses." });
export const NAWARPANI = place({ name: "Nawarpani", elevation: 3545, lat: 28.9914, lng: 83.0862, placeDescription: "Camp in the gorge of the Tarap Khola." });
export const LAINI = place({ name: "Laini", elevation: 3160, lat: 28.918, lng: 83.0312, placeDescription: "Camp beside an overhanging rock (odar) in the lower Tarap gorge." }); // APPROXIMATE
export const TARAKOT = place({ name: "Tarakot", elevation: 2540, lat: 28.8814, lng: 82.9874, placeDescription: "Old fortress village on the Thuli Bheri, the capital of the Tichurong area." });
export const NUMA_LA_BC = place({ name: "Numa La Base Camp", elevation: 4440, lat: 29.1856, lng: 83.1267, placeDescription: "Camp in the valley above Dho Tarap, below the Numa La." }); // APPROXIMATE
export const PELUNG_TANG = place({ name: "Pelung Tang", elevation: 4465, lat: 29.185, lng: 83.065, placeDescription: "High pasture between the Numa La and the Baga La." }); // APPROXIMATE
export const BAGA_LA_PHEDI = place({ name: "Baga La Phedi", elevation: 4115, lat: 29.14353, lng: 83.00283, placeDescription: "Camp below the Baga La on the Phoksundo side." });
export const KHOMA = place({ name: "Khoma", elevation: 4060, lat: 29.4378, lng: 83.1438, placeDescription: "Small Upper Dolpo village of barley fields and a gompa east of Saldang." });
export const SHIMEN = place({ name: "Shimen", elevation: 3935, lat: 29.44657, lng: 83.19141, placeDescription: "Village of fields and chortens in the Panzang valley." });
export const TINJE = place({ name: "Tinje", elevation: 4200, lat: 29.37204, lng: 83.29123, placeDescription: "Village with an airstrip and old monastery in the wide Panzang valley." });
export const RAPKA = place({ name: "Rapka", elevation: 4560, lat: 29.20273, lng: 83.28988, placeDescription: "Herders' camp at the confluence of two high valleys, below the Mola La." });
export const CHHARKA = place({ name: "Chharka Bhot", elevation: 4320, lat: 29.08989, lng: 83.4154, placeDescription: "Walled village of Upper Dolpo, on the old trade route to Mustang." });
export const MOLA_HIGH_CAMP = place({ name: "Mola La High Camp", elevation: 4700, lat: 29.1517, lng: 83.2196, placeDescription: "Camp in the high valley east of Tokyu, below the Mola La." }); // APPROXIMATE
export const NORBULUNG = place({ name: "Norbulung", elevation: 4755, lat: 29.00005, lng: 83.47615, placeDescription: "Camp in the desert valley south-east of Chharka." });
export const SANGDA_HC = place({ name: "Sangda La High Camp", elevation: 5000, lat: 28.945, lng: 83.525, placeDescription: "Camp on bare ground below the Niwar La and the Sangda La." }); // APPROXIMATE
export const GHALDEN = place({ name: "Ghalden Ghuldun", elevation: 4245, lat: 28.9138, lng: 83.62095, placeDescription: "Camp in a hollow on the Mustang side of the Sangda La." });
export const SANGDA = place({ name: "Sangda", elevation: 3770, lat: 28.90407, lng: 83.67791, placeDescription: "Tiny, remote village of Mustang, on the old salt route to Dolpo." });
export const DHORPATAN = place({ name: "Dhorpatan", elevation: 2860, lat: 28.49029, lng: 83.06727, placeDescription: "Wide grassland with a Tibetan refugee settlement, at the heart of the Dhorpatan Hunting Reserve." });
export const LAMSUNG = place({ name: "Lamsung", elevation: 2190, lat: 28.4731, lng: 83.2391, placeDescription: "Magar village on the trail from Darbang to the Jaljala Pass." }); // APPROXIMATE
export const GURJAGHAT = place({ name: "Gurjaghat", elevation: 3020, lat: 28.5, lng: 83.15, placeDescription: "Herders' settlement on the open pastures west of the Jaljala Pass." }); // APPROXIMATE
export const TAKUR = place({ name: "Takur", elevation: 3190, lat: 28.5286, lng: 83.0319, placeDescription: "Camp in the forest north of Dhorpatan." }); // APPROXIMATE
export const PELMA = place({ name: "Pelma", elevation: 2480, lat: 28.6575, lng: 82.9453, placeDescription: "Remote Magar village on the trail north from Dhorpatan to Dolpo." });
export const JANG_LA_PHEDI = place({ name: "Jang La Phedi", elevation: 3800, lat: 28.7981, lng: 82.931, placeDescription: "Camp below the Jang La, the pass into Dolpo from the south." }); // APPROXIMATE

export const NANGDALO_LA = point("Nangdalo La", 5360);
export const SHEY_LA = point("Shey La", 5160);
export const JENG_LA = point("Jeng La", 5120);
export const NUMA_LA = point("Numa La", 5160);
export const BAGA_LA = point("Baga La", 5169);
export const MOLA_LA = point("Mola La", 5030);
export const NIWAR_LA = point("Niwar La", 5152);
export const SANGDA_LA = point("Sangda La", 5560);
export const BIMA_LOJUN_LA = point("Bima Lojun La", 4460);
export const JALJALA_PASS = point("Jaljala Pass", 3390);
export const JANG_LA = point("Jang La", 4535);
export const KAGMARA_LA = point("Kagmara La", 5115);
export const TSAKANG = point("Tsakang Gompa", 4650);
export const SHEY_KORA = point("Crystal Mountain Kora", 4850);

// ---------------------------------------------------------------------------
// Kanchenjunga and the far east
// ---------------------------------------------------------------------------

export const SUKETAR = place({ name: "Suketar", elevation: 2400, lat: 27.3514, lng: 87.6949, placeDescription: "Ridge above Taplejung with the old airstrip and the trail to Pathibhara." });
export const LALI_KHARKA = place({ name: "Lali Kharka", elevation: 2250, lat: 27.3705, lng: 87.7508, placeDescription: "Village on the ridge north of Suketar, on the pilgrim trail to Pathibhara." });
export const KAFLEPATI = place({ name: "Kaflepati", elevation: 2930, lat: 27.40958, lng: 87.757, placeDescription: "Pilgrim lodges in the forest below the Pathibhara Devi temple." });
export const PATHIBHARA = point("Pathibhara Devi Temple", 3794);
export const CHIRWA = place({ name: "Chirwa", elevation: 1270, lat: 27.4876, lng: 87.74044, placeDescription: "Riverside village in the Tamor gorge, among cardamom fields." });
export const LELEP = place({ name: "Lelep", elevation: 1710, lat: 27.52868, lng: 87.79854, placeDescription: "Village at the confluence of the Tamor and Ghunsa rivers, with the park office." });
export const SEKATHUM = place({ name: "Sekathum", elevation: 1660, lat: 27.5352, lng: 87.8039, placeDescription: "Riverside village where the Ghunsa Khola meets the Tamor, at the end of the road." });
export const AMJILOSA = place({ name: "Amjilosa", elevation: 2440, lat: 27.56731, lng: 87.85765, placeDescription: "Lodges on a shelf high above the Ghunsa gorge." });
export const GYABLA = place({ name: "Gyabla", elevation: 2730, lat: 27.61403, lng: 87.87343, placeDescription: "Small Sherpa village in fir and rhododendron forest." });
export const GHUNSA = place({ name: "Ghunsa", elevation: 3430, lat: 27.66081, lng: 87.93643, placeDescription: "Sherpa village of wooden houses and prayer flags, the largest on the north side of Kanchenjunga." });
export const KAMBACHEN = place({ name: "Kambachen", elevation: 4050, lat: 27.7028, lng: 87.9687, placeDescription: "Summer settlement of stone huts beneath Jannu (7,711 m)." }); // APPROXIMATE
export const LHONAK = place({ name: "Lhonak", elevation: 4780, lat: 27.79007, lng: 88.03561, placeDescription: "Lodges on a sandy plain beside the Kanchenjunga Glacier." });
export const PANGPEMA = point("Pangpema", 5143);
export const SELE_LE = place({ name: "Sele Le", elevation: 4290, lat: 27.6181, lng: 87.94132, placeDescription: "Lodge in a high bowl above Ghunsa, on the route over the passes to Tseram." });
export const TSERAM = place({ name: "Tseram", elevation: 3870, lat: 27.56917, lng: 87.97733, placeDescription: "Lodges in the Simbuwa valley below the Yalung Glacier." });
export const RAMCHE = place({ name: "Ramche", elevation: 4580, lat: 27.59407, lng: 88.03138, placeDescription: "Pasture and lodge beside the Yalung Glacier, below the south face of Kanchenjunga." });
export const OKTANG = point("Oktang", 4730);
export const TORONTAN = place({ name: "Torontan", elevation: 2990, lat: 27.52809, lng: 87.91344, placeDescription: "Lodges in the rhododendron forest of the Simbuwa Khola." });
export const DHUPI_BHANJYANG = place({ name: "Dhupi Bhanjyang", elevation: 2540, lat: 27.47302, lng: 87.91115, placeDescription: "Saddle in the forest on the trail from Yamphudin to Torontan." });
export const YAMPHUDIN = place({ name: "Yamphudin", elevation: 2080, lat: 27.45609, lng: 87.89782, placeDescription: "Village of Limbu, Rai, Sherpa and Gurung families, the last on the way to the south base camp." });
export const KHEBANG = place({ name: "Khebang", elevation: 1910, lat: 27.39424, lng: 87.88849, placeDescription: "Limbu village of cardamom and millet fields, where the road ends." });
export const OLANGCHUNG_GOLA = place({ name: "Olangchung Gola", elevation: 3208, lat: 27.67981, lng: 87.77868, placeDescription: "Old Walung trading village near the Tibetan border, with a 500-year-old monastery." });
export const ILLA_DANDA = place({ name: "Illa Danda", elevation: 2050, lat: 27.5702, lng: 87.7931, placeDescription: "Camp on a ridge high above the Tamor." }); // APPROXIMATE
export const SELEP_KHARKA = place({ name: "Selep Kharka", elevation: 2525, lat: 27.5929, lng: 87.7901, placeDescription: "Herders' clearing in the forest of the upper Tamor." }); // APPROXIMATE
export const UPPER_LANGMALE = place({ name: "Upper Langmale", elevation: 3890, lat: 27.7101, lng: 87.7269, placeDescription: "Pasture camp in the valley west of Olangchung Gola." }); // APPROXIMATE
export const LUMBA_SUMBA_CAMP = place({ name: "Lumba Sumba Pass Camp", elevation: 4750, lat: 27.7226, lng: 87.6851, placeDescription: "Camp on rock and grass below the Lumba Sumba pass." }); // APPROXIMATE
export const CHAURI_KHARKA = place({ name: "Chauri Kharka", elevation: 4390, lat: 27.752, lng: 87.5939, placeDescription: "Yak pasture on the Sankhuwasabha side of the Lumba Sumba." }); // APPROXIMATE
export const THUDAM = place({ name: "Thudam", elevation: 3530, lat: 27.7574, lng: 87.5446, placeDescription: "Isolated Bhotia village of a few houses in the forest." }); // APPROXIMATE
export const CHYAMTANG = place({ name: "Chyamtang", elevation: 2230, lat: 27.77198, lng: 87.44101, placeDescription: "Bhotia village of wooden houses above the Arun." });
export const HATIYA = place({ name: "Hatiya", elevation: 1590, lat: 27.73669, lng: 87.33792, placeDescription: "Village near the Arun on the new road towards Kimathanka." });
export const LUMBA_SUMBA = point("Lumba Sumba Pass", 5177);
export const SELE_PASSES = point("Sinelapche La", 4709);
export const LASIYA_BHANJYANG = point("Lasiya Bhanjyang", 3415);

// ---------------------------------------------------------------------------
// Makalu, the Barun and the Arun
// ---------------------------------------------------------------------------

export const NUM = place({ name: "Num", elevation: 1560, lat: 27.55696, lng: 87.28446, placeDescription: "Ridge village above the Arun gorge, at the end of the road from Tumlingtar." });
export const SEDUWA = place({ name: "Seduwa", elevation: 1500, lat: 27.58768, lng: 87.26957, placeDescription: "Rai village on the far side of the Arun, with the Makalu-Barun park checkpost." });
export const TASHIGAON = place({ name: "Tashigaon", elevation: 2100, lat: 27.62649, lng: 87.23238, placeDescription: "The last village on the way to Makalu, a Sherpa and Rai settlement among cardamom fields." });
export const KHONGMA = place({ name: "Khongma Danda", elevation: 3560, lat: 27.65636, lng: 87.20792, placeDescription: "Lodges on a ridge-top clearing, the acclimatisation stop below the Shipton La." });
export const DOBATO = place({ name: "Dobato", elevation: 3900, lat: 27.7278, lng: 87.19, placeDescription: "Lodge in a forest clearing on the far side of the Shipton La and Keke La." }); // APPROXIMATE
export const YANGLE_KHARKA = place({ name: "Yangle Kharka", elevation: 3600, lat: 27.75821, lng: 87.16749, placeDescription: "Pasture and lodges on the floor of the Barun valley." });
export const LANGMALE = place({ name: "Langmale Kharka", elevation: 4410, lat: 27.79725, lng: 87.12654, placeDescription: "High pasture in the upper Barun valley, below Peak 6 and Peak 7." });
export const SHERSHONG = place({ name: "Shershong", elevation: 4615, lat: 27.8058, lng: 87.1053, placeDescription: "Pasture at the bend of the Barun valley, with the first full view of Makalu." }); // APPROXIMATE
export const MAKALU_BC = place({ name: "Makalu Base Camp", elevation: 4870, lat: 27.83534, lng: 87.07607, placeDescription: "Camp and lodges beneath the south face of Makalu (8,485 m), the fifth-highest mountain." });
export const SWISS_BC = place({ name: "Swiss Base Camp", elevation: 5150, lat: 27.8387, lng: 87.0642, placeDescription: "Camp on the moraine above Makalu Base Camp, below the Sherpani Col." }); // APPROXIMATE
export const SHERPANI_BC = place({ name: "Sherpani Col Base Camp", elevation: 5690, lat: 27.8468, lng: 87.0352, placeDescription: "Camp on the glacier at the foot of the Sherpani Col." }); // APPROXIMATE
export const BARUNTSE_BC = place({ name: "Baruntse Base Camp", elevation: 5450, lat: 27.8543, lng: 86.9588, placeDescription: "Camp in the upper Hongu basin below Baruntse (7,129 m)." }); // APPROXIMATE
export const GOTHE_BAZAAR = place({ name: "Gothe Bazaar", elevation: 690, lat: 27.4028, lng: 87.06492, placeDescription: "Small bazaar in the warm lower valley west of the Arun." });
export const SALPA_PHEDI = place({ name: "Salpa Phedi", elevation: 1530, lat: 27.40683, lng: 86.97899, placeDescription: "Rai village at the foot of the long climb to the Salpa pass." });
export const SALPA_BHANJYANG = place({ name: "Salpa Bhanjyang", elevation: 3350, lat: 27.44073, lng: 86.92463, placeDescription: "Lodges on the forested pass between the Arun and the Dudh Koshi." });
export const BUNG = place({ name: "Bung", elevation: 1900, lat: 27.51281, lng: 86.83067, placeDescription: "Large Rai village of terraced fields in the Hongu valley." });
export const NAJING_DINGMA = place({ name: "Najing Dingma", elevation: 2650, lat: 27.5691, lng: 86.7936, placeDescription: "Small settlement of lodges in the forest below the Surke La." }); // APPROXIMATE
export const PANGKONGMA = place({ name: "Pangkongma", elevation: 2850, lat: 27.6133, lng: 86.735, placeDescription: "Sherpa village with a monastery on the ridge east of the Dudh Koshi." }); // APPROXIMATE
export const SHIPTON_LA = point("Shipton La", 4216);
export const SWISS_VIEWPOINT = point("Swiss Base Camp Viewpoint", 5150);
export const BARUN_GLACIER = point("Barun Glacier Viewpoint", 5050);
export const SHERPANI_COL = point("Sherpani Col", 6180);
export const WEST_COL = point("West Col", 6135);
export const KARI_LA = point("Kari La", 3145);
export const SURKE_LA = point("Surke La", 3085);
export const SHERSHONG_POINT = point("Shershong", 4615);

// ---------------------------------------------------------------------------
// Milke Danda, Tinjure and Jaljale
// ---------------------------------------------------------------------------

export const CHAUKI = place({ name: "Chauki", elevation: 2700, lat: 27.20625, lng: 87.46719, placeDescription: "Village on the ridge north of Basantapur, with views to Makalu and Kanchenjunga." });
export const TINJURE = place({ name: "Tinjure Danda", elevation: 2890, lat: 27.18, lng: 87.4411, placeDescription: "Rhododendron ridge of Terhathum, Nepal's 'rhododendron capital'." }); // APPROXIMATE
export const GUPHA_POKHARI = place({ name: "Gupha Pokhari", elevation: 2890, lat: 27.28492, lng: 87.50608, placeDescription: "Small lake and bazaar on the Milke ridge, facing the Kanchenjunga and Makalu ranges." });
export const MILKE_DANDA = place({ name: "Milke Danda", elevation: 3390, lat: 27.39, lng: 87.45, placeDescription: "Camp in the rhododendron forest on the crest of the Milke ridge." }); // APPROXIMATE
export const JALJALE = place({ name: "Jaljale", elevation: 3780, lat: 27.53, lng: 87.66, placeDescription: "Camp on the Jaljale Himal ridge, among high lakes and pastures." }); // APPROXIMATE
export const BIRATNAGAR = place({ name: "Biratnagar", elevation: 72, lat: 26.48288, lng: 87.26263, placeDescription: "Industrial city of the eastern plains with the airport for the Milke ridge." });
export const MILKE_VIEWPOINT = point("Milke Danda Viewpoint", 3750);
export const JALJALE_RIDGE = point("Jaljale Ridge", 4300);

// ---------------------------------------------------------------------------
// The Hinku, the Hongu and Mera
// ---------------------------------------------------------------------------

export const CHUTANGA = place({ name: "Chutanga", elevation: 3450, lat: 27.67104, lng: 86.75958, placeDescription: "Lodges in a clearing in the forest above Lukla, below the Zatrwa La." });
export const THULI_KHARKA = place({ name: "Thuli Kharka", elevation: 4300, lat: 27.64173, lng: 86.77636, placeDescription: "Lodges on a pasture on the far side of the Zatrwa La." });
export const KOTHE = place({ name: "Kothe", elevation: 3600, lat: 27.666, lng: 86.816, placeDescription: "Lodges on the floor of the Hinku valley in fir and rhododendron forest." }); // APPROXIMATE
export const THANGNAK = place({ name: "Thangnak", elevation: 4350, lat: 27.73208, lng: 86.83417, placeDescription: "Summer pasture and lodges below the Charpate Himal, with a gompa in the cliff." });
export const KHARE = place({ name: "Khare", elevation: 5045, lat: 27.74461, lng: 86.87687, placeDescription: "The highest lodges of the Hinku, beneath the Mera Glacier." });
export const KONGME_DINGMA = place({ name: "Kongme Dingma", elevation: 4850, lat: 27.74183, lng: 86.92296, placeDescription: "Camp in the Hongu valley below the Mera La." });
export const SETO_POKHARI = place({ name: "Seto Pokhari", elevation: 5035, lat: 27.80075, lng: 86.94364, placeDescription: "Camp beside a pale glacial lake in the upper Hongu." });
export const PANCH_POKHARI_HONGU = place({ name: "Panch Pokhari", elevation: 5400, lat: 27.8357, lng: 86.9304, placeDescription: "Five lakes in the upper Hongu basin, ringed by Baruntse, Chamlang and Ama Dablam." }); // APPROXIMATE
export const AMPHU_BC = place({ name: "Amphu Lapcha Base Camp", elevation: 5650, lat: 27.86152, lng: 86.92069, placeDescription: "Camp on the moraine at the foot of the Amphu Lapcha's icefall." });
export const RAMAILO_DANDA = place({ name: "Ramailo Danda", elevation: 3276, lat: 27.6043, lng: 86.77609, placeDescription: "Lodge on a ridge with a view of Mera Peak and the Hinku valley." });
export const CHHATRA_KHOLA = place({ name: "Chhatra Khola", elevation: 2800, lat: 27.618, lng: 86.8, placeDescription: "Lodge in the forest of the lower Hinku, far from any village." }); // APPROXIMATE
export const ZATRWA_LA = point("Zatrwa La", 4610);
export const MERA_BC = point("Mera Base Camp", 5350);
export const MERA_LA = point("Mera La", 5415);
export const AMPHU_LAPCHA = point("Amphu Lapcha", 5845);

// ---------------------------------------------------------------------------
// Karnali: Rara, Jumla, Sinja and Mugu
// ---------------------------------------------------------------------------

export const RARA = place({ name: "Rara Lake", elevation: 2990, lat: 29.5226, lng: 82.0952, placeDescription: "Nepal's largest lake, ringed by pine and juniper forest in Rara National Park." });
export const CHERE_CHAUR = place({ name: "Chere Chaur", elevation: 3055, lat: 29.3032, lng: 82.161, placeDescription: "Grassy meadow on the ridge above Jumla, with views of the Kanjiroba and Patrasi peaks." }); // APPROXIMATE
export const CHALACHAUR = place({ name: "Chalachaur", elevation: 2980, lat: 29.3654, lng: 82.079, placeDescription: "Meadow camp in the forest between Jumla and Sinja." }); // APPROXIMATE
export const SINJA = place({ name: "Sinja", elevation: 2490, lat: 29.4005, lng: 82.0308, placeDescription: "Valley of the old Khasa Malla capital, with the ruins of Lamathada and the Kanakasundari temple." });
export const GHORASAIN = place({ name: "Ghorasain", elevation: 3050, lat: 29.448, lng: 82.0448, placeDescription: "Camp in the forest on the ridge between Sinja and Rara." }); // APPROXIMATE
export const PINA = place({ name: "Pina", elevation: 2380, lat: 29.49613, lng: 82.1464, placeDescription: "Village of terraced fields on the trail between Rara and the Ghurchi Lagna." });
export const CHAUTHA = place({ name: "Chautha", elevation: 2770, lat: 29.43081, lng: 82.10716, placeDescription: "Village on the old trail between Jumla and Rara." });
export const GOTHICHAUR = place({ name: "Gothichaur", elevation: 2780, lat: 29.21429, lng: 82.30685, placeDescription: "Wide high meadow east of Jumla where herders bring their flocks in summer." });
export const CHOTRA = place({ name: "Chotra", elevation: 2890, lat: 29.1901, lng: 82.3723, placeDescription: "Camp in the forest on the trail between Jumla and Dolpo." }); // APPROXIMATE
export const KAIGAON = place({ name: "Kaigaon", elevation: 2700, lat: 29.1208, lng: 82.5772, placeDescription: "Village in the Jagdulla valley, close to Hurikot." }); // APPROXIMATE
export const KAGMARA_PHEDI = place({ name: "Kagmara Phedi", elevation: 4000, lat: 29.1394, lng: 82.6761, placeDescription: "Camp in the valley below the west side of the Kagmara La." }); // APPROXIMATE
export const KAGMARA_EAST = place({ name: "Kagmara East Camp", elevation: 4210, lat: 29.1636, lng: 82.839, placeDescription: "Camp below the east side of the Kagmara La, above the Pungmo valley." }); // APPROXIMATE
export const GAMGADHI = place({ name: "Gamgadhi", elevation: 2125, lat: 29.54803, lng: 82.1544, placeDescription: "Mugu's small district headquarters on a slope above the Mugu Karnali." });
export const MANGRI = place({ name: "Mangri", elevation: 2250, lat: 29.58921, lng: 82.30583, placeDescription: "Village on the Mugu Karnali, east of Gamgadhi." });
export const MUGU_CAMP = place({ name: "Mugu Karnali Camp", elevation: 2900, lat: 29.5817, lng: 82.4161, placeDescription: "Camp in the forest of the upper Mugu Karnali." }); // APPROXIMATE
export const DOLPHU = place({ name: "Dolphu", elevation: 3410, lat: 29.57979, lng: 82.53819, placeDescription: "Remote village of the Chhayanath valley, now inside Nepal's newest national park." });
export const MURMA_TOP = point("Murma Top", 3700);
export const GHURCHI_LAGNA = point("Ghurchi Lagna", 3450);
export const DANPHE_LAGNA = point("Danphe Lagna", 3650);
export const CHHAYANATH_VIEWPOINT = point("Chhayanath Valley Viewpoint", 4000);

// ---------------------------------------------------------------------------
// The far west: Api, Saipal, Khaptad, Badimalika and Budhinanda
// ---------------------------------------------------------------------------

export const MAKARIGAD = place({ name: "Makarigad", elevation: 1630, lat: 29.7999, lng: 80.8355, placeDescription: "Village in the Chamelia valley on the trail to Api." });
export const GHUSA = place({ name: "Ghusa", elevation: 2210, lat: 29.8297, lng: 80.87061, placeDescription: "The last village below the Api Himal, with terraced fields and a school." });
export const DHAULI_ODAR = place({ name: "Dhauli Odar", elevation: 3100, lat: 29.8809, lng: 80.9091, placeDescription: "Camp beneath a great rock overhang in the forest below Api." });
export const API_BC = place({ name: "Api Base Camp", elevation: 3860, lat: 29.95624, lng: 80.94798, placeDescription: "Pasture and simple lodge facing the glaciers of Api (7,132 m)." });
export const DHULI = place({ name: "Dhuli", elevation: 2310, lat: 29.77301, lng: 81.26938, placeDescription: "Village in the upper Seti valley of Bajhang, the last before Saipal." });
export const SAIPAL_CAMP = place({ name: "Saipal Camp", elevation: 3670, lat: 29.78, lng: 81.3178, placeDescription: "Pasture camp in the forest on the way to Saipal." }); // APPROXIMATE
export const SAIPAL_BC = place({ name: "Saipal Base Camp", elevation: 4100, lat: 29.78, lng: 81.3533, placeDescription: "Camp in the high valley below Saipal Himal (7,031 m)." }); // APPROXIMATE
export const JHIGRANA = place({ name: "Jhigrana", elevation: 2300, lat: 29.341, lng: 81.04529, placeDescription: "Small settlement on the ridge below the Khaptad plateau." });
export const KHAPTAD = place({ name: "Khaptad", elevation: 3050, lat: 29.373, lng: 81.1316, placeDescription: "The park headquarters on the rolling grasslands (patans) of Khaptad National Park." });
export const RATAPANI = place({ name: "Ratapani", elevation: 2890, lat: 29.368, lng: 81.4797, placeDescription: "Camp in the forest on the climb to Badimalika." }); // APPROXIMATE
export const BADIMALIKA_PATAN = place({ name: "Badimalika Patan", elevation: 3800, lat: 29.3506, lng: 81.4768, placeDescription: "Grassland camp just below the Badimalika temple." }); // APPROXIMATE
export const PANDUSAIN = place({ name: "Pandusain", elevation: 2790, lat: 29.5547, lng: 81.5141, placeDescription: "Camp on the pilgrim trail from Martadi to Budhinanda." }); // APPROXIMATE
export const BUDHINANDA_HC = place({ name: "Budhinanda High Camp", elevation: 3870, lat: 29.6163, lng: 81.5278, placeDescription: "Camp on the pastures below Budhinanda Lake." }); // APPROXIMATE
export const KOLTI = place({ name: "Kolti", elevation: 1400, lat: 29.50289, lng: 81.6685, placeDescription: "Airstrip village in eastern Bajura." });
export const LATINATH = point("Latinath", 1710);
export const API_VIEWPOINT = point("Api Glacier Viewpoint", 4200);
export const SAIPAL_VIEWPOINT = point("Saipal Moraine Viewpoint", 4500);
export const SAHASRA_LINGA = point("Sahasra Linga", 3276);
export const BADIMALIKA_TEMPLE = point("Badimalika Temple", 4090);
export const BUDHINANDA_LAKE = point("Budhinanda Lake", 4575);

// ---------------------------------------------------------------------------
// Humla and Limi
// ---------------------------------------------------------------------------

export const DHARAPORI = place({ name: "Dharapori", elevation: 2300, lat: 30.00463, lng: 81.76849, placeDescription: "Village in the Karnali gorge below Simikot." });
export const KERMI = place({ name: "Kermi", elevation: 2670, lat: 30.0516, lng: 81.69885, placeDescription: "Village with hot springs and two monasteries in the Karnali valley." });
export const YALBANG = place({ name: "Yalbang", elevation: 3020, lat: 30.05782, lng: 81.62488, placeDescription: "Village with the large Namkha Khyung Dzong monastery." });
export const TUMKOT = place({ name: "Tumkot", elevation: 3380, lat: 30.0827, lng: 81.51538, placeDescription: "Village below the Sakya monastery of Dhungkar Choezom." });
export const YARI = place({ name: "Yari", elevation: 3700, lat: 30.11252, lng: 81.43314, placeDescription: "Village of Tibetan-style houses below the Nara La." });
export const HILSA = place({ name: "Hilsa", elevation: 3640, lat: 30.15177, lng: 81.33335, placeDescription: "Border post on the Karnali, facing the Tibetan side of the river." });
export const MANEPEME = place({ name: "Manepeme", elevation: 3960, lat: 30.17, lng: 81.3933, placeDescription: "Camp below a cliff of mani stones and a meditation cave, on the way into Limi." }); // APPROXIMATE
export const TIL = place({ name: "Til", elevation: 3940, lat: 30.22162, lng: 81.45262, placeDescription: "The westernmost of the three Limi villages, close to the Tibetan border." });
export const HALJI = place({ name: "Halji", elevation: 3740, lat: 30.22388, lng: 81.51399, placeDescription: "Limi village around the 11th-century Rinchenling monastery." });
export const JANG = place({ name: "Jang", elevation: 4010, lat: 30.24056, lng: 81.5951, placeDescription: "The highest Limi village, with hot springs below it." });
export const TALUNG = place({ name: "Talung", elevation: 4260, lat: 30.24888, lng: 81.68834, placeDescription: "Herders' camp in the high valley east of Jang." }); // APPROXIMATE
export const SHINJUNGMA = place({ name: "Shinjungma", elevation: 3650, lat: 30.086, lng: 81.694, placeDescription: "Camp in the forest on the south side of the Nyalu La." }); // APPROXIMATE
export const NARA_LA = point("Nara La", 4560);
export const NYALU_LA = point("Nyalu La", 4950);
export const LAPCHA_LA = point("Lapcha La", 5000);

// ---------------------------------------------------------------------------
// Lookups
// ---------------------------------------------------------------------------

const isPoint = (v: unknown): v is { name: string; elevation: number } => typeof v === "object" && v !== null && "elevation" in v && "name" in v;

/** Every place defined or re-used here. */
export const ALL_PLACES: Place[] = [...REUSED, ...REGISTRY];

/** Every named place with a known elevation, for checking the figures in the day titles. */
export const TITLE_ELEVATIONS = new Map<string, number>([
  ...Object.values(EVEREST)
    .filter((v): v is Place => !Array.isArray(v) && isPoint(v))
    .map((pl): [string, number] => [pl.name, pl.elevation]),
  ...[...ALL_PLACES, ...POINTS].map((pl): [string, number] => [pl.name, pl.elevation]),
]);

/** Two places sharing a name with different elevations would make the title check meaningless. */
for (const pl of [...ALL_PLACES, ...POINTS]) {
  const other = [...ALL_PLACES, ...POINTS].find((o) => o.name === pl.name && o.elevation !== pl.elevation);
  if (other) throw new Error(`${pl.name} is defined at ${pl.elevation} m and ${other.elevation} m`);
}

/** Nights spent in tents with a camping crew. */
export const CAMPS = new Set<string>(
  [
    SALLAGHARI, ITALIAN_BC, GLACIER_CAMP, DHAULAGIRI_BC, HIDDEN_VALLEY, YAK_KHARKA_DH,
    TILICHO_LAKE_CAMP, MESOKANTO_PHEDI, HIMLUNG_BC,
    LURI_GOMPA, GHUMA_THANTI, DAMODAR_KUNDA, SARIBUNG_BC, NAGORU,
    TRAKARDING_CAMP, NGOLE, TASHI_LAPCHA_HC,
    PANIPAKHA, TARE_KHARKA, NGEJU_KHARKA,
    LAINI, NAWARPANI, NUMA_LA_BC, PELUNG_TANG, BAGA_LA_PHEDI, PHOKSUNDO_KHOLA, NANGDALO_HC, SHEY_GOMPA, NAMGUNG, SALDANG,
    JENG_LA_PHEDI, KHOMA, SHIMEN, TINJE, RAPKA, MOLA_HIGH_CAMP, NORBULUNG, SANGDA_HC, GHALDEN, TAKUR, JANG_LA_PHEDI,
    ILLA_DANDA, SELEP_KHARKA, UPPER_LANGMALE, LUMBA_SUMBA_CAMP, CHAURI_KHARKA, THUDAM,
    SHERSHONG, SWISS_BC, SHERPANI_BC, BARUNTSE_BC, AMPHU_BC, KONGME_DINGMA, SETO_POKHARI, PANCH_POKHARI_HONGU,
    MILKE_DANDA, JALJALE,
    CHERE_CHAUR, CHALACHAUR, GHORASAIN, GOTHICHAUR, CHOTRA, KAGMARA_PHEDI, KAGMARA_EAST, MUGU_CAMP,
    DHAULI_ODAR, SAIPAL_CAMP, SAIPAL_BC, RATAPANI, BADIMALIKA_PATAN, PANDUSAIN, BUDHINANDA_HC,
    MANEPEME, TALUNG, SHINJUNGMA,
  ].map((x) => x.name),
);

/** Nights in a village house with a family, or a community homestay. */
export const HOMESTAYS = new Set<string>(
  [
    MURI, BOGHARA, DOBANG, LULANG, GURJA_KHANI, LUMNANG, LAMSUNG, GURJAGHAT, PELMA, KHAHARE,
    OLANGCHUNG_GOLA, CHYAMTANG, HATIYA, TINJURE, SINJA, PINA, CHAUTHA, KAIGAON, MANGRI, DOLPHU,
    MAKARIGAD, GHUSA, DHULI, JHIGRANA, TIL, HALJI, JANG,
  ].map((x) => x.name),
);

/** Nights in a monastery's own guesthouse. */
export const MONASTERY_STAYS = new Set<string>([NAR_PHEDI.name, LAPCHI.name, THODUNG.name]);

/** Nights in a town hotel outside Kathmandu (on the way in or out). */
export const TOWN_HOTELS = new Set<string>(
  [
    POKHARA, NEPALGUNJ, LUMBINI, BHADRAPUR, ILAM, TAPLEJUNG, TUMLINGTAR, BASANTAPUR, DHANGADHI, DARCHULA,
    CHAINPUR_BAJHANG, SILGADHI, MARTADI, JUMLA, BESISAHAR,
  ].map((x) => x.name),
);
