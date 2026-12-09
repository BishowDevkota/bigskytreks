import { at } from "../new-treks/types";
import { C, g, P } from "./photos";
import {
  BAGHDWAR,
  BORLANG_BHANJYANG,
  BOUDHANATH,
  BUDHANILKANTHA,
  CHISAPANI,
  GOKARNA,
  JAGDOL,
  KOPAN,
  KOPAN_NUNNERY,
  MULKHARKA,
  NAGI_GOMPA,
  SHIVAPURI_GATE,
  SHIVAPURI_PEAK,
  SUNDARIJAL,
  TAREBHIR,
} from "./places";
import type { DayHike } from "./types";

/**
 * The northern rim: Shivapuri Nagarjun National Park above Budhanilkantha
 * and Sundarijal, the Tarebhir cliffs, and the monastery hills of Kopan and
 * Gokarna above Boudha.
 */

/** NPR 1,000 plus VAT for foreign visitors, as published in 2025; check before each season. */
export const PARK_FEE = { item: "the Shivapuri Nagarjun National Park entry fee", usd: 8 };
const BOUDHA_FEE = { item: "the Boudhanath Stupa entry ticket", usd: 3 };

const BUDHANILKANTHA_PARA =
  "At <strong>Budhanilkantha (1,440 m)</strong>, half an hour north of Thamel, you start with the Sleeping Vishnu: a 5 m figure of the god carved from a single block of stone more than a thousand years ago, lying on the coils of the cosmic serpent in a sacred pool, with worshippers leaving flowers at his feet.";

export const shivapuri: DayHike = {
  title: "Shivapuri Peak Day Hike",
  slug: "shivapuri-peak-day-hike",
  difficulty: "challenging",
  priceClass: "long",
  fees: [PARK_FEE],
  departureDay: "sunday",
  driveOut: { minutes: 30 },
  driveBack: { minutes: 30 },
  stops: [BUDHANILKANTHA, SHIVAPURI_GATE, NAGI_GOMPA, BAGHDWAR, SHIVAPURI_PEAK, SHIVAPURI_GATE, BUDHANILKANTHA],
  high: 4,
  walkHours: [7, 8],
  dayTitle: `Drive to ${at(BUDHANILKANTHA)}, Hike via ${at(NAGI_GOMPA)} and ${at(BAGHDWAR)} to ${at(SHIVAPURI_PEAK)} and Back`,
  paras: [
    `An early start. ${BUDHANILKANTHA_PARA} From the temple a lane climbs to the Panimuhan gate of Shivapuri Nagarjun National Park, where your guide pays the park fee and the forest begins.`,
    "The first climb follows a stone trail up through the forest to <strong>Nagi Gompa (1,990 m)</strong>, a Buddhist nunnery and hermitage that was for many years the home of the meditation teacher Tulku Urgyen Rinpoche. The nuns' courtyard looks straight down over the whole Kathmandu Valley — a good place for a break and a first sense of how far you have already climbed.",
    "Above the nunnery the trail climbs north-east through oak and rhododendron forest, rich in birds and with monkeys in the trees, to <strong>Baghdwar (2,520 m)</strong>, the source of the Bagmati, Kathmandu's holy river. The spring emerges from stone spouts carved as tigers' heads, and pilgrims come to collect its water. A last steep section leads to <strong>Shivapuri Peak (2,732 m)</strong>, the second-highest point on the valley rim. The summit is in the forest, but gaps in the trees open north to the snow of Langtang, Dorje Lakpa and the Ganesh Himal, and south over the whole valley. You eat a packed lunch at the top.",
    "The descent goes straight down the south face on a long, steep stone stairway through the forest, back to the park gate and the lane down to Budhanilkantha. It is hard on the knees, and your guide takes it steadily. You are back at your hotel in the late afternoon.",
  ],
  schedule: [
    ["6:30 am", "Pick-up from your hotel for the drive to Budhanilkantha."],
    ["7:00 am", "Visit the Sleeping Vishnu, then walk up to the national park gate."],
    ["8:30 am", "Nagi Gompa and the view over the valley."],
    ["11:00 am", "Baghdwar, the source of the Bagmati."],
    ["12:00 pm", "Shivapuri Peak; packed lunch at the top."],
    ["1:00 pm", "Descend the stone stairway to the park gate."],
    ["3:30 pm", "Back at Budhanilkantha and drive to your hotel."],
    ["4:00 pm", "Back at your hotel."],
  ],
  overview: [
    "The Shivapuri Peak Day Hike climbs from the Sleeping Vishnu of Budhanilkantha to the summit of Shivapuri (2,732 m), the second-highest point on the rim of the Kathmandu Valley and the heart of Shivapuri Nagarjun National Park. On the way up you pass the nunnery of Nagi Gompa, with its view over the whole valley, and Baghdwar, the spring where Kathmandu's holy Bagmati River is born.",
    "It is the toughest day hike near the city: about 1,400 m of climbing and the same of descent, mostly in forest, much of it on stone steps. In return you get a full day in the largest stretch of wild forest near Kathmandu, which supplies much of the city's drinking water and shelters deer, monkeys and a wealth of birds — and some of the best training you can do before a Himalayan trek.",
  ],
  highlights: [
    ["Shivapuri Peak", "The 2,732 m summit of the national park, with glimpses north to Langtang and the Ganesh Himal."],
    ["The Sleeping Vishnu", "The great stone figure of Budhanilkantha, lying on the cosmic serpent in its sacred pool."],
    ["Nagi Gompa", "A hillside nunnery long home to the teacher Tulku Urgyen Rinpoche, looking over the whole valley."],
    ["Source of the Bagmati", "Baghdwar, where Kathmandu's holy river springs from stone tigers' heads."],
    ["Wild Forest", "Oak and rhododendron forest full of birds and monkeys, minutes from the city's edge."],
  ],
  trail:
    "Stone steps and forest paths almost all the way, steep in the upper section and on the long stairway down. The forest gives shade the whole day, but it also means the views are in glimpses rather than panoramas. There is no water you can rely on after Baghdwar and no food on the trail, so the packed lunch and water are carried from the start.",
  season:
    "October to April is the best time: dry trails, cool air in the forest and, from October to December, the clearest views north from the summit. March and April bring the rhododendrons into flower. In the monsoon the stairs are slippery and the forest full of leeches, and the hike is shortened to Nagi Gompa if the trail is unsafe.",
  faqs: [
    {
      question: "How fit do I need to be for Shivapuri?",
      answer: "You should be comfortable walking uphill for four hours with breaks and coming down steep steps for two to three. If you hike regularly at home you will be fine; if not, the Nagi Gompa Day Hike gives a taste of the same forest in half the time.",
    },
    {
      question: "Is there a view of the Himalaya from Shivapuri Peak?",
      answer: "The summit is wooded, so the view is through gaps in the trees rather than a full panorama. On clear days, especially from October to December, you see the snow peaks of Langtang, Dorje Lakpa and the Ganesh Himal to the north. Nagi Gompa, on the way up, has the best view over the valley.",
    },
    {
      question: "Will we see wildlife?",
      answer: "Rhesus monkeys and many birds are seen on most days; barking deer and wild boar more rarely. Leopards live in the park but are almost never seen. Walk quietly in the upper forest and you will see more.",
    },
  ],
  heroImage: P.hilltopFlags.id,
  gallery: [
    g(P.hilltopFlags, C.hilltopFlags),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.stoneSteps, C.stoneSteps),
    g(P.langtangPeaks, C.langtangPeaks),
    g(P.valleyCity, C.valleyCity),
  ],
  similar: ["nagi-gompa-day-hike", "sundarijal-to-baghdwar-day-hike", "sundarijal-to-chisapani-day-hike", "nagarjun-jamacho-gumba-day-hike"],
  meta: {
    title: "Shivapuri Peak Day Hike from Kathmandu | Big Sky Treks",
    description: "Climb Shivapuri Peak (2,732 m) from Budhanilkantha via Nagi Gompa and Baghdwar, the source of the Bagmati. A challenging guided day hike in the national park.",
    keywords: ["Shivapuri hike", "Shivapuri Peak hike", "Shivapuri National Park hike", "Shivapuri day hike", "Budhanilkantha Shivapuri hike"],
  },
};

export const sundarijalChisapani: DayHike = {
  title: "Sundarijal to Chisapani Day Hike",
  slug: "sundarijal-to-chisapani-day-hike",
  difficulty: "challenging",
  priceClass: "long",
  fees: [PARK_FEE],
  departureDay: "thursday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 165, note: "by jeep, down the mountain road via Sankhu" },
  stops: [SUNDARIJAL, MULKHARKA, BORLANG_BHANJYANG, CHISAPANI],
  untraced: { km: 12, ascentM: 1150, descentM: 350 },
  high: 2,
  walkHours: [5, 6],
  transport: "The return from Chisapani is by 4WD jeep on the rough mountain road via Sankhu.",
  dayTitle: `Drive to ${at(SUNDARIJAL)}, Hike via ${at(MULKHARKA)} and ${at(BORLANG_BHANJYANG)} to ${at(CHISAPANI)}, and Return by Jeep`,
  paras: [
    "An early pick-up for the drive north-east to <strong>Sundarijal (1,390 m)</strong>, about 45 minutes, where the Bagmati tumbles out of the Shivapuri hills. Your guide pays the national park fee at the checkpoint and you start up the long flight of steps beside the great water pipeline, past the waterfall that gives the place its name and the small hydropower station of 1934, to the dam and reservoir that store much of Kathmandu's drinking water.",
    "Above the reservoir the trail climbs steeply to <strong>Mulkharka (1,890 m)</strong>, a Tamang village spread across the hillside, where tea shops look back over the whole of the valley. From here the path continues up through forest of oak, pine and rhododendron — the start of the old Helambu trail to the mountains — passing the small settlement of Chauki Bhanjyang on the way to <strong>Borlang Bhanjyang (2,425 m)</strong>, the pass at the top of the climb.",
    "From the pass the trail drops gently through the forest for about 45 minutes to <strong>Chisapani (2,175 m)</strong>, whose name means 'cold water'. The lodge village sits on the northern rim of Shivapuri, and on a clear afternoon the view from its terraces runs right across the Himalaya, from the Ganesh Himal and Langtang to Dorje Lakpa and the Jugal Himal. You have a late lunch here with the mountains in front of you.",
    "After lunch a 4WD jeep takes you back on the rough mountain road that winds down the eastern hills to Sankhu and across the valley to Kathmandu, about two and three-quarter hours, arriving in the evening.",
  ],
  schedule: [
    ["6:30 am", "Pick-up from your hotel for the drive to Sundarijal."],
    ["7:15 am", "Start the climb beside the pipeline to the Sundarijal reservoir."],
    ["9:00 am", "Tea break at Mulkharka."],
    ["11:30 am", "Borlang Bhanjyang, the high point of the day."],
    ["12:30 pm", "Arrive at Chisapani; lunch with the Himalayan view."],
    ["2:00 pm", "Jeep back to Kathmandu via Sankhu."],
    ["4:45 pm", "Back at your hotel."],
  ],
  overview: [
    "The Sundarijal to Chisapani Day Hike walks the first and finest day of the Helambu trek from Kathmandu. It climbs from the waterfall and reservoir of Sundarijal, through the Tamang village of Mulkharka and the oak and rhododendron forest of Shivapuri Nagarjun National Park, over the pass of Borlang Bhanjyang to Chisapani, a lodge village on the northern rim with a view across the Himalaya from the Ganesh Himal to the Jugal Himal.",
    "It is a long climb — more than 1,000 m of ascent — but the reward is the mountain view at lunch, and a jeep brings you home so there is no long descent at the end. It is a real taste of Himalayan trekking within a day of the city, and good preparation for a longer trek.",
  ],
  highlights: [
    ["The First Day of Helambu", "Walk the opening stage of one of Nepal's classic treks, without needing a night on the trail."],
    ["Sundarijal Waterfall and Reservoir", "Steps beside the old pipeline past the waterfall, the 1934 hydropower station and the dam."],
    ["Mulkharka", "A Tamang hillside village with tea shops looking over the whole Kathmandu Valley."],
    ["Borlang Bhanjyang", "The 2,425 m forest pass at the top of the climb, deep in the national park."],
    ["Chisapani's Mountain View", "Lunch facing the Ganesh Himal, Langtang and the Jugal Himal on the northern skyline."],
  ],
  trail:
    "A hard climb, mostly on stone steps and forest paths: steep from Sundarijal to Mulkharka, steadier through the forest to Borlang Bhanjyang, then a short descent to Chisapani. The forest gives good shade. This trail is not fully mapped on OpenStreetMap, so the map shows an estimated line between the stops; your guide walks it regularly. The return jeep road is rough and slow, and in the heaviest monsoon rain we may instead return the way we came on foot.",
  season:
    "October to December gives the clearest mountain view at Chisapani and dry, cool trails, and February to April is also good, with the rhododendrons in flower in March and April. In the monsoon the steps are slippery, leeches are common in the forest and the jeep road can be blocked, so the hike is best avoided from late June to early September.",
  faqs: [
    {
      question: "Why do we come back by jeep?",
      answer: "Walking back to Sundarijal the same day would mean ten or eleven hours on foot. The jeep road from Chisapani down to Sankhu is slow and bumpy but saves your legs, and you get the mountain view at lunch rather than racing for the last light.",
    },
    {
      question: "Can we stay overnight in Chisapani instead?",
      answer: "Yes — Chisapani has simple lodges, and sunrise over the Himalaya from the village is superb. Stay a night and walk on to Nagarkot or back to Sundarijal the next day. Ask us for the two- and three-day versions.",
    },
  ],
  heroImage: P.hillTrail.id,
  gallery: [
    g(P.hillTrail, C.hillTrail),
    g(P.hilltopFlags, C.hilltopFlags),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.stoneSteps, C.stoneSteps),
    g(P.langtangPeaks, C.langtangPeaks),
  ],
  similar: ["sundarijal-to-mulkharka-village-day-hike", "sundarijal-to-baghdwar-day-hike", "shivapuri-peak-day-hike", "kakani-to-suryachaur-day-hike"],
  meta: {
    title: "Sundarijal to Chisapani Day Hike from Kathmandu | Big Sky Treks",
    description: "Hike the first day of the Helambu trek, from Sundarijal via Mulkharka and Borlang Bhanjyang to Chisapani's Himalayan view, and return by jeep.",
    keywords: ["Sundarijal to Chisapani hike", "Chisapani hike", "Chisapani day hike", "Sundarijal Chisapani hiking", "Chisapani from Kathmandu"],
  },
};

export const sundarijalMulkharka: DayHike = {
  title: "Sundarijal to Mulkharka Village Day Hike",
  slug: "sundarijal-to-mulkharka-village-day-hike",
  difficulty: "moderate",
  priceClass: "short",
  fees: [PARK_FEE],
  departureDay: "tuesday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 45 },
  stops: [SUNDARIJAL, MULKHARKA, SUNDARIJAL],
  high: 1,
  walkHours: [3.5, 4],
  dayTitle: `Drive to ${at(SUNDARIJAL)}, Hike Up to ${at(MULKHARKA)} and Back`,
  paras: [
    "After breakfast you drive north-east across the valley to <strong>Sundarijal (1,390 m)</strong>, about 45 minutes, where the Bagmati comes down out of the Shivapuri hills. Your guide pays the national park fee at the checkpoint and the walk begins on the stone steps beside the great water pipeline that carries the city's drinking water.",
    "The steps climb past the waterfall that gives Sundarijal — 'beautiful water' — its name, and the small brick hydropower station built in 1934, one of the first in Nepal. Above them the trail reaches the dam and reservoir, a still lake in the forest, and then climbs more steeply through the woods and up the open hillside.",
    "<strong>Mulkharka (1,890 m)</strong> is a Tamang village of scattered farmhouses on a steep hillside, with prayer flags and terraces of maize and millet. From the tea shops on the trail there is a view over the whole Kathmandu Valley to the hills of Phulchowki and Chandragiri on the far side. You have lunch here, with time to look around the village, before walking back down the same way.",
    "The descent to Sundarijal takes a little under two hours, and your vehicle drives you back to your hotel by the middle of the afternoon.",
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel for the drive to Sundarijal."],
    ["8:45 am", "Climb the pipeline steps past the waterfall and the old powerhouse."],
    ["9:45 am", "The Sundarijal reservoir."],
    ["11:00 am", "Arrive in Mulkharka; tea and a walk through the village."],
    ["12:00 pm", "Lunch with the view over the valley."],
    ["1:00 pm", "Walk back down to Sundarijal."],
    ["3:15 pm", "Back at your hotel."],
  ],
  overview: [
    "The Sundarijal to Mulkharka Village Day Hike climbs from the waterfall and reservoir at the north-east corner of the Kathmandu Valley to a Tamang village on the slopes of Shivapuri, with a view over the whole valley. It follows the first part of the classic Helambu trail, through the forest of Shivapuri Nagarjun National Park, and is the easiest way to sample it.",
    "The climb of about 550 m is steep in places — much of it on stone steps — but short, and the return is the same way down, so you can turn round whenever you like. It makes a good half-day for fit families and a good test for anyone preparing for a trek.",
  ],
  highlights: [
    ["Sundarijal Waterfall", "The cascade on the Bagmati that gives Sundarijal, 'beautiful water', its name."],
    ["The 1934 Powerhouse", "One of Nepal's first hydropower stations, still beside the pipeline steps."],
    ["The Reservoir in the Forest", "A still lake behind the dam that stores much of Kathmandu's water."],
    ["Mulkharka Village", "A Tamang hillside village with prayer flags, terraces and tea shops."],
    ["Valley View", "From Mulkharka the whole Kathmandu Valley opens below you to the far rim."],
  ],
  trail:
    "Stone steps for much of the way up — steep and relentless for the first hour — then a forest path and open hillside to the village. The same route is used to come down, which is hard on the knees but easy to follow. The lower forest gives shade; the village hillside is open.",
  season:
    "Good from October to May. The waterfall is fullest after the monsoon in September and October, and the view from Mulkharka clearest from October to February. In the monsoon the steps are slippery and leeches are common in the forest.",
  faqs: [
    {
      question: "Can we go further than Mulkharka?",
      answer: "Yes. Fit walkers can carry on to the pass of Borlang Bhanjyang and Chisapani, returning by jeep — see the Sundarijal to Chisapani Day Hike.",
    },
    {
      question: "Are there many steps?",
      answer: "Yes — the first hour is almost entirely stone steps beside the pipeline. Take it slowly and use walking poles on the way down if you have them.",
    },
  ],
  heroImage: P.terraces.id,
  gallery: [
    g(P.terraces, "Terraced farms on a hillside, like the fields of Mulkharka above Sundarijal."),
    g(P.stoneSteps, C.stoneSteps),
    g(P.flagsHillside, C.flagsHillside),
    g(P.valleyCity, C.valleyCity),
  ],
  similar: ["sundarijal-to-chisapani-day-hike", "sundarijal-to-baghdwar-day-hike", "nagi-gompa-day-hike", "gokarna-to-tarebhir-day-hike"],
  meta: {
    title: "Sundarijal to Mulkharka Village Day Hike | Big Sky Treks",
    description: "Climb the pipeline steps past Sundarijal's waterfall and reservoir to the Tamang village of Mulkharka, with a view over the whole Kathmandu Valley.",
    keywords: ["Sundarijal hike", "Mulkharka hike", "Sundarijal to Mulkharka", "Sundarijal waterfall hike", "Sundarijal day hike"],
  },
};

export const sundarijalBaghdwar: DayHike = {
  title: "Sundarijal to Baghdwar Day Hike",
  slug: "sundarijal-to-baghdwar-day-hike",
  difficulty: "challenging",
  priceClass: "long",
  fees: [PARK_FEE],
  departureDay: "saturday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 30 },
  stops: [SUNDARIJAL, BAGHDWAR, NAGI_GOMPA, SHIVAPURI_GATE, BUDHANILKANTHA],
  untraced: { km: 18, ascentM: 1350, descentM: 1300 },
  high: 1,
  walkHours: [7, 8],
  dayTitle: `Drive to ${at(SUNDARIJAL)}, Hike Through the Forest to ${at(BAGHDWAR)}, and Down via ${at(NAGI_GOMPA)} to ${at(BUDHANILKANTHA)}`,
  paras: [
    "An early pick-up for the drive to <strong>Sundarijal (1,390 m)</strong>, about 45 minutes, at the north-east corner of the valley. After the national park checkpoint you climb the stone steps beside the water pipeline, past the waterfall and the old powerhouse, to the Sundarijal dam and reservoir.",
    "From the reservoir the day becomes a forest walk. The trail leaves the Helambu route and works north-west, up into the heart of Shivapuri Nagarjun National Park, following the upper valley of the Bagmati through oak, rhododendron and pine with very few other walkers — the quietest part of the park, where birdsong and the sound of the stream are often all you hear. After about four hours of steady climbing you reach <strong>Baghdwar (2,520 m)</strong>, the 'tiger's gate', where the holy Bagmati springs from stone spouts carved as tigers' heads below the summit of Shivapuri. You have a packed lunch beside the spring.",
    "The descent heads south through the forest to <strong>Nagi Gompa (1,990 m)</strong>, the nunnery and hermitage long home to the teacher Tulku Urgyen Rinpoche, where the courtyard gives the day's first big view: the whole Kathmandu Valley spread out below. The trail then drops to the Panimuhan park gate and the lane down to Budhanilkantha.",
    "You finish at <strong>Budhanilkantha (1,440 m)</strong> with a visit to the Sleeping Vishnu, the great stone figure lying on the coils of the cosmic serpent in its sacred pool, before the half-hour drive back to your hotel in the late afternoon.",
  ],
  schedule: [
    ["6:30 am", "Pick-up from your hotel for the drive to Sundarijal."],
    ["7:15 am", "Climb past the waterfall to the Sundarijal reservoir."],
    ["8:30 am", "Into the forest of the upper Bagmati valley."],
    ["11:45 am", "Baghdwar, the source of the Bagmati; packed lunch."],
    ["1:00 pm", "Descend through the forest to Nagi Gompa."],
    ["3:00 pm", "The park gate and the lane down to Budhanilkantha; the Sleeping Vishnu."],
    ["3:45 pm", "Drive back to your hotel."],
    ["4:15 pm", "Back at your hotel."],
  ],
  overview: [
    "The Sundarijal to Baghdwar Day Hike crosses Shivapuri Nagarjun National Park from east to west by way of the source of the Bagmati, Kathmandu's holy river. It climbs from the waterfall and reservoir of Sundarijal up the forested valley of the young Bagmati to Baghdwar, where the river springs from stone tigers' heads, then descends past the nunnery of Nagi Gompa to the Sleeping Vishnu of Budhanilkantha.",
    "It is a long, demanding day in the forest — around 18 km with well over 1,000 m of climbing and descent — and one of the quietest walks near the city, with few other people and a good chance of seeing monkeys and forest birds. It suits experienced hikers who want a proper day in the hills without leaving the valley.",
  ],
  highlights: [
    ["Source of the Bagmati", "Baghdwar, the 'tiger's gate', where Kathmandu's holy river springs from carved stone spouts."],
    ["The Quiet Heart of the Park", "Hours of oak, rhododendron and pine forest with very few other walkers."],
    ["Sundarijal", "The waterfall, the 1934 powerhouse and the forest reservoir at the start."],
    ["Nagi Gompa", "A nunnery and hermitage with the best view over the Kathmandu Valley on the north rim."],
    ["The Sleeping Vishnu", "A last stop at the great stone figure of Budhanilkantha, lying on the cosmic serpent."],
  ],
  trail:
    "Stone steps at the start and finish and narrow forest paths in between, with a long steady climb to Baghdwar and a steep descent below Nagi Gompa. The middle section is little used and can be overgrown or confusing at junctions, so a guide is essential. This route is not continuous on OpenStreetMap, so the map shows an estimated line between the stops. Carry plenty of water; there is none you can rely on between the reservoir and Baghdwar.",
  season:
    "Best from October to April, when the forest trails are dry. March and April bring the rhododendrons out. Avoid the monsoon, when the middle section is muddy and full of leeches and streams can be hard to cross.",
  faqs: [
    {
      question: "Is this hike harder than Shivapuri Peak?",
      answer: "It is longer but has a similar amount of climbing, spread over more distance. The middle section is remote and narrow, so it feels more like a trek. If you are fit and like quiet trails, you will love it.",
    },
    {
      question: "Do we go to the summit of Shivapuri?",
      answer: "Not on the standard route, but the summit is only about 30 minutes above Baghdwar. Strong groups making good time can add it — tell your guide in the morning.",
    },
  ],
  heroImage: P.flagsHillside.id,
  gallery: [
    g(P.flagsHillside, C.flagsHillside),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.cdForest, "A leaf-covered forest trail, like the quiet paths through the Shivapuri forest."),
    g(P.stoneSteps, C.stoneSteps),
    g(P.valleyCity, C.valleyCity),
  ],
  similar: ["shivapuri-peak-day-hike", "sundarijal-to-chisapani-day-hike", "nagi-gompa-day-hike", "sundarijal-to-mulkharka-village-day-hike"],
  meta: {
    title: "Sundarijal to Baghdwar Day Hike | Big Sky Treks",
    description: "Cross Shivapuri Nagarjun National Park from Sundarijal to Baghdwar, the source of the Bagmati, and down via Nagi Gompa to Budhanilkantha. A challenging day.",
    keywords: ["Sundarijal to Baghdwar hike", "Baghdwar hike", "Bagdwar Shivapuri", "source of Bagmati hike", "Shivapuri National Park hiking"],
  },
};

export const nagiGompa: DayHike = {
  title: "Nagi Gompa Day Hike",
  slug: "nagi-gompa-day-hike",
  difficulty: "moderate",
  priceClass: "short",
  fees: [PARK_FEE],
  departureDay: "wednesday",
  driveOut: { minutes: 30 },
  driveBack: { minutes: 30 },
  stops: [BUDHANILKANTHA, SHIVAPURI_GATE, NAGI_GOMPA, BUDHANILKANTHA],
  high: 2,
  walkHours: [3, 3.5],
  dayTitle: `Drive to ${at(BUDHANILKANTHA)}, Hike to ${at(NAGI_GOMPA)} and Back`,
  paras: [
    `After breakfast you drive half an hour north to the foot of Shivapuri. ${BUDHANILKANTHA_PARA}`,
    "From the temple a lane climbs to the Panimuhan gate of Shivapuri Nagarjun National Park. Inside, a stone trail zig-zags up through the forest of chilaune, oak and pine, with monkeys in the trees and glimpses back over the valley, for about an hour and a half.",
    "<strong>Nagi Gompa (1,990 m)</strong> is a Buddhist nunnery and hermitage clinging to the hillside, with prayer flags strung between the buildings and the sound of chanting from the prayer hall. It was for many years the home of Tulku Urgyen Rinpoche, one of the great meditation teachers of the twentieth century, and it is still a place of retreat. From the courtyard the whole Kathmandu Valley lies below, from Swayambhu to Bhaktapur, with the hills of Phulchowki and Chandragiri on the far rim. There is time to sit quietly here and, when the nuns allow, to look into the prayer hall.",
    "You walk back down by a second trail through the forest to Budhanilkantha for a late lunch near the temple and the short drive back to your hotel in the early afternoon.",
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel for the drive to Budhanilkantha."],
    ["8:30 am", "The Sleeping Vishnu."],
    ["9:00 am", "Walk up to the park gate and climb through the forest."],
    ["10:45 am", "Nagi Gompa: the nunnery and the view over the valley."],
    ["11:45 am", "Walk back down to Budhanilkantha."],
    ["1:00 pm", "Lunch near the temple, then drive back to your hotel."],
    ["2:15 pm", "Back at your hotel."],
  ],
  overview: [
    "The Nagi Gompa Day Hike climbs from the Sleeping Vishnu of Budhanilkantha through the forest of Shivapuri Nagarjun National Park to Nagi Gompa, a hillside nunnery with one of the finest views over the Kathmandu Valley. It was for many years the hermitage of the meditation master Tulku Urgyen Rinpoche, and it is still a quiet place of retreat and prayer.",
    "With about 550 m of climbing on stone steps and forest paths, and a different trail for the way down, it is a satisfying half-day for anyone reasonably fit, and an easy introduction to the forest of Shivapuri — with lunch back in Budhanilkantha and the afternoon free.",
  ],
  highlights: [
    ["Nagi Gompa", "A Buddhist nunnery and hermitage, long the home of Tulku Urgyen Rinpoche, on the slope of Shivapuri."],
    ["View over the Valley", "From the nunnery courtyard the whole Kathmandu Valley lies below, from Swayambhu to Bhaktapur."],
    ["The Sleeping Vishnu", "The great stone figure of Budhanilkantha lying on the coils of the cosmic serpent."],
    ["Shivapuri Forest", "A climb through the national park's forest, with monkeys and birds in the trees."],
    ["A Different Way Down", "The descent takes a second trail, so you see more of the forest."],
  ],
  trail:
    "A stone trail and forest paths, steep in places, climbing steadily for about an hour and a half; the descent follows a second path through the forest. It is shaded nearly all the way. Steps can be slippery after rain.",
  season:
    "Good all year. October to February gives the clearest view over the valley; March and April the rhododendrons in flower. In the monsoon the trail is short enough to fit between showers, but expect slippery steps and leeches.",
  faqs: [
    {
      question: "Can we visit inside the nunnery?",
      answer: "Visitors are welcome in the courtyard, and usually in the prayer hall when no ceremony or retreat is under way. Dress modestly, speak quietly, take off your shoes at the door and ask before taking photographs of the nuns.",
    },
    {
      question: "Can we continue to Shivapuri Peak?",
      answer: "Yes, if you are fit and start early — the peak is about three hours further up via Baghdwar. That makes it the Shivapuri Peak Day Hike, a much longer and harder day.",
    },
  ],
  heroImage: P.whiteStupa.id,
  gallery: [
    g(P.whiteStupa, C.whiteStupa),
    g(P.flagsHillside, C.flagsHillside),
    g(P.valleyCity, C.valleyCity),
    g(P.stoneSteps, C.stoneSteps),
  ],
  similar: ["shivapuri-peak-day-hike", "tarebhir-hill-day-hike", "kopan-monastery-day-hike", "sundarijal-to-baghdwar-day-hike"],
  meta: {
    title: "Nagi Gompa Day Hike from Budhanilkantha | Big Sky Treks",
    description: "Hike from the Sleeping Vishnu of Budhanilkantha through the Shivapuri forest to Nagi Gompa, a hillside nunnery with a view over the whole valley.",
    keywords: ["Nagi Gompa hike", "Nagi Gumba hike", "Nagi Gompa Budhanilkantha", "Shivapuri nunnery hike", "Budhanilkantha hike"],
  },
};

export const tarebhir: DayHike = {
  title: "Tarebhir Hill Day Hike",
  slug: "tarebhir-hill-day-hike",
  difficulty: "moderate",
  priceClass: "short",
  fees: [],
  departureDay: "tuesday",
  driveOut: { minutes: 30 },
  driveBack: { minutes: 30 },
  stops: [BUDHANILKANTHA, TAREBHIR, JAGDOL],
  high: 1,
  walkHours: [4, 4.5],
  dayTitle: `Drive to ${at(BUDHANILKANTHA)}, Hike Along the Foot of Shivapuri to ${at(TAREBHIR)} and Down to ${at(JAGDOL)}`,
  paras: [
    `After breakfast you drive half an hour north to the foot of Shivapuri. ${BUDHANILKANTHA_PARA}`,
    "From Budhanilkantha the trail heads east along the foot of the hills, just outside the national park, through farmland, small settlements and patches of forest, climbing gradually with the valley on your right. It is a quiet walk on village paths, with farmhouses, kitchen gardens and fields of vegetables and mustard, and the city slowly falling away below.",
    "The last climb leads up through the forest to <strong>Tarebhir (1,830 m)</strong>, a hamlet on the edge of a line of cliffs. From the clifftop the north-eastern corner of the valley drops away at your feet, with Kathmandu spread out on one side and the Gokarna and Sundarijal hills on the other, and the Nagarkot ridge on the far rim. Lunch is at one of the farm restaurants that have made Tarebhir a favourite weekend outing for Kathmandu families, serving local food.",
    "After lunch the trail descends steeply through the forest and farmland to <strong>Jagdol (1,400 m)</strong> above Gokarna, where your vehicle meets you for the half-hour drive back to your hotel.",
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel for the drive to Budhanilkantha."],
    ["8:30 am", "The Sleeping Vishnu, then set off east along the foot of the hills."],
    ["10:30 am", "Climb through the forest to Tarebhir."],
    ["11:30 am", "The clifftop viewpoint at Tarebhir."],
    ["12:15 pm", "Lunch at a farm restaurant."],
    ["1:30 pm", "Descend to Jagdol."],
    ["2:45 pm", "Drive back to your hotel."],
    ["3:15 pm", "Back at your hotel."],
  ],
  overview: [
    "The Tarebhir Hill Day Hike walks from the Sleeping Vishnu of Budhanilkantha along the foot of Shivapuri to Tarebhir, a hamlet on a line of cliffs above the north-east of the Kathmandu Valley. The clifftop looks straight down over the city and the hills of Gokarna and Sundarijal to the Nagarkot ridge on the far rim.",
    "The route stays just outside the national park, so there is no permit to pay, and it is a gentle walk through village farmland until a final forest climb to the viewpoint. Lunch is at one of Tarebhir's farm restaurants, and a steep descent brings you down to Jagdol above Gokarna.",
  ],
  highlights: [
    ["Tarebhir's Cliffs", "A clifftop viewpoint with the north-east of the valley dropping away at your feet."],
    ["The Sleeping Vishnu", "Start at Budhanilkantha's great stone Vishnu lying on the cosmic serpent."],
    ["Village Farmland", "Quiet paths through the farms and hamlets along the foot of Shivapuri."],
    ["Farm Restaurant Lunch", "Local food at one of Tarebhir's family-run farm restaurants."],
    ["No Permit Needed", "The route runs just outside the national park, so there is no entry fee."],
  ],
  trail:
    "Village paths and farm tracks for the first half, gradually climbing; a steeper forest path up to the cliffs; and a steep descent with loose sections down to Jagdol. Shade is patchy on the farmland stretch and good in the forest. The descent is hard on the knees.",
  season:
    "Good all year apart from the wettest monsoon days. October to February has the clearest views from the cliffs. Tarebhir is busy with Kathmandu families on Saturdays and quiet on weekdays.",
  faqs: [
    {
      question: "Do we enter Shivapuri National Park?",
      answer: "No. The route runs along the foot of the hills just outside the park boundary, so no park fee is needed. The Shivapuri Peak and Nagi Gompa hikes go inside the park.",
    },
    {
      question: "Is Tarebhir busy?",
      answer: "On Saturdays, Nepal's weekly holiday, the clifftop and its restaurants fill up with Kathmandu families. On weekdays — including the Tuesday group departure — it is quiet.",
    },
  ],
  heroImage: P.valleyCity.id,
  gallery: [
    g(P.valleyCity, "Kathmandu spread across the valley floor, as it looks from the cliffs of Tarebhir."),
    g(P.terraces, C.terraces),
    g(P.cdHiker, C.cdHiker),
    g(P.cdForest, C.cdForest),
  ],
  similar: ["gokarna-to-tarebhir-day-hike", "nagi-gompa-day-hike", "kopan-monastery-day-hike", "shivapuri-peak-day-hike"],
  meta: {
    title: "Tarebhir Hill Day Hike from Budhanilkantha | Big Sky Treks",
    description: "Walk from Budhanilkantha along the foot of Shivapuri to the cliffs of Tarebhir, with a view over the valley and a farm-restaurant lunch. No park fee.",
    keywords: ["Tarebhir hike", "Tarebhir hiking", "Tarebhir day hike", "Tarebhir viewpoint", "Budhanilkantha to Tarebhir"],
  },
};

export const gokarnaTarebhir: DayHike = {
  title: "Gokarna to Tarebhir Day Hike",
  slug: "gokarna-to-tarebhir-day-hike",
  difficulty: "moderate",
  priceClass: "short",
  fees: [],
  departureDay: "wednesday",
  driveOut: { minutes: 30 },
  driveBack: { minutes: 30 },
  stops: [GOKARNA, JAGDOL, TAREBHIR, GOKARNA],
  high: 2,
  walkHours: [4, 4.5],
  dayTitle: `Drive to ${at(GOKARNA)}, Hike via ${at(JAGDOL)} to ${at(TAREBHIR)} and Back`,
  paras: [
    "After breakfast a half-hour drive north-east past Boudhanath brings you to <strong>Gokarna (1,340 m)</strong> on the bank of the Bagmati. The Gokarneshwar Mahadev temple is a pagoda of Shiva surrounded by an extraordinary collection of stone sculpture of gods and goddesses. Each year on Gokarna Aunsi, Nepal's Father's Day, thousands come here to honour fathers who have died; on other days it is a peaceful riverside temple where your guide explains the carvings.",
    "From the temple you walk north through the village and farmland to <strong>Jagdol (1,400 m)</strong>, at the foot of Shivapuri, where the climb begins. The trail rises through terraced fields and then steeply through the forest, with the valley opening out behind you at every bend.",
    "<strong>Tarebhir (1,830 m)</strong> sits on top of a line of cliffs. From the edge, Kathmandu and the north-east of the valley spread out below, from Boudhanath to the hills above Sundarijal and the Nagarkot ridge beyond. Lunch is at one of the family-run farm restaurants that serve local food on the hilltop.",
    "In the afternoon you walk back down through the forest and farmland to Gokarna, where your vehicle meets you for the drive back to your hotel by mid-afternoon.",
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel for the drive to Gokarna."],
    ["8:30 am", "The Gokarneshwar Mahadev temple and its sculpture."],
    ["9:15 am", "Walk through the farmland to Jagdol and begin the climb."],
    ["11:00 am", "Tarebhir and the clifftop viewpoint."],
    ["12:00 pm", "Lunch at a farm restaurant."],
    ["1:00 pm", "Walk back down to Gokarna."],
    ["2:45 pm", "Drive back to your hotel."],
    ["3:15 pm", "Back at your hotel."],
  ],
  overview: [
    "The Gokarna to Tarebhir Day Hike climbs from a riverside Shiva temple on the Bagmati to Tarebhir, a hamlet on the clifftops below Shivapuri with a view over the north-east of the Kathmandu Valley. It starts at the Gokarneshwar Mahadev temple, famous for its stone sculpture and its Father's Day festival, and climbs through farmland and forest to the cliff edge, where lunch is at a farm restaurant.",
    "It is a short half-day — about four hours on foot, with one steep climb and the same way down — close to the city, outside the national park and with no permit to buy. It suits anyone wanting a quick escape to the hills with a good view and a good meal.",
  ],
  highlights: [
    ["Gokarneshwar Mahadev", "A riverside pagoda of Shiva surrounded by fine stone sculpture."],
    ["The Clifftop at Tarebhir", "A view over Kathmandu and the north-east of the valley from the edge of the cliffs."],
    ["Village and Forest", "A climb through terraced farmland and forest at the foot of Shivapuri."],
    ["Farm Restaurant Lunch", "Local food on the hilltop at one of Tarebhir's family-run restaurants."],
    ["Close to the City", "Only half an hour from Thamel, and back at your hotel by mid-afternoon."],
  ],
  trail:
    "Flat village lanes to Jagdol, then a steep climb on forest paths and farm trails to the clifftop, and the same way down. The forest gives good shade on the climb. The descent is steep and can be loose and slippery after rain, so walking poles help.",
  season:
    "Good all year apart from the heaviest monsoon days; October to February has the clearest view. Gokarna Aunsi, the Father's Day festival at the temple, falls in August or September.",
  faqs: [
    {
      question: "How is this different from the Tarebhir Hill Day Hike?",
      answer: "Both reach the same clifftop. This hike is a shorter loop from the Gokarna temple, climbing straight up from Jagdol; the Tarebhir Hill Day Hike starts at Budhanilkantha's Sleeping Vishnu and walks along the foot of Shivapuri before climbing to the cliffs.",
    },
    {
      question: "Can we add Kopan Monastery?",
      answer: "Yes — Kopan is on the hill just west of Gokarna. Ask us to start from Boudhanath, walk over the hill via Kopan to Gokarna and then climb to Tarebhir, which makes a full day.",
    },
  ],
  heroImage: P.cdHiker.id,
  gallery: [
    g(P.cdHiker, C.cdHiker),
    g(P.valleyCity, "Kathmandu spread across the valley floor, as it looks from the cliffs of Tarebhir."),
    g(P.shrineMan, C.shrineMan),
    g(P.terraces, C.terraces),
  ],
  similar: ["tarebhir-hill-day-hike", "kopan-monastery-day-hike", "sundarijal-to-mulkharka-village-day-hike", "nagi-gompa-day-hike"],
  meta: {
    title: "Gokarna to Tarebhir Day Hike from Kathmandu | Big Sky Treks",
    description: "Hike from the Gokarneshwar Mahadev temple on the Bagmati up through farmland and forest to the cliffs of Tarebhir, with lunch and a view over the valley.",
    keywords: ["Gokarna to Tarebhir hike", "Gokarna hike", "Tarebhir hike", "Gokarneshwar temple", "Jagdol Tarebhir hike"],
  },
};

export const kopan: DayHike = {
  title: "Kopan Monastery Day Hike",
  slug: "kopan-monastery-day-hike",
  difficulty: "easy",
  priceClass: "short",
  fees: [BOUDHA_FEE],
  departureDay: "monday",
  driveOut: { minutes: 20 },
  driveBack: { minutes: 30 },
  stops: [BOUDHANATH, KOPAN_NUNNERY, KOPAN, GOKARNA],
  high: 2,
  walkHours: [2.5, 3],
  dayTitle: `Drive to ${at(BOUDHANATH)}, Hike via Kopan Nunnery to ${at(KOPAN)} and On to ${at(GOKARNA)}`,
  paras: [
    "A short drive brings you to <strong>Boudhanath (1,340 m)</strong> in the early morning, when the great stupa is at its most alive: Tibetan pilgrims walking the kora clockwise around the dome, spinning prayer wheels and prostrating, monks in maroon robes and the smell of juniper smoke. Your guide walks the circuit with you and explains the stupa, one of the largest in the world and a UNESCO World Heritage monument, before you set off north out of the lanes of Boudha.",
    "The trail climbs gently through the neighbourhood of Kapan and onto the hill, first to the <strong>Kopan Nunnery</strong>, Khachoe Ghakyil Ling, home to several hundred Tibetan Buddhist nuns, and then up to <strong>Kopan Monastery (1,440 m)</strong> on the hilltop. Founded in 1969 by Lama Thubten Yeshe and Lama Zopa Rinpoche, Kopan became one of the first places in Asia to teach Buddhism to Western students, and its month-long November meditation course has run since 1971. When the monastery is open to day visitors you can walk through its gardens of stupas and prayer wheels and look into the main prayer hall.",
    "From Kopan the walk continues east along the ridge, through pine trees and small farms, with views north to the forested wall of Shivapuri and south over the valley, and then drops down to <strong>Gokarna (1,340 m)</strong> on the Bagmati. Here the Gokarneshwar Mahadev temple of Shiva stands among fine stone sculpture beside the river.",
    "Lunch is near the Gokarna temple, and your vehicle drives you back to your hotel in the early afternoon.",
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel for the short drive to Boudhanath."],
    ["8:20 am", "Walk the kora around Boudhanath with the morning pilgrims."],
    ["9:15 am", "Walk up through Kapan to the Kopan Nunnery."],
    ["10:00 am", "Kopan Monastery and its gardens."],
    ["11:00 am", "The ridge walk east and down to Gokarna."],
    ["12:00 pm", "Gokarneshwar Mahadev temple; lunch nearby."],
    ["1:00 pm", "Drive back to your hotel."],
    ["1:30 pm", "Back at your hotel."],
  ],
  overview: [
    "The Kopan Monastery Day Hike is a gentle walk from the great stupa of Boudhanath up to Kopan, the hilltop monastery north of Boudha that has taught Buddhism to visitors from all over the world since 1969. You walk the morning kora with the pilgrims at Boudha, climb through the Kapan neighbourhood to the Kopan nunnery and monastery, and follow the ridge east to the riverside Shiva temple of Gokarna.",
    "It is an easy half-day on lanes and village paths, with less than 200 m of climbing, and it suits anyone interested in Tibetan Buddhism, families and those wanting a gentle first walk in Nepal. You are back at your hotel by early afternoon.",
  ],
  highlights: [
    ["Boudhanath at Dawn", "The morning kora around one of the world's largest stupas, among Tibetan pilgrims and monks."],
    ["Kopan Monastery", "The hilltop monastery that has taught Buddhism to the world since 1969, with gardens of stupas and prayer wheels."],
    ["Kopan Nunnery", "Khachoe Ghakyil Ling, home to several hundred Tibetan Buddhist nuns."],
    ["Ridge Walk", "Pine trees and small farms between Kopan and Gokarna, with Shivapuri to the north."],
    ["Gokarna", "A riverside Shiva temple on the Bagmati, surrounded by fine stone sculpture."],
  ],
  trail:
    "City lanes out of Boudha, then a quiet road and village paths up the hill, a ridge path through trees and a short descent to Gokarna. Gentle all the way, with little shade on the lower lanes.",
  season:
    "Good all year. October to March is the most comfortable for walking. Kopan sometimes closes to day visitors during its November meditation course and major ceremonies; when it does, you see the grounds from the gate and spend longer at the nunnery and at Boudha.",
  faqs: [
    {
      question: "Is Kopan Monastery open to visitors?",
      answer: "Usually, during the day — but it closes to day visitors for some courses, retreats and ceremonies, especially in November. We check the day before and adjust the walk if needed. Dress modestly and keep your voice low in the monastery grounds.",
    },
    {
      question: "Can I join a meditation session at Kopan?",
      answer: "Kopan runs short courses and occasional drop-in teachings, which you book directly with the monastery. We are happy to plan the walk around a session if you have booked one.",
    },
  ],
  heroImage: P.boudhaEvening.id,
  gallery: [
    g(P.boudhaEvening, "Boudhanath Stupa under the evening sky, where the walk to Kopan begins."),
    g(P.boudhaWheel, "The golden Dharma wheel and deer in front of Boudhanath Stupa."),
    g(P.boudhaLit, "Boudhanath, one of the largest stupas in the world, lit up at dusk."),
    g(P.whiteStupa, C.whiteStupa),
    g(P.flagsHillside, C.flagsHillside),
  ],
  similar: ["gokarna-to-tarebhir-day-hike", "nagi-gompa-day-hike", "white-gumba-seto-gumba-day-hike", "dhulikhel-to-namobuddha-day-hike"],
  meta: {
    title: "Kopan Monastery Day Hike from Boudhanath | Big Sky Treks",
    description: "Walk the morning kora at Boudhanath, then hike up to Kopan Monastery and its nunnery and along the ridge to the Gokarna temple. An easy guided half-day.",
    keywords: ["Kopan Monastery hike", "Kopan Monastery visit", "Boudhanath to Kopan walk", "Kopan Gokarna hike", "Kopan day trip"],
  },
};

export const NORTH: DayHike[] = [shivapuri, sundarijalChisapani, sundarijalMulkharka, sundarijalBaghdwar, nagiGompa, tarebhir, gokarnaTarebhir, kopan];
