/** The "Two Nights Three Days Hike Near Kathmandu" region: ten two-night treks. */
import { PARK_FEE } from "../kathmandu-day-hikes/hikes-north";
import { C, g, P } from "../kathmandu-day-hikes/photos";
import {
  BAGHDWAR,
  BHAKTAPUR,
  CHAMPADEVI,
  CHANDRAGIRI,
  CHANDRAGIRI_BASE,
  CHANGU_NARAYAN,
  CHAPAKHARKA,
  CHISAPANI,
  DHULIKHEL,
  GHYAMPE_DANDA,
  GODAWARI,
  KAKANI,
  KAVRE_BHANJYANG,
  KHOPASI,
  LAKURI_BHANJYANG,
  LUBHU,
  NAGARKOT,
  NAGARKOT_TOWER,
  NAMOBUDDHA,
  PANAUTI,
  PHARPING,
  RANIKOT,
  RAVI_OPI,
  SHIVAPURI_GATE,
  SHIVAPURI_PEAK,
  SURYABINAYAK,
  SURYACHAUR,
  TELKOT,
  BALTHALI,
  BUDHANILKANTHA,
  CHITLANG,
} from "../kathmandu-day-hikes/places";
import { at } from "../new-treks/types";
import { BISHANKHU_NARAYAN, JHULE, KULEKHANI, MARKHU, PHULCHOWKI } from "./places";
import {
  BHAKTAPUR_FEE,
  CHANGU_FEE,
  CHISAPANI_STAY,
  chandragiriChitlang,
  dhulikhelNamobuddhaPanauti,
  NAGARKOT_STAY,
  nagarkotDhulikhel,
  namobuddhaBalthali,
  pharpingChampadeviKirtipur,
  sankhuNagarkot,
  SUNDARIJAL_TO_CHISAPANI,
} from "./two-day";
import type { Leg, MultiDayHike, Stay } from "./types";

/** Entry fee plus the camping fee for a night inside the park. An ESTIMATE — confirm the camping fee with the park office. */
const PARK_AND_CAMP_FEE = { item: "the Shivapuri Nagarjun National Park entry and camping fees", usd: 12 };
const GARDEN_FEE = { item: "the National Botanical Garden entry ticket", usd: 4 };
const PILOT_BABA = { lat: 27.64052, lng: 85.42253 };

// ── Nights ──────────────────────────────────────────────────────────────────

export const CHISAPANI_LODGE: Stay = { ...CHISAPANI_STAY, class: "lodge" };
export const NAGARKOT_HOTEL: Stay = { ...NAGARKOT_STAY, class: "hotel" };
export const NAMOBUDDHA_GUESTHOUSE = dhulikhelNamobuddhaPanauti.stays[0];
export const BALTHALI_HOMESTAY = namobuddhaBalthali.stays[0];
export const CHITLANG_HOMESTAY = chandragiriChitlang.stays[0];
const PHARPING_GUESTHOUSE = pharpingChampadeviKirtipur.stays[0];
export const PANAUTI_HOMESTAY: Stay = {
  place: PANAUTI,
  name: "Homestay in Panauti",
  description: "A night with a Newar family in the Panauti community homestay, or at a small guesthouse in the old town, in a simple twin room.",
  class: "lodge",
};
export const MARKHU_GUESTHOUSE: Stay = {
  place: MARKHU,
  name: "Guesthouse in Markhu",
  description: "A night at a lakeside guesthouse in Markhu on the Kulekhani reservoir, in a simple twin room.",
  class: "lodge",
};
export const DHULIKHEL_HOTEL: Stay = {
  place: DHULIKHEL,
  name: "Hotel in Dhulikhel",
  description: "A night in a mid-range hotel in Dhulikhel facing the Himalaya, in a twin or double room with a private bathroom.",
  class: "hotel",
};
const CHANGU_GUESTHOUSE: Stay = {
  place: CHANGU_NARAYAN,
  name: "Guesthouse in Changu",
  description: "A night at a small guesthouse or homestay in Changu village, a few minutes' walk from the temple, in a simple twin room.",
  class: "lodge",
};
const SURYACHAUR_CAMP: Stay = {
  place: SURYACHAUR,
  name: "Tented camp at Suryachaur",
  description: "A night in a tented camp on the Suryachaur meadow, set up by our crew, with dinner and breakfast cooked in camp.",
  class: "camp",
};
const BAGHDWAR_CAMP: Stay = {
  place: BAGHDWAR,
  name: "Tented camp at Baghdwar",
  description: "A night in a tented camp near Baghdwar, the source of the Bagmati, inside the national park, with dinner and breakfast cooked by our crew.",
  class: "camp",
};
const GODAWARI_HOTEL: Stay = {
  place: GODAWARI,
  name: "Hotel in Godawari",
  description: "A night in a resort hotel at Godawari, at the foot of Phulchowki, in a twin or double room with a private bathroom.",
  class: "hotel",
};
const LAKURI_RESORT: Stay = {
  place: LAKURI_BHANJYANG,
  name: "Resort at Lakuri Bhanjyang",
  description: "A night at a resort on the rim at Lakuri Bhanjyang, in a twin or double room with a private bathroom and a view over the hills.",
  class: "hotel",
};
export const CHANDRAGIRI_RESORT: Stay = {
  place: CHANDRAGIRI,
  name: "Chandragiri Hills Resort",
  description: "A night at the Chandragiri Hills Resort beside the summit of Chandragiri, in a twin or double room with a private bathroom.",
  class: "hotel",
};

// ── Shared legs ─────────────────────────────────────────────────────────────

/** Chisapani to Nagarkot, ending with a night on the ridge. */
export const CHISAPANI_TO_NAGARKOT_NIGHT: Leg = {
  title: `Hike from ${at(CHISAPANI)} via ${at(JHULE)} to ${at(NAGARKOT)}`,
  stops: [CHISAPANI, JHULE, NAGARKOT],
  high: 0,
  walkHours: [6.5, 7.5],
  paras: [
    "Wake early for sunrise over the Himalaya from Chisapani, when the snow peaks from the Ganesh Himal to the Jugal Himal catch the first light above the dark ridges. After breakfast at the lodge you set off east on the long ridge walk to Nagarkot — the longest day of the trek.",
    "The trail follows the old Helambu route east and south along the rim of the hills, through oak and rhododendron forest and open farmland, past farming hamlets where children walk to school and farmers work the terraces. The mountains stay on your left whenever the trees open. Around four hours from Chisapani you reach <strong>Jhule (2,025 m)</strong>, a ridge-top village, for lunch.",
    "From Jhule the path drops off the ridge through farmland and forest, crossing small streams and terraced valleys, then climbs steadily for the last hour through pine woods onto the Nagarkot ridge. It is a long afternoon, and your guide keeps an even pace with plenty of short breaks.",
    "You reach <strong>Nagarkot (1,950 m)</strong>, the famous viewpoint on the eastern rim of the Kathmandu Valley, in the late afternoon and check in to your hotel. If the evening is clear, the Himalaya turns pink in the sunset across the northern horizon. Dinner is at the hotel — a comfortable night after the lodge at Chisapani.",
  ],
  schedule: [
    ["5:45 am", "Sunrise over the Himalaya from Chisapani."],
    ["7:00 am", "Breakfast, then start the ridge walk east."],
    ["11:00 am", "Lunch at Jhule."],
    ["12:00 pm", "Continue through farmland and forest towards Nagarkot."],
    ["3:30 pm", "Arrive at your hotel in Nagarkot."],
    ["5:30 pm", "Sunset from the ridge."],
    ["7:00 pm", "Dinner at the hotel."],
  ],
};

/** Nagarkot down the ridge to Changu Narayan, then home. */
export const NAGARKOT_TO_CHANGU_HOME: Leg = {
  title: `Sunrise at ${at(NAGARKOT)}, Hike via ${at(TELKOT)} to ${at(CHANGU_NARAYAN)} and Drive Back to Kathmandu`,
  stops: [NAGARKOT, TELKOT, CHANGU_NARAYAN],
  high: 0,
  walkHours: [3.5, 4.5],
  paras: [
    "Sunrise from your hotel terrace or the ridge nearby: the snow peaks from Manaslu and the Ganesh Himal to Gaurishankar lighting up one by one, and on the clearest mornings Everest a small dark point far to the east. After breakfast you set off on the last walk of the trek.",
    "The trail heads north-west along the ridge, dropping gently through pine forest and past farmhouses and terraced fields, to <strong>Telkot (1,525 m)</strong>, a saddle with tea shops, for a break. From Telkot the path follows the forested crest west, rising and falling gently, until the pagoda roofs of Changu Narayan appear among the trees.",
    "<strong>Changu Narayan (1,541 m)</strong> is the oldest temple in the Kathmandu Valley and part of its UNESCO World Heritage Site. A stone pillar in the courtyard carries an inscription of King Manadeva dated 464 AD, the oldest dated inscription in Nepal, and the two-tiered temple, rebuilt in 1702 after a fire, is surrounded by Licchavi stone sculpture — Vishnu riding Garuda, and Vishnu Vikranta striding across the three worlds — which your guide explains before lunch in the village.",
    "After lunch your vehicle meets you at the village gate for the drive back through Bhaktapur to your hotel in Kathmandu, about an hour.",
  ],
  schedule: [
    ["6:00 am", "Sunrise over the Himalaya from Nagarkot."],
    ["7:30 am", "Breakfast, then start the walk to Changu Narayan."],
    ["9:30 am", "Tea break at Telkot."],
    ["11:30 am", "Arrive at Changu Narayan; visit the temple."],
    ["12:30 pm", "Lunch in Changu village."],
    ["1:30 pm", "Drive back through Bhaktapur."],
    ["2:30 pm", "Back at your hotel."],
  ],
};

/** Namobuddha to Balthali, with the morning at the monastery. */
export const NAMOBUDDHA_TO_BALTHALI_NIGHT: Leg = {
  title: `Hike from ${at(NAMOBUDDHA)} to ${at(BALTHALI)}`,
  stops: [NAMOBUDDHA, BALTHALI],
  high: 0,
  walkHours: [2.5, 3],
  paras: [
    "Wake early for the monks' morning prayers in the Thrangu Tashi Yangtse Monastery and the sunrise over the hills, when on clear days the Himalaya stands along the northern horizon. After breakfast you walk the kora around the stupa with the morning pilgrims.",
    "The walk to Balthali heads south-west off the hill along forest paths and farm tracks, through terraced fields and past farmhouses, haystacks and small hamlets, with views across the Roshi Khola valley. It is a short, gentle walk, mostly downhill or level, so there is no hurry — time to stop and talk with farmers on the terraces, or to watch the buffaloes being taken out to graze, with your guide translating.",
    "You reach <strong>Balthali (1,560 m)</strong>, a farming village spread along a terraced ridge, in time for lunch, and spend the afternoon with your host family: walking around the village and its terraces, watching the farm work of the season and, if you like, helping in the kitchen.",
    "On a clear evening the Himalaya stands along the northern horizon in the sunset light. Dinner is a home-cooked meal of dal bhat, vegetables from the fields and pickles.",
  ],
  schedule: [
    ["5:30 am", "Morning prayers in the monastery and sunrise from the hill."],
    ["7:30 am", "Breakfast and the kora around the stupa."],
    ["9:00 am", "Walk through the farmland to Balthali."],
    ["12:00 pm", "Arrive at your homestay; lunch."],
    ["2:00 pm", "An afternoon in the village."],
    ["5:30 pm", "Sunset over the Himalaya."],
    ["7:00 pm", "Home-cooked dinner with the family."],
  ],
};

/** Dhulikhel to Namobuddha, then home. */
export const DHULIKHEL_TO_NAMOBUDDHA_HOME: Leg = {
  title: `Hike from ${at(DHULIKHEL)} via ${at(KAVRE_BHANJYANG)} to ${at(NAMOBUDDHA)} and Drive Back to Kathmandu`,
  stops: [DHULIKHEL, KAVRE_BHANJYANG, NAMOBUDDHA],
  high: 2,
  walkHours: [3.5, 4],
  paras: [
    "Dhulikhel faces a long stretch of the Himalaya, and the sunrise from the town — the snow peaks from Langtang to Gaurishankar turning pink above the hills — is a fine start to the last day. After breakfast you set off through the old town's brick lanes.",
    "The trail drops through pine woods and crosses terraced fields and small hamlets to <strong>Kavre Bhanjyang (1,545 m)</strong>, a village on a saddle where you stop for tea. From here the path climbs steadily through forest and hillside farms, the last stretch lined with prayer flags and chortens.",
    "<strong>Namobuddha (1,750 m)</strong> is one of the most sacred Buddhist sites in Nepal. The stupa below the hill marks where, in the story of an earlier life of the Buddha, Prince Mahasattva gave his body to a starving tigress and her cubs; a stone carving of the scene stands on the hilltop above. Crowning the hill is the Thrangu Tashi Yangtse Monastery, with its painted prayer hall, which you can visit when there is no ceremony.",
    "After lunch beside the monastery your vehicle drives you back down through Dhulikhel and along the Araniko Highway to Kathmandu, about an hour and three quarters.",
  ],
  schedule: [
    ["6:00 am", "Sunrise over the Himalaya from Dhulikhel."],
    ["7:30 am", "Breakfast, then set off through the old town."],
    ["9:30 am", "Tea break at Kavre Bhanjyang."],
    ["11:30 am", "Arrive at Namobuddha; the stupa, the carving and the monastery."],
    ["12:30 pm", "Lunch beside the monastery."],
    ["1:30 pm", "Drive back to Kathmandu."],
    ["3:15 pm", "Back at your hotel."],
  ],
};

/** Chisapani west along the Shivapuri ridge to camp at Baghdwar. */
export const CHISAPANI_TO_BAGHDWAR_CAMP: Leg = {
  title: `Hike from ${at(CHISAPANI)} West Along the Shivapuri Ridge to ${at(BAGHDWAR)}`,
  stops: [CHISAPANI, BAGHDWAR],
  high: 1,
  walkHours: [4.5, 5.5],
  paras: [
    "Sunrise from Chisapani: the snow peaks from the Ganesh Himal and Langtang to Dorje Lakpa and the Jugal Himal glowing above the dark ridges of Nuwakot. After breakfast you leave the lodges behind and head west into the forest — the quietest part of the trek begins.",
    "The trail follows the crest of the Shivapuri ridge through the national park, first through oak and pine on the level, then climbing steadily through rhododendron and moss-hung oak, with glimpses north to the mountains and south over the valley. You will see few other people; listen for barking deer and the calls of laughingthrushes, and look out for monkeys in the trees. Lunch is a packed meal at a clearing on the ridge.",
    "In the middle of the afternoon you reach <strong>Baghdwar (2,520 m)</strong>, the 'tiger's gate', where the holy Bagmati River springs from stone spouts carved as tigers' heads. Pilgrims come here to collect the water, and the spring has been sacred for centuries.",
    "Your crew has the tents up nearby. The evening in camp is quiet and cold, with dinner cooked by the crew and the stars bright above the forest — the night sky here is far darker than anywhere near the city.",
  ],
  schedule: [
    ["5:45 am", "Sunrise over the Himalaya from Chisapani."],
    ["7:30 am", "Breakfast, then set off west along the ridge."],
    ["11:30 am", "Packed lunch at a clearing on the ridge."],
    ["2:00 pm", "Arrive at Baghdwar, the source of the Bagmati."],
    ["3:00 pm", "Settle into camp."],
    ["6:30 pm", "Dinner in camp."],
  ],
};

// ── The treks ───────────────────────────────────────────────────────────────

export const sundarijalChisapaniNagarkotChangu: MultiDayHike = {
  title: "Sundarijal – Chisapani – Nagarkot – Changu Narayan Trek",
  slug: "sundarijal-chisapani-nagarkot-changu-narayan-trek",
  difficulty: "challenging",
  stays: [CHISAPANI_LODGE, NAGARKOT_HOTEL],
  fees: [PARK_FEE, CHANGU_FEE],
  departureDay: "thursday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 60, note: "through Bhaktapur" },
  days: [SUNDARIJAL_TO_CHISAPANI, CHISAPANI_TO_NAGARKOT_NIGHT, NAGARKOT_TO_CHANGU_HOME],
  overview: [
    "The Sundarijal – Chisapani – Nagarkot – Changu Narayan Trek is the classic short trek around the northern and eastern rim of the Kathmandu Valley. You climb from Sundarijal through Shivapuri Nagarjun National Park and over Borlang Bhanjyang to a lodge night at Chisapani, walk the long ridge trail east to a hotel night at Nagarkot, and finish with a downhill walk to Changu Narayan, the oldest temple in the valley.",
    "It is a real trek in miniature: three days on foot, a mountain lodge and a hill-resort hotel, two sunrises and two sunsets over the Himalaya, and a UNESCO World Heritage temple at the end. The first two days are long, with more than 1,000 m of climbing on day 1, so it suits regular walkers — and it is ideal preparation for a longer Himalayan trek.",
  ],
  highlights: [
    ["Chisapani and Nagarkot", "Sunsets and sunrises over the Himalaya from two of the best viewpoints on the valley rim."],
    ["Through the National Park", "The waterfall and reservoir of Sundarijal and the forest pass of Borlang Bhanjyang (2,425 m)."],
    ["The Ridge to Nagarkot", "A long, varied day through forest, terraces and farming villages, with the mountains on your left."],
    ["Changu Narayan", "The valley's oldest temple, with Nepal's oldest dated inscription from 464 AD."],
    ["Lodge and Hotel", "A night in a mountain lodge and a night in a comfortable hotel on the Nagarkot ridge."],
  ],
  trail:
    "Day 1 is a hard climb on stone steps and forest paths; day 2 is long rather than steep, about seven hours on forest and farm paths; day 3 is an easy, mostly downhill ridge walk. Day 1 is not fully mapped on OpenStreetMap, so the map shows an estimated line for the whole trek. Lodges at Chisapani are simple; the Nagarkot hotel has private bathrooms.",
  season:
    "October to December gives the clearest mountain views and dry trails; February to April is also good, with rhododendrons in flower in March and April. Nights at Chisapani are cold from December to February. From late June to early September the trails are muddy and the mountains usually hidden.",
  faqs: [
    {
      question: "Is this trek suitable for beginners?",
      answer: "Yes, if you are fit and walk regularly. There is no altitude risk and no technical ground, but days 1 and 2 are long. If you would prefer an easier trip, the Nagarkot – Changu Narayan 2-Day Hike covers the last day at a gentle pace.",
    },
    {
      question: "Can we finish in Dhulikhel instead of Changu Narayan?",
      answer: "Yes — from Nagarkot the ridge trail south to Dhulikhel makes an equally good last day. Ask us when you book.",
    },
  ],
  heroImage: P.nagarkotSunrise.id,
  gallery: [
    g(P.nagarkotSunrise, "Sunrise over the hills from Nagarkot, where the second night is spent."),
    g(P.hilltopFlags, C.hilltopFlags),
    g(P.hillTrail, C.hillTrail),
    g(P.nagarkotRidge, "The Nagarkot ridge and its hotels, with the snow peaks behind."),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.terraces, C.terraces),
  ],
  similar: ["sankhu-bajrayogini-nagarkot-changu-narayan-trek", "chisapani-nagarkot-2-day-hike", "sundarijal-baghdwar-shivapuri-budhanilkantha-trek", "nagarkot-dhulikhel-namobuddha-trek"],
  meta: {
    title: "Sundarijal Chisapani Nagarkot Changu Narayan Trek | Big Sky Treks",
    description: "A 3-day trek around the valley rim: Sundarijal to a lodge at Chisapani, the ridge to Nagarkot, and down to the Changu Narayan temple. Guided.",
    keywords: ["Chisapani Nagarkot trek", "Chisapani Nagarkot Changunarayan trek", "Sundarijal Chisapani Nagarkot trek", "3 day trek near Kathmandu", "Kathmandu valley rim trek"],
  },
};

export const dhulikhelNamobuddhaBalthali: MultiDayHike = {
  title: "Dhulikhel – Namobuddha – Balthali Village Trek",
  slug: "dhulikhel-namobuddha-balthali-village-trek",
  difficulty: "easy",
  stays: [NAMOBUDDHA_GUESTHOUSE, BALTHALI_HOMESTAY],
  fees: [],
  departureDay: "monday",
  driveOut: { minutes: 75, note: "on the Araniko Highway" },
  driveBack: { minutes: 75, note: "via Banepa" },
  days: [dhulikhelNamobuddhaPanauti.days[0], NAMOBUDDHA_TO_BALTHALI_NIGHT, namobuddhaBalthali.days[1]],
  overview: [
    "The Dhulikhel – Namobuddha – Balthali Village Trek is a gentle three-day journey through the farming hills of Kavre, just east of the Kathmandu Valley. You walk from the Newar town of Dhulikhel to Namobuddha for a night beside its hilltop monastery, on to the terraced village of Balthali for a night with a farming family, and down to the medieval town of Panauti.",
    "The walking is short and easy — three to four hours a day, on village paths — which leaves time for the monastery's evening and morning prayers, the life of a farming village and the temples of Panauti. It suits families, older walkers and anyone who wants to slow down and see rural Nepal up close.",
  ],
  highlights: [
    ["A Night at Namobuddha", "Evening and morning prayers in the hilltop monastery of the tigress legend."],
    ["A Night in Balthali", "A homestay with a farming family on a terraced ridge facing the Himalaya."],
    ["Dhulikhel", "An old Newar town facing the snow peaks from Langtang to Gaurishankar."],
    ["Medieval Panauti", "Brick lanes and the Indreshwar Mahadev temple, first built in 1294."],
    ["Easy Walking", "Three to four hours a day on village paths, with plenty of time to stop."],
  ],
  trail:
    "Forest paths, farm tracks and village lanes, with short climbs and gentle descents each day. The longest day is the first, three and a half to four hours. Accommodation is simple — a monastery guesthouse and a village homestay — with shared bathrooms in the homestay.",
  season:
    "Good from September to May. October and November bring golden rice terraces and the clearest views; February and March green wheat and mustard. The monsoon makes the field paths muddy, but the villages are lush and quiet.",
  faqs: [
    {
      question: "Is this trek suitable for children?",
      answer: "Yes — short walking days, farm animals, monks and a night with a Nepali family make it one of the best family trips near Kathmandu.",
    },
    {
      question: "What are the homestay and guesthouse like?",
      answer: "Both are simple and clean, with twin rooms and bedding provided. The Namobuddha guesthouse has private or shared bathrooms; in Balthali the bathroom is usually shared and may be outside the house.",
    },
  ],
  heroImage: P.whiteStupa.id,
  gallery: [
    g(P.whiteStupa, C.whiteStupa),
    g(P.terraces, "Terraced farms and houses on the hillside, like the village of Balthali."),
    g(P.flagsHillside, C.flagsHillside),
    g(P.pagodaArch, C.pagodaArch),
    g(P.hillTrail, C.hillTrail),
  ],
  similar: ["ranikot-panauti-balthali-namobuddha-trek", "nagarkot-dhulikhel-namobuddha-trek", "namobuddha-balthali-village-2-day-hike", "dhulikhel-namobuddha-panauti-2-day-hike"],
  meta: {
    title: "Dhulikhel Namobuddha Balthali Village Trek, 3 Days | Big Sky Treks",
    description: "A gentle 3-day trek from Dhulikhel to a night at the Namobuddha monastery, a homestay in Balthali village, and down to medieval Panauti.",
    keywords: ["Dhulikhel Namobuddha Balthali trek", "Namobuddha Balthali trek", "Balthali village trek", "3 day trek near Kathmandu", "Namobuddha trek"],
  },
};

export const ranikotPanautiBalthaliNamobuddha: MultiDayHike = {
  title: "Ranikot – Panauti – Balthali – Namobuddha Trek",
  slug: "ranikot-panauti-balthali-namobuddha-trek",
  difficulty: "moderate",
  stays: [PANAUTI_HOMESTAY, BALTHALI_HOMESTAY],
  fees: [],
  departureDay: "wednesday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 105, note: "via Dhulikhel" },
  days: [
    {
      title: `Drive to ${at(SURYABINAYAK)}, Hike via ${at(RANIKOT)} and Down to ${at(PANAUTI)}`,
      stops: [SURYABINAYAK, GHYAMPE_DANDA, RANIKOT, PANAUTI],
      nudges: [{ after: 0, ...PILOT_BABA }],
      high: 2,
      walkHours: [6, 7],
      paras: [
        "An early drive east to the edge of Bhaktapur and the forest at <strong>Suryabinayak (1,410 m)</strong>, where a long stone stairway climbs to the temple of Suryabinayak, one of the four great Ganesh shrines of the Kathmandu Valley. Above the temple the trail climbs through pine forest past the Pilot Baba Ashram to <strong>Ghyampe Danda (1,715 m)</strong>, a viewpoint over Bhaktapur and the valley, with the Himalaya on the northern horizon on clear mornings.",
        "The ridge continues south through forest and farms to <strong>Ranikot (1,945 m)</strong>, a hilltop farming village beside an old fort site, at the top of the rim between the Kathmandu Valley and the hills of Kavre. You stop here for lunch at a village tea house, with views north to the snow peaks and south over the forested Mahabharat hills.",
        "In the afternoon the trail leaves the valley behind, dropping east and then south-east off the rim through forest, terraced farmland and quiet villages that see few visitors, with the broad valley of the Punyamati opening below. It is a long descent, and your guide keeps an easy pace.",
        "You reach <strong>Panauti (1,450 m)</strong>, a medieval Newar town at the meeting of the Roshi Khola and the Punyamati, in the late afternoon, and stay with a Newar family in the community homestay. In the evening the lanes fill with people coming home from the fields, and dinner is a Newari meal cooked by your hosts.",
      ],
      schedule: [
        ["7:00 am", "Pick-up from your hotel for the drive to Suryabinayak."],
        ["7:45 am", "Climb the stairway to the Suryabinayak temple."],
        ["9:00 am", "Forest trail past the Pilot Baba Ashram to Ghyampe Danda."],
        ["11:30 am", "Ranikot; lunch at a village tea house."],
        ["12:30 pm", "The long descent through the villages towards Panauti."],
        ["4:00 pm", "Arrive at your homestay in Panauti."],
        ["7:00 pm", "Newari dinner with your hosts."],
      ],
    },
    {
      title: `Panauti Old Town, Then Hike via ${at(KHOPASI)} to ${at(BALTHALI)}`,
      stops: [PANAUTI, KHOPASI, BALTHALI],
      high: 2,
      walkHours: [3, 3.5],
      paras: [
        "The morning is for Panauti itself. After breakfast with your host family, your guide walks you through the brick lanes to the Indreshwar Mahadev temple by the river, first built in 1294 and one of the oldest pagoda temples in Nepal, its roof struts carved with gods and goddesses, and across the river to the Brahmayani temple and the ghats where the two rivers meet. The town has changed little in centuries, and on a quiet morning you share its squares mainly with locals.",
        "In the late morning you set off south-east up the Roshi Khola valley, on paths between rice and vegetable fields and through small hamlets, to <strong>Khopasi (1,460 m)</strong>, a small bazaar beside a hydropower dam on the river, where you stop for lunch.",
        "The climb to Balthali takes about an hour and a half on a path that winds up terraced hillsides, past farmhouses and haystacks, with the valley opening below you. <strong>Balthali (1,560 m)</strong> is a farming village spread along a ridge, where you spend the night with a farming family.",
        "On a clear evening the Himalaya stands along the northern horizon in the sunset light. Dinner is a home-cooked meal of dal bhat, vegetables from the fields and pickles.",
      ],
      schedule: [
        ["7:30 am", "Breakfast with your host family."],
        ["8:30 am", "Panauti's old town and the Indreshwar Mahadev temple."],
        ["10:30 am", "Walk up the Roshi Khola valley to Khopasi."],
        ["12:00 pm", "Lunch at Khopasi."],
        ["1:00 pm", "Climb through the terraces to Balthali."],
        ["3:00 pm", "Arrive at your homestay; a walk around the village."],
        ["7:00 pm", "Home-cooked dinner with the family."],
      ],
    },
    {
      title: `Hike from ${at(BALTHALI)} Up to ${at(NAMOBUDDHA)} and Drive Back to Kathmandu`,
      stops: [BALTHALI, NAMOBUDDHA],
      high: 1,
      walkHours: [3, 3.5],
      paras: [
        "Morning in Balthali begins with sunrise over the Himalaya and the sounds of a farming village waking up: animals being fed, smoke from the kitchen fires and children setting off to school. After breakfast you say goodbye to your hosts.",
        "The trail climbs gently north-east off the ridge through terraced fields, forest and small hamlets, gaining height steadily towards the hill of Namobuddha, whose monastery you can see from far off. It is a walk of three hours or so, with plenty of places to rest.",
        "<strong>Namobuddha (1,750 m)</strong> is one of the most sacred Buddhist sites in Nepal. The stupa marks the place where, in the story of an earlier life of the Buddha, Prince Mahasattva gave his body to feed a starving tigress and her cubs; a stone carving of the scene stands on the hilltop, crowned by the Thrangu Tashi Yangtse Monastery with its painted prayer hall and young monks at their studies.",
        "After lunch beside the monastery your vehicle drives you down through Dhulikhel and back along the Araniko Highway to Kathmandu, about an hour and three quarters.",
      ],
      schedule: [
        ["6:00 am", "Sunrise over the Himalaya from Balthali."],
        ["7:30 am", "Breakfast with your host family."],
        ["8:30 am", "Climb through the farmland towards Namobuddha."],
        ["11:30 am", "Namobuddha: the stupa, the carving and the monastery."],
        ["12:30 pm", "Lunch beside the monastery."],
        ["1:30 pm", "Drive back to Kathmandu."],
        ["3:15 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Ranikot – Panauti – Balthali – Namobuddha Trek crosses the south-eastern rim of the Kathmandu Valley into the farming hills of Kavre. From the Suryabinayak temple near Bhaktapur you climb to the hilltop village of Ranikot and walk down through quiet villages to Panauti for a night with a Newar family. Then it's on to the terraced village of Balthali for a homestay night, and up to the Buddhist pilgrimage site of Namobuddha.",
    "It is a trek of villages and temples rather than high mountains: one long first day of six to seven hours, then two shorter ones, with homestay nights that show you how families live in a medieval town and a hill village. It suits regular walkers who want culture and countryside away from the busier trails.",
  ],
  highlights: [
    ["Over the Rim", "From the Suryabinayak temple via Ranikot, out of the valley and down into the Kavre hills."],
    ["A Night in Panauti", "A homestay with a Newar family in one of the best-preserved medieval towns in Nepal."],
    ["A Night in Balthali", "A farming family's homestay on a terraced ridge facing the Himalaya."],
    ["Indreshwar Mahadev", "One of the oldest pagoda temples in Nepal, first built in 1294."],
    ["Namobuddha", "Finish at the hilltop monastery and stupa of the tigress legend."],
  ],
  trail:
    "Day 1 climbs steadily to the rim and then descends for a long afternoon through farmland to Panauti — the longest day. Days 2 and 3 are short walks on village paths, with one climb to Balthali and a gentle climb to Namobuddha. Homestays are simple, with shared bathrooms.",
  season:
    "Good from September to May; October and November bring golden terraces and clear views, February and March green fields. The monsoon makes the village paths muddy. Panauti's chariot festival falls in early summer.",
  faqs: [
    {
      question: "What is the Panauti homestay like?",
      answer: "Panauti's community homestay places guests with Newar families in the old town. Rooms are simple twin rooms, meals are home-cooked, and bathrooms may be shared. A small guesthouse is available if you prefer.",
    },
    {
      question: "How long is the first day?",
      answer: "About six to seven hours on foot, with the climb to Ranikot in the morning and a long descent to Panauti in the afternoon. Days 2 and 3 are much shorter.",
    },
  ],
  heroImage: P.terraces.id,
  gallery: [
    g(P.terraces, C.terraces),
    g(P.pagodaArch, C.pagodaArch),
    g(P.whiteStupa, C.whiteStupa),
    g(P.cdHiker, C.cdHiker),
    g(P.brickTemple, C.brickTemple),
  ],
  similar: ["dhulikhel-namobuddha-balthali-village-trek", "nagarkot-dhulikhel-namobuddha-trek", "ranikot-village-day-hike", "namobuddha-balthali-village-2-day-hike"],
  meta: {
    title: "Ranikot Panauti Balthali Namobuddha Trek, 3 Days | Big Sky Treks",
    description: "Cross the valley rim via Ranikot to a Newar homestay in Panauti, a night in Balthali village, and up to the Namobuddha monastery. A 3-day trek.",
    keywords: ["Ranikot Panauti trek", "Panauti Balthali Namobuddha trek", "Panauti homestay trek", "Balthali Namobuddha trek", "3 day trek near Kathmandu"],
  },
};

export const chandragiriChitlangMarkhuKulekhani: MultiDayHike = {
  title: "Chandragiri – Chitlang – Markhu – Kulekhani Trek",
  slug: "chandragiri-chitlang-markhu-kulekhani-trek",
  difficulty: "challenging",
  stays: [CHITLANG_HOMESTAY, MARKHU_GUESTHOUSE],
  fees: [],
  departureDay: "friday",
  driveOut: { minutes: 40 },
  driveBack: { minutes: 120, note: "over the hills via Pharping" },
  days: [
    chandragiriChitlang.days[0],
    {
      title: `Hike from ${at(CHITLANG)} to ${at(MARKHU)} on the Kulekhani Reservoir`,
      stops: [CHITLANG, MARKHU],
      high: 0,
      walkHours: [2.5, 3],
      paras: [
        "A slow morning in Chitlang: breakfast with your host family, then a walk through the village and its fields with your guide, past farmhouses and orchards, with a chance to taste the goat cheese the valley is known for.",
        "After an early lunch the trail heads south-west down the valley through farmland and forest, crossing streams and small hamlets, with the hills of the Mahabharat range rising ahead. It follows the same valley that the old porters' route took towards the plains, and it is an easy, mostly downhill walk of two and a half to three hours.",
        "You arrive at <strong>Markhu (1,535 m)</strong> at the head of the Kulekhani reservoir, Indrasarobar, a long lake among forested hills formed by the dam of Nepal's Kulekhani hydropower project. The afternoon is free to take a boat out on the lake, walk along the shore or simply sit by the water. On weekends Nepali families come here from Kathmandu for the boating and the lake fish, but on weekdays the shore is quiet.",
        "You spend the night at a lakeside guesthouse, with dinner — often fresh fish from the lake — and a quiet evening as the light fades over the water.",
      ],
      schedule: [
        ["7:30 am", "Breakfast with your host family."],
        ["8:30 am", "A walk through Chitlang's fields and orchards."],
        ["11:00 am", "Early lunch, then walk down the valley."],
        ["2:00 pm", "Arrive at Markhu on the Kulekhani reservoir."],
        ["3:00 pm", "Boat ride or a walk along the shore."],
        ["7:00 pm", "Dinner at the guesthouse."],
      ],
    },
    {
      title: `Walk Along the Reservoir from ${at(MARKHU)} to ${at(KULEKHANI)} and Drive Back to Kathmandu`,
      stops: [MARKHU, KULEKHANI],
      high: 0,
      walkHours: [3.5, 4],
      paras: [
        "Morning mist often lies on the lake at Markhu, lifting as the sun reaches the water. After breakfast you set off south along the eastern shore of Indrasarobar on the lakeside track, with the reservoir on your right and terraced hillsides and small farms above.",
        "The path rises and falls along the shore through farmland and patches of forest, with views back up the lake to Markhu and across the water to the wooded hills on the far side. Fishermen work from small boats, and the villages along the shore see few visitors. Part of the way follows a quiet dirt road above the water, with little traffic, and there are tea shops in the larger villages for a break.",
        "Near the southern end of the lake you pass the Kulekhani dam, which holds back the reservoir to feed the hydropower stations further down the valley, and descend through farmland to <strong>Kulekhani (1,335 m)</strong>, the village below the dam, for lunch at a local eating house.",
        "In the afternoon your vehicle drives you back over the hills by the road through Pharping to Kathmandu, about two hours.",
      ],
      schedule: [
        ["7:30 am", "Breakfast by the lake."],
        ["8:30 am", "Walk south along the shore of Indrasarobar."],
        ["11:00 am", "Pass the Kulekhani dam."],
        ["12:00 pm", "Arrive in Kulekhani; lunch."],
        ["1:00 pm", "Drive back via Pharping."],
        ["3:00 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Chandragiri – Chitlang – Markhu – Kulekhani Trek crosses the western rim of the Kathmandu Valley and follows the old porters' route down into the hills beyond. You climb over Chandragiri (2,551 m), with its temple and Himalayan view, to a homestay night in the farming valley of Chitlang. Then you walk down to Markhu for a night beside the Kulekhani reservoir, and along the lake shore to the dam.",
    "The first day is a serious climb of about 1,000 m with a long descent; the next two are short and easy, with time for a boat on the lake and the villages along its shore. It suits fit walkers who want a big view, village homestays and a quiet corner of the hills that few visitors reach.",
  ],
  highlights: [
    ["Chandragiri Summit", "The 2,551 m top of the western rim, with the Bhaleshwor Mahadev temple and a Himalayan view."],
    ["The Old Route to Kathmandu", "The porters' trail over which the first cars were carried into the valley."],
    ["A Night in Chitlang", "A farmhouse homestay in a valley known for its goat cheese."],
    ["Indrasarobar", "A night beside the Kulekhani reservoir, with a boat ride on the lake."],
    ["Along the Lake Shore", "A quiet walk past fishing villages to the Kulekhani dam."],
  ],
  trail:
    "Day 1 is a steep, sustained climb up the forested face of Chandragiri and a long descent to Chitlang. Day 2 is an easy walk down the valley to Markhu; day 3 follows the lakeside track, partly a quiet dirt road, before a descent to Kulekhani. Homestay and guesthouse are simple.",
  season:
    "October to March is best for the summit view and comfortable walking; spring brings rhododendrons to the forest below Chandragiri. In the monsoon the forest trails are slippery and the roads slow.",
  faqs: [
    {
      question: "Can I take the cable car up Chandragiri?",
      answer: "Yes — choose the cable car add-on and you ride up from Thankot in about ten minutes, then walk down to Chitlang. It makes day 1 much easier.",
    },
    {
      question: "Can we go boating on Indrasarobar?",
      answer: "Yes, boats can be hired at Markhu in the afternoon of day 2. The cost is small and paid locally; your guide will arrange it.",
    },
  ],
  addons: [{ title: "Cable Car Up Chandragiri", description: "Ride the cable car from Thankot to the summit instead of the 1,000 m climb on day 1, one-way ticket included.", unit: "person", pricePerUnit: 15 }],
  heroImage: P.rimTown.id,
  gallery: [
    g(P.rimTown, C.rimTown),
    g(P.terraces, "Terraced farms and houses, like the fields of the Chitlang valley."),
    g(P.valleyCity, "Kathmandu spread across the valley floor, as seen from the summit of Chandragiri."),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.hillTrail, C.hillTrail),
  ],
  similar: ["chandragiri-chitlang-2-day-hike", "pharping-champadevi-chandragiri-trek", "chandragiri-to-chitlang-day-hike", "kakani-shivapuri-chisapani-trek"],
  meta: {
    title: "Chandragiri Chitlang Markhu Kulekhani Trek, 3 Days | Big Sky Treks",
    description: "Climb Chandragiri, follow the porters' trail to a Chitlang homestay, spend a night by the Kulekhani reservoir at Markhu and walk the lake shore.",
    keywords: ["Chandragiri Chitlang Kulekhani trek", "Chitlang Markhu trek", "Kulekhani trek", "Indrasarobar hike", "Chitlang homestay trek"],
  },
};

export const kakaniShivapuriChisapani: MultiDayHike = {
  title: "Kakani – Shivapuri – Chisapani Trek",
  slug: "kakani-shivapuri-chisapani-trek",
  difficulty: "challenging",
  stays: [SURYACHAUR_CAMP, BAGHDWAR_CAMP],
  fees: [PARK_AND_CAMP_FEE],
  departureDay: "saturday",
  driveOut: { minutes: 60, note: "on the Trishuli road" },
  driveBack: { minutes: 165, note: "by jeep, down the mountain road via Sankhu" },
  transport: "The return from Chisapani is by 4WD jeep on the rough mountain road via Sankhu.",
  days: [
    {
      title: `Drive to ${at(KAKANI)} and Hike the Ridge to ${at(SURYACHAUR)}`,
      stops: [KAKANI, SURYACHAUR],
      untraced: { km: 10, ascentM: 350, descentM: 420 },
      high: 0,
      walkHours: [4, 5],
      paras: [
        "Your guide, driver and camp crew collect you after breakfast for the drive north-west out of the valley on the road to Trishuli, climbing over the rim to <strong>Kakani (2,050 m)</strong>, about an hour. Kakani looks north across the deep Trishuli valley to one of the closest mountain views near Kathmandu: the Ganesh Himal filling the skyline, with Langtang to its right and Manaslu to its left.",
        "The trek heads east along the ridge into the forest of Shivapuri Nagarjun National Park. For most of the day you walk along or just below the crest of the northern rim, through oak, rhododendron and pine, with the valley on your right and the mountains on your left whenever the trees open. It is a quiet trail with few other walkers. Lunch is a packed meal at a clearing on the ridge.",
        "In the early afternoon you reach <strong>Suryachaur (1,975 m)</strong>, a broad grassy meadow on the rim used as a paragliding launch, with a wide view of the Langtang range, the Jugal Himal and the hills of Nuwakot below.",
        "The crew sets up camp on the meadow. As the sun goes down the mountains glow across the valley, and after dinner the lights of Kathmandu spread out far below on one side, with the dark hills of Nuwakot on the other.",
      ],
      schedule: [
        ["7:30 am", "Pick-up from your hotel for the drive to Kakani."],
        ["8:30 am", "The morning Himalayan view from Kakani."],
        ["9:00 am", "Start walking east along the forested ridge."],
        ["11:30 am", "Packed lunch at a clearing on the ridge."],
        ["1:30 pm", "Arrive at the Suryachaur meadow; camp is set up."],
        ["5:30 pm", "Sunset over the Himalaya."],
        ["6:30 pm", "Dinner in camp."],
      ],
    },
    {
      title: `Hike from ${at(SURYACHAUR)} over ${at(SHIVAPURI_PEAK)} to ${at(BAGHDWAR)}`,
      stops: [SURYACHAUR, SHIVAPURI_PEAK, BAGHDWAR],
      untraced: { km: 10, ascentM: 900, descentM: 350 },
      high: 1,
      walkHours: [5, 6],
      paras: [
        "Sunrise from the Suryachaur meadow lights up the Langtang range and the Jugal Himal across the hills of Nuwakot. After breakfast in camp you set off east along the ridge into the heart of the national park.",
        "The trail climbs steadily through oak and rhododendron forest, the trees growing taller and mossier as you gain height, with glimpses north to the snow peaks and south over the valley. This is the wildest part of the park: walk quietly and you may see barking deer, wild boar tracks and troops of monkeys, and hear the calls of laughingthrushes and woodpeckers.",
        "Around midday you reach <strong>Shivapuri Peak (2,732 m)</strong>, the second-highest point on the Kathmandu Valley rim. The summit is wooded, but gaps in the trees open north to Langtang, Dorje Lakpa and the Ganesh Himal, and south over the whole valley. You eat a packed lunch at the top.",
        "A short descent leads to <strong>Baghdwar (2,520 m)</strong>, the 'tiger's gate', where the holy Bagmati River springs from stone spouts carved as tigers' heads. The crew pitches camp nearby, and the evening is quiet and cold, with dinner in camp under a sky full of stars.",
      ],
      schedule: [
        ["6:00 am", "Sunrise over the Himalaya from Suryachaur."],
        ["7:30 am", "Breakfast, then climb east along the ridge."],
        ["12:00 pm", "Shivapuri Peak; packed lunch at the top."],
        ["1:00 pm", "Descend to Baghdwar."],
        ["2:00 pm", "Camp at Baghdwar, the source of the Bagmati."],
        ["6:30 pm", "Dinner in camp."],
      ],
    },
    {
      title: `Hike from ${at(BAGHDWAR)} Along the Ridge to ${at(CHISAPANI)} and Drive Back by Jeep`,
      stops: [BAGHDWAR, CHISAPANI],
      high: 0,
      walkHours: [3.5, 4],
      paras: [
        "An early breakfast by the spring, then the last stretch of the ridge: the trail heads east from Baghdwar along the crest of the Shivapuri hills, dropping gently through rhododendron and oak forest with occasional views north to the Himalaya.",
        "Lower down, the forest opens out into clearings and the trail levels off along the northern rim, with the hills of Nuwakot and Sindhupalchok falling away to the north. It is an easy, mostly downhill walk of three and a half to four hours, and after two days in the forest you begin to meet woodcutters, herders and walkers coming up from the Chisapani side.",
        "You reach <strong>Chisapani (2,175 m)</strong>, the lodge village on the northern rim, in time for lunch on a lodge terrace facing the Himalaya — the Ganesh Himal, Langtang, Dorje Lakpa and the Jugal Himal stretched across the skyline. After two nights in camp, it feels like civilisation.",
        "After lunch a 4WD jeep takes you back on the rough mountain road that winds down the eastern hills to Sankhu and across the valley to Kathmandu, about two and three-quarter hours, arriving in the late afternoon.",
      ],
      schedule: [
        ["6:30 am", "Breakfast in camp at Baghdwar."],
        ["7:30 am", "Walk east along the ridge towards Chisapani."],
        ["11:30 am", "Arrive at Chisapani; lunch with the Himalayan view."],
        ["12:30 pm", "Jeep back to Kathmandu via Sankhu."],
        ["3:15 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Kakani – Shivapuri – Chisapani Trek walks the forested northern rim of the Kathmandu Valley from end to end through Shivapuri Nagarjun National Park. From Kakani, facing the Ganesh Himal, you follow the ridge to a camp on the meadow of Suryachaur. Then you climb over Shivapuri Peak (2,732 m) to a camp at Baghdwar, the source of the Bagmati, and walk on to the lodge village of Chisapani.",
    "With two nights camping in the national park and few other walkers, it is the wildest short trek near Kathmandu: hours of oak and rhododendron forest, sunsets and sunrises over the Himalaya and dark, starry nights. Our crew carries and pitches the camp and cooks. It suits fit walkers who are happy to camp.",
  ],
  highlights: [
    ["The Northern Rim End to End", "From Kakani to Chisapani along the forested crest of Shivapuri Nagarjun National Park."],
    ["Shivapuri Peak", "The 2,732 m summit of the park, the second-highest point on the valley rim."],
    ["Two Nights in Camp", "A tented camp on the Suryachaur meadow and another by the spring at Baghdwar."],
    ["Source of the Bagmati", "Baghdwar, where Kathmandu's holy river springs from stone tigers' heads."],
    ["Himalayan Views", "The Ganesh Himal from Kakani and the Langtang and Jugal ranges from Suryachaur and Chisapani."],
  ],
  trail:
    "Forest paths along the ridge all three days: an undulating first day, a steady climb of about 900 m to Shivapuri Peak on day 2, and a gentle descent to Chisapani on day 3. Much of the ridge trail is not mapped on OpenStreetMap, so the map shows an estimated line; several paths cross the ridge, so a guide is essential. There is no reliable water between camps.",
  season:
    "October to April is best: dry trails and clear views, with rhododendrons in March and April. Nights in camp are cold from December to February, often below freezing. Camping in the monsoon is not recommended — the forest is wet and full of leeches.",
  faqs: [
    {
      question: "Do I need my own camping gear?",
      answer: "No — tents, sleeping mats and a dining tent are included, and our crew carries and pitches them. Bring a warm sleeping bag or hire one from us (see the add-ons), and a head torch.",
    },
    {
      question: "Is camping allowed in the national park?",
      answer: "Camping is permitted at designated sites with a park permit, which we arrange and include in the price. Fires are not allowed; the crew cooks on gas stoves.",
    },
  ],
  heroImage: P.langtangPeaks.id,
  gallery: [
    g(P.langtangPeaks, C.langtangPeaks),
    g(P.hilltopFlags, C.hilltopFlags),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.hillTrail, C.hillTrail),
    g(P.cdForest, "A leaf-covered forest trail, like the quiet paths along the Shivapuri ridge."),
  ],
  similar: ["sundarijal-baghdwar-shivapuri-budhanilkantha-trek", "kakani-suryachaur-2-day-hike", "shivapuri-peak-day-hike", "sundarijal-chisapani-nagarkot-changu-narayan-trek"],
  meta: {
    title: "Kakani Shivapuri Chisapani Trek, 3 Days | Big Sky Treks",
    description: "Walk the forested northern rim from Kakani to Chisapani with camps at Suryachaur and Baghdwar, over Shivapuri Peak (2,732 m). A 3-day camping trek.",
    keywords: ["Kakani Shivapuri Chisapani trek", "Shivapuri trek", "Shivapuri camping trek", "Kakani Chisapani trek", "Kathmandu valley rim trek"],
  },
};

export const nagarkotDhulikhelNamobuddha: MultiDayHike = {
  title: "Nagarkot – Dhulikhel – Namobuddha Trek",
  slug: "nagarkot-dhulikhel-namobuddha-trek",
  difficulty: "moderate",
  stays: [NAGARKOT_HOTEL, DHULIKHEL_HOTEL],
  fees: [],
  departureDay: "tuesday",
  driveOut: { minutes: 75 },
  driveBack: { minutes: 105, note: "via Dhulikhel" },
  transport: "A short drive from your Nagarkot hotel to the View Tower before dawn on day 2.",
  days: [
    nagarkotDhulikhel.days[0],
    {
      title: `Sunrise at ${at(NAGARKOT_TOWER)}, Hike the Ridge via ${at(RAVI_OPI)} to ${at(DHULIKHEL)}`,
      transfer: "A short drive before dawn from the hotel to the View Tower.",
      stops: [NAGARKOT_TOWER, RAVI_OPI, DHULIKHEL],
      high: 0,
      walkHours: [5, 6],
      paras: [
        "A short drive before dawn takes you to the <strong>Nagarkot View Tower (2,175 m)</strong> on the ridge's southern summit for the sunrise: the Himalaya from Manaslu and the Ganesh Himal to Gaurishankar lighting up one by one, with Everest a small dark point far to the east on the clearest mornings. Breakfast is at a café near the tower.",
        "From the tower the trail follows the long spine of the ridge south-east, through pine and broadleaf forest and along the edges of terraced fields, past farmhouses where maize hangs drying under the eaves, with the mountains behind you whenever the trees open. After about three hours you reach <strong>Ravi Opi (1,570 m)</strong>, a farming village, for lunch.",
        "In the afternoon the path continues gently down along the ridge through farmland, past the campus of Kathmandu University, into <strong>Dhulikhel (1,550 m)</strong>, an old Newar trading town on the Araniko Highway. You check in to your hotel and, later, walk through the old quarter of brick houses, carved windows and temple squares with your guide.",
        "Dhulikhel faces a long stretch of the Himalaya, and on clear evenings the snow peaks from Langtang to Gaurishankar glow in the sunset. Dinner is at the hotel.",
      ],
      schedule: [
        ["5:15 am", "Short drive to the Nagarkot View Tower for sunrise."],
        ["7:00 am", "Breakfast near the tower, then start the ridge walk."],
        ["10:30 am", "Lunch at Ravi Opi."],
        ["11:30 am", "Continue along the ridge to Dhulikhel."],
        ["1:30 pm", "Check in to your hotel in Dhulikhel."],
        ["4:00 pm", "A walk through Dhulikhel's old town."],
        ["7:00 pm", "Dinner at the hotel."],
      ],
    },
    DHULIKHEL_TO_NAMOBUDDHA_HOME,
  ],
  overview: [
    "The Nagarkot – Dhulikhel – Namobuddha Trek follows the hills south-east from the most famous viewpoint on the Kathmandu Valley rim. You walk the Nagarkot Panoramic Hiking Trail and spend the night on the ridge, watch the sunrise from the Nagarkot View Tower and walk the long ridge to a hotel night in the old town of Dhulikhel, then finish at Namobuddha, the hilltop monastery of the tigress legend.",
    "With comfortable hotel nights, four to six hours of walking a day and the Himalaya in view at every sunrise and sunset, it is an easy-going trek for anyone who walks regularly — a classic of the hills just east of Kathmandu.",
  ],
  highlights: [
    ["Nagarkot Sunrise", "The Himalaya from Manaslu to Gaurishankar from the View Tower, with Everest on clear mornings."],
    ["Nagarkot Panoramic Trail", "Tamang villages, terraces and a forest viewpoint on the slopes below the ridge."],
    ["The Ridge to Dhulikhel", "A long, gently descending walk through forest and farm villages."],
    ["A Night in Dhulikhel", "An old Newar trading town facing the snow peaks from Langtang to Gaurishankar."],
    ["Namobuddha", "Finish at the hilltop monastery and stupa where the Buddha gave his body to a tigress."],
  ],
  trail:
    "Day 1 is a loop with a long descent and two climbs back to the Nagarkot ridge; day 2 loses height gently from 2,175 m to 1,550 m; day 3 undulates through farmland with a steady climb to Namobuddha. Dirt paths, farm tracks and forest trails throughout, with patchy shade.",
  season:
    "October to March gives the best chance of clear sunrises and sunsets at Nagarkot and Dhulikhel. In April and May haze often hides the peaks, and in the monsoon they are usually in cloud, though the terraces are a brilliant green.",
  faqs: [
    {
      question: "Are the hotels comfortable?",
      answer: "Yes — both are mid-range hotels with private bathrooms and hot water, and rooms or terraces facing the mountains. Ask us about upgrades to resort hotels in Nagarkot or Dhulikhel.",
    },
    {
      question: "Can we spend the last night at Namobuddha instead of driving back?",
      answer: "Yes — add a night at the monastery guesthouse for the evening and morning prayers, and walk down to Panauti on day 4. Ask us to extend the trek.",
    },
  ],
  heroImage: P.nagarkotHillside.id,
  gallery: [
    g(P.nagarkotHillside, "Nagarkot's hillside, facing the Himalaya across the northern horizon."),
    g(P.nagarkotSunrise, "Sunrise over the hills from Nagarkot."),
    g(P.whiteStupa, C.whiteStupa),
    g(P.terraces, C.terraces),
    g(P.rimTown, "Brick houses on a hillside east of the valley, with a snow peak beyond."),
  ],
  similar: ["dhulikhel-namobuddha-balthali-village-trek", "nagarkot-dhulikhel-2-day-hike", "sundarijal-chisapani-nagarkot-changu-narayan-trek", "ranikot-panauti-balthali-namobuddha-trek"],
  meta: {
    title: "Nagarkot Dhulikhel Namobuddha Trek, 3 Days | Big Sky Treks",
    description: "Walk the Nagarkot Panoramic Trail, watch sunrise from the View Tower, follow the ridge to a night in Dhulikhel and finish at Namobuddha. A 3-day trek.",
    keywords: ["Nagarkot Dhulikhel Namobuddha trek", "Nagarkot Dhulikhel trek", "Dhulikhel Namobuddha trek", "3 day trek near Kathmandu", "Nagarkot trek"],
  },
};

export const godawariPhulchowkiLakuri: MultiDayHike = {
  title: "Godawari – Phulchowki – Lakuri Bhanjyang Trek",
  slug: "godawari-phulchowki-lakuri-bhanjyang-trek",
  difficulty: "challenging",
  stays: [GODAWARI_HOTEL, LAKURI_RESORT],
  fees: [GARDEN_FEE],
  departureDay: "sunday",
  driveOut: { minutes: 50 },
  driveBack: { minutes: 40 },
  days: [
    {
      title: `Drive to ${at(GODAWARI)}, the Botanical Garden and a Walk to ${at(BISHANKHU_NARAYAN)}`,
      stops: [GODAWARI, BISHANKHU_NARAYAN, GODAWARI],
      high: 1,
      walkHours: [3, 3.5],
      paras: [
        "After breakfast you drive south-east through Lalitpur to <strong>Godawari (1,520 m)</strong> at the foot of Phulchowki, about 50 minutes. The morning is spent in the National Botanical Garden, opened in 1962 on the lower slopes of the hill: lawns, ponds and streams shaded by great trees, glasshouses of orchids and other tender plants, and a garden of the medicinal plants used in Nepal's traditional medicine.",
        "After lunch you walk north from Godawari through farmland, villages and patches of forest to <strong>Bishankhu Narayan (1,570 m)</strong>, one of the four ancient Narayan temples that guard the Kathmandu Valley. Here Vishnu is worshipped in a cleft of rock on a forested hill, reached by stone steps through the trees.",
        "The walk back to Godawari passes the sacred pool of Godawari Kunda, where a great pilgrimage fair is held once every twelve years, and the old village lanes around it. Along the way your guide points out the forest you will climb through tomorrow, rising behind the village to the summit of Phulchowki.",
        "You spend the night at a resort hotel in Godawari, with Phulchowki rising above in the evening light — tomorrow's climb.",
      ],
      schedule: [
        ["8:00 am", "Pick-up from your hotel for the drive to Godawari."],
        ["9:00 am", "The National Botanical Garden."],
        ["12:00 pm", "Lunch in Godawari."],
        ["1:00 pm", "Walk to Bishankhu Narayan."],
        ["3:30 pm", "Back via Godawari Kunda to your hotel."],
        ["7:00 pm", "Dinner at the hotel."],
      ],
    },
    {
      title: `Hike from ${at(GODAWARI)} over ${at(PHULCHOWKI)} and Along the Ridge to ${at(LAKURI_BHANJYANG)}`,
      stops: [GODAWARI, PHULCHOWKI, CHAPAKHARKA, LAKURI_BHANJYANG],
      high: 1,
      walkHours: [7, 8],
      paras: [
        "An early start for the big day of the trek. The trail leaves Godawari and climbs steadily through the forest of Phulchowki — chestnut, oak and laurel lower down, rhododendron higher up — with more than 200 kinds of birds recorded on the hill. In spring the upper slopes are red, pink and white with rhododendron flowers.",
        "After about four hours you reach the summit of <strong>Phulchowki (2,782 m)</strong>, the highest point on the rim of the Kathmandu Valley, marked by the small temple of Phulchowki Mai and prayer flags. On a clear day the panorama runs from the Annapurnas and Dhaulagiri in the west, across Langtang and the Jugal Himal, to the peaks around Everest in the east. Lunch is a packed meal at the top.",
        "The afternoon follows the forested ridge north-east off the summit, down to the clearing of <strong>Chapakharka (2,085 m)</strong> on the shoulder of the hill, and on along the crest of the rim through oak and rhododendron, with the valley on one side and the Mahabharat hills on the other.",
        "You arrive at <strong>Lakuri Bhanjyang (1,960 m)</strong>, the pass on the rim where the road from Lalitpur crosses to Panauti, in the late afternoon, and check in to a resort with a view over the hills for the night — a well-earned rest after the longest day.",
      ],
      schedule: [
        ["6:30 am", "Early breakfast at the hotel."],
        ["7:00 am", "Start the climb through the Phulchowki forest."],
        ["11:00 am", "Phulchowki summit; packed lunch with the view."],
        ["12:00 pm", "Descend along the ridge to Chapakharka."],
        ["2:30 pm", "Ridge walk to Lakuri Bhanjyang."],
        ["4:00 pm", "Arrive at your resort."],
        ["7:00 pm", "Dinner at the resort."],
      ],
    },
    {
      title: `Hike from ${at(LAKURI_BHANJYANG)} Down to ${at(LUBHU)} and Drive Back to Kathmandu`,
      stops: [LAKURI_BHANJYANG, LUBHU],
      high: 0,
      walkHours: [2.5, 3],
      paras: [
        "Sunrise from Lakuri Bhanjyang looks north over the whole Kathmandu Valley, often filled with morning mist, to the Himalaya beyond, and south over the forested Mahabharat hills rolling towards the plains. After a leisurely breakfast you start down the last stretch of the trek.",
        "The trail drops north-west off the rim, through forest and then terraced farmland and scattered farmhouses, with the valley floor and the rooftops of Lalitpur growing larger below. The descent is steep in places, and your guide takes it steadily, with stops where the trees open for a last look back at the ridge you walked yesterday and the summit of Phulchowki beyond.",
        "You reach <strong>Lubhu (1,350 m)</strong>, a Newar town of handloom weavers at the foot of the hills, in time for lunch. Afterwards your guide takes you through its lanes, where the clack of wooden looms comes from open doorways, and past the old Mahalaxmi temple in the town square. Lubhu's cotton cloth and shawls are sold in Kathmandu's markets, and you can buy them here at the source.",
        "In the early afternoon your vehicle drives you back across Lalitpur to your hotel, about 40 minutes, with time to rest after three days on the rim of the valley.",
      ],
      schedule: [
        ["6:00 am", "Sunrise over the valley from Lakuri Bhanjyang."],
        ["7:30 am", "Breakfast at the resort."],
        ["8:30 am", "Walk down through forest and farmland."],
        ["11:30 am", "Arrive in Lubhu; lunch."],
        ["12:30 pm", "The weavers' lanes and the Mahalaxmi temple."],
        ["1:30 pm", "Drive back to Kathmandu."],
        ["2:15 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Godawari – Phulchowki – Lakuri Bhanjyang Trek climbs the highest hill on the rim of the Kathmandu Valley and follows the forested ridge east along the south-eastern rim. After a first day among the Botanical Garden and the temples of Godawari, you climb over the summit of Phulchowki (2,782 m), with its Himalayan panorama, and walk the ridge to a resort night at Lakuri Bhanjyang, before descending to the weavers' town of Lubhu.",
    "Day 2 is a long, demanding traverse — about 1,300 m of climbing in seven to eight hours — through some of the richest forest and birdlife in Nepal, while days 1 and 3 are short. With comfortable hotel nights at both ends of the big day, it suits fit walkers and nature lovers.",
  ],
  highlights: [
    ["Phulchowki Summit", "The highest point on the valley rim, with a panorama from the Annapurnas to the peaks around Everest."],
    ["The Phulchowki Forest", "Chestnut, oak and rhododendron forest with more than 200 kinds of birds."],
    ["Godawari", "The National Botanical Garden, the sacred pool of Godawari Kunda and the rock temple of Bishankhu Narayan."],
    ["The South-East Rim", "A ridge walk via Chapakharka to Lakuri Bhanjyang, between the valley and the Mahabharat hills."],
    ["Sunrise at Lakuri Bhanjyang", "The whole valley below, often in morning mist, with the Himalaya beyond."],
  ],
  trail:
    "Day 1 is an easy walk on village lanes and paths. Day 2 is long and hard: a sustained climb of about 1,300 m on forest trails to the summit, then a long descent and ridge walk. Day 3 is a steep descent of two and a half to three hours. Shaded for most of day 2.",
  season:
    "October to April is best: clear summit views from October to December, rhododendrons and the best birding in March and April. Phulchowki's summit is cold and sometimes snowy in January and February. The monsoon makes the forest trails muddy and leech-ridden.",
  faqs: [
    {
      question: "How hard is the Phulchowki day?",
      answer: "It is the hardest day of any of our short treks: about 1,300 m of climbing and 800 m of descent in seven to eight hours. You should be comfortable walking uphill for four hours. If you prefer, we can drive you partway up the summit road and walk from there.",
    },
    {
      question: "Is this a good trek for birdwatching?",
      answer: "Yes — Phulchowki is one of the best birding sites in Nepal. Bring binoculars, and ask us about a specialist bird guide for day 2.",
    },
  ],
  heroImage: P.phulchokiFlags.id,
  gallery: [
    g(P.phulchokiFlags, "Prayer flags on the summit of Phulchowki, with the distant Himalaya on the horizon."),
    g(P.phulchokiBird, "A small songbird in the Phulchowki forest, one of the best birdwatching areas near Kathmandu."),
    g(P.phulchokiRoad, "The tall forest on the slopes of Phulchowki."),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.valleyCity, C.valleyCity),
  ],
  similar: ["lakuri-bhanjyang-ridge-day-hike", "phulchoki-hill-day-hike", "godawari-botanical-garden-and-phulchowki-forest-day-hike", "ranikot-panauti-balthali-namobuddha-trek"],
  meta: {
    title: "Godawari Phulchowki Lakuri Bhanjyang Trek, 3 Days | Big Sky Treks",
    description: "Godawari's garden and temples, a traverse over Phulchowki (2,782 m), the valley's highest hill, and a resort night at Lakuri Bhanjyang. A 3-day trek.",
    keywords: ["Phulchowki trek", "Godawari Phulchowki trek", "Phulchowki Lakuri Bhanjyang trek", "Lakuri Bhanjyang trek", "3 day trek near Kathmandu"],
  },
};

export const pharpingChampadeviChandragiri: MultiDayHike = {
  title: "Pharping – Champadevi – Chandragiri Trek",
  slug: "pharping-champadevi-chandragiri-trek",
  difficulty: "challenging",
  stays: [PHARPING_GUESTHOUSE, CHANDRAGIRI_RESORT],
  fees: [],
  departureDay: "friday",
  driveOut: { minutes: 60, note: "past Chobhar Gorge" },
  driveBack: { minutes: 40, note: "from the cable car base station", from: "the cable car base station at Thankot" },
  days: [
    pharpingChampadeviKirtipur.days[0],
    {
      title: `Hike from ${at(PHARPING)} over ${at(CHAMPADEVI)} and Along the Ridge to ${at(CHANDRAGIRI)}`,
      stops: [PHARPING, CHAMPADEVI, CHANDRAGIRI],
      high: 2,
      walkHours: [6.5, 7.5],
      paras: [
        "After an early breakfast you leave Pharping and climb north-west through terraced farmland and then forest onto the ridge of the south-western valley rim, with views opening back over the Pharping valley and the Mahabharat hills.",
        "After about three hours you reach the summit of <strong>Champadevi (2,278 m)</strong>, where a shrine to the goddess Champadevi stands among prayer flags and offerings, with the Himalaya across the northern skyline on clear days and the whole valley spread out below. Lunch is a packed meal at the top.",
        "The afternoon follows the long forested ridge west from Champadevi towards Chandragiri, through oak and rhododendron, rising and falling over a series of forested humps with the valley on one side and the hills of Makwanpur on the other. It is the least-walked part of the rim, and you will meet few people.",
        "In the late afternoon you reach <strong>Chandragiri (2,551 m)</strong>, the high point of the western rim, where the Bhaleshwor Mahadev temple stands beside the Chandragiri Hills Resort. When the day visitors have ridden the cable car home, the summit is quiet, and the sunset over the Himalaya from the Annapurnas to Langtang is superb. Dinner is at the resort.",
      ],
      schedule: [
        ["7:00 am", "Breakfast at the guesthouse."],
        ["7:30 am", "Climb through farmland and forest towards Champadevi."],
        ["10:30 am", "Champadevi summit; packed lunch."],
        ["11:30 am", "The long ridge walk west to Chandragiri."],
        ["3:30 pm", "Arrive at the Chandragiri Hills Resort."],
        ["5:30 pm", "Sunset over the Himalaya from the summit."],
        ["7:00 pm", "Dinner at the resort."],
      ],
    },
    {
      title: `Sunrise at ${at(CHANDRAGIRI)} and Hike Down Through the Forest to ${at(CHANDRAGIRI_BASE)}`,
      stops: [CHANDRAGIRI, CHANDRAGIRI_BASE],
      high: 0,
      walkHours: [2, 2.5],
      paras: [
        "Sunrise from the summit of Chandragiri is one of the finest on the valley rim: the first light on the Annapurnas, Manaslu, the Ganesh Himal and Langtang, while the Kathmandu Valley below is still full of morning mist. Visit the Bhaleshwor Mahadev temple as the first worshippers arrive, then breakfast at the resort.",
        "In the mid-eighteenth century, the story goes, Prithvi Narayan Shah of Gorkha first looked down on the Kathmandu Valley from this hill and resolved to conquer it — which he did, uniting Nepal. Your guide tells the story with the valley spread out in front of you.",
        "The trail down to Thankot drops straight down the forested north-east face of the hill, losing about 1,000 m in two to two and a half hours on earth paths and stone steps through rhododendron, oak and pine, with the cable car gliding silently overhead. It is steep and hard on the knees, so walking poles help; if you prefer, you can ride the cable car down instead.",
        "Your vehicle meets you at the cable car base station at <strong>Thankot (1,570 m)</strong> for the 40-minute drive back to your hotel, arriving around midday.",
      ],
      schedule: [
        ["6:00 am", "Sunrise over the Himalaya from Chandragiri."],
        ["6:45 am", "The Bhaleshwor Mahadev temple."],
        ["7:30 am", "Breakfast at the resort."],
        ["8:30 am", "Walk down through the forest to Thankot."],
        ["11:00 am", "Drive back from the cable car base station."],
        ["11:45 am", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Pharping – Champadevi – Chandragiri Trek walks the whole south-western rim of the Kathmandu Valley. You start among the caves of Guru Rinpoche, the Shesh Narayan temple and the Kali temple of Dakshinkali at Pharping, where you spend the first night. Then you climb over Champadevi (2,278 m) and follow the long forested ridge west to a resort night beside the summit of Chandragiri (2,551 m), before walking down through the forest to Thankot.",
    "Day 2 is long, with about 1,350 m of climbing through quiet forest; days 1 and 3 are short. With a night at Pharping's monasteries and a sunset and sunrise from Chandragiri, it combines Buddhist and Hindu culture with some of the best Himalayan views on the rim.",
  ],
  highlights: [
    ["Guru Rinpoche's Caves", "The Asura and Yanglesho caves at Pharping, among the holiest places in Nepal for Tibetan Buddhists."],
    ["Champadevi Summit", "The goddess's shrine on the 2,278 m top of the south-western rim."],
    ["The Quiet Ridge", "The least-walked stretch of the valley rim, from Champadevi west to Chandragiri."],
    ["A Night at Chandragiri", "Sunset and sunrise over the Himalaya from the summit after the day visitors have gone."],
    ["Prithvi Narayan Shah's View", "The hill where the king of Gorkha resolved to unite Nepal."],
  ],
  trail:
    "Day 1 is easy: village lanes and a short forest trail between Pharping and Dakshinkali. Day 2 is long: a steady climb to Champadevi and an undulating forest ridge to Chandragiri, with about 1,350 m of ascent in all. Day 3 is a steep forest descent of about 1,000 m. The Chandragiri resort is comfortable; the Pharping guesthouse is simple.",
  season:
    "October to March gives the clearest sunsets and sunrises from Chandragiri and comfortable walking. March and April bring rhododendrons to the ridge. In the monsoon the forest trails are muddy and the views usually hidden.",
  faqs: [
    {
      question: "Can we ride the cable car down on the last day?",
      answer: "Yes — choose the cable car add-on and ride down from the summit in about ten minutes instead of the steep forest descent.",
    },
    {
      question: "What is the Chandragiri Hills Resort like?",
      answer: "A large, comfortable hotel beside the summit, with private bathrooms, mountain-view rooms and a restaurant. Single rooms and upgrades to mountain-view rooms are available on request.",
    },
  ],
  addons: [{ title: "Cable Car Down Chandragiri", description: "Ride the cable car down to Thankot on day 3 instead of the steep forest descent, one-way ticket included.", unit: "person", pricePerUnit: 15 }],
  heroImage: P.cdHiker.id,
  gallery: [
    g(P.cdHiker, "Looking out over the forested hills of the south-western rim."),
    g(P.cdShrine, "The stone shrine at the top of Champadevi, hung with offerings left by pilgrims."),
    g(P.rimTown, C.rimTown),
    g(P.flagsHillside, C.flagsHillside),
    g(P.valleyCity, "Kathmandu spread across the valley floor, as seen from the summit of Chandragiri."),
  ],
  similar: ["chandragiri-chitlang-markhu-kulekhani-trek", "pharping-champadevi-kirtipur-2-day-hike", "champadevi-hill-day-hike", "chandragiri-hill-day-hike"],
  meta: {
    title: "Pharping Champadevi Chandragiri Trek, 3 Days | Big Sky Treks",
    description: "Pharping's caves and temples, a ridge walk over Champadevi to a night at Chandragiri with sunset and sunrise, and down to Thankot. A 3-day trek.",
    keywords: ["Pharping Champadevi Chandragiri trek", "Champadevi Chandragiri trek", "Chandragiri trek", "Pharping trek", "Kathmandu valley rim trek"],
  },
};

export const sankhuBajrayoginiNagarkotChangu: MultiDayHike = {
  title: "Sankhu – Bajrayogini – Nagarkot – Changu Narayan Trek",
  slug: "sankhu-bajrayogini-nagarkot-changu-narayan-trek",
  difficulty: "moderate",
  stays: [NAGARKOT_HOTEL, CHANGU_GUESTHOUSE],
  fees: [CHANGU_FEE, BHAKTAPUR_FEE],
  departureDay: "sunday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 45 },
  days: [
    sankhuNagarkot.days[0],
    {
      title: `Sunrise at ${at(NAGARKOT)}, Hike via ${at(TELKOT)} to ${at(CHANGU_NARAYAN)}`,
      stops: [NAGARKOT, TELKOT, CHANGU_NARAYAN],
      high: 0,
      walkHours: [3.5, 4.5],
      paras: [
        "The day starts before dawn with the sunrise from Nagarkot: from the hotel terrace or the hilltop nearby, the snow peaks from Manaslu and the Ganesh Himal to Gaurishankar light up one by one, and on clear mornings Everest shows as a small dark point far to the east. Breakfast is at the hotel.",
        "The trail heads north-west along the ridge, dropping gently through pine forest and past farmhouses and terraced fields, to <strong>Telkot (1,525 m)</strong>, a saddle with tea shops, for a break. From Telkot the path follows the forested crest west, rising and falling gently, until the pagoda roofs of Changu Narayan appear among the trees.",
        "You reach <strong>Changu Narayan (1,541 m)</strong>, the oldest temple in the Kathmandu Valley, in time for lunch and check in to a small guesthouse in the village. In the afternoon your guide shows you the temple, part of the valley's UNESCO World Heritage Site: the pillar inscription of King Manadeva dated 464 AD, the oldest dated inscription in Nepal, and the Licchavi sculptures of Vishnu riding Garuda and Vishnu Vikranta striding across the three worlds. There is time for the small museum of village life and the thangka painters' workshops.",
        "In the evening, after the day visitors have gone, the temple square is quiet and the village returns to its own rhythm. Dinner is at the guesthouse.",
      ],
      schedule: [
        ["6:00 am", "Sunrise over the Himalaya from Nagarkot."],
        ["7:30 am", "Breakfast, then start the walk to Changu Narayan."],
        ["9:30 am", "Tea break at Telkot."],
        ["11:30 am", "Arrive in Changu; lunch and check in."],
        ["2:00 pm", "The Changu Narayan temple and the village with your guide."],
        ["7:00 pm", "Dinner at the guesthouse."],
      ],
    },
    {
      title: `Hike from ${at(CHANGU_NARAYAN)} Down to ${at(BHAKTAPUR)} and Drive Back to Kathmandu`,
      stops: [CHANGU_NARAYAN, BHAKTAPUR],
      high: 0,
      walkHours: [1.5, 2],
      paras: [
        "An early visit to the temple as the morning worship begins, when villagers bring offerings and the priests ring the bells. After breakfast you walk down off the Changu ridge towards Bhaktapur.",
        "The path descends through terraced fields and small farming settlements, crosses the Manohara valley farmland and enters Bhaktapur through its quieter northern lanes, about two hours in all. Walking in, rather than arriving by car, you pass the city's working neighbourhoods — dyers, woodcarvers and grain laid out to dry in the courtyards — before reaching the great squares.",
        "<strong>Bhaktapur (1,400 m)</strong> is the best preserved of the valley's three royal cities. You spend the rest of the morning and lunch in its squares with your guide: the palace of fifty-five windows, the Golden Gate and the stone Vatsala Durga temple in Durbar Square, the five-tiered Nyatapola in Taumadhi Square, the Dattatreya temple and the old monasteries, and the potters at their wheels in Pottery Square — with a clay bowl of juju dhau, Bhaktapur's famous sweet yoghurt, to finish.",
        "In the early afternoon your vehicle drives you back to your hotel in Kathmandu, about 45 minutes.",
      ],
      schedule: [
        ["6:30 am", "Morning worship at the Changu Narayan temple."],
        ["7:30 am", "Breakfast at the guesthouse."],
        ["8:30 am", "Walk down through the farmland to Bhaktapur."],
        ["10:30 am", "Durbar Square, Taumadhi Square and Pottery Square."],
        ["12:30 pm", "Lunch in the old city."],
        ["1:45 pm", "Drive back to Kathmandu."],
        ["2:30 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Sankhu – Bajrayogini – Nagarkot – Changu Narayan Trek links four of the great sights of the eastern Kathmandu Valley on foot. You climb from the Newar town of Sankhu, by way of its forest temple of Bajrayogini, to a hotel night at Nagarkot with sunset and sunrise over the Himalaya. Next comes a walk down the ridge to a night beside Changu Narayan, the oldest temple in the valley, and a final walk into the royal city of Bhaktapur.",
    "The walking is moderate — one climb of about 700 m on day 1 and two short, mostly downhill days — so there is plenty of time for temples, villages and views. It is the ideal short trek for travellers who want culture as much as hiking.",
  ],
  highlights: [
    ["Bajrayogini Temple", "A forest pagoda of 1655 above Sankhu, sacred to Buddhists and Hindus alike."],
    ["Sunset and Sunrise at Nagarkot", "The Himalaya from Manaslu to Gaurishankar, with Everest on clear mornings."],
    ["A Night at Changu Narayan", "The valley's oldest temple in the quiet of evening and early morning."],
    ["Bhaktapur", "The palaces, pagodas and potters of the valley's best preserved royal city."],
    ["Four World-Class Sights", "Sankhu, Nagarkot, Changu Narayan and Bhaktapur, all on foot."],
  ],
  trail:
    "Day 1 has a stone stairway to the temple and a steady climb of about 700 m in all to Nagarkot. Day 2 follows the ridge down to Changu Narayan, losing about 500 m; day 3 is a short descent through farmland to Bhaktapur. Good, well-used trails throughout.",
  season:
    "October to March is best for the views from Nagarkot and comfortable walking. Bhaktapur's Bisket Jatra at the Nepali New Year in April and the Swasthani festival at Sankhu in January and February are worth planning around.",
  faqs: [
    {
      question: "Are the Changu Narayan and Bhaktapur tickets included?",
      answer: "Yes, both entry tickets for foreign visitors are included, and your guide buys them on the way in. Keep the Bhaktapur ticket with you, as it is checked at several points.",
    },
    {
      question: "What is the guesthouse in Changu like?",
      answer: "A small, simple family-run guesthouse or homestay a few minutes from the temple, with twin rooms. Bathrooms may be shared.",
    },
  ],
  heroImage: P.nyatapola.id,
  gallery: [
    g(P.nyatapola, "The five-tiered Nyatapola in Bhaktapur's Taumadhi Square, where the trek ends."),
    g(P.bhaktapurSquare, "Bhaktapur Durbar Square, with the stone Vatsala Durga temple and King Bhupatindra Malla's column."),
    g(P.nagarkotSunrise, "Sunrise over the hills from Nagarkot."),
    g(P.nagarkotRidge, "The Nagarkot ridge and its hotels, with the snow peaks behind."),
    g(P.pagodaArch, C.pagodaArch),
  ],
  similar: ["sundarijal-chisapani-nagarkot-changu-narayan-trek", "sankhu-nagarkot-2-day-hike", "nagarkot-changu-narayan-2-day-hike", "nagarkot-dhulikhel-namobuddha-trek"],
  meta: {
    title: "Sankhu Bajrayogini Nagarkot Changu Narayan Trek | Big Sky Treks",
    description: "A 3-day trek from Sankhu's Bajrayogini temple to a night at Nagarkot, a night beside Changu Narayan, and down to Bhaktapur. Guided, with tickets.",
    keywords: ["Sankhu Nagarkot Changu Narayan trek", "Bajrayogini Nagarkot trek", "Nagarkot Changunarayan Bhaktapur trek", "3 day trek near Kathmandu", "Sankhu trek"],
  },
};

export const sundarijalBaghdwarShivapuriBudhanilkantha: MultiDayHike = {
  title: "Sundarijal – Baghdwar – Shivapuri – Budhanilkantha Trek",
  slug: "sundarijal-baghdwar-shivapuri-budhanilkantha-trek",
  difficulty: "challenging",
  stays: [CHISAPANI_LODGE, BAGHDWAR_CAMP],
  fees: [PARK_AND_CAMP_FEE],
  departureDay: "saturday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 30 },
  days: [
    SUNDARIJAL_TO_CHISAPANI,
    CHISAPANI_TO_BAGHDWAR_CAMP,
    {
      title: `Hike from ${at(BAGHDWAR)} over ${at(SHIVAPURI_PEAK)} and Down to ${at(BUDHANILKANTHA)}`,
      stops: [BAGHDWAR, SHIVAPURI_PEAK, SHIVAPURI_GATE, BUDHANILKANTHA],
      high: 1,
      walkHours: [3.5, 4],
      paras: [
        "An early breakfast by the spring at Baghdwar, then a short, steep climb through the forest to <strong>Shivapuri Peak (2,732 m)</strong>, the second-highest point on the Kathmandu Valley rim. In the clear morning air the gaps in the trees open north to the snow of Langtang, Dorje Lakpa and the Ganesh Himal, and south over the whole valley, often still filled with mist.",
        "From the summit the trail goes straight down the south face of Shivapuri on a long, steep stone stairway through oak and rhododendron forest, losing more than 1,000 m. It is hard on the knees, and your guide takes it steadily, with breaks where the forest opens to views over the city.",
        "At the foot of the stairway you leave the national park by the Panimuhan gate and walk down the lane to <strong>Budhanilkantha (1,440 m)</strong>, where the Sleeping Vishnu — a 5 m figure of the god carved from a single block of stone more than a thousand years ago — lies on the coils of the cosmic serpent in a sacred pool, with worshippers leaving flowers at his feet.",
        "After lunch near the temple your vehicle drives you back to your hotel, about half an hour.",
      ],
      schedule: [
        ["6:30 am", "Breakfast in camp at Baghdwar."],
        ["7:15 am", "Climb to Shivapuri Peak."],
        ["8:15 am", "The summit and the morning view."],
        ["9:00 am", "Descend the stone stairway through the forest."],
        ["11:30 am", "The park gate and the lane down to Budhanilkantha; the Sleeping Vishnu."],
        ["12:30 pm", "Lunch near the temple."],
        ["1:30 pm", "Drive back to your hotel."],
        ["2:00 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Sundarijal – Baghdwar – Shivapuri – Budhanilkantha Trek crosses Shivapuri Nagarjun National Park from east to west over its highest point. You climb from the waterfall and reservoir of Sundarijal over Borlang Bhanjyang to a lodge night at Chisapani, facing the Himalaya, then follow the quiet forested ridge west to a camp at Baghdwar, the source of the Bagmati. On the last morning you climb Shivapuri Peak (2,732 m) and descend the long stairway to the Sleeping Vishnu of Budhanilkantha.",
    "It is a trek through the wildest forest near Kathmandu, with a mountain lodge, a night in camp by a sacred spring and few other walkers on the ridge. Our crew carries and pitches the camp and cooks. It suits fit walkers — day 1 climbs more than 1,000 m and day 3 descends more than 1,000 m on steps.",
  ],
  highlights: [
    ["Across the National Park", "From Sundarijal to Budhanilkantha over the forested crest of Shivapuri."],
    ["Sunrise at Chisapani", "The Ganesh Himal, Langtang, Dorje Lakpa and the Jugal Himal from the lodge village."],
    ["A Night by the Sacred Spring", "A tented camp at Baghdwar, where the holy Bagmati River is born."],
    ["Shivapuri Peak", "The 2,732 m summit of the park in the clear morning air."],
    ["The Sleeping Vishnu", "Finish at Budhanilkantha's great stone Vishnu lying on the cosmic serpent."],
  ],
  trail:
    "Day 1 is a hard climb on steps and forest paths to Chisapani; day 2 follows a quiet forest ridge west, climbing about 550 m to Baghdwar; day 3 is a short climb to the summit and a long, steep stone stairway down. Day 1 is not fully mapped on OpenStreetMap, so the map shows an estimated line for the whole trek. There is little reliable water on the ridge.",
  season:
    "October to April is best, with dry trails, clear views and rhododendrons in March and April. Nights at Chisapani and in camp are cold from December to February, often below freezing. Avoid the monsoon, when the ridge trail is wet and full of leeches.",
  faqs: [
    {
      question: "Do I need my own camping gear?",
      answer: "No — tents, sleeping mats and a dining tent are included, and our crew carries and pitches them. Bring a warm sleeping bag or hire one from us, and a head torch.",
    },
    {
      question: "How hard is the descent from Shivapuri?",
      answer: "It is a long, steep stone stairway of more than 1,000 m — hard on the knees but not technical. Walking poles help a lot; your guide sets a steady pace with plenty of breaks.",
    },
  ],
  heroImage: P.hilltopFlags.id,
  gallery: [
    g(P.hilltopFlags, C.hilltopFlags),
    g(P.flagsHillside, C.flagsHillside),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.stoneSteps, C.stoneSteps),
    g(P.langtangPeaks, C.langtangPeaks),
  ],
  similar: ["kakani-shivapuri-chisapani-trek", "sundarijal-chisapani-nagarkot-changu-narayan-trek", "sundarijal-to-baghdwar-day-hike", "shivapuri-peak-day-hike"],
  meta: {
    title: "Sundarijal Baghdwar Shivapuri Budhanilkantha Trek | Big Sky Treks",
    description: "Cross Shivapuri National Park: Sundarijal to a lodge at Chisapani, a camp at Baghdwar, over Shivapuri Peak and down to Budhanilkantha. A 3-day trek.",
    keywords: ["Shivapuri trek", "Sundarijal Baghdwar Shivapuri trek", "Shivapuri Budhanilkantha trek", "Baghdwar camping trek", "Shivapuri National Park trek"],
  },
};

/** In the order of the list the region was built from. */
export const THREE_DAY: MultiDayHike[] = [
  sundarijalChisapaniNagarkotChangu,
  dhulikhelNamobuddhaBalthali,
  ranikotPanautiBalthaliNamobuddha,
  chandragiriChitlangMarkhuKulekhani,
  kakaniShivapuriChisapani,
  nagarkotDhulikhelNamobuddha,
  godawariPhulchowkiLakuri,
  pharpingChampadeviChandragiri,
  sankhuBajrayoginiNagarkotChangu,
  sundarijalBaghdwarShivapuriBudhanilkantha,
];
