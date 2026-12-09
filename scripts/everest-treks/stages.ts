import type { Place } from "../new-treks/types";
import {
  BHANDAR,
  BUPSA,
  CHHUKUNG,
  CHHUKUNG_RI,
  CHO_LA,
  DEURALI,
  DINGBOCHE,
  DOLE,
  DZONGLA,
  EVEREST_BASE_CAMP,
  EVEREST_VIEW_HOTEL,
  GOKYO,
  GOKYO_RI,
  GORAK_SHEP,
  JIRI,
  JUNBESI,
  KALA_PATTHAR,
  KATHMANDU,
  KHUMJUNG,
  KONGMA_LA,
  LAMJURA_LA,
  LOBUCHE,
  LUKLA,
  LUNGDEN,
  MACHHERMO,
  NAMCHE,
  NANGKARTSHANG,
  NUNTHALA,
  PAIYA,
  PHAKDING,
  PHERICHE,
  PHORTSE,
  RENJO_LA,
  SALLERI,
  SETE,
  SURKE,
  TAKSINDU_LA,
  TENGBOCHE,
  THAGNAK,
  THAME,
  TRIBHUVAN_AIRPORT,
} from "./places";

/**
 * One day of an Everest itinerary. Most packages share most days, so each leg
 * is written once and every itinerary that walks it describes it the same way.
 */
export type Mark =
  | "fly-in"
  | "fly-out"
  | "heli-out"
  | "drive-in"
  | "drive-out"
  | "tour"
  | "free-day"
  | "acclimatisation"
  | "ebc"
  | "kala-patthar"
  | "gokyo-ri"
  | "gokyo-lakes"
  | "everest-view"
  | "tengboche"
  | "chhukung-ri"
  | "cho-la"
  | "kongma-la"
  | "renjo-la";

export type Stage = {
  key: string;
  /** Day title exactly as it appears on the itinerary. */
  title: string;
  /** Where the night is spent; null on the departure day. */
  stay: Place | null;
  /** Where a day with no night stop ends, shown on the map and altitude chart in place of a stay. */
  endsAt?: Place;
  /** The summit, pass or viewpoint reached today, above the night stop. Pinned on the map. */
  highPoint?: Place;
  /**
   * Replaces the "Accommodation:" line, which otherwise names where the day
   * ends. null hides it, for a last day that ends in a city with no hotel
   * night in the package.
   */
  accommodation?: string | null;
  /** Paragraphs of the day description (plain text with inline <strong>). */
  paras: string[];
  /** Hours on foot from the title; 0 for drive, flight, city and rest days. */
  walkHours: number;
  marks?: Mark[];
};

/** The groups the packages are listed in; each has its own similar-trek links and comparison FAQ. */
export type Family =
  | "ebc"
  | "ebc-gokyo"
  | "cho-la"
  | "high-pass"
  | "three-passes"
  | "everest-view"
  | "jiri"
  | "salleri"
  | "road";

export type EverestTrek = {
  title: string;
  family: Family;
  stages: Stage[];
  /** Cloudinary public id of the hero, reused from an existing Everest page. */
  heroImage: string;
  /** What sets this version apart from its neighbours; opens the overview's second paragraph. */
  angle: string;
};

// ---------------------------------------------------------------------------
// Kathmandu: arrival, preparation, the spare day and departure
// ---------------------------------------------------------------------------

type Next = "flight" | "tour" | "salleri" | "surke";

const ARRIVAL_NEXT: Record<Next, string> = {
  flight:
    "Tomorrow starts very early with the flight to Lukla. In spring and autumn most Lukla flights leave from Manthali airport in Ramechhap, about four to five hours' drive east, which means leaving the hotel at around 1–2 a.m.; we confirm the departure point and pickup time with you tonight. Your guide holds a short briefing at the hotel — the route, the acclimatisation plan and a check of your kit — so that anything missing can be bought or hired in Thamel this evening. Overnight in Kathmandu.",
  tour:
    "Tomorrow is kept free for sightseeing and preparation, so there is no need to rush anything today. In the evening your guide meets you at the hotel for a first briefing on the route, the acclimatisation plan and the kit you need for the Khumbu; please have your passport and a passport photo with you for the permits. Overnight in Kathmandu.",
  salleri:
    "The drive to Salleri leaves early tomorrow, so your guide meets you at the hotel this evening for the trek briefing and a check of your kit — down jacket, sleeping bag, boots and poles. Anything missing can be bought or hired in Thamel tonight. Please bring your passport and a passport photo to the briefing for the permits. Overnight in Kathmandu.",
  surke:
    "Tomorrow is the long drive to Surke, leaving at around 5 a.m., so your guide meets you at the hotel this evening for the trek briefing and a check of your kit — down jacket, sleeping bag, boots and poles. Anything missing can be bought or hired in Thamel tonight. Pack a small bag of snacks and warm layers for the jeep. Overnight in Kathmandu.",
};

function arrival(next: Next): Stage {
  return {
    key: `arrival-${next}`,
    title: "Arrival in Nepal and Transfer to Hotel (Kathmandu – 1,400m)",
    stay: KATHMANDU,
    walkHours: 0,
    paras: [
      "Welcome to Nepal. A Big Sky Treks representative meets you at Tribhuvan International Airport in <strong>Kathmandu (1,400 m)</strong> and takes you to your hotel by private vehicle — look for the Big Sky Treks name board as you leave the arrivals hall.",
      "Once you have checked in, the rest of the day is yours. Thamel, the lane-and-courtyard district around the hotel, has been the starting point for Everest expeditions since the 1950s, and a first meal there — momos, dal bhat or something more familiar — is the easiest way to shake off a long flight.",
      ARRIVAL_NEXT[next],
    ],
  };
}

type TourNext = "flight" | "jiri" | "salleri" | "surke";

const TOUR_NEXT: Record<TourNext, string> = {
  flight:
    "Back at the hotel there is time to repack: your porter carries your main bag in the duffel we provide, and anything you won't need can stay in the hotel's storage room. Lukla flights have a strict baggage allowance of about 15 kg per person including hand luggage, so pack light. The flight leaves early tomorrow — from Ramechhap in the main seasons, with a pickup at around 1–2 a.m. — so have an early night. Overnight in Kathmandu.",
  jiri:
    "Back at the hotel there is time to repack: your porter carries your main bag in the duffel we provide, and anything you won't need can stay in the hotel's storage room until you fly back from Lukla. The drive to Jiri leaves early tomorrow, so have an early night. Overnight in Kathmandu.",
  salleri:
    "Back at the hotel there is time to repack: your porter carries your main bag in the duffel we provide, and anything you won't need can stay in the hotel's storage room until you fly back from Lukla. The drive to Salleri leaves early tomorrow, so have an early night. Overnight in Kathmandu.",
  surke:
    "Back at the hotel there is time to repack: your porter carries your main bag in the duffel we provide, and anything you won't need can stay in the hotel's storage room until you fly back from Lukla. Tomorrow's drive to Surke is long and leaves at around 5 a.m., so have an early night. Overnight in Kathmandu.",
};

function kathmanduTour(next: TourNext): Stage {
  return {
    key: `kathmandu-tour-${next}`,
    title: "Kathmandu Sightseeing and Trek Preparation (Kathmandu – 1,400m)",
    stay: KATHMANDU,
    walkHours: 0,
    marks: ["tour"],
    paras: [
      "A day to recover from the flight, finalise the paperwork and see something of the Kathmandu Valley before heading for the mountains. While your guide collects the trekking permits and confirms the onward transport, you set out on a guided sightseeing tour by private vehicle.",
      "The tour usually takes in four of the valley's UNESCO World Heritage Sites: <strong>Pashupatinath</strong>, the great Hindu temple on the Bagmati River; <strong>Boudhanath</strong>, one of the largest stupas in the world and the heart of Kathmandu's Tibetan and Sherpa community; <strong>Swayambhunath</strong>, the hilltop 'Monkey Temple' looking out over the city; and the palaces and temples of <strong>Kathmandu Durbar Square</strong>. Boudhanath, with its prayer wheels and butter lamps, is a fitting introduction to the Buddhist villages of the Khumbu.",
      TOUR_NEXT[next],
    ],
  };
}

function freeDay(after: "flight" | "drive"): Stage {
  return {
    key: `free-day-${after}`,
    title: "Free Day in Kathmandu (Kathmandu – 1,400m)",
    stay: KATHMANDU,
    walkHours: 0,
    marks: ["free-day"],
    paras: [
      after === "flight"
        ? "This day is built into the itinerary as a spare day. Lukla flights depend on clear weather at both ends, and cloud or wind can hold them up for a day or more; if that happens, this is the day that absorbs the delay, so you still make your international flight. If everything has run to time, the day is yours."
        : "This day is built into the itinerary as a spare day. The road from Surke is long and rough, and rain or a landslide can hold it up; if that happens, this is the day that absorbs the delay, so you still make your international flight. If everything has run to time, the day is yours.",
      "There is plenty to fill it. <strong>Bhaktapur</strong> and <strong>Patan</strong>, the valley's other two old royal cities, are each an easy half-day by taxi, with their own Durbar Squares, pagoda temples and woodcarving. Closer to the hotel, Thamel is the place for souvenirs — prayer flags, singing bowls, pashmina and Tibetan rugs — or simply a long lunch and a massage after weeks on the trail.",
      "In the evening we celebrate the end of the trek together over a farewell dinner of Nepali food, a chance to thank your guide and look back over the photos. Overnight in Kathmandu.",
    ],
  };
}

function departure(closing: string): Stage {
  return {
    key: "departure",
    title: "Departure from Kathmandu (1,400m)",
    stay: null,
    endsAt: TRIBHUVAN_AIRPORT,
    walkHours: 0,
    paras: [
      "Your last day in Nepal. If your flight leaves later in the day there is time for a final walk around Thamel, some souvenir shopping or a visit to one of the heritage sites near the city.",
      "A Big Sky Treks representative collects you from your hotel and drives you to Tribhuvan International Airport by private vehicle, around three hours before your international flight.",
      `${closing} We hope to welcome you back to the Himalaya soon. Safe travels.`,
    ],
  };
}

// ---------------------------------------------------------------------------
// Into and out of the Khumbu by air
// ---------------------------------------------------------------------------

const FLY_IN: Stage = {
  key: "fly-lukla-phakding",
  title: "Fly from Kathmandu (1,400m) to Lukla (2,860m) and Trek to Phakding (2,610m) (8 km, 3 Hrs Walk)",
  stay: PHAKDING,
  walkHours: 3,
  marks: ["fly-in"],
  paras: [
    "A very early start for the flight into the Khumbu. In spring and autumn most flights leave from <strong>Manthali airport in Ramechhap</strong>, a four- to five-hour drive east of Kathmandu, so the private transfer collects you at around 1–2 a.m.; in the quieter months the flight goes straight from Kathmandu. Either way it is a short, spectacular hop along the Himalaya, with snow peaks filling the left-hand windows.",
    "Landing at <strong>Lukla (2,860 m)</strong> is famous for good reason: the Tenzing-Hillary Airport runway is only about 500 m long, climbs at a steep gradient and ends at the mountainside. Once down, you meet your porters over tea while the loads are sorted, and your guide registers the group's Khumbu Pasang Lhamu Rural Municipality permit before you walk out through the memorial gate at the edge of town.",
    "The first day is deliberately gentle and mostly downhill. The trail follows the <strong>Dudh Koshi</strong> — the 'milk river', named for its glacial colour — through Chheplung and Ghat, past carved mani stones, prayer wheels and the first of many suspension bridges strung with prayer flags. You reach <strong>Phakding (2,610 m)</strong> in the early afternoon, about 250 m lower than Lukla, which is exactly what you want on day one. Overnight in a teahouse.",
  ],
};

function flyOut(farewell: boolean): Stage {
  return {
    key: farewell ? "fly-lukla-ktm-farewell" : "fly-lukla-ktm",
    title: "Fly from Lukla (2,860m) to Kathmandu (1,400m)",
    stay: KATHMANDU,
    walkHours: 0,
    marks: ["fly-out"],
    paras: [
      "Flights out of Lukla leave in the early morning, when the air is calmest and the cloud lowest, so breakfast is early and the walk to the airstrip is a few minutes. From the window you can trace the valleys you have just walked, with the snow peaks falling away behind you.",
      "In spring and autumn the flight usually lands at <strong>Manthali airport in Ramechhap</strong>, followed by a four- to five-hour drive back to Kathmandu by private vehicle; in the quieter months it flies straight to the capital. Lukla flights depend on the weather, and if cloud or wind holds them up your guide stays with you, rebooks the first available flight and keeps you informed.",
      farewell
        ? "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel for a long hot shower. In the evening we celebrate the end of the trek together over a farewell dinner of Nepali food. Overnight in Kathmandu."
        : "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel for a long hot shower and the rest of the day to relax. Tomorrow is kept free as a spare day in case of flight delays. Overnight in Kathmandu.",
    ],
  };
}

const FLY_OUT = flyOut(true);
const FLY_OUT_BEFORE_FREE_DAY = flyOut(false);

// Kathmandu to Kathmandu: the trek on its own, with no arrival or departure
// day and no hotel night in the city. Day 1 starts with the pickup from the
// client's own hotel and the last day ends with the drop-off back there.

/** Where the trek ends: the drop-off at the client's hotel, not a night we provide. */
const KATHMANDU_DROP_OFF: Place = {
  ...KATHMANDU,
  placeDescription: "Nepal's capital, where the trek ends with the drop-off at your hotel.",
};

const FLY_IN_FROM_HOTEL: Stage = {
  ...FLY_IN,
  key: "fly-lukla-phakding-hotel-pickup",
  paras: [
    "The trek begins at your hotel in Kathmandu, where your guide meets you with the Lukla flight tickets in hand. There is no arrival or briefing day in this package, so send us a scan of your passport before you travel and we book the flights and prepare the permits in advance. In spring and autumn most flights leave from <strong>Manthali airport in Ramechhap</strong>, a four- to five-hour drive east of Kathmandu, so the private transfer collects you at around 1–2 a.m.; in the quieter months the flight goes straight from Kathmandu. Either way it is a short, spectacular hop along the Himalaya, with snow peaks filling the left-hand windows.",
    ...FLY_IN.paras.slice(1),
  ],
};

function flyOutToHotel(closing: string): Stage {
  return {
    ...FLY_OUT,
    key: "fly-lukla-ktm-hotel-drop-off",
    stay: null,
    endsAt: KATHMANDU_DROP_OFF,
    accommodation: null,
    paras: [
      ...FLY_OUT.paras.slice(0, 2),
      `Back in <strong>Kathmandu (1,400 m)</strong> we drop you at your hotel, and the trek ends there. Hotel nights in Kathmandu are not part of this package, so book your own or add them with us, and keep a spare day or two before your international flight in case the Lukla flight is held up. ${closing} We hope to welcome you back to the Himalaya soon.`,
    ],
  };
}

// ---------------------------------------------------------------------------
// The classic Everest Base Camp trail
// ---------------------------------------------------------------------------

const PHAKDING_NAMCHE: Stage = {
  key: "phakding-namche",
  title: "Trek from Phakding (2,610m) to Namche Bazaar (3,440m) (10 km, 6 Hrs Walk)",
  stay: NAMCHE,
  walkHours: 6,
  paras: [
    "A big day. The trail follows the Dudh Koshi upstream through pine forest, crossing and re-crossing the river on high suspension bridges past Benkar, with the ice fluting of <strong>Thamserku (6,608 m)</strong> above. At <strong>Monjo</strong> your guide registers the group at the entrance to <strong>Sagarmatha National Park</strong>, the UNESCO World Heritage Site that protects the whole upper Khumbu.",
    "Beyond Jorsalle the valley narrows and the trail crosses the <strong>Hillary Bridge</strong>, the highest on the route, hung far above the meeting of the Dudh Koshi and the Bhote Koshi. Then comes the climb everyone remembers: around 600 m of steady switchbacks through pine forest. About halfway up, at a clearing, you may get your first glimpse of <strong>Everest (8,849 m)</strong> peering over the Nuptse–Lhotse ridge.",
    "<strong>Namche Bazaar (3,440 m)</strong> fills a natural amphitheatre on the hillside and is the commercial heart of Sherpa country — bakeries, gear shops, cafés and, on Saturdays, a busy market. At this altitude walk slowly, drink plenty of water and expect to feel the thin air on the stairs between the lodges. Overnight in a teahouse.",
  ],
};

const ACCLIMATISATION_NAMCHE: Stage = {
  key: "namche-acclimatisation",
  title: "Acclimatization Day in Namche Bazaar (3,440m)",
  stay: NAMCHE,
  highPoint: EVEREST_VIEW_HOTEL,
  walkHours: 0,
  marks: ["acclimatisation", "everest-view"],
  paras: [
    "A rest day, but not an idle one. The rule of acclimatisation is to climb high and sleep low, so the morning is spent gaining height and the night back down in Namche. The usual walk climbs past the Syangboche airstrip to the <strong>Everest View Hotel (3,880 m)</strong>, whose terrace looks straight up the valley to <strong>Everest</strong>, <strong>Lhotse</strong> and the elegant spire of <strong>Ama Dablam (6,812 m)</strong>.",
    "From the hotel the trail drops to <strong>Khumjung</strong>, the largest Sherpa village in the Khumbu, where the school was founded by Sir Edmund Hillary in 1961 and the monastery keeps a 'yeti scalp' in a glass case. Next door Khunde has the hospital Hillary built a few years later. Both villages sit on a broad shelf of potato fields beneath the sacred peak of <strong>Khumbila</strong>.",
    "Back in Namche in the afternoon there is time for the Sherpa Culture Museum and the national park visitor centre on the ridge above the village, a coffee in one of the bakeries, or simply rest. In the evening your guide checks everyone's oxygen saturation and pulse with a pulse oximeter, as on every night from here up. Overnight in a teahouse.",
  ],
};

const NAMCHE_TENGBOCHE: Stage = {
  key: "namche-tengboche",
  title: "Trek from Namche Bazaar (3,440m) to Tengboche (3,860m) (10 km, 5 Hrs Walk)",
  stay: TENGBOCHE,
  walkHours: 5,
  marks: ["tengboche"],
  paras: [
    "One of the finest walking days of the trek. The trail leaves Namche and contours high along the valley wall past Kyangjuma, with an almost continuous view ahead of <strong>Everest</strong>, <strong>Lhotse</strong>, <strong>Nuptse</strong> and <strong>Ama Dablam</strong> — the stretch that appears in most photographs of the Khumbu. Look out for Himalayan tahr on the slopes and the iridescent danphe, Nepal's national bird.",
    "At <strong>Phunki Thanga (3,250 m)</strong> the path drops to the Dudh Koshi, where water-driven prayer wheels turn in the stream, and then climbs about 600 m through forest of rhododendron, fir and birch to the ridge at Tengboche. It is a long pull in the middle of the day, so take it slowly.",
    "<strong>Tengboche (3,860 m)</strong> is the spiritual centre of the Khumbu. Its monastery, the largest in the region, stands on a saddle with Ama Dablam framed behind it, and visitors are welcome at the afternoon prayers — chanting, drums and long horns, with the mountain turning pink outside. In October or November you may coincide with Mani Rimdu, the monastery's masked-dance festival. Overnight in a teahouse.",
  ],
};

const TENGBOCHE_DINGBOCHE: Stage = {
  key: "tengboche-dingboche",
  title: "Trek from Tengboche (3,860m) to Dingboche (4,410m) (9 km, 6 Hrs Walk)",
  stay: DINGBOCHE,
  walkHours: 6,
  paras: [
    "Step outside at dawn for sunrise on Ama Dablam from the monastery lawn. The trail then drops through rhododendron forest to Deboche, crosses the Imja Khola on a bridge high above a gorge, and climbs to <strong>Pangboche (3,930 m)</strong>, one of the oldest Sherpa villages in the valley, whose monastery is worth the short detour.",
    "Above Pangboche the trees give out and the landscape turns high-alpine: dwarf juniper, yak pastures and stone walls, with Ama Dablam now rising straight above the trail. The route follows the Imja Khola up through Shomare and Orsho, past summer herding settlements, to the junction of the Imja and Khumbu valleys.",
    "<strong>Dingboche (4,410 m)</strong> is a patchwork of stone-walled barley and potato fields with a long line of lodges, ringed by <strong>Lhotse</strong>, <strong>Island Peak</strong>, <strong>Taboche</strong> and the back of Ama Dablam. Above 4,000 m the air is noticeably thinner and the nights are cold; walk slowly, drink plenty and tell your guide about any headache. Overnight in a teahouse.",
  ],
};

const ACCLIMATISATION_DINGBOCHE: Stage = {
  key: "dingboche-acclimatisation",
  title: "Acclimatization Day in Dingboche (4,410m)",
  stay: DINGBOCHE,
  highPoint: NANGKARTSHANG,
  walkHours: 0,
  marks: ["acclimatisation"],
  paras: [
    "The second, and more important, acclimatisation day. At this height the body needs time to adapt, and a rest day here is one of the main reasons well-paced itineraries get people to base camp and back safely.",
    "Again the rule is climb high, sleep low. The usual walk climbs the ridge of <strong>Nangkartshang Peak</strong> above the village, gaining 400 to 600 m over two or three hours — steep, and harder than the figures suggest. The reward is an enormous view: <strong>Makalu (8,485 m)</strong>, the world's fifth-highest mountain, appears to the east, with Lhotse, Island Peak, Ama Dablam and Taboche all around. Strong walkers can go on toward the top at 5,083 m; others turn around wherever they feel they have done enough.",
    "Back in Dingboche there is a long lunch and an easy afternoon — rest, drink plenty and let your guide check how everyone is feeling. An evening oximeter check is part of the routine from here on. Overnight in a teahouse.",
  ],
};

const DINGBOCHE_LOBUCHE: Stage = {
  key: "dingboche-lobuche",
  title: "Trek from Dingboche (4,410m) to Lobuche (4,940m) (8 km, 5 Hrs Walk)",
  stay: LOBUCHE,
  walkHours: 5,
  paras: [
    "The landscape turns stark today. The trail climbs gently out of Dingboche onto a broad shoulder above Pheriche and traverses to <strong>Thukla (4,620 m)</strong>, a couple of lodges at the foot of the Khumbu Glacier's terminal moraine, where most groups stop for tea and an early lunch.",
    "The climb up the moraine to the <strong>Thukla Pass (4,830 m)</strong> is short but hard at this altitude. At the top is the climbers' memorial ground: dozens of stone cairns and plaques for those who died on Everest, among them Scott Fischer and Babu Chiri Sherpa. It is a quiet, sobering place, with prayer flags snapping in the wind, and most people spend a while there.",
    "Beyond the pass the trail follows the side of the Khumbu Glacier, with the great wall of <strong>Nuptse</strong> ahead, to <strong>Lobuche (4,940 m)</strong> — a cluster of lodges in a bleak, beautiful spot. Arriving by early afternoon leaves time to rest; nights here are cold and sleep can be broken, which is normal at this height. Overnight in a teahouse.",
  ],
};

const LOBUCHE_GORAK_SHEP_EBC: Stage = {
  key: "lobuche-gorak-shep-ebc",
  title: "Trek from Lobuche (4,940m) to Gorak Shep (5,164m) and Everest Base Camp (5,364m) (12 km, 8 Hrs Walk)",
  stay: GORAK_SHEP,
  highPoint: EVEREST_BASE_CAMP,
  walkHours: 8,
  marks: ["ebc"],
  paras: [
    "The big day. The trail from Lobuche follows the lateral moraine of the Khumbu Glacier, rough and rocky in places, past the Changri Glacier to <strong>Gorak Shep (5,164 m)</strong>, a few lodges on a sandy dry lake bed beneath Kala Patthar and Pumori. You arrive in two to three hours, drop your bags and have an early lunch.",
    "In the afternoon you walk on along the moraine and onto the rubble-covered glacier to <strong>Everest Base Camp (5,364 m)</strong>, at the foot of the tumbling ice of the <strong>Khumbu Icefall</strong>. In spring the camp is a village of expedition tents preparing for the summit; in autumn it is usually empty and quiet. Either way, the rock hung with prayer flags marks the spot, and standing there is the moment the whole trek builds to.",
    "You return to Gorak Shep in the late afternoon for the highest and coldest night of the trek. Eat well, drink plenty, wear your down jacket at dinner and get to bed early — Kala Patthar is climbed at first light tomorrow. Overnight in a teahouse.",
  ],
};

const KALA_PATTHAR_VIEW =
  "The climb from Gorak Shep takes about two hours, up a steep path of sand and rock, and you set off by headlamp to be on top for the light. From <strong>Kala Patthar (5,545 m)</strong> — the 'black rock' below Pumori — you see the summit of <strong>Everest (8,849 m)</strong> from top to bottom, with the Khumbu Icefall, Nuptse, Lhotse, Changtse and the base camp itself spread out below: the classic view of the mountain, and the highest point of the trek.";

const KALA_PATTHAR_PHERICHE: Stage = {
  key: "kala-patthar-pheriche",
  title: "Hike to Kala Patthar (5,545m) and Trek to Pheriche (4,371m) (15 km, 8 Hrs Walk)",
  stay: PHERICHE,
  highPoint: KALA_PATTHAR,
  walkHours: 8,
  marks: ["kala-patthar"],
  paras: [
    KALA_PATTHAR_VIEW,
    "After photos you come back down to Gorak Shep for a hot breakfast, then start the long descent. The trail retraces the moraine to Lobuche and drops over the Thukla Pass and its memorials, and with every hour the air feels thicker and your legs stronger.",
    "Instead of returning to Dingboche, the trail follows the broad, windswept valley floor to <strong>Pheriche (4,371 m)</strong>. Its <strong>Himalayan Rescue Association</strong> aid post, staffed by volunteer doctors in season, has looked after trekkers and porters since the 1970s. After two nights above 4,900 m, sleep comes easily. Overnight in a teahouse.",
  ],
};

const PHERICHE_NAMCHE: Stage = {
  key: "pheriche-namche",
  title: "Trek from Pheriche (4,371m) to Namche Bazaar (3,440m) (20 km, 8 Hrs Walk)",
  stay: NAMCHE,
  walkHours: 8,
  paras: [
    "A long day, but mostly downhill and with plenty of oxygen to spend. The trail leaves Pheriche down the valley to Shomare and <strong>Pangboche</strong>, where the first trees reappear, then drops to the Imja Khola and climbs briefly back to <strong>Tengboche</strong> for a last look at the monastery and Ama Dablam.",
    "From Tengboche you descend through the rhododendron forest to <strong>Phunki Thanga</strong> on the Dudh Koshi, then make the final climb of the day up to Kyangjuma and the contouring trail back to Namche, with Everest and Lhotse behind you for one last time.",
    "<strong>Namche Bazaar (3,440 m)</strong> feels like a city after the high valleys: a hot shower, a proper coffee and a slice of apple pie at one of the bakeries are traditional at this point of the trek. Overnight in a teahouse.",
  ],
};

const NAMCHE_LUKLA: Stage = {
  key: "namche-lukla",
  title: "Trek from Namche Bazaar (3,440m) to Lukla (2,860m) (18 km, 8 Hrs Walk)",
  stay: LUKLA,
  walkHours: 8,
  paras: [
    "The last walking day. The trail drops steeply from Namche through the pine forest to the Hillary Bridge, then follows the Dudh Koshi down past Jorsalle and Monjo, where you leave the national park, and on to Phakding for lunch. The route is the one you walked on the way in, but it looks different with fresh eyes and stronger legs.",
    "After Phakding the trail passes Ghat and Chheplung, then climbs for the last hour back up to <strong>Lukla (2,860 m)</strong> — a final uphill that always feels harder than it should. Your guide reconfirms tomorrow's flight with the airline once you arrive.",
    "The evening in Lukla is traditionally a celebration with your guide and porters, who have carried you through the trek. It is the usual moment for tips, which are expected in Nepalese trekking culture and gratefully received. Overnight in a teahouse.",
  ],
};

/** The Kala Patthar sunrise and the helicopter out, in place of the walk down. */
const HELI_FROM_GORAK_SHEP: Stage = {
  key: "kala-patthar-heli",
  title: "Hike to Kala Patthar (5,545m) and Helicopter Flight from Gorak Shep (5,164m) to Kathmandu (1,400m)",
  stay: KATHMANDU,
  highPoint: KALA_PATTHAR,
  walkHours: 3,
  marks: ["kala-patthar", "heli-out"],
  paras: [
    KALA_PATTHAR_VIEW,
    "Back at Gorak Shep you have breakfast while the helicopter is called up the valley. Flights go in the morning, when the air is clearest and steadiest. At this altitude a helicopter can lift only a few passengers at a time, so it may shuttle the group down to Pheriche or Lukla in two short runs before flying on to Kathmandu; your bag travels with you, and your porter walks back down the valley at the company's expense.",
    "The flight down the Khumbu is unforgettable — the Icefall, the Nuptse wall, Ama Dablam and Tengboche all pass beneath you, and the whole trek unwinds in under an hour. If cloud delays the helicopter, your guide waits with you or takes you down to Pheriche to fly from there. Back in <strong>Kathmandu (1,400 m)</strong> you are taken to your hotel, and in the evening we celebrate together over a farewell dinner. Overnight in Kathmandu.",
  ],
};

// ---------------------------------------------------------------------------
// The Gokyo valley
// ---------------------------------------------------------------------------

const NAMCHE_DOLE: Stage = {
  key: "namche-dole",
  title: "Trek from Namche Bazaar (3,440m) to Dole (4,040m) (10 km, 6 Hrs Walk)",
  stay: DOLE,
  walkHours: 6,
  paras: [
    "Today you leave the main Everest trail. From Namche the path contours to Kyangjuma and Sanasa, where it forks, and climbs steeply to the <strong>Mong La (3,975 m)</strong>, a ridge-top chorten with one of the best views of <strong>Ama Dablam</strong>, <strong>Kangtega</strong> and <strong>Thamserku</strong> in the Khumbu. It is a good spot for tea and photos.",
    "From the ridge the trail drops steeply to <strong>Phortse Thanga (3,680 m)</strong> on the Dudh Koshi, then climbs again up the west side of the valley through forest of rhododendron, birch and juniper. This is the best stretch of forest on the trek for wildlife: Himalayan tahr, musk deer and the danphe pheasant are all seen here.",
    "<strong>Dole (4,040 m)</strong> is a few lodges in a clearing, with <strong>Cho Oyu</strong> just visible up the valley and the twin summits of Thamserku and Kangtega behind. Above 4,000 m for the first time, take the afternoon easy and drink plenty. Overnight in a teahouse.",
  ],
};

const DOLE_MACHHERMO: Stage = {
  key: "dole-machhermo",
  title: "Trek from Dole (4,040m) to Machhermo (4,470m) (7 km, 5 Hrs Walk)",
  stay: MACHHERMO,
  walkHours: 5,
  paras: [
    "A short day by design, gaining just over 400 m. The trail climbs gently along the open hillside high above the Dudh Koshi, past the summer yak pastures of Lhabarma and Luza, with <strong>Cho Oyu (8,188 m)</strong> — the world's sixth-highest mountain — growing ahead at the head of the valley.",
    "Above the last scrub the valley opens into wide grassy slopes and boulder fields, and the peaks of <strong>Kangtega</strong> and <strong>Thamserku</strong> line up behind you. Walk slowly and stop often: the views are worth it, and the pace is good for acclimatisation.",
    "<strong>Machhermo (4,470 m)</strong> sits in a side valley off the main trail, a cluster of stone lodges below a ridge with views up to Cho Oyu. The village has a seasonal rescue post and porter shelter, and local legend tells of a yeti that came down to the fields here in the 1970s. A short walk up the ridge in the afternoon helps acclimatisation. Overnight in a teahouse.",
  ],
};

const MACHHERMO_GOKYO: Stage = {
  key: "machhermo-gokyo",
  title: "Trek from Machhermo (4,470m) to Gokyo (4,790m) (6 km, 4 Hrs Walk)",
  stay: GOKYO,
  walkHours: 4,
  marks: ["gokyo-lakes"],
  paras: [
    "The trail climbs out of Machhermo onto a ridge with a fine view back down the valley to Kangtega and Thamserku, and ahead to Cho Oyu. Past the hamlet of Pangka it drops briefly to the river, then climbs a steep, rocky path beside the snout of the <strong>Ngozumpa Glacier</strong>, the longest glacier in Nepal.",
    "At the top the gradient eases and the first of the <strong>Gokyo lakes</strong> appears — small, turquoise <strong>Longpongo</strong> — followed by the larger second lake, <strong>Taboche Tsho</strong>. The lakes are a Ramsar wetland of international importance, fed by the glacier and sacred to both Buddhists and Hindus, and the colour on a sunny day is extraordinary.",
    "A little further on, <strong>Gokyo (4,790 m)</strong> stands on the shore of the third and largest lake, Dudh Pokhari, with the grey rubble of the Ngozumpa Glacier on one side and Gokyo Ri rising on the other. You arrive by lunchtime, with the afternoon free to rest and walk along the shore. Overnight in a teahouse.",
  ],
};

const GOKYO_RI_SUNRISE =
  "You set off by headlamp for <strong>Gokyo Ri (5,357 m)</strong>, the hill behind the village, climbing a steep zigzag path for two to three hours to reach the prayer flags on top as the sun comes up. The view is one of the finest in the Himalaya: four of the world's fourteen 8,000 m peaks — <strong>Everest</strong>, <strong>Lhotse</strong>, <strong>Makalu</strong> and <strong>Cho Oyu</strong> — with the Gokyo lakes and the vast Ngozumpa Glacier directly below.";

const GOKYO_RI_AND_FIFTH_LAKE: Stage = {
  key: "gokyo-ri-fifth-lake",
  title: "Hike to Gokyo Ri (5,357m) and the Fifth Lake, Overnight in Gokyo (4,790m)",
  stay: GOKYO,
  highPoint: GOKYO_RI,
  walkHours: 7,
  marks: ["gokyo-ri", "gokyo-lakes", "acclimatisation"],
  paras: [
    GOKYO_RI_SUNRISE,
    "After breakfast back in Gokyo, the rest of the day is for the upper valley. The trail follows the edge of the moraine north to the fourth lake, <strong>Thonak Tsho</strong>, and on to the fifth, <strong>Ngozumpa Tsho</strong>, below the great south face of Cho Oyu. Fit walkers can climb a little further to Scoundrel's Viewpoint, which looks across the Ngozumpa Glacier to Everest from a new angle.",
    "It is a long day — six to seven hours of walking in all — but the climb high and return to sleep at Gokyo is excellent acclimatisation for what comes next. Groups who prefer a shorter day can stop at the fourth lake or rest in the afternoon. Overnight in a teahouse.",
  ],
};

const GOKYO_LAKES_DAY: Stage = {
  key: "gokyo-fourth-fifth-lakes",
  title: "Hike to the Fourth and Fifth Gokyo Lakes, Overnight in Gokyo (4,790m)",
  stay: GOKYO,
  walkHours: 6,
  marks: ["gokyo-lakes", "acclimatisation"],
  paras: [
    "A day to explore the upper Gokyo valley and acclimatise before the climb to Gokyo Ri. The trail leaves the village north along the edge of the Ngozumpa moraine, with the glacier's grey rubble and meltwater pools on one side and the slopes of Gokyo Ri on the other.",
    "In about two hours you reach the fourth lake, <strong>Thonak Tsho</strong>, set in a bowl beneath sheer rock walls. Another hour and a half brings you to the fifth, <strong>Ngozumpa Tsho</strong>, below the south face of <strong>Cho Oyu (8,188 m)</strong>. Fit walkers can climb to Scoundrel's Viewpoint above the lake, which looks across the glacier to Everest, Lhotse and Makalu.",
    "You walk back down the valley to Gokyo in the afternoon — six hours or so in all, climbing high and returning to sleep at the same altitude, which is exactly what your body needs before tomorrow's pre-dawn start. Overnight in a teahouse.",
  ],
};

const HELI_FROM_GOKYO: Stage = {
  key: "gokyo-ri-heli",
  title: "Hike to Gokyo Ri (5,357m) and Helicopter Flight from Gokyo (4,790m) to Kathmandu (1,400m)",
  stay: KATHMANDU,
  highPoint: GOKYO_RI,
  walkHours: 4,
  marks: ["gokyo-ri", "heli-out"],
  paras: [
    GOKYO_RI_SUNRISE,
    "Back in Gokyo you have breakfast while the helicopter is called up the valley. Flights go in the morning, when the air is clearest and steadiest, and the aircraft lands on the flat ground beside the lake. At this height it can lift only a few passengers at a time, so it may shuttle the group down to Lukla in two short runs before flying on to Kathmandu; your bag travels with you, and your porter walks back down at the company's expense.",
    "The flight passes over the lakes, the Ngozumpa Glacier and the length of the Dudh Koshi valley — the whole trek in reverse, in under an hour. If cloud delays the helicopter, your guide waits with you or takes you down to Machhermo to fly from there. Back in <strong>Kathmandu (1,400 m)</strong> you are taken to your hotel, and in the evening we celebrate together over a farewell dinner. Overnight in Kathmandu.",
  ],
};

const GOKYO_PHORTSE: Stage = {
  key: "gokyo-phortse",
  title: "Trek from Gokyo (4,790m) to Phortse (3,840m) (15 km, 7 Hrs Walk)",
  stay: PHORTSE,
  walkHours: 7,
  paras: [
    "A long descent that crosses from the Gokyo valley to the Khumbu without a pass. The trail retraces the path past the lakes and down beside the Ngozumpa Glacier to Machhermo, then continues down the open hillside past Luza and Dole, with Kangtega and Thamserku ahead.",
    "Below Dole the trail drops through the rhododendron forest to <strong>Phortse Thanga</strong> on the Dudh Koshi, crosses the river and climbs steeply for the last hour up the far side of the gorge. Losing almost 1,000 m in a day, you will notice how much easier the air feels.",
    "<strong>Phortse (3,840 m)</strong> is one of the most traditional Sherpa villages in the Khumbu, a shelf of terraced potato and barley fields away from the main trekking trail. It is home to many of the Sherpa climbers who work on Everest, and to the Khumbu Climbing Center that trains them. Overnight in a teahouse.",
  ],
};

const PHORTSE_DINGBOCHE: Stage = {
  key: "phortse-dingboche",
  title: "Trek from Phortse (3,840m) to Dingboche (4,410m) (10 km, 5 Hrs Walk)",
  stay: DINGBOCHE,
  walkHours: 5,
  paras: [
    "From Phortse a quiet high trail contours along the east side of the Dudh Koshi, above the river and well away from the main route, through juniper scrub with Ama Dablam and Kangtega straight ahead. After about two hours it joins the main Everest trail at <strong>Pangboche (3,930 m)</strong>, one of the oldest villages in the valley.",
    "Above Pangboche the trees give out and the landscape turns high-alpine: yak pastures, stone walls and summer herding huts, with Ama Dablam rising directly above. The trail follows the Imja Khola up through Shomare and Orsho to the junction of the Imja and Khumbu valleys.",
    "<strong>Dingboche (4,410 m)</strong> is a patchwork of stone-walled barley and potato fields ringed by Lhotse, Island Peak and Taboche. After your days at Gokyo you are already well acclimatised, so this is the base for the walk up to Lobuche and Everest Base Camp. Overnight in a teahouse.",
  ],
};

const PHORTSE_TENGBOCHE: Stage = {
  key: "phortse-tengboche",
  title: "Trek from Phortse (3,840m) to Tengboche (3,860m) (8 km, 4 Hrs Walk)",
  stay: TENGBOCHE,
  walkHours: 4,
  marks: ["tengboche"],
  paras: [
    "A short, quiet day off the main trail. From Phortse a high path contours along the east side of the Dudh Koshi through juniper scrub, with Ama Dablam and Kangtega ahead and the river far below. After about two hours it reaches <strong>Pangboche (3,930 m)</strong>, one of the oldest Sherpa villages in the Khumbu, whose monastery is worth a visit.",
    "From Pangboche the main trail drops through rhododendron forest to the Imja Khola, crosses it high above a gorge and climbs gently through Deboche to the saddle of Tengboche.",
    "<strong>Tengboche (3,860 m)</strong> is the spiritual centre of the Khumbu. Its monastery, the largest in the region, stands on the ridge with Ama Dablam framed behind it, and visitors are welcome at the afternoon prayers — chanting, drums and long horns, with the mountain turning pink outside. Overnight in a teahouse.",
  ],
};

const TENGBOCHE_NAMCHE: Stage = {
  key: "tengboche-namche",
  title: "Trek from Tengboche (3,860m) to Namche Bazaar (3,440m) (10 km, 4 Hrs Walk)",
  stay: NAMCHE,
  walkHours: 4,
  paras: [
    "Step outside early for sunrise on Ama Dablam and Everest from the monastery lawn. The trail then drops steeply through rhododendron and fir forest to <strong>Phunki Thanga (3,250 m)</strong> on the Dudh Koshi, where water-driven prayer wheels turn in the stream.",
    "From the river it is a steady climb back up to Kyangjuma and the high, contouring trail to Namche, with the view of Everest, Lhotse, Nuptse and Ama Dablam behind you. Watch for Himalayan tahr on the slopes and danphe pheasants in the forest.",
    "<strong>Namche Bazaar (3,440 m)</strong> feels like a city after the high valleys. You arrive by lunchtime, with the afternoon free for a hot shower, a coffee at one of the bakeries and a last browse of the shops. Overnight in a teahouse.",
  ],
};

const GOKYO_DOLE: Stage = {
  key: "gokyo-dole",
  title: "Trek from Gokyo (4,790m) to Dole (4,040m) (13 km, 5 Hrs Walk)",
  stay: DOLE,
  walkHours: 5,
  paras: [
    "A downhill day out of the Gokyo valley. The trail passes the second and first lakes and drops beside the snout of the Ngozumpa Glacier, then follows the open hillside down past Pangka and <strong>Machhermo</strong>, where most groups stop for lunch.",
    "Below Machhermo the trail descends gently past the yak pastures of Luza and Lhabarma, with <strong>Kangtega</strong> and <strong>Thamserku</strong> ahead and Cho Oyu behind. With every hour the air grows thicker and the walking easier.",
    "<strong>Dole (4,040 m)</strong> is a few lodges in a forest clearing among juniper and rhododendron, a welcome return to trees after the high valleys. You arrive in the early afternoon, with time to rest. Overnight in a teahouse.",
  ],
};

const DOLE_NAMCHE: Stage = {
  key: "dole-namche",
  title: "Trek from Dole (4,040m) to Namche Bazaar (3,440m) (10 km, 5 Hrs Walk)",
  stay: NAMCHE,
  walkHours: 5,
  paras: [
    "The trail drops through the rhododendron and birch forest below Dole to <strong>Phortse Thanga (3,680 m)</strong> on the Dudh Koshi — a good place to watch for musk deer and danphe pheasants — and then climbs steeply for about an hour to the chorten on the <strong>Mong La (3,975 m)</strong>.",
    "From the ridge you look across to Ama Dablam, Kangtega and Thamserku one last time, then descend past Sanasa and Kyangjuma onto the contouring trail back to Namche, rejoining the main Everest route.",
    "<strong>Namche Bazaar (3,440 m)</strong> feels like a city after the high valleys: a hot shower, a proper coffee and a slice of apple pie at one of the bakeries are traditional at this point of the trek. Overnight in a teahouse.",
  ],
};

// ---------------------------------------------------------------------------
// The passes: Cho La, Kongma La and Renjo La
// ---------------------------------------------------------------------------

const KALA_PATTHAR_DZONGLA: Stage = {
  key: "kala-patthar-dzongla",
  title: "Hike to Kala Patthar (5,545m) and Trek to Dzongla (4,830m) (15 km, 8 Hrs Walk)",
  stay: DZONGLA,
  highPoint: KALA_PATTHAR,
  walkHours: 8,
  marks: ["kala-patthar"],
  paras: [
    KALA_PATTHAR_VIEW,
    "After photos you return to Gorak Shep for a hot breakfast and walk back down the moraine to Lobuche. A little below the village the trail to the Cho La branches west, across a stream and around the shoulder of <strong>Lobuche Peak</strong>, with the turquoise Chola Tsho lake below and the north face of <strong>Cholatse</strong> rising beyond it.",
    "<strong>Dzongla (4,830 m)</strong> is a handful of lodges on a meadow beneath Cholatse and Taboche, quiet after the busy base-camp trail. It is a long day, so eat well, prepare your daypack for tomorrow and get to bed early: the Cho La crossing starts before dawn. Overnight in a teahouse.",
  ],
};

const CHO_LA_WEST: Stage = {
  key: "cho-la-west",
  title: "Trek from Dzongla (4,830m) to Thagnak (4,700m) via Cho La Pass (5,420m) (10 km, 7 Hrs Walk)",
  stay: THAGNAK,
  highPoint: CHO_LA,
  walkHours: 7,
  marks: ["cho-la"],
  paras: [
    "One of the great days of the trek. You leave by headlamp at around 5 a.m. and climb steadily up a valley of moraine and boulders, then more steeply over rock — with some easy scrambling where you use your hands — to the edge of the <strong>Cho La glacier</strong>. The glacier is crossed on a gently rising, well-trodden route to the pass; in autumn and after fresh snow it can be icy, and your guide decides whether microspikes are needed.",
    "The <strong>Cho La Pass (5,420 m)</strong> is a narrow notch hung with prayer flags between the Khumbu and Gokyo valleys, with Cholatse and Ama Dablam behind you and the peaks around Gokyo ahead. After a rest and a hot drink the descent begins — steep and loose over boulders and scree at first, so trekking poles and care are essential.",
    "Lower down the trail eases across moraine to <strong>Thagnak (4,700 m)</strong>, a small cluster of lodges on the edge of the Ngozumpa Glacier. At about seven hours with a big climb and a steep descent, this is one of the hardest days of the trek, and one of the most rewarding. Overnight in a teahouse.",
  ],
};

const CHO_LA_EAST: Stage = {
  key: "cho-la-east",
  title: "Trek from Thagnak (4,700m) to Dzongla (4,830m) via Cho La Pass (5,420m) (10 km, 8 Hrs Walk)",
  stay: DZONGLA,
  highPoint: CHO_LA,
  walkHours: 8,
  marks: ["cho-la"],
  paras: [
    "One of the great days of the trek. You leave by headlamp at around 5 a.m. and climb a narrow valley of moraine above Thagnak, then a steep, rocky path of boulders and scree — with some easy scrambling where you use your hands — up to the <strong>Cho La Pass (5,420 m)</strong>, a narrow notch hung with prayer flags between the Gokyo and Khumbu valleys.",
    "From the pass the trail crosses the <strong>Cho La glacier</strong>, gently descending on a well-trodden route. In autumn and after fresh snow the ice can be hard and slippery, and your guide decides whether microspikes are needed. Ahead rise <strong>Ama Dablam</strong>, <strong>Cholatse</strong> and <strong>Lobuche Peak</strong>; at the far edge of the glacier a steep, rocky descent drops into the valley below.",
    "The trail then eases across meadows to <strong>Dzongla (4,830 m)</strong>, a handful of lodges beneath Cholatse and Taboche. At about eight hours with a big climb and a long descent, it is one of the hardest days of the trek, and one of the most rewarding. Overnight in a teahouse.",
  ],
};

const DZONGLA_LOBUCHE: Stage = {
  key: "dzongla-lobuche",
  title: "Trek from Dzongla (4,830m) to Lobuche (4,940m) (6 km, 3 Hrs Walk)",
  stay: LOBUCHE,
  walkHours: 3,
  paras: [
    "A short, easy day after the pass, and a welcome one. The trail from Dzongla contours around the shoulder of <strong>Lobuche Peak</strong>, high above the turquoise Chola Tsho lake, with the north face of <strong>Cholatse</strong> and the summit of <strong>Ama Dablam</strong> across the valley.",
    "It joins the main Everest Base Camp trail a little below Lobuche, beside the Khumbu Glacier's moraine, and follows it up into the village. You arrive by late morning, with the afternoon free to rest, dry your kit and drink plenty — your body is still recovering from the effort of the pass.",
    "<strong>Lobuche (4,940 m)</strong> is a cluster of lodges in a bleak, beautiful spot below the great wall of <strong>Nuptse</strong>. Nights are cold and sleep can be broken at this height, which is normal. Tomorrow is the walk to Gorak Shep and Everest Base Camp. Overnight in a teahouse.",
  ],
};

const GOKYO_RI_THAGNAK: Stage = {
  key: "gokyo-ri-thagnak",
  title: "Hike to Gokyo Ri (5,357m) and Trek to Thagnak (4,700m) (7 km, 6 Hrs Walk)",
  stay: THAGNAK,
  highPoint: GOKYO_RI,
  walkHours: 6,
  marks: ["gokyo-ri"],
  paras: [
    GOKYO_RI_SUNRISE,
    "After breakfast back in Gokyo the trail drops off the lakeshore onto the <strong>Ngozumpa Glacier</strong> and crosses it — about an hour of rough walking over rubble-covered ice, with grey meltwater pools and occasional cracking sounds from deep below. The route changes from season to season as the glacier moves, and your guide picks the safest line.",
    "On the far side the trail climbs to <strong>Thagnak (4,700 m)</strong>, a small cluster of lodges at the western foot of the Cho La. You arrive in the early afternoon, with time to rest and prepare your daypack. Get to bed early: the pass crossing starts before dawn. Overnight in a teahouse.",
  ],
};

const THAGNAK_GOKYO: Stage = {
  key: "thagnak-gokyo",
  title: "Trek from Thagnak (4,700m) to Gokyo (4,790m) (3 km, 2 Hrs Walk)",
  stay: GOKYO,
  walkHours: 2,
  marks: ["gokyo-lakes"],
  paras: [
    "A short, easy morning after the pass. From Thagnak the trail climbs onto the <strong>Ngozumpa Glacier</strong> and crosses it — about an hour of rough walking over rubble-covered ice and past grey meltwater pools, on a route your guide chooses as the glacier shifts from season to season.",
    "On the far side you climb the moraine wall and the <strong>Gokyo lakes</strong> come into view: the third and largest, Dudh Pokhari, a brilliant turquoise below the village, with the second lake a short way down the valley. The lakes are a Ramsar wetland of international importance and sacred to both Buddhists and Hindus.",
    "<strong>Gokyo (4,790 m)</strong> is a cluster of lodges on the lakeshore beneath Gokyo Ri. You arrive mid-morning, with the rest of the day to rest after the pass, dry your kit and stroll along the shore. Overnight in a teahouse.",
  ],
};

const THAGNAK_GOKYO_RI: Stage = {
  key: "thagnak-gokyo-ri",
  title: "Trek from Thagnak (4,700m) to Gokyo (4,790m) and Hike to Gokyo Ri (5,357m) (8 km, 6 Hrs Walk)",
  stay: GOKYO,
  highPoint: GOKYO_RI,
  walkHours: 6,
  marks: ["gokyo-ri", "gokyo-lakes"],
  paras: [
    "From Thagnak the trail climbs onto the <strong>Ngozumpa Glacier</strong> and crosses it — about an hour of rough walking over rubble-covered ice, on a route your guide chooses as the glacier shifts from season to season — then climbs the moraine wall to the turquoise third lake and the lodges of <strong>Gokyo (4,790 m)</strong>, which you reach by mid-morning.",
    "After lunch and a rest you climb <strong>Gokyo Ri (5,357 m)</strong>, the hill behind the village: two to three hours up a steep zigzag path to the prayer flags on top. The afternoon light on the view is superb — four of the world's 8,000 m peaks, <strong>Everest</strong>, <strong>Lhotse</strong>, <strong>Makalu</strong> and <strong>Cho Oyu</strong>, with the Gokyo lakes and the vast Ngozumpa Glacier directly below.",
    "Wrap up warmly for the summit, as the wind picks up later in the day, and allow an hour or so to come back down to Gokyo before dark. Overnight in a teahouse on the lakeshore.",
  ],
};

const DINGBOCHE_CHHUKUNG: Stage = {
  key: "dingboche-chhukung",
  title: "Trek from Dingboche (4,410m) to Chhukung (4,730m) (5 km, 3 Hrs Walk)",
  stay: CHHUKUNG,
  walkHours: 3,
  paras: [
    "A short day up the Imja valley, away from the main base-camp trail. The path climbs gently past stone-walled fields and the yak pastures of Bibre, with the south face of <strong>Lhotse</strong> — one of the great walls of the Himalaya — closing off the head of the valley and <strong>Ama Dablam</strong> now seen from behind.",
    "Ahead rise <strong>Island Peak (Imja Tse, 6,189 m)</strong>, the most popular trekking peak in Nepal, and the glaciers that feed the Imja Tsho, a fast-growing glacial lake. The walking is easy, but at this altitude it pays to go slowly.",
    "<strong>Chhukung (4,730 m)</strong> is the highest settlement in the Imja valley, a few lodges used by Island Peak climbers and by trekkers heading for the Kongma La. You arrive by late morning; a short walk up the moraine above the village in the afternoon is good acclimatisation. Overnight in a teahouse.",
  ],
};

const CHHUKUNG_RI_DAY: Stage = {
  key: "chhukung-ri",
  title: "Hike to Chhukung Ri (5,550m), Overnight in Chhukung (4,730m)",
  stay: CHHUKUNG,
  highPoint: CHHUKUNG_RI,
  walkHours: 6,
  marks: ["chhukung-ri", "acclimatisation"],
  paras: [
    "An acclimatisation day with one of the best viewpoints in the Khumbu. You set off early to climb <strong>Chhukung Ri (5,550 m)</strong>, the rocky summit above the village — about three to four hours up a steep path over grass and then loose rock, with a short scramble near the top.",
    "From the summit the view is immense: the south face of <strong>Lhotse</strong> and the Nuptse–Lhotse wall right in front of you, <strong>Island Peak</strong>, <strong>Baruntse</strong> and <strong>Makalu (8,485 m)</strong> to the east, and Ama Dablam to the south. Climbing this high and coming back down to sleep is the best preparation there is for the Kongma La.",
    "You return to Chhukung for a late lunch and a quiet afternoon. In the evening your guide checks everyone's oxygen saturation and goes through the plan for the pass. Overnight in a teahouse.",
  ],
};

const KONGMA_LA_WEST: Stage = {
  key: "kongma-la-west",
  title: "Trek from Chhukung (4,730m) to Lobuche (4,940m) via Kongma La Pass (5,535m) (11 km, 8 Hrs Walk)",
  stay: LOBUCHE,
  highPoint: KONGMA_LA,
  walkHours: 8,
  marks: ["kongma-la"],
  paras: [
    "The hardest day of the trek, and the highest of the Everest region's three passes. You leave Chhukung by headlamp and climb steeply up the hillside to the west, over grassy ridges and then rock, passing a string of small frozen lakes near the top. The final climb to the <strong>Kongma La Pass (5,535 m)</strong> is steep and rocky.",
    "The pass is a narrow rocky saddle of cairns and prayer flags with a huge view: <strong>Makalu</strong>, <strong>Baruntse</strong>, <strong>Island Peak</strong> and <strong>Ama Dablam</strong> behind you, and ahead the Khumbu Glacier, <strong>Pumori</strong> and the peaks around Everest. The descent is steep and loose, down to the edge of the <strong>Khumbu Glacier</strong>.",
    "The last section crosses the glacier itself — an hour or more of rough walking over rubble and ice, up and down between meltwater pools, on a route your guide chooses — before the final short climb into <strong>Lobuche (4,940 m)</strong>. At about eight hours it is a very long day, so take it at your own pace. Overnight in a teahouse.",
  ],
};

const KONGMA_LA_EAST: Stage = {
  key: "kongma-la-east",
  title: "Trek from Lobuche (4,940m) to Chhukung (4,730m) via Kongma La Pass (5,535m) (11 km, 8 Hrs Walk)",
  stay: CHHUKUNG,
  highPoint: KONGMA_LA,
  walkHours: 8,
  marks: ["kongma-la"],
  paras: [
    "The highest pass of the trek. You leave Lobuche early and start by crossing the <strong>Khumbu Glacier</strong> — an hour or more of rough walking over rubble and ice, up and down between meltwater pools, on a route your guide chooses. On the far side a steep, rocky climb leads up toward the pass.",
    "The <strong>Kongma La Pass (5,535 m)</strong> is a narrow rocky saddle of cairns and prayer flags, the highest point of the Three Passes trek. Behind you are the Khumbu Glacier, Pumori and the peaks around Everest; ahead, <strong>Makalu</strong>, <strong>Baruntse</strong>, <strong>Island Peak</strong> and <strong>Ama Dablam</strong>. The descent passes a string of small frozen lakes and then drops steeply over rock and grass.",
    "Lower down the trail eases into the Imja valley and reaches <strong>Chhukung (4,730 m)</strong>, the highest settlement in the valley, below the south face of Lhotse. At about eight hours it is a very long day, but all three passes are now behind you. Overnight in a teahouse.",
  ],
};

const CHHUKUNG_TENGBOCHE: Stage = {
  key: "chhukung-tengboche",
  title: "Trek from Chhukung (4,730m) to Tengboche (3,860m) (14 km, 6 Hrs Walk)",
  stay: TENGBOCHE,
  walkHours: 6,
  marks: ["tengboche"],
  paras: [
    "A long, easy descent with plenty of oxygen to spend. The trail follows the Imja valley down past stone-walled fields to <strong>Dingboche</strong>, with Ama Dablam ahead and Lhotse behind, then continues down through Orsho and Shomare to <strong>Pangboche (3,930 m)</strong>, one of the oldest Sherpa villages in the valley.",
    "Below Pangboche the first trees reappear. The trail drops through rhododendron forest to the Imja Khola, crosses it high above a gorge, and climbs gently through Deboche to the saddle of Tengboche.",
    "<strong>Tengboche (3,860 m)</strong> is the spiritual centre of the Khumbu. Its monastery, the largest in the region, stands on the ridge with Ama Dablam framed behind it, and visitors are welcome at the afternoon prayers — a peaceful end to the high part of the trek. Overnight in a teahouse.",
  ],
};

const RENJO_LA_WEST: Stage = {
  key: "renjo-la-west",
  title: "Trek from Gokyo (4,790m) to Lungden (4,380m) via Renjo La Pass (5,360m) (12 km, 8 Hrs Walk)",
  stay: LUNGDEN,
  highPoint: RENJO_LA,
  walkHours: 8,
  marks: ["renjo-la"],
  paras: [
    "An early start along the shore of the Gokyo lake and up the hillside to the west. The climb to the pass is long but on a good path, much of it a stone staircase built by local people, and it gets steeper toward the top. Look back often: the view grows with every step.",
    "The <strong>Renjo La Pass (5,360 m)</strong> has what many trekkers call the best view of the trip. Below you lie the turquoise Gokyo lake and the Ngozumpa Glacier, and across them rise <strong>Everest</strong>, <strong>Lhotse</strong>, <strong>Makalu</strong>, <strong>Cho Oyu</strong> and a long line of other peaks — all of the high Khumbu in one frame.",
    "The descent on the far side is steep and can be icy in the morning, then eases past the small Relama Tsho lake into the quiet upper <strong>Bhote Koshi valley</strong>. <strong>Lungden (4,380 m)</strong> is a few lodges on the old trade route to Tibet over the Nangpa La. At around eight hours it is a long day. Overnight in a teahouse.",
  ],
};

const RENJO_LA_EAST: Stage = {
  key: "renjo-la-east",
  title: "Trek from Lungden (4,380m) to Gokyo (4,790m) via Renjo La Pass (5,360m) (12 km, 8 Hrs Walk)",
  stay: GOKYO,
  highPoint: RENJO_LA,
  walkHours: 8,
  marks: ["renjo-la", "gokyo-lakes"],
  paras: [
    "The first of the three passes. You leave Lungden early and climb a broad, stony valley past the small Relama Tsho lake, then more steeply over rock and scree to the ridge. It is a long climb of nearly 1,000 m, so set a slow, steady pace and drink often.",
    "From the <strong>Renjo La Pass (5,360 m)</strong> the whole of the high Khumbu appears at once: the turquoise Gokyo lake and the Ngozumpa Glacier below you, and across them <strong>Everest</strong>, <strong>Lhotse</strong>, <strong>Makalu</strong> and <strong>Cho Oyu</strong>. Many trekkers rate it the finest view of the trip, and it is seen first thing as you top out.",
    "The descent to Gokyo follows a long stone staircase built by local people, steep in places and icy in the early season, then eases along the shore of the lake. <strong>Gokyo (4,790 m)</strong> is a cluster of lodges on the lakeshore beneath Gokyo Ri. At around eight hours it is a long day. Overnight in a teahouse.",
  ],
};

const LUNGDEN_NAMCHE: Stage = {
  key: "lungden-namche",
  title: "Trek from Lungden (4,380m) to Namche Bazaar (3,440m) via Thame (3,820m) (18 km, 7 Hrs Walk)",
  stay: NAMCHE,
  walkHours: 7,
  paras: [
    "A long, mostly downhill day down the <strong>Bhote Koshi valley</strong>, the old trade route between the Khumbu and Tibet. The trail passes Marlung and the yak pastures of Taranga, with the peaks of the Rolwaling range on the far side of the valley, and reaches <strong>Thame (3,820 m)</strong> in time for lunch.",
    "Thame is the home village of many famous Everest climbers, and its monastery, built against the cliff above the fields, is one of the oldest in the Khumbu. Below the village the trail drops through forest to Thamo and Samde, past prayer-wheel houses and mani walls, and on along the hillside to Namche.",
    "<strong>Namche Bazaar (3,440 m)</strong> feels like a city after the high passes: a hot shower, a proper coffee and a slice of apple pie at one of the bakeries are traditional at this point of the trek. Overnight in a teahouse.",
  ],
};

const LUNGDEN_THAME: Stage = {
  key: "lungden-thame",
  title: "Trek from Lungden (4,380m) to Thame (3,820m) (10 km, 4 Hrs Walk)",
  stay: THAME,
  walkHours: 4,
  marks: [],
  paras: [
    "A short, easy day down the <strong>Bhote Koshi valley</strong>, the old trade route between the Khumbu and Tibet over the Nangpa La. The trail passes Marlung and the yak pastures of Taranga, with the peaks of the Rolwaling range across the valley and the river cutting a deep gorge below.",
    "You reach <strong>Thame (3,820 m)</strong> by lunchtime, with the afternoon free to visit its monastery, built against the cliff above the village and one of the oldest in the Khumbu. In May it holds its own Mani Rimdu masked-dance festival.",
    "Thame is the home village of many famous Everest climbers, and a quiet, traditional place compared with the main trail — a good first night down from the passes, with fields, stone houses and yaks all around. Overnight in a teahouse.",
  ],
};

const THAME_NAMCHE: Stage = {
  key: "thame-namche",
  title: "Trek from Thame (3,820m) to Namche Bazaar (3,440m) (9 km, 4 Hrs Walk)",
  stay: NAMCHE,
  walkHours: 4,
  paras: [
    "An easy morning's walk. Below Thame the trail drops into forest and crosses the Bhote Koshi, then passes through Thamo and Samde, with prayer-wheel houses, carved mani walls and the small hydroelectric plant that lights the villages of the Khumbu.",
    "From Thamo the trail contours along the hillside above the river, through rhododendron and pine, with <strong>Kongde Ri</strong> across the valley, and comes into Namche from the west, past the monastery above the village.",
    "<strong>Namche Bazaar (3,440 m)</strong> feels like a city after the high passes. You arrive by lunchtime, with the afternoon free for a hot shower, a coffee at one of the bakeries and a last browse of the shops. Overnight in a teahouse.",
  ],
};

const NAMCHE_THAME: Stage = {
  key: "namche-thame",
  title: "Trek from Namche Bazaar (3,440m) to Thame (3,820m) (9 km, 4 Hrs Walk)",
  stay: THAME,
  walkHours: 4,
  paras: [
    "Today you leave the main Everest trail and head west into the <strong>Bhote Koshi valley</strong>, the old trade route between the Khumbu and Tibet. The path climbs out of Namche past the monastery above the village and contours along the hillside through rhododendron and pine, with <strong>Kongde Ri</strong> across the valley.",
    "It passes through the villages of Samde and Thamo, with prayer-wheel houses and long carved mani walls, then crosses the Bhote Koshi and climbs to the fields of Thame. It is a short, gentle day that helps your acclimatisation.",
    "<strong>Thame (3,820 m)</strong> is the home village of many famous Everest climbers, and its monastery, built against the cliff above the fields, is one of the oldest in the Khumbu. In the afternoon a walk up to the monastery is the natural way to spend the time and gain a little height. Overnight in a teahouse.",
  ],
};

const ACCLIMATISATION_THAME: Stage = {
  key: "thame-acclimatisation",
  title: "Acclimatization Day in Thame (3,820m)",
  stay: THAME,
  walkHours: 0,
  marks: ["acclimatisation"],
  paras: [
    "An extra day to acclimatise before the high ground of the Renjo La. The rule is to climb high during the day and come back down to sleep, and the hillside above Thame is ideal for it.",
    "In the morning you climb past <strong>Thame Gompa</strong>, the monastery built against the cliff above the village, and on up the slope behind it, gaining 400 to 500 m over two to three hours. From the ridge the view takes in <strong>Kongde Ri</strong>, <strong>Thamserku</strong> and the peaks of the Rolwaling range, with the Bhote Koshi valley stretching north toward Tibet.",
    "Back in Thame there is a long lunch and a quiet afternoon among the fields and stone houses. In the evening your guide checks everyone's oxygen saturation with a pulse oximeter. Overnight in a teahouse.",
  ],
};

const THAME_LUNGDEN: Stage = {
  key: "thame-lungden",
  title: "Trek from Thame (3,820m) to Lungden (4,380m) (10 km, 5 Hrs Walk)",
  stay: LUNGDEN,
  walkHours: 5,
  paras: [
    "The trail climbs gently up the <strong>Bhote Koshi valley</strong>, the old trade route to Tibet over the Nangpa La, past the yak pastures of Taranga and the hamlet of Marlung. Tibetan traders still drive yak trains down this valley in season, and you may share the trail with them.",
    "The valley is wide, open and quiet, with almost no other trekkers, and the peaks of the Rolwaling range line its western side. Walk slowly — you gain more than 500 m today.",
    "<strong>Lungden (4,380 m)</strong> is a few lodges at the foot of the Renjo La. Arriving in the early afternoon leaves time to rest and prepare your daypack. Get to bed early: tomorrow is the first of the three passes, and it starts before dawn. Overnight in a teahouse.",
  ],
};

const GOKYO_THAGNAK: Stage = {
  key: "gokyo-thagnak",
  title: "Trek from Gokyo (4,790m) to Thagnak (4,700m) (3 km, 2 Hrs Walk)",
  stay: THAGNAK,
  walkHours: 2,
  paras: [
    "A short day that sets you up for the Cho La. From Gokyo the trail drops off the lakeshore onto the <strong>Ngozumpa Glacier</strong> and crosses it — about an hour of rough walking over rubble-covered ice, past grey meltwater pools, on a route your guide picks as the glacier shifts from season to season.",
    "On the far side the trail climbs the moraine wall to <strong>Thagnak (4,700 m)</strong>, a small cluster of lodges at the western foot of the Cho La. You arrive by late morning.",
    "The rest of the day is for rest: dry your kit, check your boots and crampons or microspikes with your guide, eat well and drink plenty. Get to bed early, as tomorrow's crossing starts before dawn. Overnight in a teahouse.",
  ],
};

const KALA_PATTHAR_LOBUCHE: Stage = {
  key: "kala-patthar-lobuche",
  title: "Hike to Kala Patthar (5,545m) and Trek to Lobuche (4,940m) (9 km, 6 Hrs Walk)",
  stay: LOBUCHE,
  highPoint: KALA_PATTHAR,
  walkHours: 6,
  marks: ["kala-patthar"],
  paras: [
    KALA_PATTHAR_VIEW,
    "After photos you come back down to Gorak Shep for a hot breakfast and walk back along the moraine of the Khumbu Glacier to Lobuche, arriving in the early afternoon.",
    "<strong>Lobuche (4,940 m)</strong> is the starting point for the Kongma La, the last and highest of the three passes. Spend the afternoon resting, eat well and get to bed early: tomorrow starts with the crossing of the Khumbu Glacier. Overnight in a teahouse.",
  ],
};

// ---------------------------------------------------------------------------
// Everest View: Khumjung and Tengboche
// ---------------------------------------------------------------------------

const EVEREST_VIEW_DAY: Stage = {
  key: "everest-view-day",
  title: "Hike to Everest View Hotel (3,880m) and Khumjung (3,780m), Overnight in Namche Bazaar (3,440m)",
  stay: NAMCHE,
  highPoint: EVEREST_VIEW_HOTEL,
  walkHours: 5,
  marks: ["everest-view", "acclimatisation"],
  paras: [
    "The day the trek is named for. You climb steeply out of Namche past the Syangboche airstrip to the <strong>Everest View Hotel (3,880 m)</strong>, once listed as the highest-placed hotel in the world. From its terrace, on a clear morning, the whole skyline opens up: <strong>Everest (8,849 m)</strong> above the Nuptse–Lhotse ridge, <strong>Ama Dablam (6,812 m)</strong>, <strong>Thamserku</strong> and <strong>Kangtega</strong>. Tea on the terrace with that view is the moment to linger.",
    "From the hotel the trail drops to <strong>Khumjung (3,780 m)</strong>, the largest Sherpa village in the Khumbu, spread across a shelf of potato fields beneath the sacred peak of Khumbila. Here you can visit the school Sir Edmund Hillary founded in 1961 and the monastery that keeps a 'yeti scalp' in a glass case; next door, Khunde has the hospital Hillary built a few years later.",
    "You walk back to Namche in the afternoon by the trail past the national park visitor centre, which has a good small museum on Sherpa life and the history of Everest. In the evening there is time for the bakeries and shops of the bazaar. Overnight in a teahouse.",
  ],
};

const NAMCHE_KHUMJUNG: Stage = {
  key: "namche-khumjung",
  title: "Trek from Namche Bazaar (3,440m) to Khumjung (3,780m) via Everest View Hotel (3,880m) (5 km, 3 Hrs Walk)",
  stay: KHUMJUNG,
  highPoint: EVEREST_VIEW_HOTEL,
  walkHours: 3,
  marks: ["everest-view"],
  paras: [
    "A short day with one of the great views of the trek. You climb steeply out of Namche past the Syangboche airstrip to the <strong>Everest View Hotel (3,880 m)</strong>, once listed as the highest-placed hotel in the world. From its terrace, on a clear morning, <strong>Everest (8,849 m)</strong> rises above the Nuptse–Lhotse ridge, with <strong>Ama Dablam (6,812 m)</strong>, <strong>Thamserku</strong> and <strong>Kangtega</strong> around it. Tea on the terrace is the moment to linger.",
    "From the hotel the trail drops to <strong>Khumjung (3,780 m)</strong>, the largest Sherpa village in the Khumbu, on a shelf of potato fields beneath the sacred peak of Khumbila. In the afternoon there is time to visit the Hillary School, founded in 1961, and the monastery with its 'yeti scalp', and to walk over to neighbouring Khunde and its hospital.",
    "Sleeping in Khumjung rather than Namche is quieter and more traditional — stone houses with green roofs, yaks in the lanes and fields all around. Overnight in a teahouse.",
  ],
};

const KHUMJUNG_TENGBOCHE: Stage = {
  key: "khumjung-tengboche",
  title: "Trek from Khumjung (3,780m) to Tengboche (3,860m) (8 km, 5 Hrs Walk)",
  stay: TENGBOCHE,
  walkHours: 5,
  marks: ["tengboche"],
  paras: [
    "From Khumjung the trail drops gently to rejoin the main Everest trail at Kyangjuma and contours along the valley wall with an almost continuous view of <strong>Everest</strong>, <strong>Lhotse</strong>, <strong>Nuptse</strong> and <strong>Ama Dablam</strong> ahead — the stretch that appears in most photographs of the Khumbu.",
    "At <strong>Phunki Thanga (3,250 m)</strong> the path drops to the Dudh Koshi, where water-driven prayer wheels turn in the stream, and then climbs about 600 m through rhododendron, fir and birch forest to the ridge at Tengboche. Look out for Himalayan tahr and danphe pheasants on the way.",
    "<strong>Tengboche (3,860 m)</strong> is the spiritual centre of the Khumbu. Its monastery, the largest in the region, stands on a saddle with Ama Dablam framed behind it, and visitors are welcome at the afternoon prayers — chanting, drums and long horns, with the mountain turning pink outside. Overnight in a teahouse.",
  ],
};

// ---------------------------------------------------------------------------
// The old approach from Jiri, and the shorter one from Salleri
// ---------------------------------------------------------------------------

const DRIVE_TO_JIRI: Stage = {
  key: "ktm-jiri",
  title: "Drive from Kathmandu (1,400m) to Jiri (1,905m) (188 km, 8 Hours Drive)",
  stay: JIRI,
  walkHours: 0,
  marks: ["drive-in"],
  paras: [
    "An early start for the drive east out of the Kathmandu Valley. The road follows the Arniko Highway past Dhulikhel and down into the valley of the <strong>Sun Koshi</strong>, then turns off at Lamosangu and winds up through terraced hills to <strong>Charikot</strong>, the district town of Dolakha, with views north to the snows of Gauri Shankar on a clear day.",
    "From Charikot the road continues over the ridges to <strong>Jiri</strong>. The whole drive is about 188 km and takes around eight hours with stops for tea and lunch — longer if traffic is heavy leaving the city or the road is slow after rain.",
    "<strong>Jiri (1,905 m)</strong> is a busy market town in a green, fertile valley, home to the Jirel people. Before the Lukla airstrip was built in 1964, every expedition to Everest walked in through these hills, and from here you follow in their footsteps. Overnight in a teahouse.",
  ],
};

const JIRI_BHANDAR: Stage = {
  key: "jiri-bhandar",
  title: "Trek from Jiri (1,905m) to Bhandar (2,190m) via Deurali Pass (2,705m) (18 km, 7 Hrs Walk)",
  stay: BHANDAR,
  highPoint: DEURALI,
  walkHours: 7,
  marks: [],
  paras: [
    "The first walking day sets the pattern for the walk in: up one ridge, down to a river, and up the next. From Jiri the trail climbs through forest and terraced fields to a ridge, then drops steeply to <strong>Shivalaya (1,767 m)</strong> on the Khimti Khola, a small bazaar where most groups stop for lunch.",
    "After lunch comes the long climb of the day, about 950 m up through the villages of Sangbadanda and Kosaribas to the <strong>Deurali Pass (2,705 m)</strong>, a ridge-top line of mani walls, chortens and prayer flags. On a clear day the first snow peaks of the Rolwaling and Numbur ranges appear to the north.",
    "From the pass the trail drops gently through fields to <strong>Bhandar (2,190 m)</strong>, a Sherpa village of chortens, a monastery and terraced fields — the first of many Buddhist villages on the route. It is a full first day, so take it steadily. Overnight in a teahouse.",
  ],
};

const BHANDAR_SETE: Stage = {
  key: "bhandar-sete",
  title: "Trek from Bhandar (2,190m) to Sete (2,575m) (15 km, 7 Hrs Walk)",
  stay: SETE,
  walkHours: 7,
  paras: [
    "The trail descends from Bhandar through terraced fields and small villages to the <strong>Likhu Khola</strong>, then follows the river upstream on a pleasant path through woodland and over suspension bridges to <strong>Kenja (1,630 m)</strong>, a market village of Sherpa and Newar families where you stop for lunch.",
    "The afternoon is the hardest climb of the walk in so far: nearly 950 m straight up the ridge from Kenja, steep and relentless, through terraces and then oak and rhododendron forest. Take it slowly, with plenty of rests and water.",
    "<strong>Sete (2,575 m)</strong> is a small, quiet hillside village with a monastery and a few lodges, high on the ridge with views back over the hills you have crossed. After a big day of descent and ascent, an early night is welcome. Overnight in a teahouse.",
  ],
};

const SETE_JUNBESI: Stage = {
  key: "sete-junbesi",
  title: "Trek from Sete (2,575m) to Junbesi (2,675m) via Lamjura La (3,530m) (14 km, 7 Hrs Walk)",
  stay: JUNBESI,
  highPoint: LAMJURA_LA,
  walkHours: 7,
  paras: [
    "The trail continues up the ridge above Sete through Dagchu and Goyem, climbing steadily through some of the finest forest of the whole trek: rhododendron, magnolia, oak and pine, hung with moss and lichen and — in spring — a blaze of red and pink blossom.",
    "The <strong>Lamjura La (3,530 m)</strong>, draped in prayer flags, is the highest point between Jiri and Namche Bazaar. In winter and early spring there can be snow on the path, and it is often misty, so dress warmly. From the pass the trail drops through forest into the valley of the Junbesi Khola.",
    "<strong>Junbesi (2,675 m)</strong> is one of the loveliest Sherpa villages in Solu: stone houses, a monastery, a school founded by Sir Edmund Hillary and the white peak of <strong>Numbur (6,957 m)</strong> at the head of the valley. Above the village, an hour's walk away, is Thubten Choling, one of the largest Tibetan Buddhist monastic communities in Nepal. Overnight in a teahouse.",
  ],
};

const TAKSINDU_AND_NUNTHALA =
  "The trail then climbs through forest to the <strong>Taksindu La (3,071 m)</strong> and the monastery just below it, with views of Numbur and Karyolung and down into the deep gorge of the Dudh Koshi. From the pass a long, steep descent through rhododendron and pine forest brings you to <strong>Nunthala (2,220 m)</strong>, also called Manidingma, a village of lodges, orchards and mani walls. Overnight in a teahouse.";

const JUNBESI_NUNTHALA: Stage = {
  key: "junbesi-nunthala",
  title: "Trek from Junbesi (2,675m) to Nunthala (2,220m) via Taksindu La (3,071m) (16 km, 7 Hrs Walk)",
  stay: NUNTHALA,
  highPoint: TAKSINDU_LA,
  walkHours: 7,
  paras: [
    "A day with a special moment early on. The trail climbs out of Junbesi to a ridge near Salung, and on a clear morning you get your <strong>first view of Everest</strong> — a distant summit far to the north-east, with Makalu, Chamlang and other peaks of the Mahalangur range around it.",
    "From the ridge the trail drops to the Ringmo Khola and climbs to <strong>Ringmo (2,720 m)</strong>, a village of apple orchards whose cider, juice and apple pie are famous along the trail. Here the trail from Salleri joins from the south.",
    TAKSINDU_AND_NUNTHALA,
  ],
};

const DRIVE_TO_SALLERI: Stage = {
  key: "ktm-salleri",
  title: "Drive from Kathmandu (1,400m) to Salleri (2,390m) (270 km, 10 Hours Drive)",
  stay: SALLERI,
  walkHours: 0,
  marks: ["drive-in"],
  paras: [
    "An early start for a long drive east by jeep. The road leaves the Kathmandu Valley past Dhulikhel and follows the BP Highway down toward Sindhuli, then turns north across the <strong>Sun Koshi</strong> and climbs through the hill towns of Okhaldhunga district, with terraced fields stretching across the ridges on every side.",
    "The road is paved most of the way and the drive takes around nine to ten hours with stops for tea and lunch — longer if traffic is heavy leaving the city or the road is slow after rain. On a clear afternoon the first snow peaks appear as you climb toward Solukhumbu.",
    "<strong>Salleri (2,390 m)</strong> is the district headquarters of Solukhumbu, beside the airstrip town of Phaplu, where Sir Edmund Hillary founded a hospital in 1975. It is a pleasant, busy town with good lodges, and the walking begins here tomorrow morning. Overnight in a teahouse.",
  ],
};

const SALLERI_NUNTHALA: Stage = {
  key: "salleri-nunthala",
  title: "Trek from Salleri (2,390m) to Nunthala (2,220m) via Taksindu La (3,071m) (20 km, 7 Hrs Walk)",
  stay: NUNTHALA,
  highPoint: TAKSINDU_LA,
  walkHours: 7,
  paras: [
    "The first walking day. From Salleri the trail passes through Phaplu, below the hilltop <strong>Chiwong Monastery</strong>, and follows the old trade route north through pine forest and farmland, with the first snow peaks of the Numbur range ahead.",
    "It joins the classic route from Jiri at <strong>Ringmo (2,720 m)</strong>, a village of apple orchards whose cider, juice and apple pie are famous along the trail, and the natural stop for lunch.",
    TAKSINDU_AND_NUNTHALA,
  ],
};

const NUNTHALA_BUPSA: Stage = {
  key: "nunthala-bupsa",
  title: "Trek from Nunthala (2,220m) to Bupsa (2,350m) (15 km, 7 Hrs Walk)",
  stay: BUPSA,
  walkHours: 7,
  paras: [
    "The trail drops steeply from Nunthala to the <strong>Dudh Koshi</strong> — at about 1,500 m, the lowest point of the trek — and crosses the river on a long suspension bridge. From here on you follow the Dudh Koshi north all the way to the Khumbu.",
    "On the far side the trail climbs through terraced fields to <strong>Jubing (1,680 m)</strong>, a Rai village of thatched houses, millet and banana trees, and on to <strong>Kharikhola (2,070 m)</strong>, a large village with a monastery and the busy sound of mule trains carrying supplies up toward Lukla.",
    "A last steep climb above Kharikhola brings you to <strong>Bupsa (2,350 m)</strong>, a ridge-top Sherpa village with a small monastery and views back over the gorge. Overnight in a teahouse.",
  ],
};

const BUPSA_PAIYA: Stage = {
  key: "bupsa-paiya",
  title: "Trek from Bupsa (2,350m) to Paiya (2,730m) (10 km, 6 Hrs Walk)",
  stay: PAIYA,
  walkHours: 6,
  paras: [
    "The trail climbs from Bupsa through a beautiful forest of oak, rhododendron and bamboo, where grey langur monkeys are often seen, with views down into the Dudh Koshi gorge and up to <strong>Khatang</strong> and other peaks to the north.",
    "It reaches the <strong>Khari La</strong>, a forested pass at about 3,000 m decorated with prayer flags, and then follows a trail cut into the steep hillside, crossing side streams on small bridges, with the trail from Lukla now not far away across the valley.",
    "<strong>Paiya (2,730 m)</strong>, also called Puiyan, is a small village of lodges in the forest, a day's walk below Lukla. You are now very close to the main Everest trail, and the quiet days of the lower hills are coming to an end. Overnight in a teahouse.",
  ],
};

const PAIYA_PHAKDING: Stage = {
  key: "paiya-phakding",
  title: "Trek from Paiya (2,730m) to Phakding (2,610m) via Surke (2,290m) (16 km, 7 Hrs Walk)",
  stay: PHAKDING,
  walkHours: 7,
  paras: [
    "From Paiya the trail crosses a small forested ridge and drops into the valley of the Surke Khola to <strong>Surke (2,290 m)</strong>, a small village below Lukla, where the jeep road from Kathmandu now ends. It is a good spot for lunch.",
    "From Surke the trail climbs to <strong>Chheplung (2,660 m)</strong>, where it joins the main trail from Lukla, and suddenly you are among trekkers who flew in that morning. The route follows the <strong>Dudh Koshi</strong> through Ghat, past carved mani stones, prayer wheels and suspension bridges strung with prayer flags.",
    "<strong>Phakding (2,610 m)</strong> is a riverside village of lodges, and the end of the walk in. After a week of ridges and river crossings you are fit, and well prepared for the climb to Namche Bazaar tomorrow. Overnight in a teahouse.",
  ],
};

// ---------------------------------------------------------------------------
// The jeep road to Surke
// ---------------------------------------------------------------------------

const DRIVE_TO_SURKE: Stage = {
  key: "ktm-surke",
  title: "Drive from Kathmandu (1,400m) to Surke (2,290m) (330 km, 14 Hours Drive)",
  stay: SURKE,
  walkHours: 0,
  marks: ["drive-in"],
  paras: [
    "A long day on the road instead of the flight to Lukla. The jeep leaves Kathmandu at around 5 a.m. and heads east on the BP Highway toward Sindhuli, then north across the <strong>Sun Koshi</strong> and up through the hills of Okhaldhunga to <strong>Salleri (2,390 m)</strong>, the district town of Solukhumbu, at the end of the paved road. That part takes nine to ten hours with stops for meals.",
    "Beyond Salleri the road becomes an unpaved mountain track, cut into the hillsides above the Dudh Koshi through Nunthala and Kharikhola. It is rough, slow and spectacular, and after rain it can be muddy or blocked by small landslides; if the road is very slow, your guide may stop for the night at Salleri and continue in the morning. The whole drive is about 14 hours.",
    "<strong>Surke (2,290 m)</strong> is a small village in the valley below Lukla where the road ends. The drive avoids the weather delays of the Lukla flight and the early-morning transfer to Ramechhap, at the cost of a very long day. Overnight in a teahouse.",
  ],
};

const SURKE_PHAKDING: Stage = {
  key: "surke-phakding",
  title: "Trek from Surke (2,290m) to Phakding (2,610m) (8 km, 4 Hrs Walk)",
  stay: PHAKDING,
  walkHours: 4,
  paras: [
    "A short first walking day to stretch your legs after the drive. From Surke the trail climbs through forest, with the Lukla airstrip on the ridge above, to <strong>Chheplung (2,660 m)</strong>, where it joins the main Everest trail from Lukla.",
    "From Chheplung the route follows the <strong>Dudh Koshi</strong> — the 'milk river', named for its glacial colour — through Ghat, past carved mani stones, prayer wheels and the first suspension bridges strung with prayer flags. Your guide registers the group's Khumbu Pasang Lhamu Rural Municipality permit on the way.",
    "<strong>Phakding (2,610 m)</strong> is a riverside village of lodges where you arrive in the early afternoon, with time to rest or walk up to the small monastery above the village. Overnight in a teahouse.",
  ],
};

const NAMCHE_SURKE: Stage = {
  key: "namche-surke",
  title: "Trek from Namche Bazaar (3,440m) to Surke (2,290m) (18 km, 7 Hrs Walk)",
  stay: SURKE,
  walkHours: 7,
  marks: [],
  paras: [
    "The last walking day. The trail drops steeply from Namche through the pine forest to the Hillary Bridge, then follows the Dudh Koshi down past Jorsalle and Monjo, where you leave the national park, and on to Phakding for lunch.",
    "After Phakding you pass Ghat and reach <strong>Chheplung</strong>, where the trail to Lukla climbs to the right. Instead you take the path down through the forest into the valley of the Surke Khola — no last climb to Lukla, and no flight to wait for.",
    "<strong>Surke (2,290 m)</strong> is a small village where the jeep road ends. The evening is traditionally a celebration with your guide and porters, who have carried you through the trek, and the usual moment for tips, which are expected in Nepalese trekking culture and gratefully received. Overnight in a teahouse.",
  ],
};

const DRIVE_SURKE_TO_KATHMANDU: Stage = {
  key: "surke-ktm",
  title: "Drive from Surke (2,290m) to Kathmandu (1,400m) (330 km, 14 Hours Drive)",
  stay: KATHMANDU,
  walkHours: 0,
  marks: ["drive-out"],
  paras: [
    "A long day on the road back to the capital. The jeep leaves Surke early along the unpaved mountain track above the Dudh Koshi, through Kharikhola and Nunthala to <strong>Salleri (2,390 m)</strong>, where the paved road begins. This first part is slow and bumpy, and after rain it can be muddy or blocked by small landslides.",
    "From Salleri the road descends through the hills of Okhaldhunga, crosses the Sun Koshi and follows the BP Highway back toward Kathmandu. The whole journey takes about 14 hours with stops for meals, longer if traffic is heavy coming into the city.",
    "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel for a long hot shower. Tomorrow is a spare day, in case the road has held you up. Overnight in Kathmandu.",
  ],
};

// ---------------------------------------------------------------------------
// The packages
// ---------------------------------------------------------------------------

/** Namche to Dingboche with both acclimatisation days, as on the classic trek. */
const NAMCHE_TO_DINGBOCHE = [PHAKDING_NAMCHE, ACCLIMATISATION_NAMCHE, NAMCHE_TENGBOCHE, TENGBOCHE_DINGBOCHE, ACCLIMATISATION_DINGBOCHE];

/** Up to base camp from Phakding, then Kala Patthar and the walk out to Lukla. */
const EBC_CLASSIC = [...NAMCHE_TO_DINGBOCHE, DINGBOCHE_LOBUCHE, LOBUCHE_GORAK_SHEP_EBC, KALA_PATTHAR_PHERICHE, PHERICHE_NAMCHE, NAMCHE_LUKLA];

/** Phakding up the Gokyo valley to the lakes. */
const UP_TO_GOKYO = [PHAKDING_NAMCHE, ACCLIMATISATION_NAMCHE, NAMCHE_DOLE, DOLE_MACHHERMO, MACHHERMO_GOKYO];

/** Gokyo over the Cho La to base camp, then down via Pheriche to Lukla. */
const CHO_LA_TO_EBC = [
  ...UP_TO_GOKYO,
  GOKYO_RI_THAGNAK,
  CHO_LA_EAST,
  DZONGLA_LOBUCHE,
  LOBUCHE_GORAK_SHEP_EBC,
  KALA_PATTHAR_PHERICHE,
  PHERICHE_NAMCHE,
  NAMCHE_LUKLA,
];

/** Phakding to Chhukung, then the Kongma La to Lobuche and base camp. */
const VIA_KONGMA_LA = [
  PHAKDING_NAMCHE,
  ACCLIMATISATION_NAMCHE,
  NAMCHE_TENGBOCHE,
  TENGBOCHE_DINGBOCHE,
  DINGBOCHE_CHHUKUNG,
  CHHUKUNG_RI_DAY,
  KONGMA_LA_WEST,
  LOBUCHE_GORAK_SHEP_EBC,
];

/** Base camp to Gokyo over the Cho La, the Gokyo Ri day, then the Renjo La back to Namche. */
const CHO_LA_AND_RENJO_LA = [KALA_PATTHAR_DZONGLA, CHO_LA_WEST, THAGNAK_GOKYO, GOKYO_RI_AND_FIFTH_LAKE, RENJO_LA_WEST, LUNGDEN_NAMCHE, NAMCHE_LUKLA];

/** All three passes clockwise from Phakding: Kongma La, Cho La, Renjo La. */
const THREE_PASSES_CLOCKWISE = [...VIA_KONGMA_LA, ...CHO_LA_AND_RENJO_LA];

/** Namche to Lukla anticlockwise: Renjo La, Cho La, base camp, Kongma La. */
const ANTICLOCKWISE_FROM_LUNGDEN = [
  RENJO_LA_EAST,
  GOKYO_RI_AND_FIFTH_LAKE,
  GOKYO_THAGNAK,
  CHO_LA_EAST,
  DZONGLA_LOBUCHE,
  LOBUCHE_GORAK_SHEP_EBC,
  KALA_PATTHAR_LOBUCHE,
  KONGMA_LA_EAST,
  CHHUKUNG_TENGBOCHE,
  TENGBOCHE_NAMCHE,
  NAMCHE_LUKLA,
];

/** Gokyo, then down to Phortse and up the Khumbu valley to base camp — no pass. */
const GOKYO_THEN_EBC = [
  ...UP_TO_GOKYO,
  GOKYO_RI_AND_FIFTH_LAKE,
  GOKYO_PHORTSE,
  PHORTSE_DINGBOCHE,
  DINGBOCHE_LOBUCHE,
  LOBUCHE_GORAK_SHEP_EBC,
  KALA_PATTHAR_PHERICHE,
  PHERICHE_NAMCHE,
  NAMCHE_LUKLA,
];

const JIRI_TO_PHAKDING = [DRIVE_TO_JIRI, JIRI_BHANDAR, BHANDAR_SETE, SETE_JUNBESI, JUNBESI_NUNTHALA, NUNTHALA_BUPSA, BUPSA_PAIYA, PAIYA_PHAKDING];
const SALLERI_TO_PHAKDING = [DRIVE_TO_SALLERI, SALLERI_NUNTHALA, NUNTHALA_BUPSA, BUPSA_PAIYA, PAIYA_PHAKDING];
const SURKE_TO_PHAKDING = [DRIVE_TO_SURKE, SURKE_PHAKDING];

const CLOSING = {
  ebc: "From the Lukla airstrip to the foot of the Khumbu Icefall and the summit view from Kala Patthar, the Everest Base Camp trek is a journey through the heart of Sherpa country.",
  heli: "From the Lukla airstrip to the foot of the Khumbu Icefall, and back down the whole valley by air, it is a trek few people forget.",
  gokyo: "From the turquoise Gokyo lakes to the foot of the Khumbu Icefall, you have seen both of the Khumbu's great valleys and four of the world's 8,000 m peaks.",
  gokyoHeli: "From the Sherpa villages of the Dudh Koshi to the Gokyo lakes and the summit of Gokyo Ri, and back down the whole valley by air, it is a trek few people forget.",
  choLa: "From the Gokyo lakes over the ice of the Cho La to the foot of the Khumbu Icefall, you have crossed one of the Himalaya's classic high passes.",
  passes: "Over the high passes of the Khumbu to the foot of the Khumbu Icefall, you have walked one of the great trekking routes on earth.",
  view: "From the Lukla airstrip to the terrace of the Everest View Hotel, you have seen Everest with your own eyes and walked through the heart of Sherpa country.",
  jiri: "From the green hills of Jiri to the foot of the Khumbu Icefall, you have walked the whole of the pioneers' route to Everest, step by step.",
  salleri: "From the hills of Solu to the foot of the Khumbu Icefall, you have walked to Everest the old way, watching the mountains come closer day by day.",
};

const HERO = {
  ebcTrekker: "big-sky-treks/everest-base-camp-trek/1776048781910-everest-base-camp-trek-hero",
  everestNuptse: "big-sky-treks/everest-base-camp-trek/1776048794241-everest-base-camp-trek-gallery-5",
  namche: "big-sky-treks/everest-base-camp-trek/1776048759254-everest-base-camp-trek-gallery-2",
  amaDablam: "big-sky-treks/everest-base-camp-trek/1776048766301-everest-base-camp-trek-gallery-3",
  gorakShep: "big-sky-treks/ebc-chola-pass-trek/1776482642246-chola-pass-trek-gallery-2",
  gokyo: "big-sky-treks/gokyo-lake-trek/1776612041442-gokyo-lake-trek-hero",
  gokyoSunset: "big-sky-treks/gokyo-lake-trek/1776612036084-gokyo-lake-trek-gallery-3",
  gokyoReflection: "big-sky-treks/gokyo-lake-trek/1776612031282-gokyo-lake-trek-gallery-2",
  choLa: "big-sky-treks/ebc-chola-pass-trek/1776482638147-chola-pass-trek-gallery-1",
  choLaTrekkers: "big-sky-treks/ebc-chola-pass-trek/1776482652232-chola-pass-trek-gallery-3",
  khumbuPeaks: "big-sky-treks/ebc-chola-pass-trek/1776482658630-chola-pass-trek-hero",
  kongmaLake: "big-sky-treks/ebc-kongma-la-pass-trek/1776313159246-kongma-la-pass-trek-hero",
  kongmaMoraine: "big-sky-treks/ebc-kongma-la-pass-trek/1776313183317-Kongma-La-pass-gallery-1",
  threePassYak: "big-sky-treks/three-pass-trek/1776480310857-three-pass-trek-hero__1_",
  threePassSummit: "big-sky-treks/three-pass-trek/1776480464618-three-pass-trek-gallery-1",
  everestSunrise: "big-sky-treks/three-pass-trek/1776479803092-three-pass-trek-gallery-5",
  passCairn: "big-sky-treks/three-pass-trek/1776479776263-three-pass-trek-gallery-4",
  renjoView: "big-sky-treks/renjo-la-pass-trek/1776503896467-renjo-la-pass-trek-gallery-1",
  renjoSteps: "big-sky-treks/renjo-la-pass-trek/1776503901586-renjo-la-pass-trek-gallery-2",
  everestView: "big-sky-treks/everest-view-trek/1776668314400-everest-view-trek-hero",
  everestViewTrail: "big-sky-treks/everest-view-trek/1776668319949-everest-view-trek-gallery-4",
  namcheAbove: "big-sky-treks/everest-view-trek/1776668310331-everest-view-trek-gallery-3",
  trailAboveNamche: "big-sky-treks/ebc-chola-pass-trek/1776482666560-chola-pass-trek-gallery-5",
};

export const EVEREST_TREKS: EverestTrek[] = [
  // 1. Everest Base Camp ------------------------------------------------------
  {
    title: "Everest Base Camp Trek 12 Days",
    family: "ebc",
    heroImage: HERO.trailAboveNamche,
    angle: "This is the trek on its own, Kathmandu to Kathmandu: day 1 is the flight to Lukla and day 12 the flight back, with no arrival or departure days in the package, for travellers who are already in Nepal or would rather book their own hotel. The route is the full classic one, with acclimatisation days at Namche Bazaar and Dingboche.",
    stages: [FLY_IN_FROM_HOTEL, ...EBC_CLASSIC, flyOutToHotel(CLOSING.ebc)],
  },
  {
    title: "Everest Base Camp Trek 14 Days",
    family: "ebc",
    heroImage: HERO.ebcTrekker,
    angle: "This is the standard itinerary: you fly to Lukla the morning after you arrive, with acclimatisation days at Namche Bazaar and Dingboche on the way up.",
    stages: [arrival("flight"), FLY_IN, ...EBC_CLASSIC, FLY_OUT, departure(CLOSING.ebc)],
  },
  {
    title: "Everest Base Camp Trek 15 Days",
    family: "ebc",
    heroImage: HERO.everestNuptse,
    angle: "This version adds a day in Kathmandu before the flight to Lukla, for a guided tour of the valley's heritage sites while your permits and flights are confirmed.",
    stages: [arrival("tour"), kathmanduTour("flight"), FLY_IN, ...EBC_CLASSIC, FLY_OUT, departure(CLOSING.ebc)],
  },
  {
    title: "Everest Base Camp Trek 16 Days",
    family: "ebc",
    heroImage: HERO.amaDablam,
    angle: "This version adds a sightseeing and preparation day in Kathmandu before the trek and a spare day after it, so a weather delay on the Lukla flight never puts your flight home at risk.",
    stages: [arrival("tour"), kathmanduTour("flight"), FLY_IN, ...EBC_CLASSIC, FLY_OUT_BEFORE_FREE_DAY, freeDay("flight"), departure(CLOSING.ebc)],
  },
  {
    title: "Everest Base Camp Trek with Helicopter Return 11 Days",
    family: "ebc",
    heroImage: HERO.gorakShep,
    angle: "The ascent is the full classic route with both acclimatisation days; the time is saved at the end, where a helicopter from Gorak Shep replaces the three-day walk back to Lukla and the flight to Kathmandu.",
    stages: [
      arrival("flight"),
      FLY_IN,
      ...NAMCHE_TO_DINGBOCHE,
      DINGBOCHE_LOBUCHE,
      LOBUCHE_GORAK_SHEP_EBC,
      HELI_FROM_GORAK_SHEP,
      departure(CLOSING.heli),
    ],
  },

  // 2. Everest Base Camp and Gokyo Lakes ---------------------------------------
  {
    title: "Everest Base Camp and Gokyo Lakes Trek 17 Days",
    family: "ebc-gokyo",
    heroImage: HERO.gokyo,
    angle: "There is no high pass on this route: after Gokyo you descend to the Sherpa village of Phortse and climb the Khumbu valley to Lobuche, already well acclimatised. You fly to Lukla the morning after you arrive.",
    stages: [arrival("flight"), FLY_IN, ...GOKYO_THEN_EBC, FLY_OUT, departure(CLOSING.gokyo)],
  },
  {
    title: "Everest Base Camp and Gokyo Lakes Trek 18 Days",
    family: "ebc-gokyo",
    heroImage: HERO.gokyoReflection,
    angle: "There is no high pass on this route — after Gokyo you descend to Phortse and climb the Khumbu valley to base camp — and this version adds a sightseeing and preparation day in Kathmandu before the flight to Lukla.",
    stages: [arrival("tour"), kathmanduTour("flight"), FLY_IN, ...GOKYO_THEN_EBC, FLY_OUT, departure(CLOSING.gokyo)],
  },
  {
    title: "Everest Base Camp and Gokyo Lakes Trek 19 Days",
    family: "ebc-gokyo",
    heroImage: HERO.gokyoSunset,
    angle: "There is no high pass on this route — after Gokyo you descend to Phortse and climb the Khumbu valley to base camp. This version adds a sightseeing day in Kathmandu before the trek and a spare day after it in case the Lukla flight is delayed.",
    stages: [arrival("tour"), kathmanduTour("flight"), FLY_IN, ...GOKYO_THEN_EBC, FLY_OUT_BEFORE_FREE_DAY, freeDay("flight"), departure(CLOSING.gokyo)],
  },
  {
    title: "Gokyo Lakes Trek with Helicopter Return 11 Days",
    family: "ebc-gokyo",
    heroImage: HERO.renjoView,
    angle: "After a sightseeing day in Kathmandu you walk up the Gokyo valley, spend a full day exploring the upper lakes, and climb Gokyo Ri at sunrise before a helicopter flies you straight back to Kathmandu.",
    stages: [
      arrival("tour"),
      kathmanduTour("flight"),
      FLY_IN,
      ...UP_TO_GOKYO,
      GOKYO_LAKES_DAY,
      HELI_FROM_GOKYO,
      departure(CLOSING.gokyoHeli),
    ],
  },

  // 3. Everest Base Camp and Cho La Pass -----------------------------------------
  {
    title: "Everest Base Camp via Cho La Pass Trek 18 Days",
    family: "cho-la",
    heroImage: HERO.choLa,
    angle: "You reach base camp by the high route: up the Gokyo valley first, over Gokyo Ri, then across the glacier of the Cho La to the Khumbu. There is a sightseeing day in Kathmandu before the trek and a spare day after it for Lukla flight delays.",
    stages: [arrival("tour"), kathmanduTour("flight"), FLY_IN, ...CHO_LA_TO_EBC, FLY_OUT_BEFORE_FREE_DAY, freeDay("flight"), departure(CLOSING.choLa)],
  },
  {
    title: "Everest Base Camp, Cho La Pass and Gokyo Lakes Trek 19 Days",
    family: "cho-la",
    heroImage: HERO.choLaTrekkers,
    angle: "You walk to base camp first, fully acclimatised by Namche and Dingboche, cross the Cho La westward, and finish with a whole day at Gokyo for Gokyo Ri and the fifth lake before descending via Dole. There is a sightseeing day in Kathmandu before the trek.",
    stages: [
      arrival("tour"),
      kathmanduTour("flight"),
      FLY_IN,
      ...NAMCHE_TO_DINGBOCHE,
      DINGBOCHE_LOBUCHE,
      LOBUCHE_GORAK_SHEP_EBC,
      KALA_PATTHAR_DZONGLA,
      CHO_LA_WEST,
      THAGNAK_GOKYO,
      GOKYO_RI_AND_FIFTH_LAKE,
      GOKYO_DOLE,
      DOLE_NAMCHE,
      NAMCHE_LUKLA,
      FLY_OUT,
      departure(CLOSING.choLa),
    ],
  },

  // 4. Everest High Pass Treks ---------------------------------------------------
  {
    title: "Everest Base Camp and Kongma La Pass Trek 18 Days",
    family: "high-pass",
    heroImage: HERO.kongmaLake,
    angle: "You reach base camp over the Kongma La, the highest of the three passes, from the quiet Imja valley, with acclimatisation days at Namche and Dingboche and a hike up Chhukung Ri first. There is a sightseeing day in Kathmandu before the trek and a spare day after it.",
    stages: [
      arrival("tour"),
      kathmanduTour("flight"),
      FLY_IN,
      ...NAMCHE_TO_DINGBOCHE,
      DINGBOCHE_CHHUKUNG,
      CHHUKUNG_RI_DAY,
      KONGMA_LA_WEST,
      LOBUCHE_GORAK_SHEP_EBC,
      KALA_PATTHAR_PHERICHE,
      PHERICHE_NAMCHE,
      NAMCHE_LUKLA,
      FLY_OUT_BEFORE_FREE_DAY,
      freeDay("flight"),
      departure(CLOSING.passes),
    ],
  },
  {
    title: "Everest Base Camp, Kongma La and Cho La Pass Trek 19 Days",
    family: "high-pass",
    heroImage: HERO.kongmaMoraine,
    angle: "Two of the three passes in one trek: the Kongma La into the Khumbu, base camp and Kala Patthar, then the Cho La west to Gokyo, where you climb Gokyo Ri the same afternoon before descending via Dole. There is a sightseeing day in Kathmandu before the trek.",
    stages: [
      arrival("tour"),
      kathmanduTour("flight"),
      FLY_IN,
      ...VIA_KONGMA_LA,
      KALA_PATTHAR_DZONGLA,
      CHO_LA_WEST,
      THAGNAK_GOKYO_RI,
      GOKYO_DOLE,
      DOLE_NAMCHE,
      NAMCHE_LUKLA,
      FLY_OUT,
      departure(CLOSING.passes),
    ],
  },
  {
    title: "Everest Base Camp, Cho La and Renjo La Pass Trek 19 Days",
    family: "high-pass",
    heroImage: HERO.renjoSteps,
    angle: "After base camp and Kala Patthar you cross the Cho La to Gokyo, spend a day on Gokyo Ri and the upper lakes, and leave over the Renjo La and down the quiet Bhote Koshi valley through Thame. There is a sightseeing day in Kathmandu before the trek.",
    stages: [
      arrival("tour"),
      kathmanduTour("flight"),
      FLY_IN,
      ...NAMCHE_TO_DINGBOCHE,
      DINGBOCHE_LOBUCHE,
      LOBUCHE_GORAK_SHEP_EBC,
      ...CHO_LA_AND_RENJO_LA,
      FLY_OUT,
      departure(CLOSING.passes),
    ],
  },
  {
    title: "Everest Base Camp, Kongma La, Cho La and Renjo La Pass Trek 20 Days",
    family: "high-pass",
    heroImage: HERO.threePassSummit,
    angle: "All three passes clockwise — the Kongma La, the Cho La and the Renjo La — with base camp, Kala Patthar and Gokyo Ri in between, and a sightseeing day in Kathmandu before the trek.",
    stages: [arrival("tour"), kathmanduTour("flight"), FLY_IN, ...THREE_PASSES_CLOCKWISE, FLY_OUT, departure(CLOSING.passes)],
  },

  // 5. Everest Three Passes -------------------------------------------------------
  {
    title: "Everest Three Passes Trek 19 Days",
    family: "three-passes",
    heroImage: HERO.threePassYak,
    angle: "This version runs anticlockwise: west from Namche through Thame to the Renjo La first, then the Cho La, base camp and Kala Patthar, and the Kongma La last, returning via Tengboche. You fly to Lukla the morning after you arrive.",
    stages: [arrival("flight"), FLY_IN, PHAKDING_NAMCHE, ACCLIMATISATION_NAMCHE, NAMCHE_THAME, THAME_LUNGDEN, ...ANTICLOCKWISE_FROM_LUNGDEN, FLY_OUT, departure(CLOSING.passes)],
  },
  {
    title: "Everest Three Passes Trek 20 Days",
    family: "three-passes",
    heroImage: HERO.passCairn,
    angle: "This version runs anticlockwise — the Renjo La first, then the Cho La, base camp and the Kongma La — and adds a sightseeing and preparation day in Kathmandu before the flight to Lukla.",
    stages: [
      arrival("tour"),
      kathmanduTour("flight"),
      FLY_IN,
      PHAKDING_NAMCHE,
      ACCLIMATISATION_NAMCHE,
      NAMCHE_THAME,
      THAME_LUNGDEN,
      ...ANTICLOCKWISE_FROM_LUNGDEN,
      FLY_OUT,
      departure(CLOSING.passes),
    ],
  },
  {
    title: "Everest Three Passes Trek 21 Days",
    family: "three-passes",
    heroImage: HERO.everestSunrise,
    angle: "The most gradual anticlockwise version: a sightseeing day in Kathmandu, and an extra acclimatisation day at Thame before the Renjo La, so you reach the first and highest ground with more time to adjust.",
    stages: [
      arrival("tour"),
      kathmanduTour("flight"),
      FLY_IN,
      PHAKDING_NAMCHE,
      ACCLIMATISATION_NAMCHE,
      NAMCHE_THAME,
      ACCLIMATISATION_THAME,
      THAME_LUNGDEN,
      ...ANTICLOCKWISE_FROM_LUNGDEN,
      FLY_OUT,
      departure(CLOSING.passes),
    ],
  },
  {
    title: "Everest Base Camp and Three Passes Trek 22 Days",
    family: "three-passes",
    heroImage: HERO.khumbuPeaks,
    angle: "The most relaxed way over all three passes, clockwise from the Kongma La: acclimatisation days at Namche and Dingboche plus a hike up Chhukung Ri before the first pass, a full day at Gokyo, and a night at Thame on the way out.",
    stages: [
      arrival("tour"),
      kathmanduTour("flight"),
      FLY_IN,
      ...NAMCHE_TO_DINGBOCHE,
      DINGBOCHE_CHHUKUNG,
      CHHUKUNG_RI_DAY,
      KONGMA_LA_WEST,
      LOBUCHE_GORAK_SHEP_EBC,
      KALA_PATTHAR_DZONGLA,
      CHO_LA_WEST,
      THAGNAK_GOKYO,
      GOKYO_RI_AND_FIFTH_LAKE,
      RENJO_LA_WEST,
      LUNGDEN_THAME,
      THAME_NAMCHE,
      NAMCHE_LUKLA,
      FLY_OUT,
      departure(CLOSING.passes),
    ],
  },

  // 6. Everest View ----------------------------------------------------------------
  {
    title: "Everest View Trek 7 Days",
    family: "everest-view",
    heroImage: HERO.everestView,
    angle: "The shortest way to see Everest with your own eyes: fly to Lukla, walk to Namche Bazaar, and spend a day on the Everest View Hotel terrace and in Khumjung before walking back down.",
    stages: [arrival("flight"), FLY_IN, PHAKDING_NAMCHE, EVEREST_VIEW_DAY, NAMCHE_LUKLA, FLY_OUT, departure(CLOSING.view)],
  },
  {
    title: "Everest View Trek 8 Days",
    family: "everest-view",
    heroImage: HERO.everestViewTrail,
    angle: "The same short trek to Namche Bazaar, the Everest View Hotel and Khumjung, with a sightseeing and preparation day in Kathmandu before the flight to Lukla.",
    stages: [arrival("tour"), kathmanduTour("flight"), FLY_IN, PHAKDING_NAMCHE, EVEREST_VIEW_DAY, NAMCHE_LUKLA, FLY_OUT, departure(CLOSING.view)],
  },
  {
    title: "Everest View Trek 9 Days",
    family: "everest-view",
    heroImage: HERO.namcheAbove,
    angle: "This version goes further: a night in the Sherpa village of Khumjung after the Everest View Hotel, then on to the monastery at Tengboche, with Ama Dablam behind it and Everest up the valley.",
    stages: [arrival("flight"), FLY_IN, PHAKDING_NAMCHE, NAMCHE_KHUMJUNG, KHUMJUNG_TENGBOCHE, TENGBOCHE_NAMCHE, NAMCHE_LUKLA, FLY_OUT, departure(CLOSING.view)],
  },

  // 7. Jiri to Everest Base Camp ----------------------------------------------------
  {
    title: "Jiri to Everest Base Camp Trek 22 Days",
    family: "jiri",
    heroImage: HERO.ebcTrekker,
    angle: "You walk the whole way in from Jiri, as the first Everest expeditions did, over the Lamjura La and Taksindu La through a week of Sherpa and Rai villages, then follow the classic route to base camp and fly out from Lukla. There is a sightseeing day in Kathmandu before the drive.",
    stages: [arrival("tour"), kathmanduTour("jiri"), ...JIRI_TO_PHAKDING, ...EBC_CLASSIC, FLY_OUT, departure(CLOSING.jiri)],
  },
  {
    title: "Jiri to Three Passes Trek",
    family: "jiri",
    heroImage: HERO.threePassSummit,
    angle: "The longest trek in the Khumbu: the week-long walk in from Jiri, then all three passes clockwise — the Kongma La, the Cho La and the Renjo La — with base camp, Kala Patthar and Gokyo Ri, and the flight out from Lukla. There is a sightseeing day in Kathmandu before the drive.",
    stages: [arrival("tour"), kathmanduTour("jiri"), ...JIRI_TO_PHAKDING, ...THREE_PASSES_CLOCKWISE, FLY_OUT, departure(CLOSING.jiri)],
  },

  // 8. Salleri to Everest Base Camp --------------------------------------------------
  {
    title: "Salleri to Everest Base Camp Trek 19 Days",
    family: "salleri",
    heroImage: HERO.amaDablam,
    angle: "You drive to Salleri and walk in through the hills of Solu for four days, over the Taksindu La, before joining the classic route to base camp and flying out from Lukla. There is a sightseeing day in Kathmandu before the drive.",
    stages: [arrival("tour"), kathmanduTour("salleri"), ...SALLERI_TO_PHAKDING, ...EBC_CLASSIC, FLY_OUT, departure(CLOSING.salleri)],
  },
  {
    title: "Salleri to Everest Base Camp via Cho La Pass 20 Days",
    family: "salleri",
    heroImage: HERO.choLa,
    angle: "After the four-day walk in from Salleri, you go up the Gokyo valley, climb Gokyo Ri and cross the Cho La to base camp, then descend via Pheriche and fly out from Lukla.",
    stages: [arrival("salleri"), ...SALLERI_TO_PHAKDING, ...CHO_LA_TO_EBC, FLY_OUT, departure(CLOSING.salleri)],
  },
  {
    title: "Salleri to Everest Three Passes Trek",
    family: "salleri",
    heroImage: HERO.threePassYak,
    angle: "After the four-day walk in from Salleri, you cross all three passes clockwise — the Kongma La, the Cho La and the Renjo La — with base camp, Kala Patthar and Gokyo Ri, and fly out from Lukla.",
    stages: [arrival("salleri"), ...SALLERI_TO_PHAKDING, ...THREE_PASSES_CLOCKWISE, FLY_OUT, departure(CLOSING.salleri)],
  },

  // 9. Road and flight options --------------------------------------------------------
  {
    title: "Everest Base Camp Trek with Drive to Surke and Flight Return 15 Days",
    family: "road",
    heroImage: HERO.everestNuptse,
    angle: "Instead of flying to Lukla you drive in one long day on the new road to Surke, below Lukla, and walk the classic route to base camp; the return is by air from Lukla. It avoids the weather delays of the inbound flight and the night-time transfer to Ramechhap.",
    stages: [arrival("surke"), ...SURKE_TO_PHAKDING, ...EBC_CLASSIC, FLY_OUT, departure(CLOSING.ebc)],
  },
  {
    title: "Everest Base Camp Trek with Flight to Lukla and Drive Back 16 Days",
    family: "road",
    heroImage: HERO.namche,
    angle: "You fly in to Lukla after a sightseeing day in Kathmandu and walk the classic route to base camp, then walk out to Surke and drive back to Kathmandu, with a spare day at the end in case the road is slow.",
    stages: [
      arrival("tour"),
      kathmanduTour("flight"),
      FLY_IN,
      ...NAMCHE_TO_DINGBOCHE,
      DINGBOCHE_LOBUCHE,
      LOBUCHE_GORAK_SHEP_EBC,
      KALA_PATTHAR_PHERICHE,
      PHERICHE_NAMCHE,
      NAMCHE_SURKE,
      DRIVE_SURKE_TO_KATHMANDU,
      freeDay("drive"),
      departure(CLOSING.ebc),
    ],
  },
  {
    title: "Gokyo Lakes Trek with Drive to Surke and Flight Return 17 Days",
    family: "road",
    heroImage: HERO.gokyo,
    angle: "You drive to Surke instead of flying in, walk up the Gokyo valley to the lakes and Gokyo Ri, and return by a different way — down to Phortse and the monastery at Tengboche — before flying out from Lukla. There is a sightseeing day in Kathmandu before the drive and a spare day after the flight.",
    stages: [
      arrival("tour"),
      kathmanduTour("surke"),
      ...SURKE_TO_PHAKDING,
      ...UP_TO_GOKYO,
      GOKYO_RI_AND_FIFTH_LAKE,
      GOKYO_PHORTSE,
      PHORTSE_TENGBOCHE,
      TENGBOCHE_NAMCHE,
      NAMCHE_LUKLA,
      FLY_OUT_BEFORE_FREE_DAY,
      freeDay("flight"),
      departure(CLOSING.gokyo),
    ],
  },
  {
    title: "Everest Base Camp via Cho La with Drive to Surke and Flight Return 18 Days",
    family: "road",
    heroImage: HERO.khumbuPeaks,
    angle: "You drive to Surke instead of flying in, go up the Gokyo valley, climb Gokyo Ri and cross the Cho La to base camp, then fly out from Lukla, with a spare day in Kathmandu after the flight.",
    stages: [arrival("surke"), ...SURKE_TO_PHAKDING, ...CHO_LA_TO_EBC, FLY_OUT_BEFORE_FREE_DAY, freeDay("flight"), departure(CLOSING.choLa)],
  },
  {
    title: "Everest Three Passes Trek with Drive to Surke and Flight Return 22 Days",
    family: "road",
    heroImage: HERO.renjoView,
    angle: "You drive to Surke instead of flying in, then cross all three passes anticlockwise — the Renjo La, the Cho La and the Kongma La — with an extra acclimatisation day at Thame, base camp and Kala Patthar, and fly out from Lukla. There is a sightseeing day in Kathmandu before the drive.",
    stages: [
      arrival("tour"),
      kathmanduTour("surke"),
      ...SURKE_TO_PHAKDING,
      PHAKDING_NAMCHE,
      ACCLIMATISATION_NAMCHE,
      NAMCHE_THAME,
      ACCLIMATISATION_THAME,
      THAME_LUNGDEN,
      ...ANTICLOCKWISE_FROM_LUNGDEN,
      FLY_OUT,
      departure(CLOSING.passes),
    ],
  },
];
