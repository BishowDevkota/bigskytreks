import { PHOTO } from "../new-treks/photos";
import * as A from "../new-treks/stages";
import type { Place, Stage as AnnapurnaStage } from "../new-treks/types";
import {
  BHIMTANG,
  CHHOKANGPARO,
  CHUMLING,
  DENG,
  DHARAMSALA,
  DHARAPANI,
  GUMBA_LUNGDANG,
  JAGAT,
  KATHMANDU,
  LARKE_LA,
  LHO,
  LOKPA,
  MACHHA_KHOLA,
  MU_GOMPA,
  NAMRUNG,
  NILE,
  POKHARA_HOTEL,
  SAMAGAUN,
  SAMDO,
  TRIBHUVAN_AIRPORT,
} from "./places";

/**
 * The Manaslu family: the Manaslu Circuit, the Tsum Valley, the two together,
 * and both joined to the Annapurna Circuit at Dharapani. Every trek starts
 * with the airport pickup in Kathmandu and ends with the airport drop; the
 * Annapurna combinations finish their walking in Pokhara, spend an included
 * hotel night there and take the tourist bus back to Kathmandu.
 *
 * Each leg is written once, so every itinerary that walks it reads the same.
 * Legs whose wording depends on what comes before or after are functions.
 */

export type Kind = "manaslu" | "tsum" | "manaslu-tsum" | "manaslu-annapurna" | "manaslu-tsum-annapurna";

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
  /** Area tags carried over from the Annapurna legs (poon-hill, abc, mardi …). */
  tags?: string[];
  /** A drive from Jomsom that the Jomsom–Pokhara flight can replace. */
  jomsomFlight?: boolean;
};

export type ManasluTrek = {
  title: string;
  kind: Kind;
  stages: Stage[];
  /** Cloudinary public id of the hero, reused from an existing page. */
  heroImage: string;
  /** How an Annapurna combination finishes after Muktinath. */
  exit?: Exit;
};

const has = (k: Kind, part: "manaslu" | "tsum" | "annapurna") =>
  part === "manaslu" ? k !== "tsum" : k.includes(part);

/** "the Manaslu restricted-area permit" and friends, for the arrival and tour days. */
function permits(k: Kind): { name: string; plural: boolean } {
  if (has(k, "tsum") && has(k, "manaslu")) return { name: "Manaslu and Tsum Valley restricted-area permits", plural: true };
  if (has(k, "tsum")) return { name: "Tsum Valley restricted-area permit", plural: false };
  return { name: "Manaslu restricted-area permit", plural: false };
}

/** The hardest part of the trek, as the guide's briefing puts it. */
function crux(k: Kind): string {
  if (has(k, "annapurna")) return "the two great passes — the <strong>Larke La (5,106 m)</strong> and the <strong>Thorong La (5,416 m)</strong> —";
  if (k === "manaslu-tsum") return "the days in the Tsum Valley, the crossing of the <strong>Larke La Pass (5,106 m)</strong>";
  if (k === "tsum") return "the long walk up the Budhi Gandaki, the cold night at <strong>Mu Gompa (3,700 m)</strong>";
  return "the crossing of the <strong>Larke La Pass (5,106 m)</strong>";
}

// ---------------------------------------------------------------------------
// Kathmandu
// ---------------------------------------------------------------------------

const WELCOME =
  "Welcome to Nepal. A Big Sky Treks representative meets you at Tribhuvan International Airport in <strong>Kathmandu (1,400 m)</strong> and takes you to your hotel by private vehicle — look for the Big Sky Treks name board as you leave the arrivals hall.";

/** Day 1. With a rest day to follow, the paperwork waits for tomorrow. */
function arrival(k: Kind, restDayNext: boolean): Stage {
  const p = permits(k);
  const kit = has(k, "manaslu") ? "a down jacket, a four-season sleeping bag, microspikes" : "a down jacket, a warm sleeping bag, trekking poles";
  return {
    key: restDayNext ? "arrival-rest" : "arrival",
    title: "Arrival in Nepal and Transfer to Hotel (Kathmandu – 1,400m)",
    stay: KATHMANDU,
    walkHours: 0,
    paras: restDayNext
      ? [
          WELCOME,
          "Once you have checked in, the rest of the day is yours. Most people head out into the lanes of Thamel for a first meal or simply rest after a long flight. Tomorrow is kept free for preparation and sightseeing, so there is no need to rush anything today.",
          `In the evening your guide meets you at the hotel to go through the route, the restricted-area permits and the kit you need for ${crux(k)} and the rest of the trek. Please bring your passport and two passport photos to this briefing, as both are needed for the permits. Overnight in Kathmandu.`,
        ]
      : [
          WELCOME,
          `The drive to the trailhead leaves early tomorrow, so today is also when the paperwork comes together. The <strong>${p.name}</strong> can only be issued once you hold a Nepal visa, so we finalise ${p.plural ? "them" : "it"} on your arrival day from the passport and visa details you bring — please send us a passport scan and photo before you travel. If your flight lands late in the afternoon, or on a Saturday when government offices are closed, ask us about arriving a day earlier.`,
          `In the evening your guide holds a short briefing at the hotel: the daily stages, ${crux(k)} and a check of your kit. Anything missing — ${kit} — can be bought or hired in Thamel tonight. Overnight in Kathmandu.`,
        ],
  };
}

function kathmanduTour(k: Kind): Stage {
  const villages =
    k === "tsum" ? "the Tsum Valley" : has(k, "tsum") ? "the Tsum Valley and the upper Budhi Gandaki" : "the upper Budhi Gandaki";
  return {
    key: "kathmandu-tour",
    title: "Rest Day, Trekking Preparation and Kathmandu City Tour (Kathmandu – 1,400m)",
    stay: KATHMANDU,
    walkHours: 0,
    paras: [
      `A day to recover from the flight, finalise the paperwork and see something of the Kathmandu Valley before heading into the mountains. While your guide completes the <strong>${permits(k).name}</strong> and the conservation-area permits, you set out on a guided sightseeing tour by private vehicle.`,
      `The tour usually takes in four of the valley's UNESCO World Heritage Sites: <strong>Pashupatinath</strong>, the great Hindu temple on the Bagmati River; <strong>Boudhanath</strong>, one of the largest stupas in the world and the heart of Kathmandu's Tibetan community; <strong>Swayambhunath</strong>, the hilltop 'Monkey Temple' looking out over the city; and the palaces and temples of <strong>Kathmandu Durbar Square</strong>. Boudhanath is a fitting introduction to the Tibetan Buddhist villages of ${villages}.`,
      `Back at the hotel in the afternoon there is time for last-minute shopping in Thamel — trekking poles, gloves, snacks for ${has(k, "manaslu") ? "the pass day" : "the trail"} — and to repack. Your porter carries your main bag in the duffel we provide, and anything you won't need on the trek can stay in the hotel's storage room. An early night is a good idea, as the drive tomorrow starts early. Overnight in Kathmandu.`,
    ],
  };
}

function departure(k: Kind): Stage {
  const send = {
    manaslu:
      "The Manaslu Circuit takes you from a subtropical gorge to a 5,106 m pass and all the way around the world's eighth-highest mountain, through villages where the Tibetan border is a morning's walk away.",
    tsum: "The Tsum Valley, closed to outsiders until 2008, takes you from a subtropical gorge to the monasteries and barley fields of a hidden Tibetan Buddhist valley on the edge of Tibet.",
    "manaslu-tsum":
      "This trek has taken you into the hidden valley of Tsum to Mu Gompa, then all the way around the world's eighth-highest mountain and over the 5,106 m Larke La.",
    "manaslu-annapurna":
      "This trek has taken you around two of the great massifs of the Himalaya — Manaslu and the Annapurnas — over the Larke La and the Thorong La, from subtropical gorges to the edge of the Tibetan plateau.",
    "manaslu-tsum-annapurna":
      "This trek has taken you into the hidden valley of Tsum, around Manaslu over the Larke La and around the Annapurnas over the Thorong La — one of the longest and most varied journeys on foot in Nepal.",
  }[k];
  return {
    key: "departure",
    title: "Departure from Kathmandu (1,400m)",
    stay: null,
    endsAt: TRIBHUVAN_AIRPORT,
    walkHours: 0,
    paras: [
      "Your last day in Nepal. If your flight leaves later in the day there is time for a final walk around Thamel, some souvenir shopping — prayer flags, singing bowls and pashmina are all easy to find — or a visit to one of the heritage sites near the city.",
      "A Big Sky Treks representative collects you from your hotel and drives you to Tribhuvan International Airport by private vehicle, around three hours before your international flight.",
      `${send} We hope to welcome you back to the Himalaya soon. Safe travels.`,
    ],
  };
}

// ---------------------------------------------------------------------------
// The Budhi Gandaki: road heads and the gorge
// ---------------------------------------------------------------------------

function driveToMachhaKhola(k: Kind): Stage {
  const far = has(k, "manaslu")
    ? has(k, "tsum")
      ? "the monasteries of upper Tsum and the snow of the Larke La"
      : "the snow of the Larke La"
    : "the yak pastures of Mu Gompa";
  return {
    key: "ktm-machha-khola",
    title: "Drive from Kathmandu (1,400m) to Machha Khola (850m) (160 km, 7 Hours Drive)",
    stay: MACHHA_KHOLA,
    walkHours: 0,
    transport: "Ground transport from Kathmandu to Machha Khola",
    paras: [
      "An early start for the long drive to the trailhead. The road leaves Kathmandu along the Prithvi Highway beside the Trishuli River, then turns north at Dhading Besi and winds over the hills to <strong>Arughat</strong>, the old bazaar town on the Budhi Gandaki.",
      "Beyond Arughat the tarmac gives way to a rough track that follows the river upstream past <strong>Soti Khola</strong>, cut into the side of the gorge with waterfalls spilling across it in places. The last few hours are slow and bumpy — about 160 km and around seven hours on the road in all, longer after rain — but the terraced hillsides and villages along the way make up for it.",
      `<strong>Machha Khola (850 m)</strong>, the 'fish river', is a small village of lodges on a terrace above the Budhi Gandaki, and the walking begins here tomorrow morning. At this altitude it is warm and humid, with banana palms and rice terraces — a long way, in every sense, from ${far}. Overnight in a teahouse.`,
    ],
  };
}

/** The fastest versions take the jeep track beyond Machha Khola as far as Jagat. */
function driveToJagat(k: Kind): Stage {
  return {
    key: "ktm-jagat",
    title: "Drive from Kathmandu (1,400m) to Jagat (1,340m) (180 km, 10 Hours Drive)",
    stay: JAGAT,
    walkHours: 0,
    transport: "Jeep from Kathmandu to Jagat",
    paras: [
      "A very early start for the longest drive of the trek. The road leaves Kathmandu along the Prithvi Highway beside the Trishuli River, turns north at Dhading Besi and winds over the hills to <strong>Arughat</strong> on the Budhi Gandaki, where you change to a four-wheel-drive jeep.",
      `Beyond Arughat a rough track follows the river upstream past <strong>Soti Khola</strong> and <strong>Machha Khola</strong>, where most itineraries start walking. This one stays in the jeep for another three hours or so, past Khorlabesi and the Tatopani hot springs, to save ${k === "tsum" ? "a day in each direction" : "a day on the walk in"}. The upper track is narrow and slow, and after heavy rain or a landslide it can close: if it does, you walk the last section and your guide adjusts the following days on the trail.`,
      "After around ten hours you reach <strong>Jagat (1,340 m)</strong>, a neat village of flagstone lanes and stone houses at the entrance to the <strong>Manaslu Conservation Area</strong>. The restricted area begins here, and your guide registers the group's permits at the checkpost. Overnight in a teahouse.",
    ],
  };
}

const TREK_TO_JAGAT: Stage = {
  key: "machha-khola-jagat",
  title: "Trek from Machha Khola (850m) to Jagat (1,340m) (22 km, 8 Hrs Walk)",
  stay: JAGAT,
  walkHours: 8,
  paras: [
    "The first walking day follows the <strong>Budhi Gandaki</strong> upstream through a deep, steep-sided gorge. The trail rises and falls along the valley wall, crossing side streams and the main river on long suspension bridges, and you share it with mule trains carrying supplies to the villages higher up.",
    "After Khorlabesi the trail reaches <strong>Tatopani</strong>, where hot springs run out of the hillside beside the path — a good place to rest your feet. Beyond it the route climbs a rock staircase, crosses to Dobhan and continues past the Yaru Khola through bamboo and broadleaf forest, with waterfalls tumbling off the cliffs above.",
    "<strong>Jagat (1,340 m)</strong> is a neat village of flagstone lanes and stone houses at the entrance to the <strong>Manaslu Conservation Area</strong>. The restricted area begins here, and your guide registers the group's permits at the checkpost. At about 22 km and eight hours it is a full first day, so take it steadily. Overnight in a teahouse.",
  ],
};

const TREK_TO_DENG: Stage = {
  key: "jagat-deng",
  title: "Trek from Jagat (1,340m) to Deng (1,860m) (21 km, 8 Hrs Walk)",
  stay: DENG,
  walkHours: 8,
  paras: [
    "From Jagat the trail climbs to Salleri and contours along the hillside to Sirdibas, where the first prayer flags and mani walls hint at the Buddhist culture ahead. It continues to <strong>Philim</strong>, a large Gurung village surrounded by terraces of millet and maize.",
    "Past Ekle Bhatti the valley closes into a dramatic gorge, and near <strong>Lokpa</strong> the trail to the Tsum Valley branches off. The circuit carries on up the main valley, crossing and re-crossing the Budhi Gandaki on suspension bridges through bamboo forest where grey langur monkeys are often seen.",
    "<strong>Deng (1,860 m)</strong> is a small, quiet settlement deep in the gorge. Above it the villages belong to people of Tibetan heritage, and from here on the houses, chortens and mani walls become steadily more Tibetan in style. After two long days, an early night is welcome. Overnight in a teahouse.",
  ],
};

// ---------------------------------------------------------------------------
// The Tsum Valley
// ---------------------------------------------------------------------------

const TREK_TO_LOKPA: Stage = {
  key: "jagat-lokpa",
  title: "Trek from Jagat (1,340m) to Lokpa (2,240m) (15 km, 7 Hrs Walk)",
  stay: LOKPA,
  walkHours: 7,
  paras: [
    "From Jagat the trail climbs to Salleri and contours along the hillside to Sirdibas, where the first prayer flags and mani walls hint at the Buddhist culture ahead. It continues to <strong>Philim (1,570 m)</strong>, a large Gurung village surrounded by terraces of millet and maize, and on through Chisopani to <strong>Ekle Bhatti</strong>.",
    "Beyond Ekle Bhatti the valley closes into a gorge, and a little further on the trail divides at a signpost: the Manaslu Circuit carries on up the Budhi Gandaki, and the path to the Tsum Valley turns east and climbs steeply through pine forest above the gorge of the <strong>Siyar Khola</strong>, the river that drains the valley.",
    "<strong>Lokpa (2,240 m)</strong> is the first village of Tsum — a handful of lodges on a shelf high above the river, with the first snow peaks showing at the head of the valley. The Tsum Valley was only opened to trekkers in 2008 and sees a fraction of the traffic on the circuit, so from here on the trail is quiet. Overnight in a teahouse.",
  ],
};

const TREK_TO_CHUMLING: Stage = {
  key: "lokpa-chumling",
  title: "Trek from Lokpa (2,240m) to Chumling (2,386m) (9 km, 5 Hrs Walk)",
  stay: CHUMLING,
  walkHours: 5,
  paras: [
    "The trail drops steeply from Lokpa into the side valley of the <strong>Lungwa Khola</strong>, then zigzags back up through dense forest of pine and rhododendron on a narrow path high above the Siyar Khola gorge — one of the steepest sections of the lower valley, so take your time.",
    "After the climb the trail eases through the small settlement of Gumlung and descends to a suspension bridge over the Siyar Khola. On the far side you walk up through fields of maize and potatoes to the village.",
    "<strong>Chumling (2,386 m)</strong> is the main village of lower Tsum: stone houses with wooden balconies, kani gates and chortens at either end, and an old gompa above the fields. You arrive in the early afternoon, with time to visit the gompa and wander the lanes. Overnight in a teahouse.",
  ],
};

const TREK_TO_CHHOKANGPARO: Stage = {
  key: "chumling-chhokangparo",
  title: "Trek from Chumling (2,386m) to Chhokangparo (3,010m) (11 km, 6 Hrs Walk)",
  stay: CHHOKANGPARO,
  walkHours: 6,
  paras: [
    "You cross back over the Siyar Khola and follow the trail upstream through the hamlets of Tanju and Konzer, past water-driven prayer wheels and long mani walls, to <strong>Rainjam</strong>. The valley here is narrow and wooded, with waterfalls dropping from the cliffs.",
    "Above Rainjam the trail climbs steadily past the Serpu Khola to <strong>Gho</strong> and the lodges at Domje, and the valley gradually opens out, with the snow peaks of the <strong>Ganesh Himal</strong> range rising to the south-east.",
    "<strong>Chhokangparo (3,010 m)</strong> — the twin villages of Chhokang and Paro — spreads across a broad terrace of barley and buckwheat fields at the start of upper Tsum, a cluster of flat-roofed stone houses, chortens and kani gates. This is the first night above 3,000 m, so walk slowly in the afternoon and drink plenty. Overnight in a teahouse.",
  ],
};

const TREK_TO_NILE: Stage = {
  key: "chhokangparo-nile",
  title: "Trek from Chhokangparo (3,010m) to Nile (3,361m) via Milarepa's Cave (12 km, 6 Hrs Walk)",
  stay: NILE,
  walkHours: 6,
  paras: [
    "A gentle day up the widest part of the valley, through some of the most traditional villages in Nepal. The trail passes the long mani walls and the monastery at <strong>Lamagaon</strong>, with <strong>Rachen Gompa</strong>, the great nunnery of Tsum, across the river — you visit it on the way back down.",
    "Above Lamagaon a short side trail climbs to <strong>Milarepa's Cave (Piren Phu)</strong>, where the eleventh-century Tibetan poet and saint Milarepa is said to have meditated. A small gompa is built against the rock, and pilgrims point out what they believe is his footprint. Remove your shoes and ask before taking photographs inside.",
    "The trail continues past Phurbe and Pangdun, with their big prayer wheels, and crosses the Siyar Khola to <strong>Chhule</strong> and <strong>Nile (3,361 m)</strong>, two villages facing each other across the river near the head of the valley. Life here follows the seasons of barley, potatoes and yaks. Overnight in a teahouse.",
  ],
};

const TREK_TO_MU_GOMPA: Stage = {
  key: "nile-mu-gompa",
  title: "Trek from Nile (3,361m) to Mu Gompa (3,700m) (6 km, 3 Hrs Walk)",
  stay: MU_GOMPA,
  walkHours: 3,
  paras: [
    "A short climb to the end of the trail. Beyond Nile the last trees are left behind, and the path rises gently through open country of juniper scrub and yak pasture, with the Tibetan border only a few kilometres to the north.",
    "<strong>Mu Gompa (3,700 m)</strong>, the largest monastery in the Tsum Valley, stands on a ridge at the head of the valley — whitewashed buildings, prayer flags and chortens with snow peaks on every side. You arrive by late morning, with the afternoon to visit the prayer hall, walk over to the older <strong>Dhephu Doma Gompa</strong> on the hillside nearby, and watch the light change on the mountains.",
    "This is the highest night of the trek and very cold after dark, so wear every layer you have. Rooms are simple, in the monastery guesthouse or a lodge beside it. Please dress modestly in the monastery, walk around chortens clockwise and ask before photographing monks. Overnight at Mu Gompa.",
  ],
};

const MU_GOMPA_TO_CHHOKANGPARO: Stage = {
  key: "mu-gompa-chhokangparo",
  title: "Trek from Mu Gompa (3,700m) to Chhokangparo (3,010m) via Rachen Gompa (17 km, 6 Hrs Walk)",
  stay: CHHOKANGPARO,
  walkHours: 6,
  paras: [
    "Step outside early for sunrise over the head of the valley, then begin the walk back down. The trail retraces your steps past Nile and Chhule, and the valley looks quite different in this direction, with the Ganesh Himal ahead of you.",
    "Below Phurbe you cross the river to <strong>Rachen Gompa (3,240 m)</strong>, the largest nunnery in Tsum, home to a community of nuns. Visitors are welcome to see the main prayer hall with its painted walls; leave your shoes at the door, and a small donation is appreciated.",
    "From Rachen it is an easy walk on down through Lamagaon to <strong>Chhokangparo (3,010 m)</strong>, around six hours from Mu Gompa in all, much of it downhill. Overnight in a teahouse.",
  ],
};

const CHHOKANGPARO_TO_LOKPA: Stage = {
  key: "chhokangparo-lokpa",
  title: "Trek from Chhokangparo (3,010m) to Lokpa (2,240m) via Chumling (20 km, 7 Hrs Walk)",
  stay: LOKPA,
  walkHours: 7,
  paras: [
    "A long day down the valley, the way you came up. The trail descends from the barley terraces of Chhokangparo past Gho and Domje to Rainjam and the hamlets above the river, losing height steadily as the forest closes in again.",
    "You stop for lunch at <strong>Chumling</strong>, then cross the Siyar Khola and walk back through Gumlung to the side valley of the <strong>Lungwa Khola</strong> — a steep descent and an equally steep climb out, the last real effort of the day.",
    "<strong>Lokpa (2,240 m)</strong> is reached after around seven hours. The air is warmer here, and it is a good evening to thank your crew for the days in upper Tsum. Overnight in a teahouse.",
  ],
};

const CHHOKANGPARO_TO_GUMBA_LUNGDANG: Stage = {
  key: "chhokangparo-lungdang",
  title: "Trek from Chhokangparo (3,010m) to Gumba Lungdang (3,200m) via Domje (11 km, 6 Hrs Walk)",
  stay: GUMBA_LUNGDANG,
  walkHours: 6,
  paras: [
    "Instead of walking straight down the valley, this itinerary turns into a side valley beneath the Ganesh Himal. You descend from Chhokangparo past Gho to <strong>Domje</strong> and cross the Siyar Khola.",
    "From the river a steep trail climbs for around three hours through forest of pine, fir and rhododendron, gaining some 700 m, to <strong>Gumba Lungdang (3,200 m)</strong>, a small nunnery perched on a ridge with the snow peaks of the <strong>Ganesh Himal</strong> range directly in front of it.",
    "The nunnery is home to a community of nuns, and if you arrive in time you may be able to sit quietly at the back of the evening prayers. The views at sunset and sunrise are among the finest of the trek. Rooms are simple, in the nunnery's guesthouse. Overnight at Gumba Lungdang.",
  ],
};

const GUMBA_LUNGDANG_TO_LOKPA: Stage = {
  key: "lungdang-lokpa",
  title: "Trek from Gumba Lungdang (3,200m) to Lokpa (2,240m) (20 km, 7 Hrs Walk)",
  stay: LOKPA,
  walkHours: 7,
  paras: [
    "Be up for sunrise on the <strong>Ganesh Himal</strong> from the ridge in front of the nunnery, then begin a long descent. The trail drops steeply back through the forest to the Siyar Khola at Domje.",
    "From Domje you follow the main valley down past Rainjam to <strong>Chumling</strong> for lunch, then cross the river and walk through Gumlung to the side valley of the <strong>Lungwa Khola</strong>, with its steep descent and climb.",
    "<strong>Lokpa (2,240 m)</strong> is reached after around seven hours, most of it downhill — a long day, but a satisfying last look at the Tsum Valley. Overnight in a teahouse.",
  ],
};

const LOKPA_TO_JAGAT: Stage = {
  key: "lokpa-jagat",
  title: "Trek from Lokpa (2,240m) to Jagat (1,340m) (15 km, 6 Hrs Walk)",
  stay: JAGAT,
  walkHours: 6,
  paras: [
    "Leaving the Tsum Valley behind, you descend through pine forest from Lokpa to the junction with the main Budhi Gandaki trail, and turn south down the gorge you walked up a week ago.",
    "The trail passes Ekle Bhatti and Chisopani and climbs gently to <strong>Philim (1,570 m)</strong>, where you can stop for lunch among the millet terraces, then contours on past Sirdibas and Salleri above the river.",
    "<strong>Jagat (1,340 m)</strong> is reached after around six hours. Your guide checks the group out of the restricted area at the checkpost. Overnight in a teahouse.",
  ],
};

const LOKPA_TO_DENG: Stage = {
  key: "lokpa-deng",
  title: "Trek from Lokpa (2,240m) to Deng (1,860m) (12 km, 5 Hrs Walk)",
  stay: DENG,
  walkHours: 5,
  paras: [
    "Today you leave the Tsum Valley and join the Manaslu Circuit. The trail descends through pine forest from Lokpa to the junction above the Budhi Gandaki and crosses the river on a suspension bridge to the main circuit trail.",
    "Heading north, the path climbs and drops along the steep valley wall through bamboo forest, where grey langur monkeys are often seen, past <strong>Pewa</strong> and its lodges, crossing and re-crossing the river on long suspension bridges.",
    "<strong>Deng (1,860 m)</strong> is a small, quiet settlement deep in the gorge, reached in around five hours. Above it the villages belong to people of Tibetan heritage, and the walk around Manaslu begins in earnest tomorrow. After the long days in Tsum, the short afternoon is welcome. Overnight in a teahouse.",
  ],
};

const JAGAT_TO_MACHHA_KHOLA: Stage = {
  key: "jagat-machha-khola",
  title: "Trek from Jagat (1,340m) to Machha Khola (850m) (22 km, 7 Hrs Walk)",
  stay: MACHHA_KHOLA,
  walkHours: 7,
  paras: [
    "The last walking day follows the <strong>Budhi Gandaki</strong> back down the gorge. The trail drops from Jagat past the Yaru Khola to Dobhan, then down the rock staircase to <strong>Tatopani</strong> — stop for a soak in the hot springs beside the path.",
    "Beyond Tatopani the trail rises and falls along the valley wall to Khorlabesi, crossing side streams and the main river on long suspension bridges, with banana palms and rice terraces returning as you lose height.",
    "<strong>Machha Khola (850 m)</strong> is reached after around seven hours. Tonight is the last night on the trail, and a good time to thank your guide and porters. Overnight in a teahouse.",
  ],
};

const DRIVE_FROM_MACHHA_KHOLA: Stage = {
  key: "machha-khola-ktm",
  title: "Drive from Machha Khola (850m) to Kathmandu (1,400m) (160 km, 7 Hours Drive)",
  stay: KATHMANDU,
  walkHours: 0,
  transport: "Ground transport from Machha Khola to Kathmandu",
  paras: [
    "An early start for the drive back to the capital. The rough track follows the Budhi Gandaki downstream past Soti Khola to <strong>Arughat</strong>, where the sealed road begins, then climbs over the hills to Dhading Besi and joins the Prithvi Highway beside the Trishuli River.",
    "The whole journey takes around seven hours with stops, and longer after rain on the track or in heavy traffic on the way into the city.",
    "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel for a long hot shower. In the evening we celebrate the end of the trek together over a farewell dinner of Nepali food. Overnight in Kathmandu.",
  ],
};

const DRIVE_FROM_JAGAT: Stage = {
  key: "jagat-ktm",
  title: "Drive from Jagat (1,340m) to Kathmandu (1,400m) (180 km, 10 Hours Drive)",
  stay: KATHMANDU,
  walkHours: 0,
  transport: "Jeep from Jagat to Kathmandu",
  paras: [
    "A very early start for the long drive back to the capital. The jeep follows the narrow track down the Budhi Gandaki past Tatopani, Khorlabesi, Machha Khola and Soti Khola to <strong>Arughat</strong>, where the sealed road begins.",
    "From Arughat the road climbs over the hills to Dhading Besi and joins the Prithvi Highway beside the Trishuli River. The whole journey takes around ten hours with stops, and longer after rain on the track or in heavy traffic coming into the city.",
    "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel for a long hot shower. In the evening we celebrate the end of the trek together over a farewell dinner of Nepali food. Overnight in Kathmandu.",
  ],
};

// ---------------------------------------------------------------------------
// Around Manaslu: Namrung to the Larke La and Dharapani
// ---------------------------------------------------------------------------

function trekToNamrung(afterTsum: boolean): Stage {
  return {
    key: "deng-namrung",
    title: "Trek from Deng (1,860m) to Namrung (2,630m) (20 km, 8 Hrs Walk)",
    stay: NAMRUNG,
    walkHours: 8,
    paras: [
      "The trail crosses the Budhi Gandaki and climbs to Rana and <strong>Bihi Phedi</strong>, then continues through forest and small settlements to Ghap. Along this stretch the mani walls grow longer and more elaborate, some carved with images of Buddhist deities; local custom is to pass them with the wall on your right.",
      "Above Ghap the forest changes from subtropical to temperate — pine, fir and rhododendron — and the air turns cooler with every hour. The final section climbs steeply on a stone trail through the trees to <strong>Namrung (2,630 m)</strong>, which has a good choice of lodges.",
      afterTsum
        ? "Namrung has a permit checkpost, and from the village the first big peaks of the circuit come into view: <strong>Siringi Himal</strong>, <strong>Ganesh Himal</strong> and <strong>Himal Chuli</strong>. From here the trail climbs into Nubri, the Tibetan Buddhist villages of the upper Budhi Gandaki beneath Manaslu itself. Overnight in a teahouse."
        : "Namrung has a permit checkpost, and from the village the first big peaks come into view: <strong>Siringi Himal</strong>, <strong>Ganesh Himal</strong> and <strong>Himal Chuli</strong>. After three long days through the gorge, the trek now changes pace, with shorter days to let your body adjust to the altitude. Overnight in a teahouse.",
    ],
  };
}

const TREK_TO_LHO: Stage = {
  key: "namrung-lho",
  title: "Trek from Namrung (2,630m) to Lho (3,180m) (11 km, 4 Hrs Walk)",
  stay: LHO,
  walkHours: 4,
  paras: [
    "A shorter day that gives your body time to adjust to the altitude. Above Namrung the trail passes through Banjam and <strong>Lihi</strong>, a village of stone houses and barley fields with large chortens at either end, and on through Sho, with <strong>Himal Chuli</strong> and <strong>Ngadi Chuli</strong> rising to the south.",
    "Arriving at <strong>Lho (3,180 m)</strong> around midday leaves the afternoon free to climb to <strong>Ribung Gompa</strong>, the monastery on the hill above the village. From its courtyard <strong>Manaslu (8,163 m)</strong>, the eighth-highest mountain in the world, fills the head of the valley — the classic view of the trek, at its best in the late afternoon and early morning.",
    "Lho is a traditional mountain village where daily life still revolves around barley, potatoes and yaks. Walking up to the gompa in the afternoon and coming back down to sleep is also good acclimatisation for the days ahead. Overnight in a teahouse.",
  ],
};

function lhoToSamagaun(acclimatisationNext: boolean): Stage {
  return {
    key: "lho-samagaun",
    title: "Trek from Lho (3,180m) to Samagaun (3,500m) (9 km, 4 Hrs Walk)",
    stay: SAMAGAUN,
    walkHours: 4,
    paras: [
      "Another short day, gaining just over 300 m. The trail climbs gently from Lho through pine forest to <strong>Shyala</strong>, a village in an open valley ringed by peaks, with Manaslu ahead and Himal Chuli and Ngadi Chuli to the south.",
      "From Shyala it is an easy walk across pastures and potato fields to <strong>Samagaun (3,500 m)</strong>, the largest village in the upper valley. Sama, as it is also called, is a Tibetan Buddhist village of flat-roofed stone houses, prayer wheels and yaks in the lanes, with long mani walls and the chortens of its gompa above.",
      acclimatisationNext
        ? "You arrive by lunchtime, with the afternoon free to explore the village or visit the gompa. From here on the nights are cold, and a warm sleeping bag and down jacket come into their own. Tomorrow is spent here acclimatising. Overnight in a teahouse."
        : "You arrive by lunchtime. In the afternoon walk up toward <strong>Birendra Lake</strong>, the milky glacial lake below the Manaslu Glacier, about an hour away — climbing a little higher in the day and sleeping lower helps your acclimatisation. The days in the Tsum Valley, with a night at Mu Gompa (3,700 m), have already given your body time at altitude, so tomorrow you carry on to Samdo. Overnight in a teahouse.",
    ],
  };
}

/** Only on the fastest Manaslu and Tsum itinerary, where the Tsum Valley does the acclimatising. */
const NAMRUNG_TO_SAMAGAUN: Stage = {
  key: "namrung-samagaun",
  title: "Trek from Namrung (2,630m) to Samagaun (3,500m) (19 km, 8 Hrs Walk)",
  stay: SAMAGAUN,
  walkHours: 8,
  paras: [
    "This itinerary joins two stages into one long day, climbing almost 900 m from Namrung to Samagaun. The trail passes through Banjam and <strong>Lihi</strong>, a village of stone houses and barley fields with large chortens at either end, and on through Sho to <strong>Lho (3,180 m)</strong>, the natural stop for lunch.",
    "Lho's <strong>Ribung Gompa</strong> stands on a hill above the village with the classic head-on view of <strong>Manaslu (8,163 m)</strong>, the eighth-highest mountain in the world. After lunch the trail climbs on through pine forest to <strong>Shyala</strong>, an open valley ringed by Manaslu, Himal Chuli and Ngadi Chuli, then crosses pastures to Samagaun.",
    "<strong>Samagaun (3,500 m)</strong> is the largest village in the upper valley: flat-roofed stone houses, prayer wheels and yaks in the lanes, and a gompa above. At around 19 km and eight hours this is a long day to a new altitude, so walk slowly, drink plenty and tell your guide about any headache. There is no rest day here — your time in the Tsum Valley, with a night at Mu Gompa (3,700 m), has done that job — and tomorrow is a short day to Samdo. Overnight in a teahouse.",
  ],
};

const ACCLIMATISATION_SAMAGAUN: Stage = {
  key: "samagaun-acclimatisation",
  title: "Acclimatization Day at Samagaun (3,500m)",
  stay: SAMAGAUN,
  walkHours: 0,
  paras: [
    "A full day at Samagaun to let your body adjust before going higher. The rule is to climb high during the day and come back down to sleep, and there are several good hikes from the village; your guide chooses one to suit the group and the weather.",
    "The most popular is the walk to <strong>Birendra Lake</strong>, a milky turquoise glacial lake at the foot of the Manaslu Glacier, about an hour from the village. A longer option climbs to <strong>Pungyen Gompa (about 4,000 m)</strong>, a monastery beneath Manaslu and the Pungyen Glacier, roughly three hours up. Strong, well-acclimatised groups can go on toward <strong>Manaslu Base Camp (4,800 m)</strong>, a long, steep day of six to eight hours.",
    "Back in Samagaun there is time to visit the village gompa, watch daily life in the lanes and rest. In the evening your guide checks everyone's oxygen saturation and pulse with a pulse oximeter, as on every night from here to the pass. Overnight in a teahouse.",
  ],
};

function trekToSamdo(acclimatisationNext: boolean): Stage {
  return {
    key: "samagaun-samdo",
    title: "Trek from Samagaun (3,500m) to Samdo (3,860m) (9 km, 4 Hrs Walk)",
    stay: SAMDO,
    walkHours: 4,
    paras: [
      "A short day by design — from here the itinerary gains height slowly. The trail follows the Budhi Gandaki north up a broad, treeless valley of juniper scrub, stone-walled fields and yak pastures, with long mani walls beside the old trade route to Tibet.",
      "Crossing the river on a wooden bridge, you make the final short climb to <strong>Samdo (3,860 m)</strong>, the last permanent village before the pass. Samdo was settled by families from across the Tibetan border, only a few hours' walk to the north, and its people still graze their yaks on the high pastures toward the frontier.",
      acclimatisationNext
        ? "You arrive by lunchtime, with the afternoon free to rest and walk around the village. Tomorrow is a second acclimatisation day here, so there is no need to go far today. Overnight in a teahouse."
        : "You arrive by lunchtime. In the afternoon a short walk up the hillside above the village gives a fine view back down the valley to Manaslu and helps your acclimatisation for the climb to Dharamsala tomorrow. Overnight in a teahouse.",
    ],
  };
}

const ACCLIMATISATION_SAMDO: Stage = {
  key: "samdo-acclimatisation",
  title: "Acclimatization Day at Samdo (3,860m)",
  stay: SAMDO,
  walkHours: 0,
  paras: [
    "A second acclimatisation day, and the main difference between this itinerary and the shorter ones. A night more at 3,860 m before Dharamsala makes the pass day noticeably easier, and gives a spare day in hand if the weather on the Larke La needs waiting out.",
    "As at Samagaun, the idea is to climb high and come back down to sleep. Your guide takes the group up the hillside above the village for a view down the valley to Manaslu and across the peaks around the head of the valley; strong walkers can carry on up the valley of the old salt-trading route that leads north toward the Tibetan border.",
    "The afternoon is for resting, drinking plenty and watching the yak herders bring their animals in from the pastures. Your guide checks everyone's oxygen saturation in the evening as usual. Overnight in a teahouse.",
  ],
};

const TREK_TO_DHARAMSALA: Stage = {
  key: "samdo-dharamsala",
  title: "Trek from Samdo (3,860m) to Dharamsala (4,480m) (8 km, 4 Hrs Walk)",
  stay: DHARAMSALA,
  walkHours: 4,
  paras: [
    "A short but high day, gaining about 600 m. The trail drops to cross the Budhi Gandaki, passes the site of <strong>Larke Bazaar</strong>, once a seasonal market for trade with Tibet, and then climbs steadily up the side valley of the Larke Khola toward the pass.",
    "Above the last scrub the landscape turns stark: scree, moraine and patches of alpine grass, with the Larke Glacier and its peaks ahead. Walk slowly and drink plenty — this is the highest you have been on the trek so far.",
    "<strong>Dharamsala (4,480 m)</strong>, also called Larke Phedi, is a small cluster of basic lodges in a bare bowl below the pass. Rooms are simple, the dining room is the only warm place and the night is well below freezing. Eat well, drink plenty and get to bed early: tomorrow starts at around 4 a.m. Overnight in a teahouse.",
  ],
};

const LARKE_LA_CROSSING: Stage = {
  key: "larke-la",
  title: "Trek from Dharamsala (4,480m) to Bhimtang (3,720m) via Larke La Pass (5,106m) (24 km, 10 Hrs Walk)",
  stay: BHIMTANG,
  walkHours: 10,
  highPoint: LARKE_LA,
  paras: [
    "The big day of the trek. You leave by headlamp at around 4 a.m., because the wind on the pass picks up later in the morning and cloud often closes in after midday. The climb is long rather than steep, up the moraine beside the Larke Glacier and over a series of false summits, with frozen pools beside the trail and sunrise lighting the peaks around you.",
    "The <strong>Larke La Pass (5,106 m)</strong> is a broad saddle draped in prayer flags, and the view west is one of the great panoramas of the Nepal Himalaya: <strong>Himlung Himal</strong>, <strong>Cheo Himal</strong>, <strong>Kang Guru</strong> and <strong>Annapurna II</strong>. After photos and a hot drink the descent begins — steep and loose at first over scree and moraine that can be icy in the morning, so trekking poles and care are essential.",
    "Lower down the trail eases across grassy moraine and meadows to <strong>Bhimtang (3,720 m)</strong>, a cluster of lodges on a wide valley floor beneath the Ponkar Glacier, with Manaslu and Himlung Himal rising above it. At about 24 km and ten hours it is the longest day of the trek, and the most rewarding. Overnight in a teahouse.",
  ],
};

function trekToDharapani(annapurnaNext: boolean): Stage {
  return {
    key: "bhimtang-dharapani",
    title: "Trek from Bhimtang (3,720m) to Dharapani (1,860m) (25 km, 10 Hrs Walk)",
    stay: DHARAPANI,
    walkHours: 10,
    paras: [
      "Step outside early for the view from Bhimtang at sunrise, with Manaslu, Himlung Himal and the Ponkar Glacier in the first light. Then comes a long descent of almost 1,900 m into the Marsyangdi valley, following the Dudh Khola down through pine, oak and rhododendron forest — the first real forest for days.",
      "The trail passes the summer pastures of Hampuk and Yak Kharka and the villages of Karche and Gho, then reaches <strong>Tilije</strong>, with its fields of barley and buckwheat. As you lose height the air grows warmer and the villages less Tibetan in style. At Thonje you cross the Marsyangdi and join the Annapurna Circuit trail.",
      `<strong>Dharapani (1,860 m)</strong> is a stone village where the Manaslu and Annapurna trails meet. At around 25 km and ten hours it is another long day, but mostly downhill, and a hot shower at a lower altitude feels well earned. ${
        annapurnaNext
          ? "Tomorrow you turn west up the Marsyangdi on the Annapurna Circuit, toward Manang and the second great pass of the trek."
          : "Tonight is the last night in the mountains."
      } Overnight in a teahouse.`,
    ],
  };
}

const DRIVE_FROM_DHARAPANI: Stage = {
  key: "dharapani-ktm",
  title: "Drive from Dharapani (1,860m) to Besisahar (760m) and Kathmandu (1,400m)",
  stay: KATHMANDU,
  walkHours: 0,
  transport: "Jeep from Dharapani to Besisahar and onward transport to Kathmandu",
  paras: [
    "A long day on the road back to the capital. A jeep takes you down the rough track along the Marsyangdi through Tal, Chamje and Syange to <strong>Besisahar (760 m)</strong>, the district town of Lamjung, where the sealed road begins. This first part is slow and bumpy, cut into the gorge wall with waterfalls along the way.",
    "From Besisahar you continue by road along the Marsyangdi and then the Trishuli toward Kathmandu. The whole journey takes around nine to ten hours with stops, and longer if traffic is heavy on the way into the city.",
    "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel for a long hot shower. In the evening we celebrate the end of the trek together over a farewell dinner of Nepali food. Overnight in Kathmandu.",
  ],
};

// ---------------------------------------------------------------------------
// The Annapurna side, from the Annapurna family's own legs
// ---------------------------------------------------------------------------

/** Distance and time for each Annapurna leg, in the "(22 km, 8 Hrs Walk)" style of the Manaslu titles. */
const ANNAPURNA_DISTANCE: Record<string, [km: number, hours: number, mode: "walk" | "drive"]> = {
  "dharapani-chame": [16, 6, "walk"],
  "chame-pisang": [15, 6, "walk"],
  "pisang-manang": [18, 7, "walk"],
  "manang-yak": [10, 4, "walk"],
  "yak-phedi": [7, 4, "walk"],
  "thorong-la": [16, 9, "walk"],
  "muk-jomsom": [20, 6, "walk"],
  "jom-pokhara": [160, 9, "drive"],
  "muk-tatopani": [95, 6, "drive"],
  "muk-pokhara-rest": [185, 10, "drive"],
  "tat-ghorepani": [17, 8, "walk"],
  "ph-tik-pokhara": [13, 5, "walk"],
  "ph-tadapani": [13, 6, "walk"],
  "tad-ghandruk": [6, 3, "walk"],
  "ghan-pokhara": [60, 3, "drive"],
  "tad-landruk": [13, 6, "walk"],
  "landruk-aus": [11, 5, "walk"],
  "aus-pokhara": [6, 2, "walk"],
  "pok-chhomrong": [9, 5, "walk"],
  "chh-bamboo": [9, 5, "walk"],
  "bam-deurali": [10, 5, "walk"],
  "deu-abc": [7, 5, "walk"],
  "abc-bamboo": [14, 7, "walk"],
  "bam-jhinu": [11, 5, "walk"],
  "jhinu-pokhara": [5, 2, "walk"],
  "pok-pitam": [6, 4, "walk"],
  "pitam-forest": [7, 4, "walk"],
  "forest-low": [5, 4, "walk"],
  "low-high": [5, 4, "walk"],
  "high-vp-low": [12, 7, "walk"],
  "low-sid-pokhara": [9, 4, "walk"],
  "pitam-low": [12, 6, "walk"],
  "high-bc-low": [17, 9, "walk"],
  "low-landruk": [12, 6, "walk"],
  "landruk-chhomrong": [13, 6, "walk"],
  "chh-dovan": [13, 6, "walk"],
  "dovan-abc": [12, 7, "walk"],
  "bam-jhinu-pokhara": [11, 6, "walk"],
};

type Rewrite = { title?: string; paras?: (paras: string[]) => string[] };

/** An Annapurna leg in the Manaslu style: "(2,670m)" in the title, plus distance and time. */
function annapurna(a: AnnapurnaStage, rewrite: Rewrite = {}): Stage {
  const d = ANNAPURNA_DISTANCE[a.key];
  if (!d) throw new Error(`no distance for the Annapurna leg "${a.key}"`);
  const [km, hours, mode] = d;
  const base = rewrite.title ?? a.title.replace(/ m\)/g, "m)");
  return {
    key: a.key,
    title: `${base} (${km} km, ${hours} ${mode === "walk" ? "Hrs Walk" : "Hours Drive"})`,
    stay: a.stay,
    walkHours: mode === "walk" ? hours : 0,
    paras: rewrite.paras ? rewrite.paras(a.paras) : a.paras,
    transport: a.transport,
    highPoint: a.highPoint,
    tags: a.tags,
    jomsomFlight: a.jomsomFlight,
  };
}

const POKHARA_CLOSE =
  "Overnight in a Lakeside hotel in Pokhara, included with breakfast. The walking is over: the rest of the day is for a long shower, a stroll along Phewa Lake and a celebratory meal by the water, before the return to Kathmandu tomorrow.";

/**
 * A leg that ends the walking in Pokhara. The Annapurna packages end on
 * arrival there; here the night is an included hotel night, so the closing
 * paragraph is replaced.
 */
function finishInPokhara(a: AnnapurnaStage, rewrite: Rewrite = {}): Stage {
  const last = a.paras.at(-1) ?? "";
  if (!last.startsWith("This is where the trek ends")) throw new Error(`"${a.key}" does not end the trek in Pokhara`);
  const s = annapurna(a, rewrite);
  return { ...s, key: `${a.key}-end`, stay: POKHARA_HOTEL, paras: [...s.paras.slice(0, -1), POKHARA_CLOSE] };
}

const swap = (i: number, text: string) => (paras: string[]) => paras.map((t, n) => (n === i ? text : t));

const DHARAPANI_TO_CHAME = annapurna(A.dharapaniChame, {
  paras: swap(
    0,
    "Your first day on the Annapurna Circuit, through some of the most beautiful forest in the Marsyangdi valley. The trail follows the river west on the old path, which keeps mostly to the opposite bank from the road.",
  ),
});

const MANANG_TO_YAK_KHARKA = annapurna(A.manangYak, {
  paras: swap(
    0,
    "A short day by design. You slept higher than this at Dharamsala before the Larke La, but after several nights lower down the valleys your body still needs the climb toward the second pass to be gradual.",
  ),
});

const MUKTINATH_TO_TATOPANI = annapurna(A.mukTatopani, {
  paras: (paras) => paras.map((t) => t.replace("crossed the Thorong La two days ago", "crossed the Thorong La yesterday")),
});

/** Dharapani to Muktinath over the Thorong La. Manang needs no rest day: the Larke La has done the acclimatising. */
const ANNAPURNA_CIRCUIT = [
  DHARAPANI_TO_CHAME,
  annapurna(A.chamePisang),
  annapurna(A.pisangManang),
  MANANG_TO_YAK_KHARKA,
  annapurna(A.yakPhedi),
  annapurna(A.thorongLa),
];

const POKHARA_TO_KATHMANDU: Stage = {
  key: "pokhara-ktm",
  title: "Drive from Pokhara (822m) to Kathmandu (1,400m) (200 km, 7 Hours Drive)",
  stay: KATHMANDU,
  walkHours: 0,
  transport: "Tourist bus from Pokhara to Kathmandu",
  paras: [
    "A morning tourist bus takes you back to the capital. The Prithvi Highway winds east through the middle hills to Mugling, where the Marsyangdi joins the Trishuli, then follows the Trishuli upstream past rafting beaches and roadside restaurants before climbing over the rim of the Kathmandu Valley.",
    "The journey takes around seven hours with stops, and longer if traffic is heavy coming into the city. If you would rather fly, the 25-minute flight from Pokhara is available as an add-on.",
    "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel, and in the evening we celebrate the end of the trek together over a farewell dinner of Nepali food. Overnight in Kathmandu.",
  ],
};

/** How each Annapurna combination finishes after Muktinath, as far as Pokhara. */
const EXITS = {
  muktinath: [annapurna(A.mukJomsom), finishInPokhara(A.jomPokhara(true))],
  poonHill: [MUKTINATH_TO_TATOPANI, annapurna(A.tatGhorepani), finishInPokhara(A.phTikPokhara(true))],
  ghandruk: [
    MUKTINATH_TO_TATOPANI,
    annapurna(A.tatGhorepani),
    annapurna(A.phTadapani),
    annapurna(A.tadGhandruk),
    finishInPokhara(A.ghanPokhara),
  ],
  australianCamp: [
    MUKTINATH_TO_TATOPANI,
    annapurna(A.tatGhorepani),
    annapurna(A.phTadapani),
    annapurna(A.tadLandruk),
    annapurna(A.landrukAus),
    finishInPokhara(A.ausPokhara, {
      title: "Trek from Australian Camp (2,060m) to Dhampus (1,650m) and Phedi (1,130m), Drive to Pokhara (822m)",
    }),
  ],
  abc: [
    annapurna(A.mukPokhara(false)),
    annapurna(A.pokChhomrong),
    annapurna(A.chhBamboo),
    annapurna(A.bamDeurali),
    annapurna(A.deuABC),
    annapurna(A.abcBamboo),
    annapurna(A.bamJhinu),
    finishInPokhara(A.jhinuPokhara),
  ],
  mardi: [
    annapurna(A.mukPokhara(false)),
    annapurna(A.pokPitam),
    annapurna(A.pitamForest),
    annapurna(A.forestLow),
    annapurna(A.lowHigh),
    annapurna(A.highVpLow),
    finishInPokhara(A.lowSidPokhara),
  ],
  /** Our classic ten-day Mardi Himal and ABC loop from Pokhara, after a hotel night there. */
  abcMardi: [
    annapurna(A.mukPokhara(false)),
    annapurna(A.pokPitam),
    annapurna(A.pitamLow),
    annapurna(A.lowHigh),
    annapurna(A.highBcLow),
    annapurna(A.lowLandruk),
    annapurna(A.landrukChhomrong),
    annapurna(A.chhDovan),
    annapurna(A.dovanABC),
    annapurna(A.abcBamboo),
    finishInPokhara(A.bamJhinuPokhara),
  ],
} satisfies Record<string, Stage[]>;

export type Exit = keyof typeof EXITS;

// ---------------------------------------------------------------------------
// The treks
// ---------------------------------------------------------------------------

/** Lokpa to Chhokangparo by Chumling, up to Mu Gompa and back down via Rachen Gompa. */
const TSUM_VALLEY = [
  TREK_TO_LOKPA,
  TREK_TO_CHUMLING,
  TREK_TO_CHHOKANGPARO,
  TREK_TO_NILE,
  TREK_TO_MU_GOMPA,
  MU_GOMPA_TO_CHHOKANGPARO,
];

/** Samdo over the Larke La to Bhimtang. */
const OVER_THE_LARKE_LA = [TREK_TO_DHARAMSALA, LARKE_LA_CROSSING];

const MANASLU_CIRCUIT_TO_BHIMTANG = (k: Kind) => [
  arrival(k, false),
  driveToMachhaKhola(k),
  TREK_TO_JAGAT,
  TREK_TO_DENG,
  trekToNamrung(false),
  TREK_TO_LHO,
  lhoToSamagaun(true),
  ACCLIMATISATION_SAMAGAUN,
  trekToSamdo(false),
  ...OVER_THE_LARKE_LA,
];

/** The 20-day Manaslu and Tsum route as far as Bhimtang: in from Machha Khola, a night at Lho. */
const TSUM_AND_MANASLU_TO_BHIMTANG = (k: Kind) => [
  arrival(k, false),
  driveToMachhaKhola(k),
  TREK_TO_JAGAT,
  ...TSUM_VALLEY,
  CHHOKANGPARO_TO_LOKPA,
  LOKPA_TO_DENG,
  trekToNamrung(true),
  TREK_TO_LHO,
  lhoToSamagaun(false),
  trekToSamdo(false),
  ...OVER_THE_LARKE_LA,
];

const HERO = {
  // Manaslu Circuit page photos
  trail: "big-sky-treks/manaslu-circuit-trek/1775907056672-manaslu-circuit-trek-hero",
  manaslu: "big-sky-treks/manaslu-circuit-trek/1775907101956-manaslu-circuit-trek-gallery-4",
  larkeLa: "big-sky-treks/manaslu-circuit-trek/1775907095650-manaslu-circuit-trek-hero",
  monastery: "big-sky-treks/manaslu-circuit-trek/1775907107915-manaslu-circuit-trek-galley-5",
  birendraLake: "big-sky-treks/manaslu-circuit-trek/1775907084438-manaslu-circuit-trek-gallery-2",
  stoneWalls: "big-sky-treks/manaslu-circuit-trek/1775907089563-manaslu-circuit-trek-galley-3",
  // Tsum Valley page photos
  tsum: "big-sky-treks/tsum-valley-trek/1775911376176-tsum-valley-trek-gallery-2",
  tsumChorten: "big-sky-treks/tsum-valley-trek/1775911109935-tsum-valley-trek-hero",
  tsumVillage: "big-sky-treks/tsum-valley-trek/1775911093724-tsum-valley-trek-gallery-1",
  tsumStupa: "big-sky-treks/tsum-valley-trek/1775911104276-tsum-valley-trek-gallery-3",
  tsumAutumn: "big-sky-treks/tsum-valley-trek/1775911098605-tsum-valley-trek-gallery-2",
  snowPass: "big-sky-treks/tsum-valley-trek/1775911114534-tsum-valley-trek-gallery-4",
  // Big Sky Treks archive photos from the Annapurna pages
  thorongLa: PHOTO.thorongLaGroup.id,
  poonHill: PHOTO.poonHillFlags.id,
  ghandruk: PHOTO.ghandrukNight.id,
  australianCamp: PHOTO.australianCamp.id,
  abc: PHOTO.abcSunrise.id,
  mardi: PHOTO.mardiFishtail.id,
  manang: PHOTO.manangPanorama.id,
};

const finish = (k: Kind) => [POKHARA_TO_KATHMANDU, departure(k)];

const manasluAnnapurna = (title: string, exit: Exit, heroImage: string): ManasluTrek => ({
  title,
  kind: "manaslu-annapurna",
  exit,
  heroImage,
  stages: [
    ...MANASLU_CIRCUIT_TO_BHIMTANG("manaslu-annapurna"),
    trekToDharapani(true),
    ...ANNAPURNA_CIRCUIT,
    ...EXITS[exit],
    ...finish("manaslu-annapurna"),
  ],
});

const tsumAnnapurna = (title: string, exit: Exit, heroImage: string): ManasluTrek => ({
  title,
  kind: "manaslu-tsum-annapurna",
  exit,
  heroImage,
  stages: [
    ...TSUM_AND_MANASLU_TO_BHIMTANG("manaslu-tsum-annapurna"),
    trekToDharapani(true),
    ...ANNAPURNA_CIRCUIT,
    ...EXITS[exit],
    ...finish("manaslu-tsum-annapurna"),
  ],
});

export const MANASLU_TREKS: ManasluTrek[] = [
  // Manaslu Circuit
  {
    title: "Manaslu Circuit Trek – 14 Days",
    kind: "manaslu",
    heroImage: HERO.manaslu,
    stages: [...MANASLU_CIRCUIT_TO_BHIMTANG("manaslu"), trekToDharapani(false), DRIVE_FROM_DHARAPANI, departure("manaslu")],
  },
  {
    title: "Manaslu Circuit Trek – 15 Days",
    kind: "manaslu",
    heroImage: HERO.trail,
    stages: [
      arrival("manaslu", true),
      kathmanduTour("manaslu"),
      ...MANASLU_CIRCUIT_TO_BHIMTANG("manaslu").slice(1),
      trekToDharapani(false),
      DRIVE_FROM_DHARAPANI,
      departure("manaslu"),
    ],
  },
  {
    title: "Manaslu Circuit Trek – 16 Days",
    kind: "manaslu",
    heroImage: HERO.larkeLa,
    stages: [
      arrival("manaslu", true),
      kathmanduTour("manaslu"),
      ...MANASLU_CIRCUIT_TO_BHIMTANG("manaslu").slice(1, -3),
      trekToSamdo(true),
      ACCLIMATISATION_SAMDO,
      ...OVER_THE_LARKE_LA,
      trekToDharapani(false),
      DRIVE_FROM_DHARAPANI,
      departure("manaslu"),
    ],
  },

  // Tsum Valley
  {
    title: "Tsum Valley Trek – 12 Days",
    kind: "tsum",
    heroImage: HERO.tsumChorten,
    stages: [
      arrival("tsum", false),
      driveToJagat("tsum"),
      ...TSUM_VALLEY,
      CHHOKANGPARO_TO_LOKPA,
      LOKPA_TO_JAGAT,
      DRIVE_FROM_JAGAT,
      departure("tsum"),
    ],
  },
  {
    title: "Tsum Valley Trek – 14 Days",
    kind: "tsum",
    heroImage: HERO.tsum,
    stages: [
      arrival("tsum", false),
      driveToMachhaKhola("tsum"),
      TREK_TO_JAGAT,
      ...TSUM_VALLEY,
      CHHOKANGPARO_TO_LOKPA,
      LOKPA_TO_JAGAT,
      JAGAT_TO_MACHHA_KHOLA,
      DRIVE_FROM_MACHHA_KHOLA,
      departure("tsum"),
    ],
  },
  {
    title: "Tsum Valley Trek – 16 Days",
    kind: "tsum",
    heroImage: HERO.tsumVillage,
    stages: [
      arrival("tsum", true),
      kathmanduTour("tsum"),
      driveToMachhaKhola("tsum"),
      TREK_TO_JAGAT,
      ...TSUM_VALLEY,
      CHHOKANGPARO_TO_GUMBA_LUNGDANG,
      GUMBA_LUNGDANG_TO_LOKPA,
      LOKPA_TO_JAGAT,
      JAGAT_TO_MACHHA_KHOLA,
      DRIVE_FROM_MACHHA_KHOLA,
      departure("tsum"),
    ],
  },

  // Manaslu Circuit and Tsum Valley
  {
    title: "Manaslu Circuit and Tsum Valley Trek – 18 Days",
    kind: "manaslu-tsum",
    heroImage: HERO.tsumStupa,
    stages: [
      arrival("manaslu-tsum", false),
      driveToJagat("manaslu-tsum"),
      ...TSUM_VALLEY,
      CHHOKANGPARO_TO_LOKPA,
      LOKPA_TO_DENG,
      trekToNamrung(true),
      NAMRUNG_TO_SAMAGAUN,
      trekToSamdo(false),
      ...OVER_THE_LARKE_LA,
      trekToDharapani(false),
      DRIVE_FROM_DHARAPANI,
      departure("manaslu-tsum"),
    ],
  },
  {
    title: "Manaslu Circuit and Tsum Valley Trek – 20 Days",
    kind: "manaslu-tsum",
    heroImage: HERO.snowPass,
    stages: [...TSUM_AND_MANASLU_TO_BHIMTANG("manaslu-tsum"), trekToDharapani(false), DRIVE_FROM_DHARAPANI, departure("manaslu-tsum")],
  },
  {
    title: "Manaslu Circuit and Tsum Valley Trek – 22 Days",
    kind: "manaslu-tsum",
    heroImage: HERO.monastery,
    stages: [
      arrival("manaslu-tsum", false),
      driveToMachhaKhola("manaslu-tsum"),
      TREK_TO_JAGAT,
      ...TSUM_VALLEY,
      CHHOKANGPARO_TO_GUMBA_LUNGDANG,
      GUMBA_LUNGDANG_TO_LOKPA,
      LOKPA_TO_DENG,
      trekToNamrung(true),
      TREK_TO_LHO,
      lhoToSamagaun(true),
      ACCLIMATISATION_SAMAGAUN,
      trekToSamdo(false),
      ...OVER_THE_LARKE_LA,
      trekToDharapani(false),
      DRIVE_FROM_DHARAPANI,
      departure("manaslu-tsum"),
    ],
  },

  // Manaslu Circuit and Annapurna Circuit
  manasluAnnapurna("Manaslu Circuit and Annapurna Circuit Trek via Muktinath", "muktinath", HERO.thorongLa),
  manasluAnnapurna("Manaslu Circuit and Annapurna Circuit Trek with Ghorepani Poon Hill", "poonHill", HERO.poonHill),
  manasluAnnapurna("Manaslu Circuit and Annapurna Circuit Trek with Ghandruk", "ghandruk", HERO.ghandruk),
  manasluAnnapurna("Manaslu Circuit and Annapurna Circuit Trek with Australian Camp and Dhampus", "australianCamp", HERO.australianCamp),
  manasluAnnapurna("Manaslu Circuit and Annapurna Circuit Trek with Annapurna Base Camp", "abc", HERO.abc),
  manasluAnnapurna("Manaslu Circuit and Annapurna Circuit Trek with Mardi Himal", "mardi", HERO.mardi),
  manasluAnnapurna("Manaslu Circuit, Annapurna Circuit, ABC and Mardi Himal Trek", "abcMardi", HERO.stoneWalls),

  // Manaslu, Tsum Valley and Annapurna Circuit
  tsumAnnapurna("Manaslu Tsum Valley and Annapurna Circuit Trek via Muktinath", "muktinath", HERO.manang),
  tsumAnnapurna("Manaslu Tsum Valley and Annapurna Circuit Trek with Ghorepani Poon Hill", "poonHill", HERO.tsumAutumn),
  tsumAnnapurna("Manaslu Tsum Valley and Annapurna Circuit Trek with Ghandruk", "ghandruk", HERO.birendraLake),
  tsumAnnapurna("Manaslu Tsum Valley and Annapurna Circuit Trek with Annapurna Base Camp", "abc", HERO.abc),
  tsumAnnapurna("Manaslu Tsum Valley and Annapurna Circuit Trek with Mardi Himal", "mardi", HERO.mardi),
  tsumAnnapurna("Manaslu Tsum Valley, Annapurna Circuit, ABC and Mardi Himal Trek", "abcMardi", HERO.larkeLa),
];
