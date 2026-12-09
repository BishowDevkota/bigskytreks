/** The "One Night Two Days Hike Near Kathmandu" region: ten one-night hikes. */
import { PARK_FEE } from "../kathmandu-day-hikes/hikes-north";
import { C, g, P } from "../kathmandu-day-hikes/photos";
import {
  BAJRAYOGINI,
  BALTHALI,
  BORLANG_BHANJYANG,
  CHAMPADEVI,
  CHANDRAGIRI,
  CHANDRAGIRI_BASE,
  CHANGU_NARAYAN,
  CHISAPANI,
  DAKSHINKALI,
  DANDAGAUN,
  DHULIKHEL,
  KAFLENIGAUN,
  KAKANI,
  KAKANI_VILLAGE,
  KARTIKE,
  KAVRE_BHANJYANG,
  KHOPASI,
  MULKHARKA,
  NAGARKOT,
  NAGARKOT_TOWER,
  NAMOBUDDHA,
  PANAUTI,
  PANORAMIC_VIEWPOINT,
  PHARPING,
  PHARPING_RESERVOIR,
  RAVI_OPI,
  SANKHU,
  SUNDARIJAL,
  SURYACHAUR,
  TELKOT,
  CHITLANG,
  BHAKTAPUR,
  YANGLESHO,
} from "../kathmandu-day-hikes/places";
import { at } from "../new-treks/types";
import { JHULE, KIRTIPUR, MARKHU } from "./places";
import type { Leg, MultiDayHike } from "./types";

export const BHAKTAPUR_FEE = { item: "the Bhaktapur Durbar Square entry ticket", usd: 14 };
export const CHANGU_FEE = { item: "the Changu Narayan temple entry ticket", usd: 3 };

export const CHISAPANI_STAY = {
  place: CHISAPANI,
  name: "Lodge in Chisapani",
  description: "A night in a simple trekkers' lodge in Chisapani, in a twin room with blankets, facing the Himalaya.",
};
export const NAGARKOT_STAY = {
  place: NAGARKOT,
  name: "Hotel in Nagarkot",
  description: "A night in a mid-range hotel on the Nagarkot ridge, in a twin or double room with a private bathroom and a view towards the Himalaya.",
};

/** Day 1 of both Chisapani hikes: up from Sundarijal over Borlang Bhanjyang. */
export const SUNDARIJAL_TO_CHISAPANI: Leg = {
  title: `Drive to ${at(SUNDARIJAL)} and Hike via ${at(MULKHARKA)} and ${at(BORLANG_BHANJYANG)} to ${at(CHISAPANI)}`,
  stops: [SUNDARIJAL, MULKHARKA, BORLANG_BHANJYANG, CHISAPANI],
  untraced: { km: 12, ascentM: 1150, descentM: 350 },
  high: 2,
  walkHours: [5, 6],
  paras: [
    "Your guide and driver collect you after breakfast for the 45-minute drive to <strong>Sundarijal (1,390 m)</strong> at the north-east corner of the valley. After the national park checkpoint you climb the long flight of stone steps beside the old water pipeline, past the waterfall and the small hydropower station of 1934, to the Sundarijal dam and reservoir in the forest.",
    "Above the reservoir the trail climbs steeply to <strong>Mulkharka (1,890 m)</strong>, a Tamang village of scattered farmhouses with tea shops looking back over the whole valley. The path then continues up through oak, pine and rhododendron forest — the start of the old Helambu trail — past the tea shops of Chauki Bhanjyang, where you stop for lunch.",
    "In the afternoon the forest trail reaches <strong>Borlang Bhanjyang (2,425 m)</strong>, the pass at the top of the climb, and drops gently for about 45 minutes to <strong>Chisapani (2,175 m)</strong>, a lodge village on the northern rim of Shivapuri whose name means 'cold water'.",
    "From the lodge terraces, the Himalaya stretches across the northern skyline — the Ganesh Himal, Langtang, Dorje Lakpa and the Jugal Himal — and on clear evenings the snow turns pink and gold at sunset. Dinner is dal bhat or noodles in the warm lodge kitchen, and the night is cold, quiet and full of stars.",
  ],
  schedule: [
    ["7:00 am", "Pick-up from your hotel for the drive to Sundarijal."],
    ["7:45 am", "Climb past the waterfall to the Sundarijal reservoir."],
    ["9:45 am", "Tea break at Mulkharka."],
    ["12:00 pm", "Lunch at Chauki Bhanjyang."],
    ["1:45 pm", "Borlang Bhanjyang, the high point of the day."],
    ["2:45 pm", "Arrive at your lodge in Chisapani."],
    ["5:30 pm", "Sunset on the Himalaya from the lodge terrace."],
    ["7:00 pm", "Dinner at the lodge."],
  ],
};

export const chisapaniNagarkot: MultiDayHike = {
  title: "Chisapani – Nagarkot 2-Day Hike",
  slug: "chisapani-nagarkot-2-day-hike",
  difficulty: "challenging",
  stays: [{ ...CHISAPANI_STAY, class: "lodge" }],
  fees: [PARK_FEE],
  departureDay: "friday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 75, note: "through Bhaktapur" },
  days: [
    SUNDARIJAL_TO_CHISAPANI,
    {
      title: `Hike from ${at(CHISAPANI)} via ${at(JHULE)} to ${at(NAGARKOT)} and Drive Back to Kathmandu`,
      stops: [CHISAPANI, JHULE, NAGARKOT],
      high: 0,
      walkHours: [6.5, 7.5],
      paras: [
        "Wake early for sunrise over the Himalaya from Chisapani, when the snow peaks from the Ganesh Himal to the Jugal Himal catch the first light above the dark ridges. After breakfast at the lodge you set off east on the long ridge walk to Nagarkot — the longest and most varied day of the trip.",
        "The trail follows the old Helambu route east and south along the rim of the hills, through oak and rhododendron forest and open farmland, past farming hamlets where children walk to school and farmers work the terraces. The mountains stay on your left whenever the trees open. Around four hours from Chisapani you reach <strong>Jhule (2,025 m)</strong>, a ridge-top village, for lunch.",
        "From Jhule the path drops off the ridge through farmland and forest, crossing small streams and terraced valleys, then climbs steadily for the last hour up through pine woods onto the Nagarkot ridge. It is a long afternoon, and your guide keeps an even pace with plenty of short breaks.",
        "You arrive at <strong>Nagarkot (1,950 m)</strong>, the famous viewpoint on the eastern rim of the Kathmandu Valley, in the late afternoon, with time for tea facing the mountains before your vehicle drives you down through Bhaktapur to your hotel in Kathmandu, arriving in the early evening.",
      ],
      schedule: [
        ["5:45 am", "Sunrise over the Himalaya from Chisapani."],
        ["7:00 am", "Breakfast, then start the ridge walk east."],
        ["11:00 am", "Lunch at Jhule."],
        ["12:00 pm", "Continue through farmland and forest towards Nagarkot."],
        ["3:30 pm", "Arrive in Nagarkot; tea with the view."],
        ["4:00 pm", "Drive back through Bhaktapur."],
        ["5:15 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Chisapani – Nagarkot 2-Day Hike walks the classic short trek along the northern and eastern rim of the Kathmandu Valley. On the first day you climb from Sundarijal through Shivapuri Nagarjun National Park and over the pass of Borlang Bhanjyang to Chisapani, a lodge village with a wide view of the Himalaya, where you watch the sunset and spend the night. On the second you follow the old ridge trail east through forest and Tamang villages to Nagarkot.",
    "It is the most trek-like of the short hikes near Kathmandu: two full days on foot, more than 1,000 m of climbing on the first, and a long second day of about seven hours. In return you get two sunsets-and-sunrise views of the Himalaya, a night in a mountain lodge and a real taste of the trails beyond the city — ideal preparation for a longer trek, or a trek in miniature for anyone short of time.",
  ],
  highlights: [
    ["Sunset and Sunrise at Chisapani", "The Ganesh Himal, Langtang, Dorje Lakpa and the Jugal Himal glowing at both ends of the day."],
    ["Through the National Park", "The waterfall and reservoir of Sundarijal, then oak and rhododendron forest over Borlang Bhanjyang (2,425 m)."],
    ["A Night in a Mountain Lodge", "Dal bhat in the lodge kitchen and a sky full of stars, far from the lights of the city."],
    ["The Ridge to Nagarkot", "A long, varied day through forest, terraces and Tamang villages, with the mountains on your left."],
    ["Finish at Nagarkot", "Tea facing the Himalaya at the famous viewpoint on the valley rim before the drive home."],
  ],
  trail:
    "Day 1 is a hard climb on stone steps and forest paths, steep to Mulkharka and steadier to Borlang Bhanjyang. Day 2 is long rather than steep — forest and farm paths with a descent from Jhule and an hour's climb at the end. Day 1 is not fully mapped on OpenStreetMap, so the map shows an estimated line; day 2 follows the mapped Helambu trail. Lodges in Chisapani are simple, with blankets and shared or basic bathrooms.",
  season:
    "October to December gives the clearest mountain views at Chisapani and dry, cool trails; February to April is also good, with the rhododendrons in flower in March and April. Nights at Chisapani are cold from December to February, sometimes below freezing. From late June to early September the trails are muddy, the forest full of leeches and the mountains usually hidden.",
  faqs: [
    {
      question: "How cold is it at Chisapani at night?",
      answer: "From December to February night temperatures can fall below freezing, and in October, November, March and April they are around 5–10°C. Lodges provide thick blankets; bring a warm jacket, a hat and a sleeping-bag liner if you like.",
    },
    {
      question: "Can we make it three days with a night in Nagarkot?",
      answer: "Yes — spend the second night in Nagarkot for the sunrise there and walk on to Dhulikhel on day 3. It is the full Chisapani–Nagarkot–Dhulikhel trek; ask us and we will plan it.",
    },
  ],
  heroImage: P.hilltopFlags.id,
  gallery: [
    g(P.hilltopFlags, C.hilltopFlags),
    g(P.hillTrail, C.hillTrail),
    g(P.nagarkotRidge, "The Nagarkot ridge, where the second day ends, with the snow peaks behind."),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.langtangPeaks, C.langtangPeaks),
    g(P.terraces, C.terraces),
  ],
  similar: ["sundarijal-chisapani-2-day-hike", "nagarkot-dhulikhel-2-day-hike", "sundarijal-to-chisapani-day-hike", "sankhu-nagarkot-2-day-hike"],
  meta: {
    title: "Chisapani Nagarkot 2-Day Hike from Kathmandu | Big Sky Treks",
    description: "Hike from Sundarijal over Borlang Bhanjyang to a night in Chisapani facing the Himalaya, then along the ridge to Nagarkot. A two-day guided trek.",
    keywords: ["Chisapani Nagarkot hike", "Chisapani Nagarkot trek", "Chisapani Nagarkot 2 days", "Sundarijal Chisapani Nagarkot", "short trek near Kathmandu"],
  },
};

export const sundarijalChisapani: MultiDayHike = {
  title: "Sundarijal – Chisapani 2-Day Hike",
  slug: "sundarijal-chisapani-2-day-hike",
  difficulty: "moderate",
  stays: [{ ...CHISAPANI_STAY, class: "lodge" }],
  fees: [PARK_FEE],
  departureDay: "wednesday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 45 },
  days: [
    SUNDARIJAL_TO_CHISAPANI,
    {
      title: `Hike from ${at(CHISAPANI)} Back over ${at(BORLANG_BHANJYANG)} to ${at(SUNDARIJAL)} and Drive to Kathmandu`,
      stops: [CHISAPANI, BORLANG_BHANJYANG, MULKHARKA, SUNDARIJAL],
      untraced: { km: 12, ascentM: 350, descentM: 1150 },
      high: 1,
      walkHours: [4, 4.5],
      paras: [
        "Wake before dawn for the sunrise from Chisapani: the long line of snow peaks from the Ganesh Himal and Langtang to Dorje Lakpa and the Jugal Himal turning pink, then gold, above the dark ridges of Nuwakot. After a leisurely breakfast with the view, there is time to walk around the village before setting off.",
        "The trail climbs gently back through the forest to <strong>Borlang Bhanjyang (2,425 m)</strong> and then descends through oak and rhododendron, where the morning light and the birdsong make it feel like a different walk from the day before. Keep an eye out for monkeys and for the bright flashes of minivets and sunbirds in the trees.",
        "Lunch is at <strong>Mulkharka (1,890 m)</strong>, the Tamang village on the hillside above the reservoir, with the whole Kathmandu Valley spread out below and the city looking very far away. After lunch the steep stone steps lead down past the Sundarijal reservoir and the waterfall to the road.",
        "Your vehicle meets you at <strong>Sundarijal (1,390 m)</strong> for the 45-minute drive back to your hotel in the middle of the afternoon.",
      ],
      schedule: [
        ["5:45 am", "Sunrise over the Himalaya from Chisapani."],
        ["7:00 am", "Breakfast with the view and a walk around the village."],
        ["8:30 am", "Set off back over Borlang Bhanjyang."],
        ["11:30 am", "Lunch at Mulkharka."],
        ["12:30 pm", "Descend past the reservoir and the waterfall."],
        ["2:15 pm", "Drive back from Sundarijal."],
        ["3:00 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Sundarijal – Chisapani 2-Day Hike is the gentlest way to spend a night in the mountains near Kathmandu. You climb from the waterfall and reservoir of Sundarijal through the forest of Shivapuri Nagarjun National Park and over the pass of Borlang Bhanjyang to Chisapani, a lodge village on the northern rim facing the Himalaya. After the sunset, a lodge dinner and the sunrise next morning, you walk back down the same way.",
    "Splitting the climb and the descent over two days makes this a comfortable trip for anyone reasonably fit, and the unhurried morning at Chisapani is the best part: the whole Himalayan skyline from the Ganesh Himal to the Jugal Himal in the dawn light. It is a lovely first taste of trekking in Nepal.",
  ],
  highlights: [
    ["Sunrise at Chisapani", "The snow peaks from the Ganesh Himal to the Jugal Himal turning pink and gold at dawn."],
    ["A Night in a Mountain Lodge", "Dinner in the lodge kitchen and a sky full of stars on the northern rim."],
    ["Shivapuri Forest", "Oak, pine and rhododendron forest over Borlang Bhanjyang (2,425 m), with monkeys and birds."],
    ["Sundarijal", "The waterfall, the 1934 powerhouse and the forest reservoir at the start and finish."],
    ["An Unhurried Pace", "The climb on day 1, the descent on day 2, and a leisurely morning in between."],
  ],
  trail:
    "Stone steps and forest paths: a steady climb on day 1, with a steep start above Sundarijal, and the same way down on day 2, which is hard on the knees on the steps. The route is not fully mapped on OpenStreetMap, so the map shows an estimated line between the stops. Lodges in Chisapani are simple, with blankets and basic bathrooms.",
  season:
    "October to December brings the clearest dawn views at Chisapani; February to April is good too, with rhododendrons in flower in March and April. Nights are cold from December to February. In the monsoon the forest trail is slippery and full of leeches, and the mountains usually hidden.",
  faqs: [
    {
      question: "Why do we come back the same way?",
      answer: "It keeps the second day short and relaxed, so you can enjoy the sunrise and the morning at Chisapani without rushing. For a different way back, the Chisapani – Nagarkot 2-Day Hike continues east along the ridge to Nagarkot instead.",
    },
    {
      question: "How cold is it at Chisapani at night?",
      answer: "From December to February it can fall below freezing at night; in spring and autumn it is around 5–10°C. The lodges provide thick blankets — bring a warm jacket and a hat.",
    },
  ],
  heroImage: P.hillTrail.id,
  gallery: [
    g(P.hillTrail, C.hillTrail),
    g(P.hilltopFlags, C.hilltopFlags),
    g(P.langtangPeaks, C.langtangPeaks),
    g(P.stoneSteps, C.stoneSteps),
    g(P.rhododendronForest, C.rhododendronForest),
  ],
  similar: ["chisapani-nagarkot-2-day-hike", "sundarijal-to-chisapani-day-hike", "kakani-suryachaur-2-day-hike", "sundarijal-to-mulkharka-village-day-hike"],
  meta: {
    title: "Sundarijal Chisapani 2-Day Hike from Kathmandu | Big Sky Treks",
    description: "Climb from Sundarijal through Shivapuri forest to a night in Chisapani, with sunset and sunrise over the Himalaya, and walk back the next day.",
    keywords: ["Sundarijal Chisapani hike", "Chisapani overnight hike", "Chisapani 2 days", "Chisapani trek", "Sundarijal Chisapani trek"],
  },
};

export const sankhuNagarkot: MultiDayHike = {
  title: "Sankhu – Nagarkot 2-Day Hike",
  slug: "sankhu-nagarkot-2-day-hike",
  difficulty: "moderate",
  stays: [{ ...NAGARKOT_STAY, class: "hotel" }],
  fees: [BHAKTAPUR_FEE],
  departureDay: "sunday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 45 },
  days: [
    {
      title: `Drive to ${at(SANKHU)}, Hike via ${at(BAJRAYOGINI)} to ${at(NAGARKOT)}`,
      stops: [SANKHU, BAJRAYOGINI, NAGARKOT],
      high: 2,
      walkHours: [5, 5.5],
      paras: [
        "After breakfast you drive north-east across the valley, past Boudhanath, to <strong>Sankhu (1,410 m)</strong>, about 45 minutes. This old Newar town was a stop on the trade route to Tibet, and its brick lanes and squares have been rebuilt with traditional carved windows since the 2015 earthquake. A stone stairway climbs from the edge of town into the forest to the <strong>Bajrayogini Temple (1,585 m)</strong>, a three-tiered pagoda of 1655 dedicated to a tantric goddess honoured by Buddhists and Hindus alike.",
        "From the temple you come back down to the Salinadi, the river of the winter Swasthani festival, and follow it out of the town before the long climb to Nagarkot begins. The trail rises steadily through farmland and then pine forest, with the north-eastern corner of the valley opening up behind you. Lunch is at a village tea shop halfway up.",
        "The last stretch climbs past the Buddha Peace Garden onto the ridge at <strong>Nagarkot (1,950 m)</strong>, where you check in to your hotel in the middle of the afternoon. There is time to rest on the terrace before the evening, when the Himalaya — Langtang, Dorje Lakpa and the Jugal Himal — glows in the sunset light across the northern horizon.",
        "Dinner is at the hotel, and an early night makes the sunrise easier.",
      ],
      schedule: [
        ["8:00 am", "Pick-up from your hotel for the drive to Sankhu."],
        ["8:45 am", "Walk through Sankhu and climb to the Bajrayogini Temple."],
        ["10:30 am", "Back down to the Salinadi and start the climb to Nagarkot."],
        ["12:30 pm", "Lunch at a village tea shop."],
        ["3:00 pm", "Arrive at your hotel in Nagarkot."],
        ["5:30 pm", "Sunset over the Himalaya."],
        ["7:00 pm", "Dinner at the hotel."],
      ],
    },
    {
      title: `Sunrise at ${at(NAGARKOT)}, Hike via ${at(TELKOT)} Down to ${at(BHAKTAPUR)} and Drive Back to Kathmandu`,
      stops: [NAGARKOT, TELKOT, BHAKTAPUR],
      high: 0,
      walkHours: [4, 5],
      paras: [
        "The day starts before dawn with the sunrise from Nagarkot: from the hotel terrace or the hilltop nearby, the snow peaks from Manaslu and the Ganesh Himal to Gaurishankar light up one by one, and on clear mornings Everest shows as a small dark point far to the east. Breakfast is at the hotel.",
        "The walk down to the valley floor follows the ridge north-west through pine forest and farmland to <strong>Telkot (1,525 m)</strong>, a saddle with tea shops, and then turns south-west down through terraced fields, bamboo groves and small settlements, past the water-supply track at Kharipati, with the rooftops of Bhaktapur growing larger below.",
        "You walk into <strong>Bhaktapur (1,400 m)</strong>, the best preserved of the valley's royal cities, for lunch and an afternoon in its squares with your guide: the palace of fifty-five windows, the Golden Gate and the stone Vatsala Durga temple in Durbar Square, the five-tiered Nyatapola in Taumadhi Square, and the potters at their wheels in Pottery Square — with a clay bowl of juju dhau, Bhaktapur's sweet yoghurt, to finish.",
        "In the late afternoon your vehicle drives you back to your hotel in Kathmandu, about 45 minutes.",
      ],
      schedule: [
        ["6:00 am", "Sunrise over the Himalaya from Nagarkot."],
        ["7:30 am", "Breakfast, then start the walk down."],
        ["9:30 am", "Tea break at Telkot."],
        ["12:00 pm", "Arrive in Bhaktapur; lunch in the old city."],
        ["1:00 pm", "Durbar Square, Taumadhi Square and Pottery Square."],
        ["3:15 pm", "Drive back to Kathmandu."],
        ["4:00 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Sankhu – Nagarkot 2-Day Hike climbs from the old Newar town of Sankhu and its forest temple of Bajrayogini to Nagarkot, the classic Himalayan viewpoint on the eastern rim of the Kathmandu Valley, for sunset and a night in a hotel on the ridge. After the sunrise next morning you walk down through forest and farmland to Bhaktapur and spend the afternoon among its palaces, pagodas and potters.",
    "It joins temples, villages, mountain views and one of the great royal cities of Nepal into two easy-paced days, with comfortable hotel accommodation in between. It suits anyone who walks regularly, families with older children, and travellers who want culture as much as hiking.",
  ],
  highlights: [
    ["Bajrayogini Temple", "A forest pagoda of 1655 above Sankhu, sacred to Buddhists and Hindus alike."],
    ["Sunset and Sunrise at Nagarkot", "The Himalaya from Manaslu to Gaurishankar — and Everest on clear mornings — from your hotel on the ridge."],
    ["Old Sankhu", "A Newar town on the old trade route to Tibet, its carved houses rebuilt since 2015."],
    ["Down the Old Footpaths", "Pine forest, terraces and farming hamlets on the walk from Nagarkot to the valley floor."],
    ["Bhaktapur", "An afternoon in its royal squares, with the Nyatapola pagoda, Pottery Square and juju dhau."],
  ],
  trail:
    "Day 1 has a stone stairway to the temple and a steady climb of about 700 m in all through farmland and forest to Nagarkot. Day 2 is mostly downhill on ridge paths, farm trails and old stone steps, losing about 600 m. Both days are on good, well-used trails, with shade in the forest stretches.",
  season:
    "October to March is best for the views from Nagarkot and comfortable walking. In April and May the mountains are often hazy by sunrise; in the monsoon they are usually hidden, though the walk is green and quiet. Bhaktapur's Bisket Jatra festival in April and the Swasthani festival at Sankhu in January and February are worth planning around.",
  faqs: [
    {
      question: "What is the hotel in Nagarkot like?",
      answer: "A comfortable mid-range hotel on the ridge with private bathrooms, hot water and a terrace or rooms facing the mountains. Ask us if you would like an upgrade to one of Nagarkot's resort hotels.",
    },
    {
      question: "Is the Bhaktapur entry ticket included?",
      answer: "Yes, the Bhaktapur Durbar Square ticket for foreign visitors is included and your guide buys it on the way in. Keep it with you, as it is checked at several points in the old city.",
    },
  ],
  heroImage: P.nagarkotSunrise.id,
  gallery: [
    g(P.nagarkotSunrise, "Sunrise over the hills from Nagarkot, where you spend the night."),
    g(P.nagarkotRidge, "The Nagarkot ridge and its hotels, with the snow peaks behind."),
    g(P.bhaktapurSquare, "Bhaktapur Durbar Square, with the stone Vatsala Durga temple, where the second day ends."),
    g(P.nyatapola, "The five-tiered Nyatapola in Taumadhi Square, the tallest pagoda in Nepal."),
    g(P.pagodaArch, C.pagodaArch),
  ],
  similar: ["nagarkot-changu-narayan-2-day-hike", "nagarkot-dhulikhel-2-day-hike", "sankhu-to-nagarkot-day-hike", "chisapani-nagarkot-2-day-hike"],
  meta: {
    title: "Sankhu Nagarkot 2-Day Hike with Bhaktapur | Big Sky Treks",
    description: "Hike from Sankhu via the Bajrayogini temple to Nagarkot for sunset and a hotel night, then down to Bhaktapur after sunrise. A two-day guided hike.",
    keywords: ["Sankhu Nagarkot hike", "Nagarkot overnight hike", "Nagarkot 2 days", "Sankhu Nagarkot Bhaktapur", "Nagarkot sunrise hike"],
  },
};

export const namobuddhaBalthali: MultiDayHike = {
  title: "Namobuddha – Balthali Village 2-Day Hike",
  slug: "namobuddha-balthali-village-2-day-hike",
  difficulty: "easy",
  stays: [
    {
      class: "lodge",
      place: BALTHALI,
      name: "Homestay in Balthali",
      description: "A night with a farming family in a Balthali homestay, or at the small village resort on the ridge, in a simple twin room.",
    },
  ],
  fees: [],
  departureDay: "monday",
  driveOut: { minutes: 105, note: "via Dhulikhel" },
  driveBack: { minutes: 75, note: "via Banepa" },
  days: [
    {
      title: `Drive to ${at(NAMOBUDDHA)} and Hike to ${at(BALTHALI)}`,
      stops: [NAMOBUDDHA, BALTHALI],
      high: 0,
      walkHours: [2.5, 3],
      paras: [
        "After breakfast you drive east out of the valley on the Araniko Highway to Dhulikhel and up the hill road to <strong>Namobuddha (1,750 m)</strong>, about an hour and three quarters. Your guide shows you the stupa where, in the story of an earlier life of the Buddha, Prince Mahasattva gave his body to feed a starving tigress and her cubs, the stone carving of the scene on the hilltop, and the Thrangu Tashi Yangtse Monastery that crowns the hill, with its painted prayer hall and young monks at their studies.",
        "After lunch near the monastery the walk to Balthali heads south-west off the hill, along forest paths and farm tracks through terraced fields, past farmhouses, haystacks and small hamlets. It is a gentle walk, mostly downhill or level, with views across the Roshi Khola valley.",
        "In the afternoon you reach <strong>Balthali (1,560 m)</strong>, a farming village spread along a terraced ridge, where you stay with a local family or at the small village resort. There is time to walk around the village, see how the family farms its terraces and, if you like, help in the kitchen.",
        "On a clear evening the Himalaya stands along the northern horizon in the sunset light. Dinner is a home-cooked meal of dal bhat, seasonal vegetables from the fields and pickles.",
      ],
      schedule: [
        ["8:00 am", "Pick-up from your hotel for the drive to Namobuddha."],
        ["9:45 am", "The Namobuddha stupa, the tigress carving and the monastery."],
        ["11:45 am", "Lunch near the monastery."],
        ["12:45 pm", "Walk through the farmland to Balthali."],
        ["3:30 pm", "Arrive at your homestay; a walk around the village."],
        ["5:30 pm", "Sunset over the Himalaya."],
        ["7:00 pm", "Home-cooked dinner with the family."],
      ],
    },
    {
      title: `Hike from ${at(BALTHALI)} via ${at(KHOPASI)} to ${at(PANAUTI)} and Drive Back to Kathmandu`,
      stops: [BALTHALI, KHOPASI, PANAUTI],
      high: 0,
      walkHours: [2.5, 3],
      paras: [
        "Morning in Balthali begins with sunrise over the Himalaya and the sounds of a farming village waking up: animals being fed, smoke from the kitchen fires and children setting off to school. After breakfast with your host family you say goodbye and walk down off the ridge.",
        "The path winds down through terraced hillsides to <strong>Khopasi (1,460 m)</strong>, a small bazaar beside a hydropower dam on the Roshi Khola, and then follows the river valley north-west between rice and vegetable fields and through small hamlets.",
        "You walk into <strong>Panauti (1,450 m)</strong>, a medieval Newar town at the meeting of the Roshi Khola and the Punyamati, for lunch and a walk through its brick lanes with your guide. The Indreshwar Mahadev temple, first built in 1294, is one of the oldest pagoda temples in Nepal, its roof struts carved with gods and goddesses; across the river are the Brahmayani temple and the cremation ghats where the rivers meet.",
        "In the afternoon your vehicle drives you back through Banepa to your hotel in Kathmandu, about an hour and a quarter.",
      ],
      schedule: [
        ["6:00 am", "Sunrise over the Himalaya from Balthali."],
        ["7:30 am", "Breakfast with your host family."],
        ["8:30 am", "Walk down via Khopasi and the Roshi Khola valley."],
        ["11:30 am", "Arrive in Panauti; lunch in the old town."],
        ["12:30 pm", "The Indreshwar Mahadev temple and the river confluence."],
        ["2:00 pm", "Drive back to Kathmandu."],
        ["3:15 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Namobuddha – Balthali Village 2-Day Hike is a gentle journey through the farming country of Kavre, south-east of the Kathmandu Valley. You start at Namobuddha, the hilltop stupa and monastery of the tigress legend, walk through terraced farmland to the village of Balthali for a night with a farming family, and walk down the next morning to Panauti, one of the best-preserved medieval towns in Nepal.",
    "With only two to three hours on foot each day, mostly downhill or level, it suits families, older walkers and anyone who wants to slow down and see village life — and on clear days there are views of the Himalaya from Balthali at both sunset and sunrise.",
  ],
  highlights: [
    ["Namobuddha", "The stupa and hilltop monastery where the Buddha, in an earlier life, gave his body to a starving tigress."],
    ["A Night in Balthali", "A homestay with a farming family on a terraced ridge, with a home-cooked dinner."],
    ["Himalayan Sunrise", "The snow peaks along the northern horizon from Balthali on clear mornings."],
    ["Kavre's Farmland", "Terraces, haystacks and small hamlets on easy village paths."],
    ["Medieval Panauti", "Brick lanes and the Indreshwar Mahadev temple, first built in 1294."],
  ],
  trail:
    "Forest paths, farm tracks and village lanes, with short climbs and a gentle descent on each day — about two and a half to three hours of walking a day. The paths are muddy after rain. Homestays are simple and clean, with shared bathrooms in most houses.",
  season:
    "Good from September to May. October and November bring golden rice terraces and the clearest views; February and March green wheat and mustard. The monsoon makes the field paths muddy, but the villages are at their most beautiful in green.",
  faqs: [
    {
      question: "What is a homestay in Balthali like?",
      answer: "You stay in a family's farmhouse, in a simple twin room with bedding provided, and eat what the family cooks. Bathrooms are usually shared and may be outside the house. If you prefer, we can book a room at the village resort on the ridge instead.",
    },
    {
      question: "Is this trip suitable for children?",
      answer: "Yes — it is one of the best family trips near Kathmandu: short walking days, farm animals, village life and a night with a Nepali family.",
    },
  ],
  heroImage: P.terraces.id,
  gallery: [
    g(P.terraces, "Terraced farms and houses on the hillside, like the village of Balthali."),
    g(P.whiteStupa, C.whiteStupa),
    g(P.pagodaArch, C.pagodaArch),
    g(P.hillTrail, C.hillTrail),
    g(P.flagsHillside, C.flagsHillside),
  ],
  similar: ["dhulikhel-namobuddha-panauti-2-day-hike", "panauti-to-balthali-village-day-hike", "namobuddha-to-panauti-village-day-hike", "nagarkot-dhulikhel-2-day-hike"],
  meta: {
    title: "Namobuddha Balthali Village 2-Day Hike | Big Sky Treks",
    description: "From the Namobuddha monastery through Kavre's farmland to a homestay night in Balthali, then down to medieval Panauti. An easy two-day village hike.",
    keywords: ["Namobuddha Balthali hike", "Balthali homestay", "Balthali village 2 days", "Namobuddha Balthali trek", "Balthali overnight"],
  },
};

export const dhulikhelNamobuddhaPanauti: MultiDayHike = {
  title: "Dhulikhel – Namobuddha – Panauti 2-Day Hike",
  slug: "dhulikhel-namobuddha-panauti-2-day-hike",
  difficulty: "easy",
  stays: [
    {
      class: "lodge",
      place: NAMOBUDDHA,
      name: "Guesthouse at Namobuddha",
      description: "A night at a guesthouse beside the Namobuddha monastery, in a simple twin room with a private or shared bathroom.",
    },
  ],
  fees: [],
  departureDay: "thursday",
  driveOut: { minutes: 75, note: "on the Araniko Highway" },
  driveBack: { minutes: 75, note: "via Banepa" },
  days: [
    {
      title: `Drive to ${at(DHULIKHEL)} and Hike via ${at(KAVRE_BHANJYANG)} to ${at(NAMOBUDDHA)}`,
      stops: [DHULIKHEL, KAVRE_BHANJYANG, NAMOBUDDHA],
      high: 2,
      walkHours: [3.5, 4],
      paras: [
        "After breakfast you drive east on the Araniko Highway, through Bhaktapur and Banepa, to <strong>Dhulikhel (1,550 m)</strong>, about an hour and a quarter. This old Newar town faces a long stretch of the Himalaya, and on clear mornings the snow peaks from Langtang to Gaurishankar line the skyline as you set off through its brick lanes.",
        "The trail drops through pine woods and crosses terraced fields and small hamlets to <strong>Kavre Bhanjyang (1,545 m)</strong>, a village on a saddle where you stop for lunch at a tea shop. From here the path climbs steadily through forest and hillside farms, the last stretch lined with prayer flags and chortens.",
        "<strong>Namobuddha (1,750 m)</strong> is one of the most sacred Buddhist sites in Nepal. The stupa below the hill marks where, in the story of an earlier life of the Buddha, Prince Mahasattva gave his body to a starving tigress and her cubs; a stone carving of the scene stands on the hilltop. You check in to the guesthouse beside the Thrangu Tashi Yangtse Monastery and spend the afternoon exploring the hill, the stupa and the monastery's painted prayer hall.",
        "In the evening the monks gather for prayers, and visitors are usually welcome to sit quietly at the back. Dinner is at the guesthouse, and the night on the hilltop is peaceful and still.",
      ],
      schedule: [
        ["7:30 am", "Pick-up from your hotel for the drive to Dhulikhel."],
        ["8:45 am", "Start walking from Dhulikhel."],
        ["11:00 am", "Lunch at Kavre Bhanjyang."],
        ["1:15 pm", "Arrive at Namobuddha; check in to the guesthouse."],
        ["2:00 pm", "The stupa, the tigress carving and the monastery."],
        ["5:30 pm", "Evening prayers in the monastery."],
        ["7:00 pm", "Dinner at the guesthouse."],
      ],
    },
    {
      title: `Hike from ${at(NAMOBUDDHA)} Down to ${at(PANAUTI)} and Drive Back to Kathmandu`,
      stops: [NAMOBUDDHA, PANAUTI],
      high: 0,
      walkHours: [3, 3.5],
      paras: [
        "Wake early for the monks' morning prayers and the sunrise over the hills from Namobuddha, when on clear days the Himalaya stands along the northern horizon. After breakfast you walk the kora around the stupa with the morning pilgrims before setting off.",
        "The walk to Panauti is almost all downhill: forest paths and farm tracks down the ridge to the west, through pine woods and terraced fields, past farmhouses and haystacks, with views back to the monastery on its hill. Farmers are usually out on the terraces by now, and your guide can explain what is growing in each season — rice and millet in autumn, wheat, mustard and potatoes in winter and spring.",
        "Lower down the trail crosses the fields of the Roshi Khola valley into <strong>Panauti (1,450 m)</strong>, a medieval Newar town at the meeting of the Roshi Khola and the Punyamati. After lunch your guide walks you through its brick lanes to the riverside Indreshwar Mahadev temple, first built in 1294 and one of the oldest pagoda temples in Nepal, and across the river to the Brahmayani temple and the ghats where the rivers meet.",
        "In the afternoon your vehicle drives you back through Banepa to Kathmandu, about an hour and a quarter.",
      ],
      schedule: [
        ["5:30 am", "Morning prayers in the monastery and sunrise from the hill."],
        ["7:30 am", "Breakfast and the morning kora around the stupa."],
        ["8:30 am", "Walk down through forest and farmland."],
        ["11:30 am", "Arrive in Panauti; lunch in the old town."],
        ["12:30 pm", "Indreshwar Mahadev temple and the river confluence."],
        ["2:00 pm", "Drive back to Kathmandu."],
        ["3:15 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Dhulikhel – Namobuddha – Panauti 2-Day Hike links three of the finest places in the Kavre hills just east of the Kathmandu Valley: Dhulikhel, an old Newar town facing the Himalaya; Namobuddha, the hilltop stupa and monastery of the tigress legend, where you spend the night; and Panauti, a medieval town of temples at the meeting of two rivers.",
    "Staying overnight at Namobuddha lets you see the monastery at its best — the evening and morning prayers, and the quiet hilltop after the day visitors have gone — and splits the walk into two short, easy days of three to four hours. It suits anyone interested in Buddhism, culture and village life.",
  ],
  highlights: [
    ["A Night at Namobuddha", "Evening and morning prayers in the hilltop monastery, and the stupa without the day crowds."],
    ["The Story of the Tigress", "The stupa and carving where Prince Mahasattva gave his body to a starving tigress."],
    ["Dhulikhel", "An old Newar town facing the Himalaya from Langtang to Gaurishankar."],
    ["Kavre's Farmland", "Forest, terraces and hamlets on easy village paths."],
    ["Medieval Panauti", "Brick lanes and the Indreshwar Mahadev temple, first built in 1294."],
  ],
  trail:
    "Forest paths, farm trails and short stretches of quiet road. Day 1 undulates gently and ends with a steady climb to Namobuddha; day 2 is almost all downhill. Both days are short, with plenty of time for stops. The guesthouse is simple and clean.",
  season:
    "Good from September to May. October to March brings the clearest views from Dhulikhel and Namobuddha. Namobuddha is especially lively around Losar, the Tibetan New Year in February or March, and on full-moon days.",
  faqs: [
    {
      question: "Can we join the prayers in the monastery?",
      answer: "Visitors are usually welcome to sit quietly at the back during the evening and morning prayers. Dress modestly, take your shoes off at the door and do not take photographs during the ceremony.",
    },
    {
      question: "Is the food at the guesthouse vegetarian?",
      answer: "The monastery area serves mostly vegetarian food — dal bhat, noodles, momos and Tibetan bread. Let us know any dietary needs when you book.",
    },
  ],
  heroImage: P.whiteStupa.id,
  gallery: [
    g(P.whiteStupa, C.whiteStupa),
    g(P.flagsHillside, C.flagsHillside),
    g(P.pagodaArch, C.pagodaArch),
    g(P.terraces, C.terraces),
    g(P.brickTemple, C.brickTemple),
  ],
  similar: ["namobuddha-balthali-village-2-day-hike", "dhulikhel-to-namobuddha-day-hike", "namobuddha-to-panauti-village-day-hike", "nagarkot-dhulikhel-2-day-hike"],
  meta: {
    title: "Dhulikhel Namobuddha Panauti 2-Day Hike | Big Sky Treks",
    description: "Hike from Dhulikhel to a night at the Namobuddha monastery, with evening and morning prayers, then down to medieval Panauti. An easy two-day hike.",
    keywords: ["Dhulikhel Namobuddha Panauti hike", "Namobuddha overnight", "Dhulikhel Namobuddha trek", "Namobuddha 2 days", "Namobuddha Panauti hike"],
  },
};

export const nagarkotDhulikhel: MultiDayHike = {
  title: "Nagarkot – Dhulikhel 2-Day Hike",
  slug: "nagarkot-dhulikhel-2-day-hike",
  difficulty: "moderate",
  stays: [{ ...NAGARKOT_STAY, class: "hotel" }],
  fees: [],
  departureDay: "tuesday",
  driveOut: { minutes: 75 },
  driveBack: { minutes: 75, note: "on the Araniko Highway" },
  transport: "A short drive from your Nagarkot hotel to the View Tower before dawn on day 2.",
  days: [
    {
      title: `Drive to ${at(NAGARKOT)} and Hike the Panoramic Trail Loop via ${at(KARTIKE)} and ${at(DANDAGAUN)}`,
      stops: [NAGARKOT, KARTIKE, DANDAGAUN, PANORAMIC_VIEWPOINT, KAFLENIGAUN, NAGARKOT],
      high: 0,
      walkHours: [4, 5],
      paras: [
        "Your guide and driver collect you after breakfast for the drive east through Bhaktapur and up to <strong>Nagarkot (1,950 m)</strong>, about an hour and a quarter. You leave your bags at the hotel and set off on the Nagarkot Panoramic Hiking Trail, a loop that drops from the ridge into the villages on its slopes.",
        "The trail runs along the forest edge north of the village and down through pine woods to <strong>Kartike (1,745 m)</strong>, where the village section begins, winding between Tamang farmhouses, kitchen gardens and terraces to <strong>Dandagaun (1,675 m)</strong>, a hamlet on the crest of a spur. Lunch is at a village café or a packed lunch on the trail.",
        "The panoramic section then climbs back through forest of pine, oak and rhododendron to an open viewpoint where, on clear days, the Himalaya fills the skyline beyond the deep valleys below. The loop contours past <strong>Kaflenigaun (1,765 m)</strong> and climbs gently back to the Nagarkot ridge in the middle of the afternoon.",
        "There is time to rest at the hotel before the sunset, when the snow of Langtang, Dorje Lakpa and the Jugal Himal turns pink across the northern horizon. Dinner is at the hotel.",
      ],
      schedule: [
        ["7:30 am", "Pick-up from your hotel for the drive to Nagarkot."],
        ["8:45 am", "Drop bags at the hotel and start the panoramic loop."],
        ["9:45 am", "Kartike and the village walk to Dandagaun."],
        ["12:00 pm", "Lunch on the trail."],
        ["1:00 pm", "The panoramic forest section and viewpoint."],
        ["2:30 pm", "Back at your hotel in Nagarkot."],
        ["5:30 pm", "Sunset over the Himalaya."],
        ["7:00 pm", "Dinner at the hotel."],
      ],
    },
    {
      title: `Sunrise at ${at(NAGARKOT_TOWER)}, Hike the Ridge via ${at(RAVI_OPI)} to ${at(DHULIKHEL)} and Drive Back`,
      transfer: "A short drive before dawn from the hotel to the View Tower.",
      stops: [NAGARKOT_TOWER, RAVI_OPI, DHULIKHEL],
      high: 0,
      walkHours: [5, 6],
      paras: [
        "A short drive before dawn takes you to the <strong>Nagarkot View Tower (2,175 m)</strong> on the ridge's southern summit for the sunrise: the Himalaya from Manaslu and the Ganesh Himal to Gaurishankar lighting up one by one, with Everest a small dark point far to the east on the clearest mornings. Breakfast is at a café near the tower.",
        "From the tower the trail follows the long spine of the ridge south-east, through pine and broadleaf forest and along the edges of terraced fields, past farmhouses where maize hangs drying under the eaves, with the mountains behind you whenever the trees open. After about three hours you reach <strong>Ravi Opi (1,570 m)</strong>, a farming village, for lunch.",
        "In the afternoon the path continues gently down along the ridge through farmland, past the campus of Kathmandu University, into <strong>Dhulikhel (1,550 m)</strong>, an old Newar trading town on the Araniko Highway with a compact old quarter of brick houses, carved windows and temple squares.",
        "Your vehicle meets you in Dhulikhel for the drive back through Banepa and Bhaktapur to Kathmandu, about an hour and a quarter.",
      ],
      schedule: [
        ["5:15 am", "Short drive to the Nagarkot View Tower for sunrise."],
        ["7:00 am", "Breakfast near the tower, then start the ridge walk."],
        ["10:30 am", "Lunch at Ravi Opi."],
        ["11:30 am", "Continue along the ridge to Dhulikhel."],
        ["1:30 pm", "Arrive in Dhulikhel; walk through the old town."],
        ["2:30 pm", "Drive back to Kathmandu."],
        ["3:45 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Nagarkot – Dhulikhel 2-Day Hike spends a night on the most famous viewpoint on the Kathmandu Valley rim. On the first day you walk the Nagarkot Panoramic Hiking Trail through the Tamang villages and forests on the slopes below the ridge, and watch the sunset from your hotel; on the second you start with sunrise at the Nagarkot View Tower and walk the long ridge south-east to the old town of Dhulikhel.",
    "Each day is four to six hours on good village and forest trails, with a comfortable hotel night in between, so it suits anyone who walks regularly. With a sunset and a sunrise on the Himalaya, it gives you the best chance of clear mountain views of any short hike near Kathmandu.",
  ],
  highlights: [
    ["Sunset and Sunrise at Nagarkot", "The Himalaya from Manaslu to Gaurishankar, with Everest on clear mornings."],
    ["Nagarkot Panoramic Trail", "Tamang villages, terraces and a forest viewpoint on the slopes below the ridge."],
    ["The Ridge to Dhulikhel", "A long, gently descending walk through forest and farm villages."],
    ["Dhulikhel Old Town", "Brick houses, carved windows and temple squares in a Newar trading town."],
    ["A Comfortable Night", "A mid-range hotel on the ridge with mountain views."],
  ],
  trail:
    "Day 1 is a loop with a long descent and two steady climbs back to the ridge; day 2 loses height gently from 2,175 m to 1,550 m with only short climbs. Both days are on dirt paths, farm tracks and forest trails, with patchy shade. The panoramic trail is poorly marked, which is where a guide helps.",
  season:
    "October to March gives the best chance of clear sunsets and sunrises. In April and May haze often hides the peaks by sunrise, and in the monsoon they are usually in cloud, though the terraces are a brilliant green.",
  faqs: [
    {
      question: "How far is the hotel from the View Tower?",
      answer: "Most Nagarkot hotels are a few kilometres from the tower, so we drive you there before dawn on day 2 and you start walking from the tower after breakfast. The drive is included.",
    },
    {
      question: "Can I upgrade the hotel?",
      answer: "Yes. Nagarkot has several resort hotels with large mountain-view rooms. Ask us for an upgrade when you book; the price difference depends on the hotel and season.",
    },
  ],
  heroImage: P.nagarkotHillside.id,
  gallery: [
    g(P.nagarkotHillside, "Nagarkot's hillside, facing the Himalaya across the northern horizon."),
    g(P.nagarkotSunrise, "Sunrise over the hills from Nagarkot."),
    g(P.nagarkotRidge, "The Nagarkot ridge and its hotels, with the snow peaks behind."),
    g(P.terraces, C.terraces),
    g(P.rimTown, "Brick houses on a hillside east of the valley, with a snow peak beyond."),
  ],
  similar: ["chisapani-nagarkot-2-day-hike", "dhulikhel-namobuddha-panauti-2-day-hike", "nagarkot-changu-narayan-2-day-hike", "nagarkot-to-dhulikhel-ridge-day-hike"],
  meta: {
    title: "Nagarkot Dhulikhel 2-Day Hike from Kathmandu | Big Sky Treks",
    description: "Walk the Nagarkot Panoramic Trail, watch sunset and sunrise on the Himalaya from Nagarkot, then hike the ridge to Dhulikhel. A two-day guided hike.",
    keywords: ["Nagarkot Dhulikhel hike", "Nagarkot Dhulikhel 2 days", "Nagarkot overnight hike", "Nagarkot Dhulikhel trek", "Nagarkot sunrise hike"],
  },
};

export const nagarkotChangu: MultiDayHike = {
  title: "Nagarkot – Changu Narayan 2-Day Hike",
  slug: "nagarkot-changu-narayan-2-day-hike",
  difficulty: "easy",
  stays: [{ ...NAGARKOT_STAY, class: "hotel" }],
  fees: [BHAKTAPUR_FEE, CHANGU_FEE],
  departureDay: "saturday",
  driveOut: { minutes: 45, note: "to Bhaktapur, then 45 minutes on to Nagarkot", to: "Bhaktapur and on to Nagarkot" },
  driveBack: { minutes: 60, note: "through Bhaktapur" },
  transport: "The vehicle also brings you back from the View Tower to your hotel after sunset on day 1.",
  days: [
    {
      title: `Bhaktapur, Drive to ${at(NAGARKOT)} and Hike to ${at(NAGARKOT_TOWER)} for Sunset`,
      transfer: "The vehicle brings you back from the View Tower to the hotel after sunset.",
      stops: [NAGARKOT, NAGARKOT_TOWER],
      high: 1,
      walkHours: [1.5, 2],
      paras: [
        "After breakfast you drive east to <strong>Bhaktapur (1,400 m)</strong>, about 45 minutes, for a morning with your guide in the best preserved of the valley's royal cities: the palace of fifty-five windows, the Golden Gate and the stone Vatsala Durga temple in Durbar Square, the five-tiered Nyatapola in Taumadhi Square, and the potters at their wheels in Pottery Square. Try juju dhau, Bhaktapur's sweet yoghurt, before you leave.",
        "The drive continues up the winding road to <strong>Nagarkot (1,950 m)</strong> on the eastern rim of the valley, about 45 minutes, for lunch and check-in at your hotel on the ridge, with the afternoon to rest and enjoy the view.",
        "In the late afternoon you walk south along the ridge through pine forest and past farmhouses to the <strong>Nagarkot View Tower (2,175 m)</strong> on the ridge's highest point, about an hour and a half, in time for the sunset: the Himalaya from Manaslu and the Ganesh Himal to Langtang, Dorje Lakpa and the Jugal Himal turns pink and then gold across the northern horizon, with the valley spread out to the west.",
        "Your vehicle brings you back to the hotel in the dusk for dinner.",
      ],
      schedule: [
        ["8:00 am", "Pick-up from your hotel for the drive to Bhaktapur."],
        ["8:45 am", "Durbar Square, Taumadhi Square and Pottery Square."],
        ["11:30 am", "Drive up to Nagarkot."],
        ["12:30 pm", "Lunch and check-in at your hotel."],
        ["3:45 pm", "Walk along the ridge to the View Tower."],
        ["5:30 pm", "Sunset over the Himalaya from the tower."],
        ["7:00 pm", "Dinner at the hotel."],
      ],
    },
    {
      title: `Sunrise at ${at(NAGARKOT)}, Hike via ${at(TELKOT)} to ${at(CHANGU_NARAYAN)} and Drive Back to Kathmandu`,
      stops: [NAGARKOT, TELKOT, CHANGU_NARAYAN],
      high: 0,
      walkHours: [3.5, 4.5],
      paras: [
        "Sunrise from your hotel terrace or the ridge nearby: the snow peaks lighting up one by one along the northern horizon, and on the clearest mornings Everest a small dark point far to the east. After breakfast you set off on the walk down to Changu Narayan.",
        "The trail heads north-west along the ridge, dropping gently through pine forest and past farmhouses and terraced fields, to <strong>Telkot (1,525 m)</strong>, a saddle with tea shops, for a break. From Telkot the path follows the forested crest west, rising and falling gently, until the pagoda roofs of Changu Narayan appear among the trees.",
        "<strong>Changu Narayan (1,541 m)</strong> is the oldest temple in the Kathmandu Valley and part of its UNESCO World Heritage Site. A stone pillar in the courtyard carries an inscription of King Manadeva dated 464 AD, the oldest dated inscription in Nepal, and the two-tiered temple, rebuilt in 1702 after a fire, is surrounded by Licchavi stone sculpture — Vishnu riding Garuda, and Vishnu Vikranta striding across the three worlds — which your guide explains before lunch in the village.",
        "After lunch your vehicle meets you at the village gate for the drive back through Bhaktapur to your hotel, about an hour.",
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
    },
  ],
  overview: [
    "The Nagarkot – Changu Narayan 2-Day Hike puts three of the great sights east of Kathmandu into two easy days: a morning in the royal city of Bhaktapur, sunset and sunrise over the Himalaya from Nagarkot with a hotel night on the ridge, and a downhill walk through forest and farmland to Changu Narayan, the oldest temple in the Kathmandu Valley.",
    "The walking is short and gentle — a ridge walk to the View Tower for sunset on the first afternoon and about four hours, mostly downhill, on the second morning — so it suits families, older walkers and anyone who wants the views and the culture without a hard hike.",
  ],
  highlights: [
    ["Bhaktapur", "A morning among the palaces, pagodas and potters of the valley's best preserved royal city."],
    ["Sunset at the View Tower", "The Himalaya turning pink from Nagarkot's highest point."],
    ["Sunrise at Nagarkot", "The snow peaks lighting up one by one, with Everest on the clearest mornings."],
    ["Down the Ridge Trail", "An easy, mostly downhill walk through pine forest and terraced fields."],
    ["Changu Narayan", "The valley's oldest temple, with Nepal's oldest dated inscription from 464 AD."],
  ],
  trail:
    "Short and easy: a gentle ridge walk to the View Tower on day 1, and about four hours on day 2 on ridge paths, old stone steps and farm trails, losing about 500 m with a few short rises. Shade is patchy after mid-morning. Entry tickets for Bhaktapur and Changu Narayan are included.",
  season:
    "October to early December and February to March are best for clear sunsets and sunrises. In April and May haze often softens the views, and in the monsoon the mountains are usually hidden — the culture is just as rewarding, but do not count on the peaks.",
  faqs: [
    {
      question: "Is this trip suitable for older travellers or children?",
      answer: "Yes. The walking is short and mostly downhill, the hotel is comfortable and the guide sets an easy pace. Walking poles help on the descent to Changu Narayan.",
    },
    {
      question: "Are the Bhaktapur and Changu Narayan tickets included?",
      answer: "Yes, both entry tickets for foreign visitors are included and your guide buys them on the day.",
    },
  ],
  heroImage: P.nyatapola.id,
  gallery: [
    g(P.nyatapola, "The five-tiered Nyatapola in Bhaktapur's Taumadhi Square, the first stop of the trip."),
    g(P.bhaktapurSquare, "Bhaktapur Durbar Square, with the stone Vatsala Durga temple and King Bhupatindra Malla's column."),
    g(P.nagarkotSunrise, "Sunrise over the hills from Nagarkot."),
    g(P.nagarkotRidge, "The Nagarkot ridge, with the snow peaks behind."),
    g(P.terraces, C.terraces),
  ],
  similar: ["sankhu-nagarkot-2-day-hike", "nagarkot-dhulikhel-2-day-hike", "nagarkot-sunrise-view-and-changu-narayan-day-hike", "chisapani-nagarkot-2-day-hike"],
  meta: {
    title: "Nagarkot Changu Narayan 2-Day Hike with Bhaktapur | Big Sky Treks",
    description: "Bhaktapur, then sunset and sunrise over the Himalaya from a Nagarkot hotel, and an easy walk down to the Changu Narayan temple. A two-day guided trip.",
    keywords: ["Nagarkot Changu Narayan hike", "Nagarkot Changunarayan 2 days", "Nagarkot overnight", "Bhaktapur Nagarkot Changu Narayan", "Nagarkot sunrise trip"],
  },
};

export const kakaniSuryachaur: MultiDayHike = {
  title: "Kakani – Suryachaur 2-Day Hike",
  slug: "kakani-suryachaur-2-day-hike",
  difficulty: "moderate",
  stays: [
    {
      class: "hotel",
      place: KAKANI,
      name: "Hotel in Kakani",
      description: "A night in a hotel on the Kakani ridge, in a twin or double room with a private bathroom and a view of the Ganesh Himal.",
    },
  ],
  fees: [PARK_FEE],
  departureDay: "saturday",
  driveOut: { minutes: 60, note: "on the Trishuli road" },
  driveBack: { minutes: 60, note: "via Jhor and Tokha" },
  days: [
    {
      title: `Drive to ${at(KAKANI)} and Hike Down to ${at(KAKANI_VILLAGE)} and Back`,
      stops: [KAKANI, KAKANI_VILLAGE, KAKANI],
      high: 0,
      walkHours: [2.5, 3],
      paras: [
        "After a relaxed breakfast you drive north-west out of the valley on the road to Trishuli, climbing over the rim to <strong>Kakani (2,050 m)</strong>, about an hour. You check in to your hotel on the ridge, which looks north across the deep Trishuli valley to one of the closest mountain views near Kathmandu: the Ganesh Himal filling the skyline, Langtang Lirung to its right and Manaslu to its left.",
        "After an early lunch at the hotel you walk west from the viewpoint along the ridge and down through forest and farmland to <strong>Kakani Village (1,845 m)</strong>, a farming settlement of terraces, vegetable gardens and the strawberry fields for which Kakani is known. Depending on the season you may see strawberries being picked from January to April, or rice and millet harvested in autumn.",
        "The path climbs gently back through the fields and forest to the ridge in the late afternoon, in time to watch the sunset turn the Ganesh Himal and Langtang pink across the valley.",
        "Dinner is at the hotel, and on clear nights the stars over the Trishuli valley are superb.",
      ],
      schedule: [
        ["9:00 am", "Pick-up from your hotel for the drive to Kakani."],
        ["10:00 am", "Check in to your hotel and take in the view."],
        ["11:30 am", "Lunch at the hotel."],
        ["12:30 pm", "Walk down through forest and farmland to Kakani Village."],
        ["2:00 pm", "Time in the village and the strawberry fields."],
        ["3:00 pm", "Walk back up to the ridge."],
        ["5:30 pm", "Sunset on the Ganesh Himal."],
        ["7:00 pm", "Dinner at the hotel."],
      ],
    },
    {
      title: `Sunrise at ${at(KAKANI)}, Hike the Ridge to ${at(SURYACHAUR)} and Drive Back to Kathmandu`,
      stops: [KAKANI, SURYACHAUR],
      untraced: { km: 10, ascentM: 350, descentM: 420 },
      high: 0,
      walkHours: [4, 5],
      paras: [
        "Sunrise from the hotel at Kakani is one of the finest near Kathmandu: the first light catches the summits of Manaslu, the Ganesh Himal and Langtang in turn, while the Trishuli valley below is still in shadow and often filled with mist. After breakfast you set off east along the ridge.",
        "The trail enters the forest of Shivapuri Nagarjun National Park and follows the crest of the northern rim, through oak, rhododendron and pine, with the valley on your right and the mountains on your left whenever the trees open. It is a quiet trail with few other walkers and only short ups and downs. Lunch is a packed meal at a clearing with the mountains in view.",
        "In the early afternoon you reach <strong>Suryachaur (1,975 m)</strong>, a broad grassy meadow on the rim used as a paragliding launch, with a wide view of the Langtang range, the Jugal Himal and the hills of Nuwakot. On a good day you may see paragliders taking off over the valley.",
        "Your vehicle meets you at Suryachaur for the drive down through Jhor and Tokha to your hotel, about an hour.",
      ],
      schedule: [
        ["6:00 am", "Sunrise over the Himalaya from Kakani."],
        ["7:30 am", "Breakfast, then start walking east along the ridge."],
        ["11:00 am", "Packed lunch at a clearing on the ridge."],
        ["1:00 pm", "Arrive at the Suryachaur meadow."],
        ["2:00 pm", "Drive back via Jhor and Tokha."],
        ["3:00 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Kakani – Suryachaur 2-Day Hike spends a night on the north-western rim of the Kathmandu Valley facing one of the closest Himalayan views near the city: the Ganesh Himal, with Langtang and Manaslu on either side. On the first day you settle in at Kakani and walk down to its farming village and strawberry fields; on the second, after sunrise, you follow the forested ridge east through the national park to the meadow of Suryachaur.",
    "The walking is moderate — a short afternoon walk on day 1 and four to five hours on day 2 with only short climbs — and the hotel night means you see the mountains at both sunset and sunrise, when they are clearest. It is a quiet alternative to the busier eastern rim.",
  ],
  highlights: [
    ["Sunset and Sunrise at Kakani", "The Ganesh Himal, Langtang and Manaslu across the Trishuli valley at both ends of the day."],
    ["Kakani Village", "Terraces, vegetable gardens and the strawberry fields for which Kakani is known."],
    ["A Quiet Ridge Walk", "The forested crest of the northern rim through the national park, with few other walkers."],
    ["Suryachaur Meadow", "A grassy hilltop and paragliding launch facing the Langtang range."],
    ["A Comfortable Night", "A ridge-top hotel with a view of the mountains."],
  ],
  trail:
    "Day 1 is a short walk on forest paths and farm tracks with a gentle climb back to the ridge. Day 2 follows forest paths along the ridge with short ups and downs. The ridge trail is not fully mapped on OpenStreetMap, so the map shows an estimated line for day 2; several paths cross the ridge, so it is easy to go wrong without a guide.",
  season:
    "October to February has the clearest mountain views, and strawberry season at Kakani runs from about January to April. Nights on the ridge are cold in winter. In spring the views are hazier, and in the monsoon the mountains are usually hidden.",
  faqs: [
    {
      question: "Can we paraglide from Suryachaur?",
      answer: "Local operators fly tandem paragliders from Suryachaur on suitable days, mostly in the dry season. We can try to arrange a flight for you; it depends on the weather and is not included in the price.",
    },
    {
      question: "Why stay overnight at Kakani?",
      answer: "The mountains are clearest at dawn and dusk, and on a day trip you usually arrive after the morning clarity has gone. Staying the night gives you both the sunset and the sunrise on the Ganesh Himal.",
    },
  ],
  heroImage: P.langtangPeaks.id,
  gallery: [
    g(P.langtangPeaks, C.langtangPeaks),
    g(P.terraces, "Terraced farms and houses on the slopes, like those below the Kakani ridge."),
    g(P.hillTrail, C.hillTrail),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.predawn, C.predawn),
  ],
  similar: ["kakani-to-suryachaur-day-hike", "kakani-village-and-himalayan-viewpoint-day-hike", "sundarijal-chisapani-2-day-hike", "chandragiri-chitlang-2-day-hike"],
  meta: {
    title: "Kakani Suryachaur 2-Day Hike from Kathmandu | Big Sky Treks",
    description: "A night at Kakani facing the Ganesh Himal, Kakani's village and strawberry fields, and a ridge walk through the national park to Suryachaur.",
    keywords: ["Kakani Suryachaur hike", "Kakani overnight", "Kakani 2 days", "Kakani Suryachaur trek", "Kakani hotel hike"],
  },
};

export const chandragiriChitlang: MultiDayHike = {
  title: "Chandragiri – Chitlang 2-Day Hike",
  slug: "chandragiri-chitlang-2-day-hike",
  difficulty: "challenging",
  stays: [
    {
      class: "lodge",
      place: CHITLANG,
      name: "Homestay in Chitlang",
      description: "A night in a farmhouse homestay in Chitlang, in a simple twin room, with a home-cooked dinner and breakfast.",
    },
  ],
  fees: [],
  departureDay: "friday",
  driveOut: { minutes: 40 },
  driveBack: { minutes: 105, note: "on the hill road via Chitlang and Thankot" },
  days: [
    {
      title: `Drive to ${at(CHANDRAGIRI_BASE)}, Hike over ${at(CHANDRAGIRI)} and Down to ${at(CHITLANG)}`,
      stops: [CHANDRAGIRI_BASE, CHANDRAGIRI, CHITLANG],
      high: 1,
      walkHours: [5.5, 6.5],
      paras: [
        "An early pick-up for the 40-minute drive west to Thankot, at the western exit of the Kathmandu Valley. The hike starts beside the base station of the Chandragiri cable car and climbs straight up the forested face of the hill, gaining about 1,000 m in three hours on earth paths and stone steps through pine, oak and rhododendron, with the cable car gliding overhead.",
        "At the summit of <strong>Chandragiri (2,551 m)</strong>, the Bhaleshwor Mahadev temple of Shiva stands beside a viewing platform. In the mid-eighteenth century, the story goes, Prithvi Narayan Shah of Gorkha first looked down on the Kathmandu Valley from here and resolved to conquer it. On clear days the Himalaya runs from the Annapurnas past Manaslu, the Ganesh Himal and Langtang to the peaks east of Kathmandu. Lunch is at the summit restaurant.",
        "In the afternoon the trail drops south-west through oak and rhododendron forest along the line of the old route into Kathmandu: until the Tribhuvan Rajpath was built in the 1950s, travellers and porters walked over this ridge from the plains — even the first cars to reach Kathmandu were carried over it on porters' shoulders. After about two and a half hours of descent you reach <strong>Chitlang (1,760 m)</strong>, a broad valley of farms and villages.",
        "You spend the night with a farming family in a Chitlang homestay, with a home-cooked dinner and, if you like, a taste of the goat cheese for which the valley is known.",
      ],
      schedule: [
        ["7:00 am", "Pick-up from your hotel for the drive to Thankot."],
        ["7:45 am", "Start the climb from beside the cable car base station."],
        ["11:00 am", "Chandragiri summit: the temple and the view."],
        ["12:00 pm", "Lunch at the summit restaurant."],
        ["1:00 pm", "Descend through the forest to Chitlang."],
        ["3:45 pm", "Arrive at your homestay in Chitlang."],
        ["7:00 pm", "Home-cooked dinner with the family."],
      ],
    },
    {
      title: `Hike from ${at(CHITLANG)} to ${at(MARKHU)} on the Kulekhani Reservoir and Drive Back to Kathmandu`,
      stops: [CHITLANG, MARKHU],
      high: 0,
      walkHours: [2.5, 3],
      paras: [
        "A slow morning in Chitlang: breakfast with your host family, then a walk through the village and its fields with your guide, past farmhouses and orchards, with a chance to taste the goat cheese the valley is known for.",
        "The trail then heads south-west down the valley through farmland and forest, crossing streams and small hamlets, with the hills of the Mahabharat range rising ahead. It is an easy, mostly downhill walk of two and a half to three hours, following the same valley that the old porters' route took on its way down towards the plains. Look out for kingfishers along the streams and for the terraced vegetable plots that supply Kathmandu's markets.",
        "You arrive at <strong>Markhu (1,535 m)</strong> at the head of the Kulekhani reservoir, Indrasarobar, a long lake among forested hills formed by the dam of Nepal's Kulekhani hydropower project. Lunch is at a lakeside restaurant, and there is time for a boat ride on the lake if you would like one.",
        "In the afternoon your vehicle drives you back over the hills via Chitlang and Thankot to Kathmandu, about an hour and three quarters.",
      ],
      schedule: [
        ["7:30 am", "Breakfast with your host family."],
        ["8:30 am", "A walk through Chitlang's fields and orchards."],
        ["9:30 am", "Walk down the valley towards Kulekhani."],
        ["12:30 pm", "Arrive at Markhu; lunch by the lake."],
        ["1:30 pm", "Optional boat ride on Indrasarobar."],
        ["2:30 pm", "Drive back to Kathmandu."],
        ["4:15 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Chandragiri – Chitlang 2-Day Hike climbs over Chandragiri (2,551 m), the high point of the western rim of the Kathmandu Valley, and walks down the old porters' trail into the farming valley of Chitlang for a night in a village homestay. On the second day you walk on down the valley to Markhu, on the shore of the Kulekhani reservoir.",
    "The first day is a serious one — about 1,000 m of climbing and 800 m of descent — while the second is short and easy. It suits fit walkers who want a real climb, a big Himalayan view and a night in a quiet village that feels far from the city, though it is less than two hours' drive away.",
  ],
  highlights: [
    ["Chandragiri Summit", "The 2,551 m top of the western rim, with the Bhaleshwor Mahadev temple and a Himalayan view."],
    ["The Old Route to Kathmandu", "Walk down the line of the porters' trail over which the first cars were carried into the valley."],
    ["A Night in Chitlang", "A farmhouse homestay in a peaceful valley known for its goat cheese."],
    ["Kulekhani Reservoir", "Lunch on the shore of Indrasarobar at Markhu, with an optional boat ride."],
    ["A Proper Climb", "About 1,000 m of ascent through forest on day 1 — good training for a trek."],
  ],
  trail:
    "Day 1 is a steep, sustained climb on earth paths and stone steps up the forested face of Chandragiri, then a long descent through forest to Chitlang. Day 2 is an easy walk on farm tracks and village paths down the valley to Markhu. The homestay is simple, with a shared bathroom in most houses.",
  season:
    "October to March is best for the summit view and comfortable climbing. Spring brings rhododendrons to the forest below the summit. In the monsoon the forest trails are slippery and the road back from Kulekhani slow.",
  faqs: [
    {
      question: "Can I take the cable car up instead of climbing?",
      answer: "Yes — choose the cable car add-on and you ride up from Thankot in about ten minutes, then walk down to Chitlang. It turns day 1 into an easy half-day.",
    },
    {
      question: "Is the cable car running?",
      answer: "Yes. The Chandragiri cable car was damaged in September 2025 and reopened in November 2025 after repairs. You only need it if you choose the add-on.",
    },
  ],
  addons: [{ title: "Cable Car Up Chandragiri", description: "Ride the cable car from Thankot to the summit instead of the 1,000 m climb, one-way ticket included.", unit: "person", pricePerUnit: 15 }],
  heroImage: P.rimTown.id,
  gallery: [
    g(P.rimTown, C.rimTown),
    g(P.terraces, "Terraced farms and houses, like the fields of the Chitlang valley."),
    g(P.valleyCity, "Kathmandu spread across the valley floor, as seen from the summit of Chandragiri."),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.cdForest, C.cdForest),
  ],
  similar: ["chandragiri-to-chitlang-day-hike", "chandragiri-hill-day-hike", "pharping-champadevi-kirtipur-2-day-hike", "kakani-suryachaur-2-day-hike"],
  meta: {
    title: "Chandragiri Chitlang 2-Day Hike from Kathmandu | Big Sky Treks",
    description: "Climb Chandragiri, walk the old porters' trail down to a homestay night in Chitlang, and on to the Kulekhani reservoir. A two-day guided hike.",
    keywords: ["Chandragiri Chitlang hike", "Chitlang homestay", "Chitlang 2 days", "Chandragiri Chitlang Kulekhani", "Chitlang overnight hike"],
  },
};

export const pharpingChampadeviKirtipur: MultiDayHike = {
  title: "Pharping – Champadevi – Kirtipur 2-Day Hike",
  slug: "pharping-champadevi-kirtipur-2-day-hike",
  difficulty: "moderate",
  stays: [
    {
      class: "lodge",
      place: PHARPING,
      name: "Guesthouse in Pharping",
      description: "A night at a simple guesthouse in Pharping, among the town's monasteries, in a twin room with a private bathroom.",
    },
  ],
  fees: [],
  departureDay: "sunday",
  driveOut: { minutes: 60, note: "past Chobhar Gorge" },
  driveBack: { minutes: 30 },
  days: [
    {
      title: `Drive to ${at(PHARPING)} and Walk via ${at(YANGLESHO)} to ${at(DAKSHINKALI)} and Back`,
      stops: [PHARPING, YANGLESHO, DAKSHINKALI, PHARPING_RESERVOIR, PHARPING],
      high: 0,
      walkHours: [3, 3.5],
      paras: [
        "After breakfast you drive south along the Bagmati, past Chobhar Gorge — cut, in the valley's founding legend, by the bodhisattva Manjushri to drain the lake that once filled it — to <strong>Pharping (1,550 m)</strong>, about an hour. You drop your bags at the guesthouse and set off on foot to explore one of the holiest places in Nepal for Tibetan Buddhists.",
        "Above the town is the Asura Cave, where Guru Rinpoche — Padmasambhava, who took Buddhism to Tibet — meditated and is said to have left his handprint in the rock. Below it lies <strong>Yanglesho (1,550 m)</strong>, the cave where he is said to have attained enlightenment, beside the Shesh Narayan temple of Vishnu and its spring-fed ponds, sacred to Hindus and Buddhists alike.",
        "A forest trail drops to <strong>Dakshinkali (1,480 m)</strong>, the temple of the goddess Kali in a wooded gorge, the valley's most important place of animal sacrifice on Saturdays and Tuesdays and quieter on other days. After lunch you walk back through farmland past the reservoir of the Pharping hydropower station, the first in Nepal, built in 1911, and up into the town.",
        "In the late afternoon, butter lamps are lit in the monasteries and pilgrims walk the circuits around the caves. Dinner is at the guesthouse.",
      ],
      schedule: [
        ["8:30 am", "Pick-up from your hotel for the drive past Chobhar Gorge to Pharping."],
        ["9:30 am", "Drop bags at the guesthouse; the Asura Cave and the monasteries."],
        ["11:00 am", "Yanglesho Cave and the Shesh Narayan temple."],
        ["11:45 am", "Forest trail down to Dakshinkali; lunch near the temple."],
        ["1:30 pm", "Walk back via the Pharping reservoir."],
        ["2:30 pm", "Free time in Pharping."],
        ["7:00 pm", "Dinner at the guesthouse."],
      ],
    },
    {
      title: `Hike from ${at(PHARPING)} to ${at(CHAMPADEVI)} and Down to ${at(KIRTIPUR)}`,
      stops: [PHARPING, CHAMPADEVI, KIRTIPUR],
      high: 1,
      walkHours: [5.5, 6.5],
      paras: [
        "After an early breakfast you leave Pharping and climb north-west through terraced farmland and then forest onto the ridge of the south-western valley rim. The climb is steady, through pine, oak and rhododendron, with views opening back over the Pharping valley and the Mahabharat hills to the south.",
        "After about three hours you reach the summit of <strong>Champadevi (2,278 m)</strong>, where a shrine to the goddess Champadevi stands among prayer flags and offerings. On a clear day the Himalaya stretches across the northern skyline from the Annapurnas and Manaslu to Langtang, with the whole Kathmandu Valley spread out below. You eat a packed lunch at the top.",
        "The descent heads north-east off the hill, through forest and then farmland and villages, down towards the valley floor, with the hill town of Kirtipur rising ahead on its long ridge.",
        "<strong>Kirtipur (1,400 m)</strong> is a Newar hill town that held out against the Gorkha army of Prithvi Narayan Shah through several sieges before it fell in 1767. Your guide walks you through its brick lanes to the Bagh Bhairab temple, hung with old swords and shields, and the Uma Maheshwor temple at the top of the town, with its view over the valley, before your vehicle drives you back to your hotel, about half an hour.",
      ],
      schedule: [
        ["7:00 am", "Breakfast at the guesthouse."],
        ["7:45 am", "Climb through farmland and forest towards Champadevi."],
        ["10:45 am", "Champadevi summit and the goddess's shrine."],
        ["11:30 am", "Packed lunch with the view."],
        ["12:15 pm", "Descend through forest and villages to Kirtipur."],
        ["3:15 pm", "The Bagh Bhairab and Uma Maheshwor temples in Kirtipur."],
        ["4:15 pm", "Drive back to your hotel."],
        ["4:45 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Pharping – Champadevi – Kirtipur 2-Day Hike explores the south-western corner of the Kathmandu Valley on foot. On the first day you walk between the sacred sites of Pharping — the caves of Guru Rinpoche, the Shesh Narayan temple and the Kali temple of Dakshinkali — and spend the night among the town's monasteries. On the second you climb to the summit of Champadevi (2,278 m) for a view of the Himalaya and walk down to the old hill town of Kirtipur.",
    "Day 1 is an easy half-day of walking between temples and caves; day 2 is a full day with a climb of about 800 m and a long descent. Together they give a rich mix of Buddhist and Hindu culture, forest, mountain views and Newar history, all within an hour of Thamel.",
  ],
  highlights: [
    ["Guru Rinpoche's Caves", "The Asura and Yanglesho caves at Pharping, among the holiest places in Nepal for Tibetan Buddhists."],
    ["Dakshinkali", "The temple of Kali in a wooded gorge, the valley's great place of sacrifice."],
    ["A Night in Pharping", "Butter lamps in the monasteries and pilgrims on the circuits after the day visitors leave."],
    ["Champadevi Summit", "The 2,278 m top of the south-western rim, with a shrine and a Himalayan view."],
    ["Kirtipur", "A Newar hill town that defied Prithvi Narayan Shah, with the Bagh Bhairab and Uma Maheshwor temples."],
  ],
  trail:
    "Day 1 is easy: village lanes, steps and a short forest trail between Pharping and Dakshinkali. Day 2 is a steady climb of about three hours on farm and forest paths to Champadevi, then a long descent through forest and villages to Kirtipur. The forest gives shade for much of day 2. The guesthouse in Pharping is simple.",
  season:
    "October to April is best, with the clearest summit view from October to December and rhododendrons in flower in March and April. Dakshinkali is busiest on Saturdays and Tuesdays and during the Dashain festival in autumn. The monsoon makes the forest trails muddy.",
  faqs: [
    {
      question: "Will we see animal sacrifices at Dakshinkali?",
      answer: "The group trip starts on a Sunday, when Dakshinkali is relatively quiet. Sacrifices are made mainly on Saturdays and Tuesdays; if you would like to see the ritual, choose a private trip starting on one of those days. Visitors watch from the steps above the shrine.",
    },
    {
      question: "Can we stay in a monastery in Pharping?",
      answer: "Some Pharping monasteries have guest rooms that they sometimes let to visitors. Ask us and we will try to arrange one; otherwise you stay at a simple guesthouse in the town.",
    },
  ],
  heroImage: P.cdHiker.id,
  gallery: [
    g(P.cdHiker, "Looking out over the forested hills on the way up to Champadevi."),
    g(P.cdShrine, "The stone shrine at the top of Champadevi, hung with offerings left by pilgrims."),
    g(P.cdDeity, "A painted stone deity at the Champadevi temple, decorated with fresh flowers and cloth."),
    g(P.flagsHillside, C.flagsHillside),
    g(P.pagodaArch, C.pagodaArch),
  ],
  similar: ["champadevi-hill-day-hike", "pharping-village-and-dakshinkali-day-hike", "chandragiri-chitlang-2-day-hike", "kakani-suryachaur-2-day-hike"],
  meta: {
    title: "Pharping Champadevi Kirtipur 2-Day Hike | Big Sky Treks",
    description: "Explore the caves and temples of Pharping and Dakshinkali, spend the night in Pharping, then climb Champadevi and walk down to Kirtipur. A two-day hike.",
    keywords: ["Pharping Champadevi Kirtipur hike", "Pharping overnight", "Champadevi Kirtipur hike", "Pharping Champadevi 2 days", "Kirtipur hike"],
  },
};

/** In the order of the list the region was built from. */
export const TWO_DAY: MultiDayHike[] = [
  chisapaniNagarkot,
  sundarijalChisapani,
  sankhuNagarkot,
  namobuddhaBalthali,
  dhulikhelNamobuddhaPanauti,
  nagarkotDhulikhel,
  nagarkotChangu,
  kakaniSuryachaur,
  chandragiriChitlang,
  pharpingChampadeviKirtipur,
];
