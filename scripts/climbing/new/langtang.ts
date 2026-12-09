/**
 * New Langtang and Rolwaling climbs: Baden-Powell Scout Peak, Yubra Himal,
 * the Langtang Valley & Yala Peak programme, the Yala–Naya Kanga pair, and
 * Chekigo above Na in the Rolwaling.
 *
 * The Kathmandu days, the walk up the Langtang valley and the walk out are
 * the October Langtang days, shared so every Langtang climb reads the same.
 */
import { CHARIKOT, KYANJIN_GOMPA, LANGSHISHA_KHARKA, NA_GAON, BEDING, SIMIGAON } from "../places";
import {
  arrivalDay, briefingDay, departureDay, driveToSyabrubesi, kyanjinAcclimatisation, langtangApproach,
  langtangWalkOut, nayaKangaPeakClimbing, yalaPeakClimbing,
} from "../langtang-peaks";
import { ROLWALING_PERMITS, rolwalingApproach } from "../rolwaling";
import { KATHMANDU, p, type Climb, type ClimbDay } from "../types";
import {
  FAQ_COMMS, FAQ_COMPANY, FAQ_GEAR_RENTAL, KIT_PEAK, KTM, day, departure, faqSherpa, insuranceSection, stop, type Section,
} from "./kit";

const LANGTANG_PERMITS = "Langtang National Park entry permit and the Trekkers' Information Management System (TIMS) card";
const nma = (peak: string) => `Nepal Mountaineering Association climbing permit for ${peak}, ${LANGTANG_PERMITS}.`;

const PT = {
  tserkoRi: { lng: 85.6081, lat: 28.2033 }, // approx
  bpBc: { lng: 85.5481, lat: 28.1814 }, // approx
  bpHc: { lng: 85.5392, lat: 28.1728 }, // approx
  bp: { lng: 85.5336, lat: 28.1664 },
  yubraBc: { lng: 85.5711, lat: 28.2453 }, // approx
  yubraC1: { lng: 85.5728, lat: 28.2589 }, // approx
  yubra: { lng: 85.5719, lat: 28.2722 }, // approx, from the peak's UTM reference
  chekigoBc: { lng: 86.4292, lat: 27.9042 }, // approx
  chekigoHc: { lng: 86.4339, lat: 27.9147 }, // approx
  chekigo: { lng: 86.4389, lat: 27.9256 }, // approx
  chetchet: { lng: 86.2997, lat: 27.7031 },
};

const S = {
  kyanjin: stop("Kyanjin Gompa", 3870, KYANJIN_GOMPA, "A monastery settlement at the head of the Langtang valley, ringed by peaks and glaciers."),
  lamaHotel: stop("Lama Hotel", 2470, langtangWalkOut[0], "A cluster of lodges in deep forest on the north bank of the Langtang Khola."),
  bpBc: stop("Baden-Powell Peak Base Camp", 4500, PT.bpBc, "A tented camp on the south side of the Langtang valley, below Baden-Powell Scout Peak and Naya Kanga."),
  bpHc: stop("Baden-Powell Peak High Camp", 5000, PT.bpHc, "A small high camp on moraine and snow below the north side of the peak."),
  yubraBc: stop("Yubra Himal Base Camp", 4900, PT.yubraBc, "A tented camp on the moraine north of Kyanjin Gompa, below the glaciers of the Langtang Himal."),
  yubraC1: stop("Yubra Himal Camp 1", 5500, PT.yubraC1, "A camp at the edge of the glacier below Yubra Himal's south face."),
  na: stop("Na Gaon", 4180, NA_GAON, "The highest village in the Rolwaling, a summer settlement at the foot of the Trakarding glacier."),
  chekigoBc: stop("Chekigo Base Camp", 4900, PT.chekigoBc, "A tented camp on the slopes north of Na, below the south face of Chekigo."),
  chekigoHc: stop("Chekigo High Camp", 5600, PT.chekigoHc, "An exposed camp on the glacier below Chekigo's summit ridge, on the Tibetan border."),
  beding: stop("Beding", 3690, BEDING, "The main village of the Rolwaling, a cluster of stone houses and a gompa on the valley floor."),
  simigaon: stop("Simigaon", 2000, SIMIGAON, "A Sherpa and Tamang village on a shelf high above the Tamakoshi."),
  charikot: stop("Charikot", 1970, CHARIKOT, "The district town of Dolakha, on a ridge facing Gauri Shankar."),
};

const LANGTANG_BEST_TIME: Section = {
  heading: "Best Time to Climb",
  content:
    "<p><strong>March to May</strong> and <strong>late September to November</strong>. Autumn after the monsoon gives the clearest skies and the firmest snow; spring is warmer, with rhododendron in the lower valley and more fresh snow on the peaks.</p>" +
    "<p>The Langtang is closer to the monsoon than Manang and wetter from June to mid-September, when cloud sits on the peaks and the trail below Lama Hotel is slippery. December and January bring settled, very cold weather and are possible for the lower peaks.</p>",
};

const toKyanjinAcclimatised = [arrivalDay, briefingDay, driveToSyabrubesi, ...langtangApproach, kyanjinAcclimatisation];
const [lamaToSyabrubesi, syabrubesiToKathmandu] = [langtangWalkOut[1], langtangWalkOut[2]];

function downToLamaHotel(from: typeof S.bpBc): ClimbDay {
  return day(`Descend from ${from.name} (${from.m.toLocaleString("en-US")} m) to Kyanjin Gompa and Trek to Lama Hotel (2,470 m)`, S.lamaHotel, [
    "A long descending day that gets you off the mountain and back into the trees. Camp comes down after breakfast and the group drops to <strong>Kyanjin Gompa</strong>, where the porters reorganise the loads over an early lunch.",
    "From there the trail runs back down the open valley past Langtang village and the avalanche memorial, then into the forest below Ghoda Tabela.",
    "Around 7 to 8 hours, hard on the knees rather than the lungs. The thick air at 2,470 m after nights in tents above 4,500 m is its own reward. Overnight in a lodge at Lama Hotel.",
  ]);
}

// ── Langtang Valley & Yala Peak ──────────────────────────────────────────────

export const langtangValleyAndYala: Climb = {
  region: "Langtang Region",
  price: 1890,
  difficulty: "moderate",
  maxAltitude: 5520,
  grade: "PD",
  center: [85.56, 28.2],
  zoom: 10.5,
  content: {
    slug: "langtang-valley-and-yala-peak-climbing",
    title: "Langtang Valley & Yala Peak Climbing",
    overview:
      "<p>The full Langtang Valley trek with a snow summit at the top of it. The valley is one of the closest to Kathmandu and one of the most beautiful in Nepal — forest gorge, open yak pastures, the rebuilt Tamang village of Langtang and the monastery and cheese factory at <strong>Kyanjin Gompa</strong> — and this programme gives it the time it deserves: <strong>Kyanjin Ri</strong>, the walk up the glacier valley to <strong>Langshisha Kharka</strong>, and <strong>Tserko Ri (4,984 m)</strong>, before the climb.</p>" +
      "<p>The climb is <strong>Yala Peak (5,520 m)</strong>, the easiest snow summit in Nepal that is worth the trip: a slope under 35 degrees from a high camp at 5,000 m, roped in crampons, with a view across the border to <strong>Shishapangma (8,027 m)</strong>. By the time you climb it you have spent a week in the valley and been to nearly 5,000 m twice, which is why it suits first-time climbers and trekkers who want a summit without a technical route.</p>",
    highlights: [
      ["Summit Yala Peak (5,520 m)", "A gentle snow summit with Shishapangma across the Tibetan border."],
      ["The Whole Langtang Valley", "Lama Hotel, Langtang village, Kyanjin Gompa and the glacier valley to Langshisha Kharka."],
      ["Tserko Ri (4,984 m) and Kyanjin Ri (4,773 m)", "Two viewpoint climbs above Kyanjin, and the best acclimatisation for the peak."],
      ["Langtang Lirung (7,227 m)", "The great peak at the head of the valley, in view for most of the trip."],
      ["Close to Kathmandu", "A day's drive to the trailhead, with no flight to wait for."],
    ],
    sections: [
      LANGTANG_BEST_TIME,
      yalaPeakClimbing.content.sections[1], // Yala difficulty
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>No previous climbing experience is needed. You should be fit enough to walk six hours a day at altitude, and your guide teaches crampons, the ice axe and fixed-line technique at base camp and high camp before the summit.</p>" +
          "<p>The acclimatisation is the point of the longer programme: three nights at <strong>Kyanjin Gompa (3,870 m)</strong> with Kyanjin Ri (4,773 m), Langshisha Kharka and Tserko Ri (4,984 m), then base camp at 4,600 m and high camp at 5,000 m. By summit morning you have already been within 550 m of the top.</p>",
      },
      insuranceSection("6,000 m", "Helicopters reach Kyanjin Gompa routinely and can land near base camp in good weather, against a guarantee of payment."),
      KIT_PEAK,
    ],
    faqs: [
      { question: "How is this different from Yala Peak Climbing?", answer: "It adds two days in the upper Langtang valley before the climb: the walk to Langshisha Kharka below the Langtang glacier, and Tserko Ri (4,984 m). The climb itself is the same; the trek around it is fuller and the acclimatisation is better." },
      { question: "Is Yala Peak suitable for beginners?", answer: "Yes. It is the most straightforward permitted snow peak in Nepal: a slope under 35 degrees with a short rocky step near the top, climbed roped and in crampons after training at base camp. It is a real summit, but not a technical one." },
      { question: "What is Tserko Ri?", answer: "A rocky viewpoint of 4,984 m above Kyanjin Gompa, reached in four to five hours. The view takes in Langtang Lirung, Langshisha Ri, Dorje Lakpa and the glaciers at the head of the valley, and it is the best acclimatisation day of the trip." },
      { question: "Where do we sleep?", answer: "In lodges all the way to Kyanjin Gompa and back, and in tents for two nights at Yala base camp (4,600 m) and high camp (5,000 m)." },
      { question: "How far is the trailhead from Kathmandu?", answer: "Syabrubesi is seven to eight hours by road. There is no flight, so the trip cannot be delayed by weather at an airstrip." },
      { question: "What will I see from the summit?", answer: "Shishapangma (8,027 m) across the border in Tibet, and around you Langtang Lirung, Langtang Ri, Dorje Lakpa, Gangchenpo and Naya Kanga." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every three climbers on summit day, alongside your licensed guide."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      transport: ["Private vehicle between Kathmandu and Syabrubesi in both directions."],
      cityAccommodation: ["Three nights of accommodation in Kathmandu with breakfast."],
      camping: "Tented accommodation at Yala base camp (4,600 m) and high camp (5,000 m), with a mess tent, kitchen tent and toilet tent.",
      permits: nma("Yala Peak"),
      sherpa: "One climbing Sherpa for every three climbers on summit day, with all their equipment, wages and insurance.",
      extra: ["Cook and kitchen crew for the camping nights.", "Crampon, ice axe and fixed-line instruction at base camp and high camp."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu." },
    porterDays: 13,
    gearRentalDays: 13,
    fixedDepartureDay: "friday",
    itineraryDescription:
      "A 17-day itinerary through the whole Langtang valley — Kyanjin Ri, Langshisha Kharka and Tserko Ri — to the summit of Yala Peak (5,520 m).",
    inExDescription:
      "Road transfers, Kathmandu hotel nights, teahouse and tented accommodation, three meals a day on the trek, the NMA climbing permit, Langtang National Park and TIMS, a licensed climbing guide with Sherpa support and the group climbing equipment are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Mar-May, Sep-Nov",
    meta: {
      title: "Langtang Valley & Yala Peak Climbing – 17 Days",
      description:
        "Trek the whole Langtang valley — Kyanjin Ri, Langshisha Kharka and Tserko Ri — then climb Yala Peak (5,520 m), a beginner-friendly snow summit. 17 days from Kathmandu.",
      keywords: "langtang valley and yala peak climbing, langtang yala peak, yala peak 5520m, beginner peak climbing nepal, tserko ri",
      tags: "Langtang Valley, Yala Peak, Tserko Ri, Langtang Region, Combined Climb",
    },
  },
  days: [
    ...toKyanjinAcclimatised,
    day("Excursion to Langshisha Kharka (4,160 m) and Return to Kyanjin Gompa (3,870 m)", S.kyanjin, [
      "A long, easy day up the glacier valley east of Kyanjin, on a herders' trail along the Langtang Khola past yak pastures and the snout of the <strong>Langtang glacier</strong>.",
      "<strong>Langshisha Kharka (4,160 m)</strong> is a summer grazing meadow at the junction of two glaciers, with <strong>Langshisha Ri</strong> and the peaks of the Tibetan border closing the head of the valley.",
      "Back to Kyanjin in the late afternoon. Around 7 to 8 hours of gentle walking — good acclimatisation without much height gain. Overnight at Kyanjin Gompa.",
    ], { pin: LANGSHISHA_KHARKA }),
    day("Climb Tserko Ri (4,984 m) and Return to Kyanjin Gompa (3,870 m)", S.kyanjin, [
      "An early start for <strong>Tserko Ri (4,984 m)</strong>, the higher of Kyanjin's two viewpoints, climbing east of the village through yak pastures and then up a long rocky ridge to the prayer flags.",
      "From the top the whole head of the valley is laid out: <strong>Langtang Lirung</strong>, Kimshung, Langshisha Ri, Dorje Lakpa, the glaciers — and across the valley to the north-east, the snow slope of <strong>Yala Peak</strong> that you will climb.",
      "Back down to Kyanjin for a late lunch and an afternoon kit check with your guide. Around 7 hours. Overnight at Kyanjin Gompa.",
    ], { elevation: 4984, pin: PT.tserkoRi }),
    ...yalaPeakClimbing.days.slice(7, 10), // base camp, high camp, summit and descent to Kyanjin
    day("Reserve Day at Kyanjin Gompa (3,870 m)", S.kyanjin, [
      "The contingency day, held for a weather-shortened summit attempt. If yesterday was turned back, the group returns to high camp today and climbs tomorrow.",
      "If the summit is done, it becomes a rest day in one of the best places in Nepal to spend one: the monastery, the yak cheese factory, and a slow walk along the moraine.",
      "Most groups do very little, which after a summit day is the correct choice. Overnight at Kyanjin Gompa.",
    ]),
    ...langtangWalkOut,
    departureDay,
  ],
};

// ── Yala Peak & Naya Kanga ───────────────────────────────────────────────────

const nayaKangaTraining = {
  ...nayaKangaPeakClimbing.days[8],
  html: nayaKangaPeakClimbing.days[8].html.replace(
    "and the reason this itinerary is sixteen days rather than twelve",
    "and worth a full day even after Yala, because Naya Kanga's headwall is steeper and its descent more serious",
  ),
};

export const yalaAndNayaKanga: Climb = {
  region: "Langtang Region",
  price: 2690,
  difficulty: "challenging",
  maxAltitude: 5844,
  grade: "PD then PD+",
  center: [85.56, 28.2],
  zoom: 10.5,
  content: {
    slug: "yala-peak-and-naya-kanga-climbing",
    title: "Yala Peak & Naya Kanga Climbing",
    overview:
      "<p>Two summits either side of the Langtang valley from one base at <strong>Kyanjin Gompa</strong>. <strong>Yala Peak (5,520 m)</strong> comes first, on the north side: a gentle snow slope that teaches the crampon and rope work on easy ground. Then the team crosses the valley and climbs <strong>Naya Kanga (5,844 m)</strong>, the peak above the Ganja La on the south side — a steeper glacier face of 30 to 45 degrees with a fixed-rope headwall and a short exposed ridge, graded <strong>PD+</strong>.</p>" +
      "<p>The pairing is what makes it work. Yala acclimatises you to 5,500 m and makes the technique automatic, so by the time you are on Naya Kanga's headwall the only new thing is the angle. Twenty days from Kathmandu, with a reserve day for each peak and the whole Langtang valley on the way in and out.</p>",
    highlights: [
      ["Two Summits From Kyanjin Gompa", "Yala Peak (5,520 m) and Naya Kanga (5,844 m), either side of the Langtang valley."],
      ["A Natural Progression", "An easy snow slope first, then a steeper glacier face with a fixed-rope headwall."],
      ["Langtang Lirung Across the Valley", "The 7,227 m peak at the head of the valley, directly opposite Naya Kanga's summit."],
      ["Shishapangma From Yala", "The 8,027 m peak across the Tibetan border, in view from the first summit."],
      ["The Langtang Valley", "Forest gorge, yak pastures and the monastery at Kyanjin, a day's drive from Kathmandu."],
    ],
    sections: [
      LANGTANG_BEST_TIME,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p><strong>Yala Peak</strong> is graded <strong>PD</strong>: a snow slope that stays under 35 degrees from high camp at 5,000 m, with a short rocky step near the top. Summit day is ten to twelve hours including the descent to Kyanjin.</p>" +
          "<p><strong>Naya Kanga</strong> is <strong>PD+</strong>: moraine and lower glacier from high camp at 5,100 m, then a face that steepens from 30 to around 45 degrees, with fixed rope on the headwall and a short exposed ridge to the summit. Summit day is ten to fourteen hours, and the descent of the face is where the concentration matters most.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>No previous climbing experience is required, but you should be fit for long days at altitude and comfortable on exposed ground. Instruction starts at Yala base camp and continues with a full training day at Naya Kanga base camp, concentrating on the fixed line and the abseil.</p>" +
          "<p>Acclimatisation builds through the valley to Kyanjin Gompa with Kyanjin Ri (4,773 m), then Yala's high camp at 5,000 m and summit at 5,520 m, a rest day at Kyanjin, and Naya Kanga's base camp at 4,400 m and high camp at 5,100 m.</p>",
      },
      insuranceSection("6,000 m", "Helicopters reach Kyanjin Gompa routinely and can land near both base camps in good weather, against a guarantee of payment."),
      KIT_PEAK,
    ],
    faqs: [
      { question: "Why climb Yala before Naya Kanga?", answer: "Yala is lower and easier, so it acclimatises you to 5,500 m and makes the crampon and rope work familiar before Naya Kanga's steeper face. The other way round would put the hardest climbing first." },
      { question: "Can I climb just one of the two?", answer: "Yes. Anyone who wants to stop after Yala can rest at Kyanjin Gompa while the group climbs Naya Kanga, and rejoin for the walk out." },
      { question: "Where is Naya Kanga?", answer: "On the south side of the Langtang valley, above the Ganja La (5,122 m) — the pass between Langtang and Helambu. It is also called Ganja La Chuli." },
      { question: "How steep is Naya Kanga's headwall?", answer: "Around 45 degrees at its steepest, climbed on fixed rope. It is the section that makes the peak PD+ rather than PD." },
      { question: "Where do we sleep?", answer: "In lodges to Kyanjin Gompa and back, and in tents at Yala base camp and high camp, and at Naya Kanga base camp and high camp." },
      { question: "How long is the trip?", answer: "Twenty days from Kathmandu, including a reserve day for each peak and a rest day at Kyanjin between them." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every three climbers on Yala and every two on Naya Kanga."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      transport: ["Private vehicle between Kathmandu and Syabrubesi in both directions."],
      cityAccommodation: ["Three nights of accommodation in Kathmandu with breakfast."],
      camping: "Tented accommodation at Yala base camp (4,600 m) and high camp (5,000 m), and at Naya Kanga base camp (4,400 m) and high camp (5,100 m), with a mess tent, kitchen tent and toilet tent.",
      permits: `Nepal Mountaineering Association climbing permits for Yala Peak and Naya Kanga, ${LANGTANG_PERMITS}.`,
      sherpa: "One climbing Sherpa for every three climbers on Yala Peak and every two on Naya Kanga, with all their equipment, wages and insurance.",
      extra: ["Cook and kitchen crew for the camping nights.", "Climbing instruction at Yala base camp and a full training day at Naya Kanga base camp."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu." },
    porterDays: 16,
    gearRentalDays: 15,
    fixedDepartureDay: "sunday",
    itineraryDescription:
      "A 20-day itinerary climbing Yala Peak (5,520 m) and then Naya Kanga (5,844 m) from Kyanjin Gompa, with a reserve day for each peak.",
    inExDescription:
      "Road transfers, Kathmandu hotel nights, teahouse and tented accommodation, three meals a day on the trek, both NMA climbing permits, Langtang National Park and TIMS, a licensed climbing guide with Sherpa support and the group climbing equipment are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Mar-May, Sep-Nov",
    meta: {
      title: "Yala Peak & Naya Kanga Climbing – 20 Days",
      description:
        "Climb Yala Peak (5,520 m) and then Naya Kanga (5,844 m) from Kyanjin Gompa in the Langtang valley — an easy snow summit and a PD+ glacier face. 20 days from Kathmandu.",
      keywords: "yala peak and naya kanga climbing, yala naya kanga, naya kanga 5844m, two peaks langtang, ganja la chuli",
      tags: "Yala Peak, Naya Kanga, Langtang Region, Combined Climb",
    },
  },
  days: [
    ...toKyanjinAcclimatised,
    ...yalaPeakClimbing.days.slice(7, 10), // Yala base camp, high camp, summit and descent to Kyanjin
    day("Rest Day at Kyanjin Gompa (3,870 m)", S.kyanjin, [
      "A rest day between the two peaks, and one most people are glad of after Yala's summit day.",
      "It also serves as the reserve day for Yala: if the first attempt was turned back by weather, the group returns to high camp today and climbs tomorrow, and the rest of the itinerary moves back by a day.",
      "If Yala is done, the day goes on the monastery, the yak cheese factory, a slow lunch in the sun and a kit check for Naya Kanga. Overnight at Kyanjin Gompa.",
    ]),
    nayaKangaPeakClimbing.days[7], // Kyanjin to Naya Kanga base camp
    nayaKangaTraining,
    ...nayaKangaPeakClimbing.days.slice(9, 13), // high camp, summit, reserve, descent to Lama Hotel
    lamaToSyabrubesi,
    syabrubesiToKathmandu,
    departureDay,
  ],
};

// ── Baden-Powell Scout Peak ──────────────────────────────────────────────────

export const badenPowellScoutPeak: Climb = {
  region: "Langtang Region",
  price: 2290,
  difficulty: "challenging",
  maxAltitude: 5890,
  grade: "PD+",
  center: [85.55, 28.19],
  zoom: 10.5,
  content: {
    slug: "baden-powell-scout-peak-climbing",
    title: "Baden Powell Scout Peak Climbing",
    overview:
      "<p><strong>Baden-Powell Scout Peak (5,890 m)</strong> stands on the south side of the Langtang valley, a neighbour of Naya Kanga above <strong>Kyanjin Gompa</strong>. It was known as <strong>Urkema Peak</strong> until 2007, when Nepal renamed it for the centenary of Scouting in honour of Robert Baden-Powell, and an international Scout expedition made the first ascent that September. It remains one of the quietest permitted peaks in the Langtang.</p>" +
      "<p>The climb is a <strong>snow and glacier route on the peak's north side</strong>, from a high camp at about 5,000 m, roped and with fixed line where the slope steepens toward the summit. The approach is the Langtang valley trek — forest gorge, Langtang village, Kyanjin Gompa and Kyanjin Ri — and from the top <strong>Langtang Lirung, Shishapangma and the Jugal Himal</strong> are all in view.</p>",
    highlights: [
      ["Summit Baden-Powell Scout Peak (5,890 m)", "A quiet snow and glacier summit above the Langtang valley, renamed for Scouting's centenary."],
      ["A Peak With a Story", "Formerly Urkema Peak, first climbed by an international Scout expedition in 2007."],
      ["Langtang Lirung Across the Valley", "The 7,227 m peak at the head of the valley, opposite the summit."],
      ["The Langtang Valley Trek", "Lama Hotel, Langtang village and Kyanjin Gompa on the way in and out."],
      ["Few Other Climbers", "A permitted peak that sees a fraction of Yala's traffic."],
    ],
    sections: [
      LANGTANG_BEST_TIME,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Baden-Powell Scout Peak is graded <strong>PD+</strong>. From high camp the route crosses moraine and a glacier roped as a team, then climbs a <strong>snow slope of 35 to 45 degrees</strong> to the summit, with fixed line on the steeper upper section. Summit day is eight to ten hours from high camp and back to base camp.</p>" +
          "<p>Heights published for the peak range from about 5,700 m to 5,890 m, depending on the survey; 5,890 m is the figure on the permit. The climbing is similar in character to Naya Kanga next door — a step up from Yala, but without technical rock or a long headwall.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>No previous climbing experience is required, though a trek above 5,000 m beforehand is an advantage. Your guide runs a full training day at base camp covering crampons, ice axe and self-arrest, roped glacier travel and fixed-line technique.</p>" +
          "<p>The profile follows the Langtang valley: Lama Hotel, Langtang village and Kyanjin Gompa with the climb of Kyanjin Ri (4,773 m), then two nights at base camp at 4,500 m including the training day, and high camp at 5,000 m before the summit.</p>",
      },
      insuranceSection("6,000 m", "Helicopters reach Kyanjin Gompa routinely and can land near base camp in good weather, against a guarantee of payment."),
      KIT_PEAK,
    ],
    faqs: [
      { question: "Why is it called Baden-Powell Scout Peak?", answer: "The Government of Nepal renamed the peak, previously Urkema Peak, in 2007 for the centenary of the Scout movement, in honour of its founder Robert Baden-Powell. An international Scout expedition made the first ascent on 12 September 2007." },
      { question: "Do I need to be a Scout to climb it?", answer: "No. It is an ordinary permitted peak open to any climber. Scout and youth groups do organise expeditions to it, and we are glad to run one." },
      { question: "How high is it exactly?", answer: "Figures from about 5,700 m to 5,890 m are published. The permit and the Nepal Scouts' figure is 5,890 m, which is what this page uses." },
      { question: "How does it compare with Yala Peak and Naya Kanga?", answer: "Harder than Yala, which is a gentle snow slope, and similar in character to Naya Kanga, its neighbour: a glacier and a steeper snow slope with fixed line near the top." },
      { question: "Where are the camps?", answer: "Base camp at about 4,500 m on the south side of the valley above Kyanjin Gompa, and a high camp at about 5,000 m below the peak's north side. Both are tented, with a cook crew." },
      { question: "Can I combine it with Naya Kanga?", answer: "Yes. The two peaks are neighbours and share much of the approach; climbing both adds about four days. We are glad to quote it." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every two climbers above base camp, because few other teams use the route."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      transport: ["Private vehicle between Kathmandu and Syabrubesi in both directions."],
      cityAccommodation: ["Three nights of accommodation in Kathmandu with breakfast."],
      camping: "Tented accommodation at base camp (4,500 m) and high camp (5,000 m), with a mess tent, kitchen tent and toilet tent.",
      permits: nma("Baden-Powell Scout Peak"),
      sherpa: "One climbing Sherpa for every two climbers above base camp, with all their equipment, wages and insurance.",
      extra: ["Cook and kitchen crew for the camping nights.", "A full training day at base camp."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu." },
    porterDays: 12,
    gearRentalDays: 12,
    fixedDepartureDay: "thursday",
    itineraryDescription:
      "A 16-day itinerary up the Langtang valley to the summit of Baden-Powell Scout Peak (5,890 m), formerly Urkema Peak, from a base camp above Kyanjin Gompa.",
    inExDescription:
      "Road transfers, Kathmandu hotel nights, teahouse and tented accommodation, three meals a day on the trek, the NMA climbing permit, Langtang National Park and TIMS, a licensed climbing guide with Sherpa support and the group climbing equipment are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Mar-May, Sep-Nov",
    meta: {
      title: "Baden Powell Scout Peak Climbing (5,890 m) – 16 Days",
      description:
        "Climb Baden-Powell Scout Peak (5,890 m), formerly Urkema Peak, above Kyanjin Gompa in the Langtang valley — a quiet PD+ snow and glacier summit. 16 days from Kathmandu.",
      keywords: "baden powell scout peak climbing, baden powell peak, urkema peak, langtang peak climbing, 5890m peak nepal",
      tags: "Baden-Powell Scout Peak, Urkema Peak, Langtang Region, Peak Climbing",
    },
  },
  days: [
    ...toKyanjinAcclimatised,
    day("Trek from Kyanjin Gompa (3,870 m) to Baden-Powell Peak Base Camp (4,500 m)", S.bpBc, [
      "Across to the south side of the valley: down from Kyanjin to the Langtang Khola, over the bridge, and up the yak trails on the far flank toward the peaks above the Ganja La.",
      "The climb is steady through juniper scrub and then onto moraine, with the whole north side of the valley — <strong>Langtang Lirung</strong>, Kimshung and the glacier — opening up behind you.",
      "<strong>Base camp (4,500 m)</strong> is a shelf below the peak with water nearby. Around 4 to 5 hours. Overnight in tents.",
    ]),
    day("Training and Acclimatisation Day at Base Camp (4,500 m)", S.bpBc, [
      "A full day of climbing school on the snow above camp: crampon technique, ice axe and self-arrest, moving as a rope team with correct spacing, and the fixed line — ascending with a jumar, changing over at an anchor, and abseiling.",
      "The descent technique gets the most time, because on a peak with few other teams the guide wants every climber able to manage it on their own.",
      "In the afternoon the crew carries to high camp while you rest. Overnight at base camp.",
    ]),
    day("Trek from Base Camp (4,500 m) to Baden-Powell Peak High Camp (5,000 m)", S.bpHc, [
      "A short, steep move of 500 m on moraine and old snow to <strong>high camp (5,000 m)</strong>, below the peak's north side, in three to four hours.",
      "Your guide walks the first section of the route with the group in the afternoon so that the start is familiar in the dark.",
      "Early dinner and an early night. Overnight at high camp.",
    ]),
    day("Summit Baden-Powell Scout Peak (5,890 m) and Descend to Base Camp (4,500 m)", S.bpBc, [
      "Away around three, roped and in crampons, across the moraine and onto the glacier by headlamp.",
      "The slope steepens toward the top to 35 to 45 degrees, with fixed line on the upper section. The summit of <strong>Baden-Powell Scout Peak (5,890 m)</strong> looks across the valley to <strong>Langtang Lirung</strong>, north over the border to <strong>Shishapangma</strong>, and east to Dorje Lakpa and the Jugal Himal, with Naya Kanga close by.",
      "Back down to high camp and on to base camp. Eight to ten hours. Overnight at base camp.",
    ], { elevation: 5890, pin: PT.bp }),
    day("Reserve Day at Baden-Powell Peak Base Camp (4,500 m)", S.bpBc, [
      "The contingency day, held for a second attempt if the first was turned back by weather or fresh snow.",
      "If the summit is already done, it is a rest day at base camp, and those with energy can walk up toward the Ganja La for the view south into Helambu.",
      "The crew begins breaking down high camp. Overnight at base camp.",
    ]),
    downToLamaHotel(S.bpBc),
    lamaToSyabrubesi,
    syabrubesiToKathmandu,
    departureDay,
  ],
};

// ── Yubra Himal ──────────────────────────────────────────────────────────────

export const yubraHimalExpedition: Climb = {
  region: "Langtang Region",
  price: 3250,
  difficulty: "difficult",
  maxAltitude: 6048,
  grade: "AD-",
  center: [85.56, 28.23],
  zoom: 10.5,
  content: {
    slug: "yubra-himal-expedition",
    title: "Yubra Himal Expedition",
    overview:
      "<p><strong>Yubra Himal (6,048 m)</strong> — Langtang Yubra — rises north of <strong>Kyanjin Gompa</strong>, east-north-east of Langtang Lirung, at the head of the side glaciers above the valley. It has been on the permitted list since 2002 but sees very few ascents; the Himalayan Database records its first ascent as recently as 2018. It is the Langtang's quiet 6,000 m peak: a <strong>glacier and snow face</strong> from a camp at 5,500 m, with steeper ground near the summit.</p>" +
      "<p>We run it as a small expedition rather than a trekking-peak dash: base camp at 4,900 m, a carry to Camp 1 and a rest day before the summit push, and a reserve day. The approach is the Langtang valley trek, so the trip combines one of the classic walks of Nepal with a summit almost nobody else will be on, and the top looks straight at <strong>Langtang Lirung</strong> and across the border to <strong>Shishapangma</strong>.</p>",
    highlights: [
      ["Summit Yubra Himal (6,048 m)", "A rarely climbed 6,000 m peak above Kyanjin Gompa, first recorded summit in 2018."],
      ["A Small Expedition", "A carry to Camp 1, a rest day and a summit push — time to climb it properly."],
      ["Langtang Lirung Up Close", "The 7,227 m peak next door, seen from the glacier and the summit."],
      ["Shishapangma Across the Border", "The 8,027 m peak in Tibet, in view from the top."],
      ["The Langtang Valley", "Forest, yak pastures and Kyanjin Gompa on the walk in, a day's drive from Kathmandu."],
    ],
    sections: [
      LANGTANG_BEST_TIME,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Yubra Himal is graded around <strong>AD-</strong>. From Camp 1 at about 5,500 m the route climbs a crevassed glacier roped, then a <strong>snow and ice face of 40 to 50 degrees</strong> toward the summit, with fixed line on the steeper sections. Summit day is ten to twelve hours from Camp 1 and back to base camp.</p>" +
          "<p>Because so few teams climb it, there is no established track and the route is found and fixed by our own Sherpa team. Heights published for Yubra range from 6,035 m to 6,048 m; a separate, higher summit to the north (6,264 m) is unclimbed and is not this route.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for previous crampon and rope experience — a trekking peak such as Yala, Naya Kanga or Island Peak, or an alpine course — and fitness for long days above 5,000 m. Your guide runs a training day at base camp before the carry.</p>" +
          "<p>The acclimatisation follows the valley to Kyanjin Gompa with Kyanjin Ri (4,773 m), then base camp at 4,900 m, a training day, a carry to Camp 1 at 5,500 m and back, a rest day, and a night at Camp 1 before the summit.</p>",
      },
      insuranceSection("6,500 m", "Helicopters reach Kyanjin Gompa routinely and can land near base camp in good weather, against a guarantee of payment."),
      KIT_PEAK,
    ],
    faqs: [
      { question: "Is Yubra Himal really a first-ascent-era peak?", answer: "Nearly. It has been permitted since 2002, but the Himalayan Database records its first ascent in October 2018, and very few teams have attempted it since. You will almost certainly be the only party on the mountain." },
      { question: "Why is it called an expedition?", answer: "Because it is run like one on a small scale: a base camp for several nights, a carry to Camp 1 and back, a rest day, and then the summit push. It is still a Nepal Mountaineering Association peak, not a royalty peak." },
      { question: "What experience do I need?", answer: "Previous crampon and rope experience on a trekking peak or an alpine course. The upper face is steeper than Yala's or Naya Kanga's, and the route is fixed by our own team rather than following a track." },
      { question: "Where is base camp?", answer: "On the moraine north of Kyanjin Gompa at about 4,900 m, three to four hours from the lodges, with Camp 1 at about 5,500 m at the edge of the glacier." },
      { question: "What is the other Yubra summit?", answer: "There is a higher, unclimbed point of about 6,264 m to the north that some lists also call Yubra. This trip climbs Langtang Yubra, 6,048 m, the permitted summit." },
      { question: "Can I combine it with Langshisha Ri?", answer: "Yes — Langshisha Ri is further up the same valley, and a combined trip adds about a week. We are glad to quote it." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every two climbers above base camp, because the route is found and fixed by our own team."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      transport: ["Private vehicle between Kathmandu and Syabrubesi in both directions."],
      cityAccommodation: ["Three nights of accommodation in Kathmandu with breakfast."],
      camping: "Tented accommodation at Yubra Himal base camp (4,900 m) and Camp 1 (5,500 m), with a mess tent, kitchen tent and toilet tent.",
      permits: nma("Yubra Himal"),
      sherpa: "One climbing Sherpa for every two climbers above base camp, with all their equipment, wages and insurance.",
      extra: ["Cook and kitchen crew for the camping nights.", "A training day at base camp.", "Route finding and fixing on the glacier and upper face by our climbing Sherpas."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu." },
    porterDays: 14,
    gearRentalDays: 14,
    fixedDepartureDay: "saturday",
    itineraryDescription:
      "An 18-day small expedition to Yubra Himal (6,048 m) above Kyanjin Gompa, with a carry to Camp 1, a rest day, a summit push and a reserve day.",
    inExDescription:
      "Road transfers, Kathmandu hotel nights, teahouse and tented accommodation, three meals a day on the trek, the NMA climbing permit, Langtang National Park and TIMS, a licensed climbing guide with Sherpa support, route fixing and the group climbing equipment are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Apr-May, Oct-Nov",
    meta: {
      title: "Yubra Himal Expedition (6,048 m) – 18 Days",
      description:
        "Climb Yubra Himal (6,048 m), a rarely climbed peak above Kyanjin Gompa in the Langtang, as a small expedition with a carry to Camp 1 and a reserve day. 18 days from Kathmandu.",
      keywords: "yubra himal expedition, yubra himal peak climbing, langtang yubra 6048m, langtang peak climbing, rarely climbed peak nepal",
      tags: "Yubra Himal, Langtang Region, Peak Climbing, 6000m Peak",
    },
  },
  days: [
    ...toKyanjinAcclimatised,
    day("Trek from Kyanjin Gompa (3,870 m) to Yubra Himal Base Camp (4,900 m)", S.yubraBc, [
      "North out of Kyanjin on a herders' trail up the moraine below the Langtang Himal, climbing steadily for three to four hours.",
      "<strong>Yubra Himal Base Camp (4,900 m)</strong> sits on a moraine shelf with the glaciers of the Langtang Himal above and <strong>Langtang Lirung</strong>'s east side towering to the west.",
      "The crew sets up a camp that will be home for most of the next week. Overnight at base camp.",
    ]),
    day("Training and Acclimatisation Day at Yubra Himal Base Camp (4,900 m)", S.yubraBc, [
      "A day on the ice near camp: roped glacier travel with correct spacing, crevasse awareness, front-pointing on steep snow, and ascending, changing over and abseiling on a fixed line.",
      "Meanwhile the Sherpa team is above, finding the line through the glacier to Camp 1.",
      "Your guide watches everyone closely, because the upper face is steeper than anything on Yala or Naya Kanga, and says plainly if more practice is needed before the carry.",
      "The afternoon is rest and a kit check. Overnight at base camp.",
    ]),
    day("Carry to Camp 1 (5,500 m) and Return to Base Camp (4,900 m)", S.yubraBc, [
      "Climb high, sleep low. The team follows the Sherpas' line up the moraine and onto the edge of the glacier to <strong>Camp 1 (5,500 m)</strong>, carrying personal kit for the summit push.",
      "An hour at Camp 1 to rest and look at the upper face, then back down to base camp.",
      "Climbing high and sleeping low like this is the most useful acclimatisation day of the trip, and it also puts your summit kit at Camp 1 so the push itself starts with a lighter pack.",
      "Around 6 hours. Overnight at base camp.",
    ], { elevation: 5500, pin: PT.yubraC1 }),
    day("Rest Day at Yubra Himal Base Camp (4,900 m)", S.yubraBc, [
      "A rest day after the carry. Eating, drinking and sleeping at 4,900 m consolidate what yesterday's climb to 5,500 m started.",
      "Your guide confirms the state of the route above Camp 1 with the Sherpa team and checks the forecast.",
      "The summit plan is briefed in the evening: the start time, the turnaround time, and the rope teams. Overnight at base camp.",
    ]),
    day("Trek from Base Camp (4,900 m) to Yubra Himal Camp 1 (5,500 m)", S.yubraC1, [
      "Back up to <strong>Camp 1 (5,500 m)</strong>, this time to stay, in three to four hours with the route now familiar.",
      "The camp is small and exposed at the edge of the glacier, with the face rising directly above.",
      "The rest of the afternoon is for melting snow, drinking and eating, and for a last look at the face with the guide while the light is good.",
      "Early dinner and an early night; the start is around one in the morning. Overnight at Camp 1.",
    ]),
    day("Summit Yubra Himal (6,048 m) and Descend to Base Camp (4,900 m)", S.yubraBc, [
      "Away around one, roped across the crevassed glacier by headlamp to the foot of the upper face.",
      "The face steepens to <strong>40 to 50 degrees</strong> of snow and ice, climbed on fixed line, to the summit of <strong>Yubra Himal (6,048 m)</strong>: Langtang Lirung directly to the west, Shishapangma across the border, and the whole Langtang valley below.",
      "Down by abseil and fixed line to Camp 1, and on to base camp. Ten to twelve hours. Overnight at base camp.",
    ], { elevation: 6048, pin: PT.yubra }),
    day("Reserve Day at Yubra Himal Base Camp (4,900 m)", S.yubraBc, [
      "The contingency day. On a peak with no established track, fresh snow means breaking trail again and wind on the face can close it, so a day in hand matters.",
      "If the summit was turned back, the team returns to Camp 1 today and climbs tomorrow.",
      "If it went to plan, the Sherpas strip the ropes and the camp comes down. Overnight at base camp.",
    ]),
    downToLamaHotel(S.yubraBc),
    lamaToSyabrubesi,
    syabrubesiToKathmandu,
    departureDay,
  ],
};

// ── Chekigo (Rolwaling) ──────────────────────────────────────────────────────

const chekigoBriefing: ClimbDay = {
  title: "Kathmandu (1,400 m) – Climbing Briefing, Permits and Equipment Check",
  elevation: "1,400 m",
  accommodation: "Kathmandu",
  placeDescription: "Nepal's capital, where the permits are issued and the climbing equipment is fitted and checked.",
  ...KATHMANDU,
  html: p(
    "Your guide runs the full briefing at the hotel: the nineteen-day plan, the week-long walk up the Rolwaling, the acclimatisation at Beding and Na, and the climb itself — a peak with very few recorded ascents, where the line is found and fixed by our own team.",
    "Then the <strong>equipment check</strong>. Boots are tried with crampons, harnesses fitted over the layers you will climb in, and anything unsuitable swapped for rental kit here rather than discovered at high camp.",
    "Our office lodges the climbing permit and the Gaurishankar Conservation Area paperwork today, which needs your passport and photographs. The afternoon is free. Overnight in Kathmandu.",
  ),
};

export const chekigoPeakClimbing: Climb = {
  region: "Rolwaling Region",
  price: 4650,
  difficulty: "difficult",
  maxAltitude: 6257,
  grade: "AD",
  center: [86.38, 27.82],
  zoom: 10,
  content: {
    slug: "chekigo-peak-climbing",
    title: "Chekigo Peak Climbing",
    overview:
      "<p><strong>Chekigo (6,257 m)</strong> stands above <strong>Na</strong>, the highest village in the Rolwaling, east-north-east of Beding on the Tibetan border. It is one of the least climbed permitted peaks in Nepal: the Himalayan Database records its first ascent only in 2005, by Bruce Normand and Oliver von Rotz, and a handful of expeditions since. The route climbs from a base camp above Na to a high camp on the glacier and then a <strong>snow and ice face to the summit ridge</strong>, graded around <strong>AD</strong>.</p>" +
      "<p>The Rolwaling is the wild valley between Langtang and the Khumbu — a beyul, a hidden sacred valley, with <strong>Gauri Shankar</strong> standing over it and a fraction of the Khumbu's visitors. The approach is a week on foot from the road below Simigaon, through Beding and Na, and the trip comes back the same way. It is a climb for experienced alpinists who want a summit almost nobody has stood on.</p>",
    highlights: [
      ["Summit Chekigo (6,257 m)", "One of the least climbed permitted peaks in Nepal, first climbed in 2005."],
      ["The Rolwaling Valley", "A hidden sacred valley between Langtang and the Khumbu, with very few visitors."],
      ["Gauri Shankar (7,134 m)", "The sacred twin-summited peak that stands over the valley."],
      ["Na and the Trakarding Glacier", "The highest village in the Rolwaling, below the glacier and the Tsho Rolpa."],
      ["An Expedition-Style Climb", "A line found and fixed by our own team, on a mountain you will almost certainly have to yourselves."],
    ],
    sections: [
      {
        heading: "Best Time to Climb",
        content:
          "<p><strong>April to May</strong> and <strong>October to early November</strong>. Autumn is usually the more settled season, though in a dry autumn the south faces of the Rolwaling can be short of snow and the climbing becomes harder; spring brings more snow cover and longer days.</p><p>The Rolwaling is closer to the monsoon than the Khumbu and wet from June to mid-September, when the trail below Beding is slippery and leeches are common in the forest.</p>",
      },
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Chekigo is graded around <strong>AD</strong>. From high camp at about 5,600 m the route crosses a glacier roped and then climbs a <strong>snow and ice face of 45 to 55 degrees</strong> to the summit ridge, with fixed line on the steeper sections. Summit day is ten to fourteen hours from high camp and back to base camp.</p>" +
          "<p>Heights for the peak vary between sources from about 6,121 m to 6,257 m; the Himalayan Database gives 6,257 m. With so few ascents there is no established route description, and the line depends on the season's snow — the Sherpa team finds and fixes it, and the guide's decision on conditions is final.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for a <strong>previous 6,000 m summit</strong> or solid alpine experience, and confidence on steep snow and ice with crampons, fixed lines and abseils. The training day at base camp is a skills check, not a course.</p>" +
          "<p>The Rolwaling approach acclimatises well: Simigaon, Dongang, two nights at <strong>Beding (3,690 m)</strong> and two at <strong>Na (4,180 m)</strong>, then two nights at base camp at 4,900 m including the training day, and high camp at 5,600 m before the summit.</p>",
      },
      insuranceSection("6,500 m", "The Rolwaling is remote and helicopter evacuation depends entirely on the weather; it is dispatched against a guarantee of payment."),
      KIT_PEAK,
    ],
    faqs: [
      { question: "How often is Chekigo climbed?", answer: "Rarely. The Himalayan Database records only a handful of expeditions to the peak and a first ascent in 2005. You will almost certainly be the only team on the mountain." },
      { question: "Why do the heights differ?", answer: "Some operators list Chekigo at about 6,121 m; the Himalayan Database gives 6,257 m. We use the Himalayan Database figure." },
      { question: "Where is base camp?", answer: "On the slopes north of Na at about 4,900 m, with a high camp at about 5,600 m on the glacier below the summit ridge. Na itself, with its lodges, is a few hours below." },
      { question: "What experience do I need?", answer: "A previous 6,000 m summit or real alpine experience, including steep snow and ice. The face is steeper than on most trekking peaks, and the route is not a fixed track." },
      { question: "Is the Rolwaling a restricted area?", answer: "No. It is in the Gaurishankar Conservation Area, which needs a conservation area permit, and the peak needs its Nepal Mountaineering Association climbing permit. Both are included." },
      { question: "Can I combine Chekigo with Pachermo?", answer: "Yes. Pachermo stands above the Tashi Lapcha at the head of the same valley, and climbing both, then crossing the pass into the Khumbu, makes a strong traverse. We are glad to quote it." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every two climbers above base camp, with the route found and fixed by our own team."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      transport: ["Private vehicle from Kathmandu to Chetchet via Charikot, and from Charikot back to Kathmandu."],
      cityAccommodation: ["Three nights of accommodation in Kathmandu with breakfast."],
      trekAccommodation: "Accommodation in local lodges and homestays on the approach and the walk out.",
      camping: "Tented accommodation at Chekigo base camp (4,900 m) and high camp (5,600 m), with a mess tent, kitchen tent and toilet tent.",
      permits: `Nepal Mountaineering Association climbing permit for Chekigo, ${ROLWALING_PERMITS}.`,
      sherpa: "One climbing Sherpa for every two climbers above base camp, with all their equipment, wages and insurance.",
      extra: ["Cook and kitchen crew for the camping nights.", "A skills check at base camp.", "Route finding and fixing by our climbing Sherpas."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu." },
    porterDays: 15,
    gearRentalDays: 14,
    fixedDepartureDay: "wednesday",
    itineraryDescription:
      "A 19-day itinerary up the Rolwaling valley to the summit of Chekigo (6,257 m), from a base camp above Na, returning down the valley to Simigaon and Charikot.",
    inExDescription:
      "Road transfers, Kathmandu hotel nights, lodge and tented accommodation, three meals a day on the trek, the NMA climbing permit and conservation area fees, a licensed climbing guide with Sherpa support, route fixing and the group climbing equipment are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Apr-May, Oct-Nov",
    meta: {
      title: "Chekigo Peak Climbing (6,257 m) – 19 Days",
      description:
        "Climb Chekigo (6,257 m) above Na in the Rolwaling, one of the least climbed permitted peaks in Nepal, by an AD snow and ice face. 19 days from Kathmandu.",
      keywords: "chekigo peak climbing, chekigo 6257m, rolwaling peak climbing, na gaon, rarely climbed peak nepal",
      tags: "Chekigo, Rolwaling Region, Peak Climbing, 6000m Peak, Gauri Shankar",
    },
  },
  days: [
    rolwalingApproach("nineteen-day")[0],
    chekigoBriefing,
    ...rolwalingApproach("nineteen-day").slice(2, 9), // drive to Chetchet, the walk to Na with Beding and Na acclimatisation
    day("Trek from Na Gaon (4,180 m) to Chekigo Base Camp (4,900 m)", S.chekigoBc, [
      "North from Na up the slopes above the village, off any trail, on grass and then moraine toward the glaciers of the border ridge.",
      "<strong>Chekigo Base Camp (4,900 m)</strong> sits below the peak's south face, with Na far below and the whole upper Rolwaling, from the Trakarding glacier to Gauri Shankar, laid out to the south.",
      "The crew sets up camp while you rest. Around 4 hours. Overnight at base camp.",
    ]),
    day("Skills Check and Acclimatisation Day at Chekigo Base Camp (4,900 m)", S.chekigoBc, [
      "A working day on the ice near camp, and on a peak of this grade it is a check rather than a lesson: roped glacier travel, front-pointing on steep snow and ice, changing over at anchors and abseiling.",
      "Meanwhile the Sherpa team is above, finding the line through the glacier toward high camp and starting to fix the lower face.",
      "In the afternoon the team walks up toward the glacier and back for acclimatisation. Overnight at base camp.",
    ]),
    day("Trek from Base Camp (4,900 m) to Chekigo High Camp (5,600 m)", S.chekigoHc, [
      "Up onto the glacier, roped, on the line the Sherpas have marked, to <strong>high camp (5,600 m)</strong> below the summit ridge, in four to five hours.",
      "The camp is small and exposed, on snow, with the border ridge above and Tibet just over it.",
      "The crew has dug the platforms and pitched the tents; the afternoon is spent melting snow, drinking and resting, with summit kit laid out in the vestibule before dark.",
      "Early dinner, and your guide's weather call and turnaround time. Overnight at high camp.",
    ]),
    day("Summit Chekigo (6,257 m) and Descend to Base Camp (4,900 m)", S.chekigoBc, [
      "Away around one, roped across the upper glacier to the foot of the face.",
      "The face steepens to <strong>45 to 55 degrees</strong> of snow and ice, climbed on fixed line, to the summit ridge and the top of <strong>Chekigo (6,257 m)</strong> — Gauri Shankar and Menlungtse to the west, the peaks of the Khumbu to the east, and the Tibetan plateau to the north.",
      "Down by abseil to high camp and on to base camp. Twelve to fourteen hours. Overnight at base camp.",
    ], { elevation: 6257, pin: PT.chekigo }),
    day("Reserve Day at Chekigo Base Camp (4,900 m)", S.chekigoBc, [
      "The day held in reserve. On a mountain with no established track, fresh snow or wind on the face can close it for a day and open it the next.",
      "If the summit was turned back, the team returns to high camp today and climbs tomorrow with the ropes in place.",
      "If it went to plan, the Sherpas strip the ropes and the camp comes down. Overnight at base camp.",
    ]),
    day("Trek from Chekigo Base Camp (4,900 m) to Beding (3,690 m)", S.beding, [
      "Down to <strong>Na</strong> in the morning, where the porters reorganise the loads over tea, then on down the valley floor past the stone walls and potato fields.",
      "The valley narrows below Na, and the Rolwaling Khola gets louder as it gathers the glacier melt.",
      "<strong>Beding (3,690 m)</strong> by afternoon, with its gompa and a lodge bed. Around 6 hours. Overnight at Beding.",
    ]),
    day("Trek from Beding (3,690 m) to Simigaon (2,000 m)", S.simigaon, [
      "A long descent down the Rolwaling gorge, past Dongang and into the forest, with the river crashing below and the trail steep in places.",
      "Rhododendron, pine and then bamboo come back as the height drops, and the air thickens with every hour.",
      "<strong>Simigaon (2,000 m)</strong> sits on a shelf high above the Tamakoshi, with Gauri Shankar behind it. Around 7 hours. Overnight at Simigaon.",
    ]),
    day("Trek to Chetchet (1,400 m) and Drive to Charikot (1,970 m)", S.charikot, [
      "Down the steep stone steps from Simigaon to the Tamakoshi and along the river to the road head at <strong>Chetchet (1,400 m)</strong>, two to three hours.",
      "From there a jeep climbs out of the valley to <strong>Charikot (1,970 m)</strong>, the district town on its ridge, three to four hours by road.",
      "On a clear evening Gauri Shankar stands on the northern skyline. Overnight at Charikot.",
    ], { pin: PT.chetchet }),
    day("Drive from Charikot (1,970 m) to Kathmandu (1,400 m)", KTM, [
      "The road back to Kathmandu along the Araniko and Lamosangu highways, five to six hours with a lunch stop.",
      "The road follows the Sun Koshi for a long stretch before climbing to Dhulikhel and over the rim of the valley.",
      "It is a good drive to sit back on: the hills are terraced and green, the villages busy, and after three weeks in the Rolwaling everything feels very close together.",
      "Back in Kathmandu in the afternoon, with your summit certificate presented over dinner. Overnight in Kathmandu.",
    ]),
    departure("Safe travels — Pachermo and the Tashi Lapcha traverse, at the head of the same valley, make the natural next trip."),
  ],
};
