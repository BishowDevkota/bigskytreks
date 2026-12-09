import { LANGTANG_TREKS, type Stage } from "../langtang-treks/stages";
import {
  CHISAPANI,
  GATLANG,
  KYANJIN_GOMPA,
  LAMA_HOTEL,
  SERMATHANG,
  SYABRU_BESI,
  TARKEGHYANG,
  TIMBU,
  TSERKO_RI,
} from "../langtang-treks/places";
import { DENG, GUMBA_LUNGDANG, JAGAT, NAMRUNG, SAMAGAUN } from "../manaslu-treks/places";
import { MANASLU_TREKS } from "../manaslu-treks/stages";
import {
  BARPAK,
  BHOTANG,
  BIHI,
  CHALISH,
  DUDH_POKHARI,
  GANESH_BASE_CAMP_TSUM,
  HINDUNG,
  JHARLANG,
  JUGAL_BASE_CAMP,
  KATHMANDU,
  KHURPU_BHANJYANG,
  LANGSHISA_CAMP,
  LAPRAK,
  MANASLU_BASE_CAMP,
  MORAINE_CAMP,
  NAMBAI_KHARKA,
  NASIM_PATI,
  NOJET_KHARKA,
  NYAK,
  PALDOR_BASE_CAMP,
  PALDOR_HIGH_CAMP,
  PANCH_POKHARI,
  PANGSANG_LA,
  RUPINA_FOREST_CAMP,
  RUPINA_LA,
  RUPINA_NORTH_CAMP,
  RUPINA_PHEDI,
  SERANG_GOMPA,
  SOMDANG,
  THULO_DHUNGA,
  TILMAN_PASS,
  TIPLING,
  TRIBHUVAN_AIRPORT,
  YALA_BASE_CAMP,
} from "./places";

export type { Stage };

/**
 * Every day used by the off-the-beaten-track treks. Days already written for
 * the Langtang and Manaslu pages are reused by key from those definitions, so
 * the same walk reads the same everywhere on the site; the rest are new here.
 */

function reuse(treks: { title: string; stages: Stage[] }[], title: string, key: string): Stage {
  const trek = treks.find((t) => t.title === title);
  const stage = trek?.stages.find((s) => s.key === key);
  if (!stage) throw new Error(`no "${key}" day in "${title}"`);
  return stage;
}
const fromLangtang = (title: string, key: string) => reuse(LANGTANG_TREKS, title, key);
const fromManaslu = (title: string, key: string) => reuse(MANASLU_TREKS as unknown as { title: string; stages: Stage[] }[], title, key);

const LV10 = "Langtang Valley Trek – 10 Days";
const GANJA14 = "Langtang Ganja La Pass Trek – 14 Days";
const HELAMBU9 = "Helambu Circuit Trek – 9 Days";
const MANASLU14 = "Manaslu Circuit Trek – 14 Days";
const TSUM16 = "Tsum Valley Trek – 16 Days";

export const L = {
  driveToSyabruBesi: fromLangtang(LV10, "ktm-syabru-besi"),
  syabruBesiToLamaHotel: fromLangtang(LV10, "syabru-besi-lama-hotel"),
  lamaHotelToLangtang: fromLangtang(LV10, "lama-hotel-langtang"),
  langtangToKyanjin: fromLangtang(LV10, "langtang-kyanjin"),
  kyanjinRi: fromLangtang(LV10, "kyanjin-ri"),
  tserkoRi: fromLangtang("Langtang Valley Trek – 11 Days", "tserko-ri"),
  kyanjinToLamaHotel: fromLangtang(LV10, "kyanjin-lama-hotel"),
  lamaHotelToSyabruBesi: fromLangtang(LV10, "lama-hotel-syabru-besi"),
  driveFromSyabruBesi: fromLangtang(LV10, "syabru-besi-ktm"),
  kyanjinToNgegang: fromLangtang(GANJA14, "kyanjin-ngegang"),
  ganjaLa: fromLangtang(GANJA14, "ganja-la"),
  keldangToDukpu: fromLangtang(GANJA14, "keldang-dukpu"),
  dukpuToTarkeghyang: fromLangtang(GANJA14, "dukpu-tarkeghyang"),
  driveFromTarkeghyang: fromLangtang(GANJA14, "tarkeghyang-ktm"),
  syabruBesiToGatlang: fromLangtang("Tamang Heritage Trail Trek – 10 Days", "syabru-besi-gatlang"),
  sundarijalToChisapani: fromLangtang(HELAMBU9, "sundarijal-chisapani"),
  chisapaniToKutumsang: fromLangtang(HELAMBU9, "chisapani-kutumsang"),
  kutumsangToTharepati: fromLangtang(HELAMBU9, "kutumsang-tharepati"),
  tharepatiToMelamchiGaon: fromLangtang(HELAMBU9, "tharepati-melamchi-gaon"),
  melamchiGaonToTarkeghyang: fromLangtang(HELAMBU9, "melamchi-gaon-tarkeghyang"),
  tarkeghyangToSermathang: fromLangtang(HELAMBU9, "tarkeghyang-sermathang"),
};

export const M = {
  driveToMachhaKhola: fromManaslu(MANASLU14, "ktm-machha-khola"),
  machhaKholaToJagat: fromManaslu(MANASLU14, "machha-khola-jagat"),
  jagatToDeng: fromManaslu(MANASLU14, "jagat-deng"),
  /** The neutral wording, written for routes that arrive at Deng from somewhere other than the gorge. */
  dengToNamrung: fromManaslu("Manaslu Circuit and Tsum Valley Trek – 20 Days", "deng-namrung"),
  namrungToLho: fromManaslu(MANASLU14, "namrung-lho"),
  lhoToSamagaun: fromManaslu(MANASLU14, "lho-samagaun"),
  samagaunAcclimatisation: fromManaslu(MANASLU14, "samagaun-acclimatisation"),
  samagaunToSamdo: fromManaslu(MANASLU14, "samagaun-samdo"),
  samdoToDharamsala: fromManaslu(MANASLU14, "samdo-dharamsala"),
  larkeLa: fromManaslu(MANASLU14, "larke-la"),
  bhimtangToDharapani: fromManaslu(MANASLU14, "bhimtang-dharapani"),
  driveFromDharapani: fromManaslu(MANASLU14, "dharapani-ktm"),
  driveToMachhaKholaTsum: fromManaslu(TSUM16, "ktm-machha-khola"),
  jagatToLokpa: fromManaslu(TSUM16, "jagat-lokpa"),
  lokpaToChumling: fromManaslu(TSUM16, "lokpa-chumling"),
  chumlingToChhokangparo: fromManaslu(TSUM16, "chumling-chhokangparo"),
  chhokangparoToNile: fromManaslu(TSUM16, "chhokangparo-nile"),
  nileToMuGompa: fromManaslu(TSUM16, "nile-mu-gompa"),
  muGompaToChhokangparo: fromManaslu(TSUM16, "mu-gompa-chhokangparo"),
  chhokangparoToLungdang: fromManaslu(TSUM16, "chhokangparo-lungdang"),
  lungdangToLokpa: fromManaslu(TSUM16, "lungdang-lokpa"),
  lokpaToJagat: fromManaslu(TSUM16, "lokpa-jagat"),
  jagatToMachhaKhola: fromManaslu(TSUM16, "jagat-machha-khola"),
  driveFromMachhaKhola: fromManaslu(TSUM16, "machha-khola-ktm"),
};

// ---------------------------------------------------------------------------
// Kathmandu
// ---------------------------------------------------------------------------

/** What the arrival and departure days need to know about a trek. */
export type Ctx = {
  /** Where the drive on day 2 (or 3) goes. */
  start: string;
  /** The hardest part, for the briefing: "the crossing of the <strong>Tilman Pass (5,320 m)</strong>". */
  crux: string;
  /** Restricted-area permits named as in the briefing, if the route needs them. */
  restricted?: string;
  camping: boolean;
  technical?: boolean;
  /** One sentence for the departure day. */
  send: string;
};

const WELCOME =
  "Welcome to Nepal. A Big Sky Treks representative meets you at Tribhuvan International Airport in <strong>Kathmandu (1,400 m)</strong> and takes you to your hotel by private vehicle — look for the Big Sky Treks name board as you leave the arrivals hall.";

export function arrival(c: Ctx, restDayNext: boolean): Stage {
  const kit = c.technical
    ? "a down jacket, a four-season sleeping bag, mountaineering boots"
    : c.camping
      ? "a down jacket, a four-season sleeping bag, gaiters"
      : "a down jacket, a warm sleeping bag, trekking poles";
  const permits = c.restricted
    ? `The <strong>${c.restricted}</strong> can only be issued once you hold a Nepal visa, so we finalise ${restDayNext ? "it tomorrow" : "it today"} from the passport and visa details you bring — please send us a passport scan and photo before you travel.${restDayNext ? "" : " If your flight lands late in the afternoon, or on a Saturday when government offices are closed, ask us about arriving a day earlier."}`
    : "We arrange your national park permit and TIMS card from the passport details you send us before you travel, so please bring your passport and two passport photos.";
  return {
    key: restDayNext ? "arrival-rest" : "arrival",
    title: "Arrival in Nepal and Transfer to Hotel (Kathmandu – 1,400m)",
    stay: KATHMANDU,
    walkHours: 0,
    paras: [
      WELCOME,
      `${restDayNext ? "Tomorrow is kept free for sightseeing and preparation, so there is no need to rush anything today." : `The drive to ${c.start} leaves tomorrow morning.`} ${permits}`,
      `In the evening your guide meets you at the hotel for a briefing: the daily stages, ${c.crux}, ${c.camping ? "how the camps work, " : ""}and a check of your kit. Anything missing — ${kit} — can be bought or hired in Thamel. Overnight in Kathmandu.`,
    ],
  };
}

export function kathmanduTour(c: Ctx): Stage {
  return {
    key: "kathmandu-tour",
    title: "Rest Day, Trekking Preparation and Kathmandu City Tour (Kathmandu – 1,400m)",
    stay: KATHMANDU,
    walkHours: 0,
    paras: [
      `A day to recover from the flight, finish your preparation and see something of the Kathmandu Valley before heading into the hills${c.restricted ? ", while your guide completes the restricted-area permits" : ""}. After breakfast you set out on a guided sightseeing tour by private vehicle.`,
      "The tour usually takes in four of the valley's UNESCO World Heritage Sites: <strong>Pashupatinath</strong>, the great Hindu temple on the Bagmati River; <strong>Boudhanath</strong>, one of the largest stupas in the world and the heart of Kathmandu's Tibetan community; <strong>Swayambhunath</strong>, the hilltop 'Monkey Temple' looking out over the city; and the palaces and temples of <strong>Kathmandu Durbar Square</strong>.",
      `Back at the hotel in the afternoon there is time for last-minute shopping in Thamel and to repack${c.camping ? ", and your guide checks your sleeping bag and cold-weather kit for the camps" : ""}. An early night is a good idea, as the drive to ${c.start} starts early tomorrow. Overnight in Kathmandu.`,
    ],
  };
}

export function departure(c: Ctx): Stage {
  return {
    key: "departure",
    title: "Departure from Kathmandu (1,400m)",
    stay: null,
    endsAt: TRIBHUVAN_AIRPORT,
    walkHours: 0,
    paras: [
      "Your last day in Nepal. If your flight leaves later in the day there is time for a final walk around Thamel, some souvenir shopping — prayer flags, singing bowls and pashmina are all easy to find — or a visit to one of the heritage sites near the city.",
      "A Big Sky Treks representative collects you from your hotel and drives you to Tribhuvan International Airport by private vehicle, around three hours before your international flight.",
      `${c.send} We hope to welcome you back to the Himalaya soon. Safe travels.`,
    ],
  };
}

const FAREWELL =
  "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel for a long hot shower. In the evening we celebrate the end of the trek together over a farewell dinner of Nepali food. Overnight in Kathmandu.";

// ---------------------------------------------------------------------------
// Ruby Valley and the Ganesh Himal
// ---------------------------------------------------------------------------

export const GATLANG_TO_SOMDANG: Stage = {
  key: "gatlang-somdang",
  title: "Trek from Gatlang (2,238m) to Somdang (3,270m) via Khurpu Bhanjyang (3,719m) (14 km, 7 Hrs Walk)",
  stay: SOMDANG,
  walkHours: 7,
  highPoint: KHURPU_BHANJYANG,
  paras: [
    "A long climb out of the Tamang villages into the high country. The trail leaves Gatlang through its fields and climbs steadily west through forest of oak, rhododendron and fir, with the snow peaks of the <strong>Ganesh Himal</strong> appearing ahead as you gain height.",
    "Above the tree line the path crosses open grazing ground to the pass of <strong>Khurpu Bhanjyang (3,719 m)</strong>, hung with prayer flags, where Langtang Lirung and the Langtang range line the skyline behind you. It is the highest point of the day and a fine place for a rest.",
    "From the pass the trail drops into the valley of the Somdang Khola to <strong>Somdang (3,270 m)</strong>, a small settlement of lodges in a high, open valley at the foot of Paldor Peak. Few trekkers come this far, and the evening is quiet and cold. Overnight in a teahouse.",
  ],
};

export const SOMDANG_ACCLIMATISATION: Stage = {
  key: "somdang-acclimatisation",
  title: "Acclimatization Day at Somdang (3,270m)",
  stay: SOMDANG,
  walkHours: 0,
  paras: [
    "A day at Somdang to let your body adjust before the climb to Paldor Base Camp, which gains more than 1,200 m. The rule is to climb high during the day and come back down to sleep, and your guide leads a hike up the slopes above the valley to suit the group.",
    "As you climb, the glaciers of <strong>Paldor Peak (5,896 m)</strong> and the peaks of the Ganesh Himal come into view at the head of the valley, and on clear days the Langtang range stands out to the east. Herders bring their animals up to these pastures in summer.",
    "Back in Somdang in the afternoon there is time to rest, drink plenty and repack for the camping days ahead. Your guide checks everyone's oxygen saturation in the evening, as on every night from here on. Overnight in a teahouse.",
  ],
};

export const SOMDANG_TO_PALDOR_BC: Stage = {
  key: "somdang-paldor-base-camp",
  title: "Trek from Somdang (3,270m) to Paldor Base Camp (4,480m) (7 km, 5 Hrs Walk)",
  stay: PALDOR_BASE_CAMP,
  walkHours: 5,
  paras: [
    "Today you leave the lodges behind. The camping crew sets off ahead with the tents and kitchen, and you follow them up the valley north of Somdang on a herders' trail, climbing steadily over grass and scree.",
    "The valley narrows and steepens as you gain height, and the glaciers of <strong>Paldor Peak</strong> loom closer with every hour. Walk slowly and drink plenty: this is a big gain in a day, and the air is noticeably thinner above 4,000 m.",
    "<strong>Paldor Base Camp (4,480 m)</strong> is a camp in a high, open valley at the foot of the peak, used by climbing teams heading for the summit. You arrive to find the tents up and tea ready. The night is cold, and the stars are extraordinary. Overnight in tents.",
  ],
};

export const PALDOR_HIGH_CAMP_DAY: Stage = {
  key: "paldor-high-camp",
  title: "Hike to Paldor High Camp (4,750m) and Back to Paldor Base Camp (4,480m) (4 km, 4 Hrs Walk)",
  stay: PALDOR_BASE_CAMP,
  walkHours: 4,
  highPoint: PALDOR_HIGH_CAMP,
  paras: [
    "A day above base camp. You climb the moraine north of camp toward <strong>Paldor High Camp (4,750 m)</strong>, the site climbing teams use before the summit, on rough ground of boulders and scree. Take it slowly and stop often.",
    "From the high camp the view opens across the glaciers of Paldor to the peaks of the <strong>Ganesh Himal</strong> and, to the east, the Langtang range and the mountains of the Tibetan border. This is as high as a trekking group goes; the summit above needs a climbing permit and technical skills.",
    "You descend to base camp for a late lunch, with the afternoon to rest. Climbing high and coming back down to sleep is the best preparation for the walk out tomorrow. Overnight in tents.",
  ],
};

export const PALDOR_BC_TO_SOMDANG: Stage = {
  key: "paldor-base-camp-somdang",
  title: "Trek from Paldor Base Camp (4,480m) to Somdang (3,270m) (7 km, 4 Hrs Walk)",
  stay: SOMDANG,
  walkHours: 4,
  paras: [
    "A last look at the glaciers in the early light, then the walk back down the valley the way you came up. The descent is steep in places over loose ground, so use your trekking poles and take your time.",
    "As you lose height the air thickens and the grass and juniper return. The camping crew packs up behind you and catches up on the way down.",
    "<strong>Somdang (3,270 m)</strong> is reached by lunchtime, and a lodge with a warm dining room is a welcome change after two nights in tents. The afternoon is free to rest before the crossing of the Pangsang La into Ruby Valley tomorrow. Overnight in a teahouse.",
  ],
};

export const SOMDANG_TO_TIPLING: Stage = {
  key: "somdang-tipling",
  title: "Trek from Somdang (3,270m) to Tipling (2,078m) via Pangsang La (3,842m) (16 km, 7 Hrs Walk)",
  stay: TIPLING,
  walkHours: 7,
  highPoint: PANGSANG_LA,
  paras: [
    "The crossing into Ruby Valley. From Somdang the trail climbs steadily south-west through juniper and rhododendron to the open ridge of the <strong>Pangsang La (3,842 m)</strong>, the highest point of the Ruby Valley trek.",
    "On a clear morning the pass has one of the great views of central Nepal: the <strong>Ganesh Himal</strong> close at hand, Langtang Lirung to the east and, far to the west, Manaslu and Himalchuli. Ruby Valley is named for the precious stones once found in these hills.",
    "From the pass a long descent of almost 1,800 m leads down through pasture and forest to <strong>Tipling (2,078 m)</strong>, a large Tamang village of stone houses spread across a hillside, where Buddhist gompas and a Christian church stand side by side. Overnight in a teahouse or homestay.",
  ],
};

export const TIPLING_TO_CHALISH: Stage = {
  key: "tipling-chalish",
  title: "Trek from Tipling (2,078m) to Chalish (1,690m) via Sertung (1,950m) (8 km, 4 Hrs Walk)",
  stay: CHALISH,
  walkHours: 4,
  paras: [
    "A short, easy day through the heart of Ruby Valley. The trail leaves Tipling and contours west along the terraced hillside to <strong>Sertung (1,950 m)</strong>, a village of Tamang families with a gompa and views up to the Ganesh Himal.",
    "From Sertung the path descends gently through fields of millet, maize and buckwheat, crossing streams on small bridges, with the snow peaks of the Ganesh Himal rising directly above the valley to the north.",
    "<strong>Chalish (1,690 m)</strong> is a village of Tamang and Gurung families on the terraced slopes below the mountains. You arrive by lunchtime, with the afternoon free to walk through the village and meet the families who run its homestays. Overnight in a teahouse or homestay.",
  ],
};

export const CHALISH_TO_JHARLANG: Stage = {
  key: "chalish-jharlang",
  title: "Trek from Chalish (1,690m) to Jharlang (1,690m) (12 km, 6 Hrs Walk)",
  stay: JHARLANG,
  walkHours: 6,
  paras: [
    "The last walking day heads south out of Ruby Valley. The trail descends from Chalish through terraces and forest to the river, then climbs and contours along the valley side through the hamlets around Borang.",
    "The route rises and falls through farmland and patches of forest all day, with the Ganesh Himal now behind you and the green middle hills of Dhading spreading out ahead.",
    "<strong>Jharlang (1,690 m)</strong> is a Tamang village at the southern end of Ruby Valley, where the road to Dhading Besi begins. Tonight is the last night on the trail, and a good time to thank your guide and porters. Overnight in a teahouse or homestay.",
  ],
};

export const JHARLANG_TO_CHALISH: Stage = {
  key: "jharlang-chalish",
  title: "Trek from Jharlang (1,690m) to Chalish (1,690m) (12 km, 6 Hrs Walk)",
  stay: CHALISH,
  walkHours: 6,
  paras: [
    "The first walking day heads north into Ruby Valley. From Jharlang the trail contours along the valley side through farmland and the hamlets around Borang, dropping to cross the river and climbing again through terraces.",
    "As you walk north the snow peaks of the <strong>Ganesh Himal</strong> rise ahead above the valley, growing larger with every bend in the trail. The villages here see few foreign visitors, and the welcome is warm.",
    "<strong>Chalish (1,690 m)</strong> is a village of Tamang and Gurung families on the terraced slopes below the mountains, reached after around six hours. Tomorrow the climb toward the Ganesh Himal begins. Overnight in a teahouse or homestay.",
  ],
};

export const DRIVE_FROM_JHARLANG: Stage = {
  key: "jharlang-ktm",
  title: "Drive from Jharlang (1,690m) to Kathmandu (1,400m) (150 km, 8 Hours Drive)",
  stay: KATHMANDU,
  walkHours: 0,
  transport: "Ground transport from Jharlang to Kathmandu",
  paras: [
    "An early start for the drive back to the capital. The rough road winds down from Jharlang through the hills of Dhading, following the valleys south past villages and terraced fields to <strong>Dhading Besi</strong>, the district headquarters.",
    "From Dhading Besi the road improves and joins the Prithvi Highway beside the Trishuli River, then climbs into the Kathmandu Valley. The whole journey takes around eight hours with stops, longer after rain on the upper road.",
    FAREWELL,
  ],
};

export const DRIVE_TO_JHARLANG: Stage = {
  key: "ktm-jharlang",
  title: "Drive from Kathmandu (1,400m) to Jharlang (1,690m) (150 km, 8 Hours Drive)",
  stay: JHARLANG,
  walkHours: 0,
  transport: "Ground transport from Kathmandu to Jharlang",
  paras: [
    "An early start for the drive west out of the city. The road follows the Prithvi Highway beside the Trishuli River, then turns north to <strong>Dhading Besi</strong>, the headquarters of Dhading district, where the tarmac ends.",
    "Beyond Dhading Besi a rough road climbs north through the middle hills, past villages and terraced fields, toward the Ganesh Himal. The last hours are slow and bumpy — around eight hours in all, longer after rain.",
    "<strong>Jharlang (1,690 m)</strong> is a Tamang village at the southern end of Ruby Valley, and the walking starts here tomorrow. In the evening you may see the first snow of the Ganesh Himal to the north. Overnight in a teahouse or homestay.",
  ],
};

export const CHALISH_TO_HINDUNG: Stage = {
  key: "chalish-hindung",
  title: "Trek from Chalish (1,690m) to Hindung (2,400m) (5 km, 4 Hrs Walk)",
  stay: HINDUNG,
  walkHours: 4,
  paras: [
    "A short, steep climb north from Chalish toward the mountains. The trail climbs through terraced fields and then forest of oak and rhododendron, gaining some 700 m in around four hours.",
    "As you climb, the views open back over Ruby Valley to Tipling and Sertung on the far hillside, and the snow peaks of the Ganesh Himal fill the head of the valley ahead.",
    "<strong>Hindung (2,400 m)</strong> is a small Tamang settlement with a gompa on Gomba Danda, the ridge above Chalish. It is the last village before the base camp; above it, the route enters the forest and the camping days begin. Overnight in a homestay.",
  ],
};

export const HINDUNG_TO_THULO_DHUNGA: Stage = {
  key: "hindung-thulo-dhunga",
  title: "Trek from Hindung (2,400m) to Thulo Dhunga (3,340m) (8 km, 6 Hrs Walk)",
  stay: THULO_DHUNGA,
  walkHours: 6,
  paras: [
    "Today you leave the villages. The camping crew sets off ahead with the tents and kitchen, and the trail climbs north through dense forest of oak, rhododendron and fir — in full flower in spring — on a narrow herders' path.",
    "The climb is steady all day, gaining around 900 m, with occasional clearings looking up to the glaciers of the Ganesh Himal. There are no shops or lodges from here to base camp and back.",
    "<strong>Thulo Dhunga (3,340 m)</strong>, the 'big stone', is a herders' camp beneath a great boulder in a clearing of the forest. You arrive to find the tents up and tea ready. Overnight in tents.",
  ],
};

export const THULO_DHUNGA_TO_NOJET: Stage = {
  key: "thulo-dhunga-nojet",
  title: "Trek from Thulo Dhunga (3,340m) to Ganesh Himal Base Camp at Nojet Kharka (3,690m) (4 km, 3 Hrs Walk)",
  stay: NOJET_KHARKA,
  walkHours: 3,
  paras: [
    "A short climb above the tree line. The trail leaves the forest and climbs onto open pasture, with the great south face of the <strong>Ganesh Himal</strong> coming fully into view: Pabil (Ganesh IV, 7,104 m) and its neighbours, hung with glaciers.",
    "<strong>Nojet Kharka (3,690 m)</strong> is the summer pasture used as the base camp for the Ganesh Himal, a meadow beneath the mountains with streams running through it. You arrive by late morning.",
    "In the afternoon walk up the slopes above camp for a closer look at the glaciers, and come back down to sleep. It is very quiet here outside the herding season; you are likely to have the valley to yourselves. Overnight in tents.",
  ],
};

export const NOJET_EXPLORATION: Stage = {
  key: "nojet-exploration",
  title: "Exploration Day at Nojet Kharka (3,690m)",
  stay: NOJET_KHARKA,
  walkHours: 0,
  paras: [
    "A full day at base camp. Your guide leads a hike up the moraine above Nojet Kharka toward the glaciers, around four to five hours there and back, for the closest views of the <strong>Ganesh Himal</strong> and the high lakes below the ice — Kalo Kunda, the black lake, and Seto Kunda, the white lake.",
    "The route above camp is rough and unmarked, over moraine and grass, and how far you go depends on the conditions and the group. Pabil (Ganesh IV), Ganesh V and the peaks of the range tower directly above.",
    "Back at camp there is time to rest, take photographs as the light changes on the ice, and watch for Himalayan monal and blue sheep on the slopes. Overnight in tents.",
  ],
};

export const NOJET_TO_HINDUNG: Stage = {
  key: "nojet-hindung",
  title: "Trek from Nojet Kharka (3,690m) to Hindung (2,400m) (12 km, 6 Hrs Walk)",
  stay: HINDUNG,
  walkHours: 6,
  paras: [
    "A last sunrise on the Ganesh Himal from base camp, then the long walk back down. The trail retraces your steps across the pasture and down into the forest, past the camp at Thulo Dhunga.",
    "The descent through oak and rhododendron forest is steep in places and can be slippery after rain, so use your trekking poles. The camping crew packs up behind you and catches up on the way down.",
    "<strong>Hindung (2,400 m)</strong> is reached after around six hours, and the warmth of a village house is welcome after three nights in tents. Tonight is a good time to thank the camping crew. Overnight in a homestay.",
  ],
};

export const HINDUNG_TO_JHARLANG: Stage = {
  key: "hindung-jharlang",
  title: "Trek from Hindung (2,400m) to Jharlang (1,690m) via Chalish (1,690m) (16 km, 7 Hrs Walk)",
  stay: JHARLANG,
  walkHours: 7,
  paras: [
    "A long last day out of the mountains. The trail drops steeply from Hindung through forest and terraces to <strong>Chalish</strong>, where you stop for tea, then continues south down the valley.",
    "Beyond Chalish the route descends to the river and climbs and contours along the valley side through the hamlets around Borang, rising and falling through farmland and forest, with the Ganesh Himal now behind you.",
    "<strong>Jharlang (1,690 m)</strong>, a Tamang village where the road to Dhading Besi begins, is reached after around seven hours. Tonight is the last night on the trail, and a good time to thank your guide and porters. Overnight in a teahouse or homestay.",
  ],
};

// ---------------------------------------------------------------------------
// Langtang: Langshisa, Yala and Tilman's Pass
// ---------------------------------------------------------------------------

export const KYANJIN_TO_LANGSHISA: Stage = {
  key: "kyanjin-langshisa",
  title: "Trek from Kyanjin Gompa (3,870m) to Langshisa Kharka (4,160m) (10 km, 5 Hrs Walk)",
  stay: LANGSHISA_CAMP,
  walkHours: 5,
  paras: [
    "Today you leave the teahouse trail. The camping crew sets off ahead with the tents and kitchen, and you follow the Langtang Khola east up the valley beyond Kyanjin, across wide gravel flats and yak pastures, with glaciers spilling down the side valleys.",
    "The valley walls rise steeply on both sides, and the trail climbs so gently that you hardly notice the gain in height. You are now in the upper valley that Tibetan Buddhist texts describe as a <em>beyul</em>, a sacred hidden valley.",
    "<strong>Langshisa Kharka (4,160 m)</strong> is a summer grazing ground of stone huts at the end of the trail, below the white pyramid of <strong>Langshisa Ri</strong> and the moraine of the <strong>Langtang Glacier</strong>, one of the longest in Nepal. Overnight in tents.",
  ],
};

export const LANGSHISA_EXPLORATION: Stage = {
  key: "langshisa-exploration",
  title: "Exploration Day at Langshisa Kharka (4,160m)",
  stay: LANGSHISA_CAMP,
  walkHours: 0,
  paras: [
    "A full day at the head of the valley. Your guide leads a walk up onto the moraine of the <strong>Langtang Glacier</strong>, which curves away north-east toward the Tibetan border, around four to five hours there and back on rough, unmarked ground.",
    "From the moraine the view takes in Langshisa Ri, the peaks above the Langtang Glacier and, to the south, the ice of the Langshisa Glacier leading up toward Tilman's Pass — the remote country the explorer H. W. Tilman crossed in 1949.",
    "Back at camp the afternoon is for resting and watching the light on the peaks. You are almost certainly the only people here outside the herding season. Overnight in tents.",
  ],
};

export const LANGSHISA_TO_KYANJIN: Stage = {
  key: "langshisa-kyanjin",
  title: "Trek from Langshisa Kharka (4,160m) to Kyanjin Gompa (3,870m) (10 km, 4 Hrs Walk)",
  stay: KYANJIN_GOMPA,
  walkHours: 4,
  paras: [
    "An easy walk back down the valley in the morning light, with the peaks above Kyanjin ahead of you. The trail follows the Langtang Khola west across the gravel flats and yak pastures.",
    "The camping crew packs up behind you; from here on the trek returns to the teahouse trail, with lodges every night until the end.",
    "<strong>Kyanjin Gompa (3,870 m)</strong> is reached by lunchtime. A hot drink in a lodge dining room, a visit to the cheese factory and an afternoon of rest are welcome after the nights in tents. Overnight in a teahouse.",
  ],
};

export const KYANJIN_TO_YALA_BC: Stage = {
  key: "kyanjin-yala-base-camp",
  title: "Trek from Kyanjin Gompa (3,870m) to Yala Peak Base Camp (4,760m) (6 km, 5 Hrs Walk)",
  stay: YALA_BASE_CAMP,
  walkHours: 5,
  paras: [
    "Today you leave the lodges for a night high above the valley. The camping crew sets off ahead, and the trail climbs east from Kyanjin up the long slopes toward the yak pastures of <strong>Yala Kharka</strong>, where herders bring their animals in summer.",
    "Above the kharka the path climbs over grass and then moraine, steepening as you gain height, with Langtang Lirung and its glaciers growing across the valley behind you. Walk slowly — you are climbing almost 900 m.",
    "<strong>Yala Peak Base Camp (4,760 m)</strong> is a high meadow camp below Yala Peak, between Tserko Ri and the glaciers, used by climbing teams before the summit. Sunset on the Langtang range from here is unforgettable, and the night is very cold. Overnight in tents.",
  ],
};

export const YALA_BC_TO_KYANJIN: Stage = {
  key: "yala-base-camp-kyanjin",
  title: "Trek from Yala Peak Base Camp (4,760m) to Kyanjin Gompa (3,870m) (6 km, 3 Hrs Walk)",
  stay: KYANJIN_GOMPA,
  walkHours: 3,
  paras: [
    "Be up for sunrise at base camp, when the first light catches Langtang Lirung, Yala Peak and the glaciers of the upper valley. After breakfast the crew packs up and you begin the descent.",
    "The trail drops back over the moraine and the pastures of Yala Kharka to the valley floor. It is a short morning, mostly downhill, so take it steadily on the loose sections.",
    "<strong>Kyanjin Gompa (3,870 m)</strong> is reached by lunchtime, with the afternoon free to rest, visit the gompa or try the yak cheese. Tomorrow the walk back down the valley begins. Overnight in a teahouse.",
  ],
};

export const LANGSHISA_TO_MORAINE: Stage = {
  key: "langshisa-moraine-camp",
  title: "Trek from Langshisa Kharka (4,160m) to Moraine Camp (4,560m) (5 km, 5 Hrs Walk)",
  stay: MORAINE_CAMP,
  walkHours: 5,
  paras: [
    "Beyond Langshisa Kharka the trail runs out. Your guide leads the group south onto the lateral moraine of the <strong>Langshisa Glacier</strong>, picking a line through boulders, old moraine and patches of ice; the group moves together and slowly.",
    "It is a short distance but slow going, gaining about 400 m over rough ground, with the walls of Langshisa Ri and the peaks above Tilman's Pass closing in around you.",
    "<strong>Moraine Camp (4,560 m)</strong> is a flattened patch of moraine on the north side of the pass, exposed and very cold, with meltwater the only source of water. Your guide runs through the crampon and rope drill for tomorrow, and everyone gets to bed early. Overnight in tents.",
  ],
};

export const TILMAN_NORTH_TO_SOUTH: Stage = {
  key: "tilman-pass-north-south",
  title: "Trek from Moraine Camp (4,560m) to Jugal Himal Base Camp (4,660m) via Tilman Pass (5,320m) (11 km, 9 Hrs Walk)",
  stay: JUGAL_BASE_CAMP,
  walkHours: 9,
  highPoint: TILMAN_PASS,
  paras: [
    "The big day. You leave camp by headlamp and climb onto the glacier, roped together and wearing crampons, toward the saddle of <strong>Tilman Pass (5,320 m)</strong>. The final section is steep snow and ice where your guide fixes a rope; the climb from camp takes four to five hours.",
    "From the pass the view sweeps back over the Langtang peaks and south over the empty country of the Jugal Himal, with <strong>Dorje Lakpa (6,966 m)</strong> close at hand. The pass is named for H. W. Tilman, the British mountaineer who explored the valley in 1949.",
    "The descent on the south side is steep and loose, past the frozen lake of Dudh Pokhari, into a high valley beneath the Jugal peaks. <strong>Jugal Himal Base Camp (4,660 m)</strong> is reached after around nine hours. Your guide will not cross in poor weather; a day in hand on either side allows for waiting. Overnight in tents.",
  ],
};

export const TILMAN_SOUTH_TO_NORTH: Stage = {
  key: "tilman-pass-south-north",
  title: "Trek from Jugal Himal Base Camp (4,660m) to Moraine Camp (4,560m) via Tilman Pass (5,320m) (11 km, 9 Hrs Walk)",
  stay: MORAINE_CAMP,
  walkHours: 9,
  highPoint: TILMAN_PASS,
  paras: [
    "The big day. You leave camp by headlamp and climb north past the frozen lake of Dudh Pokhari onto steep, loose ground and then snow toward the saddle of <strong>Tilman Pass (5,320 m)</strong>. The final section is steep snow and ice where your guide fixes a rope, and you wear crampons.",
    "From the pass the Langtang peaks appear to the north — Langshisa Ri and the glaciers at the head of the Langtang Valley — and behind you the Jugal Himal, with <strong>Dorje Lakpa (6,966 m)</strong> close at hand. The pass is named for H. W. Tilman, who explored the valley in 1949.",
    "The descent on the north side crosses the crevassed <strong>Langshisa Glacier</strong>, roped together, to the lateral moraine. <strong>Moraine Camp (4,560 m)</strong> is reached after around nine hours. Your guide will not cross in poor weather; a day in hand allows for waiting. Overnight in tents.",
  ],
};

export const MORAINE_TO_KYANJIN: Stage = {
  key: "moraine-camp-kyanjin",
  title: "Trek from Moraine Camp (4,560m) to Kyanjin Gompa (3,870m) via Langshisa Kharka (4,160m) (16 km, 6 Hrs Walk)",
  stay: KYANJIN_GOMPA,
  walkHours: 6,
  paras: [
    "The rough ground first: your guide leads the group off the moraine to <strong>Langshisa Kharka (4,160 m)</strong> at the head of the Langtang Valley, where the trail begins again and the yak pastures open out.",
    "From Langshisa it is an easy walk west down the valley across gravel flats and pastures, with Langtang Lirung and the peaks above Kyanjin ahead. After the pass, the gentle gradient feels like a holiday.",
    "<strong>Kyanjin Gompa (3,870 m)</strong> is reached in the afternoon, after around six hours. Tonight is the first night in a lodge for some time, and a good evening to thank the camping crew. Overnight in a teahouse.",
  ],
};

// ---------------------------------------------------------------------------
// Panch Pokhari and the Jugal Himal
// ---------------------------------------------------------------------------

export const DRIVE_TO_BHOTANG: Stage = {
  key: "ktm-bhotang",
  title: "Drive from Kathmandu (1,400m) to Bhotang (1,840m) (110 km, 6 Hours Drive)",
  stay: BHOTANG,
  walkHours: 0,
  transport: "Ground transport from Kathmandu to Bhotang",
  paras: [
    "An early start for the drive east out of the Kathmandu Valley through Banepa and Dhulikhel to Panchkhal, where you turn north to <strong>Melamchi Pul Bazaar</strong>.",
    "From Melamchi the road follows the Indrawati valley north into Sindhupalchok, through villages and terraced fields, and climbs on a rough road to the village of Thangpal and beyond. The last hours are slow — around six hours in all, longer after rain.",
    "<strong>Bhotang (1,840 m)</strong> is a Tamang and Sherpa village at the end of the road, where the trail to Panch Pokhari begins. Tomorrow is a long climb, so an early night is a good idea. Overnight in a homestay or local lodge.",
  ],
};

export const BHOTANG_TO_NASIM_PATI: Stage = {
  key: "bhotang-nasim-pati",
  title: "Trek from Bhotang (1,840m) to Nasim Pati (3,700m) (11 km, 8 Hrs Walk)",
  stay: NASIM_PATI,
  walkHours: 8,
  paras: [
    "The biggest climb of the trek, gaining almost 1,900 m. The trail leaves Bhotang and climbs steadily east onto the long ridge that leads to Panch Pokhari, through fields and then forest of oak, rhododendron and fir.",
    "The climb is relentless but the forest keeps the day cool, and clearings look back over the Indrawati valley to the hills of Helambu. Walk slowly, drink plenty and tell your guide about any headache — this is a big gain in a day.",
    "<strong>Nasim Pati (3,700 m)</strong> is a pilgrim lodge on the open ridge, with the snow peaks of the <strong>Jugal Himal</strong> across the valley to the north-east. The evening light on the mountains is the reward for the climb. Overnight in a lodge.",
  ],
};

export const NASIM_PATI_TO_PANCH_POKHARI: Stage = {
  key: "nasim-pati-panch-pokhari",
  title: "Trek from Nasim Pati (3,700m) to Panch Pokhari (4,100m) (4 km, 3 Hrs Walk)",
  stay: PANCH_POKHARI,
  walkHours: 3,
  paras: [
    "A short climb along the ridge in the morning, gaining about 400 m. The trail follows the crest north above the tree line, past cairns and prayer flags, with the Jugal Himal growing larger with every step.",
    "<strong>Panch Pokhari (4,100 m)</strong>, the 'five lakes', lies in a high basin below the mountains: five small glacial lakes, a temple of Shiva and a group of pilgrim lodges. Hindus believe the lakes are a dwelling place of Shiva, and thousands of pilgrims walk here for the full-moon festival of Janai Purnima in August.",
    "You arrive by lunchtime, with the afternoon free to walk around the lakes — clockwise, as pilgrims do — and watch the light change on the peaks. It is cold after dark, so wear every layer you have. Overnight in a lodge.",
  ],
};

export const PANCH_POKHARI_EXPLORATION: Stage = {
  key: "panch-pokhari-exploration",
  title: "Exploration Day at Panch Pokhari (4,100m)",
  stay: PANCH_POKHARI,
  walkHours: 0,
  paras: [
    "A full day at the lakes. In the morning your guide leads a hike up the ridge north of the basin to around 4,400 m for a wide view of the <strong>Jugal Himal</strong> — Dorje Lakpa, Madiya and the peaks along the Tibetan border — and back over the hills of Helambu to the Langtang range.",
    "Climbing high and coming back down to sleep also helps your acclimatisation. Back at the lakes there is time to visit the temple and the shrines on the shore, and to sit quietly by the water.",
    "Outside the pilgrimage season the basin is almost empty, and the silence here is part of its magic. Please treat the lakes as the sacred place they are: no swimming, no washing in the water, and ask before photographing pilgrims. Overnight in a lodge.",
  ],
};

export const PANCH_POKHARI_TO_JUGAL_BC: Stage = {
  key: "panch-pokhari-jugal-base-camp",
  title: "Trek from Panch Pokhari (4,100m) to Jugal Himal Base Camp (4,660m) (6 km, 4 Hrs Walk)",
  stay: JUGAL_BASE_CAMP,
  walkHours: 4,
  paras: [
    "Today you leave the pilgrim trail. The camping crew sets off ahead with the tents and kitchen, and the route climbs north out of the lake basin over grass, rock and moraine into a high, empty valley.",
    "There is no trail beyond the lakes, only herders' paths and cairns, and your guide picks the line. As you climb, the great walls of the <strong>Jugal Himal</strong> close in: Dorje Lakpa (6,966 m), Urkinmang and the peaks above Tilman's Pass.",
    "<strong>Jugal Himal Base Camp (4,660 m)</strong> is a camp in the high valley below the peaks, exposed and very cold. You arrive to find the tents up and tea ready. Overnight in tents.",
  ],
};

export const JUGAL_EXPLORATION: Stage = {
  key: "jugal-dudh-pokhari",
  title: "Hike to Dudh Pokhari (4,970m) and Back to Jugal Himal Base Camp (4,660m) (6 km, 5 Hrs Walk)",
  stay: JUGAL_BASE_CAMP,
  walkHours: 5,
  highPoint: DUDH_POKHARI,
  paras: [
    "A day above base camp. You climb north up the valley over rough ground to <strong>Dudh Pokhari (4,970 m)</strong>, the 'milk lake', a glacial lake frozen for much of the year below the ice of Tilman's Pass.",
    "From the lake the view takes in the whole of the Jugal Himal around you, with <strong>Dorje Lakpa (6,966 m)</strong> close at hand and the glaciers of Urkinmang and the pass above. Few trekkers ever see this side of the range.",
    "You return to base camp in the afternoon, around five hours in all. Climbing high and coming back down to sleep is also good acclimatisation. Overnight in tents.",
  ],
};

export const JUGAL_BC_TO_PANCH_POKHARI: Stage = {
  key: "jugal-base-camp-panch-pokhari",
  title: "Trek from Jugal Himal Base Camp (4,660m) to Panch Pokhari (4,100m) (6 km, 3 Hrs Walk)",
  stay: PANCH_POKHARI,
  walkHours: 3,
  paras: [
    "A last look at the Jugal Himal in the early light, then the walk back down the valley to the lakes. The descent is short but rough in places, so use your trekking poles on the loose ground.",
    "The camping crew packs up behind you and catches up on the way down. From here on the trek returns to the lodges and the pilgrim trail.",
    "<strong>Panch Pokhari (4,100 m)</strong> is reached by late morning, with the afternoon free to walk around the five sacred lakes and visit the temple. Tonight is a good time to thank the camping crew. Overnight in a lodge.",
  ],
};

export const PANCH_POKHARI_TO_BHOTANG: Stage = {
  key: "panch-pokhari-bhotang",
  title: "Trek from Panch Pokhari (4,100m) to Bhotang (1,840m) via Nasim Pati (3,700m) (15 km, 8 Hrs Walk)",
  stay: BHOTANG,
  walkHours: 8,
  paras: [
    "A last sunrise over the lakes, then a long descent of more than 2,200 m. The trail follows the ridge back south past the cairns and prayer flags to <strong>Nasim Pati</strong>, where you stop for tea with the Jugal Himal behind you.",
    "Below Nasim Pati the path drops steeply into the forest of fir, rhododendron and oak, and then through fields and farms toward the Indrawati valley. Trekking poles make a big difference to the knees on a day like this.",
    "<strong>Bhotang (1,840 m)</strong> is reached after around eight hours. Tonight is the last night on the trail, and a good time to thank your guide and porters. Overnight in a homestay or local lodge.",
  ],
};

export const DRIVE_FROM_BHOTANG: Stage = {
  key: "bhotang-ktm",
  title: "Drive from Bhotang (1,840m) to Kathmandu (1,400m) (110 km, 6 Hours Drive)",
  stay: KATHMANDU,
  walkHours: 0,
  transport: "Ground transport from Bhotang to Kathmandu",
  paras: [
    "After breakfast you leave Bhotang for the drive back to the capital. The rough road winds down through Thangpal and the villages of the Indrawati valley to <strong>Melamchi Pul Bazaar</strong>.",
    "From Melamchi the road improves, joining the Araniko Highway at Panchkhal and climbing through Dhulikhel and Banepa into the Kathmandu Valley. The journey takes around six hours with stops, longer after rain on the upper road.",
    FAREWELL,
  ],
};

export const TARKEGHYANG_TO_SERMATHANG_ON: Stage = {
  ...L.tarkeghyangToSermathang,
  key: "tarkeghyang-sermathang-on",
  paras: [
    ...L.tarkeghyangToSermathang.paras.slice(0, 2),
    "<strong>Sermathang (2,620 m)</strong> spreads along a ridge of orchards and fields at the southern end of Helambu, with several gompas and long views of the Jugal Himal to the north-east — where the trek is heading next. You arrive by early afternoon, with time to visit the gompas. Overnight in a teahouse.",
  ],
};

export const SERMATHANG_TO_BHOTANG: Stage = {
  key: "sermathang-bhotang",
  title: "Trek from Sermathang (2,620m) to Bhotang (1,840m) (10 km, 5 Hrs Walk)",
  stay: BHOTANG,
  walkHours: 5,
  paras: [
    "Today you leave Helambu and cross east toward the Panch Pokhari ridge. The trail descends from Sermathang through forest and terraced fields, past chortens and small Hyolmo farms, into the valley below.",
    "After crossing the river the path climbs through farmland and villages on the far side, with the long ridge that leads up to Panch Pokhari rising ahead and the snow of the Jugal Himal beyond it.",
    "<strong>Bhotang (1,840 m)</strong> is a Tamang and Sherpa village at the end of the road up the Indrawati valley, and tomorrow the long climb to the lakes begins. Overnight in a homestay or local lodge.",
  ],
};

// ---------------------------------------------------------------------------
// Helambu: Tarkeghyang and Sermathang
// ---------------------------------------------------------------------------

export const TIMBU_TO_TARKEGHYANG_VILLAGE: Stage = {
  ...fromLangtang("Ama Yangri Trek – 5 Days", "ktm-timbu-tarkeghyang"),
  key: "ktm-timbu-tarkeghyang-village",
  paras: [
    ...fromLangtang("Ama Yangri Trek – 5 Days", "ktm-timbu-tarkeghyang").paras.slice(0, 2),
    "<strong>Tarkeghyang (2,600 m)</strong> is the largest Hyolmo village of Helambu, its stone houses with carved wooden windows packed closely around a large old monastery. In the late afternoon walk through the narrow lanes, visit the gompa and watch the light fade on the ridge of Ama Yangri above the village. Overnight in a teahouse.",
  ],
};

export const SERMATHANG_TO_MELAMCHI: Stage = {
  key: "sermathang-melamchi-ktm",
  title: "Trek from Sermathang (2,620m) to Melamchi Pul Bazaar and Drive to Kathmandu (1,400m) (14 km, 6 Hrs Walk)",
  stay: KATHMANDU,
  walkHours: 6,
  transport: "Ground transport from Melamchi Pul Bazaar to Kathmandu",
  paras: [
    "The last walking day follows the old trail down the ridge from Sermathang, the way Helambu traders walked to the valley before the roads came. It descends through forest, past chortens and the village of Dubhachaur, losing more than 1,700 m.",
    "Lower down, terraced fields of rice and millet and the warm air of the middle hills return, and the trail comes out at <strong>Melamchi Pul Bazaar</strong> on the Indrawati River — around six hours from Sermathang, all downhill, so use your trekking poles. Your vehicle is waiting for the drive of about three hours to Kathmandu.",
    FAREWELL,
  ],
};

// ---------------------------------------------------------------------------
// Manaslu: base camp and the Kyimolung valley
// ---------------------------------------------------------------------------

export const SAMAGAUN_ACCLIMATISATION_MBC: Stage = {
  key: "samagaun-acclimatisation-mbc",
  title: "Acclimatization Day at Samagaun (3,500m)",
  stay: SAMAGAUN,
  walkHours: 0,
  paras: [
    "A full day at Samagaun to let your body adjust before the climb to Manaslu Base Camp. In the morning your guide leads the walk to <strong>Birendra Lake</strong>, a milky turquoise glacial lake at the foot of the Manaslu Glacier, about an hour from the village.",
    "Strong walkers can continue to <strong>Pungyen Gompa (about 4,000 m)</strong>, a monastery beneath Manaslu and the Pungyen Glacier, roughly three hours up. Climbing high and coming back down to sleep is the best preparation for tomorrow.",
    "Back in Samagaun there is time to visit the village gompa and rest. In the evening your guide checks everyone's oxygen saturation and pulse with a pulse oximeter, as on every night from here to the pass. Overnight in a teahouse.",
  ],
};

export const MANASLU_BASE_CAMP_DAY: Stage = {
  key: "manaslu-base-camp",
  title: "Hike to Manaslu Base Camp (4,800m) and Back to Samagaun (3,500m) (14 km, 8 Hrs Walk)",
  stay: SAMAGAUN,
  walkHours: 8,
  highPoint: MANASLU_BASE_CAMP,
  paras: [
    "The big day of the trek. You leave Samagaun early and climb past Birendra Lake onto the steep lateral moraine of the Manaslu Glacier, gaining some 1,300 m over rough, rocky ground. It is a long, hard climb, so take it slowly and drink plenty.",
    "<strong>Manaslu Base Camp (4,800 m)</strong> sits on the moraine directly beneath <strong>Manaslu (8,163 m)</strong>, the eighth-highest mountain in the world, where expedition teams camp in spring and autumn. The icefall and the glaciers above are close enough to hear.",
    "After time at base camp you descend the same way to Samagaun, around eight hours for the round trip. If anyone is struggling with the altitude, your guide turns the group round lower down — the view from the moraine is still magnificent. Overnight in a teahouse.",
  ],
};

export const DENG_TO_BIHI: Stage = {
  key: "deng-bihi",
  title: "Trek from Deng (1,860m) to Bihi (2,150m) via Bihi Phedi (2,010m) (8 km, 4 Hrs Walk)",
  stay: BIHI,
  walkHours: 4,
  paras: [
    "A shorter day up the Budhi Gandaki. The trail crosses the river and climbs through Rana to <strong>Bihi Phedi (2,010 m)</strong>, where the main Manaslu Circuit trail carries on up the valley and a quieter path turns off toward the Kyimolung valley.",
    "Above Bihi Phedi the path climbs through fields and forest to the small village of Bihi, with its mani walls and chortens, where the houses and their people are Tibetan in culture.",
    "<strong>Bihi (2,150 m)</strong> is a small village of stone houses where few trekkers stay. You arrive in the early afternoon, with time to rest before the climb to Serang Gompa tomorrow. Overnight in a teahouse or homestay.",
  ],
};

export const BIHI_TO_SERANG: Stage = {
  key: "bihi-serang-gompa",
  title: "Trek from Bihi (2,150m) to Serang Gompa (3,050m) (10 km, 6 Hrs Walk)",
  stay: SERANG_GOMPA,
  walkHours: 6,
  paras: [
    "Today you leave the circuit for the <strong>Kyimolung valley</strong>, one of the <em>beyul</em> — hidden valleys — said in Tibetan Buddhist tradition to have been blessed by Guru Rinpoche as places of refuge. The trail climbs east from Bihi through forest of pine, fir and rhododendron.",
    "The path is narrow and steep in places, crossing streams and climbing through quiet forest with occasional views back across the Budhi Gandaki to the peaks above Namrung. Very few trekkers walk this trail.",
    "<strong>Serang Gompa (3,050 m)</strong> is a monastery and retreat in the forest of the Kyimolung valley, home to a community of monks and young students. Visitors are welcome to stay in the monastery's simple guesthouse. Please dress modestly and ask before taking photographs. Overnight at Serang Gompa.",
  ],
};

export const SERANG_EXPLORATION: Stage = {
  key: "serang-exploration",
  title: "Exploration Day at Serang Gompa (3,050m)",
  stay: SERANG_GOMPA,
  walkHours: 0,
  paras: [
    "A full day in the Kyimolung valley. In the early morning you may be able to sit quietly at the back of the prayers in the monastery, then walk with your guide up the valley above Serang, through forest and pasture, for views of the peaks around the head of the valley.",
    "The valley has long been a place of retreat, and its caves and hermitages are still used by meditators. Your guide can explain the stories of the beyul and the history of the monastery, and introduce you to the community if it is a good time.",
    "The afternoon is for resting, reading and enjoying the stillness of one of the quietest places on the Manaslu side of Nepal. A donation to the monastery is customary and appreciated. Overnight at Serang Gompa.",
  ],
};

export const SERANG_TO_BIHI: Stage = {
  key: "serang-gompa-bihi",
  title: "Trek from Serang Gompa (3,050m) to Bihi (2,150m) (10 km, 5 Hrs Walk)",
  stay: BIHI,
  walkHours: 5,
  paras: [
    "Step outside early to hear the morning prayers drifting from the monastery, then after breakfast say goodbye to the community and walk back down the Kyimolung valley the way you came, through pine, fir and rhododendron forest where Himalayan monal and other pheasants are sometimes seen.",
    "The descent is steep in places, so take your time and use your trekking poles. Views open back across the Budhi Gandaki to the peaks above Namrung and the upper valley where the circuit continues.",
    "<strong>Bihi (2,150 m)</strong> is reached in the early afternoon, with time to rest before rejoining the Manaslu Circuit tomorrow. Overnight in a teahouse or homestay.",
  ],
};

export const BIHI_TO_NAMRUNG: Stage = {
  key: "bihi-namrung",
  title: "Trek from Bihi (2,150m) to Namrung (2,630m) (12 km, 5 Hrs Walk)",
  stay: NAMRUNG,
  walkHours: 5,
  paras: [
    "You rejoin the Manaslu Circuit and head north up the valley. The trail continues through forest and small settlements to <strong>Ghap</strong>, where the mani walls grow longer and more elaborate, some carved with images of Buddhist deities; pass them with the wall on your right.",
    "Above Ghap the forest changes from subtropical to temperate — pine, fir and rhododendron — and the air turns cooler. The final section climbs steeply on a stone trail through the trees.",
    "<strong>Namrung (2,630 m)</strong> has a permit checkpost and a good choice of lodges, and from the village the first big peaks of the circuit come into view: Siringi Himal, Ganesh Himal and Himal Chuli. Overnight in a teahouse.",
  ],
};

// ---------------------------------------------------------------------------
// Gorkha: the Rupina La
// ---------------------------------------------------------------------------

export const DRIVE_TO_BARPAK: Stage = {
  key: "ktm-barpak",
  title: "Drive from Kathmandu (1,400m) to Barpak (1,920m) (190 km, 8 Hours Drive)",
  stay: BARPAK,
  walkHours: 0,
  transport: "Ground transport from Kathmandu to Barpak",
  paras: [
    "An early start for the long drive west. The road follows the Prithvi Highway beside the Trishuli River to Abu Khaireni, then turns north into Gorkha district, the old heartland of the kingdom that unified Nepal in the eighteenth century.",
    "Beyond Gorkha the road climbs into the hills of the Daraudi valley, rough and winding in its upper sections — around eight hours in all, longer after rain.",
    "<strong>Barpak (1,920 m)</strong> is a large Gurung village of stone houses spread across a hillside. It was the epicentre of the April 2015 earthquake and lost almost every house; what stands now was rebuilt by the community, and it is once again one of the largest villages in the middle hills. Overnight in a homestay.",
  ],
};

export const BARPAK_TO_LAPRAK: Stage = {
  key: "barpak-laprak",
  title: "Trek from Barpak (1,920m) to Laprak (2,130m) (6 km, 4 Hrs Walk)",
  stay: LAPRAK,
  walkHours: 4,
  paras: [
    "A gentle first walking day between two Gurung villages. The trail climbs out of Barpak to a ridge with views of Manaslu, Himalchuli and the Ganesh Himal, then descends through forest and fields to cross a stream.",
    "From the stream the path climbs again through terraces toward Laprak, with the snow peaks growing on the skyline ahead. You arrive by early afternoon.",
    "<strong>Laprak (2,130 m)</strong> was also badly damaged in 2015 and has been rebuilt on new ground above the old village. In the evening your hosts may share Gurung songs and dances. Overnight in a homestay.",
  ],
};

export const LAPRAK_TO_NAMBAI: Stage = {
  key: "laprak-nambai-kharka",
  title: "Trek from Laprak (2,130m) to Nambai Kharka (2,900m) (8 km, 6 Hrs Walk)",
  stay: NAMBAI_KHARKA,
  walkHours: 6,
  paras: [
    "Today you leave the villages. The camping crew sets off ahead with the tents and kitchen, and the trail climbs north from Laprak through the last fields and into forest of oak and rhododendron.",
    "The path is a herders' route, narrow and steep in places, climbing almost 800 m through the forest with occasional clearings looking up to the ridges below the Rupina La. There are no lodges or shops from here to the Budhi Gandaki.",
    "<strong>Nambai Kharka (2,900 m)</strong> is a summer grazing ground in the forest, where herders bring their animals up from Laprak. You arrive to find the tents up and tea ready. Overnight in tents.",
  ],
};

export const NAMBAI_TO_FOREST_CAMP: Stage = {
  key: "nambai-rupina-forest-camp",
  title: "Trek from Nambai Kharka (2,900m) to Rupina Forest Camp (3,400m) (6 km, 4 Hrs Walk)",
  stay: RUPINA_FOREST_CAMP,
  walkHours: 4,
  paras: [
    "A shorter day by design, letting your body adjust to the altitude. The trail climbs on through rhododendron, birch and fir forest, up the long valley that leads toward the pass.",
    "As the trees thin, <strong>Manaslu</strong>, <strong>Himalchuli</strong> and the <strong>Ganesh Himal</strong> fill the skyline behind you, three separate massifs with no other trekkers in the view.",
    "<strong>Rupina Forest Camp (3,400 m)</strong> is a clearing in the forest beside a stream, reached by lunchtime. In the afternoon walk a little higher and come back down to sleep. Overnight in tents.",
  ],
};

export const FOREST_CAMP_TO_RUPINA_PHEDI: Stage = {
  key: "rupina-forest-camp-phedi",
  title: "Trek from Rupina Forest Camp (3,400m) to Rupina Phedi (4,000m) (3 km, 3 Hrs Walk)",
  stay: RUPINA_PHEDI,
  walkHours: 3,
  paras: [
    "A short, steep climb above the tree line. The trail leaves the forest and climbs over grass and rock, gaining about 600 m, with the notch of the Rupina La visible ahead on the ridge.",
    "Walk slowly and drink plenty — this is the highest you have been so far, and the air is thin. The views back over the forested ridges of Gorkha to Manaslu and Himalchuli are tremendous.",
    "<strong>Rupina Phedi (4,000 m)</strong> is a high camp on grass and rock at the foot of the pass. It is exposed and cold after dark. Eat well, drink plenty and get to bed early: tomorrow starts before dawn. Overnight in tents.",
  ],
};

export const RUPINA_LA_CROSSING: Stage = {
  key: "rupina-la",
  title: "Trek from Rupina Phedi (4,000m) to Rupina North Camp (3,970m) via Rupina La Pass (4,720m) (8 km, 8 Hrs Walk)",
  stay: RUPINA_NORTH_CAMP,
  walkHours: 8,
  highPoint: RUPINA_LA,
  paras: [
    "The big day. You leave camp by headlamp to be on the pass while the snow is still firm, climbing over scree and, often, snow for three to four hours to the saddle of the <strong>Rupina La (4,720 m)</strong>, a herders' pass between the Daraudi and Budhi Gandaki valleys.",
    "From the prayer flags on the pass the view spans Manaslu, Himalchuli and the Ganesh Himal. On most crossings there is nobody else here at all.",
    "The descent on the north side is steep and loose over scree and snow, and microspikes are useful early in the season. <strong>Rupina North Camp (3,970 m)</strong> is reached after around eight hours. If fresh snow or poor visibility closes the pass, your guide waits a day at Rupina Phedi rather than cross. Overnight in tents.",
  ],
};

export const NORTH_CAMP_TO_NYAK: Stage = {
  key: "rupina-north-camp-nyak",
  title: "Trek from Rupina North Camp (3,970m) to Nyak (2,300m) (14 km, 7 Hrs Walk)",
  stay: NYAK,
  walkHours: 7,
  paras: [
    "A long descent of almost 1,700 m toward the Budhi Gandaki. The trail drops from the camp over pasture and then into forest of birch, rhododendron and pine, following the valley that drains north-east from the pass.",
    "Lower down the forest thickens and the path is steep and can be slippery, so use your trekking poles. The camping crew packs up behind you; tonight is the last night in tents for a while.",
    "<strong>Nyak (2,300 m)</strong> is a village high above the Budhi Gandaki, where the Rupina route meets the Manaslu trail. From here you are inside the Manaslu restricted area, and your guide shows the permits at the checkpost. Tonight is a good time to thank the camping crew. Overnight in a teahouse or homestay.",
  ],
};

export const NYAK_TO_JAGAT: Stage = {
  key: "nyak-jagat",
  title: "Trek from Nyak (2,300m) to Jagat (1,340m) via Philim (11 km, 5 Hrs Walk)",
  stay: JAGAT,
  walkHours: 5,
  paras: [
    "The trail descends from Nyak to the main Manaslu trail at Nyak Phedi and follows the <strong>Budhi Gandaki</strong> downstream to <strong>Philim</strong>, a large Gurung village surrounded by terraces of millet and maize.",
    "Below Philim the path contours along the hillside through Sirdibas and Salleri, with prayer flags and mani walls along the way, and drops to the river.",
    "<strong>Jagat (1,340 m)</strong>, a neat village of flagstone lanes and stone houses at the entrance to the Manaslu Conservation Area, is reached after around five hours. Your guide checks the group out of the restricted area at the checkpost. Overnight in a teahouse.",
  ],
};

export const NYAK_TO_DENG: Stage = {
  key: "nyak-deng",
  title: "Trek from Nyak (2,300m) to Deng (1,860m) (12 km, 6 Hrs Walk)",
  stay: DENG,
  walkHours: 6,
  paras: [
    "Today you join the Manaslu Circuit and turn north up the Budhi Gandaki. The trail descends from Nyak to the main trail at Nyak Phedi and heads upstream into a dramatic gorge.",
    "The path climbs and drops along the steep valley wall through bamboo forest, where grey langur monkeys are often seen, crossing and re-crossing the river on long suspension bridges past Pewa.",
    "<strong>Deng (1,860 m)</strong> is a small, quiet settlement deep in the gorge. Above it the villages belong to people of Tibetan heritage, and the walk around Manaslu begins in earnest tomorrow. Overnight in a teahouse.",
  ],
};

// ---------------------------------------------------------------------------
// The Tsum side of the Ganesh Himal
// ---------------------------------------------------------------------------

export const GANESH_BASE_CAMP_FROM_LUNGDANG: Stage = {
  key: "lungdang-ganesh-base-camp",
  title: "Hike to Ganesh Himal Base Camp (4,200m) and Back to Gumba Lungdang (3,200m) (10 km, 7 Hrs Walk)",
  stay: GUMBA_LUNGDANG,
  walkHours: 7,
  highPoint: GANESH_BASE_CAMP_TSUM,
  paras: [
    "The big day of the trek. You leave the nunnery early and climb south up the valley behind it, through the last of the forest and then over grass and moraine, gaining about 1,000 m toward the north face of the <strong>Ganesh Himal</strong>.",
    "<strong>Ganesh Himal Base Camp (4,200 m)</strong> lies beneath Ganesh I (Yangra, 7,422 m), the highest peak of the range, with glaciers pouring down from its summit. Few trekkers come this far into the side valleys of Tsum, and you are likely to have it to yourselves.",
    "You descend the same way to Gumba Lungdang, around seven hours in all. If the altitude is troubling anyone, your guide turns the group round lower down — the view from the moraine is still superb. Overnight at Gumba Lungdang.",
  ],
};

export { CHISAPANI, GATLANG, KYANJIN_GOMPA, LAMA_HOTEL, SERMATHANG, SYABRU_BESI, TARKEGHYANG, TIMBU, TSERKO_RI };
