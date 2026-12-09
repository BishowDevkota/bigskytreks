/**
 * "One Night Two Days Hike Around Pokhara", part A: the four hikes on the
 * Australian Camp, Dhampus, Astam and Panchase ridges. See ./two-day-hikes.ts. Routes are traced by multi-day-hikes/build-routes.mts.
 *
 * Untraced legs (the map shows the dashed estimate): Kande–Australian Camp,
 * whose trail is not connected on OpenStreetMap; Tangting–Krapu Danda, which
 * is not mapped at all (the Krapu pin is approximate); and Hile Kharka–Khumai
 * Danda, mapped only in part. Their figures come from published route
 * descriptions.
 *
 * The list has two pairs that walk the same ground in opposite directions
 * (Australian Camp – Dhampus and Dhampus – Australian Camp; and the Sarangkot
 * ridge, here east to west as a day hike and west to east overnight); each
 * spends its night in a different place.
 */
import type { Leg, MultiDayHike, Stay } from "../multi-day-hikes/types";
import { at } from "../new-treks/types";
import { POKHARA } from "../shared/base-city";
import { ACAP_FEE } from "./day-hikes";
import { C, g, P } from "./photos";
import {
  ASTAM,
  AUSTRALIAN_CAMP,
  BHADAURE,
  DHAMPUS,
  HEMJA_SETI,
  HYANGJAKOT,
  KANDE,
  PANCHASE,
  PANCHASE_BHANJYANG,
  PHEDI,
} from "./places";

export const lodge = (place: Stay["place"], name: string, description: string): Stay => ({ place, name, description, class: "lodge" });

// ── Shared legs ─────────────────────────────────────────────────────────────

/** Kande up to Australian Camp; not connected on OpenStreetMap, so estimated. */
const KANDE_TO_AUSTRALIAN_CAMP: Leg = {
  title: `Drive to ${at(KANDE)} and Hike up through the Forest to ${at(AUSTRALIAN_CAMP)}`,
  stops: [KANDE, AUSTRALIAN_CAMP],
  untraced: { km: 1.6, ascentM: 300, descentM: 20 },
  high: 1,
  walkHours: [1, 1.5],
  paras: [
    "Pick-up from your hotel at 10 am and an hour's drive west of Pokhara on the Baglung highway, over the ridge at Naudanda, to <strong>Kande (1,770 m)</strong>, a roadside village where the trail leaves the road. After your guide shows the Annapurna Conservation Area permit at the checkpoint, you climb on stone steps through oak and rhododendron forest, red with flowers in March and April, for an hour or so.",
    "The trail comes out on the ridge at <strong>Australian Camp (2,060 m)</strong>, a broad, grassy meadow with a handful of lodges, and one of the finest close views in the Annapurna foothills: Annapurna South, Hiunchuli and Machhapuchhre straight ahead across the valley, with the Annapurnas and Lamjung Himal stretching away to the east. After lunch the afternoon is yours, to rest on the meadow, walk a little way along the ridge towards Pothana, or watch the clouds come and go on the mountains.",
    "As the sun sets the snow peaks turn pink and gold above the darkening valleys, and the lights of the villages come on below. Dinner is dal bhat or a simple lodge menu in the dining room, and the night is quiet and cool, with a sky full of stars.",
  ],
  schedule: [
    ["10:00 am", "Pick-up from your hotel and drive to Kande."],
    ["11:00 am", "Climb through the forest to Australian Camp."],
    ["12:15 pm", "Arrive at Australian Camp; lunch at the lodge."],
    ["2:00 pm", "A free afternoon on the meadow, or a short walk along the ridge."],
    ["5:30 pm", "Sunset on Annapurna South and Machhapuchhre."],
    ["7:00 pm", "Dinner at the lodge."],
  ],
};

// ── Australian Camp – Dhampus Hike ──────────────────────────────────────────

const australianCampDhampus: MultiDayHike = {
  base: POKHARA,
  title: "Australian Camp – Dhampus Hike",
  slug: "australian-camp-dhampus-hike",
  difficulty: "easy",
  stays: [lodge(AUSTRALIAN_CAMP, "Lodge at Australian Camp", "A night in a simple lodge on the meadow at Australian Camp, in a twin room with blankets, facing Annapurna South and Machhapuchhre.")],
  fees: [ACAP_FEE],
  departureDay: "saturday",
  driveOut: { minutes: 60, note: "on the Baglung highway" },
  driveBack: { minutes: 45 },
  days: [
    KANDE_TO_AUSTRALIAN_CAMP,
    {
      title: `Sunrise at ${at(AUSTRALIAN_CAMP)}, Walk the Ridge to ${at(DHAMPUS)} and Down to ${at(PHEDI)}`,
      stops: [AUSTRALIAN_CAMP, DHAMPUS, PHEDI],
      high: 0,
      walkHours: [2.5, 3.5],
      paras: [
        "Wake before dawn for sunrise from the meadow, when the first light catches the summit of Machhapuchhre and then spreads along the whole range, from Annapurna South and Hiunchuli to the Annapurnas and Lamjung Himal, while the valleys below are still dark and often filled with cloud. After breakfast at the lodge you set off east along the ridge.",
        "The trail runs gently down through forest and farmland for about an hour and a half to <strong>Dhampus (1,650 m)</strong>, a large Gurung village of stone houses, slate roofs and terraced fields strung along the ridge. Your guide walks you through the village, past the school and the small temples, and explains how Gurung families live, farm and keep their ties to the Gurkha regiments, and you stop for tea and an early lunch with the mountains in front of you.",
        "In the early afternoon you walk down the old stone staircase from Dhampus, through terraces and forest, about an hour and a half, to <strong>Phedi (1,130 m)</strong> on the Baglung highway, where your vehicle meets you for the drive back to Pokhara. The steps are uneven and steep in places, so take your time and use walking poles if you have them. You are at your hotel by the middle of the afternoon.",
      ],
      schedule: [
        ["6:00 am", "Sunrise from the meadow at Australian Camp."],
        ["7:30 am", "Breakfast, then walk along the ridge to Dhampus."],
        ["9:15 am", "A walk through Dhampus with your guide."],
        ["11:00 am", "Lunch in Dhampus."],
        ["12:00 pm", "Walk down the stone staircase to Phedi."],
        ["1:30 pm", "Drive back to Pokhara."],
        ["2:15 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Australian Camp – Dhampus Hike is the easiest way to spend a night in the Annapurna foothills. A short climb through rhododendron forest from Kande brings you to Australian Camp, a grassy meadow facing Annapurna South and Machhapuchhre, where you have the afternoon, the sunset and the sunrise. The next morning you walk the ridge to the Gurung village of Dhampus and down the old stone steps to the road.",
    "The walking is short and gentle on both days, which leaves plenty of time to enjoy the mountains, and it makes a perfect introduction to trekking in Nepal for families and first-timers.",
  ],
  highlights: [
    ["Sunset and Sunrise at Australian Camp", "Annapurna South, Hiunchuli and Machhapuchhre at both ends of the day."],
    ["A Night on the Meadow", "A simple lodge on the ridge, far from the lights of the city."],
    ["Rhododendron Forest", "Oak and rhododendron on the climb from Kande, in flower in spring."],
    ["Dhampus", "A Gurung village of stone houses and terraces along the ridge."],
    ["Short, Easy Days", "One to four hours of walking a day, ideal for families and first-timers."],
  ],
  trail:
    "A short climb of about 300 m on stone steps through forest on day 1; on day 2 an easy ridge path to Dhampus and a steep descent of about 500 m on old stone steps to the road. The trail from Kande to Australian Camp is not fully connected on OpenStreetMap, so day 1 shows an estimated line on the map. The lodges at Australian Camp are simple, with shared bathrooms.",
  season:
    "October to December brings the clearest views for sunset and sunrise; February to April is also lovely, with the rhododendrons in flower in March and April. Winter nights at Australian Camp are cold, near freezing. In the monsoon the mountains are usually hidden and the steps slippery.",
  faqs: [
    {
      question: "Is this hike suitable for children?",
      answer: "Yes. The walking is short on both days, and children who walk regularly enjoy the night on the meadow. The descent from Dhampus is steep, so take it slowly.",
    },
    {
      question: "How is it different from the Dhampus – Australian Camp Hike?",
      answer: "It walks the same ground the other way round. This hike sleeps at Australian Camp, with its wide meadow and close view; the other sleeps in the village of Dhampus and has its sunrise there.",
    },
  ],
  heroImage: P.australianCamp.id,
  gallery: [
    g(P.australianCamp, C.australianCamp),
    g(P.dhampus, C.dhampus),
    g(P.rhododendronFamily, C.rhododendronFamily),
    g(P.sunriseClouds, C.sunriseClouds),
  ],
  similar: ["dhampus-australian-camp-hike", "australian-camp-dhampus-day-hike", "australian-camp-dhampus-and-astam-trek-2-days"],
  meta: {
    title: "Australian Camp – Dhampus Hike: 2 Days from Pokhara | Big Sky Treks",
    description: "A night at Australian Camp facing Annapurna South and Machhapuchhre, then the ridge to Dhampus. An easy overnight hike from Pokhara.",
    keywords: ["Australian Camp Dhampus hike", "Australian Camp overnight", "Australian Camp trek 2 days", "Dhampus hike", "short trek from Pokhara"],
  },
};

// ── Panchase – Bhadaure Hike ────────────────────────────────────────────────

const panchaseBhadaure: MultiDayHike = {
  base: POKHARA,
  title: "Panchase – Bhadaure Hike",
  slug: "panchase-bhadaure-hike",
  difficulty: "moderate",
  stays: [lodge(PANCHASE_BHANJYANG, "Lodge at Panchase Bhanjyang", "A night in a simple lodge at the pass of Panchase Bhanjyang, in a twin room with blankets and a shared bathroom.")],
  fees: [],
  transportSurcharge: [50, 25, 18, 15],
  departureDay: "friday",
  driveOut: { minutes: 150, note: "the last part by jeep on an unpaved road" },
  driveBack: { minutes: 90, from: "Bhadaure" },
  transport: "A jeep for the unpaved road up to Panchase Bhanjyang on day 1, and from Bhadaure back to Pokhara on day 2.",
  days: [
    {
      title: `Jeep to ${at(PANCHASE_BHANJYANG)} and Climb to ${at(PANCHASE)} for Sunset`,
      stops: [PANCHASE_BHANJYANG, PANCHASE, PANCHASE_BHANJYANG],
      high: 1,
      walkHours: [2.5, 3],
      paras: [
        "Pick-up from your hotel at 9 am and a drive of about two and a half hours west of Phewa Lake, the last part by jeep on an unpaved road through villages and forest, to <strong>Panchase Bhanjyang (2,065 m)</strong>, the pass below the Panchase ridge, with a temple and a few simple lodges in a protected forest. After lunch at the lodge you have time to rest before the climb.",
        "In the mid-afternoon you climb a forest trail of oak, rhododendron and bamboo, rich in orchids and birdsong, for about an hour and a quarter to the summit of <strong>Panchase (2,517 m)</strong>. The ridge is sacred to Hindus and Buddhists, and its name means five lakes, after the small ponds near the top. From the summit the view runs across the whole range, from Dhaulagiri and the Annapurnas to Machhapuchhre, Lamjung Himal and Manaslu, with Phewa Lake and the Pokhara valley to the east.",
        "You stay for sunset, when the peaks turn gold and then pink, then walk down with head torches to the lodge at the pass. Dinner is dal bhat in the lodge kitchen, and the night is cold and quiet, high above the valleys.",
      ],
      schedule: [
        ["9:00 am", "Pick-up from your hotel; drive and jeep to Panchase Bhanjyang."],
        ["11:30 am", "Arrive at the pass; lunch at the lodge."],
        ["3:00 pm", "Climb through the forest to the summit of Panchase."],
        ["4:15 pm", "The summit, the sacred lake and the view."],
        ["5:30 pm", "Sunset on the Himalaya, then walk down to the lodge."],
        ["7:00 pm", "Dinner at the lodge."],
      ],
    },
    {
      title: `Sunrise above ${at(PANCHASE_BHANJYANG)} and Walk Down through the Forest to ${at(BHADAURE)}`,
      stops: [PANCHASE_BHANJYANG, BHADAURE],
      high: 0,
      walkHours: [2.5, 3.5],
      paras: [
        "An early start for sunrise from the ridge just above the pass, as the first light reaches Dhaulagiri and the Annapurnas and the valleys below fill with cloud. After breakfast at the lodge you set off north on the old trail towards Bhadaure.",
        "The path drops steadily through the protected forest of Panchase, past streams and moss-hung trees, then out into the fields and scattered farms of the lower ridge, with the Annapurna range ahead of you whenever the trees open. Your guide points out the medicinal plants, orchids and birds of the forest as you go: the forest is one of the richest near Pokhara for orchids, and laughingthrushes, barbets and sunbirds are common. It is about two and a half to three and a half hours of mostly downhill walking, steep and slippery in places after rain.",
        "The trail ends at <strong>Bhadaure (1,650 m)</strong>, a Gurung village of homestays and terraces on the ridge above the Harpan valley, where you have lunch with a local family. In the early afternoon a jeep collects you for the drive back to Pokhara, about an hour and a half, arriving in the late afternoon.",
      ],
      schedule: [
        ["5:45 am", "Sunrise from the ridge above Panchase Bhanjyang."],
        ["7:00 am", "Breakfast, then walk down through the forest."],
        ["11:00 am", "Arrive in Bhadaure; lunch with a local family."],
        ["12:30 pm", "Jeep and drive back to Pokhara."],
        ["2:00 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Panchase – Bhadaure Hike spends a night on the Panchase ridge, the highest viewpoint near Pokhara, with sunset from its sacred summit and sunrise over the whole Himalaya from Dhaulagiri to Manaslu. A jeep takes you up to the pass of Panchase Bhanjyang, and the next day you walk down through the protected forest to the Gurung village of Bhadaure.",
    "It needs no permit, it is far quieter than the Annapurna trails, and the forest of oak, rhododendron and orchids is one of the richest near Pokhara.",
  ],
  highlights: [
    ["Sunset on Panchase", "The whole range from Dhaulagiri to Manaslu from the sacred summit at 2,517 m."],
    ["Sunrise over the Clouds", "First light on the Annapurnas above the valleys filled with cloud."],
    ["A Protected Forest", "Oak, rhododendron, bamboo and orchids, full of birds."],
    ["Bhadaure", "Lunch with a Gurung family in a village of homestays and terraces."],
    ["No Permit Needed", "Panchase lies outside the Annapurna Conservation Area."],
  ],
  trail:
    "On day 1, a steep forest climb of about 450 m from the pass to the summit and back down in the dusk with head torches; on day 2, a long, mostly downhill walk of about 400 m through forest and farmland. The forest trails are damp and slippery after rain. The drive up is long and partly on an unpaved road. The lodges at the pass are simple.",
  season:
    "October to December gives the clearest views and the driest trails; March and April bring the rhododendrons into flower. Winter nights at the pass are cold, near freezing. In the monsoon the jeep road can be impassable.",
  faqs: [
    {
      question: "How cold is it at Panchase Bhanjyang?",
      answer: "From December to February nights can fall to freezing, and in spring and autumn to about 5°C. The lodges provide thick blankets; bring a warm jacket and hat.",
    },
    {
      question: "Can we walk up instead of taking the jeep?",
      answer: "Yes, on a private trip. The walk up from Kande via Bhadaure takes about six hours, so the summit is then left for sunrise on day 2. Ask us and we will plan it.",
    },
  ],
  heroImage: P.annapurnaGlow.id,
  gallery: [
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.cloudSea, "Above a sea of cloud, a common sight from the Panchase ridge in autumn."),
    g(P.sunriseClouds, C.sunriseClouds),
    g(P.terraces, C.terraces),
  ],
  similar: ["panchase-day-hike", "australian-camp-dhampus-hike", "khumai-danda-short-hike"],
  meta: {
    title: "Panchase – Bhadaure Hike: 2 Days from Pokhara | Big Sky Treks",
    description: "Sunset and sunrise on the sacred Panchase ridge, the highest viewpoint near Pokhara, then a forest walk down to the Gurung village of Bhadaure.",
    keywords: ["Panchase Bhadaure hike", "Panchase trek 2 days", "Panchase overnight", "Panchase Bhanjyang", "short trek from Pokhara"],
  },
};

// ── Astam – Hyangjakot – Dhampus Hike ───────────────────────────────────────

const astamHyangjakotDhampus: MultiDayHike = {
  base: POKHARA,
  title: "Astam – Hyangjakot – Dhampus Hike",
  slug: "astam-hyangjakot-dhampus-hike",
  difficulty: "moderate",
  stays: [lodge(ASTAM, "Homestay in Astam", "A night with a family in the eco-village of Astam, in a simple twin room, with home-cooked dinner and breakfast.")],
  fees: [ACAP_FEE],
  departureDay: "sunday",
  driveOut: { minutes: 25, note: "on the Baglung highway" },
  driveBack: { minutes: 45 },
  days: [
    {
      title: `Drive to ${at(HEMJA_SETI)} and Hike up through the Villages to the Eco-Village of ${at(ASTAM)}`,
      stops: [HEMJA_SETI, ASTAM],
      high: 1,
      walkHours: [2.5, 3.5],
      paras: [
        "Pick-up from your hotel at 9 am and a short drive north of Pokhara on the Baglung highway to <strong>Hemja (1,100 m)</strong>, on the Seti River below the north side of the Sarangkot ridge. From here the trail climbs north through rice terraces, small farms and patches of forest, with the valley falling away behind you and the mountains rising ahead.",
        "It is a steady climb of about 450 m, mostly on village paths and old stone steps, past houses where families dry millet and maize and children wave from the doorways. After about two and a half to three hours you reach <strong>Astam (1,568 m)</strong>, a small eco-village of homestays on a ridge facing Machhapuchhre and the Annapurna range, known for its quiet, its organic farms and its yoga and meditation retreat.",
        "You spend the afternoon in the village with your host family, helping in the fields or the kitchen if you like, and watching the light change on the mountains. Dinner is home-cooked dal bhat with vegetables from the family's garden, and the night is quiet under a sky full of stars.",
      ],
      schedule: [
        ["9:00 am", "Pick-up from your hotel and drive to Hemja."],
        ["9:30 am", "Climb through the villages and terraces towards Astam."],
        ["12:30 pm", "Arrive in Astam; lunch with your host family."],
        ["2:00 pm", "A free afternoon in the village."],
        ["5:30 pm", "Sunset on Machhapuchhre and the Annapurnas."],
        ["7:00 pm", "Home-cooked dinner."],
      ],
    },
    {
      title: `Sunrise at ${at(ASTAM)}, Walk the Ridge via ${at(HYANGJAKOT)} to ${at(DHAMPUS)} and Down to ${at(PHEDI)}`,
      stops: [ASTAM, HYANGJAKOT, DHAMPUS, PHEDI],
      high: 2,
      walkHours: [4, 5],
      paras: [
        "Wake for sunrise over Machhapuchhre and the Annapurnas from the village, then breakfast with your hosts before setting off west along the ridge. The trail runs through forest and farmland to <strong>Hyangjakot (1,550 m)</strong>, also known as Hemjakot, a small village of Gurung and Brahmin families with its own community homestays, where you stop for tea.",
        "From Hyangjakot the path continues west and gently up through terraces and forest to <strong>Dhampus (1,650 m)</strong>, the largest of the ridge villages, a Gurung village of stone houses and slate roofs facing the Annapurna range. Your guide shows you round the village before lunch, and explains the Gurung customs and the ties of these villages to the Gurkha regiments. Many houses still have the carved wooden windows and slate roofs of the old style, and the terraces below the village are planted with rice, millet and maize according to the season.",
        "In the afternoon you walk down the old stone staircase from Dhampus through terraces and forest, about an hour and a half, to <strong>Phedi (1,130 m)</strong> on the Baglung highway, where your vehicle meets you for the drive back to Pokhara, arriving in the late afternoon.",
      ],
      schedule: [
        ["6:00 am", "Sunrise from Astam."],
        ["7:30 am", "Breakfast, then walk along the ridge to Hyangjakot."],
        ["9:30 am", "Tea in Hyangjakot."],
        ["11:30 am", "Arrive in Dhampus; a walk through the village and lunch."],
        ["1:30 pm", "Walk down the stone staircase to Phedi."],
        ["3:00 pm", "Drive back to Pokhara."],
        ["3:45 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Astam – Hyangjakot – Dhampus Hike strings together three villages on the ridge north-west of Pokhara, a route the city's own village-hike brochure recommends. You climb from the Seti River at Hemja to the eco-village of Astam for a night with a host family, then walk the ridge west through Hyangjakot to the Gurung village of Dhampus and down to the road.",
    "It is a hike about village life as much as mountains: homestays, terraces and Gurung culture, with Machhapuchhre and the Annapurnas in view the whole way.",
  ],
  highlights: [
    ["A Night in Astam", "A homestay in a quiet eco-village facing Machhapuchhre."],
    ["Three Ridge Villages", "Astam, Hyangjakot and Dhampus, each with its own character."],
    ["Home-Cooked Food", "Dal bhat with vegetables from your host family's garden."],
    ["Sunset and Sunrise", "Machhapuchhre and the Annapurnas at both ends of the day."],
    ["Gurung Culture", "Village life and the Gurkha story in Dhampus."],
  ],
  trail:
    "A steady climb of about 450 m on village paths and stone steps on day 1; on day 2 an undulating ridge walk through forest and farmland, then a steep descent of about 500 m on old stone steps to the road. Walking poles help on the way down.",
  season:
    "October to December and February to April are best: clear mountains in autumn and winter, greenery and flowers in spring. The monsoon brings slippery paths, leeches and cloud.",
  faqs: [
    {
      question: "What is a homestay like?",
      answer: "You stay in a family's home, in a simple twin room, and eat with them. Bathrooms are basic and often shared. It is the best way to see village life, and the money goes straight to the family.",
    },
    {
      question: "Is Hyangjakot the same as Hemjakot?",
      answer: "Yes. The village is spelled both ways, and sometimes Hyanjakot. It sits on the ridge between Astam and Dhampus.",
    },
  ],
  heroImage: P.dhampus.id,
  gallery: [
    g(P.dhampus, C.dhampus),
    g(P.terraces, C.terraces),
    g(P.stoneHouses, C.stoneHouses),
    g(P.fishtailGold, "Machhapuchhre in the low sun, the peak that faces the ridge villages."),
  ],
  similar: ["dhampus-village-day-hike", "dhampus-australian-camp-hike", "australian-camp-dhampus-and-astam-trek-2-days"],
  meta: {
    title: "Astam – Hyangjakot – Dhampus Hike: 2 Days | Big Sky Treks",
    description: "Climb from Hemja to the eco-village of Astam for a homestay night, then walk the ridge through Hyangjakot to the Gurung village of Dhampus.",
    keywords: ["Astam Hyangjakot Dhampus hike", "Astam homestay", "Hyangjakot", "Hemjakot homestay", "village hike from Pokhara"],
  },
};

// ── Dhampus – Australian Camp Hike ──────────────────────────────────────────

const dhampusAustralianCamp: MultiDayHike = {
  base: POKHARA,
  title: "Dhampus – Australian Camp Hike",
  slug: "dhampus-australian-camp-hike",
  difficulty: "easy",
  stays: [lodge(DHAMPUS, "Lodge in Dhampus", "A night in a family-run lodge in the village of Dhampus, in a twin room facing the Annapurna range.")],
  fees: [ACAP_FEE],
  departureDay: "wednesday",
  driveOut: { minutes: 45, note: "on the Baglung highway" },
  driveBack: { minutes: 60 },
  days: [
    {
      title: `Drive to ${at(PHEDI)} and Climb the Old Stone Staircase to ${at(DHAMPUS)}`,
      stops: [PHEDI, DHAMPUS],
      high: 1,
      walkHours: [1.5, 2],
      paras: [
        "Pick-up from your hotel at 10 am and a drive of about forty-five minutes west of Pokhara on the Baglung highway to <strong>Phedi (1,130 m)</strong>, a roadside hamlet at the foot of the hill. Here you start up the old stone staircase that has linked the village to the valley for generations, through terraced fields and forest, with the Pokhara valley opening out below.",
        "After about an hour and a half to two hours you reach <strong>Dhampus (1,650 m)</strong>, a large Gurung village of stone houses, slate roofs, terraces and orchards strung along a ridge facing the Annapurna range. After lunch at your lodge your guide walks you through the village, past the school, the small temples and the houses where families dry millet and maize, and up to the view tower above it for the view of Annapurna South, Hiunchuli and Machhapuchhre.",
        "In the evening you watch the sunset on the mountains from the lodge terrace, as the lights come on in the valley below. Dinner is dal bhat in the lodge kitchen, often cooked with vegetables from the family's garden, and the night is cool and quiet.",
      ],
      schedule: [
        ["10:00 am", "Pick-up from your hotel and drive to Phedi."],
        ["10:45 am", "Climb the stone staircase to Dhampus."],
        ["12:30 pm", "Arrive in Dhampus; lunch at your lodge."],
        ["2:00 pm", "A walk through the village and up to the view tower."],
        ["5:30 pm", "Sunset on the Annapurna range."],
        ["7:00 pm", "Dinner at the lodge."],
      ],
    },
    {
      title: `Sunrise at ${at(DHAMPUS)}, Walk to ${at(AUSTRALIAN_CAMP)} and Down to ${at(KANDE)}`,
      stops: [DHAMPUS, AUSTRALIAN_CAMP, KANDE],
      untraced: { km: 5.3, ascentM: 430, descentM: 310 },
      high: 1,
      walkHours: [2.5, 3.5],
      paras: [
        "Wake early for sunrise from Dhampus, when the first light touches Machhapuchhre and spreads along the range from Annapurna South to the Annapurnas, with the valleys below still dark. After breakfast you say goodbye to your hosts and set off west along the ridge, past the last houses of the village and the view tower.",
        "The trail climbs gently through farmland and then through oak and rhododendron forest, red with flowers in March and April, for about an hour and a half to <strong>Australian Camp (2,060 m)</strong>, a broad grassy meadow with a few lodges and one of the finest close views in the foothills: Annapurna South, Hiunchuli and Machhapuchhre straight ahead across the valley. You stop here for tea and lunch on the meadow.",
        "In the early afternoon you walk down through the forest on stone steps, about an hour, to <strong>Kande (1,770 m)</strong> on the Baglung highway, where your vehicle meets you for the drive back to Pokhara, about an hour over the Naudanda ridge, arriving in the middle of the afternoon. The descent from Australian Camp is short but steep, on stone steps that can be slippery after rain, so take it slowly.",
      ],
      schedule: [
        ["6:00 am", "Sunrise from Dhampus."],
        ["7:30 am", "Breakfast, then walk through the forest to Australian Camp."],
        ["9:30 am", "Australian Camp: the view, tea and an early lunch."],
        ["11:30 am", "Walk down through the forest to Kande."],
        ["12:30 pm", "Drive back to Pokhara."],
        ["1:30 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Dhampus – Australian Camp Hike spends a night in the Gurung village of Dhampus, with time to explore it and its view tower, then walks the ridge to the meadow of Australian Camp, with its famous close view of Annapurna South and Machhapuchhre, and down to the road at Kande.",
    "It walks the same ground as our Australian Camp – Dhampus Hike in the other direction, but sleeps in the village rather than on the meadow, so it is the better choice if you are more interested in village life.",
  ],
  highlights: [
    ["A Night in Dhampus", "A family-run lodge in a Gurung village facing the Annapurnas."],
    ["Village Life", "A walk through Dhampus with your guide, and the view tower above it."],
    ["Sunrise on Machhapuchhre", "First light on the Fishtail and the Annapurnas from the village."],
    ["Australian Camp", "The meadow with the closest view of Annapurna South in the foothills."],
    ["Rhododendron Forest", "Oak and rhododendron on the ridge, in flower in spring."],
  ],
  trail:
    "A steady climb of about 500 m on old stone steps on day 1; on day 2 a gentle climb through forest to Australian Camp and a short descent on stone steps to Kande. The trail between Australian Camp and Kande is not fully connected on OpenStreetMap, so day 2 shows an estimated line on the map.",
  season:
    "October to December and February to April are best: clear views in autumn and winter, rhododendrons in spring. In the monsoon the steps are slippery and the mountains usually hidden.",
  faqs: [
    {
      question: "Which is better, this or the Australian Camp – Dhampus Hike?",
      answer: "They cover the same ground in opposite directions. Sleep in Dhampus for village life and a family-run lodge; sleep at Australian Camp for the wide meadow and the closest mountain view.",
    },
    {
      question: "Is it suitable for families?",
      answer: "Yes. The walking is short on both days, and the only steep part is the stone staircase up to Dhampus.",
    },
  ],
  heroImage: P.dhampus.id,
  gallery: [
    g(P.dhampus, C.dhampus),
    g(P.australianCamp, C.australianCamp),
    g(P.rhododendronFamily, C.rhododendronFamily),
    g(P.poonHillDawn, "The Annapurna range in the blue light before sunrise, as you wake in Dhampus."),
  ],
  similar: ["australian-camp-dhampus-hike", "dhampus-village-day-hike", "astam-hyangjakot-dhampus-hike"],
  meta: {
    title: "Dhampus – Australian Camp Hike: 2 Days from Pokhara | Big Sky Treks",
    description: "A night in the Gurung village of Dhampus, sunrise on Machhapuchhre, then the forest walk to Australian Camp and down to Kande.",
    keywords: ["Dhampus Australian Camp hike", "Dhampus overnight", "Dhampus village stay", "Australian Camp hike", "short trek from Pokhara"],
  },
};

export const TWO_DAY_A: MultiDayHike[] = [australianCampDhampus, panchaseBhadaure, astamHyangjakotDhampus, dhampusAustralianCamp];
