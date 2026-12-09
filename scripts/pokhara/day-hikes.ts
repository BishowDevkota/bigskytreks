/**
 * Day hikes around Pokhara, published on /hiking in "Day Hike Around Pokhara"
 * by create-kathmandu-day-hikes.mts --set pokhara, in the order the user
 * listed them. Routes are traced by kathmandu-day-hikes/build-routes.mts into
 * the same routes folder as the Kathmandu hikes.
 *
 * Fees: the Annapurna Conservation Area permit (NPR 3,000 for foreigners) is
 * needed where a hike enters the conservation area (Australian Camp, Dhampus,
 * Chandrakot and Birethanti). Boats on Phewa Lake are listed as a ticket so
 * the price covers them.
 */
import type { DayHike } from "../kathmandu-day-hikes/types";
import { at } from "../new-treks/types";
import { POKHARA } from "../shared/base-city";
import { C, g, P } from "./photos";
import {
  ANADU,
  AUSTRALIAN_CAMP,
  BEGNAS,
  BIRETHANTI,
  CHANDRAKOT,
  DAMSIDE,
  DHAMPUS,
  DHAMPUS_TOWER,
  KAHUN_DANDA,
  KAHUN_TRAILHEAD,
  KALIKASTHAN,
  KANDE,
  KASKIKOT,
  KHAPAUDI_LANDING,
  LAKESIDE,
  LUMLE,
  MATEPANI,
  NAUDANDA,
  NAYAPUL,
  PANCHASE,
  PANCHASE_BHANJYANG,
  PEACE_PAGODA,
  PHEDI,
  PUMDIKOT,
  RANIBAN,
  SARANGKOT,
  SIMLE,
  THULAKOT,
} from "./places";

export const ACAP_FEE = { item: "the Annapurna Conservation Area entry permit", usd: 22 };
const SARANGKOT_FEE = { item: "the Sarangkot viewpoint ticket", usd: 1 };
const PHEWA_BOAT = { item: "the boat across Phewa Lake", usd: 4 };

// ── Sarangkot Day Hike ──────────────────────────────────────────────────────

const sarangkot: DayHike = {
  base: POKHARA,
  title: "Sarangkot Day Hike",
  slug: "sarangkot-day-hike",
  difficulty: "moderate",
  priceClass: "standard",
  fees: [SARANGKOT_FEE],
  departureDay: "monday",
  driveOut: { minutes: 10, to: "the north end of Lakeside" },
  driveBack: { minutes: 15 },
  stops: [LAKESIDE, SARANGKOT, KHAPAUDI_LANDING],
  high: 1,
  walkHours: [4.5, 5.5],
  dayTitle: `Hike from ${at(LAKESIDE)} up the Old Stone Trail to ${at(SARANGKOT)} and Down to the Shore of Phewa Lake`,
  paras: [
    "Your guide meets you at your hotel at 7 am and you set off from <strong>Lakeside (822 m)</strong>, walking north along the shore of Phewa Lake as the morning mist lifts off the water. At the end of the lake the old trail turns uphill: a stone staircase and dirt path through the farming hamlets of the Sarangkot hillside, past houses with their maize drying under the eaves, buffalo sheds and small shrines, with the lake falling away behind you at every turn.",
    "It is a steady climb of about 800 m, mostly on stone steps, and the views open up as you go: first over the lake and the World Peace Pagoda on the far shore, then, as you near the ridge, the Annapurna range and Machhapuchhre straight ahead. After about three hours you reach <strong>Sarangkot (1,592 m)</strong>, the viewpoint on the ridge, where the panorama runs from Dhaulagiri in the west across Annapurna South, Hiunchuli, Machhapuchhre and the Annapurnas, with Lamjung Himal and, on clear days, Manaslu to the east.",
    "Lunch is at a lodge on the ridge, where you can watch the paragliders launch from the slope below. In the afternoon you walk down the other side of the hill on a forest path towards the landing field at Khapaudi, on the north shore of Phewa Lake, where the paragliders come in to land. Your vehicle meets you at the shore and drives you back to your hotel in Lakeside by about 3 pm.",
  ],
  schedule: [
    ["7:00 am", "Meet your guide at your hotel and walk to the north end of Lakeside."],
    ["7:30 am", "Start the climb on the old stone trail through the Sarangkot villages."],
    ["10:30 am", "Arrive at the Sarangkot viewpoint."],
    ["11:30 am", "Lunch on the ridge, watching the paragliders launch."],
    ["12:30 pm", "Walk down through the forest towards the lake shore at Khapaudi."],
    ["2:30 pm", "Drive back to your hotel."],
    ["3:00 pm", "Back in Lakeside."],
  ],
  overview: [
    "The Sarangkot Day Hike climbs on foot from the shore of Phewa Lake to Sarangkot, the ridge-top viewpoint above Pokhara, the way the villagers have always gone: up an old stone staircase through farming hamlets, with the lake falling away behind you and the Annapurna range rising ahead.",
    "At the top you have lunch facing the whole range, from Dhaulagiri to Machhapuchhre and the Annapurnas, and watch the paragliders launch, then walk down the other side to the lake shore where they land. Most visitors drive to Sarangkot; walking it is far more rewarding and needs nothing more than steady legs.",
  ],
  highlights: [
    ["From the Lake to the Ridge", "The old stone trail from Phewa Lake up through the Sarangkot villages."],
    ["The Annapurna Panorama", "Dhaulagiri, Annapurna South, Machhapuchhre and the Annapurnas from the top."],
    ["Village Life on the Way", "Farmhouses, terraces and shrines on the hillside above the lake."],
    ["Lunch with the Paragliders", "Watch the launches from a lodge on the ridge."],
    ["Down to the Landing Field", "A forest path to the lake shore where the paragliders land."],
  ],
  trail:
    "A steady climb of about 800 m, mostly on stone steps and dirt paths through villages, with little shade in the upper part, then a steep descent on a forest path. The steps are uneven in places, so walking poles help on the way down. The trail is busy with local people, but you will see few other hikers.",
  season:
    "October to December gives the clearest views from Sarangkot and the most comfortable temperatures for the climb. February and March are also good, though haze can build by late morning. In April and May the climb is hot, and from June to September the steps are slippery and the mountains usually hidden by cloud.",
  faqs: [
    {
      question: "Can we start early for sunrise at Sarangkot?",
      answer: "Yes. Ask for the sunrise version: you start in the dark at about 4:30 am with head torches and reach the top as the sun comes up over the range, with breakfast on the ridge.",
    },
    {
      question: "Can I paraglide down instead of walking?",
      answer: "Yes. Book a tandem paragliding flight as an add-on and fly down from the launch below Sarangkot to the same landing field by the lake.",
    },
  ],
  addons: [
    { title: "Paraglide Down", description: "Swap the walk down for a 20 to 30-minute tandem paragliding flight from Sarangkot to the lake shore, with a licensed pilot.", unit: "person", pricePerUnit: 90 },
    { title: "Sunrise Start", description: "Start at about 4:30 am to reach the top for sunrise, with breakfast on the ridge.", unit: "person", pricePerUnit: 10 },
  ],
  heroImage: P.phewaMist.id,
  gallery: [
    g(P.sarangkotTower, C.sarangkotTower),
    g(P.phewaDawn, "Phewa Lake and the Annapurnas, which fall away behind you on the climb."),
    g(P.paraglider, "Paragliders launch from just below the Sarangkot viewpoint, where you stop for lunch."),
    g(P.phewaBoats, "Lakeside, where the hike begins."),
  ],
  similar: ["sarangkot-kaskikot-naudanda-hike", "world-peace-pagoda-hike", "naudanda-kaskikot-sarangkot-hike"],
  meta: {
    title: "Sarangkot Day Hike from Lakeside, Pokhara | Big Sky Treks",
    description: "Hike from Phewa Lake up the old stone trail to Sarangkot for the Annapurna panorama, lunch with the paragliders and a walk down to the lake.",
    keywords: ["Sarangkot hike", "Sarangkot day hike", "hike to Sarangkot from Lakeside", "Sarangkot trail", "Pokhara day hike"],
  },
};

// ── World Peace Pagoda Hike ─────────────────────────────────────────────────

const peacePagoda: DayHike = {
  base: POKHARA,
  title: "World Peace Pagoda Hike",
  slug: "world-peace-pagoda-hike",
  difficulty: "easy",
  priceClass: "short",
  fees: [PHEWA_BOAT],
  departureDay: "tuesday",
  driveOut: { minutes: 10, to: "the boat landing at Lakeside", note: "then a boat across Phewa Lake" },
  driveBack: { minutes: 15 },
  stops: [ANADU, PEACE_PAGODA, RANIBAN, DAMSIDE],
  high: 1,
  walkHours: [2.5, 3],
  transport: "A rowing boat with its boatman takes you across Phewa Lake from Lakeside to Anadu.",
  dayTitle: `Boat across Phewa Lake to ${at(ANADU)}, Hike up to the ${at(PEACE_PAGODA)} and Down through Raniban to Damside`,
  paras: [
    "Your guide meets you at your hotel at 8 am and walks you to the boat landing at Lakeside, where a rowing boat takes you across <strong>Phewa Lake</strong>, about twenty minutes on calm morning water, to <strong>Anadu (822 m)</strong> on the quiet, forested south shore. On a clear morning the Annapurna range and Machhapuchhre are reflected in the water behind you.",
    "From the landing a stone path climbs steeply through the forest, past a few houses and tea stalls, for about forty-five minutes to an hour to the ridge and the <strong>World Peace Pagoda (1,100 m)</strong>. The gleaming white stupa was built by the Japanese Buddhist order Nipponzan Myohoji and completed in 1999, with four gilded Buddhas in its niches. Take your shoes off for the upper terrace and walk its circuit for the view: Phewa Lake and Lakeside spread out below, and the whole Annapurna range beyond on a clear day.",
    "After tea at a café on the ridge you walk east along it and then down through the forest of <strong>Raniban</strong>, the 'queen's forest' that clothes the steep south shore, on a quiet trail with glimpses of the lake through the trees and birdsong all the way. The path comes out at <strong>Damside (855 m)</strong>, by the dam at the southern end of the lake, where your vehicle collects you for the short drive back to your hotel, at about 1 pm.",
  ],
  schedule: [
    ["8:00 am", "Meet your guide at your hotel and walk to the boat landing."],
    ["8:15 am", "Boat across Phewa Lake to Anadu."],
    ["8:45 am", "Climb through the forest to the World Peace Pagoda."],
    ["9:45 am", "The pagoda and its view; tea on the ridge."],
    ["10:45 am", "Walk down through the forest of Raniban."],
    ["12:30 pm", "Arrive at Damside and drive back to your hotel."],
    ["1:00 pm", "Back in Lakeside."],
  ],
  overview: [
    "The World Peace Pagoda Hike is the classic short walk from Lakeside: a rowing boat across Phewa Lake to its forested south shore, a climb through the trees to the white World Peace Pagoda on the ridge, and a quiet walk down through the forest of Raniban to the dam at the end of the lake.",
    "It takes a morning, the climb is short, and the views over the lake to the Annapurnas are among the best in Pokhara. A guide, the boat and transport back to your hotel are included.",
  ],
  highlights: [
    ["Across Phewa Lake by Boat", "A rowing boat on calm morning water to the quiet south shore."],
    ["The World Peace Pagoda", "The white Japanese stupa on the ridge, with its gilded Buddhas."],
    ["The Lake and the Annapurnas", "Phewa Lake below and the range beyond, from the pagoda terrace."],
    ["The Forest of Raniban", "A quiet trail through the 'queen's forest' on the steep south shore."],
    ["Done by Lunchtime", "A short, easy morning with the afternoon free."],
  ],
  trail:
    "A short, steep climb of about 300 m on stone steps and forest path from the lake to the pagoda, then a gentler descent through the forest on dirt trails, which can be slippery after rain. Most of the walk is in shade.",
  season:
    "The walk is good all year, but the mountain view from the pagoda is clearest from October to December and in February and March. In the monsoon the forest is lush and the lake full, but the mountains are usually hidden and the trail muddy.",
  faqs: [
    {
      question: "Can I go back by boat instead of walking down to Damside?",
      answer: "Yes. Walk back down the way you came to Anadu and take the boat back to Lakeside instead; tell your guide on the day.",
    },
    {
      question: "Is there an entry fee for the pagoda?",
      answer: "No. The World Peace Pagoda is free to visit; the price includes the boat across the lake.",
    },
  ],
  addons: [
    { title: "Tal Barahi on the Way", description: "Stop at the island temple of Tal Barahi on the boat ride across the lake.", unit: "group", pricePerUnit: 8 },
    { title: "On to Pumdikot", description: "Carry on along the ridge from the pagoda to the Shiva statue at Pumdikot before coming down (adds about 2 hours).", unit: "group", pricePerUnit: 20 },
  ],
  heroImage: P.peacePagoda.id,
  gallery: [
    g(P.peacePagoda, C.peacePagoda),
    g(P.phewaBoats, "The rowing boats at Lakeside that carry you across to the south shore."),
    g(P.phewaMist, C.phewaMist),
    g(P.phewaDawn, C.phewaDawn),
  ],
  similar: ["pumdikot-peace-pagoda-hike", "raniban-phewa-lake-forest-hike", "bhumdikot-peace-pagoda-hike"],
  meta: {
    title: "World Peace Pagoda Hike from Lakeside, Pokhara | Big Sky Treks",
    description: "Boat across Phewa Lake, climb through the forest to the World Peace Pagoda for the Annapurna view, and walk down through Raniban. A short morning hike.",
    keywords: ["World Peace Pagoda hike", "Peace Pagoda Pokhara hike", "Shanti Stupa hike", "Phewa Lake hike", "Raniban hike"],
  },
};

// ── Sarangkot–Kaskikot–Naudanda Hike ────────────────────────────────────────

const sarangkotNaudanda: DayHike = {
  base: POKHARA,
  title: "Sarangkot–Kaskikot–Naudanda Hike",
  slug: "sarangkot-kaskikot-naudanda-hike",
  difficulty: "moderate",
  priceClass: "standard",
  fees: [SARANGKOT_FEE],
  departureDay: "wednesday",
  driveOut: { minutes: 30 },
  driveBack: { minutes: 45, note: "on the Baglung highway" },
  stops: [SARANGKOT, KASKIKOT, NAUDANDA],
  high: 1,
  walkHours: [4, 5],
  dayTitle: `Drive to ${at(SARANGKOT)}, Walk the Ridge West to ${at(KASKIKOT)} and ${at(NAUDANDA)} and Drive Back to Pokhara`,
  paras: [
    "Pick-up from your hotel at 7 am and a thirty-minute drive up to <strong>Sarangkot (1,592 m)</strong>, the ridge-top viewpoint above Phewa Lake, for the morning view of the Annapurna range, from Dhaulagiri across Annapurna South and Machhapuchhre to the Annapurnas, with the valley and the lake below.",
    "From the viewpoint the trail heads west along the crest of the ridge, on village paths and stretches of old stone trail between terraced fields, small farms and patches of forest. The lake stays below you to the south and the mountains to the north, so the views barely stop. After about two hours you climb to <strong>Kaskikot (1,735 m)</strong>, the hilltop where the kings of Kaski once had their fort. Little of the fort remains, but its hill is crowned by a temple of the goddess Kalika and gives the widest view of the day, over the Pokhara valley and the range.",
    "After lunch in the village the trail continues west along the ridge, gently rising and falling, through Gurung and Brahmin hamlets, to <strong>Naudanda (1,430 m)</strong>, a ridge-top bazaar on the Baglung highway. Your vehicle meets you there for the drive back to Pokhara, about forty-five minutes, arriving in the middle of the afternoon.",
  ],
  schedule: [
    ["7:00 am", "Pick-up from your hotel and drive to Sarangkot."],
    ["7:30 am", "The view from the Sarangkot viewpoint."],
    ["8:00 am", "Walk west along the ridge."],
    ["10:00 am", "Kaskikot: the old fort hill and the Kalika temple."],
    ["11:00 am", "Lunch in Kaskikot."],
    ["12:00 pm", "Continue along the ridge to Naudanda."],
    ["2:00 pm", "Arrive at Naudanda and drive back to Pokhara."],
    ["2:45 pm", "Back at your hotel."],
  ],
  overview: [
    "The Sarangkot–Kaskikot–Naudanda Hike walks the long ridge north of Phewa Lake from its famous viewpoint at Sarangkot west to the old hill fort of Kaskikot and the bazaar of Naudanda. It is one of the finest ridge walks near Pokhara: the Annapurna range on one side, Phewa Lake on the other and village life all the way.",
    "The walking is mostly gentle, with one climb to Kaskikot, and the day starts with the view from Sarangkot and ends with a drive back from Naudanda, so nothing is walked twice.",
  ],
  highlights: [
    ["Sarangkot in the Morning", "The Annapurna panorama from Pokhara's classic viewpoint."],
    ["The Ridge Above Phewa Lake", "Mountains to the north, the lake to the south, the whole way."],
    ["Kaskikot", "The hilltop of the old kings of Kaski, now a temple of Kalika, with the widest view of the day."],
    ["Village Trails", "Terraces, farms and hamlets along the crest of the ridge."],
    ["Naudanda", "A ridge-top bazaar on the old road west, where the walk ends."],
  ],
  trail:
    "Mostly village paths and stretches of old stone trail along the ridge, with a steady climb to Kaskikot and gentle ups and downs to Naudanda. Shade is patchy, so bring a hat. The ridge is used by local people every day, and you meet few other hikers.",
  season:
    "October to December and February to March give the clearest views along the ridge. In April and May the walk is hot and the views often hazy by midday, and in the monsoon the paths are muddy and the mountains usually hidden.",
  faqs: [
    {
      question: "Is there anything left of the fort at Kaskikot?",
      answer: "Very little; the hill was the seat of the kings of Kaski before Pokhara grew, and today it is crowned by a temple of Kalika. The view is the reason to climb it.",
    },
    {
      question: "Can we do it the other way round?",
      answer: "Yes. Our Naudanda – Kaskikot – Sarangkot Hike walks the same ridge from west to east over two days, with a night at Sarangkot for sunset and sunrise.",
    },
  ],
  addons: [{ title: "Sunrise at Sarangkot", description: "Start before dawn for sunrise at Sarangkot, with breakfast there before the walk.", unit: "person", pricePerUnit: 10 }],
  heroImage: P.annapurnaGlow.id,
  gallery: [
    g(P.sarangkotTower, C.sarangkotTower),
    g(P.annapurnaGlow, "Annapurna South in the evening light, the peak that faces you along the ridge."),
    g(P.terraces, C.terraces),
    g(P.stoneHouses, C.stoneHouses),
  ],
  similar: ["naudanda-kaskikot-sarangkot-hike", "sarangkot-day-hike", "lumle-chandrakot-day-hike"],
  meta: {
    title: "Sarangkot–Kaskikot–Naudanda Ridge Hike, Pokhara | Big Sky Treks",
    description: "Walk the ridge from Sarangkot west to the old hill fort of Kaskikot and Naudanda, with the Annapurnas on one side and Phewa Lake on the other.",
    keywords: ["Sarangkot Kaskikot Naudanda hike", "Kaskikot hike", "Naudanda hike", "Sarangkot ridge walk", "Pokhara ridge hike"],
  },
};

// ── Australian Camp–Dhampus Day Hike ────────────────────────────────────────

const australianDhampus: DayHike = {
  base: POKHARA,
  title: "Australian Camp–Dhampus Day Hike",
  slug: "australian-camp-dhampus-day-hike",
  difficulty: "moderate",
  priceClass: "standard",
  fees: [ACAP_FEE],
  departureDay: "thursday",
  driveOut: { minutes: 60, note: "on the Baglung highway" },
  driveBack: { minutes: 45 },
  stops: [KANDE, AUSTRALIAN_CAMP, DHAMPUS, PHEDI],
  // The trail from Kande up to Australian Camp is not connected on OpenStreetMap; figures from the route descriptions.
  untraced: { km: 8, ascentM: 350, descentM: 990 },
  high: 1,
  walkHours: [3.5, 4.5],
  dayTitle: `Drive to ${at(KANDE)}, Hike up to ${at(AUSTRALIAN_CAMP)}, on to ${at(DHAMPUS)} and Down to ${at(PHEDI)}`,
  paras: [
    "Pick-up from your hotel at 7 am and an hour's drive west on the Baglung highway, past Naudanda, to <strong>Kande (1,770 m)</strong>, where the trail leaves the road. After your guide shows the Annapurna Conservation Area permit at the checkpoint, you climb for about an hour on stone steps through oak and rhododendron forest to <strong>Australian Camp (2,060 m)</strong>, a broad grassy meadow on the ridge with a few lodges.",
    "Australian Camp has one of the finest close views in the Annapurna foothills: Annapurna South, Hiunchuli and Machhapuchhre directly ahead across the valley, with the Annapurnas and Lamjung Himal stretching east. After a tea break on the meadow, the trail heads east along the ridge and gently down through forest and farmland for about an hour and a half to <strong>Dhampus (1,650 m)</strong>, a large Gurung village of stone houses, slate roofs and terraced fields strung along the ridge.",
    "Lunch is in Dhampus, with time to wander through the village. In the afternoon you walk down the old stone staircase through fields and forest, about an hour and a half, to <strong>Phedi (1,130 m)</strong> on the highway, where your vehicle meets you for the drive back to Pokhara, arriving at about 4 pm.",
  ],
  schedule: [
    ["7:00 am", "Pick-up from your hotel and drive to Kande."],
    ["8:00 am", "Climb through the forest to Australian Camp."],
    ["9:15 am", "Australian Camp: the view and a tea break."],
    ["10:00 am", "Walk along the ridge to Dhampus."],
    ["11:30 am", "Lunch in Dhampus and a walk through the village."],
    ["1:00 pm", "Walk down the stone steps to Phedi."],
    ["2:45 pm", "Drive back to Pokhara."],
    ["3:30 pm", "Back at your hotel."],
  ],
  overview: [
    "The Australian Camp–Dhampus Day Hike packs the best of the Annapurna foothills into a single day from Pokhara. You climb through rhododendron forest to the meadow of Australian Camp, with its famous close-up view of Annapurna South and Machhapuchhre, walk the ridge to the Gurung village of Dhampus for lunch, and descend the old stone staircase to the road.",
    "It is a taste of the Annapurna treks without a night away: forest, mountains and a traditional village, with one steady climb and a long descent.",
  ],
  highlights: [
    ["Australian Camp", "A meadow on the ridge with Annapurna South, Hiunchuli and Machhapuchhre straight ahead."],
    ["Rhododendron Forest", "Oak and rhododendron forest on the climb, red with flowers in March and April."],
    ["Dhampus", "A Gurung village of stone houses and terraces strung along the ridge."],
    ["Into the Annapurna Conservation Area", "The edge of the Annapurna treks, in a single day."],
    ["The Old Stone Staircase", "The traditional trail down from Dhampus to the road."],
  ],
  trail:
    "A steady climb of about 300 m on stone steps through forest to Australian Camp, an easy ridge path to Dhampus, then a long, steep descent of about 500 m on old stone steps to Phedi. Walking poles help on the way down. The trail is well used by trekkers starting the Mardi Himal and Annapurna Base Camp treks.",
  season:
    "October to December and March to April are the best months: clear views in autumn, rhododendrons in flower in spring. Winter is clear but cold in the morning at Australian Camp. In the monsoon the steps are slippery, the forest has leeches and the mountains are usually hidden.",
  faqs: [
    {
      question: "Why is it called Australian Camp?",
      answer: "The name is said to come from a group of Australian trekkers who camped on the meadow in the early days of trekking. It has stuck, and the meadow now has a few lodges.",
    },
    {
      question: "Can I stay the night?",
      answer: "Yes. Our Australian Camp – Dhampus Hike spends the night at Australian Camp for sunset and sunrise, and our Dhampus – Australian Camp Hike sleeps in Dhampus.",
    },
  ],
  heroImage: P.australianCamp.id,
  gallery: [
    g(P.australianCamp, C.australianCamp),
    g(P.dhampus, C.dhampus),
    g(P.rhododendronFamily, C.rhododendronFamily),
    g(P.terraces, C.terraces),
  ],
  similar: ["dhampus-village-day-hike", "australian-camp-dhampus-hike", "australian-camp-and-dhampus-short-trek-1-day"],
  meta: {
    title: "Australian Camp–Dhampus Day Hike from Pokhara | Big Sky Treks",
    description: "A day hike from Pokhara: through rhododendron forest to Australian Camp for Annapurna South and Machhapuchhre, then the Gurung village of Dhampus.",
    keywords: ["Australian Camp Dhampus day hike", "Australian Camp hike", "Dhampus hike", "Kande to Australian Camp", "day hike from Pokhara"],
  },
};

// ── Panchase Day Hike ───────────────────────────────────────────────────────

const panchase: DayHike = {
  base: POKHARA,
  title: "Panchase Day Hike",
  slug: "panchase-day-hike",
  difficulty: "moderate",
  priceClass: "long",
  fees: [],
  departureDay: "friday",
  driveOut: { minutes: 150, note: "the last part by jeep on an unpaved road" },
  driveBack: { minutes: 150 },
  stops: [PANCHASE_BHANJYANG, PANCHASE, PANCHASE_BHANJYANG],
  high: 1,
  walkHours: [2.5, 3.5],
  transport: "A jeep for the unpaved road up to Panchase Bhanjyang.",
  dayTitle: `Jeep to ${at(PANCHASE_BHANJYANG)}, Climb to ${at(PANCHASE)} for the Himalayan Panorama and Back to Pokhara`,
  paras: [
    "An early start: pick-up from your hotel at 6 am and a long drive west of Phewa Lake, the last part by jeep on an unpaved road climbing through villages and forest, to <strong>Panchase Bhanjyang (2,065 m)</strong>, the pass below the Panchase ridge, with a temple, a few simple lodges and a protected forest all around. The drive takes about two and a half hours.",
    "From the pass a forest trail climbs steeply through oak, rhododendron and bamboo, rich in orchids and birds, for about an hour and a quarter to the summit of <strong>Panchase (2,517 m)</strong>. The ridge is sacred to Hindus and Buddhists, and its name means five lakes, after the small ponds near the top, the largest with a temple beside it. From the summit the view is one of the widest in the region: Dhaulagiri, the Annapurnas, Machhapuchhre, Lamjung Himal and on clear days Manaslu across the north, and Phewa Lake and the Pokhara valley to the east.",
    "After time on the summit you walk down past the sacred lake and back through the forest to Panchase Bhanjyang for lunch at a lodge. In the early afternoon the jeep takes you back down the hill and on to Pokhara, arriving in the late afternoon.",
  ],
  schedule: [
    ["6:00 am", "Pick-up from your hotel; drive and jeep to Panchase Bhanjyang."],
    ["8:30 am", "Arrive at Panchase Bhanjyang; start the climb through the forest."],
    ["9:45 am", "The summit of Panchase and the view."],
    ["10:45 am", "Walk down past the sacred lake to Panchase Bhanjyang."],
    ["12:00 pm", "Lunch at a lodge at the pass."],
    ["1:00 pm", "Jeep and drive back to Pokhara."],
    ["3:30 pm", "Back at your hotel."],
  ],
  overview: [
    "The Panchase Day Hike climbs the highest viewpoint near Pokhara, the forested Panchase ridge west of Phewa Lake, for a panorama from Dhaulagiri to Manaslu. A jeep takes you up to the pass of Panchase Bhanjyang, and from there a forest trail rich in rhododendrons and orchids climbs to the sacred summit and its little lakes.",
    "The walk itself is only three hours or so, but the drive is long, so it is a full day. It needs no permit, and you are unlikely to meet many other hikers.",
  ],
  highlights: [
    ["The Widest View Near Pokhara", "Dhaulagiri, the Annapurnas, Machhapuchhre and Manaslu from 2,517 m."],
    ["A Sacred Ridge", "Panchase, holy to Hindus and Buddhists, with its little lakes and temple."],
    ["Rhododendrons and Orchids", "A protected forest of oak, rhododendron and bamboo, full of birds."],
    ["Off the Beaten Track", "Far fewer hikers than Sarangkot or Australian Camp."],
    ["No Permit Needed", "Panchase is outside the Annapurna Conservation Area."],
  ],
  trail:
    "A steep forest climb of about 450 m on dirt and stone path from the pass to the summit, then the same way down. The trail is shaded, damp in places and slippery after rain. The drive is long and partly on an unpaved road, which is slow and bumpy.",
  season:
    "October to December gives the clearest views and the driest trail; March and April bring the rhododendrons into flower, though haze can build. In winter the summit is cold in the morning. In the monsoon the jeep road can be impassable and the forest full of leeches.",
  faqs: [
    {
      question: "Is the drive worth it for a short walk?",
      answer: "If you want the widest Himalayan view near Pokhara and a quiet, forested summit, yes. If you prefer more walking and less driving, our Panchase – Bhadaure Hike spends a night at the pass and walks down to Bhadaure.",
    },
    {
      question: "Do we need a permit?",
      answer: "No. Panchase lies outside the Annapurna Conservation Area, so no permit is needed.",
    },
  ],
  heroImage: P.annapurnaGlow.id,
  gallery: [
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.annapurnaGlow, C.annapurnaGlow),
    g(P.sunriseClouds, C.sunriseClouds),
    g(P.cloudSea, "Above a sea of cloud, a common sight from the high ridges around Pokhara in autumn."),
  ],
  similar: ["panchase-bhadaure-hike", "lumle-chandrakot-day-hike", "sarangkot-kaskikot-naudanda-hike"],
  meta: {
    title: "Panchase Day Hike from Pokhara: Sacred Summit | Big Sky Treks",
    description: "Jeep to Panchase Bhanjyang and climb through rhododendron forest to the sacred summit of Panchase (2,517 m) for a view from Dhaulagiri to Manaslu.",
    keywords: ["Panchase day hike", "Panchase hike", "Panchase peak", "Panchase Bhanjyang", "day hike from Pokhara"],
  },
};

// ── Kahun Danda Day Hike ────────────────────────────────────────────────────

const kahunDanda: DayHike = {
  base: POKHARA,
  title: "Kahun Danda Day Hike",
  slug: "kahun-danda-day-hike",
  difficulty: "easy",
  priceClass: "short",
  fees: [],
  departureDay: "saturday",
  driveOut: { minutes: 20 },
  driveBack: { minutes: 20 },
  stops: [KAHUN_TRAILHEAD, KAHUN_DANDA, MATEPANI],
  high: 1,
  walkHours: [3.5, 4.5],
  dayTitle: `Drive to ${at(KAHUN_TRAILHEAD)}, Climb to ${at(KAHUN_DANDA)} and Walk Down to Matepani Gumba`,
  paras: [
    "Pick-up from your hotel at 8 am and a twenty-minute drive across the city to the foot of <strong>Kahun Danda</strong>, the long wooded hill that rises on the east side of Pokhara. Most visitors never come here, which is much of its charm: the trail climbs through farming villages, terraced fields and patches of forest, with the city spreading out below and the Seti River's gorge cutting through it.",
    "It is a steady climb of about 550 m, on village paths and stone steps, with the views widening as you go. After about two hours you reach the top of the hill and the old <strong>view tower of Kahun Danda</strong>, built in the late 1960s. From the tower, the whole Pokhara valley lies below you, with Phewa and Begnas lakes and the city between them, and the Himalaya runs across the north, from Dhaulagiri and the Annapurnas to Machhapuchhre and Manaslu. Many people think the view is as good as Sarangkot's, with a fraction of the crowds.",
    "After lunch at a tea house on the hill, you walk down the southern side through the villages to <strong>Matepani Gumba</strong>, the Kagyu monastery founded by monks from Manang in 1960, where you can visit the painted prayer hall before your vehicle collects you for the drive back to your hotel, at about 2 pm.",
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel and drive to the foot of Kahun Danda."],
    ["8:20 am", "Climb through the villages and forest."],
    ["10:30 am", "The view tower on Kahun Danda."],
    ["11:30 am", "Lunch at a tea house on the hill."],
    ["12:15 pm", "Walk down to Matepani Gumba and visit the monastery."],
    ["1:45 pm", "Drive back to your hotel."],
    ["2:00 pm", "Back at your hotel."],
  ],
  overview: [
    "The Kahun Danda Day Hike climbs the quiet hill on the east side of Pokhara to its old view tower, for a view over the whole valley, its lakes and the Himalaya from Dhaulagiri to Manaslu, without the crowds of Sarangkot. The trail runs through villages and terraced fields, and you come down past the Buddhist monastery of Matepani.",
    "It starts just twenty minutes from Lakeside, takes about four hours on foot and is easy enough for families.",
  ],
  highlights: [
    ["A Quieter Sarangkot", "A view over the valley and the Himalaya as good as Sarangkot's, with few other visitors."],
    ["The Whole Valley Below", "Phewa and Begnas lakes and the city between them, from the old view tower."],
    ["Village Trails", "Farms, terraces and forest on the climb from the city."],
    ["Matepani Gumba", "The painted prayer hall of the Manangi monastery on the way down."],
    ["Close to the City", "Twenty minutes from Lakeside, and done by early afternoon."],
  ],
  trail:
    "A steady climb of about 550 m on village paths, dirt trails and some stone steps, then a gentler descent through villages to Matepani. There is little shade on the upper slopes, so bring a hat and water. Easy enough for children who are used to walking.",
  season:
    "October to December and February to March give the clearest views from the tower. April and May are hot on the open slopes, and in the monsoon the paths are muddy and the mountains usually hidden.",
  faqs: [
    {
      question: "Is there a fee for the view tower?",
      answer: "Only a token fee of a few rupees, which your guide pays. There is no entry fee for the hill or the monastery.",
    },
    {
      question: "Can we go for sunrise?",
      answer: "Yes. Ask for the sunrise version: you start at about 4:30 am and reach the tower as the sun comes up over the range.",
    },
  ],
  heroImage: P.mardiFishtail.id,
  gallery: [
    g(P.mardiFishtail, C.mardiFishtail),
    g(P.terraces, C.terraces),
    g(P.fishtailGold, "Machhapuchhre in the low sun, one of the peaks on the skyline from Kahun Danda."),
    g(P.phewaMist, "Phewa Lake in the morning haze, one of the lakes you see from the top of the hill."),
  ],
  similar: ["thulakot-begnas-lake-hike", "sarangkot-day-hike", "world-peace-pagoda-hike"],
  meta: {
    title: "Kahun Danda Day Hike: Pokhara's Quiet Viewpoint | Big Sky Treks",
    description: "Climb Kahun Danda on the east side of Pokhara to its old view tower for the valley, its lakes and the Himalaya, then walk down to Matepani Gumba.",
    keywords: ["Kahun Danda hike", "Kahun Danda day hike", "Kahun hill Pokhara", "Pokhara viewpoint hike", "Matepani Gumba"],
  },
};

// ── Thulakot–Begnas Lake Hike ───────────────────────────────────────────────

const thulakot: DayHike = {
  base: POKHARA,
  title: "Thulakot–Begnas Lake Hike",
  slug: "thulakot-begnas-lake-hike",
  difficulty: "easy",
  priceClass: "standard",
  fees: [],
  departureDay: "sunday",
  driveOut: { minutes: 50 },
  driveBack: { minutes: 45 },
  stops: [KALIKASTHAN, THULAKOT, BEGNAS],
  high: 1,
  walkHours: [3, 4],
  dayTitle: `Drive to ${at(KALIKASTHAN)}, Hike up to ${at(THULAKOT)} and Down to ${at(BEGNAS)}`,
  paras: [
    "Pick-up from your hotel at 8 am and a drive of about fifty minutes east across the Pokhara valley, past the new international airport, to <strong>Kalikasthan (1,200 m)</strong>, a farming village on the hills between the city and Begnas Lake. From here the trail climbs gently through terraced fields, small orange and coffee gardens and patches of forest.",
    "After about an hour you reach the top of <strong>Thulakot (1,435 m)</strong>, a grassy hilltop with one of the best views east of the city: Begnas Lake and Rupa Lake shining in their valleys below, the Pokhara valley stretching west and, on a clear day, the whole Himalaya from Dhaulagiri across the Annapurnas and Machhapuchhre to Lamjung Himal and Manaslu. You stop here for tea and the view.",
    "From Thulakot the trail drops through villages and forest along the ridge to the shore of <strong>Begnas Lake (700 m)</strong>, the second-largest of the valley's lakes and far quieter than Phewa, ringed by forest, rice terraces and fish ponds. Lunch is a fish curry, the lake's speciality, at a restaurant by the water, and there is time for a boat on the lake before the drive back to your hotel in the middle of the afternoon.",
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel and drive to Kalikasthan."],
    ["8:50 am", "Climb through the fields to Thulakot."],
    ["10:00 am", "The view from Thulakot over Begnas, Rupa and the Himalaya."],
    ["10:45 am", "Walk down to Begnas Lake."],
    ["12:30 pm", "Fish-curry lunch by the lake."],
    ["1:30 pm", "Optional boat on Begnas Lake."],
    ["2:30 pm", "Drive back to Pokhara."],
    ["3:15 pm", "Back at your hotel."],
  ],
  overview: [
    "The Thulakot–Begnas Lake Hike walks the hills east of Pokhara to the hilltop of Thulakot, which looks down on both Begnas and Rupa lakes with the Himalaya beyond, then descends through villages to the shore of Begnas for a lakeside lunch.",
    "It is an easy, rural day away from the city's busier sights, with one short climb, wide views and the quietest of Pokhara's big lakes at the end.",
  ],
  highlights: [
    ["Two Lakes from Above", "Begnas and Rupa shining in their valleys below Thulakot."],
    ["The Himalaya from the East", "Dhaulagiri to Manaslu across the north on a clear day."],
    ["Village Countryside", "Terraces, orange and coffee gardens and farmhouses on the way."],
    ["Lunch by Begnas Lake", "A fish curry, the lake's speciality, by the water."],
    ["An Easy Day", "One short climb and a gentle descent, suitable for families."],
  ],
  trail:
    "A gentle climb of about 250 m from Kalikasthan to Thulakot on village paths, then a longer descent of about 750 m through villages and forest to Begnas Lake. The paths are good, with some loose and steep sections on the way down. Little shade on the hilltop.",
  season:
    "October to December and February to March are best for the mountain views. Winter mornings can be misty over the lakes, which often clears by mid-morning. In April and May the walk is warm, and in the monsoon the paths are muddy.",
  faqs: [
    {
      question: "Can we take a boat on Begnas Lake?",
      answer: "Yes. Boats can be hired by the hour at the lake, and an hour's row after lunch is one of the add-ons on this page.",
    },
  ],
  addons: [{ title: "Boat on Begnas Lake", description: "An hour in a rowing boat on Begnas Lake after lunch, with a boatman.", unit: "group", pricePerUnit: 10 }],
  heroImage: P.terraces.id,
  gallery: [
    g(P.terraces, "Terraced fields and farmhouses, like the villages between Kalikasthan and Begnas Lake."),
    g(P.stoneHouses, C.stoneHouses),
    g(P.sunriseClouds, C.sunriseClouds),
    g(P.fishtailGold, "Machhapuchhre in the low sun, part of the view north from Thulakot."),
  ],
  similar: ["kahun-danda-day-hike", "pokhara-valley-lake-tour", "boating-and-kayaking-on-begnas-lake"],
  meta: {
    title: "Thulakot–Begnas Lake Hike from Pokhara | Big Sky Treks",
    description: "Hike to Thulakot for the view of Begnas and Rupa lakes and the Himalaya, then down through villages to Begnas Lake for a lakeside lunch.",
    keywords: ["Thulakot hike", "Begnas Lake hike", "Thulakot Begnas hike", "Begnas Lake day trip", "day hike from Pokhara"],
  },
};

// ── Dhampus Village Day Hike ────────────────────────────────────────────────

const dhampusVillage: DayHike = {
  base: POKHARA,
  title: "Dhampus Village Day Hike",
  slug: "dhampus-village-day-hike",
  difficulty: "moderate",
  priceClass: "standard",
  fees: [ACAP_FEE],
  departureDay: "monday",
  driveOut: { minutes: 45, note: "on the Baglung highway" },
  driveBack: { minutes: 45 },
  stops: [PHEDI, DHAMPUS, DHAMPUS_TOWER, PHEDI],
  high: 2,
  walkHours: [4, 5],
  dayTitle: `Drive to ${at(PHEDI)}, Climb the Stone Steps to ${at(DHAMPUS)} and the ${at(DHAMPUS_TOWER)}, and Back Down`,
  paras: [
    "Pick-up from your hotel at 8 am and a drive of about forty-five minutes west of Pokhara on the Baglung highway to <strong>Phedi (1,130 m)</strong>, a roadside hamlet at the foot of the hill. From here the old trail climbs a long stone staircase through terraced fields and forest, about an hour and a half to two hours, with the valley opening out below you.",
    "<strong>Dhampus (1,650 m)</strong> is a large Gurung village of stone houses with slate roofs, terraces and orchards, strung along a ridge facing the Annapurna range. Your guide walks you through the village, past the school, the small temples and the houses where families dry millet and maize, and explains Gurung life and the village's long ties to the Gurkha regiments. Lunch is in a village lodge, often dal bhat made with vegetables from the family's own garden.",
    "After lunch you walk up to the <strong>Dhampus View Tower (1,795 m)</strong> above the village, for the view of Annapurna South, Hiunchuli, Machhapuchhre and the Annapurnas, with the Pokhara valley to the south. Then you walk back down through Dhampus and the stone staircase to Phedi, where your vehicle meets you for the drive back to Pokhara, arriving at about 4 pm.",
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel and drive to Phedi."],
    ["8:45 am", "Climb the stone staircase to Dhampus."],
    ["10:45 am", "A walk through the village with your guide."],
    ["12:00 pm", "Lunch in a village lodge."],
    ["1:00 pm", "The Dhampus View Tower."],
    ["2:00 pm", "Walk back down to Phedi."],
    ["3:30 pm", "Drive back to Pokhara."],
    ["4:15 pm", "Back at your hotel."],
  ],
  overview: [
    "The Dhampus Village Day Hike spends a day in one of the best-known Gurung villages of the Annapurna foothills. You climb the old stone staircase from the road to Dhampus, walk through the village with your guide to see how its families live, have lunch in a village lodge and climb to the view tower above it for Annapurna South and Machhapuchhre.",
    "It is a day about people as much as mountains, with a steady climb and a long descent, and it gives a real taste of the trekking villages without a night away.",
  ],
  highlights: [
    ["A Gurung Village", "Stone houses, slate roofs and terraces along the ridge."],
    ["Village Life", "Your guide explains Gurung customs and the village's ties to the Gurkhas."],
    ["Lunch in a Village Lodge", "Dal bhat made with the family's own vegetables."],
    ["The View Tower", "Annapurna South, Hiunchuli and Machhapuchhre from above the village."],
    ["The Old Stone Staircase", "The traditional trail between the road and the village."],
  ],
  trail:
    "A long, steady climb of about 500 m on old stone steps from Phedi to Dhampus, then up to the view tower, and the same way down. The steps are uneven and steep in places, so walking poles help on the descent. Partly shaded.",
  season:
    "October to December and February to April are best: clear views in autumn and winter, flowers and greenery in spring. The monsoon brings slippery steps, leeches and cloud.",
  faqs: [
    {
      question: "Is Dhampus in the Annapurna Conservation Area?",
      answer: "Yes. The village is inside the Annapurna Conservation Area, so an entry permit is needed; it is included in the price and your guide arranges it.",
    },
    {
      question: "Can we stay overnight in Dhampus?",
      answer: "Yes. Our Dhampus – Australian Camp Hike spends the night in Dhampus and walks on to Australian Camp the next morning.",
    },
  ],
  heroImage: P.dhampus.id,
  gallery: [
    g(P.dhampus, C.dhampus),
    g(P.stoneHouses, C.stoneHouses),
    g(P.terraces, C.terraces),
    g(P.australianCamp, "The view from Australian Camp, on the next ridge west of Dhampus."),
  ],
  similar: ["australian-camp-dhampus-day-hike", "dhampus-australian-camp-hike", "astam-hyangjakot-dhampus-hike"],
  meta: {
    title: "Dhampus Village Day Hike from Pokhara | Big Sky Treks",
    description: "Climb the old stone staircase to the Gurung village of Dhampus, explore it with your guide, have lunch in a village lodge and see the Annapurnas.",
    keywords: ["Dhampus village hike", "Dhampus day hike", "Dhampus Gurung village", "Phedi to Dhampus", "day hike from Pokhara"],
  },
};

// ── Pumdikot–Peace Pagoda Hike ──────────────────────────────────────────────

const pumdikotPagoda: DayHike = {
  base: POKHARA,
  title: "Pumdikot–Peace Pagoda Hike",
  slug: "pumdikot-peace-pagoda-hike",
  difficulty: "easy",
  priceClass: "short",
  fees: [PHEWA_BOAT],
  departureDay: "wednesday",
  driveOut: { minutes: 40 },
  driveBack: { minutes: 10, from: "Lakeside, after the boat across Phewa Lake" },
  stops: [PUMDIKOT, PEACE_PAGODA, ANADU],
  high: 0,
  walkHours: [1.5, 2],
  transport: "A rowing boat with its boatman brings you back across Phewa Lake from Anadu to Lakeside.",
  dayTitle: `Drive to ${at(PUMDIKOT)}, Walk the Ridge to the ${at(PEACE_PAGODA)}, Down to Anadu and Back across Phewa Lake by Boat`,
  paras: [
    "Pick-up from your hotel at 8 am and a forty-minute drive around Phewa Lake and up the hills on its south-west side to <strong>Pumdikot (1,350 m)</strong>, where a great statue of Shiva, 51 feet tall on a white stupa and completed in 2021, looks out over the lake. The hilltop is one of the best viewpoints around Pokhara, with Phewa Lake and the city below and the Annapurna range and Machhapuchhre across the north.",
    "From Pumdikot the trail follows the ridge east, gently downhill through the farms and hamlets of the Pumdi Bhumdi area and patches of forest, with the lake below you on the left most of the way. After about an hour you reach the <strong>World Peace Pagoda (1,100 m)</strong>, the white Japanese stupa on the ridge above the south shore. Take your shoes off for the upper terrace and walk its circuit for the view, then stop for tea at a café on the ridge.",
    "From the pagoda a stone path drops steeply through the forest, about forty-five minutes, to the landing at <strong>Anadu (822 m)</strong> on the lake shore. A rowing boat carries you back across Phewa Lake to Lakeside, about twenty minutes, and you are back at your hotel by about 12:30 pm.",
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel and drive to Pumdikot."],
    ["8:40 am", "The Shiva statue and the view."],
    ["9:15 am", "Walk east along the ridge."],
    ["10:15 am", "The World Peace Pagoda; tea on the ridge."],
    ["11:00 am", "Walk down through the forest to Anadu."],
    ["11:45 am", "Boat back across Phewa Lake to Lakeside."],
    ["12:30 pm", "Back at your hotel."],
  ],
  overview: [
    "The Pumdikot–Peace Pagoda Hike links the two great viewpoints on the hills south of Phewa Lake: the giant Shiva statue of Pumdikot and the white World Peace Pagoda. You drive up to Pumdikot, walk the ridge east through villages and forest to the pagoda, drop through the forest to the lake and cross back to Lakeside by rowing boat.",
    "It is a mostly downhill morning with views of the lake and the Annapurnas all the way, easy enough for families.",
  ],
  highlights: [
    ["The Shiva of Pumdikot", "A 51-foot statue of Shiva on its hilltop above Phewa Lake."],
    ["A Ridge Walk", "Villages and forest along the ridge, with the lake below."],
    ["The World Peace Pagoda", "The white stupa above the south shore, facing the Annapurnas."],
    ["Down Through the Forest", "A shaded stone path from the pagoda to the lake."],
    ["Back by Boat", "A rowing boat across Phewa Lake to Lakeside."],
  ],
  trail:
    "Mostly downhill: an easy ridge path from Pumdikot to the pagoda, then a steep descent of about 300 m on stone steps through the forest to the lake. The steps can be slippery after rain. Good for families.",
  season:
    "Good all year, but the mountain views are clearest from October to December and in February and March. In the monsoon the forest path is muddy and the mountains usually hidden.",
  faqs: [
    {
      question: "Is there an entry fee at Pumdikot or the pagoda?",
      answer: "No. Both are free to visit. The price includes the boat back across Phewa Lake.",
    },
    {
      question: "How is this different from the World Peace Pagoda Hike?",
      answer: "The World Peace Pagoda Hike crosses the lake by boat first and climbs to the pagoda. This hike starts higher, at Pumdikot, and walks the ridge to the pagoda, so it is longer but mostly downhill.",
    },
  ],
  heroImage: P.peacePagoda.id,
  gallery: [
    g(P.peacePagoda, C.peacePagoda),
    g(P.phewaBoats, "The boats that carry you back across Phewa Lake to Lakeside."),
    g(P.phewaDawn, C.phewaDawn),
    g(P.phewaMist, C.phewaMist),
  ],
  similar: ["world-peace-pagoda-hike", "bhumdikot-peace-pagoda-hike", "raniban-phewa-lake-forest-hike"],
  meta: {
    title: "Pumdikot–Peace Pagoda Hike, Pokhara | Big Sky Treks",
    description: "From the Shiva statue at Pumdikot, walk the ridge to the World Peace Pagoda, down through the forest to Phewa Lake and back to Lakeside by boat.",
    keywords: ["Pumdikot hike", "Pumdikot Peace Pagoda hike", "Pumdikot Shiva statue", "World Peace Pagoda hike", "Pokhara day hike"],
  },
};

// ── Raniban–Phewa Lake Forest Hike ──────────────────────────────────────────

const raniban: DayHike = {
  base: POKHARA,
  title: "Raniban–Phewa Lake Forest Hike",
  slug: "raniban-phewa-lake-forest-hike",
  difficulty: "easy",
  priceClass: "short",
  fees: [PHEWA_BOAT],
  departureDay: "thursday",
  driveOut: { minutes: 15 },
  driveBack: { minutes: 10, from: "Lakeside, after the boat across Phewa Lake" },
  stops: [DAMSIDE, RANIBAN, ANADU, SIMLE],
  high: 1,
  walkHours: [2, 2.5],
  transport: "A rowing boat with its boatman brings you back across Phewa Lake from the south shore to Lakeside.",
  dayTitle: `Drive to ${at(DAMSIDE)}, Walk the Forest Trail of Raniban along the South Shore of Phewa Lake to Anadu and ${at(SIMLE)}, and Boat Back`,
  paras: [
    "Pick-up from your hotel at 8 am and a short drive to <strong>Damside (855 m)</strong>, by the dam at the southern end of Phewa Lake, where the forest trail along the lake's south shore begins. The steep hillside above the shore is clothed in <strong>Raniban</strong>, the 'queen's forest', one of the best-preserved forests close to the city, and a community eco-trail runs through it.",
    "The trail climbs a little into the forest and then follows the slope west, in and out of side valleys, under tall trees full of birdsong: barbets, bulbuls, drongos and, if you are lucky, a kingfisher or an eagle over the lake. Every so often the trees open and Phewa Lake appears below, with Lakeside on the far shore and, on clear days, the Annapurna range and Machhapuchhre above it. Your guide points out the plants the villagers use and the birds as you go.",
    "After about an hour and a half you come down to <strong>Anadu</strong>, the landing below the World Peace Pagoda, for tea at a lakeside café, then carry on along the quiet shore and forest path to <strong>Simle (825 m)</strong>, where a rowing boat collects you for the twenty-minute crossing back to Lakeside. You are back at your hotel by about 1 pm.",
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel and drive to Damside."],
    ["8:15 am", "Into the forest of Raniban on the south-shore trail."],
    ["10:00 am", "Tea at a café at Anadu."],
    ["10:30 am", "Walk on along the shore and forest to Simle."],
    ["12:00 pm", "Boat back across Phewa Lake to Lakeside."],
    ["1:00 pm", "Back at your hotel."],
  ],
  overview: [
    "The Raniban–Phewa Lake Forest Hike follows the wooded south shore of Phewa Lake, through the 'queen's forest' of Raniban, from the dam at the end of the lake to the quiet shore at Simle, with glimpses of the lake and the Annapurnas through the trees, and a boat back to Lakeside at the end.",
    "It is a gentle, shady walk with little climbing, good for birdwatching and for hot days, and a quieter alternative to the busier trails up to the World Peace Pagoda.",
  ],
  highlights: [
    ["The Forest of Raniban", "One of the best-preserved forests close to Pokhara, on the lake's steep south shore."],
    ["Birds of the Forest", "Barbets, bulbuls, drongos and kingfishers, with eagles over the lake."],
    ["Glimpses of the Lake", "Phewa Lake and the Annapurnas through the trees."],
    ["Tea at Anadu", "A break at a lakeside café below the World Peace Pagoda."],
    ["Back by Boat", "A rowing boat across Phewa Lake to finish."],
  ],
  trail:
    "A gentle forest trail along the steep south shore, with short ups and downs in and out of side valleys and little overall climbing. It is shaded almost all the way, and muddy and slippery after rain. Good for families and hot days.",
  season:
    "Good all year. October to April is driest; winter brings the most birds to the lake. In the monsoon the forest is at its greenest but the trail is muddy and leeches are common.",
  faqs: [
    {
      question: "Is this a good hike for birdwatching?",
      answer: "Yes. Raniban is one of the best places near Pokhara for woodland birds. Bring binoculars, or book our Birdwatching in Pokhara outing for a specialist guide.",
    },
    {
      question: "Can we add the World Peace Pagoda?",
      answer: "Yes. From Anadu it is about forty-five minutes up to the pagoda; it is one of the add-ons on this page.",
    },
  ],
  addons: [{ title: "Up to the Peace Pagoda", description: "Climb from Anadu to the World Peace Pagoda and back (about 1½ hours) before walking on to Simle.", unit: "group", pricePerUnit: 10 }],
  heroImage: P.phewaMist.id,
  gallery: [
    g(P.phewaMist, C.phewaMist),
    g(P.phewaBoats, "The rowing boats that bring you back across Phewa Lake."),
    g(P.peacePagoda, "The World Peace Pagoda on the ridge above the forest of Raniban."),
    g(P.phewaDawn, C.phewaDawn),
  ],
  similar: ["world-peace-pagoda-hike", "pumdikot-peace-pagoda-hike", "birdwatching-in-pokhara"],
  meta: {
    title: "Raniban–Phewa Lake Forest Hike, Pokhara | Big Sky Treks",
    description: "A gentle forest walk through Raniban along the south shore of Phewa Lake, with glimpses of the lake and the Annapurnas, and a boat back to Lakeside.",
    keywords: ["Raniban hike", "Raniban forest", "Phewa Lake forest hike", "south shore Phewa Lake walk", "easy hike Pokhara"],
  },
};

// ── Lumle Chandrakot Day Hike ───────────────────────────────────────────────

const lumleChandrakot: DayHike = {
  base: POKHARA,
  title: "Lumle Chandrakot Day Hike",
  slug: "lumle-chandrakot-day-hike",
  difficulty: "easy",
  priceClass: "long",
  fees: [ACAP_FEE],
  departureDay: "saturday",
  driveOut: { minutes: 75, note: "on the Baglung highway" },
  driveBack: { minutes: 75 },
  stops: [LUMLE, CHANDRAKOT, BIRETHANTI, NAYAPUL],
  high: 0,
  walkHours: [3, 4],
  dayTitle: `Drive to ${at(LUMLE)}, Walk to ${at(CHANDRAKOT)} for the Modi Valley View, Down to ${at(BIRETHANTI)} and Out to ${at(NAYAPUL)}`,
  paras: [
    "Pick-up from your hotel at 7:30 am and a drive of about an hour and a quarter west on the Baglung highway, over the Naudanda ridge, to <strong>Lumle (1,600 m)</strong>, a ridge-top village known for its agricultural research centre, its tea and coffee, and for being one of the wettest places in Nepal. From the village a quiet old trail runs west along the ridge through farmland and forest.",
    "After about an hour you reach <strong>Chandrakot (1,570 m)</strong>, a village on a spur above the Modi Khola, where the view suddenly opens up the valley to Annapurna South and Hiunchuli, with Machhapuchhre to their right, and down to the river far below. It is one of the classic first views of the Annapurna treks, and few people stop to enjoy it today now that the road runs past. You have tea and lunch here, looking up the valley.",
    "In the afternoon you walk down the old stone trail from Chandrakot, steep in places, through fields and forest to <strong>Birethanti (1,035 m)</strong>, an old trailside village at the meeting of the Modi Khola and Bhurungdi Khola, the gateway to Ghandruk and Ghorepani, with its suspension bridge and stone-paved lanes. A short walk brings you out to <strong>Nayapul (1,070 m)</strong> on the highway, where your vehicle meets you for the drive back to Pokhara, arriving at about 4 pm.",
  ],
  schedule: [
    ["7:30 am", "Pick-up from your hotel and drive to Lumle."],
    ["8:45 am", "Walk west along the ridge from Lumle."],
    ["10:00 am", "Chandrakot and the view up the Modi Khola."],
    ["11:30 am", "Lunch in Chandrakot."],
    ["12:30 pm", "Walk down the old stone trail to Birethanti."],
    ["2:00 pm", "Birethanti, then on to Nayapul."],
    ["2:45 pm", "Drive back to Pokhara."],
    ["4:00 pm", "Back at your hotel."],
  ],
  overview: [
    "The Lumle Chandrakot Day Hike walks a quiet stretch of the old trading and trekking trail west of Pokhara, from the ridge-top village of Lumle to Chandrakot, where the valley of the Modi Khola opens up towards Annapurna South and Machhapuchhre, then down the old stone steps to Birethanti, the traditional start of the Annapurna treks.",
    "Since the road arrived, most trekkers drive straight past, which leaves this lovely section of the old trail almost empty. It is a mostly downhill walk, and a good way to see the gateway to the Annapurnas in a day.",
  ],
  highlights: [
    ["Chandrakot's View", "The Modi Khola valley opening up to Annapurna South, Hiunchuli and Machhapuchhre."],
    ["The Old Trail", "A quiet stretch of the historic route west, now bypassed by the road."],
    ["Lumle", "A ridge-top village of tea, coffee and an agricultural research centre."],
    ["Birethanti", "The old gateway to the Annapurna treks, with its stone lanes and suspension bridge."],
    ["Mostly Downhill", "An easy walk, with the steepest part on the descent from Chandrakot."],
  ],
  trail:
    "An easy ridge path from Lumle to Chandrakot, then a descent of about 550 m on old stone steps and dirt trail to Birethanti, steep in places. Walking poles help on the way down. The drive is long, about an hour and a quarter each way.",
  season:
    "October to December gives the clearest view up the Modi valley; February to April is also good. Lumle is famously wet in the monsoon, when the views are usually hidden and the steps slippery.",
  faqs: [
    {
      question: "Do we need a permit?",
      answer: "Yes. The walk enters the Annapurna Conservation Area, so an entry permit is needed; it is included in the price and your guide arranges it.",
    },
    {
      question: "Can we visit Ghandruk from here?",
      answer: "Not in a day. Ghandruk is a further climb from Birethanti. Our Ghandruk Village Hike spends a night there.",
    },
  ],
  heroImage: P.trekkersAnnapurnaSouth.id,
  gallery: [
    g(P.trekkersAnnapurnaSouth, "Annapurna South and Hiunchuli, the peaks that fill the view up the Modi Khola from Chandrakot."),
    g(P.ghandrukNight, "Annapurna South under the stars, the peak at the head of the Modi valley."),
    g(P.terraces, C.terraces),
    g(P.stoneHouses, C.stoneHouses),
  ],
  similar: ["ghandruk-village-hike", "sarangkot-kaskikot-naudanda-hike", "panchase-day-hike"],
  meta: {
    title: "Lumle Chandrakot Day Hike from Pokhara | Big Sky Treks",
    description: "Walk the old trail from Lumle to Chandrakot for the view up the Modi valley to Annapurna South, then down the stone steps to Birethanti.",
    keywords: ["Lumle Chandrakot hike", "Chandrakot hike", "Lumle hike", "Birethanti hike", "day hike from Pokhara"],
  },
};

export const POKHARA_DAY_HIKES: DayHike[] = [
  sarangkot,
  peacePagoda,
  sarangkotNaudanda,
  australianDhampus,
  panchase,
  kahunDanda,
  thulakot,
  dhampusVillage,
  pumdikotPagoda,
  raniban,
  lumleChandrakot,
];

/** Shown in the Hiking mega menu. */
export const POKHARA_DAY_MENU = [
  "sarangkot-day-hike",
  "world-peace-pagoda-hike",
  "australian-camp-dhampus-day-hike",
  "panchase-day-hike",
  "sarangkot-kaskikot-naudanda-hike",
  "kahun-danda-day-hike",
];
