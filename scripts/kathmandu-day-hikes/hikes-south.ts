import { at } from "../new-treks/types";
import { C, g, P } from "./photos";
import {
  CHAPAKHARKA,
  GHYAMPE_DANDA,
  GODAWARI,
  GODAWARI_KUNDA,
  LAKURI_BHANJYANG,
  LAMATAR,
  LUBHU,
  RANIKOT,
  RANIKOT_VIEWPOINT,
  SURYABINAYAK,
} from "./places";
import type { DayHike } from "./types";

/**
 * The south-eastern rim between Bhaktapur and Lalitpur: the forest ridge of
 * Suryabinayak, Ranikot and Lakuri Bhanjyang, and Godawari at the foot of
 * Phulchowki. The Phulchowki summit hike is the existing Phulchoki Hill Day
 * Hike page and is not generated here.
 */

const GARDEN_FEE = { item: "the National Botanical Garden entry ticket", usd: 4 };
/** The Pilot Baba Ashram above Suryabinayak, on the forest trail up to Ghyampe Danda. */
const PILOT_BABA = { lat: 27.64052, lng: 85.42253 };

const SURYABINAYAK_PARA =
  "A 45-minute drive east brings you to the edge of Bhaktapur and the start of the forest at <strong>Suryabinayak (1,410 m)</strong>. A long stone stairway climbs through the trees to the temple of Suryabinayak, one of the four great Ganesh shrines of the Kathmandu Valley, where families come to make offerings to the elephant-headed god of beginnings.";

export const suryabinayakRanikot: DayHike = {
  title: "Suryabinayak to Ranikot Day Hike",
  slug: "suryabinayak-to-ranikot-day-hike",
  difficulty: "moderate",
  priceClass: "short",
  fees: [],
  departureDay: "thursday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 45 },
  stops: [SURYABINAYAK, GHYAMPE_DANDA, RANIKOT_VIEWPOINT, RANIKOT, SURYABINAYAK],
  nudges: [{ after: 0, ...PILOT_BABA }],
  high: 2,
  walkHours: [4, 4.5],
  dayTitle: `Drive to ${at(SURYABINAYAK)}, Hike via ${at(GHYAMPE_DANDA)} to ${at(RANIKOT)} and Back`,
  paras: [
    `After breakfast you leave the city for the south-eastern rim. ${SURYABINAYAK_PARA}`,
    "Above the temple the trail climbs south through pine forest past the Pilot Baba Ashram, a quiet Hindu retreat in the woods, to <strong>Ghyampe Danda (1,715 m)</strong>, a ridge-top viewpoint where the whole valley opens out: Bhaktapur's rooftops below, Kathmandu beyond, and on clear days the Himalaya along the northern horizon from Langtang to the Jugal Himal.",
    "The ridge continues south through forest and small farms to the <strong>Ranikot Viewpoint (1,995 m)</strong> on the fort hill above the village, the top of the ridge between Bhaktapur and Lalitpur, with views to the snow peaks in the north and the forested Mahabharat hills to the south. Lunch is at a tea house in <strong>Ranikot (1,945 m)</strong>, a hilltop farming village of terraces and haystacks.",
    "After lunch you walk back down by a different trail through the forest and farmland to Suryabinayak, where your vehicle meets you for the drive back to your hotel by mid-afternoon.",
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel for the drive to Suryabinayak."],
    ["8:45 am", "Climb the stone stairway to the Suryabinayak temple."],
    ["9:30 am", "Forest trail past the Pilot Baba Ashram to Ghyampe Danda."],
    ["11:00 am", "The Ranikot Viewpoint on the fort hill."],
    ["11:45 am", "Lunch in Ranikot village."],
    ["12:45 pm", "Walk back down by a different trail to Suryabinayak."],
    ["2:30 pm", "Drive back to your hotel."],
    ["3:15 pm", "Back at your hotel."],
  ],
  overview: [
    "The Suryabinayak to Ranikot Day Hike climbs from one of the Kathmandu Valley's four great Ganesh temples, in the forest just south of Bhaktapur, along a wooded ridge to Ranikot, a hilltop village with a view over the whole valley to the Himalaya. On the way you pass the Pilot Baba Ashram and the viewpoint of Ghyampe Danda, and you return by a different trail through the forest.",
    "It is a half-day of about four hours on foot with one steady climb, close to the city, and a favourite with Kathmandu's own walkers. It suits anyone reasonably fit, and combines well with an afternoon in Bhaktapur.",
  ],
  highlights: [
    ["Suryabinayak Temple", "One of the valley's four great Ganesh shrines, reached by a stone stairway through the forest."],
    ["Ghyampe Danda", "A ridge-top viewpoint over Bhaktapur and Kathmandu to the Himalaya on clear days."],
    ["Ranikot Viewpoint", "The fort hill at the top of the ridge between Bhaktapur and Lalitpur."],
    ["Ranikot Village", "Lunch at a tea house in a hilltop farming village of terraces and haystacks."],
    ["A Loop", "Up one trail and down another, without retracing your steps."],
  ],
  trail:
    "A stone stairway to the temple, then forest paths and farm tracks climbing steadily to the ridge, and a different forest path back down. Shaded most of the way. Busy with local walkers on Saturdays, quiet on weekdays.",
  season:
    "Good all year apart from the heaviest monsoon days. October to February gives the clearest views from Ghyampe Danda and Ranikot; March and April are warm, with haze by midday.",
  faqs: [
    {
      question: "Can we visit Bhaktapur afterwards?",
      answer: "Yes — Suryabinayak is on the edge of Bhaktapur. Ask us to add an afternoon in Bhaktapur's squares with your guide; the Durbar Square entry ticket is then extra.",
    },
    {
      question: "How is this different from the Ranikot Village Day Hike?",
      answer: "This hike is a loop back to Suryabinayak. The Ranikot Village Day Hike follows the same trail up but carries on along the ridge past Lakuri Bhanjyang and down to Lamatar on the Lalitpur side, making a longer, one-way day.",
    },
  ],
  heroImage: P.cdHiker.id,
  gallery: [
    g(P.cdHiker, C.cdHiker),
    g(P.bhaktapurSquare, "Bhaktapur Durbar Square, just below the forest of Suryabinayak."),
    g(P.terraces, C.terraces),
    g(P.cdForest, C.cdForest),
  ],
  similar: ["ranikot-village-day-hike", "lakuri-bhanjyang-ridge-day-hike", "nagarkot-to-bhaktapur-day-hike", "godawari-botanical-garden-and-phulchowki-forest-day-hike"],
  meta: {
    title: "Suryabinayak to Ranikot Day Hike from Kathmandu | Big Sky Treks",
    description: "Climb from the Suryabinayak Ganesh temple near Bhaktapur along a forest ridge to Ranikot, with views over the valley to the Himalaya. A guided half-day.",
    keywords: ["Suryabinayak hike", "Ranikot hike", "Suryabinayak to Ranikot", "Ghyampe Danda hike", "Bhaktapur hiking"],
  },
};

export const ranikotVillage: DayHike = {
  title: "Ranikot Village Day Hike",
  slug: "ranikot-village-day-hike",
  difficulty: "moderate",
  priceClass: "standard",
  fees: [],
  departureDay: "monday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 40 },
  stops: [SURYABINAYAK, GHYAMPE_DANDA, RANIKOT_VIEWPOINT, LAKURI_BHANJYANG, LAMATAR],
  nudges: [{ after: 0, ...PILOT_BABA }],
  high: 2,
  walkHours: [5, 5.5],
  dayTitle: `Drive to ${at(SURYABINAYAK)}, Hike via ${at(GHYAMPE_DANDA)} and Ranikot to ${at(LAKURI_BHANJYANG)} and Down to ${at(LAMATAR)}`,
  paras: [
    `After breakfast you drive east to the edge of Bhaktapur. ${SURYABINAYAK_PARA}`,
    "Above the temple the trail climbs south through pine forest past the Pilot Baba Ashram to <strong>Ghyampe Danda (1,715 m)</strong>, a viewpoint over Bhaktapur and the valley, and on through forest and farmland to Ranikot. On the fort hill above the village, the <strong>Ranikot Viewpoint (1,995 m)</strong> looks north to the Himalaya and south over the forested Mahabharat hills. You spend time in Ranikot itself, a hilltop farming village of terraces, haystacks and buffalo sheds, with lunch at a village tea house and a chance to see how the families farm the ridge.",
    "After lunch the trail follows the crest of the ridge west through forest to <strong>Lakuri Bhanjyang (1,960 m)</strong>, a pass and viewpoint where the road from Lalitpur crosses the rim towards Panauti, with tea shops and a wide view back over the valley.",
    "From Lakuri Bhanjyang a forest trail drops steeply down the western side of the ridge to <strong>Lamatar (1,410 m)</strong>, a village on the Lalitpur side of the hills, where your vehicle meets you for the drive back to your hotel.",
  ],
  schedule: [
    ["7:45 am", "Pick-up from your hotel for the drive to Suryabinayak."],
    ["8:30 am", "Climb the stone stairway to the Suryabinayak temple."],
    ["9:15 am", "Forest trail past the Pilot Baba Ashram to Ghyampe Danda."],
    ["10:45 am", "The Ranikot Viewpoint and the village."],
    ["11:30 am", "Lunch at a village tea house in Ranikot."],
    ["12:30 pm", "Ridge walk to Lakuri Bhanjyang."],
    ["1:45 pm", "Descend through the forest to Lamatar."],
    ["3:00 pm", "Drive back to your hotel."],
    ["3:45 pm", "Back at your hotel."],
  ],
  overview: [
    "The Ranikot Village Day Hike crosses the forested ridge on the south-eastern rim of the Kathmandu Valley from the Suryabinayak temple near Bhaktapur, by way of the hilltop farming village of Ranikot, to Lakuri Bhanjyang and down to Lamatar on the Lalitpur side. The centre of the day is Ranikot — its terraces, fort-hill viewpoint and a village lunch — with views over the valley to the Himalaya from the ridge.",
    "At five to five and a half hours on foot, with a steady climb at the start and a steep descent at the end, it is a full but manageable day for regular walkers, and a one-way route, so you see a new stretch of the hills all day.",
  ],
  highlights: [
    ["Ranikot Village", "A hilltop farming village of terraces and haystacks, with lunch at a village tea house."],
    ["Ranikot Viewpoint", "The fort hill above the village, looking north to the Himalaya and south to the Mahabharat hills."],
    ["Suryabinayak Temple", "One of the valley's four great Ganesh shrines, at the start of the forest trail."],
    ["Ridge Walk to Lakuri Bhanjyang", "Along the forested crest of the rim to the pass where the road crosses to Panauti."],
    ["Across the Hills", "A one-way traverse from the Bhaktapur side of the ridge to the Lalitpur side."],
  ],
  trail:
    "A stone stairway, then forest paths and farm tracks climbing steadily to the ridge, an easy ridge walk to Lakuri Bhanjyang and a steep, sometimes loose forest descent to Lamatar. Shaded for most of the day. Walking poles help on the descent.",
  season:
    "Good all year apart from the heaviest monsoon days; October to February has the clearest views from the ridge. In the monsoon the descent to Lamatar is slippery, and we may come down by the road from Lakuri Bhanjyang instead.",
  faqs: [
    {
      question: "Can we stay overnight in Ranikot?",
      answer: "There is limited homestay accommodation on the ridge. Ask us, and we can arrange a night in Ranikot or at Lakuri Bhanjyang and carry on to Panauti the next day.",
    },
    {
      question: "Is this the same as the Suryabinayak to Ranikot Day Hike?",
      answer: "They share the climb from Suryabinayak to Ranikot. That hike then loops back to Suryabinayak, while this one spends longer in the village and continues along the ridge to Lakuri Bhanjyang and down to Lamatar.",
    },
  ],
  heroImage: P.terraces.id,
  gallery: [
    g(P.terraces, "Terraced fields and farmhouses, like the village of Ranikot on its ridge."),
    g(P.cdHiker, C.cdHiker),
    g(P.hillTrail, C.hillTrail),
    g(P.rimTown, C.rimTown),
  ],
  similar: ["suryabinayak-to-ranikot-day-hike", "lakuri-bhanjyang-ridge-day-hike", "panauti-to-balthali-village-day-hike", "godawari-botanical-garden-and-phulchowki-forest-day-hike"],
  meta: {
    title: "Ranikot Village Day Hike from Kathmandu | Big Sky Treks",
    description: "Hike from Suryabinayak near Bhaktapur to the hilltop village of Ranikot for lunch, then along the ridge to Lakuri Bhanjyang and down to Lamatar.",
    keywords: ["Ranikot village hike", "Ranikot hike", "Ranikot day hike", "Ranikot Lakuri Bhanjyang", "Ranikot from Kathmandu"],
  },
};

export const lakuri: DayHike = {
  title: "Lakuri Bhanjyang Ridge Day Hike",
  slug: "lakuri-bhanjyang-ridge-day-hike",
  difficulty: "moderate",
  priceClass: "standard",
  fees: [],
  departureDay: "sunday",
  driveOut: { minutes: 40 },
  driveBack: { minutes: 50 },
  stops: [LUBHU, LAKURI_BHANJYANG, CHAPAKHARKA, GODAWARI],
  high: 2,
  walkHours: [5.5, 6],
  dayTitle: `Drive to ${at(LUBHU)}, Hike to ${at(LAKURI_BHANJYANG)} and Along the Ridge via ${at(CHAPAKHARKA)} to ${at(GODAWARI)}`,
  paras: [
    "After an early breakfast you drive south-east across Lalitpur to <strong>Lubhu (1,350 m)</strong>, about 40 minutes, a Newar town of handloom weavers at the foot of the hills. Your guide takes you past houses where the clack of wooden looms comes from open doorways, and the old Mahalaxmi temple in the town square, before the climb begins.",
    "The trail climbs south-east through farmland and then forest, steeply in places, for about two and a half hours to <strong>Lakuri Bhanjyang (1,960 m)</strong>, the pass on the rim where the road from Lalitpur crosses to Panauti. From the viewpoint the whole valley lies to the north, with the Himalaya beyond on clear days, and to the south the forested Mahabharat hills roll away towards the plains. Tea shops here make a good place for a break.",
    "From the pass the trail follows the ridge south-west through the forest on the shoulder of Phulchowki, climbing gently to the clearing of <strong>Chapakharka (2,085 m)</strong>, the high point of the day, where herders once grazed their animals. Lunch is a packed meal in the clearing, among oak and rhododendron, with birdsong all around — the forests of Phulchowki are among the richest bird habitats in Nepal.",
    "The descent drops steeply west through the forest to <strong>Godawari (1,520 m)</strong> at the foot of Phulchowki, beside the National Botanical Garden, where your vehicle meets you for the drive back to your hotel.",
  ],
  schedule: [
    ["7:30 am", "Pick-up from your hotel for the drive to Lubhu."],
    ["8:10 am", "Walk through Lubhu's weavers' lanes."],
    ["8:45 am", "Start the climb through farmland and forest."],
    ["11:15 am", "Lakuri Bhanjyang: tea and the view."],
    ["12:45 pm", "Packed lunch at Chapakharka."],
    ["1:30 pm", "Descend through the forest to Godawari."],
    ["3:00 pm", "Drive back to your hotel."],
    ["3:50 pm", "Back at your hotel."],
  ],
  overview: [
    "The Lakuri Bhanjyang Ridge Day Hike climbs from the weavers' town of Lubhu to Lakuri Bhanjyang, the pass on the south-eastern rim of the Kathmandu Valley, then follows the forested ridge onto the shoulder of Phulchowki before descending to Godawari. From the pass you look north over the whole valley to the Himalaya and south over the Mahabharat hills towards the plains — both sides of the rim in one view.",
    "It is a full day — five and a half to six hours on foot, with one long climb and one steep descent — and one of the quieter hikes near the city, with long stretches in the oak and rhododendron forest of Phulchowki, a famous place for birds.",
  ],
  highlights: [
    ["Lubhu's Weavers", "A Newar town at the foot of the hills, with handlooms clacking in open doorways."],
    ["Lakuri Bhanjyang", "The pass on the south-eastern rim, looking north to the Himalaya and south to the Mahabharat hills."],
    ["Phulchowki Forest", "Oak and rhododendron forest on the shoulder of the valley's highest hill, rich in birds."],
    ["Chapakharka", "A forest clearing at 2,085 m, the high point of the ridge walk."],
    ["Godawari", "Finish at the foot of Phulchowki beside the National Botanical Garden."],
  ],
  trail:
    "Village lanes, then a long climb on farm tracks and forest paths to Lakuri Bhanjyang, steep in places; a gentle forest ridge path to Chapakharka; and a steep forest descent to Godawari. Shaded for most of the day after the first hour. The descent is slippery after rain.",
  season:
    "October to April is the best time. October to February has the clearest views from Lakuri Bhanjyang; March and April bring the rhododendrons into flower in the forest, and the spring birding is at its best. The monsoon makes the forest descent muddy.",
  faqs: [
    {
      question: "Is this a good hike for birdwatching?",
      answer: "Yes — the forest between Lakuri Bhanjyang and Godawari is part of the Phulchowki bird area, one of the best in Nepal. Bring binoculars and tell us if you would like a birding guide.",
    },
    {
      question: "Can we include the Godawari Botanical Garden?",
      answer: "The walk finishes beside the garden, so with an extra hour you can visit it on the way home; the garden ticket is then extra. Or see the Godawari Botanical Garden and Phulchowki Forest Day Hike.",
    },
  ],
  heroImage: P.rhododendronForest.id,
  gallery: [
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.phulchokiBird, "A small songbird in the Phulchowki forest, one of the best birdwatching areas near Kathmandu."),
    g(P.terraces, C.terraces),
    g(P.cdForest, C.cdForest),
    g(P.valleyCity, C.valleyCity),
  ],
  similar: ["godawari-botanical-garden-and-phulchowki-forest-day-hike", "phulchoki-hill-day-hike", "ranikot-village-day-hike", "suryabinayak-to-ranikot-day-hike"],
  meta: {
    title: "Lakuri Bhanjyang Ridge Day Hike from Kathmandu | Big Sky Treks",
    description: "Climb from Lubhu to Lakuri Bhanjyang on the valley rim, then walk the forested ridge of Phulchowki down to Godawari. A full guided day hike.",
    keywords: ["Lakuri Bhanjyang hike", "Lakuri Bhanjyang", "Lubhu to Lakuri Bhanjyang", "Lakuri Bhanjyang Godawari hike", "Lakuri Bhanjyang day hike"],
  },
};

export const godawari: DayHike = {
  title: "Godawari Botanical Garden and Phulchowki Forest Day Hike",
  slug: "godawari-botanical-garden-and-phulchowki-forest-day-hike",
  difficulty: "moderate",
  priceClass: "standard",
  fees: [GARDEN_FEE],
  departureDay: "friday",
  driveOut: { minutes: 50 },
  driveBack: { minutes: 50 },
  stops: [GODAWARI, GODAWARI_KUNDA, CHAPAKHARKA, GODAWARI],
  high: 2,
  walkHours: [3.5, 4],
  dayTitle: `Drive to ${at(GODAWARI)}, Visit the Botanical Garden and Hike the Phulchowki Forest to ${at(CHAPAKHARKA)} and Back`,
  paras: [
    "After breakfast you drive south-east through Lalitpur to <strong>Godawari (1,520 m)</strong>, at the foot of Phulchowki in the far corner of the valley, about 50 minutes. The morning starts in the National Botanical Garden, opened in 1962 on the lower slopes of the hill: lawns, ponds and streams shaded by great trees, glasshouses of orchids and other tender plants, and a garden of the medicinal plants used in Nepal's traditional medicine. Early in the day the garden is quiet and full of birds.",
    "A short walk away is <strong>Godawari Kunda (1,530 m)</strong>, a sacred spring-fed pool where, once every twelve years, a great fair draws pilgrims from all over Nepal and India. From here the trail heads into the Phulchowki forest and begins to climb.",
    "The path climbs steadily east through some of the richest forest in the valley — chestnut, oak and laurel lower down, rhododendron higher up — with more than 200 kinds of birds recorded on the hill. Your guide watches and listens for laughingthrushes, sunbirds and woodpeckers as you go. After about two hours you reach the clearing of <strong>Chapakharka (2,085 m)</strong> on the shoulder of Phulchowki, for a packed lunch among the trees with glimpses back over the valley.",
    "The descent follows a forest trail back down to Godawari, where your vehicle meets you for the drive back to your hotel in the afternoon.",
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel for the drive to Godawari."],
    ["8:50 am", "The National Botanical Garden, while the morning is quiet."],
    ["10:15 am", "Godawari Kunda, then into the Phulchowki forest."],
    ["12:15 pm", "Packed lunch at the Chapakharka clearing."],
    ["1:00 pm", "Descend through the forest to Godawari."],
    ["2:30 pm", "Drive back to your hotel."],
    ["3:20 pm", "Back at your hotel."],
  ],
  overview: [
    "The Godawari Botanical Garden and Phulchowki Forest Day Hike combines Nepal's National Botanical Garden with a walk into the forest of Phulchowki, the highest hill on the Kathmandu Valley rim and one of the best places for birds in Nepal. You spend the quiet early morning among the garden's lawns, glasshouses and medicinal plants, visit the sacred pool of Godawari Kunda, then climb through chestnut, oak and rhododendron to a forest clearing on the shoulder of the hill.",
    "It is a gentler alternative to the full Phulchoki Hill Day Hike, with about 600 m of climbing and the summit left out, and it suits nature lovers, birdwatchers, families with older children and anyone who prefers forest to viewpoints.",
  ],
  highlights: [
    ["National Botanical Garden", "Lawns, ponds, glasshouses and a medicinal-plant garden on the lower slopes of Phulchowki."],
    ["Godawari Kunda", "The sacred spring-fed pool of the great twelve-yearly Godawari fair."],
    ["Phulchowki Forest", "Chestnut, oak and rhododendron forest on the valley's highest hill."],
    ["Birdwatching", "More than 200 kinds of birds have been recorded on Phulchowki — bring binoculars."],
    ["A Gentler Day", "About 600 m of climbing, without the long haul to the summit."],
  ],
  trail:
    "Level garden paths in the morning, then a steady climb on forest trails to Chapakharka and a forest descent back to Godawari. Shaded almost all the way. The forest trails are muddy and slippery in the monsoon.",
  season:
    "Good all year. Spring, from March to May, is best for birds and for the rhododendrons in flower; October to February is dry and cool, with winter visitors among the birds. In the monsoon the garden is lush and the forest walk muddy, with leeches.",
  faqs: [
    {
      question: "Do we climb to the summit of Phulchowki?",
      answer: "Not on this hike, which turns round at Chapakharka on the shoulder of the hill. For the summit and its Himalayan view, see the Phulchoki Hill Day Hike.",
    },
    {
      question: "Can you arrange a specialist bird guide?",
      answer: "Yes. Tell us when you book and we can bring a specialist birding guide with a spotting scope, at an extra cost, and start earlier for the best of the morning activity.",
    },
  ],
  addons: [
    { title: "Specialist Birding Guide", description: "A birding specialist with a spotting scope and field guide for the Phulchowki forest, with an earlier start.", unit: "group", pricePerUnit: 45 },
  ],
  heroImage: P.phulchokiBird.id,
  gallery: [
    g(P.phulchokiBird, "A small songbird in the Phulchowki forest, one of the best birdwatching areas near Kathmandu."),
    g(P.phulchokiRoad, "The tall forest on the lower slopes of Phulchowki."),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.phulchokiFlags, "Prayer flags on the summit of Phulchowki, high above the forest walk, with the Himalaya on the horizon."),
  ],
  similar: ["phulchoki-hill-day-hike", "lakuri-bhanjyang-ridge-day-hike", "suryabinayak-to-ranikot-day-hike", "champadevi-hill-day-hike"],
  meta: {
    title: "Godawari Botanical Garden and Phulchowki Forest Hike | Big Sky Treks",
    description: "Visit the National Botanical Garden at Godawari, then hike into the Phulchowki forest, one of Nepal's best bird areas, to Chapakharka. Guided day hike.",
    keywords: ["Godawari Botanical Garden", "Godawari hike", "Phulchowki forest hike", "Godawari Phulchowki", "Kathmandu birdwatching hike"],
  },
};

export const SOUTH: DayHike[] = [ranikotVillage, lakuri, suryabinayakRanikot, godawari];
