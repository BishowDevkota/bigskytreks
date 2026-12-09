/**
 * The Karakoram 8,000 m peaks: K2, Broad Peak, Gasherbrum I and Gasherbrum II.
 *
 * All four start and end in Islamabad and share the Baltoro approach — Skardu,
 * Askole, Paiju, Urdukas and Concordia — which is written once here. The
 * expedition is organised through a licensed Pakistani operator, as Pakistan
 * requires, with our leader and climbing Sherpas travelling from Nepal.
 */
import { p, type Climb, type ClimbDay } from "../types";
import {
  FAQ_COMMS, FAQ_COMPANY, FAQ_OXYGEN_8000, FAQ_SUMMIT_BONUS, KIT_8000, day, expeditionBlock, faqSherpa,
  insuranceSection, stop, type Faq, type Section, type Stop,
} from "./kit";

const PT = {
  islamabad: { lng: 73.0479, lat: 33.6844 },
  islamabadAirport: { lng: 72.8250, lat: 33.5490 },
  skardu: { lng: 75.6333, lat: 35.2971 },
  askole: { lng: 75.8153, lat: 35.6806 },
  jhola: { lng: 75.9700, lat: 35.7333 }, // approx
  paiju: { lng: 76.0833, lat: 35.7167 }, // approx
  urdukas: { lng: 76.2833, lat: 35.7333 }, // approx
  goro2: { lng: 76.4100, lat: 35.7400 }, // approx
  concordia: { lng: 76.5139, lat: 35.7444 },
  k2Bc: { lng: 76.5097, lat: 35.8250 }, // approx
  k2C1: { lng: 76.5281, lat: 35.8506 }, // approx
  k2C2: { lng: 76.5269, lat: 35.8597 }, // approx
  k2C3: { lng: 76.5239, lat: 35.8667 }, // approx
  k2C4: { lng: 76.5181, lat: 35.8742 }, // approx
  k2: { lng: 76.5133, lat: 35.8808 },
  bpBc: { lng: 76.5378, lat: 35.7944 }, // approx
  bpC1: { lng: 76.5489, lat: 35.8000 }, // approx
  bpC2: { lng: 76.5558, lat: 35.8039 }, // approx
  bpC3: { lng: 76.5617, lat: 35.8072 }, // approx
  bp: { lng: 76.5681, lat: 35.8106 },
  gBc: { lng: 76.6339, lat: 35.7131 }, // approx
  gC1: { lng: 76.6531, lat: 35.7225 }, // approx
  gC2: { lng: 76.6650, lat: 35.7356 }, // approx
  g2C3: { lng: 76.6597, lat: 35.7469 }, // approx
  g2: { lng: 76.6533, lat: 35.7578 },
  g1C3: { lng: 76.6831, lat: 35.7286 }, // approx
  g1: { lng: 76.6964, lat: 35.7244 },
};

const ISB: Stop = stop("Islamabad", 540, PT.islamabad, "Pakistan's capital, at the foot of the Margalla Hills, where the expedition begins and ends.");

const S = {
  skardu: stop("Skardu", 2230, PT.skardu, "The capital of Baltistan, on the Indus below the Karakoram, where the expedition is finalised."),
  askole: stop("Askole", 3000, PT.askole, "The last village in the Braldu valley, where the road ends and the Baltoro trek begins."),
  jhola: stop("Jhola", 3200, PT.jhola, "A camp in the Braldu valley below the snout of the Biafo glacier."),
  paiju: stop("Paiju", 3450, PT.paiju, "A camp in a grove of trees at the snout of the Baltoro glacier."),
  urdukas: stop("Urdukas", 4000, PT.urdukas, "A camp on grassy terraces above the Baltoro glacier, facing the Trango and Cathedral towers."),
  goro2: stop("Goro II", 4300, PT.goro2, "A camp on the middle of the Baltoro glacier, facing Masherbrum."),
  concordia: stop("Concordia", 4600, PT.concordia, "The confluence of the Baltoro and Godwin-Austen glaciers, with K2, Broad Peak and the Gasherbrums around it."),
  k2Bc: stop("K2 Base Camp", 5000, PT.k2Bc, "The expedition base camp on the Godwin-Austen glacier, below the south face of K2."),
  k2C1: stop("Camp 1", 6050, PT.k2C1, "A camp on the Abruzzi Spur, on small platforms above advanced base camp."),
  k2C2: stop("Camp 2", 6700, PT.k2C2, "A camp on the spur just above House's Chimney, on narrow, exposed ledges."),
  k2C3: stop("Camp 3", 7200, PT.k2C3, "A camp above the Black Pyramid, on snow at the top of the spur."),
  k2C4: stop("Camp 4", 7800, PT.k2C4, "The top camp, on the Shoulder below the Bottleneck."),
  bpBc: stop("Broad Peak Base Camp", 4850, PT.bpBc, "The expedition base camp on the moraine of the Godwin-Austen glacier, below the west face of Broad Peak."),
  bpC1: stop("Camp 1", 5700, PT.bpC1, "A camp on a snow rib on the west face, above the lower couloir."),
  bpC2: stop("Camp 2", 6400, PT.bpC2, "A camp on a snow shoulder in the middle of the west face."),
  bpC3: stop("Camp 3", 7000, PT.bpC3, "The top camp, on the upper west face below the col."),
  gBc: stop("Gasherbrum Base Camp", 5100, PT.gBc, "The shared base camp for Gasherbrum I and II, on the moraine of the Abruzzi glacier."),
  gC1: stop("Camp 1", 5900, PT.gC1, "A camp at the top of the Gasherbrum icefall, on the South Gasherbrum glacier."),
  gC2: stop("Camp 2", 6400, PT.gC2, "A camp in the Gasherbrum cwm, the snow basin between Gasherbrum I and II."),
  g2C3: stop("Camp 3", 7000, PT.g2C3, "The top camp on Gasherbrum II, on the south-west ridge below the summit pyramid."),
  g1C3: stop("Camp 3", 7100, PT.g1C3, "The top camp on Gasherbrum I, above the Japanese Couloir."),
};

// ── Shared ───────────────────────────────────────────────────────────────────

const KARAKORAM_BEST_TIME: Section = {
  heading: "Best Time to Climb",
  content:
    "<p><strong>June to August</strong> is the Karakoram climbing season. The Karakoram lies beyond the reach of the monsoon, and summer brings its most settled weather, with summit windows most often in the second half of July and early August.</p>" +
    "<p>Weather on the Baltoro can still change quickly, storms can last several days, and the Skardu flight is weather-dependent at both ends of the trip. The reserve days and the Karakoram Highway as a road alternative exist for that reason.</p>",
};

const karakoramPermits = (peak: string) =>
  `Expedition permit and royalty for ${peak} issued by the Gilgit-Baltistan authorities, the Central Karakoram National Park fee, and the liaison officer's allowance and equipment where the permit requires one.`;

const KARAKORAM_INCLUSIONS = {
  airportTransfer: true,
  airportCity: "Islamabad",
  flights: ["Return flights between Islamabad and Skardu, weather permitting, with road transport on the Karakoram Highway as the alternative."],
  transport: ["Private vehicles in Islamabad and Skardu, jeeps between Skardu and Askole, and porter transport of expedition cargo to base camp and back."],
  cityAccommodation: ["Three nights of accommodation in Islamabad and three in Skardu, with breakfast."],
  trekAccommodation: "Tented camps on the Baltoro approach and the walk out, with a cook team.",
  guide: "Expedition leader and the liaison arrangements required by the Pakistani authorities, with all their equipment, wages and insurance.",
  garbage: "Environmental deposit and waste-management fees for the Central Karakoram National Park.",
};

const KARAKORAM_EXCLUSIONS = {
  visa: "Pakistan visa fees — we provide the letter of invitation and permit documents the expedition visa needs.",
  cityMeals: "Lunch and dinner in Islamabad and Skardu.",
};

const FAQ_PAKISTAN_OPERATOR: Faq = {
  question: "Who runs the expedition in Pakistan?",
  answer:
    "The expedition is organised through a licensed Pakistani tour operator, as is standard for expeditions in Pakistan, which holds the permit and provides the liaison arrangements, porters and logistics in Baltistan. Your expedition leader and climbing Sherpas travel from Nepal, and Big Sky Treks is your point of contact throughout.",
};

const FAQ_PAKISTAN_VISA: Faq = {
  question: "What visa do I need for Pakistan?",
  answer:
    "A Pakistani visa for the expedition, applied for after the permit is issued and supported by our letter of invitation. Requirements change and vary by nationality, so we send the current documents and guidance as soon as you book.",
};

const FAQ_BALTORO: Faq = {
  question: "How long is the walk to base camp?",
  answer:
    "Seven days from Askole, the last village, up the Braldu valley and the Baltoro glacier through Jhola, Paiju, Urdukas and Goro II to Concordia, and on to base camp — with a rest day at Paiju. Porters carry the expedition loads, and the walk is one of the great approaches in the mountains.",
};

const pakistanArrival = (planWord: string): ClimbDay[] => [
  day("Arrival in Pakistan – Islamabad (540 m)", ISB, [
    "You land at <strong>Islamabad International Airport</strong>, where our representative meets you in the arrivals hall and drives you to your hotel in the city.",
    "Rest is the only item on today's schedule. Most climbers arrive with two or three duffels of equipment; lay everything out tonight, because tomorrow it is inspected item by item.",
    "Your expedition leader, who has travelled from Nepal with the climbing Sherpas, calls at the hotel in the evening to introduce themselves and set the plan. Overnight in Islamabad.",
  ], { pin: PT.islamabadAirport }),
  day("Islamabad (540 m) – Expedition Briefing, Permits and Equipment Inspection", ISB, [
    `A full working day. Your leader takes the ${planWord} plan apart stage by stage — the flight to Skardu, the Baltoro approach, base camp, the rotations, the summit window and the reserve days.`,
    "The formal briefing for the expedition permit takes place with the liaison arrangements confirmed, and the <strong>equipment inspection</strong> goes item by item: boots, crampons, harness, ascender, belay device, down suit, mitts, goggles and headlamps.",
    "There is nowhere to buy climbing equipment beyond Skardu, so anything missing is found today. Overnight in Islamabad.",
  ]),
];

const BALTORO_IN: ClimbDay[] = [
  day("Fly from Islamabad (540 m) to Skardu (2,230 m)", S.skardu, [
    "The flight to Skardu is one of the most spectacular in the world, threading up the Indus past Nanga Parbat with the Karakoram ahead. It flies only in clear weather; if it is cancelled, the team drives the Karakoram Highway instead over two days, and the itinerary absorbs it.",
    "<strong>Skardu (2,230 m)</strong> is the capital of Baltistan, a green oasis on the Indus surrounded by desert mountains.",
    "The afternoon is free to rest and walk to the old fort above the town. Overnight in Skardu.",
  ]),
  day("Skardu (2,230 m) – Final Preparations", S.skardu, [
    "A working day in Skardu. The expedition loads are weighed and divided into porter loads of 25 kg, the porters are registered, and the last fresh food is bought in the bazaar.",
    "Your leader checks the permit paperwork with the liaison arrangements and the national park office, and the climbing Sherpas sort the high-altitude equipment.",
    "The evening is the last in a bed with a roof for the best part of two months. Overnight in Skardu.",
  ]),
  day("Drive from Skardu (2,230 m) to Askole (3,000 m)", S.askole, [
    "A long jeep drive up the Shigar valley and into the gorge of the Braldu, on a road cut into cliffs above the river and washed out in places most seasons.",
    "Seven to eight hours, through Balti villages of apricot orchards and stone houses, with the walls of the valley closing in.",
    "<strong>Askole (3,000 m)</strong> is the last village and the start of the trek. Overnight in camp at Askole.",
  ]),
  day("Trek from Askole (3,000 m) to Jhola (3,200 m)", S.jhola, [
    "The trek begins: east up the Braldu valley on a dusty trail, past the snout of the <strong>Biafo glacier</strong> and across the Dumordo river on a bridge.",
    "It is hot, dry country at this height, with the porters' caravan strung out for a kilometre along the trail.",
    "<strong>Jhola (3,200 m)</strong> is a camp in the valley. Around 6 to 7 hours. Overnight in camp.",
  ]),
  day("Trek from Jhola (3,200 m) to Paiju (3,450 m)", S.paiju, [
    "Up the Braldu with the first views of the Trango and Cathedral towers ahead and, on a clear day, the summit of K2 far up the valley.",
    "<strong>Paiju (3,450 m)</strong> sits in a grove of trees at the snout of the <strong>Baltoro glacier</strong>, the last trees on the approach.",
    "Around 6 to 7 hours. Overnight in camp at Paiju.",
  ]),
  day("Rest and Acclimatisation Day at Paiju (3,450 m)", S.paiju, [
    "A rest day at Paiju, for acclimatisation and for the porters, who bake bread and slaughter a goat for the days on the glacier ahead.",
    "A short walk up the hillside above camp gives a view up the Baltoro, the river of ice you will follow for the next four days.",
    "Your leader takes the first saturation readings of the expedition this evening. Overnight in camp at Paiju.",
  ]),
  day("Trek from Paiju (3,450 m) to Urdukas (4,000 m)", S.urdukas, [
    "Onto the <strong>Baltoro glacier</strong> at last, crossing its rubble-covered snout and following the south side, with the Trango Towers, the Cathedral and Uli Biaho rising sheer across the ice.",
    "It is rough, up-and-down walking on moraine, with meltwater streams to cross.",
    "<strong>Urdukas (4,000 m)</strong> is a camp on grassy terraces above the glacier, facing the towers. Around 7 hours. Overnight in camp.",
  ]),
  day("Trek from Urdukas (4,000 m) to Goro II (4,300 m)", S.goro2, [
    "Out into the middle of the Baltoro on a trail between ice pinnacles and moraine ridges, with <strong>Masherbrum</strong> rising to the south and the Gasherbrums appearing ahead.",
    "The glacier is huge and the distances deceptive; the camp never seems to get closer until suddenly it is there.",
    "<strong>Goro II (4,300 m)</strong> is a camp on the ice. Around 6 to 7 hours. Overnight in camp.",
  ]),
  day("Trek from Goro II (4,300 m) to Concordia (4,600 m)", S.concordia, [
    "The last stretch up the Baltoro to <strong>Concordia</strong>, the confluence of the Baltoro and Godwin-Austen glaciers and one of the great places in the mountains.",
    "From here <strong>K2</strong> stands alone at the head of the Godwin-Austen glacier, with Broad Peak, the Gasherbrums, Chogolisa and Mitre Peak around the confluence.",
    "Around 5 to 6 hours. Overnight in camp at Concordia.",
  ]),
];

const baltoroOut = (bc: Stop, bcName: string): ClimbDay[] => [
  day(`Trek from ${bcName} (${bc.m.toLocaleString("en-US")} m) to Goro II (4,300 m)`, S.goro2, [
    "Camp comes down and the expedition starts the long walk out, past Concordia for a last look back at the mountains, and down the Baltoro.",
    "The porters set a fast pace with lighter loads, now that the food and fuel have been used, and the team covers two stages of the walk in one long day. The Baltoro is quieter going down, with the giants behind you and the towers ahead.",
    "<strong>Goro II (4,300 m)</strong> by evening. Around 8 hours. Overnight in camp.",
  ]),
  day("Trek from Goro II (4,300 m) to Paiju (3,450 m)", S.paiju, [
    "Down the Baltoro past Urdukas, with the Trango Towers on the right now, to the snout of the glacier and the trees of <strong>Paiju</strong>.",
    "A long day on rough moraine and meltwater streams, and then the first green after weeks of ice and rock — grass, wild roses and the trees of the Paiju grove, with the sound of birds again.",
    "Around 8 to 9 hours. Overnight in camp at Paiju.",
  ]),
  day("Trek from Paiju (3,450 m) to Askole (3,000 m)", S.askole, [
    "The last day on foot: down the Braldu valley past Jhola and the snout of the Biafo glacier, a long, hot day on a dusty trail, with the porters keen to reach their villages.",
    "The evening at Askole is the traditional thank-you to the porters, many of whom have carried loads for the expedition since the first day.",
    "Around 9 to 10 hours. Overnight in camp at Askole.",
  ]),
  day("Drive from Askole (3,000 m) to Skardu (2,230 m)", S.skardu, [
    "Down the Braldu gorge and the Shigar valley by jeep, through the apricot orchards of Balti villages, to <strong>Skardu</strong>.",
    "Seven to eight hours on a rough road cut into the gorge, with stops in the Balti villages for tea, and a hotel bed and a long shower at the end of it.",
    "The evening is the farewell for the porters' sirdar and the local crew. Overnight in Skardu.",
  ]),
  day("Fly from Skardu (2,230 m) to Islamabad (540 m)", ISB, [
    "The morning flight down the Indus past Nanga Parbat to Islamabad, weather permitting; if it is cancelled, the team drives the Karakoram Highway over two days and the spare day at the end absorbs it.",
    "The afternoon in Islamabad is free: a long shower, a proper meal, and the strange experience of being at 540 m after two months above 3,000.",
    "Overnight in Islamabad.",
  ]),
  day("Islamabad (540 m) – Debrief and Summit Certificate", ISB, [
    "A spare day in Islamabad, which exists for the Skardu flight and because nobody should fly home the morning after coming off the Karakoram.",
    "The formal side is completed today: the expedition debrief with the authorities, and the summit certificate issued on the evidence of the photographs and the leader's report.",
    "The rest of the day is yours, and the team meets for a farewell dinner. Overnight in Islamabad.",
  ]),
  {
    title: "Departure from Pakistan",
    elevation: "540 m",
    accommodation: "Islamabad International Airport",
    placeDescription: "Pakistan's main international airport and the departure point at the end of the expedition.",
    ...PT.islamabadAirport,
    html: p(
      "The expedition ends today. Depending on your flight time there may be a last morning in Islamabad — the Faisal Mosque, the Margalla Hills, or the bazaar in Rawalpindi.",
      "Our representative collects you from the hotel and drives you to Islamabad International Airport around three hours before departure.",
      "Safe travels. The climbing Sherpas return to Nepal with the expedition equipment, and we hope to see you in the Himalaya next.",
    ),
  },
];

// ── K2 ───────────────────────────────────────────────────────────────────────

const K2X = { bc: S.k2Bc, peak: "K2" };

export const k2Expedition: Climb = {
  region: "Karakoram",
  country: "pakistan",
  price: 48000,
  difficulty: "extreme",
  maxAltitude: 8611,
  grade: "D at extreme altitude",
  expedition: true,
  royalty: true,
  center: [76.3, 35.75],
  zoom: 8.5,
  content: {
    slug: "k2-expedition",
    title: "K2 Expedition",
    overview:
      "<p><strong>K2 (8,611 m)</strong> is the second-highest mountain on earth and, by common consent, the hardest of the fourteen 8,000 m peaks — the Savage Mountain, at the head of the Baltoro in the Karakoram of Pakistan. It was first climbed in 1954 by an Italian expedition by the <strong>Abruzzi Spur</strong>, still the normal route: House's Chimney, the Black Pyramid, the Shoulder, and the <strong>Bottleneck</strong> couloir beneath a hanging serac before the summit snowfield.</p>" +
      "<p>The expedition walks in from Askole up the <strong>Baltoro glacier</strong> past the Trango Towers and Concordia — one of the great approaches in the mountains — and is run with a dedicated climbing Sherpa for each climber, a stated oxygen allocation, two acclimatisation rotations and six reserve days. It is only for climbers with several 8,000 m summits behind them, including Everest or another 8,000 m peak climbed in hard conditions.</p>",
    highlights: [
      ["Summit K2 (8,611 m)", "The second-highest and hardest of the fourteen 8,000 m peaks, by the Abruzzi Spur."],
      ["The Baltoro Glacier and Concordia", "A week's walk past the Trango Towers to the greatest mountain amphitheatre on earth."],
      ["House's Chimney and the Black Pyramid", "The technical rock and mixed ground of the Abruzzi Spur."],
      ["The Bottleneck", "The couloir beneath the hanging serac at 8,200 m, climbed in the dark on fixed line."],
      ["One Sherpa per Climber", "A dedicated climbing Sherpa, a stated oxygen allocation and six reserve days."],
    ],
    sections: [
      KARAKORAM_BEST_TIME,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>The Abruzzi Spur is <strong>technical climbing at extreme altitude</strong>. From advanced base camp the route climbs mixed ground to <strong>Camp 1 (6,050 m)</strong>, the rock of <strong>House's Chimney</strong> to <strong>Camp 2 (6,700 m)</strong>, the steep, loose <strong>Black Pyramid</strong> to <strong>Camp 3 (7,200 m)</strong>, and snow to <strong>Camp 4 (7,800 m)</strong> on the Shoulder. Summit day climbs the <strong>Bottleneck</strong> couloir and traverses beneath the serac before the summit slopes — sixteen to twenty hours with oxygen.</p>" +
          "<p>Rockfall on the spur, avalanche risk on the Shoulder after snow, the serac above the Bottleneck and the weather are the serious hazards, and the leader's authority to turn the team round is absolute.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for <strong>several previous 8,000 m summits</strong>, including at least one technically demanding one, and strong experience on mixed rock and ice at altitude, fixed lines, abseils and oxygen systems.</p>" +
          "<p>The Baltoro walk acclimatises gradually to 5,000 m, and two rotations sleep at Camp 1 and Camp 2 and touch Camp 3 before the summit push, which sleeps at every camp on the spur.</p>",
      },
      insuranceSection("8,611 m", "Helicopter rescue in the Karakoram is provided by the Pakistani military, is limited by altitude and weather, and requires a payment guarantee arranged in advance through the operator."),
      KIT_8000,
    ],
    faqs: [
      { question: "Why is K2 considered the hardest 8,000 m peak?", answer: "Because its normal route is steep, technical and exposed from bottom to top — rock in House's Chimney and on the Black Pyramid, avalanche-prone snow on the Shoulder, and the Bottleneck beneath a serac at 8,200 m — at an altitude only 240 m below Everest, in weather that can trap teams high for days." },
      { question: "What experience do I need?", answer: "Several previous 8,000 m summits, including at least one in demanding conditions, and real skill on mixed ground at altitude. We do not accept K2 as a second 8,000 m peak." },
      FAQ_BALTORO,
      FAQ_PAKISTAN_OPERATOR,
      FAQ_PAKISTAN_VISA,
      FAQ_OXYGEN_8000,
      FAQ_SUMMIT_BONUS,
      faqSherpa("One dedicated climbing Sherpa per climber on the summit push, with the team fixing the spur alongside the other expeditions."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      ...KARAKORAM_INCLUSIONS,
      camping: "Full board at base camp with individual tents, a dining tent, kitchen, shower and toilet tents, and high-altitude tents at Camps 1 to 4.",
      permits: karakoramPermits("K2"),
      sherpa: "One dedicated climbing Sherpa per climber on the summit push, with all their equipment, wages, oxygen and insurance.",
      oxygen: "Supplementary oxygen from Camp 3 on the summit push, with mask and regulator, for each climber and climbing Sherpa.",
      personalGear: true,
      extra: ["Satellite communication and solar power at base camp.", "Base camp cook team and kitchen staff for the expedition."],
    },
    exclusions: KARAKORAM_EXCLUSIONS,
    extraOxygenBottles: true,
    fixedDepartureDay: "sunday",
    itineraryDescription:
      "A 55-day summer expedition on K2 (8,611 m) by the Abruzzi Spur, from Islamabad and up the Baltoro glacier, with two rotations, oxygen, a dedicated Sherpa and six reserve days.",
    inExDescription:
      "Skardu flights, road and jeep transport, Islamabad and Skardu hotel nights, camps on the Baltoro and at base camp, all meals, the permit, royalty and park fees, an expedition leader, liaison arrangements and a dedicated climbing Sherpa, oxygen, personal climbing hardware and the group climbing equipment are included, while international flights, the Pakistan visa, insurance, personal clothing, city meals, the summit bonus and tips are not.",
    bestTime: "Jun-Aug",
    meta: {
      title: "K2 Expedition (8,611 m) – 55 Days",
      description:
        "Climb K2 (8,611 m), the second-highest mountain, by the Abruzzi Spur from the Baltoro glacier. A 55-day summer expedition with oxygen, a dedicated Sherpa and six reserve days.",
      keywords: "k2 expedition, k2 8611m, climb k2, k2 abruzzi spur, karakoram expedition, baltoro glacier",
      tags: "K2, Karakoram, Pakistan, 8000m Expedition, Baltoro",
    },
  },
  days: [
    ...pakistanArrival("fifty-five-day"),
    ...BALTORO_IN,
    day("Trek from Concordia (4,600 m) to K2 Base Camp (5,000 m)", S.k2Bc, [
      "North up the <strong>Godwin-Austen glacier</strong> from Concordia, with K2 filling the head of the valley the whole way and Broad Peak's base camp passed on the right.",
      "Past the <strong>Gilkey Memorial</strong>, a cairn hung with plates for climbers who died on K2, on a rock spur above base camp.",
      "<strong>K2 Base Camp (5,000 m)</strong> stands on the glacier below the south face. Around 5 hours. Overnight at base camp.",
    ]),
    ...expeditionBlock({
      x: K2X,
      camps: [S.k2C1, S.k2C2, S.k2C3, S.k2C4],
      legs: [
        "The route crosses the glacier from base camp to advanced base camp at about 5,300 m below the Abruzzi Spur, then climbs mixed snow and rock on fixed line to Camp 1 in six to eight hours.",
        "Above Camp 1 the spur steepens to rock and ice, ending in House's Chimney — a 30 m crack climbed on fixed rope and ladders — just below Camp 2.",
        "The Black Pyramid above Camp 2 is steep, loose mixed ground climbed on fixed line for many hours, with rockfall the constant hazard.",
        "Above Camp 3 the route follows snow slopes onto the Shoulder, avalanche-prone after snowfall and crossed only when the snow has settled.",
      ],
      summit: {
        at: PT.k2,
        m: 8611,
        paras: [
          "Away around ten at night on oxygen, each climber with their Sherpa, up the <strong>Bottleneck</strong> couloir on fixed line and along the traverse beneath the hanging serac — the most dangerous hour on the mountain, climbed as quickly as safety allows.",
          "Above the traverse, snow slopes lead to the summit of <strong>K2 (8,611 m)</strong>, with Broad Peak and the Gasherbrums below, Concordia far down the glacier, and the Karakoram running away in every direction.",
          "The descent of the Bottleneck and the traverse demands total concentration, back to Camp 4 on the Shoulder. Sixteen to twenty hours. Overnight at Camp 4.",
        ],
      },
      descendTo: 3,
      descentVia: 1,
      oxygenFrom: 2,
      settle: "The climbing Sherpas begin work on the lower spur with the other teams, sharing the fixing of the route.",
      training: "The morning is on the ice near camp: fixed-line work in mitts on steep ground, abseiling, passing knots, and the oxygen system drill.",
      rest1: 4,
      rest2: 4,
      waits: 5,
      reserves: 6,
    }),
    ...baltoroOut(S.k2Bc, "K2 Base Camp"),
  ],
};

// ── Broad Peak ───────────────────────────────────────────────────────────────

const BPX = { bc: S.bpBc, peak: "Broad Peak" };

export const broadPeakExpedition: Climb = {
  region: "Karakoram",
  country: "pakistan",
  price: 18500,
  difficulty: "extreme",
  maxAltitude: 8051,
  grade: "PD+ at extreme altitude",
  expedition: true,
  royalty: true,
  center: [76.3, 35.75],
  zoom: 8.5,
  content: {
    slug: "broad-peak-expedition",
    title: "Broad Peak Expedition",
    overview:
      "<p><strong>Broad Peak (8,051 m)</strong> stands beside K2 above Concordia, its long summit ridge forming the broad crest that gives it its name. It was first climbed in 1957 by an Austrian team — Hermann Buhl, Kurt Diemberger, Marcus Schmuck and Fritz Wintersteller — without oxygen or porters above base camp, by the <strong>west face</strong>, still the normal route: three camps on snow and ice to a col at about 7,800 m, then the summit ridge past the fore-summit to the main summit.</p>" +
      "<p>It is one of the more approachable 8,000 m peaks technically, and many climbers attempt it without supplementary oxygen. The expedition walks in up the Baltoro from Askole past the Trango Towers to Concordia, and is run with two acclimatisation rotations, climbing Sherpas and reserve days, with oxygen available as an add-on.</p>",
    highlights: [
      ["Summit Broad Peak (8,051 m)", "The 8,000 m peak beside K2, by the west face first climbed in 1957."],
      ["K2 Across the Glacier", "The view of K2 from base camp and the summit ridge is the best in the Karakoram."],
      ["The Baltoro Glacier and Concordia", "A week's walk past the Trango Towers to the confluence below the giants."],
      ["The True Summit Beyond the Fore-Summit", "A long summit ridge to the main top, past the 8,030 m fore-summit."],
      ["Oxygen Optional", "Climbed by many without supplementary oxygen, with bottles available as an add-on."],
    ],
    sections: [
      KARAKORAM_BEST_TIME,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>The west face is <strong>moderate ground at extreme altitude</strong>: a couloir and snow ribs to <strong>Camp 1 (5,700 m)</strong>, snow slopes to <strong>Camp 2 (6,400 m)</strong> and <strong>Camp 3 (7,000 m)</strong>, then the climb to the col at about 7,800 m and the summit ridge. The ridge passes the <strong>fore-summit (about 8,030 m)</strong>, where many parties have turned back believing they were on top, before the main summit — fourteen to eighteen hours from Camp 3.</p>" +
          "<p>The length of summit day and the distance along the ridge are the real difficulty, with serac and avalanche hazard on the lower face.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for a <strong>previous 7,000 m summit</strong>, ideally a previous 8,000 m peak, and experience with fixed lines and long days at altitude. Climbers intending to go without oxygen should have done so at 7,000 m or above before.</p>" +
          "<p>The Baltoro walk acclimatises gradually, and two rotations sleep at Camp 1 and Camp 2 and touch Camp 3 before the summit push.</p>",
      },
      insuranceSection("8,100 m", "Helicopter rescue in the Karakoram is provided by the Pakistani military, is limited by altitude and weather, and requires a payment guarantee arranged in advance through the operator."),
      KIT_8000,
    ],
    faqs: [
      { question: "What is the fore-summit?", answer: "A point of about 8,030 m on the summit ridge, reached first after the col. The main summit, 8,051 m, lies farther along the ridge. Many climbers over the years have stopped at the fore-summit; we aim for the main summit, conditions permitting." },
      { question: "Is oxygen used on Broad Peak?", answer: "Not as standard — many climbers attempt Broad Peak without supplementary oxygen. Bottles, masks and regulators can be added as an add-on, and the Sherpa team carries a reserve for emergencies." },
      FAQ_BALTORO,
      FAQ_PAKISTAN_OPERATOR,
      FAQ_PAKISTAN_VISA,
      { question: "Can I combine Broad Peak with K2?", answer: "Climbers sometimes use Broad Peak as acclimatisation before K2 in the same season, as the base camps are close. It makes a very long expedition and is quoted to order." },
      FAQ_SUMMIT_BONUS,
      faqSherpa("One climbing Sherpa for every two climbers on the mountain and one per climber on the summit push."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      ...KARAKORAM_INCLUSIONS,
      camping: "Full board at base camp with individual tents, a dining tent, kitchen, shower and toilet tents, and high-altitude tents at Camps 1, 2 and 3.",
      permits: karakoramPermits("Broad Peak"),
      sherpa: "One climbing Sherpa for every two climbers on the mountain and one per climber on the summit push, with all their equipment, wages and insurance.",
      extra: ["Satellite communication and solar power at base camp.", "Base camp cook team and kitchen staff for the expedition."],
    },
    exclusions: KARAKORAM_EXCLUSIONS,
    extraOxygenBottles: true,
    gearRentalDays: 30,
    fixedDepartureDay: "tuesday",
    itineraryDescription:
      "A 46-day summer expedition on Broad Peak (8,051 m) by the west face, from Islamabad and up the Baltoro glacier, with two rotations and reserve days.",
    inExDescription:
      "Skardu flights, road and jeep transport, Islamabad and Skardu hotel nights, camps on the Baltoro and at base camp, all meals, the permit, royalty and park fees, an expedition leader, liaison arrangements and climbing Sherpas, and the group climbing equipment are included, while international flights, the Pakistan visa, insurance, personal gear, oxygen, city meals, the summit bonus and tips are not.",
    bestTime: "Jun-Aug",
    meta: {
      title: "Broad Peak Expedition (8,051 m) – 46 Days",
      description:
        "Climb Broad Peak (8,051 m) beside K2 by the west face, from the Baltoro glacier and Concordia. A 46-day summer expedition with two rotations, climbing Sherpas and reserve days.",
      keywords: "broad peak expedition, broad peak 8051m, climb broad peak, karakoram 8000m, baltoro glacier, concordia",
      tags: "Broad Peak, Karakoram, Pakistan, 8000m Expedition, Baltoro",
    },
  },
  days: [
    ...pakistanArrival("forty-six-day"),
    ...BALTORO_IN,
    day("Trek from Concordia (4,600 m) to Broad Peak Base Camp (4,850 m)", S.bpBc, [
      "A short walk up the <strong>Godwin-Austen glacier</strong> from Concordia, with K2 ahead and the great west face of Broad Peak rising on the right.",
      "Two to three hours on moraine, and the first afternoon in the camp that will be home for a month.",
      "<strong>Broad Peak Base Camp (4,850 m)</strong> sits on the moraine below the face, with K2's south face across the glacier. Overnight at base camp.",
    ]),
    ...expeditionBlock({
      x: BPX,
      camps: [S.bpC1, S.bpC2, S.bpC3],
      legs: [
        "The route crosses the moraine to the foot of the west face and climbs a couloir and snow ribs on fixed line to Camp 1 in five to six hours.",
        "Above Camp 1 the route climbs snow slopes and a rock band on fixed line toward the shoulder of Camp 2.",
        "The upper face above Camp 2 is long snow slopes of 30 to 40 degrees, with serac hazard to the side of the line.",
      ],
      summit: {
        at: PT.bp,
        m: 8051,
        paras: [
          "Away around midnight from Camp 3, up the snow slopes to the col at about 7,800 m and onto the <strong>summit ridge</strong>, past rock steps to the fore-summit at about 8,030 m.",
          "Beyond the fore-summit the ridge dips and rises again to the main summit of <strong>Broad Peak (8,051 m)</strong>, with K2 directly across the glacier to the north-west — the finest view of it anywhere.",
          "The long walk back along the ridge and down to Camp 3. Fourteen to eighteen hours. Overnight at Camp 3.",
        ],
      },
      descendTo: 2,
      settle: "The climbing Sherpas begin fixing the lower couloir with the other teams on the face.",
      training: "The morning is on the ice near camp: fixed-line work in mitts, abseiling, and crevasse rescue.",
      rest1: 3,
      rest2: 2,
      waits: 3,
      reserves: 4,
    }),
    ...baltoroOut(S.bpBc, "Broad Peak Base Camp"),
  ],
};

// ── Gasherbrum I and II ──────────────────────────────────────────────────────

const toGasherbrumBc = (planWord: string): ClimbDay[] => [
  ...pakistanArrival(planWord),
  ...BALTORO_IN,
  day("Trek from Concordia (4,600 m) to Gasherbrum Base Camp (5,100 m)", S.gBc, [
    "East from Concordia up the <strong>Abruzzi glacier</strong>, a long day on moraine and ice with the Gasherbrum group rising ahead and Chogolisa to the south.",
    "The glacier is broad and the walking rough; the base camp is not visible until the last hour.",
    "<strong>Gasherbrum Base Camp (5,100 m)</strong> is the shared base for Gasherbrum I and II, on the moraine below the icefall. Around 7 to 8 hours. Overnight at base camp.",
  ]),
];

const G_LEG1 = "The route leaves base camp in the dark and climbs the Gasherbrum icefall — crevasses, seracs and snow bridges on a line the Sherpas mark and fix — to Camp 1 on the South Gasherbrum glacier, in six to eight hours.";
const G_LEG2 = "Above Camp 1 the route follows the glacier into the Gasherbrum cwm, the snow basin between the two peaks, roped across the crevasses.";

export const gasherbrumIIExpedition: Climb = {
  region: "Karakoram",
  country: "pakistan",
  price: 18500,
  difficulty: "extreme",
  maxAltitude: 8035,
  grade: "PD+ at extreme altitude",
  expedition: true,
  royalty: true,
  center: [76.35, 35.73],
  zoom: 8.5,
  content: {
    slug: "gasherbrum-ii-expedition",
    title: "Gasherbrum II Expedition",
    overview:
      "<p><strong>Gasherbrum II (8,035 m)</strong> is the thirteenth-highest mountain on earth and one of the most approachable of the fourteen 8,000 m peaks, at the head of the Baltoro glacier in the Karakoram. It was first climbed in 1956 by an Austrian expedition by the <strong>south-west ridge</strong>, the normal route today: the Gasherbrum icefall to Camp 1, the cwm to Camp 2, the ridge to Camp 3, and a summit pyramid of snow above it.</p>" +
      "<p>The expedition walks in from Askole up the Baltoro past the Trango Towers and Concordia to the shared Gasherbrum base camp on the Abruzzi glacier, and is run with two acclimatisation rotations, climbing Sherpas and reserve days, with oxygen available as an add-on. It is a sound first 8,000 m peak in the Karakoram for climbers with a 7,000 m summit behind them.</p>",
    highlights: [
      ["Summit Gasherbrum II (8,035 m)", "One of the most approachable 8,000 m peaks, by the south-west ridge first climbed in 1956."],
      ["The Gasherbrum Icefall and Cwm", "Through the icefall into the hidden snow basin between Gasherbrum I and II."],
      ["The Baltoro Glacier and Concordia", "A week's walk past the Trango Towers to the head of the Baltoro."],
      ["A First Karakoram 8,000 m Peak", "Moderate technical ground and a well-established route."],
      ["Oxygen Optional", "Climbed by many without supplementary oxygen, with bottles available as an add-on."],
    ],
    sections: [
      KARAKORAM_BEST_TIME,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>The south-west ridge is <strong>moderate ground at extreme altitude</strong>. The <strong>Gasherbrum icefall</strong> to <strong>Camp 1 (5,900 m)</strong> is the most objectively hazardous section, crossed early and fast; the cwm to <strong>Camp 2 (6,400 m)</strong> is crevassed glacier; and the ridge to <strong>Camp 3 (7,000 m)</strong> is snow and broken rock on fixed line. Summit day climbs the summit pyramid in twelve to fifteen hours.</p>" +
          "<p>Avalanche risk on the slopes above Camp 2 after heavy snow is the other main hazard, and the team waits for settled snow.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for a <strong>previous 7,000 m summit</strong> and experience with crampons, fixed lines, abseils and crevasse rescue. Climbers intending to go without oxygen should have done so at 7,000 m or above before.</p>" +
          "<p>The Baltoro walk acclimatises gradually, and two rotations sleep at Camp 1 and Camp 2 and touch Camp 3 before the summit push.</p>",
      },
      insuranceSection("8,100 m", "Helicopter rescue in the Karakoram is provided by the Pakistani military, is limited by altitude and weather, and requires a payment guarantee arranged in advance through the operator."),
      KIT_8000,
    ],
    faqs: [
      { question: "Is Gasherbrum II a good first 8,000 m peak?", answer: "In the Karakoram, yes. The route is well established and moderate technically, and with Cho Oyu and Manaslu it is one of the 8,000 m peaks most often chosen as a first." },
      { question: "How dangerous is the Gasherbrum icefall?", answer: "It is the most objectively hazardous part of the route, a moving glacier of crevasses and seracs. It is crossed in the cold hours before dawn, as few times as the rotation plan allows, on a line marked and fixed by the Sherpa team." },
      FAQ_BALTORO,
      FAQ_PAKISTAN_OPERATOR,
      FAQ_PAKISTAN_VISA,
      { question: "Is oxygen used?", answer: "Not as standard — many climbers attempt Gasherbrum II without supplementary oxygen. Bottles, masks and regulators can be added as an add-on, and the Sherpa team carries a reserve for emergencies." },
      FAQ_SUMMIT_BONUS,
      faqSherpa("One climbing Sherpa for every two climbers on the mountain and one per climber on the summit push."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      ...KARAKORAM_INCLUSIONS,
      camping: "Full board at base camp with individual tents, a dining tent, kitchen, shower and toilet tents, and high-altitude tents at Camps 1, 2 and 3.",
      permits: karakoramPermits("Gasherbrum II"),
      sherpa: "One climbing Sherpa for every two climbers on the mountain and one per climber on the summit push, with all their equipment, wages and insurance.",
      extra: ["Satellite communication and solar power at base camp.", "Base camp cook team and kitchen staff for the expedition."],
    },
    exclusions: KARAKORAM_EXCLUSIONS,
    extraOxygenBottles: true,
    gearRentalDays: 30,
    fixedDepartureDay: "thursday",
    itineraryDescription:
      "A 47-day summer expedition on Gasherbrum II (8,035 m) by the south-west ridge, from Islamabad and up the Baltoro glacier, with two rotations and reserve days.",
    inExDescription:
      "Skardu flights, road and jeep transport, Islamabad and Skardu hotel nights, camps on the Baltoro and at base camp, all meals, the permit, royalty and park fees, an expedition leader, liaison arrangements and climbing Sherpas, and the group climbing equipment are included, while international flights, the Pakistan visa, insurance, personal gear, oxygen, city meals, the summit bonus and tips are not.",
    bestTime: "Jun-Aug",
    meta: {
      title: "Gasherbrum II Expedition (8,035 m) – 47 Days",
      description:
        "Climb Gasherbrum II (8,035 m), one of the most approachable 8,000 m peaks, by the south-west ridge from the Baltoro glacier. A 47-day summer expedition with two rotations and Sherpas.",
      keywords: "gasherbrum ii expedition, gasherbrum 2 8035m, climb gasherbrum ii, karakoram 8000m, first 8000m peak pakistan",
      tags: "Gasherbrum II, Karakoram, Pakistan, 8000m Expedition, Baltoro",
    },
  },
  days: [
    ...toGasherbrumBc("forty-seven-day"),
    ...expeditionBlock({
      x: { bc: S.gBc, peak: "Gasherbrum II", label: "Gasherbrum Base Camp" },
      camps: [S.gC1, S.gC2, S.g2C3],
      legs: [G_LEG1, G_LEG2, "The south-west ridge above Camp 2 is snow and broken rock on fixed line, climbed to the camp below the summit pyramid."],
      summit: {
        at: PT.g2,
        m: 8035,
        paras: [
          "Away around midnight from Camp 3, up the snow of the <strong>summit pyramid</strong> with a long traverse beneath the final slopes, roped and on fixed line where it is steep.",
          "The summit of <strong>Gasherbrum II (8,035 m)</strong> looks across to Gasherbrum I and Broad Peak, with K2 beyond and the Baltoro far below.",
          "Back down the pyramid to Camp 3, and on down the ridge. Twelve to fifteen hours. Overnight at Camp 3.",
        ],
      },
      descendTo: 2,
      descentVia: 1,
      settle: "The climbing Sherpas begin finding and fixing the line through the Gasherbrum icefall with the other teams.",
      training: "The morning is on the ice near camp: ladder and crevasse crossings, fixed-line work in mitts, abseiling and crevasse rescue.",
      rest1: 3,
      rest2: 2,
      waits: 3,
      reserves: 4,
    }),
    ...baltoroOut(S.gBc, "Gasherbrum Base Camp"),
  ],
};

export const gasherbrumIExpedition: Climb = {
  region: "Karakoram",
  country: "pakistan",
  price: 22500,
  difficulty: "extreme",
  maxAltitude: 8080,
  grade: "AD at extreme altitude",
  expedition: true,
  royalty: true,
  center: [76.35, 35.73],
  zoom: 8.5,
  content: {
    slug: "gasherbrum-i-expedition",
    title: "Gasherbrum I Expedition",
    overview:
      "<p><strong>Gasherbrum I (8,080 m)</strong> — also called Hidden Peak, because it cannot be seen from the Baltoro until you are almost beneath it — is the eleventh-highest mountain on earth and the highest of the Gasherbrum group. It was first climbed in 1958 by an American expedition, and its normal route today climbs the Gasherbrum icefall and cwm shared with Gasherbrum II and then the <strong>Japanese Couloir</strong>, a steep snow and ice gully to the upper face and the summit.</p>" +
      "<p>It is harder and less frequently climbed than its neighbour: the couloir is steeper and more exposed, the top camp is small, and summit day is long. The expedition walks in up the Baltoro past the Trango Towers and Concordia to the shared Gasherbrum base camp, and is run with two rotations, a dedicated climbing Sherpa on the push, oxygen and reserve days.</p>",
    highlights: [
      ["Summit Gasherbrum I (8,080 m)", "Hidden Peak, the highest of the Gasherbrums, by the Japanese Couloir."],
      ["The Japanese Couloir", "A steep snow and ice gully on fixed line to the upper face."],
      ["The Gasherbrum Icefall and Cwm", "The approach shared with Gasherbrum II, into the hidden basin between the two."],
      ["The Baltoro Glacier and Concordia", "A week's walk past the Trango Towers to the head of the Baltoro."],
      ["Oxygen and One Sherpa per Climber", "A stated oxygen allocation and a dedicated climbing Sherpa on the summit push."],
    ],
    sections: [
      KARAKORAM_BEST_TIME,
      {
        heading: "Climb Difficulty & Technical Grade",
        content:
          "<p>Gasherbrum I is <strong>steeper and more technical</strong> than Gasherbrum II. The icefall to <strong>Camp 1 (5,900 m)</strong> and the cwm to <strong>Camp 2 (6,400 m)</strong> are shared ground; above Camp 2 the <strong>Japanese Couloir</strong> climbs snow and ice of 40 to 50 degrees on fixed line to <strong>Camp 3 (7,100 m)</strong>, and the upper face continues on snow and rock to the summit. Summit day takes fourteen to eighteen hours with oxygen.</p>" +
          "<p>The couloir is exposed to wind and to spindrift after snow, the top camp is small and sheltered only by its position, and the descent of the couloir tired is the most demanding part of the climb.</p>",
      },
      {
        heading: "Training, Experience & Acclimatisation",
        content:
          "<p>We ask for a <strong>previous 8,000 m summit</strong>, or a strong 7,000 m record on technical ground, with experience on steep snow and ice at altitude, fixed lines, abseils and oxygen.</p>" +
          "<p>The Baltoro walk acclimatises gradually, and two rotations sleep at Camp 1 and Camp 2 and touch Camp 3 at the top of the couloir before the summit push.</p>",
      },
      insuranceSection("8,100 m", "Helicopter rescue in the Karakoram is provided by the Pakistani military, is limited by altitude and weather, and requires a payment guarantee arranged in advance through the operator."),
      KIT_8000,
    ],
    faqs: [
      { question: "Why is it called Hidden Peak?", answer: "Because it is hidden behind its neighbours from the Baltoro glacier and the approach, and cannot be seen until you are close below it. The name was given by the 19th-century surveyor Martin Conway." },
      { question: "How does it compare with Gasherbrum II?", answer: "It is 45 m higher and noticeably harder. The two share the icefall and the cwm, but above Camp 2 Gasherbrum I climbs the steep Japanese Couloir, where Gasherbrum II follows a more moderate ridge." },
      FAQ_BALTORO,
      FAQ_PAKISTAN_OPERATOR,
      FAQ_PAKISTAN_VISA,
      FAQ_OXYGEN_8000,
      FAQ_SUMMIT_BONUS,
      faqSherpa("One dedicated climbing Sherpa per climber on the summit push, with the team fixing the couloir beforehand."),
      FAQ_COMMS,
      FAQ_COMPANY,
    ],
    inclusions: {
      ...KARAKORAM_INCLUSIONS,
      camping: "Full board at base camp with individual tents, a dining tent, kitchen, shower and toilet tents, and high-altitude tents at Camps 1, 2 and 3.",
      permits: karakoramPermits("Gasherbrum I"),
      sherpa: "One dedicated climbing Sherpa per climber on the summit push, with all their equipment, wages, oxygen and insurance.",
      oxygen: "Supplementary oxygen from Camp 3 on the summit push, with mask and regulator, for each climber and climbing Sherpa.",
      personalGear: true,
      extra: ["Satellite communication and solar power at base camp.", "Base camp cook team and kitchen staff for the expedition."],
    },
    exclusions: KARAKORAM_EXCLUSIONS,
    extraOxygenBottles: true,
    fixedDepartureDay: "friday",
    itineraryDescription:
      "A 47-day summer expedition on Gasherbrum I (8,080 m) by the Japanese Couloir, from Islamabad and up the Baltoro glacier, with two rotations, oxygen and reserve days.",
    inExDescription:
      "Skardu flights, road and jeep transport, Islamabad and Skardu hotel nights, camps on the Baltoro and at base camp, all meals, the permit, royalty and park fees, an expedition leader, liaison arrangements and a dedicated climbing Sherpa, oxygen, personal climbing hardware and the group climbing equipment are included, while international flights, the Pakistan visa, insurance, personal clothing, city meals, the summit bonus and tips are not.",
    bestTime: "Jun-Aug",
    meta: {
      title: "Gasherbrum I Expedition (8,080 m) – 47 Days",
      description:
        "Climb Gasherbrum I (Hidden Peak, 8,080 m) by the Japanese Couloir from the Baltoro glacier. A 47-day summer expedition with two rotations, oxygen and a dedicated Sherpa.",
      keywords: "gasherbrum i expedition, hidden peak expedition, gasherbrum 1 8080m, japanese couloir, karakoram 8000m",
      tags: "Gasherbrum I, Hidden Peak, Karakoram, Pakistan, 8000m Expedition",
    },
  },
  days: [
    ...toGasherbrumBc("forty-seven-day"),
    ...expeditionBlock({
      x: { bc: S.gBc, peak: "Gasherbrum I", label: "Gasherbrum Base Camp" },
      camps: [S.gC1, S.gC2, S.g1C3],
      legs: [G_LEG1, G_LEG2, "Above Camp 2 the Japanese Couloir climbs snow and ice of 40 to 50 degrees on fixed line to a small camp at its top."],
      summit: {
        at: PT.g1,
        m: 8080,
        paras: [
          "Away around midnight on oxygen, each climber with their Sherpa, up the <strong>upper face</strong> above the Japanese Couloir — snow slopes and rock steps on fixed line — toward the summit ridge.",
          "The summit of <strong>Gasherbrum I (8,080 m)</strong> looks down on Gasherbrum II and across to Broad Peak and K2, with the Siachen glacier running away to the east.",
          "The descent of the upper face back to Camp 3 demands care on tired legs. Fourteen to eighteen hours. Overnight at Camp 3.",
        ],
      },
      descendTo: 2,
      descentVia: 1,
      oxygenFrom: 2,
      settle: "The climbing Sherpas begin finding and fixing the line through the Gasherbrum icefall with the other teams.",
      training: "The morning is on the ice near camp: ladder and crevasse crossings, fixed-line work in mitts on steep ground, abseiling, and the oxygen system drill.",
      rest1: 3,
      rest2: 2,
      waits: 3,
      reserves: 4,
    }),
    ...baltoroOut(S.gBc, "Gasherbrum Base Camp"),
  ],
};
