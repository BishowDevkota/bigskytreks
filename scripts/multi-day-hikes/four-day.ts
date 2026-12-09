/** The "Three Nights Four Days Hike Near Kathmandu" region: five three-night treks. */
import { PARK_FEE } from "../kathmandu-day-hikes/hikes-north";
import { C, g, P } from "../kathmandu-day-hikes/photos";
import { BOUDHANATH, CHANDRAGIRI, CHANDRAGIRI_BASE, CHISAPANI, CHITLANG, DHULIKHEL, KAVRE_BHANJYANG, NAMOBUDDHA } from "../kathmandu-day-hikes/places";
import { at } from "../new-treks/types";
import { AMA_YANGRI_SUMMIT, DHULIKHEL_KALI_TEMPLE, GUL_BHANJYANG, KUTUMSANG, MELAMCHI_GAON, SERMATHANG, TARKEGHYANG, THAREPATI, TIMBU } from "./places";
import {
  BALTHALI_HOMESTAY,
  CHANDRAGIRI_RESORT,
  CHISAPANI_LODGE,
  CHISAPANI_TO_NAGARKOT_NIGHT,
  chandragiriChitlangMarkhuKulekhani,
  CHITLANG_HOMESTAY,
  DHULIKHEL_HOTEL,
  DHULIKHEL_TO_NAMOBUDDHA_HOME,
  MARKHU_GUESTHOUSE,
  NAGARKOT_HOTEL,
  NAMOBUDDHA_GUESTHOUSE,
  NAMOBUDDHA_TO_BALTHALI_NIGHT,
  nagarkotDhulikhelNamobuddha,
} from "./three-day";
import { namobuddhaBalthali, SUNDARIJAL_TO_CHISAPANI } from "./two-day";
import type { MultiDayHike, Stay } from "./types";

/** As listed on the Langtang region pages. NPR 3,000 + VAT for the park; check both before each season. */
const LANGTANG_PERMITS = [
  { item: "the Langtang National Park entry permit", usd: 25 },
  { item: "the TIMS trekker card", usd: 15 },
];
const BOUDHA_FEE = { item: "the Boudhanath Stupa entry ticket", usd: 3 };
/** The jeep to and from Helambu is a long day's drive each way. PLACEHOLDER per-person extra by group band. */
const HELAMBU_JEEP: [number, number, number, number] = [120, 50, 25, 15];

const teahouse = (place: Stay["place"], extra = ""): Stay => ({
  place,
  name: `Teahouse in ${place.name}`,
  description: `A night in a family-run teahouse in ${place.name}, in a simple twin room with blankets${extra}.`,
  class: "lodge",
});
const TARKEGHYANG_TEAHOUSE = teahouse(TARKEGHYANG);
const SERMATHANG_TEAHOUSE = teahouse(SERMATHANG);
const KUTUMSANG_TEAHOUSE = teahouse(KUTUMSANG);
const THAREPATI_TEAHOUSE = teahouse(THAREPATI, " — basic and cold at 3,640 m, but with a superb mountain view");

export const valleyRim: MultiDayHike = {
  title: "Kathmandu Valley Rim Trek",
  slug: "kathmandu-valley-rim-trek",
  subtitle: "Himalayan views and village life",
  difficulty: "challenging",
  stays: [CHISAPANI_LODGE, NAGARKOT_HOTEL, DHULIKHEL_HOTEL],
  fees: [PARK_FEE],
  departureDay: "friday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 105, note: "via Dhulikhel" },
  transport: "A short drive from your Nagarkot hotel to the View Tower before dawn on day 3.",
  days: [SUNDARIJAL_TO_CHISAPANI, CHISAPANI_TO_NAGARKOT_NIGHT, nagarkotDhulikhelNamobuddha.days[1], DHULIKHEL_TO_NAMOBUDDHA_HOME],
  overview: [
    "The Kathmandu Valley Rim Trek — Himalayan views and village life — walks the hills that ring the Kathmandu Valley from the north-east to the south-east in four days. From Sundarijal you climb through Shivapuri Nagarjun National Park to a lodge night at Chisapani, follow the ridge trail east to Nagarkot, walk south along the crest to the old Newar town of Dhulikhel, and finish at Namobuddha, the hilltop monastery of the tigress legend.",
    "Every night has a view of the Himalaya — from Chisapani, Nagarkot and Dhulikhel — and every day passes through farming villages, forest and terraces, so you see both the mountains and the life of the middle hills. The first two days are long and the last two easier. It is the classic short trek from Kathmandu and an ideal warm-up for a longer one.",
  ],
  highlights: [
    ["Himalayan Views Every Night", "Sunsets and sunrises from Chisapani, Nagarkot and Dhulikhel, from the Ganesh Himal to Everest on clear mornings."],
    ["Through Shivapuri National Park", "The waterfall at Sundarijal and the forest pass of Borlang Bhanjyang (2,425 m)."],
    ["Village Life on the Rim", "Farm villages, terraces and ridge-top hamlets between Chisapani, Nagarkot and Dhulikhel."],
    ["Dhulikhel", "A night in an old Newar trading town on the road to Tibet."],
    ["Namobuddha", "Finish at the hilltop monastery and stupa where the Buddha gave his body to a starving tigress."],
  ],
  trail:
    "Day 1 is a hard climb on stone steps and forest paths; day 2 is long, about seven hours on forest and farm paths; day 3 descends gently along the ridge; day 4 undulates through farmland with a steady climb to Namobuddha. Day 1 is not fully mapped on OpenStreetMap, so the map shows an estimated line for the whole trek. The lodge at Chisapani is simple; the Nagarkot and Dhulikhel hotels have private bathrooms.",
  season:
    "October to December gives the clearest mountain views and dry trails; February to April is also good, with rhododendrons in March and April. Nights at Chisapani are cold from December to February. From late June to early September the trails are muddy and the mountains usually hidden.",
  faqs: [
    {
      question: "Is the Valley Rim Trek suitable for first-time trekkers?",
      answer: "Yes, if you walk regularly. There is no altitude risk — the highest point is 2,425 m — and no technical ground, but days 1 and 2 are long. Your guide sets a steady pace, and the last two days are easier.",
    },
    {
      question: "Can the trek be extended?",
      answer: "Yes — add a night at the Namobuddha monastery guesthouse and walk on to Balthali and Panauti, or start a day earlier from Kakani to walk the whole northern rim. Ask us to plan it.",
    },
  ],
  heroImage: P.nagarkotHillside.id,
  gallery: [
    g(P.nagarkotHillside, "Nagarkot's hillside, facing the Himalaya, where the second night is spent."),
    g(P.hilltopFlags, C.hilltopFlags),
    g(P.hillTrail, C.hillTrail),
    g(P.nagarkotSunrise, "Sunrise over the hills from Nagarkot."),
    g(P.terraces, C.terraces),
    g(P.whiteStupa, C.whiteStupa),
  ],
  similar: ["sundarijal-chisapani-nagarkot-changu-narayan-trek", "nagarkot-dhulikhel-namobuddha-trek", "helambu-short-trek", "chisapani-nagarkot-2-day-hike"],
  meta: {
    title: "Kathmandu Valley Rim Trek, 4 Days | Big Sky Treks",
    description: "A 4-day trek around the Kathmandu Valley rim: Sundarijal to Chisapani, Nagarkot and Dhulikhel, with Himalayan views every night and village life.",
    keywords: ["Kathmandu Valley Rim Trek", "Kathmandu valley rim trek 4 days", "Chisapani Nagarkot Dhulikhel trek", "valley rim trek Nepal", "short trek from Kathmandu"],
  },
};

export const amaYangri: MultiDayHike = {
  title: "Ama Yangri Peak Trek",
  slug: "ama-yangri-peak-trek",
  subtitle: "Mountain summit and panoramic views",
  difficulty: "challenging",
  stays: [TARKEGHYANG_TEAHOUSE, TARKEGHYANG_TEAHOUSE, SERMATHANG_TEAHOUSE],
  fees: LANGTANG_PERMITS,
  transportSurcharge: HELAMBU_JEEP,
  departureDay: "thursday",
  driveOut: { minutes: 300, note: "via Melamchi Pul Bazaar" },
  driveBack: { minutes: 300, note: "via Melamchi Pul Bazaar" },
  days: [
    {
      title: `Drive to ${at(TIMBU)} and Hike Up to ${at(TARKEGHYANG)}`,
      stops: [TIMBU, TARKEGHYANG],
      high: 1,
      walkHours: [4, 5],
      paras: [
        "An early start for the drive east out of the Kathmandu Valley through Banepa and Dhulikhel to Panchkhal, where you turn north to Melamchi Pul Bazaar and follow the Melamchi Khola upstream past villages rebuilt after the floods of 2021. After around five hours you reach <strong>Timbu (1,380 m)</strong> on the valley floor.",
        "From Timbu the walking begins with a long, steady climb of about 1,200 m on an old stone trail through terraced fields, forest and small villages, with the valley of the Melamchi Khola dropping away below and the ridges of Helambu rising ahead.",
        "<strong>Tarkeghyang (2,600 m)</strong> is the largest Hyolmo village of Helambu, its stone houses with carved wooden windows packed closely around a large old monastery. The Hyolmo are Tibetan Buddhists with their own language and traditions, and the village feels a world away from Kathmandu. The summit of Ama Yangri rises on the ridge above.",
        "Dinner is at your teahouse, by the warmth of the kitchen stove, where your hosts serve dal bhat, potatoes from their fields and salty Tibetan butter tea if you would like to try it. Go to bed early: tomorrow starts before dawn.",
      ],
      schedule: [
        ["6:30 am", "Pick-up from your hotel for the drive to Timbu."],
        ["11:30 am", "Arrive at Timbu; lunch."],
        ["12:30 pm", "Climb the old stone trail towards Tarkeghyang."],
        ["4:30 pm", "Arrive at your teahouse in Tarkeghyang."],
        ["6:30 pm", "Dinner and an early night."],
      ],
    },
    {
      title: `Climb ${at(AMA_YANGRI_SUMMIT)} and Return to ${at(TARKEGHYANG)}`,
      stops: [TARKEGHYANG, AMA_YANGRI_SUMMIT, TARKEGHYANG],
      high: 1,
      walkHours: [6, 7],
      paras: [
        "The big day of the trek. You leave Tarkeghyang by head torch and climb steeply through forest of rhododendron, oak and fir onto the ridge above the village, gaining almost 1,200 m. The trail is steep but well used; your guide sets a slow, steady pace, and you stop often to breathe and look back over the Melamchi valley.",
        "The summit of <strong>Ama Yangri (3,771 m)</strong> is a small rocky top covered in prayer flags, with a shrine to the mountain goddess the Hyolmo people regard as their protector. On a clear morning the view stretches from Langtang Lirung and the peaks above Gosaikunda round to the Jugal Himal and Dorje Lakpa, with the ridges of Helambu folded below and, far to the south, the haze of the Kathmandu Valley.",
        "After time on the summit you descend the same way to Tarkeghyang, around six to seven hours for the round trip. The descent is long and steep, so walking poles help.",
        "The afternoon is free to rest and to visit the old monastery of Tarkeghyang with your guide. Your second night is at the same teahouse.",
      ],
      schedule: [
        ["4:30 am", "Tea and a light breakfast, then set off by head torch."],
        ["8:30 am", "Ama Yangri summit at sunrise or soon after; packed breakfast."],
        ["9:30 am", "Descend the same way."],
        ["12:00 pm", "Back at Tarkeghyang; lunch."],
        ["2:30 pm", "Visit the Tarkeghyang monastery."],
        ["6:30 pm", "Dinner at the teahouse."],
      ],
    },
    {
      title: `Hike from ${at(TARKEGHYANG)} Along the Hillside to ${at(SERMATHANG)}`,
      stops: [TARKEGHYANG, SERMATHANG],
      // Keeps the line on the contouring village trail; without these the router climbs to the 3,250 m ridge.
      nudges: [
        { after: 0, lat: 27.98036, lng: 85.56767 },
        { after: 0, lat: 27.96225, lng: 85.58159 },
      ],
      high: 1,
      walkHours: [3.5, 4],
      paras: [
        "An easy, gentle day along the hillside after the summit — a welcome rest for tired legs. The trail leaves Tarkeghyang through forest of oak and rhododendron and contours south, with few big climbs, past small farms, chortens and mani walls, and views across the Melamchi valley to the ridges of Helambu and the trail you climbed from Timbu.",
        "On the way you pass through small Hyolmo settlements, where you may see families at work in the fields and villagers turning the prayer wheels at the chortens.",
        "<strong>Sermathang (2,620 m)</strong> spreads along a ridge of orchards and fields at the southern end of Helambu, with several gompas and long views of the Jugal Himal to the north-east. You arrive by early afternoon, with time to visit a gompa with your guide and walk among the apple orchards, which blossom in spring and are heavy with fruit in autumn.",
        "Dinner is at your teahouse — the last night in the mountains, and a good time to thank your guide. On a clear evening the Jugal Himal turns pink across the valley as the sun goes down behind the ridge.",
      ],
      schedule: [
        ["7:30 am", "Breakfast at the teahouse."],
        ["8:30 am", "Walk along the hillside towards Sermathang."],
        ["12:30 pm", "Arrive at Sermathang; lunch."],
        ["2:00 pm", "The gompas and orchards of Sermathang."],
        ["6:30 pm", "Dinner at the teahouse."],
      ],
    },
    {
      title: `Hike from ${at(SERMATHANG)} Down to ${at(TIMBU)} and Drive Back to Kathmandu`,
      stops: [SERMATHANG, TIMBU],
      high: 0,
      walkHours: [3.5, 4],
      paras: [
        "Sunrise from Sermathang lights the Jugal Himal across the valley, and the gompas sound their morning horns and drums. After an early breakfast you say goodbye to your hosts and start the long walk down from the ridge to the Melamchi Khola.",
        "The trail drops steeply through forest and then terraced fields and small villages, losing more than 1,200 m in three and a half to four hours, with the river growing louder below. As you descend, the Buddhist chortens give way to the Hindu shrines of the lower villages and the air grows warmer. Take it slowly and use walking poles — it is hard on the knees.",
        "At <strong>Timbu (1,380 m)</strong> on the valley floor your vehicle is waiting. After lunch, the drive follows the Melamchi Khola down to Melamchi Pul Bazaar and climbs through Panchkhal, Dhulikhel and Banepa into the Kathmandu Valley, around five hours with stops.",
        "You are back at your hotel in Kathmandu in the early evening, with a summit and three nights in the Hyolmo villages of Helambu behind you — and, on a clear day, a last glimpse of the snow peaks from the road above Dhulikhel.",
      ],
      schedule: [
        ["6:30 am", "Sunrise and breakfast at Sermathang."],
        ["7:30 am", "Walk down through the forest and villages to Timbu."],
        ["11:30 am", "Lunch at Timbu."],
        ["12:30 pm", "Drive back to Kathmandu via Melamchi Pul Bazaar."],
        ["5:30 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Ama Yangri Peak Trek — a mountain summit and panoramic views — climbs to the top of Ama Yangri (3,771 m), the peak above Tarkeghyang in Helambu that the Hyolmo people regard as the home of their protector goddess. From its prayer-flagged summit the view runs from Langtang Lirung and the Gosaikunda peaks to the Jugal Himal and Dorje Lakpa — one of the finest panoramas within reach of Kathmandu in a few days.",
    "Over four days you walk up from the Melamchi valley to the Hyolmo village of Tarkeghyang, climb Ama Yangri at dawn, walk along the hillside to Sermathang and descend to the road. The summit day is steep, with almost 1,200 m of climbing, so it suits fit walkers; nights are in simple family-run teahouses in two of Helambu's finest villages.",
  ],
  highlights: [
    ["Ama Yangri Summit", "Prayer flags at 3,771 m and a panorama from Langtang Lirung to the Jugal Himal and Dorje Lakpa."],
    ["Tarkeghyang", "Two nights in the largest Hyolmo village of Helambu, around its old monastery."],
    ["Hyolmo Culture", "Tibetan Buddhist villages of stone houses, chortens and mani walls with their own language and traditions."],
    ["Sermathang", "A ridge of apple orchards and gompas facing the Jugal Himal."],
    ["A Real Summit in Four Days", "A true Himalayan viewpoint without a long trek or high-altitude nights."],
  ],
  trail:
    "Day 1 is a long, steady climb of about 1,200 m on an old stone trail; day 2 is a steep summit climb of almost 1,200 m and the same back down; day 3 is an easy hillside walk; day 4 is a steep descent of more than 1,200 m. The summit is at 3,771 m: some walkers feel the altitude, so go slowly and drink plenty. The drive to and from the Melamchi valley is long and rough in places. Teahouses are simple, with shared bathrooms.",
  season:
    "October to December brings the clearest summit views and dry trails; March and April the rhododendrons in flower on the climb. In January and February the summit is cold and can hold snow. From June to September the trail is wet and the view usually in cloud, and the Melamchi road can be damaged by monsoon floods.",
  faqs: [
    {
      question: "Do I need climbing experience for Ama Yangri?",
      answer: "No. Ama Yangri is a hike, not a climb — a steep trail to a rounded summit with no ropes or technical ground. In winter there can be snow near the top, when your guide may bring microspikes.",
    },
    {
      question: "Will I feel the altitude?",
      answer: "Possibly a little on the summit at 3,771 m, but you sleep at 2,600 m, which is low enough for most people. Walk slowly, drink plenty and tell your guide if you have a headache or feel unwell.",
    },
    {
      question: "How is this different from the Ama Yangri treks in your Trekking section?",
      answer: "This is the shortest version, starting and ending at your Kathmandu hotel. The longer Ama Yangri treks include airport transfers and hotel nights in Kathmandu, and more time in Helambu.",
    },
  ],
  heroImage: P.helambuLodges.id,
  gallery: [
    g(P.helambuLodges, "A Helambu village of colourful lodges below snow peaks and cloud."),
    g(P.hilltopFlags, "Prayer flags on a summit, with the Himalaya stretched across the horizon."),
    g(P.helambuTimberLodges, "Stone and timber lodges of a high Helambu village below a snow peak."),
    g(P.whiteStupa, C.whiteStupa),
    g(P.flagsHillside, C.flagsHillside),
  ],
  similar: ["helambu-short-trek", "kathmandu-valley-rim-trek", "kakani-shivapuri-chisapani-trek", "ama-yangri-trek-5-days"],
  meta: {
    title: "Ama Yangri Peak Trek, 4 Days from Kathmandu | Big Sky Treks",
    description: "Climb Ama Yangri (3,771 m) above Tarkeghyang for a panorama from Langtang to the Jugal Himal, with nights in Hyolmo villages. A 4-day trek.",
    keywords: ["Ama Yangri Peak Trek", "Ama Yangri trek 4 days", "Ama Yangri summit", "Tarkeghyang trek", "Helambu peak trek"],
  },
};

export const helambuShort: MultiDayHike = {
  title: "Helambu Short Trek",
  slug: "helambu-short-trek",
  subtitle: "Tamang and Hyolmo culture",
  difficulty: "challenging",
  stays: [CHISAPANI_LODGE, KUTUMSANG_TEAHOUSE, THAREPATI_TEAHOUSE],
  fees: [PARK_FEE, ...LANGTANG_PERMITS],
  transportSurcharge: HELAMBU_JEEP,
  departureDay: "saturday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 360, note: "by jeep via Melamchi Pul Bazaar" },
  transport: "The return from Melamchi Gaon is by 4WD jeep, a long drive down the Melamchi valley.",
  days: [
    SUNDARIJAL_TO_CHISAPANI,
    {
      title: `Hike from ${at(CHISAPANI)} via ${at(GUL_BHANJYANG)} to ${at(KUTUMSANG)}`,
      stops: [CHISAPANI, GUL_BHANJYANG, KUTUMSANG],
      high: 2,
      walkHours: [6.5, 7.5],
      paras: [
        "Sunrise over the Himalaya from Chisapani, then breakfast and the long ridge walk north into Helambu. The trail drops through forest and farmland to Pati Bhanjyang, a village in a saddle, and beyond it the first chortens and prayer flags of the Buddhist hill country appear.",
        "From Pati Bhanjyang the old Helambu trail climbs along the ridge through forest and terraced fields to <strong>Gul Bhanjyang (2,140 m)</strong>, a Tamang village in a saddle on the ridge, where you stop for lunch at a teahouse. Prayer flags fly over the houses, and life follows the farming year.",
        "In the afternoon the trail climbs steadily along the crest of the ridge through rhododendron forest, with the Jugal Himal and the Langtang range rising ahead whenever the trees open. The chortens and mani walls become more frequent as you move from the Tamang villages into the Hyolmo country of upper Helambu.",
        "<strong>Kutumsang (2,470 m)</strong> is a ridge-top village of Hyolmo and Tamang families with lodges facing the Jugal and Langtang ranges, at the entrance to Langtang National Park, where your guide shows your permits. Dinner is at the teahouse, around the kitchen stove with your hosts.",
      ],
      schedule: [
        ["5:45 am", "Sunrise over the Himalaya from Chisapani."],
        ["7:00 am", "Breakfast, then walk north to Pati Bhanjyang."],
        ["11:30 am", "Lunch at Gul Bhanjyang."],
        ["12:30 pm", "Climb along the ridge to Kutumsang."],
        ["3:30 pm", "Arrive at your teahouse in Kutumsang."],
        ["6:30 pm", "Dinner at the teahouse."],
      ],
    },
    {
      title: `Hike from ${at(KUTUMSANG)} Up the Ridge to ${at(THAREPATI)}`,
      stops: [KUTUMSANG, THAREPATI],
      high: 1,
      walkHours: [5, 6],
      paras: [
        "From Kutumsang the trail enters Langtang National Park and climbs steadily north along the Helambu ridge, through forest of rhododendron, oak and fir that is red with flowers in spring. Herders' huts and summer pastures open up in the clearings, and the views of the Jugal Himal grow with every hour.",
        "You climb about 1,200 m over the day, past the herders' settlements of the high ridge, with lunch at a teahouse on the way. Take it slowly — you are gaining height — and drink plenty. In spring the rhododendrons here bloom in red, pink and white, and in autumn the forest floor is carpeted with fallen leaves.",
        "<strong>Tharepati (3,640 m)</strong> is a small cluster of lodges on the ridge where the Gosaikunda trail meets the Helambu route. The view is the reward of the trek: the Jugal Himal, Dorje Lakpa and the peaks of Langtang across the valleys, glowing in the evening light.",
        "The teahouse is basic and the night cold, but the sunset — and the stars — over the high Himalaya make it the most memorable night of the trek.",
      ],
      schedule: [
        ["7:00 am", "Breakfast at Kutumsang."],
        ["7:45 am", "Climb north along the Helambu ridge."],
        ["12:00 pm", "Lunch at a teahouse on the ridge."],
        ["2:30 pm", "Arrive at Tharepati."],
        ["5:30 pm", "Sunset over the Jugal Himal and Langtang."],
        ["6:30 pm", "Dinner at the teahouse."],
      ],
    },
    {
      title: `Hike from ${at(THAREPATI)} Down to ${at(MELAMCHI_GAON)} and Drive Back to Kathmandu`,
      stops: [THAREPATI, MELAMCHI_GAON],
      high: 0,
      walkHours: [2.5, 3],
      paras: [
        "Sunrise from Tharepati is the highlight of the trek: the first light on the Jugal Himal and Dorje Lakpa, and on clear mornings the peaks of Langtang to the north. Wrap up warmly — dawn at 3,640 m is cold. After breakfast you start down into the valley of the Melamchi Khola.",
        "The trail drops steeply east off the ridge through rhododendron and fir forest, losing about 1,100 m in two and a half to three hours, with the Hyolmo villages of the valley coming into view below and, across the valley, the village of Tarkeghyang and the summit of Ama Yangri above it.",
        "<strong>Melamchi Gaon (2,530 m)</strong> is a Hyolmo village of stone houses and an old gompa on a terrace above the Melamchi Khola. After lunch and a visit to the gompa with your guide, you walk down to the road below the village.",
        "A 4WD jeep takes you down the Melamchi valley to Melamchi Pul Bazaar and back through Panchkhal and Dhulikhel to Kathmandu, a long drive of around six hours on rough roads in the upper valley, arriving in the evening.",
      ],
      schedule: [
        ["6:00 am", "Sunrise over the Jugal Himal from Tharepati."],
        ["7:00 am", "Breakfast, then descend to Melamchi Gaon."],
        ["10:00 am", "Melamchi Gaon and its gompa; lunch."],
        ["12:00 pm", "Jeep back to Kathmandu via Melamchi Pul Bazaar."],
        ["6:00 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Helambu Short Trek — Tamang and Hyolmo culture — follows the old trail north from the rim of the Kathmandu Valley into Helambu, the land of the Hyolmo people. From Sundarijal you climb to Chisapani, walk the ridge through the Tamang villages of Pati Bhanjyang and Gul Bhanjyang to the Hyolmo village of Kutumsang, and climb into Langtang National Park to Tharepati (3,640 m) for a superb view of the Jugal Himal, before descending to the old Hyolmo village of Melamchi Gaon.",
    "In four days you pass from the Hindu hill villages near Kathmandu to the Tibetan Buddhist world of chortens, mani walls and gompas. The walking is demanding — long ridge days and a climb to 3,640 m — and the teahouses are simple, but it is a true taste of Himalayan trekking within a short trip.",
  ],
  highlights: [
    ["Tamang and Hyolmo Villages", "Pati Bhanjyang, Gul Bhanjyang, Kutumsang and Melamchi Gaon, from the Tamang hills to the Hyolmo heartland."],
    ["Tharepati", "A night at 3,640 m on the Helambu ridge with sunset and sunrise over the Jugal Himal and Dorje Lakpa."],
    ["The Helambu Ridge", "Rhododendron, oak and fir forest along the old trail north from the Kathmandu Valley."],
    ["Melamchi Gaon", "A Hyolmo village of stone houses and an old gompa above the Melamchi Khola."],
    ["Chisapani", "A first night facing the Himalaya after the climb through Shivapuri National Park."],
  ],
  trail:
    "Day 1 is a hard climb through Shivapuri; day 2 is a long ridge walk of about seven hours; day 3 climbs about 1,200 m to Tharepati; day 4 is a steep descent of about 1,100 m and a long jeep drive. The night at Tharepati is at 3,640 m — some walkers feel the altitude, so go slowly and drink plenty. Day 1 is not fully mapped on OpenStreetMap, so the map shows an estimated line for the whole trek. Teahouses are simple, with shared bathrooms.",
  season:
    "October to December gives the clearest mountain views and dry trails; March and April bring the rhododendrons into flower along the ridge. From December to February Tharepati is cold and can be snowy. In the monsoon the trail is wet and full of leeches and the Melamchi road can be damaged by floods.",
  faqs: [
    {
      question: "Who are the Hyolmo people?",
      answer: "The Hyolmo are the Tibetan Buddhist people of Helambu, with their own language, dress and traditions, related to the Sherpa and Tibetan peoples further north. Their villages are built around gompas, chortens and mani walls.",
    },
    {
      question: "Will I feel the altitude at Tharepati?",
      answer: "Possibly a slight headache or breathlessness at 3,640 m, but one night there is fine for most people. Walk slowly on day 3, drink plenty, avoid alcohol and tell your guide if you feel unwell; if needed you descend.",
    },
  ],
  heroImage: P.tamangWoman.id,
  gallery: [
    g(P.tamangWoman, "A woman in a traditional striped apron, as worn in the Tamang and Hyolmo villages, below the snow peaks."),
    g(P.helambuLodges, "A Helambu village of colourful lodges below snow peaks and cloud."),
    g(P.tamangHouses, "Stone houses with wooden shingle roofs crowded on a hillside."),
    g(P.helambuSnowStupa, "Trekkers passing a white stupa on a snowy Helambu trail."),
    g(P.hilltopFlags, C.hilltopFlags),
    g(P.rhododendronForest, C.rhododendronForest),
  ],
  similar: ["ama-yangri-peak-trek", "kathmandu-valley-rim-trek", "helambu-circuit-trek-8-days", "sundarijal-chisapani-2-day-hike"],
  meta: {
    title: "Helambu Short Trek, 4 Days from Kathmandu | Big Sky Treks",
    description: "Walk from Sundarijal into Helambu through Tamang and Hyolmo villages to Tharepati (3,640 m) and Melamchi Gaon. A 4-day trek from Kathmandu.",
    keywords: ["Helambu Short Trek", "Helambu trek 4 days", "Helambu short trek from Kathmandu", "Hyolmo villages trek", "Sundarijal Helambu trek"],
  },
};

export const chandragiriChitlangKulekhani: MultiDayHike = {
  title: "Chandragiri – Chitlang – Kulekhani Trek",
  slug: "chandragiri-chitlang-kulekhani-trek",
  subtitle: "Forest, villages and lake",
  difficulty: "moderate",
  stays: [CHANDRAGIRI_RESORT, CHITLANG_HOMESTAY, MARKHU_GUESTHOUSE],
  fees: [],
  departureDay: "sunday",
  driveOut: { minutes: 40 },
  driveBack: { minutes: 120, note: "over the hills via Pharping" },
  days: [
    {
      title: `Drive to ${at(CHANDRAGIRI_BASE)} and Hike Up Through the Forest to ${at(CHANDRAGIRI)}`,
      stops: [CHANDRAGIRI_BASE, CHANDRAGIRI],
      high: 1,
      walkHours: [3, 3.5],
      paras: [
        "After breakfast you drive west across the city to Thankot, at the western exit of the Kathmandu Valley, about 40 minutes. The trek starts beside the base station of the Chandragiri cable car and climbs straight up the forested face of the hill, gaining about 1,000 m in three hours on earth paths and stone steps through pine, oak and rhododendron, with the cable car gliding silently overhead.",
        "At the top, <strong>Chandragiri (2,551 m)</strong>, the Bhaleshwor Mahadev temple of Shiva stands on the summit beside the Chandragiri Hills Resort, where you spend the night. In the mid-eighteenth century, the story goes, Prithvi Narayan Shah of Gorkha first looked down on the Kathmandu Valley from this hill and resolved to conquer it.",
        "After lunch the afternoon is yours: walk the summit paths, visit the temple, or simply watch the valley from the terraces. When the day visitors have ridden the cable car home, the summit is quiet.",
        "At sunset the Himalaya from the Annapurnas past Manaslu and the Ganesh Himal to Langtang glows across the northern horizon, and after dark the lights of Kathmandu spread out below. Dinner is at the resort.",
      ],
      schedule: [
        ["8:00 am", "Pick-up from your hotel for the drive to Thankot."],
        ["8:45 am", "Start the climb from beside the cable car base station."],
        ["12:00 pm", "Arrive at Chandragiri; lunch at the resort."],
        ["2:00 pm", "The Bhaleshwor Mahadev temple and the summit paths."],
        ["5:30 pm", "Sunset over the Himalaya."],
        ["7:00 pm", "Dinner at the resort."],
      ],
    },
    {
      title: `Sunrise at ${at(CHANDRAGIRI)} and Hike Down the Old Porters' Trail to ${at(CHITLANG)}`,
      stops: [CHANDRAGIRI, CHITLANG],
      high: 0,
      walkHours: [2.5, 3],
      paras: [
        "Sunrise from Chandragiri: the first light on the Annapurnas, Manaslu, the Ganesh Himal and Langtang while the Kathmandu Valley below is still full of morning mist. After breakfast at the resort you set off down the far side of the hill.",
        "The trail drops south-west through oak and rhododendron forest along the line of the old route into Kathmandu: until the Tribhuvan Rajpath road was built in the 1950s, travellers and porters walked over this ridge from the plains — even the first cars to reach Kathmandu were carried over it on porters' shoulders.",
        "The forest gives way to farmland, and after about two and a half hours of steady descent you reach <strong>Chitlang (1,760 m)</strong>, a broad, peaceful valley of farms, small villages and homestays, in time for lunch with your host family.",
        "The afternoon is for settling into village life: helping in the fields or the kitchen if you like, or simply sitting in the sun with a cup of tea while children come home from school and animals are brought in from grazing. Dinner is home-cooked by your hosts.",
      ],
      schedule: [
        ["6:00 am", "Sunrise over the Himalaya from Chandragiri."],
        ["7:30 am", "Breakfast at the resort."],
        ["8:30 am", "Descend through the forest to Chitlang."],
        ["11:30 am", "Arrive at your homestay; lunch."],
        ["2:00 pm", "An afternoon in the village."],
        ["7:00 pm", "Home-cooked dinner with the family."],
      ],
    },
    chandragiriChitlangMarkhuKulekhani.days[1],
    chandragiriChitlangMarkhuKulekhani.days[2],
  ],
  overview: [
    "The Chandragiri – Chitlang – Kulekhani Trek — forest, villages and lake — crosses the western rim of the Kathmandu Valley at an easy pace. You climb through the forest to a night beside the summit of Chandragiri (2,551 m), with sunset and sunrise over the Himalaya. Then you walk down the old porters' trail to a homestay night in the farming valley of Chitlang, on to Markhu for a night beside the Kulekhani reservoir, and finally along the lake shore to the dam.",
    "Splitting the route over four days keeps each day short — two to four hours on foot after the first morning's climb — with time for the summit, the village and the lake. It suits anyone reasonably fit who wants a quiet, varied trip close to Kathmandu, with a comfortable resort, a family homestay and a lakeside guesthouse.",
  ],
  highlights: [
    ["A Night at Chandragiri", "Sunset and sunrise over the Himalaya from the summit, after the day visitors have gone."],
    ["Forest Trails", "Pine, oak and rhododendron on the climb to Chandragiri and the old porters' trail down to Chitlang."],
    ["A Night in Chitlang", "A farmhouse homestay in a peaceful valley known for its goat cheese."],
    ["Indrasarobar", "A night beside the Kulekhani reservoir at Markhu, with a boat ride on the lake."],
    ["An Easy Pace", "Short walking days with time to enjoy each place."],
  ],
  trail:
    "Day 1 is a steep climb of about 1,000 m through forest; day 2 a long descent of about 800 m to Chitlang; days 3 and 4 are easy walks down the valley and along the lake shore, partly on quiet dirt road. The resort is comfortable; the homestay and lakeside guesthouse are simple.",
  season:
    "October to March is best for the views from Chandragiri and comfortable walking; spring brings rhododendrons to the forest. In the monsoon the forest trails are slippery and the roads slow.",
  faqs: [
    {
      question: "Can I ride the cable car up instead of climbing?",
      answer: "Yes — choose the cable car add-on and ride up from Thankot in about ten minutes. Day 1 then becomes a relaxed afternoon on the summit.",
    },
    {
      question: "How is this different from the three-day version?",
      answer: "The three-day Chandragiri – Chitlang – Markhu – Kulekhani Trek crosses Chandragiri in one long first day. This version spends a night at the summit, so each day is shorter and you see the sunset and sunrise from Chandragiri.",
    },
  ],
  addons: [{ title: "Cable Car Up Chandragiri", description: "Ride the cable car from Thankot to the summit on day 1 instead of the 1,000 m climb, one-way ticket included.", unit: "person", pricePerUnit: 15 }],
  heroImage: P.rimTown.id,
  gallery: [
    g(P.rimTown, C.rimTown),
    g(P.valleyCity, "Kathmandu spread across the valley floor, as seen from the summit of Chandragiri."),
    g(P.terraces, "Terraced farms and houses, like the fields of the Chitlang valley."),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.cdForest, C.cdForest),
  ],
  similar: ["chandragiri-chitlang-markhu-kulekhani-trek", "chandragiri-chitlang-2-day-hike", "pharping-champadevi-chandragiri-trek", "dhulikhel-namobuddha-balthali-trek"],
  meta: {
    title: "Chandragiri Chitlang Kulekhani Trek, 4 Days | Big Sky Treks",
    description: "Forest, villages and lake: a night at Chandragiri, a homestay in Chitlang and a lakeside night at Kulekhani's Markhu. An easy-paced 4-day trek.",
    keywords: ["Chandragiri Chitlang Kulekhani trek", "Chitlang Kulekhani trek 4 days", "Chandragiri overnight trek", "Indrasarobar trek", "Chitlang homestay trek"],
  },
};

export const dhulikhelNamobuddhaBalthali4: MultiDayHike = {
  title: "Dhulikhel – Namobuddha – Balthali Trek",
  slug: "dhulikhel-namobuddha-balthali-trek",
  subtitle: "Buddhist culture and countryside",
  difficulty: "easy",
  stays: [DHULIKHEL_HOTEL, NAMOBUDDHA_GUESTHOUSE, BALTHALI_HOMESTAY],
  fees: [BOUDHA_FEE],
  departureDay: "wednesday",
  driveOut: { minutes: 75, note: "via Boudhanath", to: "Boudhanath and on to Dhulikhel" },
  driveBack: { minutes: 75, note: "via Banepa" },
  days: [
    {
      title: `${BOUDHANATH.name}, Drive to ${at(DHULIKHEL)} and Hike to the ${at(DHULIKHEL_KALI_TEMPLE)} for Sunset`,
      stops: [DHULIKHEL, DHULIKHEL_KALI_TEMPLE, DHULIKHEL],
      high: 1,
      walkHours: [2, 2.5],
      paras: [
        "The trek begins with Buddhism in Kathmandu itself. Your guide and driver collect you after breakfast for <strong>Boudhanath (1,340 m)</strong>, the great stupa of Boudha, where you walk the kora clockwise with Tibetan pilgrims, spinning prayer wheels and watching monks and families make their offerings. Your guide explains the stupa's symbolism and its place in Tibetan Buddhist life.",
        "From Boudha you drive east out of the valley on the Araniko Highway, through Bhaktapur and Banepa, to <strong>Dhulikhel (1,550 m)</strong>, about an hour and a quarter, for lunch and check-in at your hotel. The old Newar town faces a long stretch of the Himalaya from Langtang to Gaurishankar.",
        "In the afternoon you walk through Dhulikhel's brick lanes and temple squares and climb the long stone stairway that locals call the thousand steps to the <strong>Kali Temple (1,710 m)</strong> on the hill above the town, where the view opens across the hills of Kavre to the snow peaks.",
        "Stay for the sunset over the Himalaya, when the snow peaks turn pink above the darkening hills, before walking back down the steps to the town for dinner at your hotel.",
      ],
      schedule: [
        ["8:00 am", "Pick-up from your hotel for Boudhanath."],
        ["8:30 am", "The kora around Boudhanath with the morning pilgrims."],
        ["10:00 am", "Drive east to Dhulikhel."],
        ["12:00 pm", "Lunch and check-in at your hotel."],
        ["3:00 pm", "Dhulikhel's old town and the stairway to the Kali Temple."],
        ["5:30 pm", "Sunset over the Himalaya from the hill."],
        ["7:00 pm", "Dinner at the hotel."],
      ],
    },
    {
      title: `Hike from ${at(DHULIKHEL)} via ${at(KAVRE_BHANJYANG)} to ${at(NAMOBUDDHA)}`,
      stops: [DHULIKHEL, KAVRE_BHANJYANG, NAMOBUDDHA],
      high: 2,
      walkHours: [3.5, 4],
      paras: [
        "Sunrise from Dhulikhel lights the snow peaks from Langtang to Gaurishankar above the hills. After breakfast you set off through the old town and down through pine woods into the countryside of Kavre.",
        "The trail crosses terraced fields and small hamlets, where buffaloes are tethered beside the houses and grain is laid out to dry, to <strong>Kavre Bhanjyang (1,545 m)</strong>, a village on a saddle, for tea. From here the path climbs steadily through forest and hillside farms, the last stretch lined with prayer flags and chortens.",
        "<strong>Namobuddha (1,750 m)</strong> is one of the most sacred Buddhist sites in Nepal. The stupa marks the place where, in the story of an earlier life of the Buddha, Prince Mahasattva gave his body to a starving tigress and her cubs; a stone carving of the scene stands on the hilltop. You check in to the guesthouse beside the Thrangu Tashi Yangtse Monastery and spend the afternoon exploring the hill, the stupa and the monastery's painted prayer hall.",
        "In the evening the monks gather for prayers, and visitors are usually welcome to sit quietly at the back. Dinner is at the guesthouse, and the night on the hilltop is peaceful and still.",
      ],
      schedule: [
        ["6:00 am", "Sunrise over the Himalaya from Dhulikhel."],
        ["7:30 am", "Breakfast, then walk out through the old town."],
        ["9:30 am", "Tea at Kavre Bhanjyang."],
        ["11:30 am", "Arrive at Namobuddha; lunch and check-in."],
        ["2:00 pm", "The stupa, the tigress carving and the monastery."],
        ["5:30 pm", "Evening prayers in the monastery."],
        ["7:00 pm", "Dinner at the guesthouse."],
      ],
    },
    NAMOBUDDHA_TO_BALTHALI_NIGHT,
    namobuddhaBalthali.days[1],
  ],
  overview: [
    "The Dhulikhel – Namobuddha – Balthali Trek — Buddhist culture and countryside — is a gentle four-day journey into the farming hills of Kavre, east of the Kathmandu Valley. It begins at the great stupa of Boudhanath and continues with a night in the Newar town of Dhulikhel facing the Himalaya. Then you walk to Namobuddha for a night beside its hilltop monastery and on to the terraced village of Balthali for a homestay night, before descending to the medieval town of Panauti.",
    "The walking is short and easy — two to four hours a day — leaving time for the monastery's evening and morning prayers, a farming family's home and the temples of Panauti. It suits families, older walkers and anyone drawn to Buddhist culture and village life.",
  ],
  highlights: [
    ["Boudhanath", "Start with the morning kora around one of the largest stupas in the world."],
    ["A Night at Namobuddha", "Evening and morning prayers in the hilltop monastery of the tigress legend."],
    ["A Night in Balthali", "A homestay with a farming family on a terraced ridge facing the Himalaya."],
    ["Dhulikhel", "A night in an old Newar town, with sunset from the Kali Temple above it."],
    ["Medieval Panauti", "Finish among the brick lanes and the Indreshwar Mahadev temple, first built in 1294."],
  ],
  trail:
    "Short, easy days on village lanes, stone steps, forest paths and farm tracks: a stairway to the Kali Temple on day 1, a gentle walk with one steady climb to Namobuddha on day 2, a mostly downhill walk to Balthali on day 3, and a gentle descent to Panauti on day 4. Accommodation ranges from a comfortable hotel in Dhulikhel to a simple monastery guesthouse and a village homestay.",
  season:
    "Good from September to May. October and November bring golden terraces and the clearest views; February and March green wheat and mustard, and Losar, the Tibetan New Year, at Boudhanath and Namobuddha. The monsoon makes the field paths muddy but the villages lush.",
  faqs: [
    {
      question: "Is this trek suitable for children and older walkers?",
      answer: "Yes — it is the gentlest of our multi-day treks, with two to four hours of walking a day on village paths. Walking poles help on the descents.",
    },
    {
      question: "How is this different from the three-day Dhulikhel – Namobuddha – Balthali Village Trek?",
      answer: "This version adds a morning at Boudhanath and a night in Dhulikhel with sunset from the Kali Temple, so the walking days are shorter and there is more time for Buddhist culture.",
    },
  ],
  heroImage: P.boudhaEvening.id,
  gallery: [
    g(P.boudhaEvening, "Boudhanath Stupa under the evening sky, where the trek begins."),
    g(P.whiteStupa, C.whiteStupa),
    g(P.terraces, "Terraced farms and houses on the hillside, like the village of Balthali."),
    g(P.pagodaArch, C.pagodaArch),
    g(P.flagsHillside, C.flagsHillside),
  ],
  similar: ["dhulikhel-namobuddha-balthali-village-trek", "ranikot-panauti-balthali-namobuddha-trek", "namobuddha-balthali-village-2-day-hike", "kathmandu-valley-rim-trek"],
  meta: {
    title: "Dhulikhel Namobuddha Balthali Trek, 4 Days | Big Sky Treks",
    description: "Buddhist culture and countryside: Boudhanath, a night in Dhulikhel, the Namobuddha monastery and a Balthali homestay. A gentle 4-day trek.",
    keywords: ["Dhulikhel Namobuddha Balthali trek", "Namobuddha trek 4 days", "Buddhist trek near Kathmandu", "Balthali homestay trek", "Namobuddha monastery trek"],
  },
};

/** In the order of the list the region was built from. */
export const FOUR_DAY: MultiDayHike[] = [valleyRim, amaYangri, helambuShort, chandragiriChitlangKulekhani, dhulikhelNamobuddhaBalthali4];
