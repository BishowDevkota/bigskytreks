/**
 * New Annapurna climbs: Tharpu Chuli, Mardi Himal and Thorang Peak below the
 * 6,000 m line, the direct (no-Thorong-La) versions of Chulu West, Chulu East
 * and Pisang Peak, Hiunchuli in the Sanctuary, the Pisang–Chulu East pair, and
 * the Annapurna IV expedition.
 *
 * The October Chulu West and Pisang itineraries walk out over the Thorong La,
 * which makes them the "Annapurna Circuit &" programmes in the catalogue. The
 * single-peak pages here go in and out the same way, by the Marsyangdi road,
 * which is how most climbers now do a Chulu or Pisang on its own.
 */
import {
  ANNAPURNA_BC, BESISAHAR, CHULU_EAST_BC, CHULU_WEST_BC, MANANG, MBC, MUKTINATH, NGAWAL, PISANG,
  PISANG_BC, THARPU_CHULI, THARPU_CHULI_BC, THORONG_LA, THORONG_PHEDI, JOMSOM,
} from "../places";
import {
  ANNAPURNA_PERMITS, MANANG_SHERPA, chuluEastPeakClimbing, chuluFarEastClimbing, chuluWestPeakClimbing,
  manangApproach, pisangPeakClimbing, sanctuaryApproach, tharpuChuliAndSinguChuli,
} from "../annapurna";
import { POKHARA, type Climb, type ClimbDay } from "../types";
import {
  FAQ_COMMS, FAQ_COMPANY, FAQ_GEAR_RENTAL, FAQ_SUMMIT_BONUS, KIT_EXPEDITION, KIT_PEAK, KTM,
  day, departure, expeditionBlock, faqSherpa, insuranceSection, kathmanduRecovery, stop, type Section,
} from "./kit";

const PT = {
  tharpuHc: { lng: 83.8917, lat: 28.5367 }, // approx
  kande: { lng: 83.8231, lat: 28.2919 },
  pitamDeurali: { lng: 83.82908, lat: 28.32551 },
  forestCamp: { lng: 83.84321, lat: 28.38355 },
  mardiHighCamp: { lng: 83.86776, lat: 28.43349 },
  mardiBc: { lng: 83.8928, lat: 28.4569 }, // approx, on the moraine below the south-west face
  mardiHc: { lng: 83.9047, lat: 28.4631 }, // approx
  mardi: { lng: 83.9153, lat: 28.4675 }, // approx
  siding: { lng: 83.8797, lat: 28.3653 }, // approx
  yakKharka: { lng: 83.9903, lat: 28.7181 },
  thorongHighCamp: { lng: 83.9375, lat: 28.7806 },
  thorongPeakHc: { lng: 83.9264, lat: 28.7811 }, // approx, below the pass on the south side
  thorongPeak: { lng: 83.9167, lat: 28.7728 }, // approx
  hiunchuliBc: { lng: 83.8608, lat: 28.5214 }, // approx, on the south side of the Sanctuary
  hiunchuliHc: { lng: 83.8503, lat: 28.5236 }, // approx
  hiunchuli: { lng: 83.8406, lat: 28.5261 }, // approx
  a4Bc: { lng: 84.0839, lat: 28.6033 }, // approx, above Humde
  a4C1: { lng: 84.0828, lat: 28.5850 }, // approx
  a4C2: { lng: 84.0819, lat: 28.5683 }, // approx
  a4C3: { lng: 84.0828, lat: 28.5519 }, // approx
  a4: { lng: 84.0828, lat: 28.5381 },
};

const S = {
  pokhara: stop("Pokhara", 822, POKHARA, "Nepal's lakeside city, spread along Phewa Lake beneath the Annapurna range."),
  abc: stop("Annapurna Base Camp", 4130, ANNAPURNA_BC, "The lodges at the heart of the Annapurna Sanctuary, ringed by Annapurna I, Annapurna South, Hiunchuli and Machhapuchhre."),
  tharpuBc: stop("Tharpu Chuli Base Camp", 4300, THARPU_CHULI_BC, "A tented camp on the moraine above Annapurna Base Camp, below the south ridge of Tharpu Chuli."),
  tharpuHc: stop("Tharpu Chuli High Camp", 5000, PT.tharpuHc, "A small high camp on the moraine shoulder below Tharpu Chuli's summit ridge."),
  bamboo: stop("Bamboo", 2310, tharpuChuliAndSinguChuli.days[19], "A cluster of lodges in bamboo forest in the Modi Khola gorge."),
  pitam: stop("Pitam Deurali", 2100, PT.pitamDeurali, "A ridge-top settlement above Pokhara where the Mardi Himal trail leaves the Australian Camp path."),
  forest: stop("Forest Camp", 2550, PT.forestCamp, "A clearing of lodges in the rhododendron forest of the Mardi Himal ridge."),
  mardiHigh: stop("High Camp", 3580, PT.mardiHighCamp, "The last lodges on the Mardi Himal ridge, facing Machhapuchhre across the Mardi Khola."),
  mardiBc: stop("Mardi Himal Base Camp", 4500, PT.mardiBc, "A bare shelf on the moraine directly below Mardi Himal and the south-west face of Machhapuchhre."),
  mardiHc: stop("Mardi Himal High Camp", 5000, PT.mardiHc, "A small camp on the ridge below Mardi Himal's summit slope."),
  manang: stop("Manang", 3540, MANANG, "A Tibetan-style town of flat-roofed houses in the upper Marsyangdi, the hub of the Manang valley."),
  besisahar: stop("Besisahar", 760, BESISAHAR, "The district town at the foot of the Marsyangdi, where the mountain road meets the highway."),
  yakKharka: stop("Yak Kharka", 4050, PT.yakKharka, "A handful of lodges among grazing land in the Jarsang valley."),
  phedi: stop("Thorong Phedi", 4540, THORONG_PHEDI, "Two lodges wedged into a gorge at the foot of the Thorong La."),
  thorongHc: stop("Thorong High Camp", 4850, PT.thorongHighCamp, "The highest lodges on the Annapurna Circuit, on a shelf above Thorong Phedi."),
  thorongPeakHc: stop("Thorong Peak High Camp", 5400, PT.thorongPeakHc, "A tented camp on the slope south of the Thorong La, below the snow of Thorong Peak."),
  muktinath: stop("Muktinath", 3800, MUKTINATH, "A temple complex sacred to Hindus and Buddhists, at the head of the Kali Gandaki valley."),
  pisangBc: stop("Pisang Peak Base Camp", 4380, PISANG_BC, "A tented camp on a kharka above Upper Pisang, with the south-west ridge directly overhead."),
  chuluEastBc: stop("Chulu East Base Camp", 4900, CHULU_EAST_BC, "A tented camp on the moraine north of Ngawal, below the north-east ridge of Chulu East."),
  chuluWestBc: stop("Chulu West Base Camp", 4700, CHULU_WEST_BC, "A tented camp in the valley north of Ngawal, below the glacier of Chulu West."),
  ngawal: stop("Ngawal", 3660, NGAWAL, "A medieval Tibetan village of stone houses on the high route above the Marsyangdi."),
  chame: stop("Chame", 2670, chuluFarEastClimbing.days[13], "The district headquarters of Manang, with hot springs beside the river."),
  hiunchuliBc: stop("Hiunchuli Base Camp", 4500, PT.hiunchuliBc, "A tented camp on the south side of the Sanctuary, below Hiunchuli's north-east face."),
  hiunchuliHc: stop("Hiunchuli High Camp", 5250, PT.hiunchuliHc, "An exposed high camp on the glacier shoulder below Hiunchuli's upper face."),
  a4Bc: stop("Annapurna IV Base Camp", 4400, PT.a4Bc, "The expedition base camp on the grassy slopes above Humde, below the north side of Annapurna IV."),
  a4C1: stop("Camp 1", 5100, PT.a4C1, "The first camp on Annapurna IV, at the edge of the glacier above base camp."),
  a4C2: stop("Camp 2", 5800, PT.a4C2, "The second camp on Annapurna IV, on a snow shelf below the upper north face."),
  a4C3: stop("Camp 3", 6600, PT.a4C3, "The top camp on Annapurna IV, below the summit ridge."),
};

const MANANG_BEST_TIME: Section = {
  heading: "Best Time to Climb",
  content:
    "<p><strong>March to May</strong> and <strong>September to November</strong>. Manang sits in the rain shadow of the Annapurnas and is drier than the Khumbu in both seasons, which makes its peaks more reliable than their height suggests.</p>" +
    "<p><strong>October</strong> is the classic month — clear, stable and cold, with firm snow on the summit slopes. Spring is warmer, with longer days and more snow higher up. The Manang valley is windy every afternoon of the year, which is why summit days start in the small hours. Winter climbs are possible in a settled window but cold.</p>",
};

const SANCTUARY_BEST_TIME: Section = {
  heading: "Best Time to Climb",
  content:
    "<p><strong>Late March to May</strong> and <strong>October to mid-November</strong>. The Sanctuary is south-facing and wetter than Manang, so the seasons are narrower: autumn after the monsoon has cleared gives the most stable weather and the clearest views, and spring brings rhododendron in the gorge and more snow higher up.</p>" +
    "<p>Afternoon cloud fills the Modi Khola gorge in both seasons, which is why summit days start before dawn. From December the snow on the trail above Deurali brings avalanche risk in the gorge and the climbing season effectively closes.</p>",
};

const annapurnaPermit = (peak: string) => `Nepal Mountaineering Association climbing permit for ${peak}, ${ANNAPURNA_PERMITS}.`;

// ── Shared new days ──────────────────────────────────────────────────────────

function toManang(from: typeof S.chuluEastBc): ClimbDay {
  return day(`Trek from ${from.name} (${from.m.toLocaleString("en-US")} m) to Manang (3,540 m)`, S.manang, [
    "Camp comes down after breakfast and the group descends the side valley to <strong>Ngawal</strong>, then follows the high route west past Braga with the whole Annapurna range across the valley.",
    "<strong>Manang (3,540 m)</strong> is a substantial Tibetan-style town of flat-roofed houses with bakeries, gear shops and an ATM. After nights in tents it is a startling amount of comfort, and the first hot shower in a week.",
    "The evening is the traditional thank-you dinner for the climbing crew, who head back down the valley tomorrow with the group. Around 5 to 6 hours. Overnight at Manang.",
  ]);
}

const manangToBesisahar = day("Drive from Manang (3,540 m) to Besisahar (760 m)", S.besisahar, [
  "A long day by jeep down the <strong>Marsyangdi</strong> road — through Pisang, Chame and Dharapani, past the places you walked through on the way in, now taken at speed.",
  "The road is rough, narrow and cut into the valley wall in places, and it is spectacular: the Paungda Danda rock slab, the waterfalls below Tal, and the forest coming back as the valley drops. Seven to eight hours with stops.",
  "<strong>Besisahar (760 m)</strong> is warm, green and loud after the high valley. Overnight in a hotel at Besisahar.",
]);

const besisaharToKathmandu = day("Drive from Besisahar (760 m) to Kathmandu (1,400 m)", KTM, [
  "The last leg, on the highway: south to Dumre on the Prithvi Highway, then east along the Trishuli gorge to the rim of the Kathmandu valley, with a lunch stop at a riverside restaurant.",
  "Six to seven hours, depending on the traffic at the valley entrance.",
  "Back in Kathmandu in the afternoon. A long shower, a proper meal, and your summit certificate presented over dinner. Overnight in Kathmandu.",
]);

const sanctuaryExit = (bc: typeof S.tharpuBc): ClimbDay[] => [
  day(`Trek from ${bc.name} (${bc.m.toLocaleString("en-US")} m) to Bamboo (2,310 m)`, S.bamboo, [
    "Off the moraine and back onto the trekking trail at Annapurna Base Camp, then down through Machhapuchhre Base Camp and into the gorge.",
    "The descent is long and fast — nearly two thousand metres — and the vegetation comes back in stages: grass, then rhododendron, then birch, then bamboo, with the air thickening and warming all the way.",
    "<strong>Bamboo (2,310 m)</strong> is humid, green and loud with the river, and after a week above the treeline it feels tropical. Around 7 to 8 hours. Overnight at Bamboo.",
  ]),
  ...tharpuChuliAndSinguChuli.days.slice(20, 23), // Bamboo to Ghandruk, Siwai and Pokhara, Pokhara to Kathmandu
];

// ── Tharpu Chuli ─────────────────────────────────────────────────────────────

export const tharpuChuliClimbing: Climb = {
  region: "Annapurna Region",
  price: 1950,
  difficulty: "challenging",
  maxAltitude: 5663,
  grade: "PD+",
  center: [83.87, 28.47],
  zoom: 10.5,
  content: {
    slug: "tharpu-chuli-climbing",
    title: "Tharpu Chuli Climbing",
    overview:
      "<p><strong>Tharpu Chuli (5,663 m)</strong> — Tent Peak — is the summit inside the <strong>Annapurna Sanctuary</strong>, rising from the glaciers directly above Annapurna Base Camp. It is the most popular climbing peak in the Annapurna region for a reason: the climb is a <strong>PD+ snow and ice ridge</strong> with fixed line on the steeper sections, short enough to suit a first climb, and the summit stands in the middle of a ring of 7,000 and 8,000 m walls.</p>" +
      "<p>The approach is the full Sanctuary trek from Pokhara — Ghandruk's Gurung villages, the stone staircases of Chomrong, the bamboo forests of the Modi Khola gorge — so the trip earns its altitude on one of the finest walks in Nepal. From the summit <strong>Annapurna I, Annapurna South, Hiunchuli, Machhapuchhre, Gangapurna and Singu Chuli</strong> stand around you, close enough to see the ice move.</p>",
    highlights: [
      ["Summit Tharpu Chuli (5,663 m)", "A PD+ snow and ice ridge in the middle of the Annapurna Sanctuary."],
      ["Inside the Annapurna Sanctuary", "Base camp sits above Annapurna Base Camp, ringed by the south face of Annapurna I."],
      ["The Modi Khola Approach", "Gurung villages, rhododendron and bamboo forest on the classic walk from Pokhara."],
      ["Machhapuchhre at Eye Level", "The sacred, unclimbed Fishtail peak seen from the summit across the Sanctuary."],
      ["A First Himalayan Summit", "Fixed line, crampons and a high camp, without the altitude of a 6,000 m peak."],
    ],
    sections: [
      SANCTUARY_BEST_TIME,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Tharpu Chuli is graded <strong>PD+</strong>. From high camp at 5,000 m the route crosses a short glacier roped, then climbs a <strong>snow and ice slope of 35 to 45 degrees</strong> to the summit ridge, with fixed line on the steeper sections and a short, exposed crest at the top. Summit day is six to eight hours from high camp and back to base camp.</p>" +
          "<p>The ridge is the part that earns the grade: narrow in places, taken roped and carefully. There are no ladders and no long fixed-rope headwall. The trekking days in the Modi Khola are long on stone staircases, and the descent from base camp to Bamboo — nearly two thousand metres in a day — is hard on the knees.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>No previous climbing experience is needed. You should be fit enough for six to seven hours a day on steep stone steps, and comfortable on exposed ground. Your guide runs a training session at base camp covering crampons, roped glacier travel, fixed-line ascending and abseiling.</p>" +
          "<p>The Sanctuary approach acclimatises steadily: Ghandruk, Chomrong, Bamboo, Deurali and Machhapuchhre Base Camp before Annapurna Base Camp at 4,130 m, then base camp, high camp at 5,000 m, and the summit. It is a gentle profile for a 5,663 m peak.</p>",
      },
      insuranceSection("6,000 m", "Helicopters reach Annapurna Base Camp routinely from Pokhara and can land near base camp in good weather, and they are dispatched against a guarantee of payment."),
      KIT_PEAK,
    ],
    faqs: [
      { question: "Why is Tharpu Chuli called Tent Peak?", answer: "Tent Peak is its English name, from the shape of the summit seen from the Sanctuary. Tharpu Chuli is the Nepali name used on the permit." },
      { question: "Is Tharpu Chuli a good first climbing peak?", answer: "Yes — it is one of the best in Nepal for a first summit. The climbing is a short glacier and a snow and ice ridge on fixed line, the altitude is moderate, and the approach acclimatises well." },
      { question: "Where is base camp?", answer: "On the moraine a short walk above Annapurna Base Camp at about 4,300 m, with a high camp at around 5,000 m on the shoulder below the summit ridge. Both are tented, with a cook crew." },
      { question: "Can I add Singu Chuli?", answer: "Yes. Singu Chuli (6,501 m) shares the base camp and is a much harder grade D climb. The Singu Chuli & Tharpu Chuli programme climbs both, with Tharpu Chuli as the warm-up." },
      { question: "How long is the trek in?", answer: "Six days from Pokhara to Annapurna Base Camp, through Ghandruk, Chomrong, Bamboo, Deurali and Machhapuchhre Base Camp. The walk out is quicker, in three days to Pokhara." },
      { question: "Can I fly between Kathmandu and Pokhara?", answer: "Yes. The road transfers in both directions can be replaced by the 25-minute flight as an add-on, which saves most of a day each way." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every three climbers on summit day, alongside your licensed guide."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      transport: ["Private tourist vehicle between Kathmandu and Pokhara, and jeep transfers between Pokhara and the trailhead."],
      cityAccommodation: ["Three nights of accommodation in Kathmandu with breakfast.", "Two nights of accommodation in Pokhara with breakfast."],
      camping: "Tented accommodation at Tharpu Chuli base camp (4,300 m) and high camp (5,000 m), with a mess tent, kitchen tent and toilet tent.",
      permits: annapurnaPermit("Tharpu Chuli"),
      sherpa: "One climbing Sherpa for every three climbers on summit day, with all their equipment, wages and insurance.",
      extra: ["Cook and kitchen crew for the camping nights.", "A training session at base camp covering crampons, fixed lines and glacier travel."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu and Pokhara." },
    porterDays: 12,
    gearRentalDays: 12,
    flightAddons: ["ktm-pkr", "pkr-ktm"],
    fixedDepartureDay: "friday",
    itineraryDescription:
      "An 18-day itinerary through the Annapurna Sanctuary to the summit of Tharpu Chuli (5,663 m), from a base camp above Annapurna Base Camp.",
    inExDescription:
      "Road transfers, Kathmandu and Pokhara hotel nights, teahouse and tented accommodation, three meals a day on the trek, the NMA climbing permit, ACAP and TIMS, a licensed climbing guide with Sherpa support and the group climbing equipment are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Mar-May, Oct-Nov",
    meta: {
      title: "Tharpu Chuli Climbing (5,663 m) – 18 Days",
      description:
        "Climb Tharpu Chuli (Tent Peak, 5,663 m) in the Annapurna Sanctuary: a PD+ snow and ice ridge above Annapurna Base Camp. 18 days from Kathmandu via Pokhara with a licensed guide.",
      keywords: "tharpu chuli climbing, tent peak climbing, tharpu chuli 5663m, annapurna sanctuary peak climbing, peak climbing near pokhara",
      tags: "Tharpu Chuli, Tent Peak, Annapurna Sanctuary, Annapurna Region, Peak Climbing",
    },
  },
  days: [
    ...sanctuaryApproach("eighteen-day"),
    day("Trek from Annapurna Base Camp (4,130 m) to Tharpu Chuli Base Camp (4,300 m) and Training", S.tharpuBc, [
      "A short walk up the moraine above <strong>Annapurna Base Camp</strong> to a shelf below Tharpu Chuli's south ridge, an hour or two with the porters carrying the camp.",
      "<strong>Tharpu Chuli Base Camp (4,300 m)</strong> looks straight across the Sanctuary at the south face of <strong>Annapurna I</strong>, one of the great walls of the Himalaya.",
      "After lunch your guide runs the training session on the snow above camp: crampons and ice axe, roped glacier travel, ascending and abseiling a fixed line. Overnight at base camp.",
    ]),
    day("Trek from Base Camp (4,300 m) to Tharpu Chuli High Camp (5,000 m)", S.tharpuHc, [
      "A steep morning up the moraine and onto the shoulder below the summit ridge, gaining 700 m in three to four hours with a light pack.",
      "<strong>High camp (5,000 m)</strong> is a set of tent platforms on rock and snow, exposed and cold, with the whole Sanctuary below and Machhapuchhre's summit at eye level to the south-east.",
      "Early dinner, kit laid out, and your guide's weather call and turnaround time. Overnight at high camp.",
    ]),
    day("Summit Tharpu Chuli (5,663 m) and Descend to Base Camp (4,300 m)", S.tharpuBc, [
      "Up at three and moving by four, roped and in crampons, across the short glacier by headlamp to the foot of the summit slope.",
      "The slope steepens to 35 to 45 degrees of snow and ice, climbed on fixed line, and leads onto a short exposed crest taken one at a time. The summit of <strong>Tharpu Chuli (5,663 m)</strong> stands in the middle of the Sanctuary, with <strong>Annapurna I, Annapurna South, Hiunchuli, Gangapurna, Singu Chuli and Machhapuchhre</strong> all around.",
      "Back down by abseil and fixed line to high camp, then on to base camp. Six to eight hours. Overnight at base camp.",
    ], { elevation: 5663, pin: THARPU_CHULI }),
    day("Reserve Day at Tharpu Chuli Base Camp (4,300 m)", S.tharpuBc, [
      "The day held in reserve. In the Sanctuary the usual reason to need it is cloud and fresh snow coming up the gorge, which can close the summit ridge for a day and clear the next.",
      "If yesterday's attempt was turned back, the team moves back up to high camp today and climbs tomorrow.",
      "If the summit went to plan, camp comes down early and the group walks down past Annapurna Base Camp to Machhapuchhre Base Camp, shortening tomorrow. Overnight at base camp or MBC.",
    ]),
    ...sanctuaryExit(S.tharpuBc),
    departure("Safe travels — Singu Chuli, from the same base camp, and Hiunchuli across the Sanctuary are the natural next steps."),
  ],
};

// ── Mardi Himal ──────────────────────────────────────────────────────────────

export const mardiHimalClimbing: Climb = {
  region: "Annapurna Region",
  price: 1690,
  difficulty: "challenging",
  maxAltitude: 5587,
  grade: "PD+",
  center: [83.87, 28.39],
  zoom: 10.5,
  content: {
    slug: "mardi-himal-climbing",
    title: "Mardi Himal Climbing",
    overview:
      "<p><strong>Mardi Himal (5,587 m)</strong> is the small, steep peak at the foot of <strong>Machhapuchhre</strong>, at the top of the forested ridge that runs north from Pokhara. Trekkers walk to its base camp at 4,500 m; very few go further. This trip does: from base camp the route climbs to a high camp on the ridge and then a <strong>snow and ice slope</strong> to the summit, with fixed line on the steep upper section.</p>" +
      "<p>It is the closest Himalayan summit to Pokhara — the trailhead at Kande is an hour's drive from the lake — and the approach is the Mardi Himal ridge trek, through rhododendron forest at Forest Camp to the open crest at High Camp, with <strong>Machhapuchhre, Annapurna South and Hiunchuli</strong> ahead the whole way. Fourteen days from Kathmandu, or a little less if you fly to Pokhara.</p>",
    highlights: [
      ["Summit Mardi Himal (5,587 m)", "A steep snow summit at the foot of Machhapuchhre that very few people climb."],
      ["Machhapuchhre From Close Up", "The sacred Fishtail peak directly above you from base camp and the summit."],
      ["The Mardi Himal Ridge", "Rhododendron forest, then an open crest with the Annapurna range ahead."],
      ["An Hour From Pokhara", "The closest Himalayan summit to Pokhara, with the trailhead just outside the city."],
      ["A Short Climbing Trip", "Fourteen days from Kathmandu, with a training day and a reserve day."],
    ],
    sections: [
      SANCTUARY_BEST_TIME,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Mardi Himal is graded <strong>PD+</strong>. From high camp at about 5,000 m the route climbs a <strong>snow and ice slope that steepens to around 45 degrees</strong> on its upper section, climbed on fixed line, to a small summit. Summit day is seven to nine hours from high camp and back to base camp.</p>" +
          "<p>The peak sees few ascents, so the route is fixed by our own team rather than following a line used all season, and conditions on the upper slope vary more from year to year than on the popular peaks. The ridge trek to base camp is straightforward but steep in places above High Camp.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>No previous climbing experience is required, though previous use of crampons helps on the steep upper slope. You should be fit enough for six to seven hours a day on a steep trail. Your guide runs a full training day at base camp covering crampons, ice axe, roped movement, fixed-line ascending and abseiling.</p>" +
          "<p>The approach climbs steadily — Pitam Deurali, Forest Camp and High Camp at 3,580 m, then base camp at 4,500 m, two nights there including the training day, and a high camp at 5,000 m before the summit.</p>",
      },
      insuranceSection("6,000 m", "Helicopters from Pokhara can reach High Camp and base camp in good weather, and they are dispatched against a guarantee of payment."),
      KIT_PEAK,
    ],
    faqs: [
      { question: "Is Mardi Himal a permitted climbing peak?", answer: "Yes. It is on the Nepal Mountaineering Association's list of permitted peaks, and the permit is arranged with the ACAP and TIMS paperwork before you leave Kathmandu." },
      { question: "How is this different from the Mardi Himal trek?", answer: "The trek ends at Mardi Himal Base Camp (4,500 m) or the viewpoint below it. This trip camps at base camp, moves to a high camp at about 5,000 m and climbs the summit at 5,587 m, roped and with fixed line." },
      { question: "Can anyone climb Machhapuchhre?", answer: "No. Machhapuchhre is sacred and closed to climbing; it has never been officially summited. Mardi Himal, at its foot, is as close as climbers are allowed to go." },
      { question: "Where do we sleep on the climb?", answer: "In lodges as far as High Camp (3,580 m), then in tents at base camp (4,500 m) and high camp (about 5,000 m). There are no lodges above High Camp." },
      { question: "Can I start in Pokhara?", answer: "Yes. If you are already in Pokhara we can start the trip there and take two days off the itinerary, and the price is adjusted accordingly." },
      { question: "How steep is the summit slope?", answer: "It steepens to around 45 degrees on the upper section, which is climbed on fixed line. It is steeper than Tharpu Chuli's slope, though shorter." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every two climbers above base camp, because the route is fixed by our own team."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      transport: ["Private tourist vehicle between Kathmandu and Pokhara, and jeep transfers to Kande and from Siding."],
      cityAccommodation: ["Three nights of accommodation in Kathmandu with breakfast.", "Two nights of accommodation in Pokhara with breakfast."],
      camping: "Tented accommodation at Mardi Himal base camp (4,500 m) and high camp (5,000 m), with a mess tent, kitchen tent and toilet tent.",
      permits: annapurnaPermit("Mardi Himal"),
      sherpa: "One climbing Sherpa for every two climbers above base camp, with all their equipment, wages and insurance.",
      extra: ["Cook and kitchen crew for the camping nights.", "A full training day at base camp."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu and Pokhara." },
    porterDays: 9,
    gearRentalDays: 9,
    flightAddons: ["ktm-pkr", "pkr-ktm"],
    fixedDepartureDay: "wednesday",
    itineraryDescription:
      "A 14-day itinerary up the Mardi Himal ridge from Pokhara to the summit of Mardi Himal (5,587 m), with a training day at base camp and a high camp below the summit.",
    inExDescription:
      "Road transfers, Kathmandu and Pokhara hotel nights, teahouse and tented accommodation, three meals a day on the trek, the NMA climbing permit, ACAP and TIMS, a licensed climbing guide with Sherpa support and the group climbing equipment are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Mar-May, Oct-Nov",
    meta: {
      title: "Mardi Himal Climbing (5,587 m) – 14 Days",
      description:
        "Climb Mardi Himal (5,587 m) at the foot of Machhapuchhre, from a high camp above Mardi Himal Base Camp. 14 days from Kathmandu via Pokhara with a training day and a licensed guide.",
      keywords: "mardi himal climbing, mardi himal peak climbing, mardi himal 5587m, peak climbing from pokhara, machhapuchhre",
      tags: "Mardi Himal, Machhapuchhre, Annapurna Region, Peak Climbing, Pokhara",
    },
  },
  days: [
    ...sanctuaryApproach("fourteen-day").slice(0, 3), // arrival, briefing, drive to Pokhara
    day("Drive to Kande (1,770 m) and Trek to Pitam Deurali (2,100 m)", S.pitam, [
      "An hour's drive north-west out of Pokhara on the Baglung road to <strong>Kande (1,770 m)</strong>, where the trail starts up through terraces and forest.",
      "Past <strong>Australian Camp</strong>, a grassy shelf with one of the best views of the Annapurnas from the foothills, and on along the ridge to <strong>Pitam Deurali (2,100 m)</strong>, where the Mardi Himal trail turns north.",
      "A short first day. Around 3 to 4 hours of walking. Overnight at Pitam Deurali.",
    ]),
    day("Trek from Pitam Deurali (2,100 m) to Forest Camp (2,550 m)", S.forest, [
      "North into the forest. The trail climbs the ridge through oak, rhododendron and moss-hung trees — in spring the rhododendron flowers turn the whole hillside red.",
      "There are few views today and little traffic; the forest is the point, with langur monkeys and the occasional Himalayan monal.",
      "<strong>Forest Camp (2,550 m)</strong> is a clearing of lodges among the trees. Around 5 to 6 hours. Overnight at Forest Camp.",
    ]),
    day("Trek from Forest Camp (2,550 m) to High Camp (3,580 m)", S.mardiHigh, [
      "Up through the last of the forest to <strong>Low Camp (2,970 m)</strong>, where the trees thin and <strong>Machhapuchhre</strong> appears at the head of the ridge for the first time.",
      "Above Low Camp the trail follows the open crest through dwarf rhododendron and grass, with Annapurna South and Hiunchuli to the west.",
      "<strong>High Camp (3,580 m)</strong> is the last group of lodges, facing Machhapuchhre across the Mardi Khola. Around 6 hours. Overnight at High Camp.",
    ]),
    day("Trek from High Camp (3,580 m) to Mardi Himal Base Camp (4,500 m)", S.mardiBc, [
      "Up the crest at first light past the <strong>Upper Viewpoint</strong> at about 4,200 m, where most trekkers turn round, and on along the moraine, rockier and fainter, to base camp.",
      "<strong>Mardi Himal Base Camp (4,500 m)</strong> is a bare shelf directly below the ice of Mardi Himal and the south-west face of Machhapuchhre, silent apart from the wind.",
      "The crew sets up the camp while you rest. Around 5 hours. Overnight at base camp.",
    ]),
    day("Training and Acclimatisation Day at Mardi Himal Base Camp (4,500 m)", S.mardiBc, [
      "A full day at base camp. The morning is the training session on the snow above camp: crampons and ice axe, roped movement, ascending and abseiling a fixed line until it is automatic.",
      "In the afternoon the Sherpas carry loads to high camp and start fixing the upper slope, while the group walks up a short way and back down for acclimatisation.",
      "Your guide checks everyone's saturation in the evening. Overnight at base camp.",
    ]),
    day("Trek from Base Camp (4,500 m) to Mardi Himal High Camp (5,000 m)", S.mardiHc, [
      "A short, steep climb of 500 m onto the ridge below the summit slope, in three to four hours with a light pack.",
      "<strong>High camp (5,000 m)</strong> is a set of platforms on the ridge, exposed and cold, looking straight across at Machhapuchhre's summit and down the whole length of the ridge you walked up.",
      "Early dinner and an early night. Overnight at high camp.",
    ]),
    day("Summit Mardi Himal (5,587 m) and Descend to Base Camp (4,500 m)", S.mardiBc, [
      "Away by four, roped and in crampons, up the snow by headlamp.",
      "The slope steepens on the upper section to about 45 degrees and is climbed on the fixed line, a steady, sustained hour with the ridge falling away below. The summit of <strong>Mardi Himal (5,587 m)</strong> is small and airy, with <strong>Machhapuchhre</strong> towering above it and Annapurna South, Hiunchuli and Annapurna I to the west.",
      "Back down by abseil and fixed line to high camp, then on to base camp. Seven to nine hours. Overnight at base camp.",
    ], { elevation: 5587, pin: PT.mardi }),
    day("Reserve Day at Mardi Himal Base Camp (4,500 m)", S.mardiBc, [
      "The day kept in hand for cloud, wind or fresh snow on the summit slope, all of which come up from the south without much warning.",
      "If yesterday's attempt was turned back, the team returns to high camp today and climbs tomorrow.",
      "If the summit went to plan, camp comes down and the group descends to High Camp's lodges, with a hot meal and a bed. Overnight at base camp or High Camp.",
    ]),
    day("Trek from Base Camp (4,500 m) to Siding (1,750 m) and Drive to Pokhara (822 m)", S.pokhara, [
      "A long descent: back down the crest to High Camp, then east off the ridge on the steep trail to the Mardi Khola valley and the Gurung village of <strong>Siding (1,750 m)</strong>.",
      "From Siding a jeep follows the rough valley road through Lwang to <strong>Pokhara (822 m)</strong>, two and a half to three hours away.",
      "A shower, a meal by Phewa Lake, and the peak you climbed visible over the ridge on a clear evening. Around 6 hours walking. Overnight in Pokhara.",
    ], { pin: PT.siding }),
    tharpuChuliAndSinguChuli.days[22], // Pokhara to Kathmandu
    departure("Safe travels — Tharpu Chuli in the Annapurna Sanctuary, just over the ridge from Mardi Himal, is the natural next climb."),
  ],
};

// ── Thorang Peak ─────────────────────────────────────────────────────────────

export const thorangPeakClimbing: Climb = {
  region: "Annapurna Region",
  price: 2450,
  difficulty: "challenging",
  maxAltitude: 6144,
  grade: "PD",
  center: [84.0, 28.7],
  zoom: 10,
  content: {
    slug: "thorang-peak-climbing",
    title: "Thorang Peak Climbing",
    overview:
      "<p><strong>Thorong Peak (6,144 m)</strong> — also written Thorang — rises just south of the <strong>Thorong La</strong>, the 5,416 m pass at the top of the Annapurna Circuit. Thousands of trekkers cross the pass every season; very few turn off it for the summit above. The climb is a <strong>non-technical snow slope</strong>, roped and in crampons with a fixed line near the top, which makes it one of the most accessible 6,000 m summits in Nepal.</p>" +
      "<p>The trip is the northern half of the Annapurna Circuit with a summit in the middle of it: up the Marsyangdi through Chame and Pisang, the medieval high route through Ghyaru and Ngawal, Manang and the Jarsang valley to <strong>Thorong Phedi</strong>, then a camp below the peak, the summit, and the descent over the pass to <strong>Muktinath</strong> and the Kali Gandaki. From the top <strong>Dhaulagiri, Annapurna and the Tibetan plateau</strong> are all in view.</p>",
    highlights: [
      ["Summit Thorong Peak (6,144 m)", "A non-technical snow summit above the Thorong La, and one of the most accessible 6,000 m peaks in Nepal."],
      ["Cross the Thorong La (5,416 m)", "The highest point of the Annapurna Circuit, crossed on summit day on the way down to Muktinath."],
      ["The Ghyaru and Ngawal High Route", "The balcony trail above the Marsyangdi, past two medieval Tibetan villages."],
      ["Muktinath and the Kali Gandaki", "The temple sacred to Hindus and Buddhists, and the deepest gorge on earth."],
      ["Dhaulagiri From 6,000 m", "The view west from the summit over the Kali Gandaki to Dhaulagiri and Tukuche."],
    ],
    sections: [
      MANANG_BEST_TIME,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Thorong Peak is graded <strong>PD</strong>. From the high camp below the pass the route climbs scree and then a broad <strong>snow slope of 30 to 40 degrees</strong> to the summit ridge, roped as a team and with a fixed line where the slope steepens near the top. There is no technical rock or ice. Summit day is long: seven to eight hours up and back to the pass, then 1,600 m of descent to Muktinath — nine to eleven hours in all.</p>" +
          "<p>That descent is the real difficulty. After a 6,144 m summit the drop from the Thorong La to Muktinath is steep and relentless, and the itinerary keeps a reserve day at high camp so the summit is never forced on a bad morning.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>No previous climbing experience is needed, which is why Thorong Peak suits trekkers who have done the Circuit or Everest Base Camp and want a first 6,000 m summit. You should be fit for long days at altitude. Your guide runs a training session at high camp covering crampons, ice axe, roped movement and the fixed line.</p>" +
          "<p>The Circuit gives a gradual profile: Chame, Upper Pisang, Ngawal with an acclimatisation day, Yak Kharka, Thorong Phedi and Thorong High Camp at 4,850 m before the camp at 5,400 m. Two nights there, including the training day, prepare you for the summit.</p>",
      },
      insuranceSection("6,500 m", "Manang has a helipad and helicopters reach Thorong Phedi in good weather, and they are dispatched against a guarantee of payment."),
      KIT_PEAK,
    ],
    faqs: [
      { question: "Is it Thorong Peak or Thorang Peak?", answer: "Both spellings are used, as with the pass (Thorong La or Thorang La). It is the same peak, at 6,144 m, rising south of the pass." },
      { question: "Is Thorong Peak really non-technical?", answer: "On its normal route, yes: scree and a snow slope of 30 to 40 degrees, roped and in crampons, with a fixed line near the top. The challenge is the altitude and the length of summit day, not the climbing." },
      { question: "Why cross the pass on summit day?", answer: "Because the high camp sits just below the pass, and Muktinath on the far side is 1,600 m lower — the fastest way to thicker air after a 6,000 m summit. It is a long day, which is why the itinerary keeps a reserve day before it." },
      { question: "Where do we sleep?", answer: "In teahouses all the way to Thorong High Camp (4,850 m), then two nights in tents at about 5,400 m below the peak. Muktinath, Jomsom and Pokhara are lodges and hotels again." },
      { question: "How do we get back from Jomsom?", answer: "By a twenty-minute flight to Pokhara in the early morning, weather permitting, with a jeep down the Kali Gandaki as the alternative. Both are included." },
      { question: "Can I add Tilicho Lake?", answer: "Yes. Tilicho Lake (4,919 m) is a two to three-day side trip from Manang and makes excellent extra acclimatisation before the peak. We are glad to add it." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every three climbers on summit day, alongside your licensed guide."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      flights: ["Flight from Jomsom to Pokhara after the climb, subject to weather, with jeep transport as the alternative."],
      transport: ["Private jeep transport from Kathmandu to Dharapani via Besisahar.", "Private tourist vehicle from Pokhara to Kathmandu at the end of the trip."],
      cityAccommodation: ["Three nights of accommodation in Kathmandu with breakfast.", "One night of accommodation in Pokhara with breakfast."],
      camping: "Tented accommodation at Thorong Peak high camp (5,400 m), with a mess tent, kitchen tent and toilet tent.",
      permits: annapurnaPermit("Thorong Peak"),
      sherpa: "One climbing Sherpa for every three climbers on summit day, with all their equipment, wages and insurance.",
      extra: ["Cook and kitchen crew for the camping nights.", "A training session at high camp before the summit."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu and Pokhara." },
    porterDays: 13,
    gearRentalDays: 12,
    flightAddons: ["pkr-ktm"],
    fixedDepartureDay: "saturday",
    itineraryDescription:
      "A 16-day itinerary on the Annapurna Circuit to the summit of Thorong Peak (6,144 m), climbed from a camp below the Thorong La and descending over the pass to Muktinath.",
    inExDescription:
      "The Jomsom flight, jeep and road transfers, Kathmandu and Pokhara hotel nights, teahouse and tented accommodation, three meals a day on the trek, the NMA climbing permit, ACAP and TIMS, a licensed climbing guide with Sherpa support and the group climbing equipment are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Mar-May, Sep-Nov",
    meta: {
      title: "Thorang Peak Climbing (6,144 m) – 16 Days",
      description:
        "Climb Thorong (Thorang) Peak, 6,144 m, above the Thorong La on the Annapurna Circuit — a non-technical first 6,000 m summit. 16 days, finishing over the pass to Muktinath.",
      keywords: "thorang peak climbing, thorong peak climbing, thorong peak 6144m, easy 6000m peak nepal, annapurna circuit peak climbing, thorong la",
      tags: "Thorong Peak, Thorang Peak, Thorong La, Annapurna Circuit, Annapurna Region, Peak Climbing",
    },
  },
  days: [
    ...manangApproach("sixteen-day"),
    day("Trek from Ngawal (3,660 m) to Yak Kharka (4,050 m) via Manang", S.yakKharka, [
      "West along the high route from Ngawal and down to <strong>Manang (3,540 m)</strong>, where the group stops for lunch, the bakeries and the Himalayan Rescue Association's afternoon altitude talk if the timing works.",
      "From Manang the trail turns north-west up the Jarsang valley, leaving the Marsyangdi behind and climbing gently through the last juniper into open grazing country, with blue sheep on the slopes above.",
      "<strong>Yak Kharka (4,050 m)</strong> is a handful of lodges among grazing land. Around 6 hours. Overnight at Yak Kharka.",
    ]),
    chuluWestPeakClimbing.days[14], // Yak Kharka to Thorong Phedi
    day("Trek from Thorong Phedi (4,540 m) to Thorong High Camp (4,850 m)", S.thorongHc, [
      "A short, steep hour up the zigzags above Phedi to <strong>Thorong High Camp (4,850 m)</strong>, the highest lodges on the Circuit, on a shelf with the pass trail climbing away above it.",
      "The rest of the day is acclimatisation: a walk up the ridge behind the lodges toward 5,100 m with your guide, and back down to rest.",
      "The porters sort the camping loads for tomorrow, when the trip leaves the Circuit trail for the first time. Overnight at Thorong High Camp.",
    ]),
    day("Trek from Thorong High Camp (4,850 m) to Thorong Peak High Camp (5,400 m)", S.thorongPeakHc, [
      "Up the pass trail in the early morning with the trekkers, then off it to the south below the Thorong La, on a herders' path and then scree to a shelf below the peak's snow.",
      "<strong>Thorong Peak High Camp (5,400 m)</strong> is a tented camp just below the height of the pass, looking north across the Thorong La to the Mustang hills.",
      "The crew sets up the camp while you rest and drink. Around 4 hours. Overnight at high camp.",
    ]),
    day("Training and Reserve Day at Thorong Peak High Camp (5,400 m)", S.thorongPeakHc, [
      "A day at high camp that does two jobs. The morning is the training session on the snow above camp: crampons, ice axe and self-arrest, roped movement, and ascending and descending the fixed line.",
      "The afternoon is rest, food and fluids — a night at 5,400 m is valuable acclimatisation in itself. If the forecast for tomorrow is poor, this day becomes the wait and the summit moves back a day.",
      "Your guide sets the start time and the turnaround time over an early dinner. Overnight at high camp.",
    ]),
    day("Summit Thorong Peak (6,144 m), Cross the Thorong La and Descend to Muktinath (3,800 m)", S.muktinath, [
      "Moving by three, by headlamp, up scree and then the broad <strong>snow slope</strong>, roped as a team, with a fixed line where it steepens below the summit ridge.",
      "The summit of <strong>Thorong Peak (6,144 m)</strong> looks west over the Kali Gandaki to <strong>Dhaulagiri</strong> and Tukuche, south to the Annapurnas, and north across the Mustang plateau to Tibet. Then back down to camp, where the crew has packed up, and across to the <strong>Thorong La (5,416 m)</strong> and its prayer flags.",
      "The descent is the long part: 1,600 m down to <strong>Muktinath (3,800 m)</strong>, the temple complex sacred to Hindus and Buddhists. Nine to eleven hours in all. Overnight at Muktinath.",
    ], { elevation: 6144, pin: PT.thorongPeak }),
    day("Trek to Jomsom (2,720 m) and Fly to Pokhara (822 m)", S.pokhara, [
      "Down to <strong>Kagbeni</strong> and then south along the broad grey riverbed of the Kali Gandaki to <strong>Jomsom (2,720 m)</strong>, into the wind that funnels up the valley every day — or by jeep along the road, if legs are tired after yesterday.",
      "The flight to Pokhara leaves early, before the wind makes flying impossible; when it is grounded, a jeep down the Kali Gandaki is the alternative and is included.",
      "<strong>Pokhara (822 m)</strong> in the afternoon: lakeside, warm and green, and more than 5,000 m below the summit you stood on the day before. Overnight in Pokhara.",
    ], { pin: JOMSOM }),
    day("Drive from Pokhara (822 m) to Kathmandu (1,400 m)", KTM, [
      "A morning by Phewa Lake before the road, with the Annapurnas reflected in it on a clear day.",
      "The drive to Kathmandu takes most of the day on the Prithvi Highway, following the Trishuli east through gorge country with a lunch stop at a riverside restaurant. The 25-minute flight is available as an add-on.",
      "Back in Kathmandu in the evening. Your summit certificate is presented over dinner. Overnight in Kathmandu.",
    ]),
    departure("Safe travels — Pisang Peak and the Chulus, on the same approach, are the natural next step after Thorong Peak."),
  ],
};

// ── Direct Chulu West, Chulu East and Pisang ─────────────────────────────────

export const chuluWestDirect: Climb = {
  ...chuluWestPeakClimbing,
  price: 2850,
  content: {
    ...chuluWestPeakClimbing.content,
    slug: "chulu-west-peak-climbing",
    title: "Chulu West Peak Climbing",
    overview:
      "<p><strong>Chulu West (6,419 m)</strong> is the classic Chulu: a crevassed glacier and a <strong>snow slope of 40 to 45 degrees</strong> to a broad summit ridge, graded <strong>PD+</strong>, from a high camp at 5,300 m in the side valley north of Ngawal. It is one of the best first 6,000 m peaks in Nepal for climbers who want a proper glacier summit without the queues of the Khumbu.</p>" +
      "<p>This is the direct programme. You approach on the Annapurna Circuit's finest section — up the Marsyangdi through Chame and Pisang, then the high route through the medieval villages of <strong>Ghyaru and Ngawal</strong> — climb from base camp with a reserve day in hand, and drive out from <strong>Manang</strong> by the Marsyangdi road. If you want to finish over the Thorong La instead, the Annapurna Circuit &amp; Chulu West programme does exactly that.</p>",
    highlights: [
      ["Summit Chulu West (6,419 m)", "A PD+ glacier and snow summit above the Manang valley."],
      ["The Ghyaru and Ngawal High Route", "The balcony trail above the Marsyangdi, through two medieval Tibetan villages."],
      ["The Annapurna Range at Eye Level", "Annapurna II, III and IV, Gangapurna and Tilicho from the summit ridge."],
      ["A Reserve Day for the Summit", "Wind is the usual reason a Chulu is turned back, so a second attempt is built in."],
      ["A Direct Exit by Road", "Out from Manang by jeep, with no high pass to cross after the climb."],
    ],
    sections: [
      MANANG_BEST_TIME,
      ...chuluWestPeakClimbing.content.sections.slice(1, 2), // difficulty
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>No previous climbing experience is strictly needed, but this is a full 6,400 m glacier peak, and a previous trek above 5,000 m or a smaller peak first is a real advantage. You should be fit for long days at altitude. The training day at base camp covers crampons, roped glacier travel, fixed-line ascending and abseiling.</p>" +
          "<p>The approach acclimatises well: Chame, Upper Pisang and Ngawal with a full acclimatisation day, then two nights at base camp at 4,700 m including the training day, and a high camp at 5,300 m before the summit.</p>",
      },
      ...chuluWestPeakClimbing.content.sections.slice(3),
    ],
    faqs: [
      ...chuluWestPeakClimbing.content.faqs.filter((f) => !/Thorong|Circuit|Jomsom/i.test(f.question + f.answer)),
      { question: "How do we get out after the climb?", answer: "Back down to Manang, then by private jeep down the Marsyangdi road to Besisahar, and on to Kathmandu the next day. It is two days on the road, and both are included." },
      { question: "Can I finish over the Thorong La instead?", answer: "Yes — the Annapurna Circuit & Chulu West programme climbs the same peak and walks out over the Thorong La to Muktinath and Jomsom, adding three days." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every two climbers above base camp, with all their equipment, wages and insurance."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ].slice(0, 10),
    inclusions: {
      ...chuluWestPeakClimbing.content.inclusions,
      flights: [],
      transport: ["Private jeep transport from Kathmandu to Dharapani via Besisahar.", "Private jeep from Manang to Besisahar and onward transport to Kathmandu at the end of the climb."],
      cityAccommodation: ["Three nights of accommodation in Kathmandu with breakfast."],
    },
    exclusions: { ...chuluWestPeakClimbing.content.exclusions, cityMeals: "Lunch and dinner in Kathmandu." },
    flightAddons: [],
    porterDays: 12,
    gearRentalDays: 12,
    itineraryDescription:
      "A 16-day itinerary climbing Chulu West (6,419 m) from a base camp north of Ngawal, approached on the Annapurna Circuit high route and returning by road from Manang.",
    inExDescription:
      "Jeep transport up and down the Marsyangdi, Kathmandu hotel nights, teahouse and tented accommodation, three meals a day on the trek and at the camps, the NMA climbing permit, ACAP and TIMS, a licensed climbing guide with Sherpa support, group climbing equipment and the training day are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    meta: {
      title: "Chulu West Peak Climbing (6,419 m) – 16 Days",
      description:
        "Climb Chulu West (6,419 m), a PD+ glacier summit above Manang, by the Ghyaru and Ngawal high route, with a training day, a reserve day and a direct exit by road. 16 days from Kathmandu.",
      keywords: "chulu west peak climbing, chulu west 6419m, chulu west climbing itinerary, manang peak climbing, annapurna peak climbing",
      tags: "Chulu West, Annapurna Region, Peak Climbing, 6000m Peak, Manang",
    },
  },
  days: [
    ...chuluWestPeakClimbing.days.slice(0, 11), // Kathmandu to the summit
    day("Reserve Day at Chulu West Base Camp (4,700 m)", S.chuluWestBc, [
      "The day held in reserve. Wind is the usual reason a Chulu attempt is turned back — the valley funnels it and the summit ridge is fully exposed — and a second chance is worth more than any amount of equipment.",
      "If yesterday failed on conditions, the group returns to high camp today and climbs tomorrow, with the ropes already fixed and the glacier route marked.",
      "If the summit went to plan, camp comes down and the group walks down to Manang a day early, with time for the bakeries and a rest. Overnight at base camp or Manang.",
    ]),
    toManang(S.chuluWestBc),
    manangToBesisahar,
    besisaharToKathmandu,
    departure("Safe travels — Chulu East, 165 m higher and a full grade harder, is the natural next step from the same valley."),
  ],
};

const chuluEastReplace = (text: string, pairs: [string, string][]) =>
  pairs.reduce((s, [from, to]) => {
    if (!s.includes(from)) throw new Error(`Chulu East rewrite: text not found: ${from.slice(0, 60)}`);
    return s.replace(from, to);
  }, text);

export const chuluEastDirect: Climb = {
  ...chuluEastPeakClimbing,
  price: 3150,
  content: {
    ...chuluEastPeakClimbing.content,
    title: "Chulu East Peak Climbing",
    overview: chuluEastReplace(chuluEastPeakClimbing.content.overview, [
      [
        "And it shares the exit — over the <strong>Thorong La (5,416 m)</strong> to Muktinath and the Kali Gandaki.",
        "The way out is the quick one: back down to <strong>Manang</strong> and out by jeep on the Marsyangdi road, with no pass to cross on tired legs.",
      ],
    ]),
    highlights: [
      ...chuluEastPeakClimbing.content.highlights.slice(0, 4),
      ["A Direct Exit by Road", "Back to Manang and out by jeep, so the summit is the high point and the end of the hard work."],
    ],
    sections: chuluEastPeakClimbing.content.sections.map((s) => {
      if (s.heading === "Best Time to Climb") {
        return {
          ...s,
          content: chuluEastReplace(s.content, [
            [" and the Thorong La reliably open", ""],
            ["Winter is climbable in a settled window but the Thorong La closes regularly.", "Winter is climbable in a settled window, but the cold on the ridge is severe."],
          ]),
        };
      }
      if (s.heading === "Training, Experience & Acclimatisation") {
        return {
          ...s,
          content: chuluEastReplace(s.content, [
            [
              "The <strong>Thorong La</strong> on the way out at 5,416 m is comfortable on a body that has been to 6,584 m, and it makes a fitting end to the trip rather than an obstacle.",
              "After the summit the trip comes straight back down to Manang and out by road, so there is no high pass to cross after a long summit day.",
            ],
          ]),
        };
      }
      return s;
    }),
    faqs: chuluEastPeakClimbing.content.faqs.map((f) => {
      if (f.question === "Do we walk the full Annapurna Circuit?") {
        return {
          question: "How do we get out after the climb?",
          answer: "Back down to Manang, then by private jeep down the Marsyangdi road to Besisahar, and on to Kathmandu the next day. If you would rather finish over the Thorong La to Muktinath, it can be added for three extra days.",
        };
      }
      if (f.question === "How do we get back from Jomsom?") {
        return {
          question: "How long is the drive out from Manang?",
          answer: "Two days: seven to eight hours by jeep from Manang to Besisahar on a rough mountain road, then six to seven hours on the highway to Kathmandu. Both are by private vehicle and included.",
        };
      }
      return f;
    }),
    inclusions: {
      ...chuluEastPeakClimbing.content.inclusions,
      flights: [],
      transport: ["Private jeep transport from Kathmandu to Dharapani via Besisahar.", "Private jeep from Manang to Besisahar and onward transport to Kathmandu at the end of the climb."],
      cityAccommodation: ["Three nights of accommodation in Kathmandu with breakfast."],
    },
    exclusions: { ...chuluEastPeakClimbing.content.exclusions, cityMeals: "Lunch and dinner in Kathmandu." },
    flightAddons: [],
    porterDays: 12,
    gearRentalDays: 12,
    itineraryDescription:
      "A 16-day itinerary climbing Chulu East (6,584 m), the highest of the three Chulu summits, by its AD- north-east ridge, approached on the Annapurna Circuit high route and returning by road from Manang.",
    inExDescription:
      "Jeep transport up and down the Marsyangdi, Kathmandu hotel nights, teahouse and tented accommodation, three meals a day on the trek and at the camps, the NMA climbing permit, ACAP and TIMS, a licensed climbing guide with Sherpa support, group climbing equipment, rope fixing and the training day are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    meta: {
      ...chuluEastPeakClimbing.content.meta,
      title: "Chulu East Peak Climbing (6,584 m) – 16 Days",
      description:
        "Climb Chulu East (6,584 m), the highest of the Chulu peaks, by its AD- north-east ridge above Manang, with a corniced summit crest, full acclimatisation and a direct exit by road. 16 days.",
      tags: "Chulu East, Annapurna Region, Peak Climbing, 6000m Peak, Manang",
    },
  },
  days: [
    ...chuluEastPeakClimbing.days.slice(0, 11), // Kathmandu to the summit
    day("Reserve Day at Chulu East Base Camp (4,900 m)", S.chuluEastBc, [
      "The day held in reserve, and on Chulu East it is used more often than on the west peak. Wind on an exposed corniced ridge closes the route even in otherwise clear weather.",
      "If yesterday failed on conditions or on the clock, the group returns to high camp today and climbs tomorrow, with the ropes already fixed and the glacier route marked.",
      "If the summit went to plan, camp comes down and the group walks down to Manang a day early. Overnight at base camp or Manang.",
    ]),
    toManang(S.chuluEastBc),
    manangToBesisahar,
    besisaharToKathmandu,
    departure("Safe travels — Tilicho Peak and Singu Chuli are a fair step on from Chulu East, and both are in the Annapurna region."),
  ],
};

const pisangReserve = day("Reserve Day at Pisang Peak Base Camp (4,380 m)", S.pisangBc, [
  "The day held in reserve. On Pisang the usual reason to need it is wind on the exposed upper slope, or a member who needs another day at base camp before going high — on a fast approach that is not unusual.",
  "If yesterday failed, the group returns to high camp today and climbs tomorrow, with the ropes already fixed.",
  "If the summit went to plan, the day is rest at base camp, with the whole Annapurna range across the valley and nothing left to climb. Overnight at base camp.",
]);

export const pisangPeakDirect: Climb = {
  ...pisangPeakClimbing,
  price: 2250,
  content: {
    ...pisangPeakClimbing.content,
    slug: "pisang-peak-climbing",
    title: "Pisang Peak Climbing",
    overview:
      "<p><strong>Pisang Peak (6,091 m)</strong> rises directly above the village of <strong>Upper Pisang</strong> in the Manang valley, and it is the most accessible 6,000 m peak in the Annapurna region: base camp is four hours above the village, and the whole route is visible from the trail. The climb is graded <strong>PD+</strong> — a snow ridge and then a sustained <strong>300 m slope of 45 to 50 degrees on fixed rope</strong> to a short exposed summit crest.</p>" +
      "<p>This is the short, direct programme: a jeep up the Marsyangdi to Dharapani, two days' walk to Upper Pisang, the climb with a training day and a reserve day, and a jeep back down from Chame. Thirteen days from Kathmandu. If you would rather walk on over the Thorong La afterwards, the Annapurna Circuit &amp; Pisang Peak programme does that.</p>",
    highlights: [
      ["Summit Pisang Peak (6,091 m)", "A PD+ snow ridge and a sustained fixed-rope slope above Upper Pisang."],
      ["The Most Accessible 6,000 m Peak in Annapurna", "Base camp four hours above a lodge village, with the route in view all the way."],
      ["Annapurna II From the Summit", "Annapurna II, III and IV, Gangapurna and Manaslu across the valley."],
      ["Thirteen Days From Kathmandu", "A short climbing trip with a training day and a reserve day."],
      ["Upper Pisang", "A medieval Tibetan village with a gompa above the Marsyangdi, the base for the climb."],
    ],
    sections: [MANANG_BEST_TIME, ...pisangPeakClimbing.content.sections.slice(1)],
    faqs: [
      ...pisangPeakClimbing.content.faqs.filter((f) => !/Thorong|Circuit|Jomsom|Muktinath/i.test(f.question + f.answer)),
      { question: "How do we get out after the climb?", answer: "Back down to Chame, then by private jeep down the Marsyangdi to Besisahar and on to Kathmandu in one long day. It is included." },
      { question: "Can I continue over the Thorong La?", answer: "Yes — the Annapurna Circuit & Pisang Peak programme climbs the same peak and then walks on through Manang over the Thorong La to Muktinath and Jomsom." },
      FAQ_COMPANY,
    ].slice(0, 10),
    inclusions: {
      ...pisangPeakClimbing.content.inclusions,
      flights: [],
      transport: ["Private jeep transport from Kathmandu to Dharapani via Besisahar.", "Private jeep from Chame to Kathmandu at the end of the climb."],
      cityAccommodation: ["Three nights of accommodation in Kathmandu with breakfast."],
    },
    exclusions: { ...pisangPeakClimbing.content.exclusions, cityMeals: "Lunch and dinner in Kathmandu." },
    flightAddons: [],
    porterDays: 9,
    gearRentalDays: 9,
    itineraryDescription:
      "A 13-day itinerary climbing Pisang Peak (6,091 m) from a base camp above Upper Pisang, with a training day and a reserve day, and road transport both ways on the Marsyangdi.",
    inExDescription:
      "Jeep transport up and down the Marsyangdi, Kathmandu hotel nights, teahouse and tented accommodation, three meals a day on the trek and at the camps, the NMA climbing permit, ACAP and TIMS, a licensed climbing guide with Sherpa support, group climbing equipment and the training day are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    meta: {
      title: "Pisang Peak Climbing (6,091 m) – 13 Days",
      description:
        "Climb Pisang Peak (6,091 m) above Upper Pisang, the most accessible 6,000 m peak in the Annapurna region: a PD+ fixed-rope slope, a training day and a reserve day. 13 days from Kathmandu.",
      keywords: "pisang peak climbing, pisang peak 6091m, short peak climbing nepal, annapurna peak climbing, manang climbing",
      tags: "Pisang Peak, Annapurna Region, Peak Climbing, 6000m Peak, Manang",
    },
  },
  days: [
    ...manangApproach("thirteen-day").slice(0, 5), // arrival, briefing, Dharapani, Chame, Upper Pisang
    ...pisangPeakClimbing.days.slice(5, 9), // base camp, training, high camp, summit
    pisangReserve,
    day("Trek from Pisang Peak Base Camp (4,380 m) to Chame (2,670 m)", S.chame, [
      "Camp comes down after breakfast and the group drops straight back to <strong>Upper Pisang</strong> on the yak path, then follows the Marsyangdi down the valley.",
      "Past the <strong>Paungda Danda</strong>, the 1,500 m curved rock slab that fills the south side of the valley, and through the apple orchards at Bhratang, with the forest coming back as the valley drops.",
      "<strong>Chame (2,670 m)</strong> has hot springs beside the river, which after a summit and four nights in tents is worth the short walk. Around 6 to 7 hours. Overnight at Chame.",
    ]),
    chuluFarEastClimbing.days[14], // drive from Chame to Kathmandu
    departure("Safe travels — Chulu West and Chulu East, a little further up the same valley, are the natural next steps after Pisang Peak."),
  ],
};

// ── Pisang Peak & Chulu East ─────────────────────────────────────────────────

export const pisangAndChuluEast: Climb = {
  region: "Annapurna Region",
  price: 3950,
  difficulty: "difficult",
  maxAltitude: 6584,
  grade: "PD+ then AD-",
  center: [84.12, 28.65],
  zoom: 10.5,
  content: {
    slug: "pisang-peak-and-chulu-east-climbing",
    title: "Pisang Peak & Chulu East Climbing",
    overview:
      "<p>Two summits from one approach, in ascending order of difficulty. <strong>Pisang Peak (6,091 m)</strong> comes first, from a base camp above Upper Pisang: a PD+ snow ridge and a sustained fixed-rope slope that make an excellent warm-up. Then the team moves along the high route to <strong>Ngawal</strong> and climbs <strong>Chulu East (6,584 m)</strong>, the highest of the Chulu peaks, by its <strong>AD- north-east ridge</strong> — sustained snow and ice and a corniced crest.</p>" +
      "<p>The sequencing is what makes the trip work. Pisang puts you above 6,000 m a week into the trip, which is the best acclimatisation the harder peak can have, and by the time you reach Chulu East's ridge you have already done a long fixed-rope day with the same guide and Sherpas. The trip ends with the walk down to Manang and a jeep back along the Marsyangdi.</p>",
    highlights: [
      ["Two 6,000 m Summits", "Pisang Peak (6,091 m) and Chulu East (6,584 m) from one approach."],
      ["A Real Warm-Up", "Pisang's fixed-rope slope prepares you for the harder ridge on Chulu East."],
      ["The Corniced Ridge of Chulu East", "Sustained AD- snow and ice to the highest of the Chulu summits."],
      ["The Ghyaru and Ngawal High Route", "The balcony trail between the two peaks, through medieval Tibetan villages."],
      ["Acclimatised for the Big One", "A week above 4,000 m and one 6,000 m summit before Chulu East."],
    ],
    sections: [
      MANANG_BEST_TIME,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p><strong>Pisang Peak</strong> is graded <strong>PD+</strong>: a snow ridge from high camp at 5,400 m, then a sustained 300 m slope of 45 to 50 degrees on fixed rope and a short exposed summit crest. Summit day is nine to twelve hours.</p>" +
          "<p><strong>Chulu East</strong> is a full grade harder, <strong>AD-</strong>: a crevassed glacier from high camp at 5,530 m, then the north-east ridge on fixed rope through snow and ice at 45 to 50 degrees for several hours, and a corniced upper crest taken one at a time. Summit day is ten to thirteen hours, and it is usually the clock rather than the climbing that decides it.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>Previous time above 5,000 m is expected, and crampon and rope experience is a real advantage because the second peak is not a beginner's climb. Your guide runs a training day at Pisang base camp, and a skills check at Chulu East base camp before the ridge.</p>" +
          "<p>The profile builds steadily: Chame and Upper Pisang, two nights at Pisang base camp (4,380 m), high camp at 5,400 m and the first summit, then the high route to Ngawal, two nights at Chulu East base camp (4,900 m) and high camp at 5,530 m before the second.</p>",
      },
      insuranceSection("7,000 m", "Note that Chulu East is 6,584 m, so a policy capped at exactly 6,500 m does not cover the summit. Manang has a helipad and helicopters reach both base camps in good weather, against a guarantee of payment."),
      chuluEastPeakClimbing.content.sections[4], // packing list
    ],
    faqs: [
      { question: "Why climb Pisang Peak first?", answer: "Because it is lower and less committing, and it puts you above 6,000 m before the harder ridge on Chulu East. Climbing them the other way round would mean attempting the AD- ridge without that acclimatisation." },
      { question: "What if I only want one summit?", answer: "Anyone can stop after Pisang Peak and wait at Ngawal or Manang while the team climbs Chulu East. Some climbers find one 6,000 m summit is enough for a first trip, and that is a normal decision." },
      { question: "How much harder is Chulu East than Pisang Peak?", answer: "A full grade. Pisang's difficulty is a single sustained fixed-rope slope; Chulu East has a crevassed glacier, several hours of 45 to 50-degree ground and a corniced crest, and a longer summit day." },
      { question: "Is my insurance likely to cover 6,584 m?", answer: "Check carefully. Many mountaineering policies stop at exactly 6,500 m, which does not cover Chulu East's summit. Read the certificate before you fly." },
      { question: "How do we get out after the second summit?", answer: "Down to Manang, then by private jeep along the Marsyangdi road to Besisahar and on to Kathmandu the next day. Both are included." },
      { question: "Where are the camps?", answer: "Pisang Peak base camp is at 4,380 m above Upper Pisang, with high camp at 5,400 m. Chulu East base camp is at 4,900 m north of Ngawal, with high camp at 5,530 m. All are tented, with a cook crew." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every two climbers above base camp on both peaks."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      transport: ["Private jeep transport from Kathmandu to Dharapani via Besisahar.", "Private jeep from Manang to Besisahar and onward transport to Kathmandu at the end of the climb."],
      cityAccommodation: ["Three nights of accommodation in Kathmandu with breakfast."],
      camping: "Tented accommodation at Pisang Peak base camp (4,380 m) and high camp (5,400 m), and at Chulu East base camp (4,900 m) and high camp (5,530 m), with a mess tent, kitchen tent and toilet tent.",
      permits: `Nepal Mountaineering Association climbing permits for Pisang Peak and Chulu East, ${ANNAPURNA_PERMITS}.`,
      sherpa: MANANG_SHERPA,
      extra: ["Cook and kitchen crew for the camping nights.", "A training day at Pisang Peak base camp and a skills check at Chulu East base camp.", "Fixing of the north-east ridge of Chulu East by our climbing Sherpas."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu." },
    porterDays: 16,
    gearRentalDays: 16,
    fixedDepartureDay: "tuesday",
    itineraryDescription:
      "A 20-day itinerary climbing Pisang Peak (6,091 m) and then Chulu East (6,584 m), linked by the Ghyaru and Ngawal high route, returning by road from Manang.",
    inExDescription:
      "Jeep transport up and down the Marsyangdi, Kathmandu hotel nights, teahouse and tented accommodation, three meals a day on the trek and at the camps, both NMA climbing permits, ACAP and TIMS, a licensed climbing guide with Sherpa support and the group climbing equipment are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Mar-May, Sep-Nov",
    meta: {
      title: "Pisang Peak & Chulu East Climbing – 20 Days",
      description:
        "Climb Pisang Peak (6,091 m) and then Chulu East (6,584 m) on one Annapurna trip: a PD+ warm-up and an AD- corniced ridge, linked by the Ngawal high route. 20 days from Kathmandu.",
      keywords: "pisang peak and chulu east climbing, pisang chulu east, two peaks annapurna, chulu east 6584m, pisang peak 6091m",
      tags: "Pisang Peak, Chulu East, Annapurna Region, Combined Climb, Manang",
    },
  },
  days: [
    ...manangApproach("twenty-day").slice(0, 5), // arrival, briefing, Dharapani, Chame, Upper Pisang
    ...pisangPeakClimbing.days.slice(5, 9), // base camp, training, high camp, summit
    pisangReserve,
    day("Trek from Pisang Peak Base Camp (4,380 m) to Ngawal (3,660 m)", S.ngawal, [
      "Camp comes down after breakfast and the group descends to <strong>Upper Pisang</strong>, then takes the high route west, climbing to <strong>Ghyaru</strong> on a long zigzag and contouring on to Ngawal.",
      "It is the best walking day of the Circuit, on a balcony trail with the whole Annapurna range across a valley two kilometres deep — and it reads very differently with a summit already behind you.",
      "<strong>Ngawal (3,660 m)</strong> is a medieval Tibetan village of stone houses and prayer wheels, and the start of the Chulu East valley. Around 6 hours. Overnight at Ngawal.",
    ]),
    ...chuluEastPeakClimbing.days.slice(7, 11), // Chulu East base camp, training, high camp, summit
    day("Reserve Day at Chulu East Base Camp (4,900 m)", S.chuluEastBc, [
      "The day held in reserve for the second peak. Wind on Chulu East's corniced ridge closes the route even in otherwise clear weather, and a second chance is worth more than anything else on the trip.",
      "If yesterday failed on conditions or on the clock, the group returns to high camp today and climbs tomorrow, with the ropes already fixed.",
      "If the summit went to plan, camp comes down and the group walks down toward Manang a day early. Overnight at base camp or Manang.",
    ]),
    toManang(S.chuluEastBc),
    manangToBesisahar,
    besisaharToKathmandu,
    departure("Safe travels — after two 6,000 m summits, a 7,000 m peak such as Himlung Himal or Tilicho Peak is the natural next step."),
  ],
};

// ── Hiunchuli ────────────────────────────────────────────────────────────────

export const hiunchuliClimbing: Climb = {
  region: "Annapurna Region",
  price: 3450,
  difficulty: "difficult",
  maxAltitude: 6441,
  grade: "AD+",
  center: [83.86, 28.47],
  zoom: 10.5,
  content: {
    slug: "hiunchuli-peak-climbing",
    title: "Hiunchuli Peak Climbing",
    overview:
      "<p><strong>Hiunchuli (6,441 m)</strong> is the peak that guards the entrance to the <strong>Annapurna Sanctuary</strong>, the eastern outlier of Annapurna South, and one of the more serious trekking peaks in Nepal. The route climbs from a base camp on the south side of the Sanctuary to a high camp on a glacier shoulder, then up a <strong>steep snow and ice face of 45 to 55 degrees</strong> with crevasses and a corniced summit ridge — graded around <strong>AD+</strong>, and not a first peak.</p>" +
      "<p>What it gives in return is a summit in the middle of the Annapurna massif, with <strong>Annapurna I, Annapurna South, Machhapuchhre and Gangapurna</strong> all close, on an approach that is one of the classic walks of Nepal: Ghandruk, Chomrong, the Modi Khola gorge and Annapurna Base Camp. The peak was first climbed in 1971 and sees few ascents, which is part of the appeal.</p>",
    highlights: [
      ["Summit Hiunchuli (6,441 m)", "A steep AD+ snow and ice face to the peak at the gate of the Annapurna Sanctuary."],
      ["The Annapurna Sanctuary", "Base camp inside the ring of Annapurna I, Annapurna South and Machhapuchhre."],
      ["A Serious Trekking Peak", "Crevasses, a sustained face and a corniced ridge — a step up from the Chulus and Tharpu Chuli."],
      ["The Modi Khola Approach", "Gurung villages, rhododendron and bamboo forest on the walk from Pokhara."],
      ["Very Few Ascents", "A peak most Sanctuary visitors look at and very few climb."],
    ],
    sections: [
      SANCTUARY_BEST_TIME,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Hiunchuli is graded around <strong>AD+</strong>, and it is one of the harder peaks on the Nepal Mountaineering Association's list. From high camp at about 5,250 m the route crosses a crevassed glacier roped, then climbs a <strong>sustained face of 45 to 55 degrees</strong> on fixed line, with ice sections depending on the season, to a corniced summit ridge. Summit day is ten to twelve hours from high camp.</p>" +
          "<p>Conditions vary a great deal from year to year, and the face can carry avalanche risk after heavy snow. The Sherpa team fixes the face before the summit push, and the guide's decision on conditions is final.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for a <strong>previous 6,000 m summit</strong> or equivalent alpine experience, and confidence on steep snow and ice with crampons, fixed lines and abseils. The skills day at base camp is a check, not a course.</p>" +
          "<p>The approach acclimatises steadily through the Modi Khola to Annapurna Base Camp at 4,130 m, with an acclimatisation day there, then two nights at base camp at 4,500 m including the skills day, and high camp at 5,250 m before the summit.</p>",
      },
      insuranceSection("6,500 m", "Helicopters reach Annapurna Base Camp routinely from Pokhara and can land near base camp in good weather, against a guarantee of payment."),
      KIT_PEAK,
    ],
    faqs: [
      { question: "How hard is Hiunchuli compared with Tharpu Chuli?", answer: "Much harder. Tharpu Chuli is a short PD+ ridge; Hiunchuli is a sustained steep face with crevasses and a corniced ridge, graded around AD+, and a summit day twice as long." },
      { question: "What experience do I need?", answer: "A previous 6,000 m summit or solid alpine experience, and comfort on 45 to 55-degree snow and ice with crampons and fixed lines. It is not a first climbing peak." },
      { question: "Where is base camp?", answer: "On the south side of the Annapurna Sanctuary at about 4,500 m, reached from Annapurna Base Camp, with a high camp at about 5,250 m on the glacier shoulder below the upper face." },
      { question: "Is there avalanche risk?", answer: "After heavy snow, yes, on the upper face. The Sherpa team assesses the face as it fixes the route, and the guide will not commit the team to it in poor conditions. The reserve day exists for this." },
      { question: "When was Hiunchuli first climbed?", answer: "In 1971. It has seen relatively few ascents since, partly because Tharpu Chuli and Singu Chuli are the Sanctuary's better-known peaks." },
      { question: "Can I fly between Kathmandu and Pokhara?", answer: "Yes. Both road transfers can be replaced by the 25-minute flight as an add-on." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every two climbers above base camp, with the face fixed by our own team."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      transport: ["Private tourist vehicle between Kathmandu and Pokhara, and jeep transfers between Pokhara and the trailhead."],
      cityAccommodation: ["Three nights of accommodation in Kathmandu with breakfast.", "Two nights of accommodation in Pokhara with breakfast."],
      camping: "Tented accommodation at Hiunchuli base camp (4,500 m) and high camp (5,250 m), with a mess tent, kitchen tent and toilet tent.",
      permits: annapurnaPermit("Hiunchuli"),
      sherpa: "One climbing Sherpa for every two climbers above base camp, with all their equipment, wages and insurance.",
      extra: ["Cook and kitchen crew for the camping nights.", "A skills check at base camp before the climb.", "Fixing of the upper face by our climbing Sherpas."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu and Pokhara." },
    porterDays: 14,
    gearRentalDays: 14,
    flightAddons: ["ktm-pkr", "pkr-ktm"],
    fixedDepartureDay: "monday",
    itineraryDescription:
      "A 20-day itinerary through the Annapurna Sanctuary to the summit of Hiunchuli (6,441 m), from a base camp on the south side of the Sanctuary with a high camp on the glacier.",
    inExDescription:
      "Road transfers, Kathmandu and Pokhara hotel nights, teahouse and tented accommodation, three meals a day on the trek, the NMA climbing permit, ACAP and TIMS, a licensed climbing guide with Sherpa support, rope fixing and the group climbing equipment are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Apr-May, Oct-Nov",
    meta: {
      title: "Hiunchuli Peak Climbing (6,441 m) – 20 Days",
      description:
        "Climb Hiunchuli (6,441 m), the peak at the gate of the Annapurna Sanctuary, by a steep AD+ snow and ice face. 20 days from Kathmandu via Pokhara and Annapurna Base Camp.",
      keywords: "hiunchuli peak climbing, hiunchuli 6441m, annapurna sanctuary climbing, technical trekking peak nepal, annapurna base camp peak",
      tags: "Hiunchuli, Annapurna Sanctuary, Annapurna Region, Peak Climbing, 6000m Peak",
    },
  },
  days: [
    ...sanctuaryApproach("twenty-day"),
    day("Acclimatisation Day at Annapurna Base Camp (4,130 m)", S.abc, [
      "A day inside the Sanctuary before the climb begins. The morning walk climbs the moraine above the lodges toward the foot of Annapurna I's south face, gaining 300 to 400 m and coming back down.",
      "The view is the whole ring of the Sanctuary: <strong>Annapurna I, Annapurna South, Hiunchuli, Machhapuchhre, Gangapurna and Tharpu Chuli</strong>. Your guide points out the line on Hiunchuli's face from here.",
      "The afternoon is rest and a kit check. Overnight at Annapurna Base Camp.",
    ]),
    day("Trek from Annapurna Base Camp (4,130 m) to Hiunchuli Base Camp (4,500 m)", S.hiunchuliBc, [
      "South-west across the Sanctuary floor, off the trekking trail, onto the moraine below Hiunchuli's north-east face. Three to four hours with the porters carrying the camp.",
      "<strong>Hiunchuli Base Camp (4,500 m)</strong> sits on a moraine shelf with the face rising directly above and the Sanctuary's lodges far below.",
      "The crew sets up camp while you rest. Overnight at base camp.",
    ]),
    day("Skills Check and Acclimatisation Day at Hiunchuli Base Camp (4,500 m)", S.hiunchuliBc, [
      "A working day on the glacier near camp, and on a peak of this grade it is a skills check rather than a lesson: roped glacier travel with correct spacing, crevasse rescue basics, front-pointing on steep ice, changing over at anchors and abseiling.",
      "Meanwhile the Sherpa team is above, fixing the lower face and carrying to high camp.",
      "In the afternoon the group walks up toward the glacier and back down for acclimatisation. Overnight at base camp.",
    ]),
    day("Trek from Base Camp (4,500 m) to Hiunchuli High Camp (5,250 m)", S.hiunchuliHc, [
      "A steep climb onto the glacier shoulder below the upper face, gaining 750 m in four to five hours, roped across the crevassed section.",
      "<strong>High camp (5,250 m)</strong> is exposed and cold, on snow, with the face directly above and Machhapuchhre's summit across the Sanctuary.",
      "The climbing Sherpas have the tents pitched and the stove running by the time the group arrives, and the first job is to drink — two litres before dinner is the target at this height.",
      "Early dinner, and your guide's weather call and turnaround time. Overnight at high camp.",
    ]),
    day("Summit Hiunchuli (6,441 m) and Descend to Base Camp (4,500 m)", S.hiunchuliBc, [
      "Away around one in the morning, roped across the glacier to the foot of the face.",
      "The face is the climb: <strong>45 to 55 degrees</strong> of snow and ice on fixed line for several hours, front-pointing on the steeper sections, to the <strong>corniced summit ridge</strong>, followed one at a time. From the summit of <strong>Hiunchuli (6,441 m)</strong> Annapurna South and Annapurna I stand directly to the west and north, with Machhapuchhre and the whole Sanctuary below.",
      "Down by abseil to high camp and on to base camp. Twelve to fourteen hours. Overnight at base camp.",
    ], { elevation: 6441, pin: PT.hiunchuli }),
    day("Reserve Day at Hiunchuli Base Camp (4,500 m)", S.hiunchuliBc, [
      "The day held in reserve, and on Hiunchuli it is used often: fresh snow on the face means waiting for it to settle, and cloud can sit on the summit ridge for a day.",
      "If yesterday failed on conditions, the group returns to high camp today and climbs tomorrow with the ropes in place.",
      "If the summit went to plan, the Sherpas strip the ropes and the camp comes down. Overnight at base camp.",
    ]),
    ...sanctuaryExit(S.hiunchuliBc),
    departure("Safe travels — Singu Chuli, across the Sanctuary, is the next step up from Hiunchuli, and a 7,000 m expedition is not far beyond it."),
  ],
};

// ── Annapurna IV ─────────────────────────────────────────────────────────────

const A4 = { bc: S.a4Bc, peak: "Annapurna IV" };

export const annapurnaIvExpedition: Climb = {
  region: "Annapurna Region",
  price: 15500,
  difficulty: "extreme",
  maxAltitude: 7525,
  grade: "AD+",
  expedition: true,
  royalty: true,
  center: [84.09, 28.6],
  zoom: 10.5,
  content: {
    slug: "annapurna-iv-expedition",
    title: "Annapurna IV Expedition",
    overview:
      "<p><strong>Annapurna IV (7,525 m)</strong> is the summit at the eastern end of the Annapurna Himal, between Annapurna II and Annapurna III, and it rises directly above the <strong>Manang valley</strong>. It was first climbed in 1955 by a German expedition from the north side, and that is the side we climb: from a base camp above Humde on the Annapurna Circuit, three camps on the glacier and snow of the <strong>north face and north-west ridge</strong>, and a summit far above the villages you walked through on the way in.</p>" +
      "<p>It is a <strong>Department of Tourism royalty peak</strong> and a full expedition: an acclimatisation rotation, our own Sherpa team fixing the route, and reserve days for the weather. The technical difficulty is moderate for its height — glacier, snow slopes and a long ridge rather than steep ice — which makes Annapurna IV a sound step for climbers who have done a 6,000 m peak and want their first serious 7,000 m summit.</p>",
    highlights: [
      ["Summit Annapurna IV (7,525 m)", "A 7,500 m summit of the Annapurna Himal, first climbed from this side in 1955."],
      ["Base Camp Above the Circuit", "An expedition base on the slopes above Humde, a day's walk from Manang's bakeries."],
      ["Three Camps on the North Side", "Glacier, snow slopes and a long ridge, fixed by our own Sherpa team."],
      ["The Manang Valley From 7,500 m", "Chulu, Pisang Peak, Tilicho and the Thorong La far below the summit."],
      ["A First Serious 7,000 m Peak", "Moderate technical difficulty for its height, with a full expedition structure."],
    ],
    sections: [
      MANANG_BEST_TIME,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Annapurna IV is graded around <strong>AD+</strong>. From base camp at 4,400 m the route climbs to <strong>Camp 1 (5,100 m)</strong> at the edge of the glacier, <strong>Camp 2 (5,800 m)</strong> on a snow shelf below the north face, and <strong>Camp 3 (6,600 m)</strong> below the ridge. Summit day follows snow slopes of 35 to 45 degrees and the long north-west ridge, on fixed line where it is steep or exposed, and takes ten to fourteen hours.</p>" +
          "<p>The hazards are those of a big glaciated mountain: crevasses, the condition of the snow after storms, and the length of the ridge at altitude. Supplementary oxygen is not standard on Annapurna IV but is available as an add-on.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for a <strong>previous 6,000 m summit</strong> — Chulu West, Mera or Island Peak — and comfort with crampons, fixed lines and glacier travel. Fitness for several consecutive long days at altitude matters more than technical skill.</p>" +
          "<p>The approach acclimatises along the Circuit to Ngawal with a full rest day, then base camp at 4,400 m, a rotation that sleeps at Camp 1 and touches Camp 2, and a second rotation that sleeps at Camp 2 and touches Camp 3 before the summit push.</p>",
      },
      insuranceSection("7,500 m", "Manang has a helipad and helicopters can reach base camp in good weather; above it, rescue is by the team. Evacuation is dispatched against a guarantee of payment."),
      KIT_EXPEDITION,
    ],
    faqs: [
      { question: "Is Annapurna IV the same as Annapurna I?", answer: "No. Annapurna I (8,091 m) is the main summit, 30 km to the west. Annapurna IV (7,525 m) is the eastern summit of the Annapurna Himal, between Annapurna II and III, and climbed from the Manang side." },
      { question: "Is oxygen used?", answer: "Not as standard. Most climbers summit Annapurna IV without supplementary oxygen; bottles, masks and regulators can be added if you would like them for the summit push." },
      { question: "What experience do I need?", answer: "A previous 6,000 m summit and comfort with crampons, fixed lines and glacier travel. It is a good first serious 7,000 m peak because its difficulty is the altitude and length rather than steep technical ground." },
      { question: "Where is base camp?", answer: "On grassy slopes above Humde in the Manang valley, at about 4,400 m, a short walk from the Annapurna Circuit." },
      { question: "What is the royalty?", answer: "Annapurna IV is a Department of Tourism royalty peak, so the expedition needs a government permit, a liaison officer and the waste-management deposit. All are included." },
      { question: "Can I combine it with the Thorong La?", answer: "Yes. Manang and the Thorong La are close to base camp, and walking out over the pass to Muktinath and Jomsom adds three days. We are glad to quote it." },
      FAQ_SUMMIT_BONUS,
      faqSherpa("One climbing Sherpa for every two climbers on the mountain, and one per climber on the summit push."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      transport: ["Private jeep transport from Kathmandu to Dharapani, and from Pisang to Besisahar and Kathmandu after the expedition, with transport of expedition cargo to base camp."],
      cityAccommodation: ["Four nights of accommodation in Kathmandu with breakfast."],
      camping: "Full board at base camp with individual tents, a dining tent, kitchen, shower and toilet tents, and high-altitude tents at Camps 1, 2 and 3.",
      permits: `Department of Tourism expedition royalty for Annapurna IV, ${ANNAPURNA_PERMITS}.`,
      sherpa: "One climbing Sherpa for every two climbers on the mountain and one per climber on the summit push, with all their equipment, wages and insurance.",
      extra: ["Satellite communication and solar power at base camp.", "Base camp cook team and kitchen staff for the expedition."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu." },
    extraOxygenBottles: true,
    gearRentalDays: 28,
    fixedDepartureDay: "thursday",
    itineraryDescription:
      "A 35-day expedition on Annapurna IV (7,525 m) from a base camp above Humde in the Manang valley, with three camps, two acclimatisation rotations and reserve days.",
    inExDescription:
      "Jeep transport, Kathmandu hotel nights, teahouse and base camp accommodation, all meals, the royalty and park fees, an expedition leader, liaison officer and climbing Sherpas, and the group climbing equipment are included, while international flights, visa, insurance, personal gear, oxygen, city meals, the summit bonus and tips are not.",
    bestTime: "Apr-May, Sep-Oct",
    meta: {
      title: "Annapurna IV Expedition (7,525 m) – 35 Days",
      description:
        "Climb Annapurna IV (7,525 m) from the Manang valley: three camps on the north side, two rotations and reserve days. A 35-day expedition and a sound first 7,000 m peak.",
      keywords: "annapurna iv expedition, annapurna 4 climbing, annapurna iv 7525m, 7000m expedition nepal, manang expedition",
      tags: "Annapurna IV, Manang, Annapurna Region, 7000m Expedition",
    },
  },
  days: [
    ...manangApproach("thirty-five-day"),
    day("Trek from Ngawal (3,660 m) to Annapurna IV Base Camp (4,400 m)", S.a4Bc, [
      "Down from Ngawal to the Marsyangdi at <strong>Humde</strong>, the village with Manang's airstrip, then south up the grassy slopes on the far side of the valley toward the foot of the glacier.",
      "<strong>Annapurna IV Base Camp (4,400 m)</strong> sits on the slope above Humde with the glacier and the north face directly above, and the Chulu peaks across the valley behind you.",
      "The expedition crew has carried the camp up from Humde; the afternoon is for settling into your tent. Around 5 hours. Overnight at base camp.",
    ]),
    ...expeditionBlock({
      x: A4,
      camps: [S.a4C1, S.a4C2, S.a4C3],
      legs: [
        "The route climbs moraine and then the edge of the glacier above Humde, roped, to Camp 1 in four to five hours.",
        "Above Camp 1 the glacier is crevassed and climbed roped, with fixed line on the steeper snow slopes below the north face.",
        "The snow slopes above Camp 2 rise at 35 to 45 degrees toward the north-west ridge, fixed where they steepen.",
      ],
      summit: {
        at: PT.a4,
        m: 7525,
        paras: [
          "Away around midnight, roped and on the fixed line, up the snow slopes above Camp 3 onto the <strong>north-west ridge</strong>.",
          "The ridge is long and at altitude, followed for hours to the summit of <strong>Annapurna IV (7,525 m)</strong>, with Annapurna II to the east, Annapurna III and Gangapurna to the west, and the Manang valley, the Chulus and the Thorong La far below.",
          "Back down the ridge to Camp 3 and on to Camp 2. Twelve to fifteen hours. Overnight at Camp 2.",
        ],
      },
      descendTo: 1,
      settle: "The Sherpa team sets off to find the line through the lower glacier to Camp 1.",
      training: "The morning is on the glacier above camp: roped travel with correct spacing, crevasse rescue basics, and ascending and abseiling the fixed line.",
      rest1: 2,
      rest2: 1,
      waits: 2,
      reserves: 3,
    }),
    day("Descend to Humde (3,330 m) and Drive to Besisahar (760 m)", S.besisahar, [
      "Down from base camp to <strong>Humde</strong> in the morning, with the porters and the expedition loads.",
      "From the road a jeep takes the team down the Marsyangdi through Pisang, Chame and Dharapani to <strong>Besisahar (760 m)</strong>, past every village you walked through on the way in.",
      "A long day, and a warm evening after a month at altitude. Overnight in Besisahar.",
    ]),
    besisaharToKathmandu,
    kathmanduRecovery("Annapurna IV", "Department of Tourism"),
    departure("Safe travels — after a 7,500 m summit, Manaslu and Annapurna I are the 8,000 m peaks closest to home."),
  ],
};
