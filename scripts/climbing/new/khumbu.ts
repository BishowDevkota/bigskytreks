/**
 * New Khumbu climbs: Khongma Tse, Amphu Gyabjen and Abi Peak below and just
 * above 6,000 m, Pachermo approached from Thame, the two Everest Base Camp
 * combinations, and the Nuptse expedition.
 *
 * The trail days the October files already wrote — Lukla to Dingboche, the
 * Island Peak and Lobuche East climbing stages, the walk out — are reused
 * from them unchanged, so the same ground reads the same way on every page.
 */
import {
  CHHUKUNG, DINGBOCHE, DOLE, EVEREST_BC, GOKYO, GORAK_SHEP, KALA_PATTHAR, KONGMA_LA, LOBUCHE_BC,
  LOBUCHE_VILLAGE, MACHHERMO, NAMCHE, PANGBOCHE, TASHI_LAPCHA, THAME,
} from "../places";
import { everestExpedition } from "../everest-lhotse";
import { khumbuApproach } from "../everest-lhotse";
import { islandPeakClimbing, lobucheEastPeakClimbing, pokaldePeakClimbing, BEST_TIME_KHUMBU, INSURANCE_6000 } from "../khumbu-island";
import { khumbuApproachDays } from "../khumbu-combos";
import type { Climb, ClimbDay } from "../types";
import {
  FAQ_COMMS, FAQ_COMPANY, FAQ_GEAR_RENTAL, FAQ_SUMMIT_BONUS, KIT_EXPEDITION, KIT_PEAK, KTM,
  day, departure, faqSherpa, insuranceSection, kathmanduRecovery, puja, reserveDays, restDays,
  settleIn, stop, trainingDay, weatherWaits,
} from "./kit";

const LUKLA_FLIGHTS = [
  "Round-trip flight between Kathmandu and Lukla, including the road transfer to and from Manthali in Ramechhap when the flights are operating from there in peak season.",
];
const KHUMBU_FEES = "Sagarmatha National Park entry permit, and the Khumbu Pasang Lhamu Rural Municipality permit";
const NMA = (peak: string) => `Nepal Mountaineering Association climbing permit for ${peak}, ${KHUMBU_FEES}.`;
const SHERPA_1_3 = "One climbing Sherpa for every three climbers on summit day, with all their equipment, wages and insurance.";
const SHERPA_1_2 = "One climbing Sherpa for every two climbers above base camp, with all their equipment, wages and insurance.";
const CITY_HOTELS = ["Two nights of accommodation in Kathmandu with breakfast."];

/** Approach days with the trip length restated in the briefing. */
const approach = (planWord: string) => khumbuApproachDays(planWord);

// Points the October places file does not hold. Camps with no mapped node are
// placed on the route between verified points and marked approx.
const PT = {
  kongmaTseBc: { lng: 86.8436, lat: 27.9244 }, // the tarns below the Kongma La, approx
  kongmaTse: { lng: 86.8406, lat: 27.9375 }, // approx, north of the pass
  amphuBc: { lng: 86.8858, lat: 27.8919 }, // approx, across the Imja Khola from Chhukung
  amphu: { lng: 86.8825, lat: 27.8800 }, // approx
  thangnak: { lng: 86.7236, lat: 27.9478 }, // approx
  abiBc: { lng: 86.7242, lat: 27.9653 }, // approx
  abiHc: { lng: 86.7225, lat: 27.9744 }, // approx
  abi: { lng: 86.7207, lat: 27.9837 },
  thengbo: { lng: 86.5903, lat: 27.8667 }, // approx
  ngole: { lng: 86.5561, lat: 27.8658 }, // approx
  pachermoHc: { lng: 86.5083, lat: 27.8733 }, // approx
  pachermo: { lng: 86.5122, lat: 27.8822 }, // approx
  nuptseC1: { lng: 86.8817, lat: 27.9689 },
  nuptseC2: { lng: 86.9022, lat: 27.9739 },
  nuptseC3: { lng: 86.8956, lat: 27.9686 }, // approx
  nuptse: { lng: 86.8869, lat: 27.9633 },
};

const S = {
  chhukung: stop("Chhukung", 4730, CHHUKUNG, "The last lodges in the Imja valley, on the moraine below the Lhotse south face."),
  dingboche: stop("Dingboche", 4410, DINGBOCHE, "A summer settlement of stone-walled fields in the Imja valley below Ama Dablam."),
  lobuche: stop("Lobuche", 4940, LOBUCHE_VILLAGE, "A small lodge settlement on the moraine of the Khumbu glacier."),
  gorakShep: stop("Gorak Shep", 5164, GORAK_SHEP, "The last lodges below Everest Base Camp, on a sandy lake bed beneath Kala Patthar."),
  pangboche: stop("Pangboche", 3930, PANGBOCHE, "The oldest permanent Sherpa village in the Khumbu, among juniper and birch."),
  namche: stop("Namche Bazaar", 3440, NAMCHE, "The Sherpa capital, built into a natural amphitheatre above the Dudh Koshi."),
  kongmaTseBc: stop("Khongma Tse Base Camp", 5200, PT.kongmaTseBc, "A tented camp among the tarns below the Kongma La, at the foot of Khongma Tse."),
  amphuBc: stop("Amphu Gyabjen Base Camp", 5050, PT.amphuBc, "A tented camp on the moraine across the Imja Khola from Chhukung, below Amphu Gyabjen's north ridge."),
  dole: stop("Dole", 4040, DOLE, "A cluster of lodges in juniper and birch on the west bank of the Dudh Koshi."),
  machhermo: stop("Machhermo", 4470, MACHHERMO, "A lodge village in a side valley of the Gokyo trail, home to the Himalayan Rescue Association's post."),
  gokyo: stop("Gokyo", 4790, GOKYO, "A lodge village on the shore of Dudh Pokhari, the third Gokyo lake, beside the Ngozumpa glacier."),
  thangnak: stop("Thangnak", 4700, PT.thangnak, "A handful of lodges on the east side of the Ngozumpa glacier, below the Cho La and Abi."),
  abiBc: stop("Abi Base Camp", 5355, PT.abiBc, "A tented camp on a moraine shelf north of Thangnak, below the south side of Abi."),
  abiHc: stop("Abi High Camp", 5610, PT.abiHc, "A small high camp at the edge of Abi's glacier, the starting point for the summit."),
  thame: stop("Thame", 3800, THAME, "A Sherpa village below the Tashi Lapcha, with a cliffside monastery above the fields."),
  thengbo: stop("Thengbo", 4350, PT.thengbo, "A summer herding settlement on the trail from Thame toward the Tashi Lapcha."),
  ngole: stop("Ngole", 5110, PT.ngole, "A tented camp on the moraine below the Tashi Lapcha, the last flat ground on the Khumbu side."),
  pachermoHc: stop("Pachermo High Camp", 5500, PT.pachermoHc, "A camp on the glacier below the Tashi Lapcha, directly beneath the south side of Pachermo."),
  ebc: stop("Everest Base Camp", 5364, EVEREST_BC, "The base camp for Everest, Lhotse and Nuptse, on the moraine below the Khumbu Icefall."),
  lobucheBc: stop("Lobuche East Base Camp", 4950, LOBUCHE_BC, "A tented camp on the moraine below the south ridge of Lobuche East."),
};

const NUPTSE_BC = { bc: S.ebc, peak: "Nuptse" };

// ── Shared new days ──────────────────────────────────────────────────────────

const toLobuche: ClimbDay = day("Trek from Dingboche (4,410 m) to Lobuche (4,940 m)", S.lobuche, [
  "North-west onto a broad ridge above the village, then along the shelf above the Pheriche valley to <strong>Thukla (4,620 m)</strong> and the steep pull up the terminal moraine of the Khumbu glacier.",
  "The top of that climb is the <strong>Thukla memorial</strong> — a field of stone chortens and plaques for climbers lost on Everest and the peaks around it. Most groups stop here for a quiet twenty minutes before the last hour along the moraine.",
  "<strong>Lobuche (4,940 m)</strong> is a handful of lodges beside the glacier, with Nuptse's wall filling the eastern sky. Around 5 hours. Overnight at Lobuche.",
]);

const toEbc: ClimbDay = day("Trek to Everest Base Camp (5,364 m) and Gorak Shep (5,164 m)", S.gorakShep, [
  "North along the lateral moraine to <strong>Gorak Shep (5,164 m)</strong>, the last flat ground in the valley and the site of the 1953 base camp, where packs are dropped at the lodge.",
  "Then out onto the glacier for two hours, picking a line through ice pinnacles and rubble to <strong>Everest Base Camp (5,364 m)</strong> — a city of tents in spring, directly beneath the Khumbu Icefall, which is loud and visibly moving.",
  "Back to Gorak Shep in the late afternoon. Ten days into the trip and with Nangkartshang behind you, the altitude is hard work but manageable — and every hour spent this high now is acclimatisation the peak will be glad of. Around 7 to 8 hours. Overnight at Gorak Shep.",
], { pin: EVEREST_BC });

// ── Khongma Tse ──────────────────────────────────────────────────────────────

export const khongmaTseClimbing: Climb = {
  region: "Everest Region",
  price: 2450,
  difficulty: "challenging",
  maxAltitude: 5849,
  grade: "PD",
  center: [86.83, 27.92],
  zoom: 11,
  content: {
    slug: "khongma-tse-climbing",
    title: "Khongma Tse Climbing",
    overview:
      "<p><strong>Khongma Tse (5,849 m)</strong> — once known as <strong>Mehra Peak</strong> — rises directly north of the <strong>Kongma La</strong>, one of a line of small summits on the long south-west ridge of Nuptse. Its south side is a glacier and snow slope climbed from a camp among the tarns below the pass, and that is the route we take: a genuine snow summit with crampons and a rope, short enough to start at dawn rather than midnight.</p>" +
      "<p>The view is out of proportion to the height. From the top the <strong>Khumbu glacier</strong> runs straight below you to Lobuche, with <strong>Everest, Lhotse, Nuptse, Makalu and Ama Dablam</strong> close enough to read the routes on. The itinerary acclimatises through Namche and Dingboche, approaches from <strong>Chhukung</strong>, and walks out over the Kongma La itself to Lobuche, so the return crosses new ground instead of retracing the way in.</p>",
    highlights: [
      ["Summit Khongma Tse (5,849 m)", "A PD glacier and snow climb on the Nuptse ridge, with a dawn start and no technical headwall."],
      ["Cross the Kongma La (5,535 m)", "The highest of the three Khumbu passes, crossed on the way out into the Khumbu valley."],
      ["The Khumbu Glacier From Above", "A summit that looks straight down the glacier to Lobuche, with Everest and Lhotse across the valley."],
      ["A First Glacier Summit", "Crampons, rope and a short snow slope — the step between a trekking pass and Island Peak."],
      ["A Loop Through the Imja and Khumbu", "In by Chhukung, out by Lobuche, with the classic acclimatisation stops at Namche and Dingboche."],
    ],
    sections: [
      BEST_TIME_KHUMBU,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Khongma Tse is graded <strong>PD</strong>. From base camp the route climbs to the edge of the glacier north of the Kongma La, then follows its margin and a <strong>snow slope of 30 to 40 degrees</strong> to the summit ridge — roped as a team, in crampons, with a fixed line where the slope steepens near the top. Summit day is six to eight hours round trip from camp.</p>" +
          "<p>There is no ladder, no ice wall and no long fixed-rope section, which is why the peak suits a first climb. What it does ask for is steady crampon work on a slope that is properly exposed near the top, and the stamina to follow a summit with the <strong>Kongma La crossing</strong> — a long, rough day of boulders, a steep loose descent and a crossing of the Khumbu glacier's rubble.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>No previous climbing experience is needed. You should be able to walk six to eight hours on rough ground with a light pack, be comfortable on steep scree, and ideally have trekked above 4,000 m before. Your guide runs a crampon, rope and fixed-line session at base camp in the afternoon of arrival, so the technique is fresh for the summit morning.</p>" +
          "<p>The profile is built around the climb: two nights at <strong>Namche (3,440 m)</strong>, two at <strong>Dingboche (4,410 m)</strong> with the climb to Nangkartshang (5,083 m), and a night at <strong>Chhukung (4,730 m)</strong> before the move to 5,200 m. By summit day you have slept above 5,000 m and walked above it twice.</p>",
      },
      INSURANCE_6000,
      KIT_PEAK,
    ],
    faqs: [
      { question: "Is Khongma Tse the same as Mehra Peak?", answer: "Yes. Mehra Peak is the older name, still used on some maps and permits; the Nepal Mountaineering Association lists it as Khongma Tse. Heights quoted range from about 5,820 m to 5,849 m depending on the survey." },
      { question: "How does Khongma Tse compare with Pokalde?", answer: "They stand either side of the Kongma La and share the same base area. Pokalde is a rock scramble with a short fixed rope; Khongma Tse is a glacier and snow climb, slightly higher and the better preparation for Island Peak or Lobuche East." },
      { question: "Where is base camp?", answer: "Among the small tarns below the east side of the Kongma La at about 5,200 m, reached in four to five hours from Chhukung. It is a tented camp with a mess tent, kitchen and toilet tent, and it is cold the moment the sun leaves it." },
      { question: "What happens on the reserve day?", answer: "If the summit morning is blown out by wind or fresh snow, the attempt moves to the reserve day. If the summit goes to plan, the day is used to cross the Kongma La early, which gives the group a spare day later for a delayed Lukla flight." },
      { question: "How hard is the Kongma La crossing?", answer: "It is the hardest walking day of the trip: a stiff climb to 5,535 m, a steep and loose descent on the far side, and an hour or more picking a line across the rubble of the Khumbu glacier to Lobuche. Seven to nine hours." },
      { question: "Can Everest Base Camp be added?", answer: "Yes. Lobuche, where you arrive after the Kongma La, is two hours from Gorak Shep. Adding Everest Base Camp and Kala Patthar extends the trip by two days and we are glad to quote it." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every three climbers on summit day, as well as your licensed guide."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      flights: LUKLA_FLIGHTS,
      transport: ["Private airport and hotel transfers in Kathmandu."],
      cityAccommodation: CITY_HOTELS,
      camping: "Tented accommodation at Khongma Tse base camp (5,200 m), with a mess tent, kitchen tent and toilet tent.",
      permits: NMA("Khongma Tse"),
      sherpa: SHERPA_1_3,
      extra: [
        "Cook and kitchen crew for the base camp nights.",
        "A crampon, rope and fixed-line training session at base camp before the summit.",
      ],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu." },
    porterDays: 13,
    gearRentalDays: 13,
    fixedDepartureDay: "tuesday",
    itineraryDescription:
      "An 18-day itinerary to the summit of Khongma Tse (5,849 m) from a camp below the Kongma La, approaching through Chhukung and walking out over the pass to Lobuche.",
    inExDescription:
      "Lukla flights, airport transfers, Kathmandu hotel nights, teahouse and tented accommodation, three meals a day, the NMA climbing permit and park fees, a licensed climbing guide with Sherpa support and the group climbing equipment are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Mar-May, Sep-Nov",
    meta: {
      title: "Khongma Tse Climbing (5,849 m) – 18 Days",
      description:
        "Climb Khongma Tse (Mehra Peak, 5,849 m), a PD glacier summit above the Kongma La, then cross the pass to Lobuche. 18 days from Kathmandu with Namche and Dingboche acclimatisation.",
      keywords: "khongma tse climbing, mehra peak climbing, kongma tse 5849m, kongma la, easy climbing peak everest region, khumbu peak climbing",
      tags: "Khongma Tse, Mehra Peak, Kongma La, Everest Region, Peak Climbing",
    },
  },
  days: [
    ...approach("eighteen-day"),
    islandPeakClimbing.days[8], // Dingboche to Chhukung
    day("Trek from Chhukung (4,730 m) to Khongma Tse Base Camp (5,200 m) and Training", S.kongmaTseBc, [
      "West out of Chhukung on the trail toward the <strong>Kongma La</strong>, climbing steadily over grass, then scree and boulders, past a string of small frozen tarns. Four to five hours with a light pack while the porters carry the camp.",
      "<strong>Khongma Tse Base Camp (5,200 m)</strong> sits among the tarns below the pass, with the peak's glacier directly above and Ama Dablam and Makalu behind you to the south-east.",
      "After lunch your guide runs the training session on the snow above camp: crampons, walking roped together, ascending and descending a fixed line, and arresting a slip with the ice axe. Early dinner — tomorrow starts before dawn. Overnight at base camp.",
    ]),
    day("Summit Khongma Tse (5,849 m) and Return to Base Camp (5,200 m)", S.kongmaTseBc, [
      "Up at four and moving by five, by headlamp, on the path toward the Kongma La. Below the pass the route turns north onto the glacier, where crampons go on and the team ropes up.",
      "The glacier margin leads to the foot of the summit slope — 30 to 40 degrees of firm snow, climbed in steady zigzags with a fixed line where it steepens near the top. The summit ridge is short and exposed, and taken one at a time.",
      "From the top of <strong>Khongma Tse (5,849 m)</strong> the Khumbu glacier runs straight below to Lobuche, with <strong>Everest, Lhotse, Nuptse, Pumori, Makalu and Ama Dablam</strong> around you. Back down the same way to camp by early afternoon. Six to eight hours. Overnight at base camp.",
    ], { elevation: 5849, pin: PT.kongmaTse }),
    day("Reserve Day at Khongma Tse Base Camp (5,200 m)", S.kongmaTseBc, [
      "The day held in reserve. On a short peak the usual reason to need it is wind on the summit ridge or a fall of fresh snow on the glacier, and either can blow through in a day.",
      "If yesterday's attempt was turned back, the team goes again this morning on the same route, which by now everyone knows.",
      "If the summit is already done, camp can be packed early and the group starts the Kongma La crossing today instead, which banks a spare day for a cancelled Lukla flight at the end. Overnight at base camp or Lobuche.",
    ]),
    day("Cross the Kongma La (5,535 m) and Trek to Lobuche (4,940 m)", S.lobuche, [
      "Camp comes down after breakfast and the team climbs the last stretch to the <strong>Kongma La (5,535 m)</strong>, a cairn wrapped in prayer flags with the whole Imja valley behind it and Khongma Tse's glacier just above.",
      "The far side is the serious part of the day: a steep, loose descent onto the <strong>Khumbu glacier</strong>, then an hour or more crossing its rubble-covered ice on a line marked by cairns, before the climb up the far moraine.",
      "<strong>Lobuche (4,940 m)</strong> means a lodge, a hot drink and a bed after three nights in tents. Six to eight hours. Overnight at Lobuche.",
    ], { pin: KONGMA_LA }),
    pokaldePeakClimbing.days[11], // Lobuche to Pangboche
    ...islandPeakClimbing.days.slice(14, 17), // Pangboche to Namche, Lukla, fly
    departure("Safe travels — Island Peak and Lobuche East, both climbed from the same valleys, are the natural next step after Khongma Tse."),
  ],
};

// ── Amphu Gyabjen ────────────────────────────────────────────────────────────

export const amphuGyabjenClimbing: Climb = {
  region: "Everest Region",
  price: 2350,
  difficulty: "challenging",
  maxAltitude: 5647,
  grade: "PD+",
  center: [86.87, 27.89],
  zoom: 11.5,
  content: {
    slug: "amphu-gyabjen-climbing",
    title: "Amphu Gyabjen Climbing",
    overview:
      "<p><strong>Amphu Gyabjen (5,647 m)</strong> rises directly south of <strong>Chhukung</strong>, at the northern end of Ama Dablam's long north-east ridge, and almost nobody climbs it. It was first climbed in 1953 by John Hunt and Tom Bourdillon while the Everest expedition was acclimatising in the Imja valley, and it has been a quiet alternative to the crowded routes across the valley ever since. The climb mixes a <strong>rock ridge, snow and a short glacier section</strong>, roped and with fixed line on the steeper steps.</p>" +
      "<p>It suits climbers who want a summit with some route-finding in it rather than a queue, on a trip that stays in the Imja valley the whole way. You acclimatise through Namche and Dingboche, climb <strong>Chhukung Ri (5,550 m)</strong> as a final rehearsal, and make the summit from a camp across the river from Chhukung, with <strong>Lhotse's south face, Island Peak and Makalu</strong> in view from the top.</p>",
    highlights: [
      ["Summit Amphu Gyabjen (5,647 m)", "A rarely climbed mixed peak at the end of Ama Dablam's north-east ridge, first climbed in 1953."],
      ["Climb Chhukung Ri (5,550 m)", "An acclimatisation summit above Chhukung with the Lhotse south face straight across."],
      ["The Lhotse South Face", "The great wall at the head of the Imja valley, in view from base camp and the summit."],
      ["No Queues on the Route", "Island Peak's crowds are across the valley; this ridge usually has one team on it."],
      ["A Short, Contained Trip", "Everything happens in the Imja valley, with lodge nights at Chhukung either side of the climb."],
    ],
    sections: [
      BEST_TIME_KHUMBU,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Amphu Gyabjen is graded <strong>PD+</strong> by its normal route. From base camp the route climbs moraine and slabs onto the <strong>north ridge</strong>, which is broken rock with some scrambling, then a snow section and a short glacier step to the summit. The steeper rock and snow steps carry fixed line, and the team moves roped throughout. Summit day is seven to nine hours from camp.</p>" +
          "<p>It is harder to read than the snow slopes of Khongma Tse or Pokalde: the line changes with the season's snow, and dry autumns leave more loose rock. That is the appeal and also the reason the guide's judgement matters. Steeper lines exist on the north face, and they are serious rock climbs — not what this trip attempts.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>You do not need previous climbing experience, but you should be steady on rock and scree with a pack, comfortable on exposed ground, and ideally have trekked above 5,000 m before. Some scrambling or alpine walking at home helps more than anything else. Your guide runs a rope, crampon and fixed-line session at base camp before the summit day.</p>" +
          "<p>The profile is generous for the height: two nights at <strong>Namche</strong>, two at <strong>Dingboche</strong> with Nangkartshang (5,083 m), and two at <strong>Chhukung (4,730 m)</strong> with the climb of <strong>Chhukung Ri (5,550 m)</strong> between them — within a hundred metres of the summit you are about to climb.</p>",
      },
      INSURANCE_6000,
      KIT_PEAK,
    ],
    faqs: [
      { question: "Why is Amphu Gyabjen climbed so rarely?", answer: "Because Island Peak, across the valley, takes almost all of the Imja valley's climbers, and because Amphu Gyabjen's route is mixed ground that has to be read on the day rather than a fixed line every team follows. That is exactly why it is quiet." },
      { question: "Is it a permitted trekking peak?", answer: "Yes. It is on the Nepal Mountaineering Association's list of permitted peaks, and the permit is arranged with the Sagarmatha National Park and Khumbu municipality fees before you leave Kathmandu." },
      { question: "How does it compare with Island Peak?", answer: "It is about 550 m lower and shorter, but less straightforward: more rock, less of a single obvious line, and no long fixed rope up a headwall. Island Peak has the steeper ice; Amphu Gyabjen has the more interesting ridge." },
      { question: "Where is base camp?", answer: "On the moraine across the Imja Khola from Chhukung, at about 5,050 m, two to three hours from the lodges. It is a tented camp, and on the reserve day the group can fall back to Chhukung's lodges if the weather turns." },
      { question: "Why climb Chhukung Ri first?", answer: "It gains 800 m from Chhukung to 5,550 m on a good trail, which puts you within a hundred metres of the summit height two days before the climb. It is the most useful acclimatisation day of the trip, and the view of Lhotse is the best in the valley." },
      { question: "What happens if the ridge is dry and loose?", answer: "In a dry autumn the rock sections carry more loose stone, and helmets are worn throughout. Your guide may choose a snow line on the glacier side instead, or turn the team round if rockfall is active — the reserve day exists for exactly that." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every three climbers on summit day, alongside your licensed guide."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      flights: LUKLA_FLIGHTS,
      transport: ["Private airport and hotel transfers in Kathmandu."],
      cityAccommodation: CITY_HOTELS,
      camping: "Tented accommodation at Amphu Gyabjen base camp (5,050 m), with a mess tent, kitchen tent and toilet tent.",
      permits: NMA("Amphu Gyabjen"),
      sherpa: SHERPA_1_3,
      extra: ["Cook and kitchen crew for the base camp night.", "A rope, crampon and fixed-line training session before the summit day."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu." },
    porterDays: 13,
    gearRentalDays: 13,
    fixedDepartureDay: "thursday",
    itineraryDescription:
      "An 18-day itinerary to the summit of Amphu Gyabjen (5,647 m) from a camp across the river from Chhukung, with Chhukung Ri (5,550 m) as the final acclimatisation climb.",
    inExDescription:
      "Lukla flights, airport transfers, Kathmandu hotel nights, teahouse and tented accommodation, three meals a day, the NMA climbing permit and park fees, a licensed climbing guide with Sherpa support and the group climbing equipment are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Mar-May, Sep-Nov",
    meta: {
      title: "Amphu Gyabjen Climbing (5,647 m) – 18 Days",
      description:
        "Climb Amphu Gyabjen (5,647 m), a quiet mixed peak above Chhukung first climbed in 1953, with Chhukung Ri for acclimatisation. 18 days from Kathmandu with a licensed guide.",
      keywords: "amphu gyabjen climbing, amphu gyabjen 5647m, chhukung peak climbing, quiet climbing peak everest region, imja valley climbing",
      tags: "Amphu Gyabjen, Chhukung, Everest Region, Peak Climbing",
    },
  },
  days: [
    ...approach("eighteen-day"),
    islandPeakClimbing.days[8], // Dingboche to Chhukung
    day("Acclimatisation Day at Chhukung (4,730 m) – Chhukung Ri (5,550 m)", S.chhukung, [
      "The last and most useful acclimatisation day. The trail to <strong>Chhukung Ri (5,550 m)</strong> starts behind the lodges and climbs steeply over grass and then scree to a rocky summit, gaining 800 m in three to four hours.",
      "From the top the <strong>Lhotse south face</strong> fills the northern sky, Island Peak sits on the glacier below it, and Makalu shows over the Amphu Lapcha ridge to the east. Directly across the valley is the north ridge of <strong>Amphu Gyabjen</strong>, and your guide walks you through the line from here.",
      "Back down to Chhukung for lunch and a gear check in the afternoon. Around 5 to 6 hours. Overnight at Chhukung.",
    ], { elevation: 5550 }),
    day("Trek from Chhukung (4,730 m) to Amphu Gyabjen Base Camp (5,050 m)", S.amphuBc, [
      "A short morning. The trail crosses the Imja Khola below Chhukung and climbs the moraine on the far side to a shelf below Amphu Gyabjen's north ridge, two to three hours from the lodges.",
      "<strong>Amphu Gyabjen Base Camp (5,050 m)</strong> looks straight across the valley at Chhukung and up at the Lhotse–Nuptse wall, with Ama Dablam's north-east ridge running away to the south.",
      "The afternoon is the training session: fixed-line ascending and abseiling on the rocks near camp, roped movement on the snow, and the kit check for the morning. Overnight at base camp.",
    ]),
    day("Summit Amphu Gyabjen (5,647 m) and Descend to Chhukung (4,730 m)", S.chhukung, [
      "Away from camp at four. The first hours climb moraine and slabs to the crest of the <strong>north ridge</strong>, then follow it on broken rock — hands-on scrambling in places, roped together, helmets on.",
      "Higher up the rock gives way to snow and a short glacier step below the summit, climbed in crampons with a fixed line on the steepest section. The top of <strong>Amphu Gyabjen (5,647 m)</strong> is a small crest looking straight up at Ama Dablam and across to Island Peak, Lhotse and Makalu.",
      "Back down the ridge to base camp, where the crew has packed up, and on across the river to the lodges at Chhukung. Eight to ten hours. Overnight at Chhukung.",
    ], { elevation: 5647, pin: PT.amphu }),
    day("Reserve Day at Chhukung (4,730 m)", S.chhukung, [
      "The day kept in hand. If the summit was turned back by wind, cloud on the ridge or fresh snow on the rock, the team returns to base camp today and climbs again tomorrow morning.",
      "If the summit went to plan, the day can be spent walking up toward Island Peak Base Camp and the Imja Tsho, the glacial lake at the head of the valley, or simply resting in the sun at Chhukung.",
      "Either way the group is back in the lodge tonight, with a bed and a menu. Overnight at Chhukung.",
    ]),
    day("Trek from Chhukung (4,730 m) to Pangboche (3,930 m)", S.pangboche, [
      "Down the Imja valley to <strong>Dingboche</strong>, on the trail you walked up a week ago, with the difference in the air obvious with every hundred metres lost.",
      "Below Dingboche the trail contours across the hillside above the river to <strong>Pangboche (3,930 m)</strong>, avoiding the climb back over the Tengboche ridge until tomorrow. Juniper and birch return, and with them birdsong.",
      "The monastery above the village is the oldest in the Khumbu and worth the short walk up in the afternoon. Around 5 hours. Overnight at Pangboche.",
    ]),
    ...islandPeakClimbing.days.slice(14, 17), // Pangboche to Namche, Lukla, fly
    departure("Safe travels — Island Peak, across the valley from the route you climbed, is the natural next step."),
  ],
};

// ── Abi Peak (Gokyo side) ────────────────────────────────────────────────────

export const abiPeakKhumbu: Climb = {
  region: "Everest Region",
  price: 2950,
  difficulty: "challenging",
  maxAltitude: 6097,
  grade: "PD",
  center: [86.71, 27.93],
  zoom: 10.5,
  content: {
    slug: "abi-peak-climbing",
    title: "Abi Peak Climbing",
    overview:
      "<p><strong>Abi Peak (6,097 m)</strong> stands about four kilometres north-east of <strong>Gokyo</strong>, on the east side of the Ngozumpa glacier above <strong>Thangnak</strong> and the Cho La. It is one of the newer peaks on the Nepal Mountaineering Association's list, and one of the quietest 6,000 m summits in the Khumbu: a <strong>PD snow and glacier climb</strong> from a high camp at 5,610 m, without the queues of Island Peak or the technical ridge of Lobuche East.</p>" +
      "<p>The approach is the Gokyo valley rather than the Everest trail — Namche, Dole and Machhermo, then the turquoise <strong>Gokyo lakes</strong> and <strong>Gokyo Ri (5,357 m)</strong>, the viewpoint many people rate above Kala Patthar. From the summit the view runs across the Ngozumpa to <strong>Cho Oyu</strong>, and east to <strong>Everest, Lhotse and Makalu</strong>. Heights quoted for Abi vary between surveys, from about 6,043 m to 6,097 m; the permit uses the higher figure.</p>",
    highlights: [
      ["Summit Abi Peak (6,097 m)", "A quiet PD glacier summit above Thangnak, one of the newer peaks on the NMA list."],
      ["The Gokyo Lakes", "Acclimatise beside the turquoise lakes of the Ngozumpa, the longest glacier in Nepal."],
      ["Climb Gokyo Ri (5,357 m)", "The viewpoint over four 8,000 m peaks — Everest, Lhotse, Makalu and Cho Oyu."],
      ["Cho Oyu From the Summit", "The sixth-highest mountain on earth at the head of the glacier you crossed to reach the peak."],
      ["A 6,000 m First Summit", "Snow and glacier rather than steep ice, with a high camp and a reserve day."],
    ],
    sections: [
      BEST_TIME_KHUMBU,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Abi is graded <strong>PD</strong>. From high camp at 5,610 m the route follows a glacier with crevasses that are crossed roped, then a <strong>snow slope of 35 to 40 degrees</strong> to a broad summit ridge. The steeper section near the top carries a fixed line. Summit day is seven to nine hours from high camp and back to base camp.</p>" +
          "<p>It is less technical than Island Peak — no ladders and no headwall — but it is a full 6,000 m summit with a glacier, and it is climbed with very few other parties around, so the team breaks its own trail after fresh snow. The <strong>Ngozumpa glacier crossing</strong> between Gokyo and Thangnak is rough moraine walking rather than climbing, on a trail that shifts every season.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>Previous climbing experience is not required, but a trek above 5,000 m beforehand is a real advantage. You should be able to walk eight hours at altitude with a light pack. Your guide runs a full training day at base camp covering crampons, roped glacier travel, crevasse awareness and fixed-line technique.</p>" +
          "<p>The Gokyo valley gives an excellent profile: two nights at <strong>Namche</strong>, then Dole, Machhermo and two nights at <strong>Gokyo (4,790 m)</strong> with the climb of <strong>Gokyo Ri (5,357 m)</strong>. You then sleep at Thangnak, at base camp for two nights including the training day, and at high camp before the summit.</p>",
      },
      INSURANCE_6000,
      KIT_PEAK,
    ],
    faqs: [
      { question: "Where exactly is Abi Peak?", answer: "In the Gokyo valley of the Khumbu, about four kilometres north-east of Gokyo village and above Thangnak, the lodges at the foot of the Cho La on the east side of the Ngozumpa glacier. It is inside Sagarmatha National Park." },
      { question: "Why do the heights differ?", answer: "Surveys disagree: figures from about 6,043 m to 6,097 m are published. The Nepal Mountaineering Association permit uses 6,097 m, which is the figure on this page." },
      { question: "Is Abi the same as Cholo?", answer: "Some sources describe Cholo as one of the twin summits of the Abi massif, and the names are used loosely. This trip climbs the peak permitted as Abi by its normal glacier route from Thangnak." },
      { question: "How does Abi compare with Island Peak?", answer: "About 90 m lower, less technical — no ladders or ice headwall — and far quieter, with a more varied approach through the Gokyo lakes. Island Peak has the better-known name and the steeper final slope." },
      { question: "Can I cross the Cho La on the way out?", answer: "Yes. Thangnak is the last stop before the Cho La, and crossing it to Dzongla and returning via Lobuche or Everest Base Camp adds two to four days. We are glad to quote the extension." },
      { question: "What is the Ngozumpa glacier crossing like?", answer: "An hour or two over grey moraine and around meltwater ponds between Gokyo and Thangnak, on a marked trail that moves a little every season. It is rough and up-and-down but not technical." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every two climbers above base camp, because the team breaks its own trail on the glacier."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      flights: LUKLA_FLIGHTS,
      transport: ["Private airport and hotel transfers in Kathmandu."],
      cityAccommodation: CITY_HOTELS,
      camping: "Tented accommodation at Abi base camp (5,355 m) and high camp (5,610 m), with a mess tent, kitchen tent and toilet tent.",
      permits: NMA("Abi Peak"),
      sherpa: SHERPA_1_2,
      extra: ["Cook and kitchen crew for the camping nights.", "A full training day at base camp covering roped glacier travel and fixed-line technique."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu." },
    porterDays: 16,
    gearRentalDays: 15,
    fixedDepartureDay: "saturday",
    itineraryDescription:
      "A 20-day itinerary through the Gokyo valley to the summit of Abi Peak (6,097 m), acclimatising at the Gokyo lakes and on Gokyo Ri before the climb from Thangnak.",
    inExDescription:
      "Lukla flights, airport transfers, Kathmandu hotel nights, teahouse and tented accommodation, three meals a day, the NMA climbing permit and park fees, a licensed climbing guide with Sherpa support, the group climbing equipment and the training day are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Mar-May, Sep-Nov",
    meta: {
      title: "Abi Peak Climbing (6,097 m) – 20 Days via Gokyo",
      description:
        "Climb Abi Peak (6,097 m) above Thangnak in the Gokyo valley, a quiet PD glacier summit. 20 days with the Gokyo lakes, Gokyo Ri, a high camp and a reserve day.",
      keywords: "abi peak climbing, abi peak 6097m, gokyo peak climbing, thangnak, 6000m peak everest region, quiet climbing peak nepal",
      tags: "Abi Peak, Gokyo, Everest Region, Peak Climbing, 6000m Peak",
    },
  },
  days: [
    ...approach("twenty-day").slice(0, 5), // arrival, briefing, Phakding, Namche, Namche acclimatisation
    day("Trek from Namche Bazaar (3,440 m) to Dole (4,040 m)", S.dole, [
      "North out of Namche on the high trail past Khumjung, then on to the <strong>Mong La (3,975 m)</strong>, a ridge-top chorten with Ama Dablam, Thamserku and Kangtega laid out across the valley.",
      "The trail drops steeply to the river at <strong>Phortse Thanga</strong> and climbs again through rhododendron, birch and juniper — the last real forest of the trip, and home to musk deer and Himalayan monal.",
      "<strong>Dole (4,040 m)</strong> is a handful of lodges on a hillside facing Cho Oyu's outliers. Around 5 to 6 hours. Overnight at Dole.",
    ]),
    day("Trek from Dole (4,040 m) to Machhermo (4,470 m)", S.machhermo, [
      "A short day by design. The trail climbs gently above the Dudh Koshi through Lhabarma and Luza, summer herding settlements of stone walls and yak pens, with the valley opening ahead.",
      "<strong>Machhermo (4,470 m)</strong> sits in a side valley with the Himalayan Rescue Association's post, where a volunteer doctor gives an altitude talk most afternoons in season — worth an hour before a climb.",
      "The afternoon is for a walk up the ridge behind the village. Around 3 to 4 hours. Overnight at Machhermo.",
    ]),
    day("Trek from Machhermo (4,470 m) to Gokyo (4,790 m)", S.gokyo, [
      "Up onto the ridge above Machhermo with Cho Oyu straight ahead, then along the moraine of the <strong>Ngozumpa glacier</strong>, the longest in Nepal, to the first of the Gokyo lakes.",
      "The trail follows the chain of lakes north — Longpongo, Taboche Tsho, and then <strong>Dudh Pokhari</strong>, the third and largest, with the lodges of Gokyo on its shore.",
      "<strong>Gokyo (4,790 m)</strong> is one of the most beautiful places in the Khumbu, with turquoise water, the glacier rubble beside it and Cho Oyu at the head of the valley. Around 4 to 5 hours. Overnight at Gokyo.",
    ]),
    day("Acclimatisation Day at Gokyo (4,790 m) – Gokyo Ri (5,357 m)", S.gokyo, [
      "Up early for <strong>Gokyo Ri (5,357 m)</strong>, a steep two to three hours above the lake. From the top four 8,000 m peaks are in view at once — <strong>Everest, Lhotse, Makalu and Cho Oyu</strong> — with the Ngozumpa glacier below.",
      "Across the glacier to the east you can pick out <strong>Abi</strong> above the Thangnak lodges, and your guide talks through the route from here.",
      "Back to Gokyo for lunch. The afternoon is free for a walk to the fourth lake or simply rest. Around 4 hours. Overnight at Gokyo.",
    ], { elevation: 5357 }),
    day("Cross the Ngozumpa Glacier from Gokyo (4,790 m) to Thangnak (4,700 m)", S.thangnak, [
      "A short day that crosses the <strong>Ngozumpa glacier</strong> — an hour or two of grey moraine, meltwater ponds and loose rubble on a marked trail that shifts a little every season.",
      "<strong>Thangnak (4,700 m)</strong>, also written Dragnag, is a handful of lodges at the foot of the Cho La on the east side of the glacier, with Abi rising directly above.",
      "The afternoon is free to rest, and the porters sort the camping loads for tomorrow. Around 3 hours. Overnight at Thangnak.",
    ]),
    day("Trek from Thangnak (4,700 m) to Abi Base Camp (5,355 m)", S.abiBc, [
      "North from Thangnak on a herders' path up the moraine shelf east of the glacier, climbing steadily for three to four hours.",
      "<strong>Abi Base Camp (5,355 m)</strong> sits on a moraine shelf below the peak, looking west across the Ngozumpa to Gokyo Ri and north toward Cho Oyu.",
      "The crew sets up the camp while you rest and drink. Your guide checks everyone's saturation this evening before the training day. Overnight at base camp.",
    ]),
    day("Training and Acclimatisation Day at Abi Base Camp (5,355 m)", S.abiBc, [
      "A full day on the snow above camp: crampons and ice axe, moving as a roped team, crevasse awareness, and ascending and abseiling a fixed line until it is automatic.",
      "The glacier on Abi is where the training matters, because few other parties use the route and the team moves on its own rope rather than on a line fixed by somebody else.",
      "In the afternoon the guide and Sherpas carry loads to high camp while you rest. Overnight at base camp.",
    ]),
    day("Trek from Abi Base Camp (5,355 m) to High Camp (5,610 m)", S.abiHc, [
      "A short, steady climb of 250 m to <strong>Abi High Camp (5,610 m)</strong>, at the edge of the glacier, in two to three hours with a light pack.",
      "The rest of the day is for resting, eating and drinking — the stove runs all afternoon melting snow — and for laying out summit kit.",
      "Your guide sets the start time and the turnaround time over an early dinner. Overnight at high camp.",
    ]),
    day("Summit Abi Peak (6,097 m) and Descend to Base Camp (5,355 m)", S.abiBc, [
      "Moving by three. Crampons on, roped up, the team crosses the glacier by headlamp, stepping over the crevasses the guide probed on the training day.",
      "At first light the route reaches the summit slope — 35 to 40 degrees of firm snow with a fixed line on the steeper section — and then the broad summit ridge. From the top of <strong>Abi (6,097 m)</strong> <strong>Cho Oyu</strong> fills the head of the valley, with <strong>Everest, Lhotse and Makalu</strong> to the east and the Gokyo lakes below.",
      "Back down to high camp, where the crew has packed up, and on to base camp. Seven to nine hours. Overnight at base camp.",
    ], { elevation: 6097, pin: PT.abi }),
    day("Reserve Day at Abi Base Camp (5,355 m)", S.abiBc, [
      "The day kept in hand. On a quiet peak the usual reason to need it is fresh snow, which means the team breaking trail on the glacier, or wind on the summit ridge.",
      "If the summit was turned back, the team moves back up to high camp today and climbs tomorrow.",
      "If it went to plan, camp comes down early and the group walks down to Thangnak and its lodges, banking the day for later. Overnight at base camp or Thangnak.",
    ]),
    day("Trek from Abi Base Camp (5,355 m) to Machhermo (4,470 m)", S.machhermo, [
      "Down to Thangnak, then back across the <strong>Ngozumpa glacier</strong> and south along the lakeside trail below Gokyo, past Taboche Tsho and Longpongo.",
      "Below the lakes the trail drops to <strong>Machhermo (4,470 m)</strong>, which after four nights in tents feels very comfortable.",
      "A long day, but downhill most of the way, and the air gets noticeably easier. Around 7 hours. Overnight at Machhermo.",
    ]),
    day("Trek from Machhermo (4,470 m) to Namche Bazaar (3,440 m)", S.namche, [
      "Down the Gokyo valley through Luza and Dole, into the forest below Phortse Thanga, and back up the climb to the <strong>Mong La</strong>, the last uphill of any length.",
      "From the Mong La the trail contours around the hillside to Kyangjuma and then <strong>Namche Bazaar (3,440 m)</strong>, with the Everest–Lhotse wall behind you for the last time.",
      "Namche means a hot shower, a bakery and a cold drink. Around 6 to 7 hours. Overnight at Namche.",
    ]),
    islandPeakClimbing.days[15], // Namche to Lukla
    islandPeakClimbing.days[16], // fly to Kathmandu
    departure("Safe travels — Cho Oyu, at the head of the valley you climbed in, is where some of our Abi climbers go next, by way of a 7,000 m peak."),
  ],
};

// ── Pachermo from Thame ──────────────────────────────────────────────────────

export const pachermoFromThame: Climb = {
  region: "Rolwaling Region",
  price: 3450,
  difficulty: "difficult",
  maxAltitude: 6273,
  grade: "AD-",
  center: [86.57, 27.86],
  zoom: 10.5,
  royalty: false,
  content: {
    slug: "pachermo-peak-climbing",
    title: "Pachermo Peak Climbing",
    overview:
      "<p><strong>Pachermo (6,273 m)</strong> stands directly above the <strong>Tashi Lapcha</strong>, the 5,755 m pass between the Khumbu and the Rolwaling, and this is the direct way to climb it: from the Khumbu side, through <strong>Thame</strong> and the herders' camps below the pass, without the week-long Rolwaling approach. The route is a clean <strong>AD- snow and ice climb</strong> on the peak's south side, from a high camp on the glacier just over the pass.</p>" +
      "<p>It is a more serious trip than the 6,000 m peaks of the Imja valley. The Tashi Lapcha itself is a glaciated pass with rockfall on its Khumbu side, crossed twice, and the camps above Thame are wild and empty. In return you get a summit looking straight across to <strong>Gauri Shankar and Menlungtse</strong> on one side and the whole Khumbu on the other, on a route very few climbers ever see.</p>",
    highlights: [
      ["Summit Pachermo (6,273 m)", "An AD- snow and ice route directly above the Tashi Lapcha."],
      ["The Tashi Lapcha (5,755 m)", "The glaciated pass between the Khumbu and the Rolwaling, crossed on the way to high camp and back."],
      ["Thame and the Bhote Koshi", "The quiet western valley of the Khumbu, home of Tenzing Norgay and the Thame monastery."],
      ["Gauri Shankar and Menlungtse", "Two of the most striking peaks in Nepal, seen from the summit across the Rolwaling."],
      ["The Short Way to Pachermo", "Eighteen days from Kathmandu by Lukla and Thame, rather than the full Rolwaling traverse."],
    ],
    sections: [
      BEST_TIME_KHUMBU,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Pachermo is graded <strong>AD-</strong>. From high camp the route climbs the glacier and then a <strong>snow and ice slope of 40 to 45 degrees</strong>, crevassed in places, to a short summit crest that is taken one at a time. The steep section is climbed on fixed line. Summit day is seven to nine hours from high camp and back.</p>" +
          "<p>The <strong>Tashi Lapcha</strong> is the other half of the difficulty. Its Khumbu side is a steep gully of loose rock with rockfall in the afternoons, climbed early and fast with helmets on, and the top is glaciated. You cross it twice — on the way to high camp and on the way back to Thame — so the trip suits climbers who have already been on a glacier or have done a 6,000 m peak.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for previous experience with crampons and a rope — a trekking peak such as Island Peak or Lobuche East, or an alpine course at home. You should be comfortable on loose rock with a pack, and fit for long days above 5,000 m. Your guide runs a training session at Ngole before the pass covering fixed-line technique, abseiling and glacier travel.</p>" +
          "<p>Acclimatisation follows the Bhote Koshi: two nights at <strong>Namche</strong>, two at <strong>Thame (3,800 m)</strong>, a night at <strong>Thengbo (4,350 m)</strong> and two at <strong>Ngole (5,110 m)</strong> before the pass. That puts you at 5,500 m for two nights before the summit, which is what a 6,273 m peak needs.</p>",
      },
      INSURANCE_6000,
      KIT_PEAK,
    ],
    faqs: [
      { question: "How is this different from the Rolwaling & Pachermo trip?", answer: "This trip goes in and out through the Khumbu by Lukla and Thame, crossing the Tashi Lapcha only to reach high camp. The Rolwaling programme walks in for a week up the Rolwaling valley from the road below Simigaon and traverses the pass into the Khumbu — longer, wilder and a full traverse." },
      { question: "How dangerous is the Tashi Lapcha?", answer: "The main hazard is rockfall in the gully on its Khumbu side, which is worst once the sun warms the slope. We climb it early, move fast with helmets on, and never stop in the gully. The top of the pass is glaciated and crossed roped." },
      { question: "Why are there two heights for Pachermo?", answer: "Older sources give 6,187 m; the Nepal Mountaineering Association lists Pachermo (also spelled Parchamo) at 6,273 m, which is the figure we use." },
      { question: "Where do we sleep above Thame?", answer: "At Thengbo, a summer herding settlement, then in tents at Ngole below the pass and at high camp on the glacier just over it. Above Thame there are no lodges at all." },
      { question: "What experience do I need?", answer: "Previous crampon and rope experience — a 6,000 m trekking peak or an alpine course. The summit slope is steeper than Island Peak's, and the pass crossing adds loose ground on both days." },
      { question: "Can I visit Thame monastery?", answer: "Yes. The acclimatisation day at Thame includes the walk up to the monastery on the cliff above the village, one of the oldest in the Khumbu, and the house of Tenzing Norgay's family is nearby." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every two climbers above Ngole and for both crossings of the Tashi Lapcha."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      flights: LUKLA_FLIGHTS,
      transport: ["Private airport and hotel transfers in Kathmandu."],
      cityAccommodation: CITY_HOTELS,
      trekAccommodation: "Accommodation in local teahouses as far as Thame and Thengbo, and on the walk out.",
      camping: "Tented accommodation at Ngole (5,110 m) and Pachermo high camp (5,500 m), with a mess tent, kitchen tent and toilet tent.",
      permits: `Nepal Mountaineering Association climbing permit for Pachermo, ${KHUMBU_FEES}, and the Gaurishankar Conservation Area permit for the Rolwaling side of the pass.`,
      sherpa: "One climbing Sherpa for every two climbers above Ngole and on both crossings of the Tashi Lapcha, with all their equipment, wages and insurance.",
      extra: ["Cook and kitchen crew for the camping nights.", "A training session at Ngole covering fixed lines, abseiling and glacier travel."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu." },
    porterDays: 14,
    gearRentalDays: 13,
    fixedDepartureDay: "monday",
    itineraryDescription:
      "An 18-day itinerary to the summit of Pachermo (6,273 m) from the Khumbu side, through Thame and Ngole and over the Tashi Lapcha to a high camp on the glacier below the peak.",
    inExDescription:
      "Lukla flights, airport transfers, Kathmandu hotel nights, teahouse and tented accommodation, three meals a day, the NMA climbing permit, park and conservation area fees, a licensed climbing guide with Sherpa support and the group climbing equipment are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Apr-May, Oct-Nov",
    meta: {
      title: "Pachermo Peak Climbing (6,273 m) – 18 Days via Thame",
      description:
        "Climb Pachermo (6,273 m) from the Khumbu: Lukla, Thame and Ngole, then over the Tashi Lapcha to high camp. 18 days, an AD- snow and ice route with a licensed guide.",
      keywords: "pachermo peak climbing, parchamo 6273m, tashi lapcha, thame, pachermo from khumbu, rolwaling peak climbing",
      tags: "Pachermo, Tashi Lapcha, Thame, Rolwaling Region, Peak Climbing",
    },
  },
  days: [
    ...approach("eighteen-day").slice(0, 5),
    day("Trek from Namche Bazaar (3,440 m) to Thame (3,800 m)", S.thame, [
      "West out of Namche on the quiet trail up the <strong>Bhote Koshi</strong>, the valley that once carried the salt and wool trade over the Nangpa La to Tibet, through blue pine and rhododendron past the village of <strong>Thamo</strong>.",
      "There are no trekking crowds here; most visitors to the Khumbu never take this trail. Kongde's north face hangs above the river on the left.",
      "<strong>Thame (3,800 m)</strong> is a wide village of stone-walled fields, the childhood home of Tenzing Norgay and of a remarkable number of Everest summiteers since. Around 4 hours. Overnight at Thame.",
    ]),
    day("Acclimatisation Day at Thame (3,800 m)", S.thame, [
      "A rest and acclimatisation day. The morning walk climbs to the <strong>Thame monastery</strong>, built against the cliff above the village and one of the oldest in the Khumbu, then on up the ridge behind it to about 4,300 m for the view up the valley toward the Tashi Lapcha.",
      "Back for lunch. Your guide checks everyone's kit and saturation in the afternoon, because from tomorrow the trail leaves the lodges behind.",
      "Around 4 hours of walking. Overnight at Thame.",
    ]),
    day("Trek from Thame (3,800 m) to Thengbo (4,350 m)", S.thengbo, [
      "North-west from Thame up the Thame Khola, on a herders' trail that climbs gently past walled yak pastures and the occasional summer hut.",
      "<strong>Thengbo (4,350 m)</strong> is a summer herding settlement in a wide valley, with the moraine of the Tashi Lapcha glacier ahead and Pachermo hidden behind it.",
      "A short day for the altitude gain. Around 4 hours. Overnight at Thengbo.",
    ]),
    day("Trek from Thengbo (4,350 m) to Ngole (5,110 m)", S.ngole, [
      "Up the valley onto the moraine, then a steady climb over boulders and grass to <strong>Ngole (5,110 m)</strong>, the last flat ground on the Khumbu side of the pass.",
      "It is a tented camp in a wild, empty place — glacier, moraine and the gully of the Tashi Lapcha above, with the peaks of the Khumbu's western rim around you.",
      "The crew sets up camp while you rest. Around 5 hours. Overnight at Ngole.",
    ]),
    day("Training and Acclimatisation Day at Ngole (5,110 m)", S.ngole, [
      "A day at 5,110 m before the pass. The morning is the training session on the snow and rock near camp: fixed-line ascending and abseiling, moving roped on a glacier, and crampon technique on a steep slope.",
      "In the afternoon the team walks up toward the foot of the <strong>Tashi Lapcha</strong> gully to look at the line for tomorrow, then comes back down to sleep.",
      "Your guide sets the start time for the pass — early, because the gully is safest before the sun reaches it. Overnight at Ngole.",
    ]),
    day("Cross the Tashi Lapcha (5,755 m) to Pachermo High Camp (5,500 m)", S.pachermoHc, [
      "Moving at first light up the gully below the pass, helmets on, on loose rock with fixed rope on the steeper steps. The rule is to keep moving and never stop below the rock bands.",
      "The <strong>Tashi Lapcha (5,755 m)</strong> is glaciated at the top, crossed roped, with Gauri Shankar suddenly in view to the west. A short descent on the far side leads to the snow plateau below Pachermo.",
      "<strong>Pachermo High Camp (5,500 m)</strong> sits on the glacier directly beneath the peak's south side. Around 6 hours. Overnight at high camp.",
    ], { pin: TASHI_LAPCHA }),
    day("Summit Pachermo (6,273 m) and Return to High Camp (5,500 m)", S.pachermoHc, [
      "Away at three, roped up, crossing the glacier by headlamp to the foot of the summit slope.",
      "The slope steepens to <strong>40 to 45 degrees</strong> of snow and ice and is climbed on fixed line, with crevasses to step around lower down. The top of the slope gives onto a short corniced crest, taken one at a time.",
      "From the summit of <strong>Pachermo (6,273 m)</strong> <strong>Gauri Shankar and Menlungtse</strong> stand across the Rolwaling, and Everest, Cho Oyu and the whole Khumbu fill the view east. Back down by abseil and fixed line to high camp. Seven to nine hours. Overnight at high camp.",
    ], { elevation: 6273, pin: PT.pachermo }),
    day("Reserve Day at Pachermo High Camp (5,500 m)", S.pachermoHc, [
      "The day held in reserve. Pachermo's summit crest takes the wind, and a fresh fall of snow makes the slope slower and the pass more serious, so a day in hand is worth a great deal.",
      "If the summit was turned back, the team climbs again this morning on the ropes already fixed.",
      "If it went to plan, the day is rest at high camp and an early night before the pass, so the gully is crossed in the cold tomorrow. Overnight at high camp.",
    ]),
    day("Cross the Tashi Lapcha (5,755 m) and Descend to Thame (3,800 m)", S.thame, [
      "Back up onto the pass at first light, roped across the glacier, then down the gully on the Khumbu side before the sun loosens it — the most careful hour of the descent.",
      "Below the gully the trail drops past Ngole and Thengbo, with the air thickening all the way and the walking getting easier with every hour.",
      "<strong>Thame (3,800 m)</strong> by late afternoon, and a lodge bed after four nights in tents. A long day of 9 to 10 hours. Overnight at Thame.",
    ], { pin: TASHI_LAPCHA }),
    day("Trek from Thame (3,800 m) to Namche Bazaar (3,440 m)", S.namche, [
      "An easy morning down the Bhote Koshi through Thamo and the pine forest, on the trail you walked up a week and a half ago.",
      "The view ahead opens as the trail rounds the hillside above Namche, with Thamserku and Kusum Kanguru across the valley.",
      "<strong>Namche Bazaar (3,440 m)</strong> by lunchtime, with the afternoon free for a bakery and the shops. Around 3 to 4 hours. Overnight at Namche.",
    ]),
    islandPeakClimbing.days[15], // Namche to Lukla
    islandPeakClimbing.days[16], // fly to Kathmandu
    departure("Safe travels — the full Rolwaling traverse over the same pass, climbing Pachermo or Yalung Ri on the way, is the trip our Pachermo climbers most often come back for."),
  ],
};

// ── Everest Base Camp & Island Peak ──────────────────────────────────────────

export const ebcAndIslandPeak: Climb = {
  region: "Everest Region",
  price: 2750,
  difficulty: "challenging",
  maxAltitude: 6189,
  grade: "PD+",
  center: [86.86, 27.92],
  zoom: 10.5,
  content: {
    slug: "everest-base-camp-and-island-peak-climbing",
    title: "Everest Base Camp & Island Peak Climbing",
    overview:
      "<p>The classic Khumbu double: the trek to <strong>Everest Base Camp (5,364 m)</strong> and <strong>Kala Patthar (5,545 m)</strong>, and then the summit of <strong>Island Peak (6,189 m)</strong> — Imja Tse — in the valley next door. The order is the point. A week of the Everest trail, two nights above 5,000 m at Gorak Shep and a dawn on Kala Patthar give a better acclimatisation for Island Peak than any number of rest days, and by the time you rope up below the headwall you have already lived at the height of base camp.</p>" +
      "<p>The climb itself is the standard <strong>PD+</strong> route: a rock gully to high camp, a crevassed glacier with ladders, then <strong>150 m of 45-degree snow and ice on fixed rope</strong> to a narrow summit ridge with Lhotse's south face straight above. Twenty-one days from Kathmandu, with a reserve day for the summit and the walk out through Pangboche and Namche.</p>",
    highlights: [
      ["Everest Base Camp (5,364 m)", "Walk onto the glacier to the foot of the Khumbu Icefall, where Everest expeditions begin."],
      ["Sunrise on Kala Patthar (5,545 m)", "The classic view of Everest, Nuptse and Lhotse, and the best acclimatisation for the climb."],
      ["Summit Island Peak (6,189 m)", "A PD+ glacier and fixed-rope climb to a narrow ridge below the Lhotse south face."],
      ["Acclimatised Before You Climb", "Two nights above 5,000 m on the trek mean the summit day starts with the altitude already earned."],
      ["The Whole Upper Khumbu", "Namche, Tengboche, Dingboche, Lobuche, Gorak Shep and Chhukung on one trip."],
    ],
    sections: [
      BEST_TIME_KHUMBU,
      islandPeakClimbing.content.sections[1], // Island Peak difficulty
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>No previous climbing experience is needed, but you should be a fit trekker able to walk seven or eight hours at altitude. Your guide runs a training session at Island Peak Base Camp covering crampons, jumar and abseil on fixed line, ladder crossings and roped glacier travel, and nobody goes to high camp until it is automatic.</p>" +
          "<p>The trek does most of the acclimatisation work: two nights at <strong>Namche</strong>, two at <strong>Dingboche</strong> with Nangkartshang (5,083 m), a night at <strong>Lobuche (4,940 m)</strong>, a night at <strong>Gorak Shep (5,164 m)</strong> after Everest Base Camp, and the climb of <strong>Kala Patthar (5,545 m)</strong> the next morning. You then drop to Dingboche to recover before Chhukung and base camp.</p>",
      },
      INSURANCE_6000,
      islandPeakClimbing.content.sections[4], // Island Peak packing list
    ],
    faqs: [
      { question: "Why do the trek before the climb?", answer: "Because two nights above 5,000 m and a morning on Kala Patthar at 5,545 m are the best acclimatisation Island Peak can have. Climbing Island Peak first and walking to base camp afterwards wastes that advantage." },
      { question: "Do we sleep at Everest Base Camp?", answer: "No. Trekkers cannot stay at Everest Base Camp, which is a working camp for expeditions in spring. The night is at Gorak Shep, two hours away, which is the standard arrangement." },
      { question: "Why go down to Dingboche after Kala Patthar?", answer: "To recover. After two nights at 5,000 m and above, a night 750 m lower lets the body consolidate the acclimatisation before Chhukung and base camp. It is a long day, but the next two are short." },
      { question: "How technical is Island Peak?", answer: "PD+: a crevassed glacier crossed roped, with aluminium ladders over the larger crevasses, then about 150 m of 40 to 45-degree snow and ice on fixed rope, and a narrow summit ridge. No previous experience is needed, but the headwall is steep and sustained." },
      { question: "Is this harder than the Everest Base Camp trek?", answer: "Yes, by the climb itself — a long summit day starting around one in the morning. The trekking days are the same as the base camp trek, with the climb and three extra camping nights added." },
      { question: "What happens if I cannot do the summit?", answer: "You still have the full Everest Base Camp trek and Kala Patthar. Anyone who decides not to climb can rest at Chhukung with a member of the crew while the group goes up, or walk to Imja Tsho, the glacial lake at the head of the valley." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every two climbers on summit day, as well as your licensed climbing guide."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      flights: LUKLA_FLIGHTS,
      transport: ["Private airport and hotel transfers in Kathmandu."],
      cityAccommodation: CITY_HOTELS,
      camping: "Tented accommodation at Island Peak base camp (5,087 m) and high camp (5,600 m), with a mess tent, kitchen tent and toilet tent.",
      permits: NMA("Island Peak (Imja Tse)"),
      sherpa: SHERPA_1_2,
      extra: ["Cook and kitchen crew for the camping nights.", "A pre-climb training session at base camp covering fixed lines, ladders and glacier travel."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu." },
    porterDays: 16,
    gearRentalDays: 15,
    fixedDepartureDay: "sunday",
    itineraryDescription:
      "A 21-day itinerary combining the Everest Base Camp trek and Kala Patthar (5,545 m) with the summit of Island Peak (6,189 m), using the trek as the acclimatisation for the climb.",
    inExDescription:
      "Lukla flights, airport transfers, Kathmandu hotel nights, teahouse and tented accommodation, three meals a day, the NMA climbing permit and park fees, a licensed climbing guide with Sherpa support, the group climbing equipment and the training session are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Mar-May, Sep-Nov",
    meta: {
      title: "Everest Base Camp & Island Peak Climbing – 21 Days",
      description:
        "Trek to Everest Base Camp and Kala Patthar, then climb Island Peak (6,189 m) fully acclimatised. 21 days from Kathmandu with a licensed guide, Sherpa support and a reserve day.",
      keywords: "everest base camp and island peak climbing, ebc island peak, island peak with ebc trek, kala patthar island peak, imja tse climbing",
      tags: "Everest Base Camp, Island Peak, Kala Patthar, Everest Region, Combined Climb",
    },
  },
  days: [
    ...approach("twenty-one-day"),
    toLobuche,
    toEbc,
    day("Climb Kala Patthar (5,545 m) and Descend to Dingboche (4,410 m)", S.dingboche, [
      "Out before dawn for <strong>Kala Patthar (5,545 m)</strong>, a steep two-hour walk up a rocky shoulder of Pumori's south ridge, timed so the sun comes onto Everest as you reach the prayer flags.",
      "It is the classic view: the whole <strong>Everest, Nuptse and Lhotse</strong> wall across the glacier, with the Icefall pouring down beneath it and the tents of base camp a scatter of colour at its foot. It is also the highest you will be before the climb.",
      "Back to Gorak Shep for breakfast, then down past Lobuche and Thukla to <strong>Dingboche (4,410 m)</strong> to recover in the thicker air. Around 8 hours. Overnight at Dingboche.",
    ], { elevation: 5545, pin: KALA_PATTHAR }),
    islandPeakClimbing.days[8], // Dingboche to Chhukung
    ...islandPeakClimbing.days.slice(9, 17), // base camp, high camp, summit, spare, walk out, fly
    departure("Safe travels — Lobuche East, Mera Peak and Ama Dablam are where Island Peak climbers most often go next."),
  ],
};

// ── Everest Base Camp & Lobuche East ─────────────────────────────────────────

export const ebcAndLobucheEast: Climb = {
  region: "Everest Region",
  price: 2950,
  difficulty: "difficult",
  maxAltitude: 6119,
  grade: "AD-",
  center: [86.83, 27.93],
  zoom: 10.5,
  content: {
    slug: "everest-base-camp-and-lobuche-east-climbing",
    title: "Everest Base Camp & Lobuche East Climbing",
    overview:
      "<p>The Everest Base Camp trek with a real summit at the end of it. <strong>Lobuche East (6,119 m)</strong> rises directly above the trail at Lobuche, so the trek and the climb share one valley: you walk to <strong>Everest Base Camp (5,364 m)</strong> and <strong>Kala Patthar (5,545 m)</strong> first, then turn round below the glacier and go straight to Lobuche East Base Camp already acclimatised to 5,500 m.</p>" +
      "<p>The climb is harder than Island Peak. The route is graded <strong>AD-</strong>: a rock shoulder to high camp, then a <strong>snow and ice slope of 40 to 50 degrees</strong> on fixed line onto a narrow, corniced summit ridge, with a false summit before the true one. The summit view is one of the finest in the Khumbu — <strong>Everest, Nuptse, Lhotse, Ama Dablam, Cholatse and Pumori</strong> — and the trip has a reserve day so a windy morning is not the end of it.</p>",
    highlights: [
      ["Everest Base Camp (5,364 m)", "Walk onto the Khumbu glacier to the foot of the Icefall."],
      ["Sunrise on Kala Patthar (5,545 m)", "The classic Everest view, and acclimatisation to within 600 m of the summit."],
      ["Summit Lobuche East (6,119 m)", "An AD- snow and ice route onto a corniced ridge above the Khumbu glacier."],
      ["One Valley, No Detour", "Base camp, Kala Patthar and the climb all sit above Lobuche, so no day is spent changing valleys."],
      ["A Reserve Day for the Ridge", "Wind on the summit ridge is the usual reason to turn back, so a second attempt is built in."],
    ],
    sections: [
      BEST_TIME_KHUMBU,
      lobucheEastPeakClimbing.content.sections[1], // Lobuche East difficulty
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>Previous crampon and rope experience helps — Island Peak, an alpine course or a winter mountaineering weekend — but it is not strictly required if you are a confident, fit trekker who is comfortable with exposure. The training day at base camp concentrates on fixed-line technique and on moving roped along an exposed ridge, because that is what the summit asks for.</p>" +
          "<p>The trek is the acclimatisation: two nights at <strong>Namche</strong>, two at <strong>Dingboche</strong> with Nangkartshang (5,083 m), a night at <strong>Lobuche</strong>, a night at <strong>Gorak Shep (5,164 m)</strong> after Everest Base Camp and the climb of <strong>Kala Patthar (5,545 m)</strong>. Base camp then follows the same afternoon, with a training day there before the move to high camp.</p>",
      },
      INSURANCE_6000,
      lobucheEastPeakClimbing.content.sections[4], // Lobuche East packing list
    ],
    faqs: [
      { question: "Is Lobuche East harder than Island Peak?", answer: "Yes. The summit ridge of Lobuche East is narrower and more exposed than Island Peak's, the snow slope is steeper in places, and the route has a false summit with a notch before the true top. Island Peak has ladders on the glacier; Lobuche East has the more serious ridge." },
      { question: "What is the false summit?", answer: "A high point at about 5,970 m, where many parties stop. The true summit is beyond a dip in the ridge and an hour of steep, exposed snow. We aim for the true summit, and your guide decides on the day whether conditions allow it." },
      { question: "Why do Everest Base Camp before the climb?", answer: "Because a night at Gorak Shep and Kala Patthar at 5,545 m acclimatise you to within 600 m of the summit, and Lobuche East Base Camp is on the way back down. Doing it in this order costs no extra days." },
      { question: "Do we sleep at Everest Base Camp?", answer: "No. Trekkers are not permitted to stay at the expedition base camp. The night is spent at Gorak Shep, two hours away." },
      { question: "How long is summit day?", answer: "Ten to fourteen hours from high camp and back to base camp, starting around one in the morning. It is the longest day of the trip." },
      { question: "Can I do the trek without the climb?", answer: "Yes, and anyone who decides not to climb can wait at Lobuche's lodges while the group goes up. You would still have walked to Everest Base Camp and climbed Kala Patthar." },
      FAQ_GEAR_RENTAL,
      faqSherpa("One climbing Sherpa for every two climbers above base camp, because the ridge is climbed one at a time."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      flights: LUKLA_FLIGHTS,
      transport: ["Private airport and hotel transfers in Kathmandu."],
      cityAccommodation: CITY_HOTELS,
      camping: "Tented accommodation at Lobuche East base camp (4,950 m) and high camp (5,400 m), with a mess tent, kitchen tent and toilet tent.",
      permits: NMA("Lobuche East"),
      sherpa: SHERPA_1_2,
      extra: ["Cook and kitchen crew for the camping nights.", "A training day at base camp covering fixed lines and moving roped on an exposed ridge."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu." },
    porterDays: 15,
    gearRentalDays: 14,
    fixedDepartureDay: "wednesday",
    itineraryDescription:
      "A 20-day itinerary combining the Everest Base Camp trek and Kala Patthar (5,545 m) with the summit of Lobuche East (6,119 m), climbed on the way back down the valley.",
    inExDescription:
      "Lukla flights, airport transfers, Kathmandu hotel nights, teahouse and tented accommodation, three meals a day, the NMA climbing permit and park fees, a licensed climbing guide with Sherpa support, the group climbing equipment and the training day are included, while international flights, visa, mountaineering insurance, personal climbing hardware, personal gear, city meals, tips and weather-related extra costs are not.",
    bestTime: "Mar-May, Sep-Nov",
    meta: {
      title: "Everest Base Camp & Lobuche East Climbing – 20 Days",
      description:
        "Trek to Everest Base Camp and Kala Patthar, then climb Lobuche East (6,119 m), an AD- ridge above the Khumbu glacier. 20 days from Kathmandu with a training day and a reserve day.",
      keywords: "everest base camp and lobuche east climbing, ebc lobuche peak, lobuche east with ebc, kala patthar lobuche, lobuche peak climbing",
      tags: "Everest Base Camp, Lobuche East, Kala Patthar, Everest Region, Combined Climb",
    },
  },
  days: [
    ...approach("twenty-day"),
    toLobuche,
    toEbc,
    day("Climb Kala Patthar (5,545 m) and Trek to Lobuche East Base Camp (4,950 m)", S.lobucheBc, [
      "Out before dawn for <strong>Kala Patthar (5,545 m)</strong>, two hours up a rocky shoulder of Pumori, timed for the sun reaching Everest's summit. The whole <strong>Everest–Nuptse–Lhotse</strong> wall stands across the glacier, with the Icefall and base camp below.",
      "Back to Gorak Shep for breakfast, then south down the moraine past Lobuche village and up onto the shelf below the south ridge of <strong>Lobuche East</strong>, where the crew has the camp ready.",
      "<strong>Lobuche East Base Camp (4,950 m)</strong> looks across the Khumbu valley to Ama Dablam and Pheriche. A long day, but the altitude you gained this morning is now in the bank. Around 7 to 8 hours. Overnight at base camp.",
    ], { elevation: 5545, pin: KALA_PATTHAR }),
    ...lobucheEastPeakClimbing.days.slice(9, 17), // training, high camp, summit, reserve, walk out, fly
    departure("Safe travels — Island Peak and Mera Peak, the two other big Khumbu trekking peaks, make a natural next trip."),
  ],
};

// ── Nuptse ───────────────────────────────────────────────────────────────────

export const nuptseExpedition: Climb = {
  region: "Everest Region",
  price: 22000,
  difficulty: "extreme",
  maxAltitude: 7861,
  grade: "D",
  expedition: true,
  royalty: true,
  center: [86.86, 27.95],
  zoom: 11,
  content: {
    slug: "nuptse-expedition",
    title: "Nuptse Expedition",
    overview:
      "<p><strong>Nuptse (7,861 m)</strong> is the great wall that hides Everest from the Khumbu valley, and its summit is one of the most serious objectives on the Everest massif below 8,000 m. The expedition shares base camp, the <strong>Khumbu Icefall</strong>, Camp 1 and Camp 2 in the <strong>Western Cwm</strong> with Everest and Lhotse, and then leaves them: from Camp 2 the route climbs the <strong>north-west face of Nuptse</strong> on steep snow and ice to a top camp near 7,000 m and a summit ridge above it.</p>" +
      "<p>It is a <strong>Department of Tourism royalty peak</strong>, run as a full expedition — two acclimatisation rotations, climbing Sherpas fixing the face, oxygen for the summit push, and reserve days at the end. It is for climbers who have already been to 7,000 m and want a technical, uncrowded summit on the world's most famous mountain massif, with the Lhotse Face and Everest's south-west face directly across the Cwm.</p>",
    highlights: [
      ["Summit Nuptse (7,861 m)", "The summit of the wall above Everest Base Camp, on a steep face with very few teams."],
      ["The Khumbu Icefall and Western Cwm", "The Everest route to Camp 2, through the Icefall's ladders into the valley of silence."],
      ["Everest and Lhotse Across the Cwm", "Camp 3 faces the Lhotse Face and Everest's south-west face from a few kilometres away."],
      ["A Full Expedition Structure", "Two rotations, a weather window, oxygen for the summit push and reserve days."],
      ["Uncrowded at 7,800 m", "A small fraction of the climbers on the same massif ever attempt Nuptse."],
    ],
    sections: [
      {
        heading: "Best Time to Climb",
        content:
          "<p><strong>April and May</strong> are the Nuptse season. The Icefall route is fixed and maintained by the Icefall Doctors for the Everest expeditions in spring, and the summit windows that come in the second half of May serve Nuptse as well as Everest and Lhotse.</p><p>An autumn attempt is possible in October, when the face can be in better condition, but the Icefall route then has to be arranged separately and fewer teams share the work. We run Nuptse as a spring expedition unless a team specifically wants autumn.</p>",
      },
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Nuptse is a <strong>technical 7,800 m peak</strong>, graded around <strong>D</strong>. The Icefall and Western Cwm are the same ground as Everest's. Above Camp 2 the north-west face is sustained snow and ice of <strong>45 to 60 degrees</strong>, climbed on fixed line, with mixed steps higher up and a corniced summit ridge. Summit day from the top camp is ten to fourteen hours.</p>" +
          "<p>The difficulty is not just the angle but the commitment: the face is steep enough that descending it tired is a skill in itself, and the top camp is small and exposed. Supplementary oxygen is used on the summit push.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for a <strong>previous 7,000 m summit</strong> — Himlung, Baruntse, Putha Hiunchuli or similar — and solid experience on steep snow and ice at altitude, including abseiling and changing over on fixed lines in mitts. Ama Dablam is ideal preparation.</p>" +
          "<p>Acclimatisation follows the Everest pattern: the walk in with nights at Namche, Dingboche and Lobuche, then a first rotation sleeping at Camp 1 and Camp 2, and a second rotation that touches the top camp on the face before returning to base camp. Only then does the team wait for a summit window.</p>",
      },
      insuranceSection("8,000 m", "Helicopters fly to Everest Base Camp routinely and can reach Camp 2 in good conditions, and they are dispatched against a guarantee of payment."),
      KIT_EXPEDITION,
    ],
    faqs: [
      { question: "Is Nuptse harder than Everest?", answer: "Technically, yes. Everest's South Col route is mostly steep walking on fixed line at extreme altitude; Nuptse's face is steeper and more sustained, with mixed ground and a narrow summit ridge. It is 1,000 m lower, so the altitude is less extreme." },
      { question: "Do we use the Everest route?", answer: "As far as Camp 2 in the Western Cwm, yes — base camp, the Khumbu Icefall and Camp 1 are shared with the Everest and Lhotse teams, and the Icefall fee is part of the package. Above Camp 2 the Nuptse route goes up its own face." },
      { question: "Is oxygen used?", answer: "Yes, on the summit push from the top camp, with a stated allocation for each climber and climbing Sherpa. Climbers who want to attempt without oxygen can discuss it with the leader, but the Sherpa team still carries a reserve." },
      { question: "How many climbers summit Nuptse each year?", answer: "Very few compared with Everest and Lhotse — some seasons only a handful, some none. It is one of the reasons to climb it, and also why the route has to be fixed by our own team rather than shared." },
      { question: "What is the royalty?", answer: "Nuptse is a Department of Tourism royalty peak, so the expedition needs a government permit, a liaison officer and the waste-management deposit. All of these are included in the package." },
      { question: "What experience do I need?", answer: "A previous 7,000 m summit and real experience on steep snow and ice. If your experience is mainly on non-technical peaks, Ama Dablam or a technical 6,000 m peak first is the right step." },
      FAQ_SUMMIT_BONUS,
      faqSherpa("One climbing Sherpa per climber above Camp 2 on the summit push, with the full team fixing the face beforehand."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      airportTransfer: true,
      flights: LUKLA_FLIGHTS,
      transport: ["Private airport and hotel transfers in Kathmandu, and transport of expedition cargo to base camp."],
      cityAccommodation: ["Four nights of accommodation in Kathmandu with breakfast."],
      trekAccommodation: "Accommodation in local teahouses on the approach and the walk out.",
      camping: "Full board at Everest Base Camp with individual tents, a dining tent, kitchen, shower and toilet tents, and high-altitude tents at Camp 1, Camp 2 and the top camp on the face.",
      permits: `Department of Tourism expedition royalty for Nuptse, the Khumbu Icefall fee, ${KHUMBU_FEES}.`,
      sherpa: "One climbing Sherpa per climber on the summit push, with the team fixing the route on the face, and all their equipment, wages, oxygen and insurance.",
      oxygen: "Supplementary oxygen for the summit push, with mask and regulator, for each climber and climbing Sherpa.",
      groupGear: "Fixed and main ropes, snow bars, ice screws, rock pegs and anchors for the face, and the high-camp tents, stoves and fuel.",
      extra: ["Satellite communication and solar power at base camp.", "Base camp cook team and kitchen staff for the expedition."],
    },
    exclusions: { cityMeals: "Lunch and dinner in Kathmandu." },
    extraOxygenBottles: true,
    gearRentalDays: 40,
    fixedDepartureDay: "monday",
    itineraryDescription:
      "A 43-day spring expedition on Nuptse (7,861 m) by the Khumbu Icefall, the Western Cwm and the north-west face, with two acclimatisation rotations and reserve days.",
    inExDescription:
      "Lukla flights, Kathmandu hotel nights, teahouse and base camp accommodation, all meals, the royalty, Icefall and park fees, an expedition leader, liaison officer and climbing Sherpas, oxygen for the summit push and the group climbing equipment are included, while international flights, visa, insurance, personal gear, city meals, the summit bonus and tips are not.",
    bestTime: "Apr-May",
    meta: {
      title: "Nuptse Expedition (7,861 m) – 43 Days",
      description:
        "Climb Nuptse (7,861 m) through the Khumbu Icefall and Western Cwm and up the north-west face. A 43-day spring expedition with two rotations, oxygen and climbing Sherpas.",
      keywords: "nuptse expedition, nuptse 7861m, climb nuptse, nuptse north west face, 7000m expedition everest region, khumbu icefall",
      tags: "Nuptse, Khumbu Icefall, Western Cwm, Everest Region, 7000m Expedition",
    },
  },
  days: [
    ...khumbuApproach("forty-three-day"),
    everestExpedition.days[11], // Lobuche to Everest Base Camp
    settleIn(NUPTSE_BC, "The expedition's own Sherpa team has already begun fixing the face above Camp 2 while the Icefall Doctors maintain the ladders below."),
    puja(NUPTSE_BC),
    trainingDay(NUPTSE_BC, "The morning is on the ladders and fixed lines at the foot of the Icefall: crossing a horizontal ladder in crampons, clipping the hand lines, and moving fast through the exposed sections."),
    everestExpedition.days[16], // Icefall to Camp 1
    everestExpedition.days[17], // Camp 1 to Camp 2
    day("First Rotation – Acclimatisation Day at Camp 2 (6,400 m)", stop("Camp 2", 6400, PT.nuptseC2, "Advance base camp in the Western Cwm, where the Nuptse route leaves the Everest one."), [
      "A day at 6,400 m doing very little, which is what a rotation is for. Sleeping at this height is what the body has to learn, and it learns by being made to.",
      "In the morning the team walks across the Cwm to the foot of the <strong>Nuptse face</strong> to look at the route the Sherpas are fixing — a long line of rope up steep snow toward the top camp, with the summit ridge out of sight above it.",
      "Back to Camp 2 for lunch, fluids and an early night. Overnight at Camp 2.",
    ]),
    day("First Rotation – Descend from Camp 2 (6,400 m) to Everest Base Camp (5,364 m)", S.ebc, [
      "Down the Western Cwm at first light, past Camp 1 and into the top of the <strong>Icefall</strong> before the sun reaches it.",
      "The Icefall is faster on the way down but no less serious: ladders, abseils and fixed lines, with the rule of never stopping in the exposed sections.",
      "<strong>Everest Base Camp (5,364 m)</strong> by mid-morning, and a hot meal. The first rotation is done. Overnight at base camp.",
    ]),
    ...restDays(NUPTSE_BC, 3, "first rotation"),
    day("Second Rotation – Climb from Base Camp (5,364 m) to Camp 2 (6,400 m)", stop("Camp 2", 6400, PT.nuptseC2, "Advance base camp in the Western Cwm, reached in one push on the second rotation."), [
      "A long day and a measure of how far the acclimatisation has come. The <strong>Icefall</strong> that took six hours the first time now takes four or five, and the team carries on through Camp 1 and up the Cwm without stopping.",
      "Ten to twelve hours from base camp to <strong>Camp 2 (6,400 m)</strong>, with the heat of the Cwm in the late morning the hardest part.",
      "Early dinner and sleep. Overnight at Camp 2.",
    ]),
    day("Second Rotation – Rest Day at Camp 2 (6,400 m)", stop("Camp 2", 6400, PT.nuptseC2, "Advance base camp in the Western Cwm."), [
      "A rest day at Camp 2 before the face. Eating and drinking at 6,400 m take effort, and the cook team at Camp 2 works hard to make it possible.",
      "Your leader checks the state of the fixed lines on the face with the Sherpa team by radio and sets the plan for tomorrow.",
      "Kit is laid out for the climb to the top camp. Overnight at Camp 2.",
    ]),
    day("Second Rotation – Climb the Nuptse Face to the Top Camp (7,000 m) and Return to Camp 2", stop("Camp 2", 6400, PT.nuptseC2, "Advance base camp in the Western Cwm."), [
      "The first time on the face. From the bergschrund the fixed line runs up <strong>45 to 55-degree snow and ice</strong>, steady front-pointing for five to six hours with the Cwm dropping away below.",
      "The top camp, at about <strong>7,000 m</strong>, is a few tent platforms cut into the face. The team touches it, rests an hour, and then abseils back down — this rotation is about the height reached, not a night spent.",
      "Back at Camp 2 by late afternoon, tired and well acclimatised. Overnight at Camp 2.",
    ], { elevation: 7000, pin: PT.nuptseC3 }),
    day("Second Rotation – Descend from Camp 2 (6,400 m) to Everest Base Camp (5,364 m)", S.ebc, [
      "Down the Cwm and through the Icefall in the cold of the early morning, for the last time before the summit push.",
      "Both rotations are done: the team has slept at 6,400 m twice and climbed to 7,000 m on the face. The rest is weather.",
      "Back at <strong>Everest Base Camp (5,364 m)</strong> by late morning. Overnight at base camp.",
    ]),
    ...restDays(NUPTSE_BC, 2, "second rotation"),
    ...weatherWaits(NUPTSE_BC, 2),
    day("Summit Push – Climb from Base Camp (5,364 m) to Camp 2 (6,400 m)", stop("Camp 2", 6400, PT.nuptseC2, "Advance base camp in the Western Cwm, on the summit push."), [
      "The window is forecast and the push begins. Out of base camp in the small hours, through the <strong>Icefall</strong> for the last time going up, and straight on to <strong>Camp 2 (6,400 m)</strong>.",
      "The Sherpa team has stocked the top camp with tents, fuel and oxygen, and confirms by radio that the lines on the face are clear.",
      "Early dinner and sleep. Overnight at Camp 2.",
    ]),
    day("Summit Push – Climb the Nuptse Face to the Top Camp (7,000 m)", stop("Nuptse Top Camp", 7000, PT.nuptseC3, "A small camp cut into the north-west face of Nuptse at about 7,000 m."), [
      "Back up the face on the fixed line, this time to stay. The climb to the top camp at about <strong>7,000 m</strong> takes five to seven hours, and oxygen goes on for the night.",
      "The tents are small and the platforms narrow; everything is done clipped in. Across the Cwm the Lhotse Face and Everest's south-west face are lit by the evening sun.",
      "Melt snow, drink, eat what you can, and rest from early evening until the start time. Overnight at the top camp.",
    ]),
    day("Summit Nuptse (7,861 m) and Descend to Camp 2 (6,400 m)", stop("Camp 2", 6400, PT.nuptseC2, "Advance base camp in the Western Cwm, reached at the end of summit day."), [
      "Away around midnight on oxygen, up the upper face on steep snow and ice with mixed steps, each climber with their Sherpa, toward the <strong>summit ridge</strong>.",
      "The ridge is narrow and corniced, followed carefully to the top of <strong>Nuptse (7,861 m)</strong>, with <strong>Everest and Lhotse</strong> across the Cwm, Ama Dablam and Makalu to the east, and the whole Khumbu below.",
      "The descent is as demanding as the climb — abseils and down-climbing on the face to the top camp, and on down to Camp 2. Fourteen to eighteen hours. Overnight at Camp 2.",
    ], { elevation: 7861, pin: PT.nuptse }),
    day("Descend from Camp 2 (6,400 m) to Everest Base Camp (5,364 m)", S.ebc, [
      "The last descent of the Icefall, at first light, with care that matters more than ever on tired legs.",
      "The team arrives back at <strong>Everest Base Camp (5,364 m)</strong> to a welcome from the cook team that is worth the whole expedition.",
      "Camp 2 is cleared behind the climbers by the Sherpa team, who bring down the tents, the stoves and every empty bottle, and the fixed line on the face is stripped as they come.",
      "The rest of the day is rest. Overnight at base camp.",
    ]),
    ...reserveDays(NUPTSE_BC, 3),
    everestExpedition.days[45], // base camp to Pheriche
    everestExpedition.days[46], // Pheriche to Namche
    pokaldePeakClimbing.days[13], // Namche to Lukla
    everestExpedition.days[48], // fly to Kathmandu
    kathmanduRecovery("Nuptse", "Department of Tourism"),
    departure("Safe travels — Lhotse and Everest, across the Cwm from the summit you stood on, are the obvious next step."),
  ],
};
