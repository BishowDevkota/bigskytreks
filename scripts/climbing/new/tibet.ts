/**
 * The Tibet-side expeditions: Everest by the north col, Cho Oyu, Shishapangma
 * and Lakpa Ri, and the Cho Oyu–Shishapangma double.
 *
 * All of them start and end in Kathmandu and cross overland into Tibet at
 * Rasuwagadhi–Kyirong. Permits are issued by the China Tibet Mountaineering
 * Association season by season and have been withdrawn at short notice in
 * recent years, which the FAQs say plainly. The rotations are run from the
 * advanced base camp, as they are on every north-side expedition.
 */
import { EVEREST } from "../places";
import type { Climb, ClimbDay } from "../types";
import {
  FAQ_COMMS, FAQ_COMPANY, FAQ_OXYGEN_8000, FAQ_SUMMIT_BONUS, KIT_8000, KIT_EXPEDITION, KTM, day, departure,
  expeditionBlock, faqSherpa, insuranceSection, kathmanduRecovery, puja, reserveDays, settleIn, stop, trainingDay,
  type Faq, type Section,
} from "./kit";

const PT = {
  syabrubesi: { lng: 85.3511, lat: 28.1617 },
  kyirong: { lng: 85.3314, lat: 28.3942 }, // approx, the lower town
  zongga: { lng: 85.2983, lat: 28.8561 }, // approx, Gyirong county seat
  tingri: { lng: 86.6286, lat: 28.5797 }, // approx, Old Tingri
  everestCbc: { lng: 86.8519, lat: 28.1414 },
  everestInterim: { lng: 86.9128, lat: 28.0897 }, // approx
  everestAbc: { lng: 86.9547, lat: 28.0436 }, // approx
  northCol: { lng: 86.9364, lat: 28.0289 }, // approx
  everestC2: { lng: 86.9350, lat: 28.0122 }, // approx
  everestC3: { lng: 86.9300, lat: 27.9978 }, // approx
  lakpaHc: { lng: 86.9744, lat: 28.0558 }, // approx
  lakpa: { lng: 86.9861, lat: 28.0644 }, // approx
  choCbc: { lng: 86.6214, lat: 28.2797 }, // approx
  choInterim: { lng: 86.6308, lat: 28.2200 }, // approx
  choAbc: { lng: 86.6400, lat: 28.1611 }, // approx
  choC1: { lng: 86.6450, lat: 28.1300 }, // approx
  choC2: { lng: 86.6550, lat: 28.1100 }, // approx
  choC3: { lng: 86.6583, lat: 28.1000 }, // approx
  choOyu: { lng: 86.6608, lat: 28.0942 },
  shishaCbc: { lng: 85.7189, lat: 28.4697 }, // approx
  shishaAbc: { lng: 85.7389, lat: 28.4200 }, // approx
  shishaC1: { lng: 85.7500, lat: 28.3900 }, // approx
  shishaC2: { lng: 85.7650, lat: 28.3700 }, // approx
  shishaC3: { lng: 85.7728, lat: 28.3600 }, // approx
  shishapangma: { lng: 85.7797, lat: 28.3525 },
};

const S = {
  syabrubesi: stop("Syabrubesi", 1460, PT.syabrubesi, "The roadhead town on the Bhote Koshi, the last Nepali town before the Rasuwagadhi border."),
  kyirong: stop("Kyirong", 2700, PT.kyirong, "The border town in a deep, forested gorge on the Tibetan side of the Rasuwagadhi crossing."),
  zongga: stop("Gyirong County", 4100, PT.zongga, "The county town of Gyirong on the Tibetan plateau, above the gorge."),
  tingri: stop("Tingri", 4300, PT.tingri, "A plateau town on the road between Lhasa and the border, with Cho Oyu and Everest on its southern skyline."),
  everestCbc: stop("Everest Base Camp (North)", 5150, PT.everestCbc, "The Chinese base camp at the head of the Rongbuk valley, below the north face of Everest."),
  everestInterim: stop("Interim Camp", 5800, PT.everestInterim, "A camp on the moraine of the East Rongbuk glacier, halfway to advanced base camp."),
  everestAbc: stop("Advanced Base Camp", 6400, PT.everestAbc, "The advanced base camp on the moraine of the East Rongbuk glacier, below the North Col."),
  northCol: stop("Camp 1 – North Col", 7050, PT.northCol, "A camp on the North Col, the saddle between Everest and Changtse."),
  everestC2: stop("Camp 2", 7700, PT.everestC2, "A camp on the north ridge, on rock and snow ledges exposed to the wind."),
  everestC3: stop("Camp 3", 8300, PT.everestC3, "The top camp, on the north face below the north-east ridge."),
  lakpaHc: stop("Lakpa Ri High Camp", 6750, PT.lakpaHc, "A small camp on the glacier above advanced base camp, below Lakpa Ri's summit ridge."),
  choCbc: stop("Cho Oyu Base Camp", 4900, PT.choCbc, "The Chinese base camp on the plateau south of Tingri, where the yaks are loaded."),
  choInterim: stop("Interim Camp", 5400, PT.choInterim, "A camp on the moraine of the Gyabrag glacier, halfway to advanced base camp."),
  choAbc: stop("Advanced Base Camp", 5700, PT.choAbc, "The advanced base camp on the moraine below the north-west face of Cho Oyu."),
  choC1: stop("Camp 1", 6400, PT.choC1, "A camp on a snow shoulder at the top of the scree slope above advanced base camp."),
  choC2: stop("Camp 2", 7100, PT.choC2, "A camp on a snow plateau above the ice cliff on the north-west face."),
  choC3: stop("Camp 3", 7450, PT.choC3, "The top camp, below the yellow band of the summit plateau."),
  shishaCbc: stop("Shishapangma Base Camp", 5000, PT.shishaCbc, "The Chinese base camp on the plateau north of Shishapangma, reached by road."),
  shishaAbc: stop("Advanced Base Camp", 5600, PT.shishaAbc, "The advanced base camp on the moraine below the north side of Shishapangma."),
  shishaC1: stop("Camp 1", 6300, PT.shishaC1, "A camp on the glacier above advanced base camp."),
  shishaC2: stop("Camp 2", 6900, PT.shishaC2, "A camp on a snow plateau on the north side of the mountain."),
  shishaC3: stop("Camp 3", 7400, PT.shishaC3, "The top camp, below the summit ridge of Shishapangma."),
};

const EVEREST_N = { bc: S.everestAbc, peak: "Everest", label: "Advanced Base Camp" };
const CHO = { bc: S.choAbc, peak: "Cho Oyu", label: "Advanced Base Camp" };
const SHISHA = { bc: S.shishaAbc, peak: "Shishapangma", label: "Advanced Base Camp" };

// ── Shared ───────────────────────────────────────────────────────────────────

const TIBET_INCLUSIONS = {
  airportTransfer: true,
  transport: [
    "Private vehicle from Kathmandu to the Rasuwagadhi border and back.",
    "Vehicles in Tibet with a Tibetan guide and liaison officer, as Chinese regulations require, and transport of expedition cargo to base camp.",
  ],
  cityAccommodation: ["Four nights of accommodation in Kathmandu with breakfast."],
  trekAccommodation: "Hotels and guesthouses in Kyirong and Tingri, and a lodge at Syabrubesi.",
  guide: "Expedition leader, Tibetan guide and liaison officer as required by the Chinese authorities, with all their equipment, wages and insurance.",
  garbage: "Waste-management and environmental fees set by the Tibet mountaineering authorities.",
};

const TIBET_EXCLUSIONS = { visa: "Nepal entry visa fees (the Chinese group visa for Tibet is included).", cityMeals: "Lunch and dinner in Kathmandu." };

const tibetPermits = (peak: string) =>
  `Climbing permit for ${peak} from the China Tibet Mountaineering Association, the Tibet Travel Permit, and the Chinese group visa issued in Kathmandu.`;

const FAQ_TIBET_OPEN: Faq = {
  question: "Is the Tibet side open to foreign climbers?",
  answer:
    "Permits are issued by the China Tibet Mountaineering Association season by season, and in recent years the Tibet side has been closed to foreign teams for whole seasons and permits have been withdrawn at short notice. We confirm with the licensed Tibetan agency that holds the permit that it is being issued for your season before taking a deposit, and if the Tibet side closes after booking we discuss the alternatives with you.",
};

const FAQ_TIBET_VISA: Faq = {
  question: "Do I need a Chinese visa?",
  answer:
    "Yes — a Chinese group visa, which we apply for in Kathmandu with your passport during the first days of the trip, together with the Tibet Travel Permit. An individual Chinese visa obtained at home is not used for Tibet. Some nationalities and passports with certain travel histories can face delays, so tell us your nationality at booking.",
};

const FAQ_TIBET_ROUTE: Faq = {
  question: "How do we get into Tibet?",
  answer:
    "Overland from Kathmandu: a day's drive to Syabrubesi, then across the Rasuwagadhi–Kyirong border and up through the Kyirong gorge onto the Tibetan plateau, with acclimatisation stops at Kyirong and Tingri. If the overland crossing is closed, the alternative is a flight from Kathmandu to Lhasa and a longer drive west.",
};

const TIBET_BEST_TIME = (spring: boolean): Section => ({
  heading: "Best Time to Climb",
  content: spring
    ? "<p><strong>April and May</strong> are the Tibet-side season for this mountain. Summit windows on the north side usually come in the second half of May, when the jet stream lifts off the summit ridge before the monsoon arrives.</p><p>The north side is colder and windier than the Nepal side and sees less sun, but it is also drier, and there is no icefall between base camp and the North Col. Autumn attempts are rare.</p>"
    : "<p><strong>September to early October</strong> is the classic season, with stable post-monsoon weather and firm snow, and <strong>late April to May</strong> is also climbed. The Tibetan plateau is drier and colder than the Nepal side, with strong winds outside the windows.</p><p>Chinese permits are issued season by season, and the season in which the Tibet side is open to foreign teams can change; we confirm it before booking.</p>",
});

/** Days 1–3: arrival, the briefing, and the Chinese visa and permits. */
function tibetKathmandu(planWord: string): ClimbDay[] {
  return [
    day("Arrival in Nepal – Kathmandu (1,400 m)", KTM, [
      "You land at <strong>Tribhuvan International Airport</strong> in <strong>Kathmandu (1,400 m)</strong>, where our representative meets you in the arrivals hall and drives you to your hotel.",
      "Bring your passport with you to the hotel: it goes to the Chinese visa office tomorrow, and the Tibet paperwork cannot start without it. Most climbers arrive with two or three duffels of equipment; lay everything out tonight.",
      "Your expedition leader calls at the hotel in the evening to introduce themselves and set the plan for the next two days. Overnight in Kathmandu.",
    ]),
    day("Kathmandu (1,400 m) – Expedition Briefing and Equipment Inspection", KTM, [
      `A full working day. Your leader takes the ${planWord} plan apart stage by stage — the overland crossing into Tibet, the acclimatisation stops on the plateau, base camp and advanced base camp, the rotations, the summit window and the reserve days.`,
      "The <strong>equipment inspection</strong> is item by item: boots, crampons, harness, ascender, belay device, screwgates, down suit, mitts, goggles and headlamps. Anything missing is bought or hired in Kathmandu today — there is nowhere to buy climbing kit once you cross the border.",
      "Your passport is lodged with the Chinese group visa application this morning. Overnight in Kathmandu.",
    ]),
    day("Kathmandu (1,400 m) – Chinese Group Visa, Permits and Cargo Dispatch", KTM, [
      "The formal side of a Tibet expedition. The <strong>Chinese group visa</strong> and the <strong>Tibet Travel Permit</strong> are issued, and the climbing permit confirmed with the Tibetan agency that holds it.",
      "Meanwhile the expedition cargo is weighed, sealed into barrels and sent ahead by truck to the border, where it is inspected by Chinese customs and taken on to base camp.",
      "The afternoon is free, and it is the last one for weeks with thick air and familiar food. Overnight in Kathmandu.",
    ]),
  ];
}

const toSyabrubesi = day("Drive from Kathmandu (1,400 m) to Syabrubesi (1,460 m)", S.syabrubesi, [
  "North out of the Kathmandu valley at Kakani, down to the Trishuli and up the Pasang Lhamu Highway toward the Tibetan border, with the Ganesh Himal appearing to the west.",
  "Seven to eight hours on a road that is slow and rough in places, high above the Bhote Koshi on a shelf cut into the hillside.",
  "<strong>Syabrubesi (1,460 m)</strong> is the last town of any size before the border. Overnight in a lodge at Syabrubesi.",
]);

const toKyirong = day("Cross the Rasuwagadhi Border and Drive to Kyirong (2,700 m)", S.kyirong, [
  "A short drive up the Bhote Koshi to <strong>Rasuwagadhi</strong>, where the team crosses the bridge into Tibet and goes through Chinese immigration and customs — a slow, careful process that takes most of the morning.",
  "On the Tibetan side the road climbs the deep, forested <strong>Kyirong gorge</strong>, one of the greenest corners of Tibet, with the Langtang peaks behind you.",
  "<strong>Kyirong (2,700 m)</strong> is a border town of hotels and shops. The Tibetan guide and liaison officer join the team here. Overnight at Kyirong.",
]);

const kyirongRest = day("Acclimatisation Day at Kyirong (2,700 m)", S.kyirong, [
  "A day at Kyirong before the jump onto the plateau. The morning walk climbs the hillside above the town for an hour or two and comes back down.",
  "The town has an old monastery and a lively market, and the afternoon is free to wander — the last time for weeks the air feels this generous.",
  "Your leader takes the first saturation readings of the expedition this evening, because tomorrow gains a great deal of height by road. Overnight at Kyirong.",
]);

const toTingri = day("Drive from Kyirong (2,700 m) to Tingri (4,300 m)", S.tingri, [
  "Up out of the gorge onto the <strong>Tibetan plateau</strong> — a long climb by road past Gyirong county town and the turquoise lake of Peiku Tso, with Shishapangma rising to the south.",
  "Six to eight hours on good roads over high passes, across a landscape of brown hills, nomad tents and enormous skies. The height gain is large, so the pace is easy and the stops frequent.",
  "<strong>Tingri (4,300 m)</strong> is a plateau town with Cho Oyu and Everest on its southern skyline. Overnight in a guesthouse at Tingri.",
]);

const tingriRest = day("Acclimatisation Day at Tingri (4,300 m)", S.tingri, [
  "A full acclimatisation day on the plateau. The morning walk climbs a hill behind the town to about 4,700 m, with the whole of the Himalaya from Shishapangma to Makalu laid out to the south.",
  "The afternoon is rest, fluids and a walk through the old village. Nights at 4,300 m are cold, and sleep can be poor at first; that is normal.",
  "Your leader checks everyone's saturation and resting pulse in the evening before the move to base camp. Overnight at Tingri.",
]);

const tibetExitToKathmandu = day("Drive from Kyirong (2,700 m) to Kathmandu (1,400 m)", KTM, [
  "Down the Kyirong gorge to the border at <strong>Rasuwagadhi</strong>, through Chinese exit formalities and back into Nepal, where our vehicle is waiting on the other side.",
  "The drive on to Kathmandu takes the rest of the day, down the Bhote Koshi and the Trishuli and over the valley rim at Kakani.",
  "Back in Kathmandu in the evening, after weeks on the plateau. A long shower and a proper meal. Overnight in Kathmandu.",
]);

const tibetDeparture = (next: string) => departure(next);

// ── Everest (North) ──────────────────────────────────────────────────────────

export const everestNorthExpedition: Climb = {
  region: "Tibet Region",
  country: "tibet",
  price: 39500,
  difficulty: "extreme",
  maxAltitude: 8849,
  grade: "AD at extreme altitude",
  expedition: true,
  royalty: true,
  center: [86.9, 28.1],
  zoom: 9.5,
  content: {
    slug: "mount-everest-expedition-north",
    title: "Mount Everest Expedition (North)",
    overview:
      "<p><strong>Everest (8,849 m)</strong> from Tibet, by the <strong>North Col and north-east ridge</strong> — the route of Mallory and Irvine in 1924, and of the first ascent from the north by a Chinese team in 1960. There is no icefall on this side: from the Chinese base camp at the head of the Rongbuk valley the route goes by yak to an advanced base camp at 6,400 m, then up the ice wall to the <strong>North Col (7,050 m)</strong>, the north ridge to Camp 2 and Camp 3, and the north-east ridge past the Three Steps to the summit.</p>" +
      "<p>It is colder, windier and drier than the Nepal side, with a higher top camp and a summit day that stays above 8,300 m for longer, and it is reached overland from Kathmandu across the Rasuwagadhi border and the Tibetan plateau. We run it with a dedicated climbing Sherpa for each climber, a stated oxygen allocation, two acclimatisation rotations from advanced base camp and reserve days for the weather — subject to the Chinese authorities opening the north side to foreign teams in your season.</p>",
    highlights: [
      ["Summit Everest (8,849 m) From Tibet", "The North Col and north-east ridge, the route of Mallory and Irvine."],
      ["No Khumbu Icefall", "The approach to the North Col is by yak and glacier moraine, not through the Icefall."],
      ["The Three Steps", "The rock steps on the north-east ridge, with the Chinese ladder on the Second Step."],
      ["Across the Tibetan Plateau", "Overland from Kathmandu via Kyirong and Tingri to the Rongbuk valley."],
      ["One Sherpa per Climber", "A dedicated climbing Sherpa and a stated oxygen allocation on the summit push."],
    ],
    sections: [
      TIBET_BEST_TIME(true),
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>The north route is <strong>not technically hard</strong> in any single move, but it is serious at extreme altitude. The ice wall to the North Col is 45 to 50 degrees on fixed rope; the north ridge to <strong>Camp 2 (7,700 m)</strong> and <strong>Camp 3 (8,300 m)</strong> is snow and broken rock in a relentless wind; and summit day follows the north-east ridge past the <strong>First, Second and Third Steps</strong>, with a ladder on the Second Step at about 8,600 m.</p>" +
          "<p>The top camp is higher than the South Col, so summit day is shorter in height gain but longer at extreme altitude, and the traverse along the ridge is exposed to the Kangshung face. Supplementary oxygen is used from Camp 2.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for a <strong>previous 8,000 m summit</strong> — Cho Oyu or Manaslu are the usual preparation — and experience with fixed lines and oxygen at extreme altitude. Fitness for weeks of effort at 6,400 m and above is essential.</p>" +
          "<p>Acclimatisation starts on the plateau at Kyirong and Tingri, continues with nights at the Chinese base camp and the interim camp, and is built on two rotations from advanced base camp: the first sleeping at the North Col, the second sleeping there again and touching 7,700 m on the north ridge.</p>",
      },
      insuranceSection("8,850 m", "Helicopter rescue is not available on the Tibet side; evacuation is by the team and by road from base camp, which is why the policy must cover mountaineering at this height and repatriation from China."),
      KIT_8000,
    ],
    faqs: [
      FAQ_TIBET_OPEN,
      { question: "Is the north side harder than the south?", answer: "Different rather than harder. There is no Khumbu Icefall, but the north side is colder and windier, the top camp is at 8,300 m, and the summit ridge stays above 8,500 m for longer. Helicopter rescue is not available in Tibet." },
      { question: "What is the Second Step?", answer: "A rock step of about 30 m at around 8,600 m on the north-east ridge, climbed by a ladder fixed by a Chinese expedition in 1975 and replaced since. It is the best-known feature of the route and the place where it is most important to be moving well." },
      FAQ_TIBET_ROUTE,
      FAQ_TIBET_VISA,
      FAQ_OXYGEN_8000,
      FAQ_SUMMIT_BONUS,
      faqSherpa("One dedicated climbing Sherpa per climber from advanced base camp to the summit and back."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      ...TIBET_INCLUSIONS,
      camping: "Full board at the Chinese base camp and advanced base camp with individual tents, a dining tent, kitchen, shower and toilet tents, yaks between base camp and advanced base camp, and high-altitude tents at the North Col, Camp 2 and Camp 3.",
      permits: tibetPermits("Everest"),
      sherpa: "One dedicated climbing Sherpa per climber from advanced base camp, with all their equipment, wages, oxygen and insurance.",
      oxygen: "Supplementary oxygen from Camp 2 on the summit push, with mask and regulator, for each climber and climbing Sherpa.",
      personalGear: true,
      extra: ["Satellite communication and solar power at base camp and advanced base camp.", "Cook teams and kitchen staff at base camp and advanced base camp."],
    },
    exclusions: TIBET_EXCLUSIONS,
    extraOxygenBottles: true,
    fixedDepartureDay: "monday",
    itineraryDescription:
      "A 50-day spring expedition on Everest (8,849 m) from Tibet by the North Col and north-east ridge, entering overland from Kathmandu, with two rotations from advanced base camp, oxygen and reserve days.",
    inExDescription:
      "Overland transport, Kathmandu hotel nights, guesthouses in Tibet, base camp and advanced base camp accommodation, all meals, the Chinese permits and group visa, an expedition leader, Tibetan liaison officer and a dedicated climbing Sherpa, oxygen, personal climbing hardware and the group climbing equipment are included, while international flights, Nepal visa, insurance, personal clothing, city meals, the summit bonus and tips are not.",
    bestTime: "Apr-May",
    meta: {
      title: "Mount Everest Expedition (North) – 50 Days",
      description:
        "Climb Everest (8,849 m) from Tibet by the North Col and north-east ridge, overland from Kathmandu. A 50-day spring expedition with a dedicated Sherpa, oxygen and reserve days.",
      keywords: "everest expedition north, everest north side, climb everest from tibet, north col route, everest north east ridge, everest tibet expedition",
      tags: "Everest, North Col, Tibet, 8000m Expedition",
    },
  },
  days: [
    ...tibetKathmandu("fifty-day"),
    toSyabrubesi,
    toKyirong,
    kyirongRest,
    toTingri,
    tingriRest,
    day("Drive from Tingri (4,300 m) to Everest Base Camp North (5,150 m)", S.everestCbc, [
      "South off the plateau road and over the <strong>Pang La</strong>, where the whole Himalaya from Makalu to Cho Oyu stands in one line, then down into the Rongbuk valley past the Rongbuk monastery.",
      "The north face of Everest fills the head of the valley the whole way — one of the great views in the mountains, and very different from anything on the Nepal side.",
      "<strong>Everest Base Camp (5,150 m)</strong> is a flat gravel plain at the end of the road, where the expedition's camp is already standing. Around 5 to 6 hours. Overnight at base camp.",
    ]),
    day("Acclimatisation Day at Everest Base Camp North (5,150 m)", S.everestCbc, [
      "A rest and acclimatisation day at 5,150 m. The morning walk climbs the moraine above camp toward 5,500 m and comes back down.",
      "Meanwhile the yak herders arrive and the cargo is sorted into yak loads for advanced base camp — a noisy, colourful, slow business.",
      "Your leader checks everyone's saturation and resting pulse in the evening. Overnight at base camp.",
    ]),
    day("Second Acclimatisation Day at Everest Base Camp North (5,150 m)", S.everestCbc, [
      "A second day at base camp before going higher, because the next two days gain 1,250 m. The morning walk goes a little higher than yesterday, toward the snout of the Rongbuk glacier.",
      "The yaks leave with the first loads for the interim camp, and the climbing Sherpas go ahead to prepare advanced base camp.",
      "The afternoon is for rest and a final kit check before the walk up the glacier. Overnight at base camp.",
    ]),
    day("Trek from Everest Base Camp North (5,150 m) to Interim Camp (5,800 m)", S.everestInterim, [
      "Up the <strong>East Rongbuk valley</strong> on the moraine, following the yak trail between the ice pinnacles of the glacier — the route the 1920s expeditions pioneered.",
      "Five to six hours, slowly, with the north face hidden behind Changtse for most of the day.",
      "<strong>Interim Camp (5,800 m)</strong> is a tented camp on the moraine, used by every team on the way up and down. Overnight at the interim camp.",
    ]),
    day("Trek from Interim Camp (5,800 m) to Advanced Base Camp (6,400 m)", S.everestAbc, [
      "The last stage up the East Rongbuk glacier, on the 'magic highway' of moraine between the ice towers, to the head of the glacier below the North Col.",
      "A hard day at altitude, taken very slowly. The North Col and the north-east ridge appear at last, with the summit pyramid behind them.",
      "<strong>Advanced Base Camp (6,400 m)</strong> is the expedition's real base for the next month. Around 5 to 6 hours. Overnight at advanced base camp.",
    ]),
    ...expeditionBlock({
      x: EVEREST_N,
      camps: [S.northCol, S.everestC2, S.everestC3],
      legs: [
        "The route crosses the glacier from advanced base camp to the foot of the North Col ice wall and climbs it on fixed rope — 45 to 50 degrees of snow and ice for three to four hours — to the camp on the col.",
        "Above the North Col the route follows the broad north ridge on snow and then broken rock, straight into the prevailing wind, on fixed line all the way.",
        "The top camp is reached across the north face on rock ledges and snow, with the north-east ridge above.",
      ],
      summit: {
        at: EVEREST,
        m: 8849,
        paras: [
          "Away around midnight on oxygen, each climber with their Sherpa, up the north face to the <strong>north-east ridge</strong> and along it past the First Step, up the ladder of the <strong>Second Step</strong> at about 8,600 m, and over the Third Step to the summit snowfield.",
          "The summit of <strong>Everest (8,849 m)</strong> looks south over Lhotse, Makalu and the Khumbu into Nepal, and north over the Tibetan plateau you crossed to reach it.",
          "The descent retraces the ridge and the Steps with great care, back to Camp 3 and on down the north ridge to Camp 2. Fifteen to nineteen hours. Overnight at Camp 2.",
        ],
      },
      descendTo: 1,
      oxygenFrom: 1,
      rotation2SleepsAt: 0,
      settle: "The climbing Sherpas begin fixing the ice wall to the North Col as soon as the camp is up.",
      training: "The morning is on the ice near the foot of the North Col: fixed-line work in mitts, abseiling, and the oxygen system drill with mask and regulator.",
      rest1: 4,
      rest2: 4,
      waits: 4,
      reserves: 5,
    }),
    day("Descend from Advanced Base Camp (6,400 m) to Everest Base Camp North (5,150 m)", S.everestCbc, [
      "Down the East Rongbuk glacier in one long day, past the interim camp, with the yaks carrying the expedition loads behind you.",
      "The air thickens with every hour, and the first sight of the Rongbuk valley's open gravel after a month on the glacier is a strange and welcome one.",
      "Back at base camp to a hot shower and a celebration with the whole crew. Around 6 to 7 hours. Overnight at base camp.",
    ]),
    day("Drive from Everest Base Camp North (5,150 m) to Tingri (4,300 m)", S.tingri, [
      "Out of the Rongbuk valley past the monastery and over the Pang La for a last look at the north face, then back to the plateau road.",
      "Tingri is a short drive, and the afternoon is rest in a bed with walls around it.",
      "The evening is the traditional farewell for the climbing Sherpas who travel back separately with the cargo. Overnight at Tingri.",
    ]),
    day("Drive from Tingri (4,300 m) to Kyirong (2,700 m)", S.kyirong, [
      "Back across the plateau past Peiku Tso and down into the Kyirong gorge, losing 1,600 m in a day, with forest and green fields returning after weeks of rock and ice.",
      "Six to eight hours on the road with stops at the lake and the passes.",
      "Kyirong in the afternoon, with its market and its thick, warm air. Overnight at Kyirong.",
    ]),
    tibetExitToKathmandu,
    kathmanduRecovery("Everest", "Kathmandu office of the Tibetan agency"),
    tibetDeparture("Safe travels — Lhotse and Makalu, and Everest from the Nepal side, are the expeditions climbers most often consider next."),
  ],
};

// ── Cho Oyu ──────────────────────────────────────────────────────────────────

const choApproach = (planWord: string): ClimbDay[] => [
  ...tibetKathmandu(planWord),
  toSyabrubesi,
  toKyirong,
  kyirongRest,
  toTingri,
  tingriRest,
  day("Drive from Tingri (4,300 m) to Cho Oyu Base Camp (4,900 m)", S.choCbc, [
    "South from Tingri across the plateau on a rough track, with <strong>Cho Oyu</strong> growing ahead — a huge, broad mountain that fills the southern horizon.",
    "Two to three hours to the Chinese base camp, where the road ends and the yaks take over.",
    "<strong>Cho Oyu Base Camp (4,900 m)</strong> is a camp on the open plateau. The afternoon is for rest and a short walk above camp. Overnight at base camp.",
  ]),
  day("Acclimatisation Day at Cho Oyu Base Camp (4,900 m)", S.choCbc, [
    "A rest and acclimatisation day while the yak herders arrive and the cargo is sorted into loads for advanced base camp.",
    "The morning walk climbs the hills above camp toward 5,300 m for a view of the Nangpa La — the old trade pass into the Khumbu — and comes back down.",
    "Your leader checks everyone's saturation in the evening. Overnight at base camp.",
  ]),
  day("Trek from Cho Oyu Base Camp (4,900 m) to Interim Camp (5,400 m)", S.choInterim, [
    "Up the moraine of the <strong>Gyabrag glacier</strong> with the yaks, on a good trail that climbs gently toward the north-west face.",
    "Four to five hours, slowly. The mountain disappears behind the moraine for much of the day and reappears close and enormous at the end of it.",
    "<strong>Interim Camp (5,400 m)</strong> is a tented camp on the moraine. Overnight at the interim camp.",
  ]),
  day("Trek from Interim Camp (5,400 m) to Cho Oyu Advanced Base Camp (5,700 m)", S.choAbc, [
    "A short, steady climb along the moraine to the head of the glacier below the north-west face, three to four hours.",
    "<strong>Advanced Base Camp (5,700 m)</strong> is the expedition's base for the climb, with the whole route — scree slope, Camp 1 shoulder, ice cliff and summit plateau — laid out above.",
    "The crew has the camp standing; the afternoon is rest. Overnight at advanced base camp.",
  ]),
];

const choPlan = {
  x: CHO,
  camps: [S.choC1, S.choC2, S.choC3],
  legs: [
    "The route climbs a long scree slope above advanced base camp to a snow shoulder, the hardest walking of the climb, to Camp 1 in five to six hours.",
    "Above Camp 1 the route follows a snow ridge and climbs the ice cliff — a short, steep section of 50 to 60 degrees on fixed rope — onto the plateau of Camp 2.",
    "The slopes above Camp 2 rise at 30 to 40 degrees toward the yellow band below the summit plateau.",
  ],
  summit: {
    at: PT.choOyu,
    m: 8188,
    paras: [
      "Away around midnight on oxygen, each climber with their Sherpa, up through the rock of the <strong>yellow band</strong> on fixed line and onto the vast summit plateau.",
      "The true summit of <strong>Cho Oyu (8,188 m)</strong> is at the far end of the plateau, marked by the point where Everest comes into view to the east — with Lhotse, Makalu and the Khumbu laid out below in Nepal.",
      "Back across the plateau and down the yellow band to Camp 3, and on to Camp 2. Twelve to fifteen hours. Overnight at Camp 2.",
    ] as [string, string, string],
  },
  descendTo: 1,
  oxygenFrom: 1,
  settle: "The climbing Sherpas set off to fix the route up the scree and onto the Camp 1 shoulder.",
  training: "The morning is on the ice near camp: fixed-line work in mitts, abseiling, and the oxygen system drill with mask and regulator.",
};

export const choOyuExpedition: Climb = {
  region: "Tibet Region",
  country: "tibet",
  price: 21500,
  difficulty: "extreme",
  maxAltitude: 8188,
  grade: "PD+ at extreme altitude",
  expedition: true,
  royalty: true,
  center: [86.64, 28.25],
  zoom: 9.5,
  content: {
    slug: "cho-oyu-expedition",
    title: "Cho Oyu Expedition",
    overview:
      "<p><strong>Cho Oyu (8,188 m)</strong> — the Turquoise Goddess — is the sixth-highest mountain on earth and the 8,000 m peak most often chosen as a first. It stands on the Nepal–Tibet border west of Everest, and its normal route is from Tibet: the <strong>north-west face</strong>, three camps, a short ice cliff above Camp 1, the rock of the yellow band, and a summit plateau so broad that the true top is marked by the moment Everest comes into view.</p>" +
      "<p>The expedition crosses overland from Kathmandu to Tingri on the Tibetan plateau, drives to the Chinese base camp and walks with yaks to an advanced base camp at 5,700 m. Two acclimatisation rotations, a dedicated climbing Sherpa per climber on the push, supplementary oxygen and reserve days — subject to the Chinese authorities opening the mountain to foreign teams in your season.</p>",
    highlights: [
      ["Summit Cho Oyu (8,188 m)", "The sixth-highest mountain on earth and the classic first 8,000 m peak."],
      ["Everest From the Summit Plateau", "The true summit is where Everest appears to the east across the Khumbu."],
      ["Across the Tibetan Plateau", "Overland from Kathmandu via Kyirong and Tingri, with acclimatisation on the way."],
      ["Yaks to Advanced Base Camp", "The approach up the Gyabrag glacier with the yak caravans."],
      ["A Sound First 8,000 m Peak", "Moderate technical ground, a stated oxygen allocation and one Sherpa per climber."],
    ],
    sections: [
      TIBET_BEST_TIME(false),
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Cho Oyu is the least technical of the 8,000 m peaks on its normal route. From advanced base camp a long scree slope leads to <strong>Camp 1 (6,400 m)</strong>; above it a short <strong>ice cliff of 50 to 60 degrees</strong> on fixed rope leads to <strong>Camp 2 (7,100 m)</strong>; and snow slopes lead to <strong>Camp 3 (7,450 m)</strong> below the yellow band. Summit day climbs the band on fixed line and crosses the summit plateau, ten to fourteen hours with oxygen.</p>" +
          "<p>It is still an 8,000 m peak: the altitude, the cold and the length of summit day are the real difficulty, and avalanche risk on the slopes above Camp 2 after heavy snow is managed by timing.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for a <strong>previous 7,000 m summit</strong> or a demanding 6,000 m peak — Himlung, Baruntse, Ama Dablam or Mera — and experience with crampons, fixed lines and abseils.</p>" +
          "<p>Acclimatisation starts at Kyirong and Tingri and continues at the Chinese base camp and the interim camp before advanced base camp at 5,700 m. Two rotations then sleep at Camp 1 and Camp 2 and touch Camp 3 before the summit push.</p>",
      },
      insuranceSection("8,200 m", "Helicopter rescue is not available on the Tibet side; evacuation is by the team and by road from base camp, so the policy must cover mountaineering at this height and repatriation from China."),
      KIT_8000,
    ],
    faqs: [
      FAQ_TIBET_OPEN,
      { question: "Is Cho Oyu a good first 8,000 m peak?", answer: "Yes — it is the one most often recommended. The route is the least technical of any 8,000 m normal route, the camps are well spaced, and the summit day is shorter than on Everest or Manaslu." },
      { question: "Can Cho Oyu be climbed from Nepal?", answer: "There is a route from the Nepal side, from the Gokyo valley, but it is far more technical and rarely attempted. The Tibet side's north-west face is the normal route, and the one this expedition climbs." },
      FAQ_TIBET_ROUTE,
      FAQ_TIBET_VISA,
      FAQ_OXYGEN_8000,
      FAQ_SUMMIT_BONUS,
      faqSherpa("One dedicated climbing Sherpa per climber on the summit push, with the team fixing the route beforehand."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      ...TIBET_INCLUSIONS,
      camping: "Full board at the Chinese base camp and advanced base camp with individual tents, a dining tent, kitchen, shower and toilet tents, yaks to advanced base camp, and high-altitude tents at Camps 1, 2 and 3.",
      permits: tibetPermits("Cho Oyu"),
      sherpa: "One dedicated climbing Sherpa per climber on the summit push, with all their equipment, wages, oxygen and insurance.",
      oxygen: "Supplementary oxygen from Camp 2 on the summit push, with mask and regulator, for each climber and climbing Sherpa.",
      personalGear: true,
      extra: ["Satellite communication and solar power at advanced base camp.", "Cook teams and kitchen staff at base camp and advanced base camp."],
    },
    exclusions: TIBET_EXCLUSIONS,
    extraOxygenBottles: true,
    fixedDepartureDay: "wednesday",
    itineraryDescription:
      "A 43-day expedition on Cho Oyu (8,188 m) from Tibet by the north-west face, entering overland from Kathmandu, with two rotations from advanced base camp, oxygen and reserve days.",
    inExDescription:
      "Overland transport, Kathmandu hotel nights, guesthouses in Tibet, base camp and advanced base camp accommodation, all meals, the Chinese permits and group visa, an expedition leader, Tibetan liaison officer and a dedicated climbing Sherpa, oxygen, personal climbing hardware and the group climbing equipment are included, while international flights, Nepal visa, insurance, personal clothing, city meals, the summit bonus and tips are not.",
    bestTime: "Sep-Oct, Apr-May",
    meta: {
      title: "Cho Oyu Expedition (8,188 m) – 43 Days",
      description:
        "Climb Cho Oyu (8,188 m), the classic first 8,000 m peak, by the north-west face from Tibet. A 43-day expedition overland from Kathmandu with oxygen and a dedicated Sherpa.",
      keywords: "cho oyu expedition, cho oyu 8188m, climb cho oyu, first 8000m peak, cho oyu tibet, cho oyu north west face",
      tags: "Cho Oyu, Tibet, 8000m Expedition",
    },
  },
  days: [
    ...choApproach("forty-three-day"),
    ...expeditionBlock({ ...choPlan, rest1: 3, rest2: 2, waits: 3, reserves: 3 }),
    day("Descend from Advanced Base Camp (5,700 m) to Cho Oyu Base Camp (4,900 m)", S.choCbc, [
      "Down the Gyabrag glacier moraine in one day, past the interim camp, with the yaks carrying the expedition loads behind you.",
      "The air thickens with every hour, and the open plateau at base camp feels almost warm after weeks at advanced base camp.",
      "A celebration with the whole crew in the evening. Around 5 to 6 hours. Overnight at base camp.",
    ]),
    day("Drive from Cho Oyu Base Camp (4,900 m) to Kyirong (2,700 m)", S.kyirong, [
      "Across the plateau to Tingri and on west past Peiku Tso, then down into the Kyirong gorge — a long day on the road, losing 2,200 m.",
      "Forest, green fields and running water return as the road drops into the gorge, and the first trees after weeks on the plateau are a strange and welcome sight. The Tibetan guide handles the checkpoints on the way.",
      "Kyirong in the evening, with a hot shower and a proper meal. Eight to nine hours. Overnight at Kyirong.",
    ]),
    tibetExitToKathmandu,
    kathmanduRecovery("Cho Oyu", "Kathmandu office of the Tibetan agency"),
    tibetDeparture("Safe travels — Manaslu, Shishapangma and Everest are the 8,000 m peaks Cho Oyu climbers most often consider next."),
  ],
};

// ── Shishapangma ─────────────────────────────────────────────────────────────

const shishaPlan = {
  x: SHISHA,
  camps: [S.shishaC1, S.shishaC2, S.shishaC3],
  legs: [
    "The route crosses the moraine above advanced base camp and climbs onto the glacier, roped, to Camp 1 in four to five hours.",
    "Above Camp 1 the route climbs snow slopes of 30 to 40 degrees onto the broad plateau of the north side, fixed where it steepens.",
    "The slopes above Camp 2 rise toward the summit ridge, with avalanche-prone ground after storms that is crossed early.",
  ],
  summit: {
    at: PT.shishapangma,
    m: 8027,
    paras: [
      "Away around midnight on oxygen, each climber with their Sherpa, up the snow slopes above Camp 3 to the <strong>summit ridge</strong>, which leads first to the central summit and then, along an exposed and corniced crest, to the main summit.",
      "The main summit of <strong>Shishapangma (8,027 m)</strong> — the only 8,000 m peak entirely in Tibet — looks south across the Langtang and Jugal Himal into Nepal, and north over the plateau.",
      "Back along the ridge and down to Camp 3, then on to Camp 2. Twelve to sixteen hours. Overnight at Camp 2.",
    ] as [string, string, string],
  },
  descendTo: 1,
  oxygenFrom: 1,
  settle: "The climbing Sherpas set off to fix the route onto the glacier toward Camp 1.",
};

const shishaApproachFromKyirong: ClimbDay[] = [
  day("Drive from Kyirong (2,700 m) to Gyirong County (4,100 m)", S.zongga, [
    "Up out of the Kyirong gorge onto the plateau, a short drive of two to three hours with a large height gain, to the county town of Gyirong.",
    "The afternoon walk climbs the hills above the town toward 4,500 m and comes back down — the first real acclimatisation on the plateau.",
    "<strong>Gyirong County (4,100 m)</strong> is a small town of guesthouses on the high plateau. Overnight at Gyirong County.",
  ]),
  day("Acclimatisation Day at Gyirong County (4,100 m)", S.zongga, [
    "A full day on the plateau before going higher. The morning walk climbs to about 4,700 m for the view south to Shishapangma and the Langtang Himal.",
    "The afternoon is rest and fluids. Nights at this height are cold and sleep can be broken at first, which is normal.",
    "Your leader checks everyone's saturation in the evening. Overnight at Gyirong County.",
  ]),
  day("Drive from Gyirong County (4,100 m) to Shishapangma Base Camp (5,000 m)", S.shishaCbc, [
    "East across the plateau past the turquoise lake of <strong>Peiku Tso</strong>, with Shishapangma rising directly ahead, then off the road onto a track to the Chinese base camp.",
    "Three to four hours. The north side of the mountain fills the view, broad and glaciated, with the summit ridge above.",
    "<strong>Shishapangma Base Camp (5,000 m)</strong> is a camp on the plateau where the yaks are loaded. Overnight at base camp.",
  ]),
  day("Acclimatisation Day at Shishapangma Base Camp (5,000 m)", S.shishaCbc, [
    "A rest and acclimatisation day while the yak herders arrive and the cargo is sorted into loads for advanced base camp.",
    "The morning walk climbs the hills above camp toward 5,400 m and comes back down, with the whole north side of Shishapangma and its glaciers in view across the plateau.",
    "Your leader checks everyone's saturation and resting pulse in the evening before the walk up, and anyone whose numbers are drifting stays an extra day. Overnight at base camp.",
  ]),
  day("Trek from Shishapangma Base Camp (5,000 m) to Advanced Base Camp (5,600 m)", S.shishaAbc, [
    "Up the valley with the yaks to the moraine below the north side of the mountain, a long day of six to seven hours on a gentle trail.",
    "<strong>Advanced Base Camp (5,600 m)</strong> is the expedition's base for the climb, with the glacier and the route to Camp 1 directly above.",
    "The crew has the camp standing; the evening is rest. Overnight at advanced base camp.",
  ]),
];

export const shishapangmaExpedition: Climb = {
  region: "Tibet Region",
  country: "tibet",
  price: 19500,
  difficulty: "extreme",
  maxAltitude: 8027,
  grade: "PD+ at extreme altitude",
  expedition: true,
  royalty: true,
  center: [85.6, 28.4],
  zoom: 9.5,
  content: {
    slug: "shishapangma-expedition",
    title: "Shishapangma Expedition",
    overview:
      "<p><strong>Shishapangma (8,027 m)</strong> is the fourteenth-highest mountain on earth and the only 8,000 m peak entirely in Tibet, rising above the plateau north of the Langtang. It was the last of the fourteen to be climbed, by a Chinese expedition in 1964, by the <strong>north side</strong> — the normal route today: three camps on glacier and snow slopes, and a summit ridge that reaches the central summit first and the main summit beyond it along an exposed, corniced crest.</p>" +
      "<p>The difference between the two summits matters, and this expedition aims for the main one. It is reached overland from Kathmandu via Kyirong, with the shortest approach of any 8,000 m peak — base camp is reached by road — and run with two rotations, a dedicated climbing Sherpa on the push, supplementary oxygen and reserve days, subject to the Chinese authorities opening the mountain to foreign teams in your season.</p>",
    highlights: [
      ["Summit Shishapangma (8,027 m)", "The only 8,000 m peak entirely in Tibet, by the north side to the main summit."],
      ["The Main Summit, Not the Central", "The expedition aims for the true top along the corniced ridge beyond the central summit."],
      ["The Shortest 8,000 m Approach", "Base camp is reached by road from Kathmandu in less than a week."],
      ["Peiku Tso and the Plateau", "The turquoise lake below the mountain, and Tibetan nomad country around it."],
      ["Oxygen and One Sherpa per Climber", "A stated oxygen allocation and a dedicated climbing Sherpa on the summit push."],
    ],
    sections: [
      TIBET_BEST_TIME(false),
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>The north side is <strong>moderate ground at extreme altitude</strong>: glacier to <strong>Camp 1 (6,300 m)</strong>, snow slopes to <strong>Camp 2 (6,900 m)</strong> and <strong>Camp 3 (7,400 m)</strong>, and a summit ridge. The traverse from the central summit to the main summit is the crux — exposed, corniced and slow, on fixed line where it can be fixed — and summit day takes twelve to sixteen hours with oxygen.</p>" +
          "<p>The slopes between Camp 2 and the summit ridge are prone to avalanche after heavy snow, and accidents there have closed the mountain in recent seasons. The team waits for the snow to settle rather than climb on loaded slopes.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for a <strong>previous 7,000 m summit</strong>, and ideally a previous 8,000 m peak, with experience on fixed lines, exposed ridges and oxygen.</p>" +
          "<p>Acclimatisation starts at Kyirong and Gyirong County on the plateau and continues at the Chinese base camp before advanced base camp at 5,600 m. Two rotations then sleep at Camp 1 and Camp 2 and touch Camp 3 before the summit push.</p>",
      },
      insuranceSection("8,100 m", "Helicopter rescue is not available on the Tibet side; evacuation is by the team and by road from base camp, so the policy must cover mountaineering at this height and repatriation from China."),
      KIT_8000,
    ],
    faqs: [
      FAQ_TIBET_OPEN,
      { question: "What is the difference between the central and main summits?", answer: "The central summit (about 8,008 m) is reached first along the summit ridge; the main summit (8,027 m) lies beyond it along an exposed, corniced crest. For many years most ascents stopped at the central summit. This expedition aims for the main summit, conditions permitting, and your leader decides on the day." },
      { question: "Is Shishapangma dangerous?", answer: "The slopes between Camp 2 and the summit ridge carry avalanche risk after heavy snow, and accidents there have closed the mountain in recent seasons. It is managed by waiting for the snow to settle and by a leader who will not commit the team to loaded slopes." },
      FAQ_TIBET_ROUTE,
      FAQ_TIBET_VISA,
      FAQ_OXYGEN_8000,
      FAQ_SUMMIT_BONUS,
      faqSherpa("One dedicated climbing Sherpa per climber on the summit push, with the team fixing the route beforehand."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      ...TIBET_INCLUSIONS,
      trekAccommodation: "Hotels and guesthouses in Kyirong and Gyirong County, and a lodge at Syabrubesi.",
      camping: "Full board at the Chinese base camp and advanced base camp with individual tents, a dining tent, kitchen, shower and toilet tents, yaks to advanced base camp, and high-altitude tents at Camps 1, 2 and 3.",
      permits: tibetPermits("Shishapangma"),
      sherpa: "One dedicated climbing Sherpa per climber on the summit push, with all their equipment, wages, oxygen and insurance.",
      oxygen: "Supplementary oxygen from Camp 2 on the summit push, with mask and regulator, for each climber and climbing Sherpa.",
      personalGear: true,
      extra: ["Satellite communication and solar power at advanced base camp.", "Cook teams and kitchen staff at base camp and advanced base camp."],
    },
    exclusions: TIBET_EXCLUSIONS,
    extraOxygenBottles: true,
    fixedDepartureDay: "friday",
    itineraryDescription:
      "A 43-day expedition on Shishapangma (8,027 m) from Tibet by the north side to the main summit, entering overland from Kathmandu, with two rotations from advanced base camp, oxygen and reserve days.",
    inExDescription:
      "Overland transport, Kathmandu hotel nights, guesthouses in Tibet, base camp and advanced base camp accommodation, all meals, the Chinese permits and group visa, an expedition leader, Tibetan liaison officer and a dedicated climbing Sherpa, oxygen, personal climbing hardware and the group climbing equipment are included, while international flights, Nepal visa, insurance, personal clothing, city meals, the summit bonus and tips are not.",
    bestTime: "Sep-Oct, Apr-May",
    meta: {
      title: "Shishapangma Expedition (8,027 m) – 43 Days",
      description:
        "Climb Shishapangma (8,027 m), the only 8,000 m peak entirely in Tibet, by the north side to the main summit. A 43-day expedition overland from Kathmandu with oxygen and a dedicated Sherpa.",
      keywords: "shishapangma expedition, shishapangma 8027m, climb shishapangma, shishapangma main summit, 8000m tibet expedition",
      tags: "Shishapangma, Tibet, 8000m Expedition",
    },
  },
  days: [
    ...tibetKathmandu("forty-three-day"),
    toSyabrubesi,
    toKyirong,
    kyirongRest,
    ...shishaApproachFromKyirong,
    ...expeditionBlock({
      ...shishaPlan,
      training: "The morning is on the ice near camp: fixed-line work in mitts, abseiling, moving on an exposed ridge, and the oxygen system drill.",
      rest1: 3,
      rest2: 2,
      waits: 3,
      reserves: 4,
    }),
    day("Descend from Advanced Base Camp (5,600 m) to Shishapangma Base Camp (5,000 m)", S.shishaCbc, [
      "Down the valley to the Chinese base camp with the yaks carrying the expedition loads, a long but gentle day.",
      "The plateau feels wide and calm after weeks below the mountain, and the vehicles are waiting at the end of the road. The yak herders are paid and thanked here, and head home across the plateau with their animals.",
      "A celebration with the whole crew in the evening. Around 5 hours. Overnight at base camp.",
    ]),
    day("Drive from Shishapangma Base Camp (5,000 m) to Kyirong (2,700 m)", S.kyirong, [
      "Back past Peiku Tso and Gyirong County and down into the Kyirong gorge, losing 2,300 m in a day.",
      "Forest, green fields and running water return as the road drops into the gorge, and the first trees after weeks on the plateau are a strange and welcome sight. The Tibetan guide handles the checkpoints on the way.",
      "Kyirong in the afternoon, with a hot shower, a proper meal and a bed with walls around it. Five to six hours. Overnight at Kyirong.",
    ]),
    tibetExitToKathmandu,
    kathmanduRecovery("Shishapangma", "Kathmandu office of the Tibetan agency"),
    tibetDeparture("Safe travels — Cho Oyu, a few hours' drive from Shishapangma across the plateau, is the 8,000 m peak most often climbed next."),
  ],
};

// ── Cho Oyu & Shishapangma ───────────────────────────────────────────────────

export const choOyuAndShishapangma: Climb = {
  region: "Tibet Region",
  country: "tibet",
  price: 38500,
  difficulty: "extreme",
  maxAltitude: 8188,
  grade: "PD+ at extreme altitude, twice",
  expedition: true,
  royalty: true,
  center: [86.2, 28.35],
  zoom: 8.5,
  content: {
    slug: "cho-oyu-and-shishapangma-expedition",
    title: "Cho Oyu & Shishapangma Expedition",
    overview:
      "<p>Two 8,000 m summits from one trip into Tibet. <strong>Cho Oyu (8,188 m)</strong> comes first, by its north-west face from an advanced base camp at 5,700 m, with the full two-rotation acclimatisation. Then the expedition drives west across the plateau to <strong>Shishapangma (8,027 m)</strong> and climbs it already acclimatised — one short rotation, the weather window, and the north-side route to the main summit along the corniced ridge.</p>" +
      "<p>It is the classic 8,000 m double, and the logic is the acclimatisation: a body that has stood on Cho Oyu needs only a short time to be ready for a mountain 160 m lower a few days' drive away. Sixty-two days from Kathmandu, with oxygen and a dedicated climbing Sherpa on both pushes, and reserve days on both mountains — subject to the Chinese authorities opening both peaks to foreign teams in your season.</p>",
    highlights: [
      ["Two 8,000 m Summits", "Cho Oyu (8,188 m) and Shishapangma (8,027 m) on one expedition."],
      ["One Acclimatisation for Both", "The second peak is climbed on the acclimatisation earned on the first."],
      ["The Main Summit of Shishapangma", "Along the corniced ridge beyond the central summit."],
      ["Across the Tibetan Plateau", "Overland from Kathmandu, and across the plateau between the two mountains."],
      ["Oxygen and One Sherpa per Climber", "On both summit pushes."],
    ],
    sections: [
      TIBET_BEST_TIME(false),
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Both normal routes are <strong>moderate ground at extreme altitude</strong>. Cho Oyu has a scree slope, a short ice cliff above Camp 1 and the yellow band below the summit plateau; Shishapangma has glacier and snow slopes and an exposed, corniced traverse from the central to the main summit.</p>" +
          "<p>The difficulty of the double is endurance: two summit days of twelve to sixteen hours within a few weeks, at the end of two months away. Recovery between the peaks is built in, and the leader decides on the second attempt on the evidence of the first.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for a <strong>previous 8,000 m summit</strong> or a strong 7,000 m record, and experience with fixed lines and oxygen.</p>" +
          "<p>Cho Oyu is climbed with the full acclimatisation — Kyirong, Tingri, base camp, two rotations to Camp 2 and Camp 3 — and Shishapangma with one short rotation to Camp 1 and Camp 2 before its summit push.</p>",
      },
      insuranceSection("8,200 m", "Helicopter rescue is not available on the Tibet side; evacuation is by the team and by road, so the policy must cover mountaineering at this height and repatriation from China."),
      KIT_8000,
    ],
    faqs: [
      FAQ_TIBET_OPEN,
      { question: "Why climb Cho Oyu first?", answer: "Because it is the more forgiving of the two and the better acclimatisation climb, with the full two-rotation programme. Shishapangma, a few days' drive away, is then climbed on that acclimatisation with only a short rotation." },
      { question: "What if I only summit one?", answer: "That is a common outcome on any double, and the second peak is never forced. If you decide after Cho Oyu that one 8,000 m summit is enough, you can leave the expedition early and return to Kathmandu with a member of the crew; the unused days are not refunded but we can arrange the travel." },
      { question: "Do we aim for Shishapangma's main summit?", answer: "Yes, conditions permitting. The central summit is reached first along the ridge; the main summit lies beyond it along an exposed, corniced crest, and your leader decides on the day." },
      FAQ_TIBET_VISA,
      FAQ_OXYGEN_8000,
      FAQ_SUMMIT_BONUS,
      faqSherpa("One dedicated climbing Sherpa per climber on both summit pushes."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      ...TIBET_INCLUSIONS,
      trekAccommodation: "Hotels and guesthouses in Kyirong and Tingri, and a lodge at Syabrubesi.",
      camping: "Full board at both base camps and advanced base camps with individual tents, a dining tent, kitchen, shower and toilet tents, yaks to both advanced base camps, and high-altitude tents at Camps 1, 2 and 3 on both mountains.",
      permits: "Climbing permits for Cho Oyu and Shishapangma from the China Tibet Mountaineering Association, the Tibet Travel Permit, and the Chinese group visa issued in Kathmandu.",
      sherpa: "One dedicated climbing Sherpa per climber on both summit pushes, with all their equipment, wages, oxygen and insurance.",
      oxygen: "Supplementary oxygen from Camp 2 on both summit pushes, with mask and regulator, for each climber and climbing Sherpa.",
      personalGear: true,
      extra: ["Satellite communication and solar power at both advanced base camps.", "Cook teams and kitchen staff throughout."],
    },
    exclusions: TIBET_EXCLUSIONS,
    extraOxygenBottles: true,
    fixedDepartureDay: "monday",
    itineraryDescription:
      "A 62-day double expedition to Cho Oyu (8,188 m) and Shishapangma (8,027 m) from Tibet, climbing the second peak on the acclimatisation from the first, with oxygen and reserve days on both.",
    inExDescription:
      "Overland transport, Kathmandu hotel nights, guesthouses in Tibet, base camp and advanced base camp accommodation on both mountains, all meals, the Chinese permits and group visa, an expedition leader, Tibetan liaison officer and a dedicated climbing Sherpa, oxygen, personal climbing hardware and the group climbing equipment are included, while international flights, Nepal visa, insurance, personal clothing, city meals, the summit bonus and tips are not.",
    bestTime: "Sep-Oct, Apr-May",
    meta: {
      title: "Cho Oyu & Shishapangma Expedition – 62 Days",
      description:
        "Climb Cho Oyu (8,188 m) and Shishapangma (8,027 m) on one Tibet expedition, the second on the first's acclimatisation. 62 days from Kathmandu with oxygen and a dedicated Sherpa.",
      keywords: "cho oyu and shishapangma expedition, 8000m double, two 8000m peaks, cho oyu shishapangma, tibet expedition",
      tags: "Cho Oyu, Shishapangma, Tibet, 8000m Expedition, Combined Climb",
    },
  },
  days: [
    ...choApproach("sixty-two-day"),
    ...expeditionBlock({ ...choPlan, rest1: 3, rest2: 2, waits: 3, reserves: 2 }),
    day("Descend from Advanced Base Camp (5,700 m) to Cho Oyu Base Camp (4,900 m)", S.choCbc, [
      "Down the Gyabrag glacier moraine in one day with the yaks, after the first of the two mountains.",
      "The air thickens with every hour; the plateau at base camp feels almost warm after weeks at advanced base camp.",
      "Half the expedition is done. The evening is rest and a long conversation about the second peak. Around 5 to 6 hours. Overnight at base camp.",
    ]),
    day("Drive from Cho Oyu Base Camp (4,900 m) to Shishapangma Base Camp (5,000 m)", S.shishaCbc, [
      "West across the plateau via Tingri and past the turquoise lake of <strong>Peiku Tso</strong>, with Shishapangma rising ahead for the last hours of the drive.",
      "Six to eight hours on the road, staying high on the plateau the whole way so the acclimatisation is kept.",
      "<strong>Shishapangma Base Camp (5,000 m)</strong> is a camp at the end of the track, where the second set of yaks is waiting. Overnight at base camp.",
    ]),
    day("Rest Day at Shishapangma Base Camp (5,000 m)", S.shishaCbc, [
      "A day of rest and recovery after Cho Oyu, at a height that keeps the acclimatisation without wearing the body down.",
      "The cargo is sorted into yak loads for advanced base camp, and the climbing Sherpas go ahead to prepare the camp and start fixing the route to Camp 1.",
      "Eat, drink and sleep: the second summit push is two weeks away and will need everything the first did. Overnight at base camp.",
    ]),
    shishaApproachFromKyirong[4], // to advanced base camp
    ...expeditionBlock({ ...shishaPlan, rotations: 1, rest1: 2, rest2: 0, waits: 2, reserves: 2 }),
    day("Descend from Advanced Base Camp (5,600 m) to Shishapangma Base Camp (5,000 m)", S.shishaCbc, [
      "Down the valley to the Chinese base camp with the yaks carrying the expedition loads, a long but gentle day at the end of two mountains.",
      "The vehicles are waiting at the end of the road; tomorrow is the drive off the plateau. The yak herders are paid and thanked here, and head home across the plateau with their animals.",
      "A celebration with the whole crew in the evening. Around 5 hours. Overnight at base camp.",
    ]),
    day("Drive from Shishapangma Base Camp (5,000 m) to Kyirong (2,700 m)", S.kyirong, [
      "Back past Peiku Tso and Gyirong County and down into the Kyirong gorge, losing 2,300 m in a day.",
      "Forest, green fields and running water return as the road drops into the gorge, for the first time in two months. The Tibetan guide handles the checkpoints on the way.",
      "Kyirong in the afternoon, with a hot shower, a proper meal and a bed with walls around it. Five to six hours. Overnight at Kyirong.",
    ]),
    tibetExitToKathmandu,
    kathmanduRecovery("Cho Oyu and Shishapangma", "Kathmandu office of the Tibetan agency"),
    tibetDeparture("Safe travels — after two 8,000 m summits, Manaslu and Everest are the expeditions climbers most often consider next."),
  ],
};

// ── Lakpa Ri ─────────────────────────────────────────────────────────────────

const LAKPA = { bc: S.everestAbc, peak: "Lakpa Ri", label: "Advanced Base Camp" };

export const lakpaRiExpedition: Climb = {
  region: "Tibet Region",
  country: "tibet",
  price: 12500,
  difficulty: "extreme",
  maxAltitude: 7045,
  grade: "PD+",
  expedition: true,
  royalty: true,
  center: [86.9, 28.1],
  zoom: 10,
  content: {
    slug: "lakpa-ri-expedition",
    title: "Lakpa Ri Expedition",
    overview:
      "<p><strong>Lakpa Ri (7,045 m)</strong> rises above the advanced base camp of the Everest north side, on the ridge east of the East Rongbuk glacier, and it is the most accessible 7,000 m summit in the Everest region. It was first climbed by Mallory's 1921 reconnaissance expedition, and it shares the whole of the Everest north approach: overland from Kathmandu to Tingri, the Rongbuk valley, and the yak trail up the East Rongbuk to an advanced base camp at 6,400 m.</p>" +
      "<p>From there the climb is short — a glacier and <strong>snow slopes to a summit ridge</strong> from a high camp at about 6,750 m — and the view is the north face of Everest, the North Col and the north-east ridge from directly across the glacier, with Makalu and Kangchenjunga to the east. It suits climbers with a 6,000 m peak behind them who want a first 7,000 m summit, or Everest hopefuls who want to see the north side first.</p>",
    highlights: [
      ["Summit Lakpa Ri (7,045 m)", "A first 7,000 m summit above the Everest north advanced base camp."],
      ["The North Face of Everest", "The North Col and north-east ridge from directly across the East Rongbuk glacier."],
      ["Mallory's 1921 Peak", "First climbed by the reconnaissance that found the way to the North Col."],
      ["The Everest North Approach", "Kyirong, Tingri, the Rongbuk valley and the yak trail to 6,400 m."],
      ["Shorter Than an 8,000 m Expedition", "Twenty-seven days, with a high camp and a reserve day."],
    ],
    sections: [
      TIBET_BEST_TIME(true),
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Lakpa Ri is graded around <strong>PD+</strong>. From advanced base camp the route crosses the glacier to a high camp at about 6,750 m, then climbs snow slopes of 30 to 40 degrees, crevassed in places and roped, to the summit ridge. Summit day is eight to ten hours from high camp and back to advanced base camp.</p>" +
          "<p>The difficulty is the altitude rather than the climbing: advanced base camp is at 6,400 m, and living there for a week is hard work for a body that has not been this high before.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for a <strong>previous 6,000 m summit</strong> — Island Peak, Mera, Lobuche East or Chulu West — and comfort with crampons, roped glacier travel and fixed lines.</p>" +
          "<p>The acclimatisation is the Everest north side's: Kyirong, Tingri, two nights at the Chinese base camp, the interim camp, and advanced base camp at 6,400 m with an acclimatisation climb before the move to high camp.</p>",
      },
      insuranceSection("7,500 m", "Helicopter rescue is not available on the Tibet side; evacuation is by the team and by road from base camp, so the policy must cover mountaineering at this height and repatriation from China."),
      KIT_EXPEDITION,
    ],
    faqs: [
      FAQ_TIBET_OPEN,
      { question: "Is Lakpa Ri a good first 7,000 m peak?", answer: "Yes. The climbing is moderate, the route is short from advanced base camp, and the approach acclimatises well. The challenge is living at 6,400 m for a week, not the technical ground." },
      { question: "Can I see the Everest route?", answer: "Better than from anywhere else. Lakpa Ri looks straight across the East Rongbuk glacier at the North Col, the north ridge and the north-east ridge to the summit — the whole Everest north route in one view." },
      FAQ_TIBET_ROUTE,
      FAQ_TIBET_VISA,
      { question: "Is oxygen used?", answer: "Not as standard. Most climbers summit Lakpa Ri without supplementary oxygen; bottles, masks and regulators can be added if you would like them." },
      FAQ_SUMMIT_BONUS,
      faqSherpa("One climbing Sherpa for every two climbers above advanced base camp."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      ...TIBET_INCLUSIONS,
      camping: "Full board at the Chinese base camp and advanced base camp with individual tents, a dining tent, kitchen, shower and toilet tents, yaks to advanced base camp, and tents at the high camp.",
      permits: tibetPermits("Lakpa Ri"),
      sherpa: "One climbing Sherpa for every two climbers above advanced base camp, with all their equipment, wages and insurance.",
      extra: ["Satellite communication and solar power at advanced base camp.", "Cook teams and kitchen staff at base camp and advanced base camp."],
    },
    exclusions: TIBET_EXCLUSIONS,
    extraOxygenBottles: true,
    gearRentalDays: 18,
    fixedDepartureDay: "thursday",
    itineraryDescription:
      "A 27-day expedition to Lakpa Ri (7,045 m) on the Everest north side, overland from Kathmandu to an advanced base camp at 6,400 m, with a high camp and a reserve day.",
    inExDescription:
      "Overland transport, Kathmandu hotel nights, guesthouses in Tibet, base camp and advanced base camp accommodation, all meals, the Chinese permits and group visa, an expedition leader, Tibetan liaison officer and climbing Sherpas, and the group climbing equipment are included, while international flights, Nepal visa, insurance, personal gear, oxygen, city meals, the summit bonus and tips are not.",
    bestTime: "Apr-May",
    meta: {
      title: "Lakpa Ri Expedition (7,045 m) – 27 Days",
      description:
        "Climb Lakpa Ri (7,045 m) above the Everest north advanced base camp in Tibet, a first 7,000 m summit facing the North Col. 27 days overland from Kathmandu.",
      keywords: "lakpa ri expedition, lakpa ri 7045m, lhakpa ri climbing, everest north side, first 7000m peak, tibet expedition",
      tags: "Lakpa Ri, Everest North, Tibet, 7000m Expedition",
    },
  },
  days: [
    ...everestNorthExpedition.days.slice(0, 13).map((d) =>
      d.html.includes("fifty-day") ? { ...d, html: d.html.replace("fifty-day", "twenty-seven-day") } : d,
    ), // Kathmandu to advanced base camp
    settleIn(LAKPA, "The climbing Sherpas go ahead to find the line across the glacier to the high camp."),
    puja(LAKPA),
    trainingDay(LAKPA, "The morning is on the glacier near camp: roped travel, crevasse rescue basics, and ascending and abseiling a fixed line."),
    day("Acclimatisation Climb Toward Lakpa Ri High Camp and Return to Advanced Base Camp (6,400 m)", S.everestAbc, [
      "Climb high, sleep low. The team crosses the glacier on the line the Sherpas have marked and climbs toward the high camp, touching about 6,700 m and carrying personal kit for later.",
      "The view back across the East Rongbuk glacier to the North Col and the north face of Everest is the best on the whole north side.",
      "Back down to advanced base camp to sleep. Around 6 hours. Overnight at advanced base camp.",
    ], { elevation: 6700, pin: PT.lakpaHc }),
    day("Rest Day at Advanced Base Camp (6,400 m)", S.everestAbc, [
      "A rest day at 6,400 m before the move to high camp. Eating and drinking are hard work at this height, and the cook team works hard to make them possible.",
      "Your leader checks the forecast and the team's saturation readings, and sets the plan for the next two days.",
      "Kit is packed for high camp in the afternoon. Overnight at advanced base camp.",
    ]),
    day("Climb from Advanced Base Camp (6,400 m) to Lakpa Ri High Camp (6,750 m)", S.lakpaHc, [
      "Back across the glacier to <strong>Lakpa Ri High Camp (6,750 m)</strong>, roped, in three to four hours with a light pack.",
      "The camp sits on the glacier below the summit ridge, small and cold, with Everest's north-east ridge across the valley.",
      "Melt snow, drink, eat what you can, and an early night; the start is around two. Overnight at high camp.",
    ]),
    day("Summit Lakpa Ri (7,045 m) and Descend to Advanced Base Camp (6,400 m)", S.everestAbc, [
      "Away around two, roped and in crampons, up snow slopes of 30 to 40 degrees with crevasses to step around, onto the <strong>summit ridge</strong>.",
      "The summit of <strong>Lakpa Ri (7,045 m)</strong> looks straight at the north face of Everest, the North Col and the north-east ridge, with Makalu and Kangchenjunga to the east and the Tibetan plateau to the north.",
      "Back down to high camp, where the crew has packed up, and on across the glacier to advanced base camp. Eight to ten hours. Overnight at advanced base camp.",
    ], { elevation: 7045, pin: PT.lakpa }),
    ...reserveDays(LAKPA, 2),
    everestNorthExpedition.days.at(-6)!, // advanced base camp to base camp
    everestNorthExpedition.days.at(-5)!, // base camp to Tingri
    everestNorthExpedition.days.at(-4)!, // Tingri to Kyirong
    tibetExitToKathmandu,
    tibetDeparture("Safe travels — Everest's north side, which you looked at from the summit, is the obvious next step for Lakpa Ri climbers."),
  ],
};
