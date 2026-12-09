import type { Place } from "../new-treks/types";
import {
  AMA_YANGRI,
  BRIDDIM,
  CHANDANBARI,
  CHISAPANI,
  DHUNCHE,
  DUKPU,
  GANJA_LA,
  GATLANG,
  GHODA_TABELA,
  GHOPTE,
  GOSAIKUNDA,
  KATHMANDU,
  KELDANG,
  KUTUMSANG,
  KYANJIN_GOMPA,
  KYANJIN_RI,
  LAMA_HOTEL,
  LANGSHISA_KHARKA,
  LANGTANG_VILLAGE,
  LAUREBINA,
  LAUREBINA_LA,
  MELAMCHI_GAON,
  NAGTHALI,
  NGEGANG,
  PARVATI_KUNDA,
  PHEDI,
  SERMATHANG,
  SUNDARIJAL,
  SYABRU_BESI,
  TARKEGHYANG,
  THAREPATI,
  THULO_SYABRU,
  THUMAN,
  TIMBU,
  TIMURE,
  TATOPANI,
  TRIBHUVAN_AIRPORT,
  TSERKO_RI,
} from "./places";

/**
 * The Langtang region: the Langtang Valley, the Gosaikunda lakes, the Tamang
 * Heritage Trail, Helambu, Ama Yangri and the Ganja La, and the combinations
 * of them. Every trek starts with the airport pickup in Kathmandu and ends
 * with the airport drop.
 *
 * Each leg is written once, so every itinerary that walks it reads the same.
 * Legs whose wording depends on what comes before or after are functions.
 */

/** The parts of the region a trek visits, in the order it visits them. */
export type Area = "tamang" | "langtang" | "gosaikunda" | "helambu" | "ama-yangri" | "ganja";

export type Stage = {
  key: string;
  /** Day title exactly as it appears on the itinerary. */
  title: string;
  /** Where the night is spent; null on the departure day. */
  stay: Place | null;
  /** Where a day with no night stop ends, shown on the map and altitude chart in place of a stay. */
  endsAt?: Place;
  /** Paragraphs of the day description (plain text with inline <strong>). */
  paras: string[];
  /** Hours on foot from the title; 0 for drive, city and rest days. */
  walkHours: number;
  /** Ground transport used today, listed under the inclusions. */
  transport?: string;
  /** Highest point reached today when it is above the overnight stop. */
  highPoint?: { name: string; elevation: number };
};

export type LangtangTrek = {
  title: string;
  areas: Area[];
  stages: Stage[];
  /** Cloudinary public id of the hero, reused from an existing Langtang-region page. */
  heroImage: string;
};

/** What the arrival-day briefing and the departure day say about the trek. */
type Ctx = { areas: Area[]; crux: string; start: string; send: string; camping: boolean };

const AREA_NAME: Record<Area, string> = {
  tamang: "the Tamang Heritage Trail",
  langtang: "the Langtang Valley",
  gosaikunda: "the Gosaikunda lakes",
  helambu: "Helambu",
  "ama-yangri": "Ama Yangri",
  ganja: "the Ganja La",
};

const list = (items: string[]) => (items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);

function context(areas: Area[], start: string, crossesLaurebina: boolean): Ctx {
  const crux = areas.includes("ganja")
    ? "the camping days and the crossing of the <strong>Ganja La (5,122 m)</strong>"
    : crossesLaurebina
      ? "the crossing of the <strong>Laurebina La (4,610 m)</strong> above Gosaikunda"
      : areas.includes("gosaikunda")
        ? "the climb to <strong>Gosaikunda (4,380 m)</strong>"
        : areas.includes("langtang")
          ? "the climb of <strong>Kyanjin Ri (4,773 m)</strong> at the head of the valley"
          : areas.includes("ama-yangri")
            ? "the early climb of <strong>Ama Yangri (3,771 m)</strong>"
            : areas.includes("tamang")
              ? "the climb over the <strong>Nagthali</strong> ridge (3,165 m)"
              : "the long climb to <strong>Tharepati (3,640 m)</strong>";
  const parts: Record<Area, string> = {
    tamang: "the stone villages of the Tamang Heritage Trail",
    langtang: "the glaciers of the upper Langtang Valley",
    gosaikunda: "the sacred lakes of Gosaikunda",
    helambu: "the Hyolmo villages of Helambu",
    "ama-yangri": "the summit of Ama Yangri",
    ganja: "the Ganja La",
  };
  const send = `This trek has taken you to ${list(areas.map((a) => parts[a]))} — all within a day's drive of Kathmandu.`;
  return { areas, crux, start, send, camping: areas.includes("ganja") };
}

// ---------------------------------------------------------------------------
// Kathmandu
// ---------------------------------------------------------------------------

const WELCOME =
  "Welcome to Nepal. A Big Sky Treks representative meets you at Tribhuvan International Airport in <strong>Kathmandu (1,400 m)</strong> and takes you to your hotel by private vehicle — look for the Big Sky Treks name board as you leave the arrivals hall.";

/** Day 1. With a rest day to follow, the briefing still happens tonight but nothing is rushed. */
function arrival(c: Ctx, restDayNext: boolean): Stage {
  const kit = c.camping
    ? "a down jacket, a four-season sleeping bag, gaiters"
    : c.areas.includes("gosaikunda") || c.areas.includes("langtang")
      ? "a down jacket, a warm sleeping bag, trekking poles"
      : "a fleece, a sleeping bag liner, trekking poles";
  return {
    key: restDayNext ? "arrival-rest" : "arrival",
    title: "Arrival in Nepal and Transfer to Hotel (Kathmandu – 1,400m)",
    stay: KATHMANDU,
    walkHours: 0,
    paras: restDayNext
      ? [
          WELCOME,
          "Once you have checked in, the rest of the day is yours. Most people head out into the lanes of Thamel for a first meal or simply rest after a long flight. Tomorrow is kept free for sightseeing and preparation, so there is no need to rush anything today.",
          `In the evening your guide meets you at the hotel to go through the route, the permits and the kit you need for ${c.crux} and the rest of the trek. Please bring your passport and two passport photos, as both are needed for the national park permit and the TIMS card. Overnight in Kathmandu.`,
        ]
      : [
          WELCOME,
          `The drive to ${c.start} leaves tomorrow morning, so this evening your guide meets you at the hotel for a short briefing: the daily stages, ${c.crux}, and a check of your kit. We arrange the national park permit and TIMS card from the passport details you send us before you travel, so please bring your passport and two passport photos.`,
          `Anything missing from your kit — ${kit} — can be bought or hired in Thamel tonight. Your porter carries your main bag in the duffel we provide, and anything you won't need on the trek can stay in the hotel's storage room. Overnight in Kathmandu.`,
        ],
  };
}

function kathmanduTour(c: Ctx): Stage {
  const link = c.areas.includes("gosaikunda")
    ? "Pashupatinath is a fitting start for a trek to Gosaikunda, the lake Hindus believe Shiva himself created, and Boudhanath for the Buddhist villages along the trail."
    : "Boudhanath is a fitting introduction to the Tibetan Buddhist culture of the Tamang and Hyolmo villages you walk through on the trek.";
  return {
    key: "kathmandu-tour",
    title: "Rest Day, Trekking Preparation and Kathmandu City Tour (Kathmandu – 1,400m)",
    stay: KATHMANDU,
    walkHours: 0,
    paras: [
      "A day to recover from the flight, finish your preparation and see something of the Kathmandu Valley before heading into the mountains. After breakfast you set out on a guided sightseeing tour by private vehicle.",
      `The tour usually takes in four of the valley's UNESCO World Heritage Sites: <strong>Pashupatinath</strong>, the great Hindu temple on the Bagmati River; <strong>Boudhanath</strong>, one of the largest stupas in the world; <strong>Swayambhunath</strong>, the hilltop 'Monkey Temple' looking out over the city; and the palaces and temples of <strong>Kathmandu Durbar Square</strong>. ${link}`,
      `Back at the hotel in the afternoon there is time for last-minute shopping in Thamel and to repack${c.camping ? ", and your guide checks the camping kit for the Ganja La with you" : ""}. An early night is a good idea, as the drive to ${c.start} starts early tomorrow. Overnight in Kathmandu.`,
    ],
  };
}

function departure(c: Ctx): Stage {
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

// ---------------------------------------------------------------------------
// Drives
// ---------------------------------------------------------------------------

const DRIVE_TO_SYABRU_BESI: Stage = {
  key: "ktm-syabru-besi",
  title: "Drive from Kathmandu (1,400m) to Syabru Besi (1,460m) (122 km, 7 Hours Drive)",
  stay: SYABRU_BESI,
  walkHours: 0,
  transport: "Ground transport from Kathmandu to Syabru Besi",
  paras: [
    "An early start for the drive north out of the city. The road climbs out of the Kathmandu Valley and winds down through terraced hills to <strong>Trishuli Bazaar</strong> on the Trishuli River, then climbs steadily along the ridges toward the Langtang range, with the snow of Ganesh Himal appearing ahead on clear mornings.",
    "At <strong>Dhunche</strong>, the headquarters of Rasuwa district, your guide shows your permits at the entrance to <strong>Langtang National Park</strong>. Beyond it the road drops in tight bends to the Bhote Koshi. The upper sections are narrow and slow — around 122 km and seven hours in all, longer after rain or landslides.",
    "<strong>Syabru Besi (1,460 m)</strong> is a busy roadhead village where the Langtang Khola meets the Bhote Koshi, the river that comes down from Tibet. In the late afternoon you can walk along the river or soak your feet in the small hot spring by the Bhote Koshi. Overnight in a teahouse.",
  ],
};

const DRIVE_TO_DHUNCHE: Stage = {
  key: "ktm-dhunche",
  title: "Drive from Kathmandu (1,400m) to Dhunche (1,960m) (115 km, 6 Hours Drive)",
  stay: DHUNCHE,
  walkHours: 0,
  transport: "Ground transport from Kathmandu to Dhunche",
  paras: [
    "An early start for the drive north out of the city. The road climbs out of the Kathmandu Valley and winds down through terraced hills to <strong>Trishuli Bazaar</strong> on the Trishuli River, then climbs along the ridges past Kalikasthan and Ramche, with the snow of Ganesh Himal and Langtang Lirung coming into view on clear days.",
    "Shortly before Dhunche your guide shows your permits at the entrance to <strong>Langtang National Park</strong>. The road is narrow and winding in places — around 115 km and six hours with stops, longer after rain.",
    "<strong>Dhunche (1,960 m)</strong> is the headquarters of Rasuwa district, a small town of slate-roofed houses on a ridge above the Trishuli. You arrive in the afternoon, with time to walk through the old village and rest before the long climb to Chandanbari tomorrow. Overnight in a teahouse.",
  ],
};

const DRIVE_FROM_SYABRU_BESI: Stage = {
  key: "syabru-besi-ktm",
  title: "Drive from Syabru Besi (1,460m) to Kathmandu (1,400m) (122 km, 7 Hours Drive)",
  stay: KATHMANDU,
  walkHours: 0,
  transport: "Ground transport from Syabru Besi to Kathmandu",
  paras: [
    "An early start for the drive back to the capital. The road climbs from the Bhote Koshi in tight bends to <strong>Dhunche</strong>, then follows the ridges south with a last look back at the Langtang range and Ganesh Himal before dropping to Trishuli Bazaar.",
    "From the Trishuli River the road climbs into the hills and over the rim of the Kathmandu Valley. The whole journey takes around seven hours with stops, and longer after rain or in heavy traffic on the way into the city.",
    "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel for a long hot shower. In the evening we celebrate the end of the trek together over a farewell dinner of Nepali food. Overnight in Kathmandu.",
  ],
};

const DRIVE_FROM_DHUNCHE: Stage = {
  key: "dhunche-ktm",
  title: "Drive from Dhunche (1,960m) to Kathmandu (1,400m) (115 km, 6 Hours Drive)",
  stay: KATHMANDU,
  walkHours: 0,
  transport: "Ground transport from Dhunche to Kathmandu",
  paras: [
    "After breakfast you leave Dhunche for the drive back to the capital. The road follows the ridges south past Ramche and Kalikasthan, with a last look back at Ganesh Himal and the Langtang range, then drops in long bends to Trishuli Bazaar.",
    "From the Trishuli River the road climbs into the hills and over the rim of the Kathmandu Valley. The journey takes around six hours with stops, longer after rain or in heavy traffic coming into the city.",
    "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel for a long hot shower. In the evening we celebrate the end of the trek together over a farewell dinner of Nepali food. Overnight in Kathmandu.",
  ],
};

const DRIVE_FROM_TARKEGHYANG: Stage = {
  key: "tarkeghyang-ktm",
  title: "Drive from Tarkeghyang (2,600m) to Kathmandu (1,400m) (110 km, 6 Hours Drive)",
  stay: KATHMANDU,
  walkHours: 0,
  transport: "Ground transport from Tarkeghyang to Kathmandu",
  paras: [
    "After breakfast you leave Tarkeghyang by jeep. The rough road winds down through forest and terraced fields to <strong>Timbu</strong> on the Melamchi Khola, then follows the river south past villages rebuilt after the floods of 2021 to <strong>Melamchi Pul Bazaar</strong>.",
    "From Melamchi the road improves, joining the Araniko Highway at Panchkhal and climbing through Dhulikhel and Banepa into the Kathmandu Valley. The journey takes around six hours with stops, longer after rain on the upper road.",
    "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel for a long hot shower. In the evening we celebrate the end of the trek together over a farewell dinner of Nepali food. Overnight in Kathmandu.",
  ],
};

const DRIVE_FROM_SERMATHANG: Stage = {
  key: "sermathang-ktm",
  title: "Drive from Sermathang (2,620m) to Kathmandu (1,400m) (115 km, 6 Hours Drive)",
  stay: KATHMANDU,
  walkHours: 0,
  transport: "Ground transport from Sermathang to Kathmandu",
  paras: [
    "After breakfast you leave Sermathang by jeep. The rough road winds down the ridge through forest and terraced fields to the Melamchi Khola, then follows the river south past villages rebuilt after the floods of 2021 to <strong>Melamchi Pul Bazaar</strong>.",
    "From Melamchi the road improves, joining the Araniko Highway at Panchkhal and climbing through Dhulikhel and Banepa into the Kathmandu Valley. The journey takes around six hours with stops, longer after rain on the upper road.",
    "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel for a long hot shower. In the evening we celebrate the end of the trek together over a farewell dinner of Nepali food. Overnight in Kathmandu.",
  ],
};

// ---------------------------------------------------------------------------
// The Langtang Valley
// ---------------------------------------------------------------------------

const SYABRU_BESI_TO_LAMA_HOTEL: Stage = {
  key: "syabru-besi-lama-hotel",
  title: "Trek from Syabru Besi (1,460m) to Lama Hotel (2,470m) (11 km, 6 Hrs Walk)",
  stay: LAMA_HOTEL,
  walkHours: 6,
  paras: [
    "The first walking day follows the <strong>Langtang Khola</strong> upstream into its gorge. From Syabru Besi the trail crosses the river on a suspension bridge and climbs gently through terraced fields and small settlements, then enters thick forest of oak, maple and rhododendron.",
    "Around midday you reach <strong>Bamboo (1,970 m)</strong>, a few lodges by the roaring river, a good place for lunch. Beyond it the trail climbs more steeply through the trees, crossing the river again, to <strong>Rimche (2,400 m)</strong>. Keep an eye out for grey langur monkeys in the canopy; this forest is also home to the shy red panda.",
    "A short climb from Rimche brings you to <strong>Lama Hotel (2,470 m)</strong>, a cluster of lodges in a clearing in the forest. It is cool and damp here in the evenings, and the dining-room stove is the place to be. Overnight in a teahouse.",
  ],
};

const LAMA_HOTEL_TO_LANGTANG: Stage = {
  key: "lama-hotel-langtang",
  title: "Trek from Lama Hotel (2,470m) to Langtang Village (3,430m) (14 km, 6 Hrs Walk)",
  stay: LANGTANG_VILLAGE,
  walkHours: 6,
  paras: [
    "The trail keeps climbing through the forest beside the river, with the first glimpses of <strong>Langtang Lirung (7,227 m)</strong> through the trees. After Riverside and Gumnachok the forest thins and the valley begins to open.",
    "At <strong>Ghoda Tabela (3,030 m)</strong>, an old army post and a national park checkpoint, the gorge gives way to a broad, U-shaped glacial valley. The trail climbs gently past yak pastures, water-driven prayer wheels and the first long mani walls — pass them with the wall on your right, as local custom asks.",
    "<strong>Langtang Village (3,430 m)</strong> is the main village of the upper valley. The old village was buried by an avalanche and landslide in the 2015 earthquake, and a memorial stands beside its site; the village has since been rebuilt a little further on, with lodges run by the families who survived. Overnight in a teahouse.",
  ],
};

function langtangToKyanjin(next: "explore" | "k1"): Stage {
  return {
    key: "langtang-kyanjin",
    title: "Trek from Langtang Village (3,430m) to Kyanjin Gompa (3,870m) (7 km, 3 Hrs Walk)",
    stay: KYANJIN_GOMPA,
    walkHours: 3,
    paras: [
      "A short day to the head of the valley, gaining only about 450 m. The trail passes through <strong>Mundu</strong> and Sindum, past chortens and some of the longest mani walls in Nepal, with the glaciers of Langtang Lirung hanging above you to the north.",
      "You arrive at <strong>Kyanjin Gompa (3,870 m)</strong> by late morning. The village takes its name from its small monastery, and it is ringed by snow peaks — Langtang Lirung, Kimshung, Yala Peak and, across the valley, <strong>Naya Kanga (5,846 m)</strong>. In the afternoon visit the gompa and the yak-cheese factory, founded with Swiss help in the 1950s, and try its cheese.",
      next === "explore"
        ? "Walk slowly around the village in the afternoon and drink plenty: this is the highest night of the trek so far. Tomorrow is spent here, with a climb of Kyanjin Ri. Overnight in a teahouse."
        : "In the afternoon walk up the lower slopes behind the village for half an hour or so and come back down to sleep — it helps your body adjust before tomorrow's early climb of Kyanjin Ri. Overnight in a teahouse.",
    ],
  };
}

const KYANJIN_RI_DAY: Stage = {
  key: "kyanjin-ri",
  title: "Hike to Kyanjin Ri (4,773m) and Back to Kyanjin Gompa (3,870m) (6 km, 5 Hrs Walk)",
  stay: KYANJIN_GOMPA,
  walkHours: 5,
  highPoint: KYANJIN_RI,
  paras: [
    "A day at the head of the valley, and the high point of the Langtang Valley trek. You set off early to climb <strong>Kyanjin Ri (4,773 m)</strong>, the peak directly behind the village. The path zigzags steeply up grassy slopes to a lower summit hung with prayer flags, then follows the ridge to the top — around three hours up for most people.",
    "From the summit the whole upper valley is laid out below you: <strong>Langtang Lirung (7,227 m)</strong> and its glacier almost close enough to touch, Kimshung, Yala Peak, Tserko Ri and the long Langtang Glacier curving away to the east toward Tibet. Climbing high and coming back down to sleep is also the best acclimatisation for the days ahead.",
    "After the descent there is time in the afternoon to rest, visit the gompa or walk out to the glacier moraine above the village. Overnight in a teahouse.",
  ],
};

const TSERKO_RI_DAY: Stage = {
  key: "tserko-ri",
  title: "Hike to Tserko Ri (4,984m) and Back to Kyanjin Gompa (3,870m) (12 km, 8 Hrs Walk)",
  stay: KYANJIN_GOMPA,
  walkHours: 8,
  highPoint: TSERKO_RI,
  paras: [
    "A second, bigger day above Kyanjin. You leave early and walk east up the valley floor, then climb the long slopes to the yak pastures of <strong>Yala Kharka</strong>, where herders bring their animals in summer. The path steepens over loose ground for the last section to the summit.",
    "<strong>Tserko Ri (4,984 m)</strong>, also spelled Tsergo Ri, is the highest viewpoint in the valley and a much quieter summit than Kyanjin Ri. From the top a ring of peaks surrounds you — Langtang Lirung, Langtang II, Yala Peak, Dorje Lakpa to the south-east and, on clear days, the mountains along the Tibetan border.",
    "The round trip takes around eight hours, so carry plenty of water, snacks and warm layers. If anyone in the group is tired, your guide can turn back at Yala Kharka, which still gives a fine view. Back at Kyanjin Gompa, you will sleep well. Overnight in a teahouse.",
  ],
};

const LANGSHISA_DAY: Stage = {
  key: "langshisa",
  title: "Hike to Langshisa Kharka (4,160m) and Back to Kyanjin Gompa (3,870m) (20 km, 7 Hrs Walk)",
  stay: KYANJIN_GOMPA,
  walkHours: 7,
  highPoint: LANGSHISA_KHARKA,
  paras: [
    "A gentler but longer day up the valley beyond Kyanjin, where few trekkers go. The trail follows the Langtang Khola east across wide gravel flats and yak pastures, with glaciers spilling down the side valleys and the walls of the valley rising steeply on both sides.",
    "<strong>Langshisa Kharka (4,160 m)</strong> is a summer grazing ground of stone huts below the great white pyramid of <strong>Langshisa Ri</strong> and the moraine of the <strong>Langtang Glacier</strong>, one of the longest in Nepal. It is a quiet, wild place, and you are likely to have it to yourselves outside the herding season.",
    "You walk back the same way in the afternoon, around seven hours for the round trip, with the climb in altitude spread gently over the whole day. This extra day also gives your body more time at altitude before the Ganja La. Overnight in a teahouse at Kyanjin Gompa.",
  ],
};

/** On the shortest Langtang trek: Kyanjin Ri at dawn, then down to Langtang Village. */
const KYANJIN_RI_TO_LANGTANG: Stage = {
  key: "kyanjin-ri-langtang",
  title: "Hike to Kyanjin Ri (4,773m) and Trek to Langtang Village (3,430m) (13 km, 7 Hrs Walk)",
  stay: LANGTANG_VILLAGE,
  walkHours: 7,
  highPoint: KYANJIN_RI,
  paras: [
    "An early start for the climb of <strong>Kyanjin Ri (4,773 m)</strong>, the peak behind the village. The path zigzags steeply up grassy slopes to a lower summit hung with prayer flags and follows the ridge to the top — around three hours up — with <strong>Langtang Lirung (7,227 m)</strong>, its glacier and the whole upper valley spread out around you.",
    "Back at Kyanjin Gompa for a late breakfast, you pack up and walk back down the valley past the mani walls of Mundu and Sindum. The descent is easy after the morning's climb.",
    "You reach <strong>Langtang Village (3,430 m)</strong> in the afternoon, around seven hours of walking in all. Tonight's lodge is lower and warmer, and tomorrow is a long day down to Syabru Besi, so an early night is a good idea. Overnight in a teahouse.",
  ],
};

/** Kyanjin Ri at dawn, then down to Ghoda Tabela, for the faster combinations heading for Gosaikunda. */
const KYANJIN_RI_TO_GHODA_TABELA: Stage = {
  key: "kyanjin-ri-ghoda-tabela",
  title: "Hike to Kyanjin Ri (4,773m) and Trek to Ghoda Tabela (3,030m) (20 km, 8 Hrs Walk)",
  stay: GHODA_TABELA,
  walkHours: 8,
  highPoint: KYANJIN_RI,
  paras: [
    "An early start for the climb of <strong>Kyanjin Ri (4,773 m)</strong>, the peak behind the village. The path zigzags steeply up grassy slopes to a lower summit hung with prayer flags and follows the ridge to the top — around three hours up — with <strong>Langtang Lirung (7,227 m)</strong>, its glacier and the whole upper valley spread out around you.",
    "Back at Kyanjin Gompa for a late breakfast, you pack up and walk back down the valley past Mundu and Langtang Village, where you stop for lunch. The descent after the morning's climb is long but easy underfoot.",
    "<strong>Ghoda Tabela (3,030 m)</strong>, the 'horse stable', is a clearing at the bottom of the upper valley with a few lodges and the national park post. It is a full day of around eight hours, which saves a night on the way to Gosaikunda. Overnight in a teahouse.",
  ],
};

const KYANJIN_TO_LAMA_HOTEL: Stage = {
  key: "kyanjin-lama-hotel",
  title: "Trek from Kyanjin Gompa (3,870m) to Lama Hotel (2,470m) (20 km, 6 Hrs Walk)",
  stay: LAMA_HOTEL,
  walkHours: 6,
  paras: [
    "Take one last look at the peaks around Kyanjin in the morning light, then begin the walk back down the valley. The trail retraces your steps past the mani walls of Mundu and through <strong>Langtang Village</strong>, where you can stop for tea.",
    "Below the village the valley narrows again, and from <strong>Ghoda Tabela</strong> you drop back into the forest of the gorge. Walking downhill, it is easy to notice how much thicker the air feels and how quickly you move compared with the walk up.",
    "<strong>Lama Hotel (2,470 m)</strong> is reached after around six hours, losing some 1,400 m in the day. Trekking poles make the descent easier on the knees. Overnight in a teahouse.",
  ],
};

const LAMA_HOTEL_TO_SYABRU_BESI: Stage = {
  key: "lama-hotel-syabru-besi",
  title: "Trek from Lama Hotel (2,470m) to Syabru Besi (1,460m) (11 km, 5 Hrs Walk)",
  stay: SYABRU_BESI,
  walkHours: 5,
  paras: [
    "The last walking day follows the Langtang Khola back down through the forest. The trail descends past Rimche and through the bamboo groves to <strong>Bamboo</strong>, where you can stop for tea beside the river, watching for langur monkeys in the trees.",
    "Below Bamboo the valley widens, and terraced fields and villages return as you near the Bhote Koshi. The trail crosses the river on suspension bridges and comes out at the roadhead.",
    "<strong>Syabru Besi (1,460 m)</strong> is reached after around five hours. There is time in the afternoon for a hot shower, a rest or a soak at the small hot spring by the river, and the last evening on the trail is a good time to thank your guide and porters. Overnight in a teahouse.",
  ],
};

const LANGTANG_TO_SYABRU_BESI: Stage = {
  key: "langtang-syabru-besi",
  title: "Trek from Langtang Village (3,430m) to Syabru Besi (1,460m) (25 km, 8 Hrs Walk)",
  stay: SYABRU_BESI,
  walkHours: 8,
  paras: [
    "A long day down the whole valley, losing almost 2,000 m. The trail leaves Langtang Village past the water-driven prayer wheels and yak pastures to <strong>Ghoda Tabela</strong>, then drops into the forest of the gorge to <strong>Lama Hotel</strong> for lunch.",
    "In the afternoon you continue down through Rimche and <strong>Bamboo</strong> beside the roaring Langtang Khola, through forest of oak, rhododendron and bamboo where langur monkeys are often seen, and out into the terraced fields above the Bhote Koshi.",
    "<strong>Syabru Besi (1,460 m)</strong> is reached after around eight hours. Trekking poles help on the long descent, and a hot shower and the small hot spring by the river are welcome afterwards. Tonight is the last night on the trail, and a good time to thank your crew. Overnight in a teahouse.",
  ],
};

const LAMA_HOTEL_TO_THULO_SYABRU: Stage = {
  key: "lama-hotel-thulo-syabru",
  title: "Trek from Lama Hotel (2,470m) to Thulo Syabru (2,210m) (12 km, 6 Hrs Walk)",
  stay: THULO_SYABRU,
  walkHours: 6,
  paras: [
    "The trail descends from Lama Hotel through the forest past Rimche to <strong>Bamboo</strong> on the Langtang Khola, where you leave the valley trail and turn south toward Gosaikunda.",
    "A short way below Bamboo the path crosses the river and climbs steadily out of the gorge through forest and past the lodge at Pairo, contouring around the hillside with views back up the valley to the snow of Langtang Lirung.",
    "<strong>Thulo Syabru (2,210 m)</strong> is a Tamang village strung out along a ridge, its houses and lodges lined up along a single stone-paved lane with a gompa at the top. The evening views across the valley are superb, and tomorrow the climb to the lakes begins. Overnight in a teahouse.",
  ],
};

const GHODA_TABELA_TO_THULO_SYABRU: Stage = {
  key: "ghoda-tabela-thulo-syabru",
  title: "Trek from Ghoda Tabela (3,030m) to Thulo Syabru (2,210m) (19 km, 7 Hrs Walk)",
  stay: THULO_SYABRU,
  walkHours: 7,
  paras: [
    "The trail drops from Ghoda Tabela into the forest of the gorge, past Riverside and <strong>Lama Hotel</strong>, and continues down through Rimche to <strong>Bamboo</strong> on the Langtang Khola for lunch. Watch for langur monkeys and, if you are lucky, a red panda in the trees.",
    "Below Bamboo you leave the valley trail and turn south toward Gosaikunda. The path crosses the river and climbs steadily out of the gorge past the lodge at Pairo, contouring around the hillside with views back up the valley.",
    "<strong>Thulo Syabru (2,210 m)</strong> is a Tamang village strung out along a ridge, its houses lined up along a single stone-paved lane with a gompa at the top. It is around seven hours from Ghoda Tabela, most of it downhill, and the climb to the lakes begins tomorrow. Overnight in a teahouse.",
  ],
};

const THULO_SYABRU_TO_LAMA_HOTEL: Stage = {
  key: "thulo-syabru-lama-hotel",
  title: "Trek from Thulo Syabru (2,210m) to Lama Hotel (2,470m) (12 km, 6 Hrs Walk)",
  stay: LAMA_HOTEL,
  walkHours: 6,
  paras: [
    "From the top of Thulo Syabru the trail contours east around the hillside past the lodge at Pairo, with the Langtang Khola far below, then descends through forest to the river and joins the main valley trail at <strong>Bamboo (1,970 m)</strong>.",
    "After lunch beside the river the trail climbs more steeply through forest of oak, maple and rhododendron, crossing the river again, to <strong>Rimche (2,400 m)</strong>. Grey langur monkeys are common here, and this forest is also home to the red panda.",
    "A short climb from Rimche brings you to <strong>Lama Hotel (2,470 m)</strong>, a cluster of lodges in a clearing in the forest. After the high days at Gosaikunda the altitude here feels easy, and the walk up the Langtang Valley begins tomorrow. Overnight in a teahouse.",
  ],
};

// ---------------------------------------------------------------------------
// Gosaikunda and the Laurebina La
// ---------------------------------------------------------------------------

const DHUNCHE_TO_CHANDANBARI: Stage = {
  key: "dhunche-chandanbari",
  title: "Trek from Dhunche (1,960m) to Chandanbari (3,330m) (12 km, 6 Hrs Walk)",
  stay: CHANDANBARI,
  walkHours: 6,
  paras: [
    "A long, steady climb on the first walking day. The trail leaves Dhunche past the national park office, crosses the Trishuli Khola and climbs through forest of oak, pine and rhododendron to the small settlement of <strong>Deurali</strong>, where you can stop for tea.",
    "Above Deurali the path keeps climbing through forest of fir and rhododendron — in flower in spring — with occasional clearings looking north to Ganesh Himal and Langtang Lirung. It gains almost 1,400 m in the day, so walk at a steady pace and drink plenty.",
    "<strong>Chandanbari (3,330 m)</strong>, also called Sing Gompa after its small monastery, is a cluster of lodges in the forest with a yak-cheese factory. The evenings are cool and the sunsets on the Ganesh Himal are worth stepping outside for. Overnight in a teahouse.",
  ],
};

const THULO_SYABRU_TO_CHANDANBARI: Stage = {
  key: "thulo-syabru-chandanbari",
  title: "Trek from Thulo Syabru (2,210m) to Chandanbari (3,330m) (9 km, 5 Hrs Walk)",
  stay: CHANDANBARI,
  walkHours: 5,
  paras: [
    "The trail climbs steeply from the top of Thulo Syabru through terraced fields and then into forest of oak and rhododendron to the small settlement of <strong>Dursagang</strong>, with views back over the Langtang Khola to the Langtang range.",
    "Above Dursagang the climb continues to the ridge at <strong>Foprang Danda</strong>, then traverses through fir and rhododendron forest — in flower in spring — with Ganesh Himal and Langtang Lirung appearing through the trees.",
    "<strong>Chandanbari (3,330 m)</strong>, also called Sing Gompa after its small monastery, is a cluster of lodges in the forest with a yak-cheese factory. You arrive in the early afternoon, with time to rest and visit the gompa. Overnight in a teahouse.",
  ],
};

function chandanbariToGosaikunda(acclimatised: boolean): Stage {
  return {
    key: "chandanbari-gosaikunda",
    title: "Trek from Chandanbari (3,330m) to Gosaikunda (4,380m) via Laurebina (3,920m) (9 km, 6 Hrs Walk)",
    stay: GOSAIKUNDA,
    walkHours: 6,
    paras: [
      "The trail climbs steeply through the last of the forest to <strong>Cholangpati (3,584 m)</strong>, then out onto the open ridge to <strong>Laurebina (3,920 m)</strong>. On a clear morning the view from here is one of the widest in the region: Langtang Lirung, Ganesh Himal, Manaslu and, far to the west, the Annapurnas.",
      "Above Laurebina the path climbs past a small shrine and then traverses high above the valley, past the smaller sacred lakes of <strong>Saraswati Kund</strong> and <strong>Bhairav Kund</strong>, to the rim of the basin where Gosaikunda lies.",
      acclimatised
        ? "<strong>Gosaikunda (4,380 m)</strong> is a deep, still lake in a rocky bowl, sacred to Hindus and Buddhists alike, with a Shiva shrine and pilgrim lodges on its shore. After the days in the Langtang Valley your body is well used to the altitude; spend the afternoon walking around the shore. Overnight in a teahouse."
        : "<strong>Gosaikunda (4,380 m)</strong> is a deep, still lake in a rocky bowl, sacred to Hindus and Buddhists alike, with a Shiva shrine and pilgrim lodges on its shore. Today gains more than 1,000 m, so walk slowly, drink plenty and tell your guide about any headache. Overnight in a teahouse.",
    ],
  };
}

const CHANDANBARI_TO_LAUREBINA: Stage = {
  key: "chandanbari-laurebina",
  title: "Trek from Chandanbari (3,330m) to Laurebina (3,920m) via Cholangpati (3,584m) (5 km, 3 Hrs Walk)",
  stay: LAUREBINA,
  walkHours: 3,
  paras: [
    "A short day by design, to let your body adjust before the lakes. The trail climbs steeply through the last of the fir and rhododendron forest to <strong>Cholangpati (3,584 m)</strong>, a few lodges on a clearing with the first open views of the mountains.",
    "From Cholangpati the path climbs on along the open ridge, above the tree line now, to <strong>Laurebina (3,920 m)</strong>, a group of lodges on a shoulder of the hill. You arrive before lunch, with the afternoon free.",
    "The view from Laurebina is one of the widest in the region: Langtang Lirung, Ganesh Himal, Manaslu and, far to the west on clear days, the Annapurnas, with sunset on the snow peaks the reward for staying here. A short walk higher in the afternoon helps your acclimatisation. Overnight in a teahouse.",
  ],
};

const LAUREBINA_TO_GOSAIKUNDA: Stage = {
  key: "laurebina-gosaikunda",
  title: "Trek from Laurebina (3,920m) to Gosaikunda (4,380m) (4 km, 3 Hrs Walk)",
  stay: GOSAIKUNDA,
  walkHours: 3,
  paras: [
    "Step outside early for sunrise over the Ganesh Himal and the Annapurnas, then take the short climb to the lakes. The path climbs past a small shrine and then traverses high above the valley, a steep drop on one side, past the smaller sacred lakes of <strong>Saraswati Kund</strong> and <strong>Bhairav Kund</strong>.",
    "<strong>Gosaikunda (4,380 m)</strong> appears suddenly as you reach the rim of its basin: a deep, still lake in a bowl of rock, with a Shiva shrine and pilgrim lodges on its shore. Hindus believe Shiva created it with his trident to cool his throat after swallowing poison, and thousands of pilgrims come here for the full-moon festival of Janai Purnima in August.",
    "Arriving by late morning leaves the afternoon free to walk around the shore — please walk clockwise and do not swim — or climb the slopes above for a view down over the chain of lakes. It is cold after dark, so wear every layer you have. Overnight in a teahouse.",
  ],
};

const GOSAIKUNDA_TO_DHUNCHE: Stage = {
  key: "gosaikunda-dhunche",
  title: "Trek from Gosaikunda (4,380m) to Dhunche (1,960m) (18 km, 7 Hrs Walk)",
  stay: DHUNCHE,
  walkHours: 7,
  paras: [
    "Step outside early to see the morning light on the lake, then begin the long descent. The trail retraces your steps past Bhairav Kund and Saraswati Kund to <strong>Laurebina</strong> and <strong>Cholangpati</strong>, with the Ganesh Himal and Langtang ranges ahead.",
    "Below Cholangpati the path drops back into the fir and rhododendron forest to <strong>Chandanbari</strong>, where you stop for lunch, then down through Deurali and the oak and pine forest above the Trishuli Khola.",
    "<strong>Dhunche (1,960 m)</strong> is reached after around seven hours, having lost almost 2,500 m in the day — trekking poles make a big difference on the knees. Tonight is the last night on the trail, and a good time to thank your guide and porters. Overnight in a teahouse.",
  ],
};

const GOSAIKUNDA_TO_THULO_SYABRU: Stage = {
  key: "gosaikunda-thulo-syabru",
  title: "Trek from Gosaikunda (4,380m) to Thulo Syabru (2,210m) via Chandanbari (3,330m) (15 km, 7 Hrs Walk)",
  stay: THULO_SYABRU,
  walkHours: 7,
  paras: [
    "Step outside early for the morning light on the lake, then begin the long descent. The trail retraces your steps past Bhairav Kund and Saraswati Kund to <strong>Laurebina</strong> and <strong>Cholangpati</strong>, with the Langtang range ahead of you across the valley — the next part of the trek.",
    "Below Cholangpati the path drops back into the forest to <strong>Chandanbari</strong> for lunch, then turns north along the ridge through Foprang Danda and down through Dursagang and terraced fields above the Langtang Khola.",
    "<strong>Thulo Syabru (2,210 m)</strong>, a Tamang village strung along a ridge with a gompa at the top, is reached after around seven hours. The thick air feels luxurious after the lakes, and tomorrow you cross the Langtang Khola into the valley. Overnight in a teahouse.",
  ],
};

const GOSAIKUNDA_TO_GHOPTE: Stage = {
  key: "gosaikunda-ghopte",
  title: "Trek from Gosaikunda (4,380m) to Ghopte (3,430m) via Laurebina La Pass (4,610m) (12 km, 7 Hrs Walk)",
  stay: GHOPTE,
  walkHours: 7,
  highPoint: LAUREBINA_LA,
  paras: [
    "The crossing into Helambu. You leave early along the shore of Gosaikunda and climb over rock and scree past several smaller lakes, including <strong>Surya Kund</strong>, to the prayer flags of the <strong>Laurebina La (4,610 m)</strong>, around two hours from the lake. On a clear morning the view back takes in the Langtang and Ganesh ranges.",
    "The descent on the far side is long and steep over loose rock and boulders, so take it carefully and use your poles. The trail drops into a narrow valley to <strong>Phedi (3,630 m)</strong> for lunch, then climbs and traverses the hillside through rhododendron forest, crossing several side streams.",
    "<strong>Ghopte (3,430 m)</strong> is a small, simple lodge stop in the forest, sheltered beneath a great overhanging rock. After around seven hours it is a welcome sight. Snow can lie on the pass from December to March, and after fresh snow your guide will wait for the trail to be safe. Overnight in a teahouse.",
  ],
};

const THAREPATI_TO_PHEDI: Stage = {
  key: "tharepati-phedi",
  title: "Trek from Tharepati (3,640m) to Phedi (3,630m) via Ghopte (3,430m) (11 km, 6 Hrs Walk)",
  stay: PHEDI,
  walkHours: 6,
  paras: [
    "From Tharepati you leave the Helambu ridge and head north-west toward Gosaikunda. The trail drops and climbs through rhododendron, juniper and birch forest, crossing side streams on the way to <strong>Ghopte (3,430 m)</strong>, a small lodge stop sheltered beneath an overhanging rock, where you stop for lunch.",
    "Beyond Ghopte the path traverses the hillside, steep and exposed in places, with streams to cross and the valley of the Tadi Khola far below. There are no villages on this stretch, only the occasional herders' hut.",
    "<strong>Phedi (3,630 m)</strong> is a handful of simple lodges in a narrow valley at the foot of the Laurebina La. It is cold here once the sun goes, so eat well, drink plenty and get to bed early: tomorrow is the climb over the pass. Overnight in a teahouse.",
  ],
};

const PHEDI_TO_GOSAIKUNDA: Stage = {
  key: "phedi-gosaikunda",
  title: "Trek from Phedi (3,630m) to Gosaikunda (4,380m) via Laurebina La Pass (4,610m) (7 km, 5 Hrs Walk)",
  stay: GOSAIKUNDA,
  walkHours: 5,
  highPoint: LAUREBINA_LA,
  paras: [
    "The big climb of the trek. You leave early and climb steeply over rock and boulders out of the valley, gaining almost 1,000 m to the prayer flags of the <strong>Laurebina La (4,610 m)</strong>. Walk slowly and steadily — this is the first time on the trek above 4,000 m.",
    "From the pass the trail descends gently past <strong>Surya Kund</strong> and a chain of smaller lakes to the rim of the basin, where <strong>Gosaikunda</strong> appears below: a deep, still lake in a bowl of rock, sacred to Hindus and Buddhists alike.",
    "<strong>Gosaikunda (4,380 m)</strong> has a Shiva shrine and pilgrim lodges on its shore. Hindus believe Shiva created it with his trident, and thousands of pilgrims come for the full-moon festival of Janai Purnima in August. Spend the afternoon resting and walking quietly around the shore — clockwise, and no swimming. Overnight in a teahouse.",
  ],
};

// ---------------------------------------------------------------------------
// Helambu
// ---------------------------------------------------------------------------

const SUNDARIJAL_TO_CHISAPANI: Stage = {
  key: "sundarijal-chisapani",
  title: "Drive from Kathmandu (1,400m) to Sundarijal (1,350m) and Trek to Chisapani (2,215m) (10 km, 5 Hrs Walk)",
  stay: CHISAPANI,
  walkHours: 5,
  transport: "Private vehicle from Kathmandu to Sundarijal",
  paras: [
    "A short drive of about an hour takes you from your hotel to <strong>Sundarijal (1,350 m)</strong> on the northern rim of the Kathmandu Valley, where the walking starts straight away. The trail climbs a long flight of stone steps beside the water pipeline and the reservoir that supplies part of the city, and enters <strong>Shivapuri National Park</strong>.",
    "Above the dam the path climbs through forest of oak and rhododendron to the Tamang village of <strong>Mulkharka</strong>, with views back over the whole valley, and on to the ridge at Borlang Bhanjyang. On a clear day the first snow peaks of the Langtang and Jugal ranges appear to the north.",
    "From the ridge it is a short descent to <strong>Chisapani (2,215 m)</strong>, the 'cold water', a hilltop village of lodges on the edge of the national park. Sunset and sunrise here light up a long line of Himalayan peaks, from Ganesh Himal to the Jugal Himal. Overnight in a teahouse.",
  ],
};

const CHISAPANI_TO_KUTUMSANG: Stage = {
  key: "chisapani-kutumsang",
  title: "Trek from Chisapani (2,215m) to Kutumsang (2,470m) (18 km, 7 Hrs Walk)",
  stay: KUTUMSANG,
  walkHours: 7,
  paras: [
    "Be up for sunrise over the mountains, then set off north along the ridge. The trail drops through terraced fields and small farms to <strong>Pati Bhanjyang</strong>, a village on a saddle, and climbs again through the Tamang and Brahmin villages of Chipling.",
    "After lunch the path climbs over a forested ridge and descends to <strong>Gul Bhanjyang</strong>, a pretty Tamang village with a small gompa and a big prayer wheel, then climbs steadily along the ridge with the Langtang range growing larger ahead.",
    "<strong>Kutumsang (2,470 m)</strong> sits on the ridge with views north to the Jugal Himal and Langtang peaks. At around seven hours it is a full day, much of it up and down, so take it steadily. Overnight in a teahouse.",
  ],
};

const KUTUMSANG_TO_THAREPATI: Stage = {
  key: "kutumsang-tharepati",
  title: "Trek from Kutumsang (2,470m) to Tharepati (3,640m) (12 km, 6 Hrs Walk)",
  stay: THAREPATI,
  walkHours: 6,
  paras: [
    "The biggest climb of the Helambu ridge. Above Kutumsang the villages are left behind, and the trail climbs into the <strong>Langtang National Park</strong> through forest of oak, rhododendron and fir, where your guide shows your permits at the checkpost.",
    "The path climbs steadily along the ridge to the clearing at <strong>Mangengoth (3,285 m)</strong>, an army post with a couple of lodges, then continues up through rhododendron and juniper above the valleys on either side. The forest here is at its best in spring, when the rhododendrons flower.",
    "<strong>Tharepati (3,640 m)</strong> stands where the trail from Gosaikunda meets the Helambu ridge, with views across to the Jugal Himal and, on clear evenings, a long line of peaks. It is the highest night of the trek and cold after dark, so bring out your warm layers. Overnight in a teahouse.",
  ],
};

const THAREPATI_TO_MELAMCHI_GAON: Stage = {
  key: "tharepati-melamchi-gaon",
  title: "Trek from Tharepati (3,640m) to Melamchi Gaon (2,530m) (7 km, 4 Hrs Walk)",
  stay: MELAMCHI_GAON,
  walkHours: 4,
  paras: [
    "After sunrise over the Jugal Himal, you leave the ridge and descend east into the Melamchi Khola valley. The trail drops steeply — more than 1,100 m in a few hours — through forest of rhododendron, oak and fir, crossing streams on small wooden bridges.",
    "Lower down the forest opens into fields of maize and potatoes, and the first chortens and prayer flags of the Hyolmo villages appear. Take the descent slowly and use your trekking poles.",
    "<strong>Melamchi Gaon (2,530 m)</strong> is a Hyolmo village of stone houses and fields on a broad terrace above the river, with an old gompa at its heart. The Hyolmo people speak their own language and follow Tibetan Buddhism. You arrive by lunchtime, with the afternoon free to visit the gompa and walk around the village. Overnight in a teahouse.",
  ],
};

const GHOPTE_TO_MELAMCHI_GAON: Stage = {
  key: "ghopte-melamchi-gaon",
  title: "Trek from Ghopte (3,430m) to Melamchi Gaon (2,530m) via Tharepati (3,640m) (12 km, 6 Hrs Walk)",
  stay: MELAMCHI_GAON,
  walkHours: 6,
  paras: [
    "The trail climbs gently from Ghopte through rhododendron and juniper forest to <strong>Tharepati (3,640 m)</strong>, where the Gosaikunda trail meets the Helambu ridge, with views across to the Jugal Himal. Stop here for tea before the descent.",
    "From Tharepati you descend east into the Melamchi Khola valley. The trail drops steeply — more than 1,100 m — through forest of rhododendron, oak and fir, and then through fields of maize and potatoes as the first Hyolmo chortens and prayer flags appear.",
    "<strong>Melamchi Gaon (2,530 m)</strong> is a Hyolmo village of stone houses on a broad terrace above the river, with an old gompa at its heart. The Hyolmo people speak their own language and follow Tibetan Buddhism. After the high days of the pass, the warmer air is welcome. Overnight in a teahouse.",
  ],
};

const GHOPTE_TO_KUTUMSANG: Stage = {
  key: "ghopte-kutumsang",
  title: "Trek from Ghopte (3,430m) to Kutumsang (2,470m) via Tharepati (3,640m) (15 km, 7 Hrs Walk)",
  stay: KUTUMSANG,
  walkHours: 7,
  paras: [
    "The trail climbs gently from Ghopte through rhododendron and juniper forest to <strong>Tharepati (3,640 m)</strong>, where the Gosaikunda trail meets the Helambu ridge, with views across to the Jugal Himal.",
    "From Tharepati you turn south and follow the ridge down through rhododendron, fir and oak forest to the clearing at <strong>Mangengoth (3,285 m)</strong>, an army post with a couple of lodges, and on down along the crest, with valleys falling away on both sides.",
    "<strong>Kutumsang (2,470 m)</strong>, a Sherpa and Tamang village on the ridge with views north to the Jugal Himal and Langtang peaks, is reached after around seven hours. The villages and farms of the middle hills begin here. Overnight in a teahouse.",
  ],
};

const KUTUMSANG_TO_CHISAPANI: Stage = {
  key: "kutumsang-chisapani",
  title: "Trek from Kutumsang (2,470m) to Chisapani (2,215m) (18 km, 7 Hrs Walk)",
  stay: CHISAPANI,
  walkHours: 7,
  paras: [
    "The trail follows the ridge south from Kutumsang, dropping to <strong>Gul Bhanjyang</strong>, a pretty Tamang village with a small gompa and a big prayer wheel, then climbing over a forested ridge to the villages of Chipling.",
    "After lunch the path descends through terraced fields to <strong>Pati Bhanjyang</strong>, a village on a saddle, and climbs again through farmland and forest to the hilltop. Looking back, the whole line of the Helambu ridge you have walked stretches north toward the mountains.",
    "<strong>Chisapani (2,215 m)</strong>, the 'cold water', is a hilltop village of lodges on the edge of Shivapuri National Park. Sunset here lights up a long line of Himalayan peaks from Ganesh Himal to the Jugal Himal, a fine last evening in the hills. Overnight in a teahouse.",
  ],
};

const CHISAPANI_TO_SUNDARIJAL: Stage = {
  key: "chisapani-sundarijal-ktm",
  title: "Trek from Chisapani (2,215m) to Sundarijal (1,350m) and Drive to Kathmandu (1,400m) (10 km, 4 Hrs Walk)",
  stay: KATHMANDU,
  walkHours: 4,
  transport: "Private vehicle from Sundarijal to Kathmandu",
  paras: [
    "Be up for a last sunrise over the Himalaya, then walk down through <strong>Shivapuri National Park</strong>. The trail climbs briefly to the ridge at Borlang Bhanjyang, then descends through oak and rhododendron forest to the Tamang village of <strong>Mulkharka</strong>, with the whole Kathmandu Valley spread out below.",
    "From Mulkharka a long flight of stone steps leads down beside the reservoir and the water pipeline to <strong>Sundarijal (1,350 m)</strong>, around four hours from Chisapani, where your vehicle is waiting. The drive back into the city takes about an hour.",
    "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel for a long hot shower. In the evening we celebrate the end of the trek together over a farewell dinner of Nepali food. Overnight in Kathmandu.",
  ],
};

function melamchiGaonToTarkeghyang(last: boolean): Stage {
  return {
    key: "melamchi-gaon-tarkeghyang",
    title: "Trek from Melamchi Gaon (2,530m) to Tarkeghyang (2,600m) (9 km, 5 Hrs Walk)",
    stay: TARKEGHYANG,
    walkHours: 5,
    paras: [
      "The trail descends from Melamchi Gaon through fields and forest to the <strong>Melamchi Khola</strong>, crossing the river on a long suspension bridge near Nakote. It is a steep descent of almost 700 m, and an equally steep climb out on the far side.",
      "The climb to Tarkeghyang passes through terraced fields and small Hyolmo settlements, with chortens and prayer flags along the way and views back across the valley to Melamchi Gaon and the Tharepati ridge.",
      last
        ? "<strong>Tarkeghyang (2,600 m)</strong> is the largest Hyolmo village of Helambu, its stone houses with carved wooden windows packed closely around a large old monastery. Spend the afternoon visiting the gompa and walking the narrow lanes. Tonight is the last night on the trail, and a good time to thank your crew. Overnight in a teahouse."
        : "<strong>Tarkeghyang (2,600 m)</strong> is the largest Hyolmo village of Helambu, its stone houses with carved wooden windows packed closely around a large old monastery. Spend the afternoon visiting the gompa and walking the narrow lanes. Overnight in a teahouse.",
    ],
  };
}

const TARKEGHYANG_TO_SERMATHANG: Stage = {
  key: "tarkeghyang-sermathang",
  title: "Trek from Tarkeghyang (2,600m) to Sermathang (2,620m) (10 km, 4 Hrs Walk)",
  stay: SERMATHANG,
  walkHours: 4,
  paras: [
    "An easy, gentle day along the hillside. The trail leaves Tarkeghyang through forest of oak and rhododendron and contours south, with few big climbs, past small farms, chortens and mani walls, and views across the Melamchi valley to the ridges you have walked.",
    "On the way you pass through the small Hyolmo settlements of the area, where you may see families at work in the fields or weaving outside their houses.",
    "<strong>Sermathang (2,620 m)</strong> spreads along a ridge of orchards and fields at the southern end of Helambu, with several gompas and long views of the Jugal Himal to the north-east. You arrive by early afternoon. Tonight is the last night on the trail, and a good time to thank your guide and porters. Overnight in a teahouse.",
  ],
};

// ---------------------------------------------------------------------------
// Ama Yangri
// ---------------------------------------------------------------------------

const TIMBU_TO_TARKEGHYANG: Stage = {
  key: "ktm-timbu-tarkeghyang",
  title: "Drive from Kathmandu (1,400m) to Timbu (1,580m) and Trek to Tarkeghyang (2,600m) (6 km, 4 Hrs Walk)",
  stay: TARKEGHYANG,
  walkHours: 4,
  transport: "Ground transport from Kathmandu to Timbu",
  paras: [
    "An early start for the drive east out of the Kathmandu Valley through Banepa and Dhulikhel to Panchkhal, where you turn north to <strong>Melamchi Pul Bazaar</strong> and follow the Melamchi Khola upstream past villages rebuilt after the floods of 2021. After around five hours you reach <strong>Timbu (1,580 m)</strong>.",
    "From Timbu the walking begins with a steady climb of about 1,000 m on an old stone trail through terraced fields, forest and the small village of Kakani, with the valley of the Melamchi Khola dropping away below.",
    "<strong>Tarkeghyang (2,600 m)</strong> is the largest Hyolmo village of Helambu, its stone houses with carved wooden windows packed closely around a large old monastery. The summit of Ama Yangri rises on the ridge above the village. Have an early dinner: tomorrow starts before dawn. Overnight in a teahouse.",
  ],
};

function amaYangriDay(): Stage {
  return {
    key: "ama-yangri",
    title: "Hike to Ama Yangri (3,771m) and Back to Tarkeghyang (2,600m) (10 km, 7 Hrs Walk)",
    stay: TARKEGHYANG,
    walkHours: 7,
    highPoint: AMA_YANGRI,
    paras: [
      "The big day of the trek. You leave Tarkeghyang by headlamp and climb steeply through forest of rhododendron, oak and fir onto the ridge above the village, gaining almost 1,200 m. The trail is steep but well used; take it slowly and stop often.",
      "The summit of <strong>Ama Yangri (3,771 m)</strong> is a small rocky top covered in prayer flags, with a shrine to the mountain goddess the Hyolmo people regard as their protector. On a clear morning the view stretches from Langtang Lirung and the peaks above Gosaikunda round to the Jugal Himal and Dorje Lakpa, with the ridges of Helambu folded below.",
      "After time on the summit you descend the same way to Tarkeghyang, around seven hours for the round trip. The afternoon is free to rest and visit the monastery. Overnight in a teahouse.",
    ],
  };
}

const TARKEGHYANG_TO_TIMBU_KTM: Stage = {
  key: "tarkeghyang-timbu-ktm",
  title: "Trek from Tarkeghyang (2,600m) to Timbu (1,580m) and Drive to Kathmandu (1,400m) (6 km, 3 Hrs Walk)",
  stay: KATHMANDU,
  walkHours: 3,
  transport: "Ground transport from Timbu to Kathmandu",
  paras: [
    "After breakfast you walk down the old stone trail from Tarkeghyang through Kakani and the terraced fields to <strong>Timbu (1,580 m)</strong> on the Melamchi Khola — around three hours, all downhill, so use your trekking poles.",
    "From Timbu your vehicle follows the Melamchi Khola down to Melamchi Pul Bazaar and climbs through Panchkhal, Dhulikhel and Banepa into the Kathmandu Valley, around five hours with stops.",
    "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel for a long hot shower. In the evening we celebrate the end of the trek together over a farewell dinner of Nepali food. Overnight in Kathmandu.",
  ],
};

// ---------------------------------------------------------------------------
// The Ganja La (camping)
// ---------------------------------------------------------------------------

const KYANJIN_TO_NGEGANG: Stage = {
  key: "kyanjin-ngegang",
  title: "Trek from Kyanjin Gompa (3,870m) to Ngegang (4,000m) (8 km, 4 Hrs Walk)",
  stay: NGEGANG,
  walkHours: 4,
  paras: [
    "Today you leave the teahouse trail. The camping crew — cook, kitchen staff and extra porters with the tents and food — set off ahead, and you follow them across the Langtang Khola below Kyanjin and up into the side valley to the south.",
    "The trail climbs steeply through rhododendron and juniper scrub, then out onto open slopes with the whole Langtang range across the valley behind you: Langtang Lirung, Kimshung and the glaciers above Kyanjin.",
    "<strong>Ngegang (4,000 m)</strong> is a summer yak pasture below the Ganja La, and your first camp. You arrive in the early afternoon to find the tents up and tea ready; rest, drink plenty and walk a little higher in the afternoon to help your acclimatisation. Overnight in tents.",
  ],
};

const GANJA_LA_CROSSING: Stage = {
  key: "ganja-la",
  title: "Trek from Ngegang (4,000m) to Keldang (4,270m) via Ganja La Pass (5,122m) (12 km, 9 Hrs Walk)",
  stay: KELDANG,
  walkHours: 9,
  highPoint: GANJA_LA,
  paras: [
    "The big day of the trek. You leave camp before dawn and climb over moraine, scree and, often, snow to the foot of the pass. The final section to the <strong>Ganja La (5,122 m)</strong> is steep and can be icy; your guide decides on the day whether to fix a rope, and in snow you will wear microspikes or crampons.",
    "From the prayer flags on the pass the view is tremendous: Langtang Lirung, Gangchenpo and the peaks above Kyanjin to the north, <strong>Naya Kanga (5,846 m)</strong> rising right beside you, and the long ridges of Helambu running away to the south toward the Jugal Himal.",
    "The descent on the south side is steep and loose for the first hour, then eases into a long, high valley. <strong>Keldang (4,270 m)</strong> is an empty valley camp, reached after around nine hours. Eat well and rest: you have crossed the hardest part of the trek. Overnight in tents.",
  ],
};

const KELDANG_TO_DUKPU: Stage = {
  key: "keldang-dukpu",
  title: "Trek from Keldang (4,270m) to Dukpu (4,040m) (10 km, 6 Hrs Walk)",
  stay: DUKPU,
  walkHours: 6,
  paras: [
    "A day along the high, uninhabited ridge that runs south from the Ganja La toward Helambu. The trail rises and falls over a series of grassy and rocky shoulders, with no villages and only the occasional herders' shelter.",
    "The views are wide on both sides: the Langtang range behind you, the Jugal Himal and <strong>Dorje Lakpa</strong> to the east, and the forested valleys of the Melamchi Khola and the Indrawati far below. In mist the route-finding is tricky, which is one reason this section is only walked with an experienced guide.",
    "<strong>Dukpu (4,040 m)</strong> is a camp on the ridge, reached after around six hours. Water can be scarce on this section late in the season, and the crew carries what is needed. Overnight in tents.",
  ],
};

const DUKPU_TO_TARKEGHYANG: Stage = {
  key: "dukpu-tarkeghyang",
  title: "Trek from Dukpu (4,040m) to Tarkeghyang (2,600m) (12 km, 6 Hrs Walk)",
  stay: TARKEGHYANG,
  walkHours: 6,
  paras: [
    "The last day on the high ridge. The trail climbs gently over a final shoulder with a last look back at the Ganja La and the Langtang peaks, then begins the long descent toward Helambu, passing the prayer flags and shrine of <strong>Ama Yangri</strong>, the peak sacred to the Hyolmo people.",
    "Below the ridge the path drops steeply through forest of rhododendron, birch and fir, losing more than 1,400 m, and the first fields and chortens of the Hyolmo villages appear. Take the descent slowly and use your poles.",
    "<strong>Tarkeghyang (2,600 m)</strong> is the largest Hyolmo village of Helambu, its stone houses packed closely around a large old monastery. After three nights in tents, a lodge with a hot shower is a treat, and tonight is a good time to thank the camping crew. Overnight in a teahouse.",
  ],
};

// ---------------------------------------------------------------------------
// The Tamang Heritage Trail
// ---------------------------------------------------------------------------

const SYABRU_BESI_TO_GATLANG: Stage = {
  key: "syabru-besi-gatlang",
  title: "Trek from Syabru Besi (1,460m) to Gatlang (2,238m) (12 km, 6 Hrs Walk)",
  stay: GATLANG,
  walkHours: 6,
  paras: [
    "The first walking day leaves the Langtang trails behind and heads west into the Tamang hills. From Syabru Besi the trail climbs steadily through terraced fields and forest to the ridge at <strong>Rongga Bhanjyang</strong>, with views back over the Bhote Koshi to the Langtang range.",
    "From the ridge the path contours west through the village of <strong>Goljung</strong>, where you can stop for lunch, then on through forest and fields with the snow peaks of Ganesh Himal ahead.",
    "<strong>Gatlang (2,238 m)</strong> is one of the largest and most traditional Tamang villages in Nepal: hundreds of stone houses with slate roofs and carved wooden windows packed onto a hillside, and a gompa above them. You stay in a lodge or a community homestay, and in the evening your hosts may show you Tamang songs and dances. Overnight in a teahouse or homestay.",
  ],
};

const GATLANG_DAY: Stage = {
  key: "gatlang-parvati-kunda",
  title: "Hike to Parvati Kunda (2,600m) and Back to Gatlang (2,238m) (6 km, 3 Hrs Walk)",
  stay: GATLANG,
  walkHours: 3,
  highPoint: PARVATI_KUNDA,
  paras: [
    "A day to get to know Gatlang and its people. In the morning you walk up through the forest above the village to <strong>Parvati Kunda (2,600 m)</strong>, a small, sacred lake surrounded by trees, where local people come to make offerings and pilgrims gather at festival times.",
    "Back in Gatlang for lunch, the afternoon is for the village itself: the gompa, the narrow lanes between the stone houses, and the women weaving cloth on back-strap looms in their courtyards. Your guide can introduce you to families and explain Tamang customs, from the carved wooden windows to the way the fields are shared out.",
    "Tamang culture has its roots in Tibetan Buddhism, and much of it is still lived day to day here. Please ask before taking photographs of people, and leave your shoes outside the gompa. Overnight in a teahouse or homestay.",
  ],
};

const GATLANG_TO_TATOPANI: Stage = {
  key: "gatlang-tatopani",
  title: "Trek from Gatlang (2,238m) to Tatopani (2,607m) (14 km, 6 Hrs Walk)",
  stay: TATOPANI,
  walkHours: 6,
  paras: [
    "The trail descends from Gatlang through terraced fields to the <strong>Chilime Khola</strong> and the dam of the Chilime hydropower project, then crosses the river on a suspension bridge.",
    "From the river the path climbs steadily through forest of oak and rhododendron and the small Tamang settlement of Gongang, with views across the valley to Ganesh Himal. It is a long climb, but the forest keeps the day cool.",
    "<strong>Tatopani (2,607 m)</strong>, the 'hot water', is a small hamlet in the forest with natural hot springs piped into bathing pools — after the climb, a soak is the perfect end to the day. Local people believe the water heals aches and illnesses, and families come here from around the district. Overnight in a teahouse.",
  ],
};

const TATOPANI_TO_THUMAN: Stage = {
  key: "tatopani-thuman",
  title: "Trek from Tatopani (2,607m) to Thuman (2,338m) via Nagthali (3,165m) (12 km, 6 Hrs Walk)",
  stay: THUMAN,
  walkHours: 6,
  highPoint: NAGTHALI,
  paras: [
    "The highest day of the Tamang Heritage Trail. From Tatopani the trail climbs through forest of rhododendron and pine past the hamlet of Brimdang, and on up to the open meadow of <strong>Nagthali (3,165 m)</strong>.",
    "Nagthali was once a meditation retreat for Buddhist monks, and it has one of the best viewpoints of the trek: Langtang Lirung, Ganesh Himal, the peaks of Kerung across the border in Tibet and, on clear days, a long line of the Himalaya. Stop for lunch and take your time.",
    "From the meadow the trail descends through forest to <strong>Thuman (2,338 m)</strong>, a traditional Tamang village of stone houses and terraced fields with an old gompa. Life here follows the seasons of millet, potatoes and barley, and the welcome in the lodges and homestays is warm. Overnight in a teahouse or homestay.",
  ],
};

const TATOPANI_TO_NAGTHALI: Stage = {
  key: "tatopani-nagthali",
  title: "Trek from Tatopani (2,607m) to Nagthali (3,165m) (5 km, 3 Hrs Walk)",
  stay: NAGTHALI,
  walkHours: 3,
  paras: [
    "A short climb, so there is time for a last morning soak in the hot springs before you leave. The trail climbs through forest of rhododendron and pine past the hamlet of Brimdang, gaining around 550 m.",
    "You reach the open meadow of <strong>Nagthali (3,165 m)</strong> by lunchtime. It was once a meditation retreat for Buddhist monks, and its lodges sit on a grassy ridge with one of the finest views of the trek: Langtang Lirung, Ganesh Himal and the peaks of Kerung across the border in Tibet.",
    "Spending the night here means you see both sunset and sunrise from the ridge, the best light of the trek. The afternoon is free to walk around the meadow and watch the herders bring in their animals. It is cold after dark, so bring out your warm layers. Overnight in a teahouse.",
  ],
};

const NAGTHALI_TO_THUMAN: Stage = {
  key: "nagthali-thuman",
  title: "Trek from Nagthali (3,165m) to Thuman (2,338m) (6 km, 3 Hrs Walk)",
  stay: THUMAN,
  walkHours: 3,
  paras: [
    "Be up early for sunrise from the ridge, when the first light catches Langtang Lirung, Ganesh Himal and the peaks of Tibet. After breakfast you descend from the meadow through forest of rhododendron and pine.",
    "The trail drops steadily, around 800 m, with views opening over the Bhote Koshi valley and the villages on its far side, and reaches the terraced fields above Thuman before lunch.",
    "<strong>Thuman (2,338 m)</strong> is a traditional Tamang village of stone houses with an old gompa. With the afternoon free you can visit the gompa, wander through the village and the fields, and spend time with your hosts — the warmth of the welcome in the homestays here is one of the highlights of the trail. Overnight in a teahouse or homestay.",
  ],
};

const THUMAN_TO_TIMURE: Stage = {
  key: "thuman-timure",
  title: "Trek from Thuman (2,338m) to Timure (1,762m) (9 km, 5 Hrs Walk)",
  stay: TIMURE,
  walkHours: 5,
  paras: [
    "The trail descends from Thuman through terraced fields, forest and small farms toward the <strong>Bhote Koshi</strong>, the river that flows down from Tibet, with the valley narrowing as you go north.",
    "<strong>Timure (1,762 m)</strong> stands beside the river on the old trade route between Kathmandu and Kerung in Tibet, which is now a road busy with trucks. In the afternoon you walk up the valley to <strong>Rasuwagadhi</strong>, a stone fort built in the 1850s during Nepal's war with Tibet, which stands at the border crossing.",
    "From the fort you can look across the bridge into Tibet. Back in Timure, the evening is quiet and warm, a contrast with the ridges of the last few days. Overnight in a teahouse or homestay.",
  ],
};

const TIMURE_TO_BRIDDIM: Stage = {
  key: "timure-briddim",
  title: "Trek from Timure (1,762m) to Briddim (2,229m) (10 km, 6 Hrs Walk)",
  stay: BRIDDIM,
  walkHours: 6,
  paras: [
    "The trail follows the Bhote Koshi south from Timure and then climbs up the east side of the valley through forest and small settlements around Lingling, with views back toward Thuman and the Nagthali ridge.",
    "Higher up, the path climbs through terraced fields to a shelf above the river, with the Langtang range rising to the east. It is a steady climb of around 500 m, with plenty of places to stop.",
    "<strong>Briddim (2,229 m)</strong> is a Tamang village of stone houses with wooden balconies and a gompa, best known for its community homestays. You stay with a local family, eat what they eat — dal bhat, potatoes, buckwheat bread and butter tea — and see daily life from the inside. Overnight in a homestay.",
  ],
};

const THUMAN_TO_BRIDDIM: Stage = {
  key: "thuman-briddim",
  title: "Trek from Thuman (2,338m) to Briddim (2,229m) (12 km, 6 Hrs Walk)",
  stay: BRIDDIM,
  walkHours: 6,
  paras: [
    "The trail descends from Thuman through terraced fields and forest to the <strong>Bhote Koshi</strong>, the river that flows down from Tibet, crossing near the settlement of Lingling.",
    "From the river the path climbs up the east side of the valley through forest and fields to a shelf above the Bhote Koshi, with views back to Thuman and the Nagthali ridge, and the Langtang range ahead.",
    "<strong>Briddim (2,229 m)</strong> is a Tamang village of stone houses with wooden balconies and a gompa, best known for its community homestays. You stay with a local family, eat what they eat — dal bhat, potatoes, buckwheat bread and butter tea — and see daily life from the inside. Overnight in a homestay.",
  ],
};

const BRIDDIM_TO_SYABRU_BESI: Stage = {
  key: "briddim-syabru-besi",
  title: "Trek from Briddim (2,229m) to Syabru Besi (1,460m) (8 km, 3 Hrs Walk)",
  stay: SYABRU_BESI,
  walkHours: 3,
  paras: [
    "Say goodbye to your host family after breakfast and set off on the last, short walk of the trail. The path descends through forest of oak and rhododendron and through terraced fields with the Bhote Koshi far below.",
    "Lower down you join the trail from the Langtang Valley and walk down into the busy roadhead village, around three hours from Briddim.",
    "<strong>Syabru Besi (1,460 m)</strong> is reached by lunchtime, leaving the afternoon free to rest, take a hot shower or soak at the small hot spring by the Bhote Koshi. Tonight is the last night on the trail, and a good time to thank your guide and porters. Overnight in a teahouse.",
  ],
};

const SYABRU_BESI_TO_BRIDDIM: Stage = {
  key: "syabru-besi-briddim",
  title: "Trek from Syabru Besi (1,460m) to Briddim (2,229m) (8 km, 4 Hrs Walk)",
  stay: BRIDDIM,
  walkHours: 4,
  paras: [
    "A gentle first walking day on the eastern side of the Tamang Heritage Trail. From Syabru Besi the trail crosses the Bhote Koshi and climbs steadily through terraced fields and forest of oak and rhododendron.",
    "The climb of around 770 m takes about four hours, with views back down to the river and across to the Tamang villages on the far side of the valley.",
    "<strong>Briddim (2,229 m)</strong> is a Tamang village of stone houses with wooden balconies and a gompa, best known for its community homestays. You stay with a local family, eat what they eat — dal bhat, potatoes, buckwheat bread and butter tea — and in the afternoon walk through the village and visit the gompa. Overnight in a homestay.",
  ],
};

const BRIDDIM_TO_LAMA_HOTEL: Stage = {
  key: "briddim-lama-hotel",
  title: "Trek from Briddim (2,229m) to Lama Hotel (2,470m) via Sherpagaon (15 km, 7 Hrs Walk)",
  stay: LAMA_HOTEL,
  walkHours: 7,
  paras: [
    "A beautiful high route into the Langtang Valley that most trekkers miss. From Briddim the trail climbs through forest to the Tamang village of <strong>Khangjim</strong>, then traverses the hillside high above the Langtang Khola to <strong>Sherpagaon</strong>, a small Sherpa village with views up the valley to Langtang Lirung.",
    "From Sherpagaon the path descends through forest of oak, rhododendron and bamboo to join the main valley trail at <strong>Rimche (2,400 m)</strong>. Grey langur monkeys are common in this forest, which is also home to the red panda.",
    "A short climb from Rimche brings you to <strong>Lama Hotel (2,470 m)</strong>, a cluster of lodges in a clearing in the forest, after around seven hours. From here the walk up the Langtang Valley begins. Overnight in a teahouse.",
  ],
};

const BRIDDIM_TO_THULO_SYABRU: Stage = {
  key: "briddim-thulo-syabru",
  title: "Trek from Briddim (2,229m) to Thulo Syabru (2,210m) via Syabru Besi (1,460m) (16 km, 7 Hrs Walk)",
  stay: THULO_SYABRU,
  walkHours: 7,
  paras: [
    "Say goodbye to your host family after breakfast and walk down through forest and terraced fields to <strong>Syabru Besi</strong> on the Bhote Koshi, around three hours, where you stop for lunch.",
    "After lunch the trail crosses the Langtang Khola and climbs steadily south-east through terraced fields and small farms on the hillside, gaining about 750 m, with the Langtang Valley opening to the east.",
    "<strong>Thulo Syabru (2,210 m)</strong> is a Tamang village strung out along a ridge, its houses lined up along a single stone-paved lane with a gompa at the top. It is a long day of around seven hours, and the climb to Gosaikunda begins tomorrow. Overnight in a teahouse.",
  ],
};

// ---------------------------------------------------------------------------
// The treks
// ---------------------------------------------------------------------------

const HERO = {
  // Langtang Valley page
  langtangBridge: "big-sky-treks/langtang-valley-trek/1775560208405-langtang-valley-trek-hero",
  langtangStupa: "big-sky-treks/langtang-valley-trek/1775561727221-langtang-valley-trek-gallery-4",
  langtangRiver: "big-sky-treks/langtang-valley-trek/1775561721367-langtang-valley-trek-gallery-3",
  langtangHorse: "big-sky-treks/langtang-valley-trek/1775561758805-langtang-valley-trek-gallery-1",
  langtangPeaks: "big-sky-treks/langtang-valley-trek/1775561862416-langtang-valley-trek-gallery-1",
  // Gosaikunda page
  gosaikundaShrine: "big-sky-treks/gosaikunda-lake-trek/1775719157160-gosaikunda-lake-trek-hero",
  gosaikundaLake: "big-sky-treks/gosaikunda-lake-trek/1775622101511-gosaikunda-lake-trek-gallery-4",
  gosaikundaRidge: "big-sky-treks/gosaikunda-lake-trek/1775622089632-gosaikunda-lake-trek-gallery-2",
  gosaikundaCairn: "big-sky-treks/gosaikunda-lake-trek/1775622079536-gosaikunda-lake-trek-gallery-1",
  gosaikundaSnow: "big-sky-treks/gosaikunda-lake-trek/1775622108643-gosaikunda-lake-trek-gallery-5",
  // Tamang Heritage page
  tamangFlags: "big-sky-treks/tamang-heritage-trek/1775629913678-tamang-heritage-trek-hero__1_",
  tamangWoman: "big-sky-treks/tamang-heritage-trek/1775629250191-tamang-heritage-trek-gallery-2",
  tamangHouses: "big-sky-treks/tamang-heritage-trek/1775629261313-tamang-heritage-trek-gallery-3",
  tamangPorters: "big-sky-treks/tamang-heritage-trek/1775629267983-tamang-heritage-trek-gallery-5",
  tamangPasture: "big-sky-treks/tamang-heritage-trek/1775629924749-tamang-heritage-trek-gallery-5__1_",
  // Helambu page
  helambuFlags: "big-sky-treks/helambu-trek/1775650171617-helambu-trek-hero",
  helambuPanorama: "big-sky-treks/helambu-trek/1775650203238-helambu-trek-hero",
  helambuTrekker: "big-sky-treks/helambu-trek/1775650191337-helambu-trek-gallery-1",
  helambuVillage: "big-sky-treks/helambu-trek/1775650200766-helambu-trek-gallery-4",
  helambuStupa: "big-sky-treks/helambu-trek/1775650197295-helambu-trek-gallery-3",
  helambuSnow: "big-sky-treks/helambu-trek/1775650206204-helambu-trek-gallery-5",
};

type Build = (c: Ctx) => Stage[];

function trek(title: string, heroImage: string, areas: Area[], start: string, build: Build): LangtangTrek {
  const draft = build(context(areas, start, false));
  const crossesLaurebina = draft.some((s) => s.highPoint === LAUREBINA_LA);
  return { title, areas, heroImage, stages: build(context(areas, start, crossesLaurebina)) };
}

/** Arrival, with or without the rest and sightseeing day after it. */
const begin = (c: Ctx, tour: boolean) => (tour ? [arrival(c, true), kathmanduTour(c)] : [arrival(c, false)]);

// Building blocks -----------------------------------------------------------

/** Kathmandu to Kyanjin Gompa via Syabru Besi (the drive and three walking days). */
const UP_THE_VALLEY = (next: "explore" | "k1") => [SYABRU_BESI_TO_LAMA_HOTEL, LAMA_HOTEL_TO_LANGTANG, langtangToKyanjin(next)];

/** Briddim to Kyanjin Gompa along the high trail through Sherpagaon. */
const BRIDDIM_TO_KYANJIN = (next: "explore" | "k1") => [BRIDDIM_TO_LAMA_HOTEL, LAMA_HOTEL_TO_LANGTANG, langtangToKyanjin(next)];

/** The Tamang Heritage Trail from Syabru Besi to Thuman over Nagthali. */
const TAMANG_TO_THUMAN = (opts: { nagthaliNight?: boolean; gatlangDay?: boolean } = {}) => [
  SYABRU_BESI_TO_GATLANG,
  ...(opts.gatlangDay ? [GATLANG_DAY] : []),
  GATLANG_TO_TATOPANI,
  ...(opts.nagthaliNight ? [TATOPANI_TO_NAGTHALI, NAGTHALI_TO_THUMAN] : [TATOPANI_TO_THUMAN]),
];

/** Thuman to Briddim, directly or by way of Timure and the fort at Rasuwagadhi. */
const THUMAN_ON = (timure: boolean) => (timure ? [THUMAN_TO_TIMURE, TIMURE_TO_BRIDDIM] : [THUMAN_TO_BRIDDIM]);

/** From Chandanbari up to the lake, with or without a night at Laurebina. */
const TO_GOSAIKUNDA = (laurebinaNight: boolean, acclimatised: boolean) =>
  laurebinaNight ? [CHANDANBARI_TO_LAUREBINA, LAUREBINA_TO_GOSAIKUNDA] : [chandanbariToGosaikunda(acclimatised)];

/** Gosaikunda over the Laurebina La to Melamchi Gaon and Tarkeghyang, out by road from Tarkeghyang or Sermathang. */
const HELAMBU_CIRCUIT_FROM_GOSAIKUNDA = (sermathang: boolean) => [
  GOSAIKUNDA_TO_GHOPTE,
  GHOPTE_TO_MELAMCHI_GAON,
  melamchiGaonToTarkeghyang(!sermathang),
  ...(sermathang ? [TARKEGHYANG_TO_SERMATHANG, DRIVE_FROM_SERMATHANG] : [DRIVE_FROM_TARKEGHYANG]),
];

/** Gosaikunda over the Laurebina La and down the Helambu ridge to Sundarijal. */
const HELAMBU_RIDGE_FROM_GOSAIKUNDA = [GOSAIKUNDA_TO_GHOPTE, GHOPTE_TO_KUTUMSANG, KUTUMSANG_TO_CHISAPANI, CHISAPANI_TO_SUNDARIJAL];

/** Kyanjin Gompa over the Ganja La to Tarkeghyang. */
const OVER_THE_GANJA_LA = [KYANJIN_TO_NGEGANG, GANJA_LA_CROSSING, KELDANG_TO_DUKPU, DUKPU_TO_TARKEGHYANG];

export const LANGTANG_TREKS: LangtangTrek[] = [
  // Langtang Valley
  trek("Langtang Valley Trek – 9 Days", HERO.langtangBridge, ["langtang"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...UP_THE_VALLEY("k1"),
    KYANJIN_RI_TO_LANGTANG,
    LANGTANG_TO_SYABRU_BESI,
    DRIVE_FROM_SYABRU_BESI,
    departure(c),
  ]),
  trek("Langtang Valley Trek – 10 Days", HERO.langtangStupa, ["langtang"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...UP_THE_VALLEY("explore"),
    KYANJIN_RI_DAY,
    KYANJIN_TO_LAMA_HOTEL,
    LAMA_HOTEL_TO_SYABRU_BESI,
    DRIVE_FROM_SYABRU_BESI,
    departure(c),
  ]),
  trek("Langtang Valley Trek – 11 Days", HERO.langtangPeaks, ["langtang"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...UP_THE_VALLEY("explore"),
    KYANJIN_RI_DAY,
    TSERKO_RI_DAY,
    KYANJIN_TO_LAMA_HOTEL,
    LAMA_HOTEL_TO_SYABRU_BESI,
    DRIVE_FROM_SYABRU_BESI,
    departure(c),
  ]),

  // Gosaikunda
  trek("Gosaikunda Lake Trek – 7 Days", HERO.gosaikundaShrine, ["gosaikunda"], "Dhunche", (c) => [
    ...begin(c, false),
    DRIVE_TO_DHUNCHE,
    DHUNCHE_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(false, false),
    GOSAIKUNDA_TO_DHUNCHE,
    DRIVE_FROM_DHUNCHE,
    departure(c),
  ]),
  trek("Gosaikunda Lake Trek – 8 Days", HERO.gosaikundaLake, ["gosaikunda"], "Dhunche", (c) => [
    ...begin(c, false),
    DRIVE_TO_DHUNCHE,
    DHUNCHE_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(true, false),
    GOSAIKUNDA_TO_DHUNCHE,
    DRIVE_FROM_DHUNCHE,
    departure(c),
  ]),
  trek("Gosaikunda Lake Trek – 9 Days", HERO.gosaikundaCairn, ["gosaikunda"], "Dhunche", (c) => [
    ...begin(c, true),
    DRIVE_TO_DHUNCHE,
    DHUNCHE_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(true, false),
    GOSAIKUNDA_TO_DHUNCHE,
    DRIVE_FROM_DHUNCHE,
    departure(c),
  ]),

  // Tamang Heritage Trail
  trek("Tamang Heritage Trail Trek – 10 Days", HERO.tamangFlags, ["tamang"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...TAMANG_TO_THUMAN(),
    ...THUMAN_ON(true),
    BRIDDIM_TO_SYABRU_BESI,
    DRIVE_FROM_SYABRU_BESI,
    departure(c),
  ]),
  trek("Tamang Heritage Trail Trek – 11 Days", HERO.tamangWoman, ["tamang"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...TAMANG_TO_THUMAN({ nagthaliNight: true }),
    ...THUMAN_ON(true),
    BRIDDIM_TO_SYABRU_BESI,
    DRIVE_FROM_SYABRU_BESI,
    departure(c),
  ]),
  trek("Tamang Heritage Trail Trek – 12 Days", HERO.tamangHouses, ["tamang"], "Syabru Besi", (c) => [
    ...begin(c, true),
    DRIVE_TO_SYABRU_BESI,
    ...TAMANG_TO_THUMAN({ nagthaliNight: true }),
    ...THUMAN_ON(true),
    BRIDDIM_TO_SYABRU_BESI,
    DRIVE_FROM_SYABRU_BESI,
    departure(c),
  ]),
  trek("Tamang Heritage Trail Trek – 13 Days", HERO.tamangPasture, ["tamang"], "Syabru Besi", (c) => [
    ...begin(c, true),
    DRIVE_TO_SYABRU_BESI,
    ...TAMANG_TO_THUMAN({ nagthaliNight: true, gatlangDay: true }),
    ...THUMAN_ON(true),
    BRIDDIM_TO_SYABRU_BESI,
    DRIVE_FROM_SYABRU_BESI,
    departure(c),
  ]),

  // Helambu Circuit
  trek("Helambu Circuit Trek – 8 Days", HERO.helambuVillage, ["helambu"], "Sundarijal", (c) => [
    ...begin(c, false),
    SUNDARIJAL_TO_CHISAPANI,
    CHISAPANI_TO_KUTUMSANG,
    KUTUMSANG_TO_THAREPATI,
    THAREPATI_TO_MELAMCHI_GAON,
    melamchiGaonToTarkeghyang(true),
    DRIVE_FROM_TARKEGHYANG,
    departure(c),
  ]),
  trek("Helambu Circuit Trek – 9 Days", HERO.helambuTrekker, ["helambu"], "Sundarijal", (c) => [
    ...begin(c, false),
    SUNDARIJAL_TO_CHISAPANI,
    CHISAPANI_TO_KUTUMSANG,
    KUTUMSANG_TO_THAREPATI,
    THAREPATI_TO_MELAMCHI_GAON,
    melamchiGaonToTarkeghyang(false),
    TARKEGHYANG_TO_SERMATHANG,
    DRIVE_FROM_SERMATHANG,
    departure(c),
  ]),
  trek("Helambu Circuit Trek – 10 Days", HERO.helambuStupa, ["helambu"], "Sundarijal", (c) => [
    ...begin(c, true),
    SUNDARIJAL_TO_CHISAPANI,
    CHISAPANI_TO_KUTUMSANG,
    KUTUMSANG_TO_THAREPATI,
    THAREPATI_TO_MELAMCHI_GAON,
    melamchiGaonToTarkeghyang(false),
    TARKEGHYANG_TO_SERMATHANG,
    DRIVE_FROM_SERMATHANG,
    departure(c),
  ]),

  // Langtang Valley and Gosaikunda
  trek("Langtang Valley and Gosaikunda Lake Trek – 13 Days", HERO.gosaikundaRidge, ["langtang", "gosaikunda"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...UP_THE_VALLEY("explore"),
    KYANJIN_RI_DAY,
    KYANJIN_TO_LAMA_HOTEL,
    LAMA_HOTEL_TO_THULO_SYABRU,
    THULO_SYABRU_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(false, true),
    GOSAIKUNDA_TO_DHUNCHE,
    DRIVE_FROM_DHUNCHE,
    departure(c),
  ]),
  trek("Langtang Valley and Gosaikunda Lake Trek – 14 Days", HERO.langtangRiver, ["langtang", "gosaikunda"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...UP_THE_VALLEY("explore"),
    KYANJIN_RI_DAY,
    TSERKO_RI_DAY,
    KYANJIN_TO_LAMA_HOTEL,
    LAMA_HOTEL_TO_THULO_SYABRU,
    THULO_SYABRU_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(false, true),
    GOSAIKUNDA_TO_DHUNCHE,
    DRIVE_FROM_DHUNCHE,
    departure(c),
  ]),
  trek("Langtang Valley and Gosaikunda Lake Trek – 15 Days", HERO.gosaikundaLake, ["langtang", "gosaikunda"], "Syabru Besi", (c) => [
    ...begin(c, true),
    DRIVE_TO_SYABRU_BESI,
    ...UP_THE_VALLEY("explore"),
    KYANJIN_RI_DAY,
    TSERKO_RI_DAY,
    KYANJIN_TO_LAMA_HOTEL,
    LAMA_HOTEL_TO_THULO_SYABRU,
    THULO_SYABRU_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(false, true),
    GOSAIKUNDA_TO_DHUNCHE,
    DRIVE_FROM_DHUNCHE,
    departure(c),
  ]),
  trek("Langtang Valley and Gosaikunda Lake Trek via Laurebina La Pass", HERO.gosaikundaSnow, ["helambu", "gosaikunda", "langtang"], "Sundarijal", (c) => [
    ...begin(c, false),
    SUNDARIJAL_TO_CHISAPANI,
    CHISAPANI_TO_KUTUMSANG,
    KUTUMSANG_TO_THAREPATI,
    THAREPATI_TO_PHEDI,
    PHEDI_TO_GOSAIKUNDA,
    GOSAIKUNDA_TO_THULO_SYABRU,
    THULO_SYABRU_TO_LAMA_HOTEL,
    LAMA_HOTEL_TO_LANGTANG,
    langtangToKyanjin("explore"),
    KYANJIN_RI_DAY,
    KYANJIN_TO_LAMA_HOTEL,
    LAMA_HOTEL_TO_SYABRU_BESI,
    DRIVE_FROM_SYABRU_BESI,
    departure(c),
  ]),

  // Langtang Valley and the Tamang Heritage Trail
  trek("Langtang Valley and Tamang Heritage Trek – 13 Days", HERO.tamangPorters, ["tamang", "langtang"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...TAMANG_TO_THUMAN(),
    ...THUMAN_ON(false),
    ...BRIDDIM_TO_KYANJIN("k1"),
    KYANJIN_RI_TO_LANGTANG,
    LANGTANG_TO_SYABRU_BESI,
    DRIVE_FROM_SYABRU_BESI,
    departure(c),
  ]),
  trek("Langtang Valley and Tamang Heritage Trek – 14 Days", HERO.langtangHorse, ["tamang", "langtang"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...TAMANG_TO_THUMAN(),
    ...THUMAN_ON(false),
    ...BRIDDIM_TO_KYANJIN("explore"),
    KYANJIN_RI_DAY,
    KYANJIN_TO_LAMA_HOTEL,
    LAMA_HOTEL_TO_SYABRU_BESI,
    DRIVE_FROM_SYABRU_BESI,
    departure(c),
  ]),
  trek("Langtang Valley and Tamang Heritage Trek – 15 Days", HERO.tamangFlags, ["tamang", "langtang"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...TAMANG_TO_THUMAN(),
    ...THUMAN_ON(false),
    ...BRIDDIM_TO_KYANJIN("explore"),
    KYANJIN_RI_DAY,
    TSERKO_RI_DAY,
    KYANJIN_TO_LAMA_HOTEL,
    LAMA_HOTEL_TO_SYABRU_BESI,
    DRIVE_FROM_SYABRU_BESI,
    departure(c),
  ]),

  // Gosaikunda and the Helambu Circuit
  trek("Gosaikunda Lake and Helambu Circuit Trek – 9 Days", HERO.gosaikundaRidge, ["gosaikunda", "helambu"], "Dhunche", (c) => [
    ...begin(c, false),
    DRIVE_TO_DHUNCHE,
    DHUNCHE_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(false, false),
    ...HELAMBU_CIRCUIT_FROM_GOSAIKUNDA(false),
    departure(c),
  ]),
  trek("Gosaikunda Lake and Helambu Circuit Trek – 10 Days", HERO.helambuPanorama, ["gosaikunda", "helambu"], "Dhunche", (c) => [
    ...begin(c, false),
    DRIVE_TO_DHUNCHE,
    DHUNCHE_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(true, false),
    ...HELAMBU_CIRCUIT_FROM_GOSAIKUNDA(false),
    departure(c),
  ]),
  trek("Gosaikunda Lake and Helambu Circuit Trek – 11 Days", HERO.gosaikundaShrine, ["gosaikunda", "helambu"], "Dhunche", (c) => [
    ...begin(c, false),
    DRIVE_TO_DHUNCHE,
    DHUNCHE_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(true, false),
    ...HELAMBU_CIRCUIT_FROM_GOSAIKUNDA(true),
    departure(c),
  ]),

  // Three and four areas together
  trek("Langtang Valley, Gosaikunda and Helambu Trek – 14 Days", HERO.helambuSnow, ["langtang", "gosaikunda", "helambu"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...UP_THE_VALLEY("k1"),
    KYANJIN_RI_TO_GHODA_TABELA,
    GHODA_TABELA_TO_THULO_SYABRU,
    THULO_SYABRU_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(false, true),
    ...HELAMBU_RIDGE_FROM_GOSAIKUNDA,
    departure(c),
  ]),
  trek("Langtang Valley, Tamang Heritage and Gosaikunda Trek – 15 Days", HERO.tamangWoman, ["tamang", "langtang", "gosaikunda"], "Syabru Besi", (c) => [
    ...begin(c, true),
    DRIVE_TO_SYABRU_BESI,
    SYABRU_BESI_TO_BRIDDIM,
    ...BRIDDIM_TO_KYANJIN("explore"),
    KYANJIN_RI_DAY,
    KYANJIN_TO_LAMA_HOTEL,
    LAMA_HOTEL_TO_THULO_SYABRU,
    THULO_SYABRU_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(false, true),
    GOSAIKUNDA_TO_DHUNCHE,
    DRIVE_FROM_DHUNCHE,
    departure(c),
  ]),
  trek("Tamang Heritage, Langtang Valley and Gosaikunda Trek – 16 Days", HERO.tamangHouses, ["tamang", "langtang", "gosaikunda"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...TAMANG_TO_THUMAN(),
    ...THUMAN_ON(false),
    ...BRIDDIM_TO_KYANJIN("k1"),
    KYANJIN_RI_TO_GHODA_TABELA,
    GHODA_TABELA_TO_THULO_SYABRU,
    THULO_SYABRU_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(false, true),
    GOSAIKUNDA_TO_DHUNCHE,
    DRIVE_FROM_DHUNCHE,
    departure(c),
  ]),
  trek("Langtang Valley, Gosaikunda and Helambu Circuit Trek – 16 Days", HERO.helambuFlags, ["langtang", "gosaikunda", "helambu"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...UP_THE_VALLEY("explore"),
    KYANJIN_RI_DAY,
    KYANJIN_TO_LAMA_HOTEL,
    LAMA_HOTEL_TO_THULO_SYABRU,
    THULO_SYABRU_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(false, true),
    ...HELAMBU_CIRCUIT_FROM_GOSAIKUNDA(true),
    departure(c),
  ]),
  trek("Tamang Heritage, Langtang Valley, Gosaikunda and Helambu Trek – 18 Days", HERO.tamangPasture, ["tamang", "langtang", "gosaikunda", "helambu"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...TAMANG_TO_THUMAN(),
    ...THUMAN_ON(false),
    ...BRIDDIM_TO_KYANJIN("k1"),
    KYANJIN_RI_TO_GHODA_TABELA,
    GHODA_TABELA_TO_THULO_SYABRU,
    THULO_SYABRU_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(false, true),
    ...HELAMBU_RIDGE_FROM_GOSAIKUNDA,
    departure(c),
  ]),

  // The complete versions (no day count in the title)
  trek("Langtang Valley and Tamang Heritage Trail Trek", HERO.langtangStupa, ["tamang", "langtang"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...TAMANG_TO_THUMAN({ nagthaliNight: true }),
    ...THUMAN_ON(true),
    ...BRIDDIM_TO_KYANJIN("explore"),
    KYANJIN_RI_DAY,
    KYANJIN_TO_LAMA_HOTEL,
    LAMA_HOTEL_TO_SYABRU_BESI,
    DRIVE_FROM_SYABRU_BESI,
    departure(c),
  ]),
  trek("Tamang Heritage and Gosaikunda Lake Trek", HERO.gosaikundaCairn, ["tamang", "gosaikunda"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...TAMANG_TO_THUMAN({ nagthaliNight: true }),
    ...THUMAN_ON(false),
    BRIDDIM_TO_THULO_SYABRU,
    THULO_SYABRU_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(false, true),
    GOSAIKUNDA_TO_DHUNCHE,
    DRIVE_FROM_DHUNCHE,
    departure(c),
  ]),
  trek("Langtang Valley, Gosaikunda Lake and Helambu Circuit Trek", HERO.langtangPeaks, ["langtang", "gosaikunda", "helambu"], "Syabru Besi", (c) => [
    ...begin(c, true),
    DRIVE_TO_SYABRU_BESI,
    ...UP_THE_VALLEY("explore"),
    KYANJIN_RI_DAY,
    TSERKO_RI_DAY,
    KYANJIN_TO_LAMA_HOTEL,
    LAMA_HOTEL_TO_THULO_SYABRU,
    THULO_SYABRU_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(false, true),
    ...HELAMBU_CIRCUIT_FROM_GOSAIKUNDA(true),
    departure(c),
  ]),
  trek("Tamang Heritage, Gosaikunda and Helambu Circuit Trek", HERO.helambuPanorama, ["tamang", "gosaikunda", "helambu"], "Syabru Besi", (c) => [
    ...begin(c, false),
    DRIVE_TO_SYABRU_BESI,
    ...TAMANG_TO_THUMAN(),
    ...THUMAN_ON(false),
    BRIDDIM_TO_THULO_SYABRU,
    THULO_SYABRU_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(false, true),
    ...HELAMBU_CIRCUIT_FROM_GOSAIKUNDA(true),
    departure(c),
  ]),
  trek(
    "Langtang Valley, Tamang Heritage, Gosaikunda and Helambu Circuit Trek",
    HERO.langtangBridge,
    ["tamang", "langtang", "gosaikunda", "helambu"],
    "Syabru Besi",
    (c) => [
      ...begin(c, false),
      DRIVE_TO_SYABRU_BESI,
      ...TAMANG_TO_THUMAN(),
      ...THUMAN_ON(false),
      ...BRIDDIM_TO_KYANJIN("explore"),
      KYANJIN_RI_DAY,
      KYANJIN_TO_LAMA_HOTEL,
      LAMA_HOTEL_TO_THULO_SYABRU,
      THULO_SYABRU_TO_CHANDANBARI,
      ...TO_GOSAIKUNDA(false, true),
      ...HELAMBU_CIRCUIT_FROM_GOSAIKUNDA(true),
      departure(c),
    ],
  ),

  // Ama Yangri
  trek("Ama Yangri Trek – 5 Days", HERO.helambuFlags, ["ama-yangri"], "Timbu", (c) => [
    ...begin(c, false),
    TIMBU_TO_TARKEGHYANG,
    amaYangriDay(),
    TARKEGHYANG_TO_TIMBU_KTM,
    departure(c),
  ]),
  trek("Ama Yangri Trek – 6 Days", HERO.helambuPanorama, ["ama-yangri"], "Timbu", (c) => [
    ...begin(c, false),
    TIMBU_TO_TARKEGHYANG,
    amaYangriDay(),
    TARKEGHYANG_TO_SERMATHANG,
    DRIVE_FROM_SERMATHANG,
    departure(c),
  ]),
  trek("Ama Yangri Trek – 7 Days", HERO.helambuTrekker, ["ama-yangri"], "Timbu", (c) => [
    ...begin(c, true),
    TIMBU_TO_TARKEGHYANG,
    amaYangriDay(),
    TARKEGHYANG_TO_SERMATHANG,
    DRIVE_FROM_SERMATHANG,
    departure(c),
  ]),

  // The Ganja La
  trek("Langtang Ganja La Pass Trek – 14 Days", HERO.langtangPeaks, ["langtang", "ganja"], "Syabru Besi", (c) => [
    ...begin(c, true),
    DRIVE_TO_SYABRU_BESI,
    ...UP_THE_VALLEY("explore"),
    KYANJIN_RI_DAY,
    TSERKO_RI_DAY,
    ...OVER_THE_GANJA_LA,
    DRIVE_FROM_TARKEGHYANG,
    departure(c),
  ]),
  trek("Langtang Ganja La Pass Trek – 15 Days", HERO.helambuSnow, ["langtang", "ganja"], "Syabru Besi", (c) => [
    ...begin(c, true),
    DRIVE_TO_SYABRU_BESI,
    ...UP_THE_VALLEY("explore"),
    KYANJIN_RI_DAY,
    TSERKO_RI_DAY,
    ...OVER_THE_GANJA_LA,
    TARKEGHYANG_TO_SERMATHANG,
    DRIVE_FROM_SERMATHANG,
    departure(c),
  ]),
  trek("Langtang Ganja La Pass Trek – 16 Days", HERO.langtangRiver, ["langtang", "ganja"], "Syabru Besi", (c) => [
    ...begin(c, true),
    DRIVE_TO_SYABRU_BESI,
    ...UP_THE_VALLEY("explore"),
    KYANJIN_RI_DAY,
    TSERKO_RI_DAY,
    LANGSHISA_DAY,
    ...OVER_THE_GANJA_LA,
    TARKEGHYANG_TO_SERMATHANG,
    DRIVE_FROM_SERMATHANG,
    departure(c),
  ]),
  trek("Gosaikunda – Langtang Ganja La Trek", HERO.gosaikundaSnow, ["gosaikunda", "langtang", "ganja"], "Dhunche", (c) => [
    ...begin(c, false),
    DRIVE_TO_DHUNCHE,
    DHUNCHE_TO_CHANDANBARI,
    ...TO_GOSAIKUNDA(true, false),
    GOSAIKUNDA_TO_THULO_SYABRU,
    THULO_SYABRU_TO_LAMA_HOTEL,
    LAMA_HOTEL_TO_LANGTANG,
    langtangToKyanjin("explore"),
    KYANJIN_RI_DAY,
    ...OVER_THE_GANJA_LA,
    DRIVE_FROM_TARKEGHYANG,
    departure(c),
  ]),
];

/** Exported for the validator. */
export { KATHMANDU, TIMBU };
