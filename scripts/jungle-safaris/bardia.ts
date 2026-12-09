/**
 * Bardia jungle safaris from Kathmandu and Pokhara: 2, 3 and 4 nights at a
 * jungle lodge in Thakurdwara, the village at the park gate.
 *
 * From Kathmandu the trip flies to Nepalgunj (about an hour) and drives the
 * last 76 km: by road the whole way is 560 km. From Pokhara it drives, 460 km
 * each way; Buddha Air's Pokhara–Nepalgunj flight runs only three days a week,
 * so it is offered in the FAQ rather than built in.
 *
 * Facts checked 2026-11-12: the 2026 tiger census (Bardia 112, down from 125
 * in 2022), Bardia keeping its jeep routes open in the 2026 monsoon, the
 * August 2025 closure after rain damaged the tracks, the crocodile breeding
 * centre (1986) and Tharu museum at the headquarters, and the Karnali rafting
 * from the Chisapani bridge.
 */
import type { PackageDay, TourPackage } from "../tour-packages/types";
import { chitwanSlug } from "./chitwan";
import { BARDIA, BARDIA_FEE_NPR, BARDIA_GALLERY, KATHMANDU, NEPALGUNJ, NPR_PER_USD, PHOTO, POKHARA, galleryLedBy, priceBands } from "./places";
import type { Origin } from "./chitwan";

export const BARDIA_REGION = { name: "Jungle Safari in Bardia Nepal", slug: "jungle-safari-in-bardia-nepal" };

type Nights = 2 | 3 | 4;

const FROM = {
  kathmandu: { city: "Kathmandu", stop: KATHMANDU },
  pokhara: { city: "Pokhara", stop: POKHARA },
};

const DEPARTS: Record<Origin, Record<Nights, string>> = {
  kathmandu: { 2: "tuesday", 3: "sunday", 4: "friday" },
  pokhara: { 2: "monday", 3: "thursday", 4: "saturday" },
};

const HERO: Record<Origin, Record<Nights, string>> = {
  kathmandu: { 2: PHOTO.tiger, 3: PHOTO.elephants, 4: PHOTO.rhino },
  pokhara: { 2: PHOTO.stags, 3: PHOTO.deer, 4: PHOTO.mahouts },
};

const at = (s: { name: string; elevation: number }) => `${s.name} (${s.elevation.toLocaleString("en-US")} m)`;
const STAY = "Jungle lodge in Thakurdwara, Bardia";
const ROAD = "(460 km, 11–12 Hours)";

// ── Days ────────────────────────────────────────────────────────────────────

export const flyIn: PackageDay = {
  title: `Fly from ${at(KATHMANDU)} to ${at(NEPALGUNJ)} and Drive to ${at(BARDIA)}`,
  ends: BARDIA,
  stay: STAY,
  paras: [
    "Your driver collects you from your hotel in Kathmandu for the domestic terminal and the morning flight west to <strong>Nepalgunj</strong>, about an hour. Sit on the right-hand side of the plane for the Himalaya along the northern horizon, from Ganesh Himal and the Annapurnas to Dhaulagiri. Nepalgunj is a busy, hot border town a few kilometres from India and the gateway to Nepal's far west; in December and January, morning fog on the plains can hold flights for an hour or two.",
    "A driver meets you at the airport for the road to Bardia, about 75 km and two to two and a half hours: north to Kohalpur, west along the <strong>East–West Highway</strong> through the farmland of Banke and Bardia, and finally down a country road to <strong>Thakurdwara</strong>, the village beside the park headquarters where the lodges are. Lunch is at the lodge, where your naturalist guide goes through the plan for the coming days.",
    "In the afternoon you walk to the park headquarters nearby: the <strong>crocodile breeding centre</strong>, set up in 1986 to raise mugger crocodiles and the rare gharial for release into the rivers, and the small <strong>Tharu museum</strong> beside it. Then wander back through the <strong>Tharu village</strong> around Thakurdwara, among mud-walled houses, rice fields and grain stores, as the sun goes down. Overnight in Bardia.",
  ],
};

export const driveIn: PackageDay = {
  title: `Drive from ${at(POKHARA)} to ${at(BARDIA)} ${ROAD}`,
  ends: BARDIA,
  stay: STAY,
  paras: [
    "A long day on the road, so we leave Lakeside at about 6 am with a packed breakfast. The <strong>Siddhartha Highway</strong> winds south through the hills of Syangja, crosses the Kali Gandaki at Ramdi and passes below the old hill town of Tansen before dropping out of the hills at <strong>Butwal</strong>, about 160 km and five to six hours from Pokhara, where we stop for lunch.",
    "From Butwal the <strong>East–West Highway</strong> runs west along the foot of the hills for about 300 km, through forest and farmland, past Lamahi, the turn-off for Ghorahi in the Dang valley, and on to Kohalpur, where the road to Nepalgunj branches south. The last stretch leaves the highway for a country road to <strong>Thakurdwara</strong>, the village beside the park headquarters, and you reach the lodge in the early evening.",
    "Dinner is at the lodge, where your naturalist guide goes through the plan for the coming days and the rules for the park. On the road we stop every couple of hours for tea and a stretch; take a travel-sickness tablet if winding roads bother you. Overnight in Bardia.",
  ],
};

export const jeepDay: PackageDay = {
  title: "Full-Day Jeep Safari in Bardia National Park",
  ends: BARDIA,
  stay: STAY,
  paras: [
    "After an early breakfast you set off into the park by jeep with your naturalist guide and a packed lunch for a full day in <strong>Bardia National Park</strong>. The tracks run through tall sal forest and open grasslands, known here as phantas, where herds of spotted deer graze and the guides scan the edges for the pugmarks and scrapes of tigers.",
    "The heart of the day is spent on the banks of the <strong>Geruwa</strong>, the eastern channel of the Karnali River, which forms the park's western boundary. Tigers come down to the water to drink and cool off, especially in the hot months, and with the jeep parked you wait quietly at a lookout over the river, watching the far bank and the sandbanks where mugger crocodiles and gharials bask. Lunch is a picnic by the river.",
    "The afternoon drive back through the forest is often the best time for wild elephants, rhinos and the park's birds, among them hornbills and peafowl. You leave the park before dusk, when it closes, and return to the lodge for dinner. Overnight in Bardia.",
  ],
};

export const walkDay: PackageDay = {
  title: "Full-Day Walking Safari in Bardia National Park",
  ends: BARDIA,
  stay: STAY,
  paras: [
    "Bardia is one of the few parks in Asia where you can look for tigers on foot. After breakfast you walk into the park with <strong>two licensed guides</strong>, as is the practice here, and a packed lunch, following forest trails and dry riverbeds and crossing the grasslands at a quiet, steady pace.",
    "On foot you notice what a jeep drives past: fresh pugmarks in the sand, claw marks on tree trunks, and the alarm calls of deer and langur monkeys that give away a predator. Much of the day is spent sitting quietly at viewpoints over the Geruwa and its side channels, watching for tigers coming down to drink, while your guides read the signs and decide where to wait. Rhinos and wild elephants may cross your path, and the guides keep you at a safe distance.",
    "The pace is easy and the ground flat, but it is a long day in the heat, so bring plenty of water, a hat and clothes in neutral colours. You are back at the lodge before dusk for a shower and dinner. Overnight in Bardia.",
  ],
};

export const raftDay: PackageDay = {
  title: "Karnali River Float Trip in Bardia – Dolphins, Gharials and Crocodiles",
  ends: BARDIA,
  stay: STAY,
  paras: [
    "After breakfast you drive about an hour north to <strong>Chisapani</strong>, where the Karnali, Nepal's longest river, leaves the hills under the long bridge of the East–West Highway. Here you board an inflatable raft with your guides for a gentle float downstream along the edge of the park. There is no white water on this stretch, so you can sit back and watch the banks.",
    "The Karnali is one of the last homes in Nepal of the <strong>Gangetic river dolphin</strong>, a nearly blind, grey-pink dolphin that surfaces briefly to breathe; sightings are possible but never certain. Gharials and mugger crocodiles bask on the sandbanks, and fish eagles, ospreys, kingfishers and cormorants work the river. With luck, a tiger, elephant or rhino comes down to the water's edge.",
    "Lunch is a picnic on a sandbank. The float ends downstream in the afternoon, where your vehicle meets you for the drive back to Thakurdwara. Overnight in Bardia.",
  ],
};

const flyOut: PackageDay = {
  title: `Drive from ${at(BARDIA)} to Nepalgunj and Fly to ${at(KATHMANDU)}`,
  ends: KATHMANDU,
  stay: null,
  paras: [
    "Early risers can join a last <strong>bird walk</strong> along the edge of the park at dawn, when the forest is at its loudest with hornbills, woodpeckers, parakeets and the many kinds of kingfisher. After breakfast you say goodbye to your guide and drive back to Nepalgunj, about two to two and a half hours.",
    "The afternoon flight to Kathmandu takes about an hour; sit on the left-hand side this time for the mountains. Your driver meets you at the domestic terminal and takes you to your hotel, where the safari ends. Domestic flights in Nepal are often delayed, by winter fog on the plains or by cloud in the monsoon, so we recommend not booking an international flight home on the same day.",
  ],
};

const driveOut: PackageDay = {
  title: `Drive from ${at(BARDIA)} to ${at(POKHARA)} ${ROAD}`,
  ends: POKHARA,
  stay: null,
  paras: [
    "An early start for the long drive back: you leave Thakurdwara at about 6 am with a packed breakfast. The road retraces the way you came, east along the East–West Highway past Kohalpur and Lamahi to <strong>Butwal</strong>, where we stop for lunch, then north into the hills on the Siddhartha Highway.",
    "The afternoon is spent climbing through the hills past Tansen and over the Kali Gandaki to Syangja, with tea stops every couple of hours, and you reach Lakeside in the evening, where the safari ends. If you would rather break the journey, we can add a night in Butwal or at Lumbini, the birthplace of the Buddha, about an hour from Butwal; ask us when you book.",
  ],
};

function days(o: Origin, nights: Nights): PackageDay[] {
  const inPark = [jeepDay, walkDay, raftDay].slice(0, nights - 1);
  return o === "kathmandu" ? [flyIn, ...inPark, flyOut] : [driveIn, ...inPark, driveOut];
}

// ── Prices ──────────────────────────────────────────────────────────────────

const FEE = BARDIA_FEE_NPR / NPR_PER_USD;
const COST = { jeep: 50, raft: 60, hq: 2, flights: 400, guideDay: 25, lodge: 35 };

function costing(o: Origin, nights: Nights) {
  const parkDays = nights - 1; // jeep, walk and river days; the headquarters visit needs no day permit
  const perPerson =
    (o === "kathmandu" ? COST.flights + COST.hq : 0) + COST.jeep + (nights === 4 ? COST.raft : 0) + parkDays * FEE;
  // One naturalist every day, a second on the walking day.
  const group = COST.guideDay * (nights + 1) + (nights >= 3 ? COST.guideDay : 0);
  // Kathmandu: airport transfers at both ends. Pokhara: the road trip, plus the vehicle and driver waiting each night.
  const vehicle: [number, number, number, number] =
    o === "kathmandu"
      ? [170, 210, 260, 400]
      : ([420, 520, 640, 950] as const).map((v, i) => v + nights * [30, 40, 50, 70][i]) as [number, number, number, number];
  return { vehicle, perPerson, nights, lodge: COST.lodge, group };
}

// ── Copy ────────────────────────────────────────────────────────────────────

const nightsWord = (n: number) => `${n} nights`;
export const bardiaSlug = (o: Origin, nights: number) => `bardia-jungle-safari-${nights + 1}-days-from-${o}`;
const titleOf = (o: Origin, nights: Nights) => `${nights} Nights ${nights + 1} Days Jungle Safari in Bardia from ${FROM[o].city}`;

const PLAN: Record<Origin, Record<Nights, string>> = {
  kathmandu: {
    2: "You fly to Nepalgunj on the first morning and are at the park gate by lunchtime, with the afternoon for the crocodile breeding centre and the Tharu village, a full day in the park by jeep, and the flight back on the third afternoon.",
    3: "Three nights give you a full day in the park by jeep and a full day on foot with two guides, the walking safari Bardia is known for, between the flights to and from Nepalgunj.",
    4: "Four nights make the complete Bardia trip: a day by jeep, a day on foot with two guides and a day floating down the Karnali by raft, between the flights to and from Nepalgunj.",
  },
  pokhara: {
    2: "It is the shortest way to reach Bardia by road from Pokhara: a long day's drive there and back, with a full day in the park by jeep in between. It suits travellers who are already heading west or can't spare more days.",
    3: "Between the long drives there and back, you spend two full days in the park: one by jeep and one on foot with two guides, the walking safari Bardia is known for.",
    4: "Between the long drives there and back, you spend three full days in the park and on the river: one by jeep, one on foot with two guides and one floating down the Karnali by raft.",
  },
};

const HOW: Record<Origin, string> = {
  kathmandu:
    "Bardia is about 560 km from Kathmandu by road, so this trip flies: an hour to Nepalgunj, then two hours by road to Thakurdwara, the village at the park gate.",
  pokhara:
    "There is no daily flight from Pokhara, so this trip drives the 460 km in a private vehicle reserved for your party, across the hills on the Siddhartha Highway and west along the East–West Highway, about 11 to 12 hours each way.",
};

const H = {
  tiger: ["Tiger Country", "Bardia's forests, grasslands and river channels held 112 Bengal tigers in the 2026 census."],
  jeep: ["Full-Day Jeep Safari", "A whole day in the park by jeep, with a picnic at a lookout over the Geruwa where tigers come to drink."],
  walk: ["Walking Safari", "A day on foot with two guides, reading pugmarks and waiting quietly at viewpoints over the river."],
  raft: ["Karnali River Float", "A gentle raft trip from Chisapani past gharials and crocodiles, with a chance of the rare Gangetic dolphin."],
  elephants: ["Wild Elephants and Rhinos", "One of the few places in Nepal with a resident herd of wild elephants, and a small population of rhinos."],
  hq: ["Crocodile Breeding Centre", "Gharials and mugger crocodiles raised for release at the park headquarters, with the Tharu museum beside it."],
  village: ["Tharu Village", "An evening walk through the mud-walled Tharu village around Thakurdwara."],
  quiet: ["Nepal's Wildest Park", "The largest park in the Terai, far from the main tourist routes, with a fraction of Chitwan's visitors."],
  road: ["The Road West", "Across the hills on the Siddhartha Highway and along the East–West Highway through the western Terai."],
} satisfies Record<string, [string, string]>;

const HIGHLIGHTS: Record<Origin, Record<Nights, [string, string][]>> = {
  kathmandu: {
    2: [H.tiger, H.jeep, H.elephants, H.hq, H.village],
    3: [H.tiger, H.jeep, H.walk, H.elephants, H.hq],
    4: [H.tiger, H.jeep, H.walk, H.raft, H.elephants],
  },
  pokhara: {
    2: [H.tiger, H.jeep, H.elephants, H.quiet, H.road],
    3: [H.tiger, H.jeep, H.walk, H.elephants, H.quiet],
    4: [H.tiger, H.jeep, H.walk, H.raft, H.elephants],
  },
};

const ACTIVITIES: Record<Origin, Record<Nights, string>> = {
  kathmandu: {
    2: "Crocodile breeding centre and Tharu museum, Tharu village walk, full-day jeep safari and dawn bird walk",
    3: "Crocodile breeding centre and Tharu museum, Tharu village walk, full-day jeep safari, full-day walking safari and dawn bird walk",
    4: "Crocodile breeding centre and Tharu museum, Tharu village walk, full-day jeep safari, full-day walking safari, Karnali river float trip and dawn bird walk",
  },
  pokhara: {
    2: "Full-day jeep safari",
    3: "Full-day jeep safari and full-day walking safari",
    4: "Full-day jeep safari, full-day walking safari and Karnali river float trip",
  },
};

const SHORT: Record<Nights, string> = {
  2: "a full day by jeep in tiger country",
  3: "a day by jeep and a day on foot in tiger country",
  4: "jeep and walking safaris and a Karnali raft float",
};

function sections(o: Origin) {
  return [
    {
      heading: "About Bardia National Park",
      paras: [
        "<strong>Bardia National Park</strong> covers 968 square kilometres of sal forest, grassland and river in Nepal's far west, the largest protected area in the Terai. A royal hunting reserve before it became a wildlife reserve in 1976 and a national park in 1988, it is bounded on the west by the Geruwa, the eastern channel of the Karnali, Nepal's longest river, and on the north by the Churia hills.",
        "The 2026 census counted <strong>112 Bengal tigers</strong> in Bardia, down from 125 in 2022 but still one of the largest populations in the country. The park also has one of Nepal's few resident herds of wild elephants, a small population of greater one-horned rhinos descended from animals moved here from Chitwan, leopards, sloth bears, several kinds of deer, gharials and mugger crocodiles, and around 400 species of birds. The Karnali holds a small number of the endangered Gangetic river dolphin.",
      ],
    },
    {
      heading: "Best Time for a Bardia Safari",
      paras: [
        "<strong>October to May</strong> is the season. October and November are warm and green after the monsoon, though the grass is still tall. December to February is cool and dry, with fog on the plains on many mornings that keeps the first hours in the park grey and cold" +
          (o === "kathmandu" ? " and can delay flights to Nepalgunj." : ".") +
          " March to May is hot, well above 35°C by May, and the best time for tigers: the grass has been cut, water is scarce and the animals come down to the rivers.",
        "The monsoon, from mid-June to September, brings heavy rain and high rivers. In 2026 Bardia kept its jeep routes open through the monsoon while other parks closed theirs, but rain can damage the tracks and close them at short notice, as it did in August 2025, and the river float depends on the water level. We tell you at booking what to expect for your dates.",
      ],
    },
    {
      heading: "Jeep and Walking Safaris in Bardia",
      paras: [
        "A <strong>jeep safari</strong> covers the most ground: a full day takes you deep into the park along forest tracks and across the grasslands to lookouts over the Geruwa, and it is the easiest way to find wild elephants and rhinos. A <strong>walking safari</strong> is what sets Bardia apart. On foot, with two licensed guides, you move quietly through the forest, read the signs the animals leave and spend long spells sitting at viewpoints over the river, the classic way to look for tigers here.",
        "Both are long days in the heat with a packed lunch, and patience is the key: much of the time is spent waiting and watching. Safaris start after breakfast and end before dusk, when the park closes, and your guides choose each day's route by the latest tracks and sightings.",
      ],
    },
    {
      heading: "Lodges, Meals and Getting There",
      paras: [
        "The lodges in Thakurdwara are simple and mostly family-run: cottages or rooms with private bathrooms in gardens on the edge of the village, a few minutes' walk from the park gate, with hot water and fans, and air-conditioning at some. All meals are included, mostly Nepali and Tharu home cooking with a few continental dishes, and vegetarian food is never a problem. Single rooms are available at a supplement.",
        o === "kathmandu"
          ? "You fly between Kathmandu and Nepalgunj, about an hour each way, with several flights a day, and drive the last 75 km to Thakurdwara in two to two and a half hours. By road the whole way, Bardia is 560 km and 13 to 15 hours from Kathmandu, which is why we fly."
          : "From Pokhara you drive the whole way in a private vehicle reserved for your party, about 460 km and 11 to 12 hours each way with stops: a car for up to three people, a jeep or van for four to six, a minibus up to twelve and a coach beyond. Buddha Air also flies between Pokhara and Nepalgunj a few days a week, about 30 minutes; if a flight fits your dates, we can swap one or both drives for it and re-price the trip.",
      ],
    },
  ];
}

function faqs(o: Origin, nights: Nights) {
  return [
    {
      question: "What are the chances of seeing a tiger?",
      answer:
        "Better than in most places, but never guaranteed. Bardia counted 112 tigers in the 2026 census, and its open river channels make it one of the best parks in Nepal for seeing one in daylight. The chances are highest from March to May, when the grass has been cut and the heat brings tigers down to the water, and they grow with every full day you spend in the park. Wild elephants, rhinos, deer, crocodiles and a great variety of birds are far more likely.",
    },
    nights === 2
      ? {
          question: "Can we walk instead of taking the jeep?",
          answer:
            "Yes. Your full day in the park can be a walking safari with two licensed guides instead of the jeep: quieter, closer to the animals and the classic way to look for tigers here, though you cover less ground. Tell us when you book, or decide with your guide on the evening you arrive.",
        }
      : {
          question: "Is a walking safari safe?",
          answer:
            "Yes, with the precautions Bardia's guides follow. You walk with two licensed guides who know the animals' behaviour, stay together and quiet, keep your distance and follow their instructions exactly. The real risks on foot are rhinos, wild elephants and sloth bears rather than tigers, and the guides plan the route around them. If the guides judge a day unsafe for walking, you go by jeep instead.",
        },
    {
      question: "How does Bardia compare with Chitwan?",
      answer:
        "Chitwan is easier to reach, with more lodges, more activities and far more visitors, and it is the surest place in Nepal to see a rhino. Bardia is a long way west, quieter and wilder, with simpler lodges, a resident herd of wild elephants and the chance to look for tigers on foot. For a first safari on a short trip, choose Chitwan; for fewer people and more wilderness, Bardia. We can also combine both in one trip.",
    },
    o === "kathmandu"
      ? {
          question: "What if the flight to or from Nepalgunj is delayed?",
          answer:
            "Delays of an hour or two are common, mostly from winter fog on the plains in December and January or cloud in the monsoon. Your driver waits at Nepalgunj whatever the time, and if a flight is cancelled we rebook you on the next one. For the same reason, we recommend not booking an international flight home on the last day of the safari.",
        }
      : {
          question: "Can we fly from Pokhara instead of driving?",
          answer:
            "Possibly. Buddha Air flies between Pokhara and Nepalgunj a few days a week, about 30 minutes, and Nepalgunj is a two-hour drive from Thakurdwara. If the flight runs on your dates, we can swap one or both drives for it and re-price the trip; otherwise the road is the only way.",
        },
    {
      question: "Can we visit in the monsoon?",
      answer:
        "Yes, though it isn't the best time. In 2026 Bardia kept its jeep routes open through the monsoon, unlike Chitwan, but heavy rain can damage the tracks and close them at short notice, as it did in August 2025. The grass is tall, the heat is humid and leeches are out on the trails, so wildlife is harder to see. We tell you at booking what to expect for your dates.",
    },
    {
      question: "Is it suitable for children?",
      answer:
        "Yes, for children who can cope with long days in the heat. The jeep safari suits all ages; the walking safari is best for children of about ten and over, and for younger ones we swap it for more time by jeep or at the lodge." +
        (o === "pokhara" ? " The long drives are the hardest part, so bring snacks and something to pass the time." : ""),
    },
    {
      question: "What should we pack?",
      answer: `Clothes in neutral colours (khaki, green, brown), long trousers and comfortable closed shoes for walking, a hat, sunscreen, insect repellent, a refillable water bottle, binoculars and a torch, with a warm layer from December to February for the foggy mornings. You need your passport for the park permit${o === "kathmandu" ? " and the flights" : ""}.`,
    },
    {
      question: "Can we combine Bardia with Chitwan or Lumbini?",
      answer:
        "Yes. Lumbini, the birthplace of the Buddha, is close to the road between Bardia and Pokhara or Chitwan and makes a good overnight stop. Chitwan is a long day's drive east along the East–West Highway, or a flight via Kathmandu. Ask us for a combined itinerary.",
    },
    {
      question: "Is this a private trip, and can we choose our dates?",
      answer:
        "Yes. Your vehicle, driver and naturalist guides are reserved for your party. As well as the weekly fixed departure, the safari can start on any date you choose; select custom dates when you book.",
    },
  ];
}

// ── The pages ───────────────────────────────────────────────────────────────

export function bardiaSafari(o: Origin, nights: Nights): TourPackage {
  const f = FROM[o];
  const title = titleOf(o, nights);
  const dayCount = nights + 1;
  const hero = HERO[o][nights];
  const other: Origin = o === "kathmandu" ? "pokhara" : "kathmandu";
  const flies = o === "kathmandu";

  return {
    title,
    slug: bardiaSlug(o, nights),
    region: BARDIA_REGION,
    difficulty: nights === 2 ? "easy" : "moderate",
    bestTime: "Oct-May",
    fixedDepartureDay: DEPARTS[o][nights],
    maxGroupSize: 12,
    heroImage: hero,
    start: f.stop,
    titlePlaces: flies ? [KATHMANDU, NEPALGUNJ, BARDIA] : [POKHARA, BARDIA],
    pricing: priceBands(costing(o, nights)),
    days: days(o, nights),
    overview: [
      `The <strong>${title}</strong> takes you from ${f.city} to <strong>Bardia National Park</strong>, the largest and least-visited park in Nepal's lowlands, in the far west of the country on the banks of the Karnali River. ${PLAN[o][nights]}`,
      `${HOW[o]} Bardia is quieter and wilder than Chitwan, with simple family-run lodges, a fraction of the visitors and the chance to look for tigers on foot. Your ${flies ? "flights, transfers" : "private vehicle"}, lodge with all meals, naturalist guides, activities and park fees are all included.`,
    ],
    highlights: HIGHLIGHTS[o][nights],
    facts: {
      heading: "Safari Facts",
      rows: [
        ["National Park", "Bardia National Park, the largest park in Nepal's Terai"],
        ["Base", "Thakurdwara, beside the park headquarters and main gate"],
        [
          "Getting There",
          flies
            ? "Flight from Kathmandu to Nepalgunj (about 1 hour), then 75 km by road (2–2½ hours)"
            : "Private vehicle from Pokhara, about 460 km and 11–12 hours each way",
        ],
        ["Nights", `${nightsWord(nights)} at a jungle lodge in Thakurdwara, full board`],
        ["Activities", ACTIVITIES[o][nights]],
        ["Park Entry", "NPR 1,500 per day for foreign visitors (NPR 750 for SAARC nationals), included"],
        ["Best Season", "October to May; March to May for the best chance of tigers"],
        ["Group Size", "Private trip, up to 12 people"],
      ],
    },
    sections: sections(o),
    inclusions: [
      ...((flies
        ? [
            ["Airport Transfers", "Your hotel to Kathmandu's domestic terminal and back, and the transfers between Nepalgunj airport and Thakurdwara."],
            ["Flights", "Kathmandu–Nepalgunj–Kathmandu flight tickets with airport taxes."],
          ]
        : [
            ["Hotel Pick-up and Drop", `Pick-up from your hotel in Lakeside, Damside or central Pokhara on day 1, and drop back there on day ${dayCount}.`],
            ["Transport", "Private vehicle with driver for the drive from Pokhara to Bardia and back: a car for up to three people, a jeep or van for four to six, a minibus up to twelve and a coach beyond."],
          ]) as [string, string][]),
      ["Accommodation", `${nightsWord(nights)[0].toUpperCase() + nightsWord(nights).slice(1)} at a jungle lodge in Thakurdwara, in twin-sharing rooms with private bathrooms.`],
      ["Meals", flies ? `All meals in Bardia, from lunch on day 1 to breakfast on day ${dayCount}.` : `All meals in Bardia, from dinner on day 1 to a packed breakfast on day ${dayCount}.`],
      ["Naturalist Guides", nights === 2 ? "A licensed naturalist guide for every activity, and a second guide if you choose to walk." : "A licensed naturalist guide for every activity, with two guides on the walking safari."],
      ["Safari Activities", `${ACTIVITIES[o][nights]}, with a packed lunch on each full day in the park.`],
      ["Park Fees", "Bardia National Park entry permits for every day in the park."],
      ["Taxes", "Government taxes, VAT and service charges."],
    ],
    exclusions: [
      [`Hotels in ${f.city}`, `Nights in ${f.city} before or after the safari. We can book them on request.`],
      ["Meals on the Road", flies ? "Lunch on the last day, and meals in Kathmandu." : "Lunch on the two drive days."],
      ["Optional Activities", "Activities not on the itinerary, and the add-ons below."],
      ["Travel Insurance", "Recommended, to cover medical treatment and trip cancellation."],
      ["Drinks and Personal Expenses", "Soft drinks, bottled water, alcohol, laundry and souvenirs."],
      ["Tips", "Tips for your guides, driver and the lodge staff. They are not compulsory, but they are customary and appreciated."],
      [
        "Unforeseen Costs",
        flies
          ? "Extra nights or transport caused by flight delays and cancellations, road closures or other events beyond our control."
          : "Extra nights or transport caused by landslides, road closures, strikes or other events beyond our control.",
      ],
    ],
    addons: [
      {
        title: "Extra Night in Bardia",
        description: "Another night at the lodge with all meals and a further full day in the park, by jeep or on foot with two guides.",
        unit: "person",
        pricePerUnit: 115,
      },
      ...(nights < 4
        ? [
            {
              title: "Karnali River Float Trip",
              description: "Add a day floating down the Karnali from Chisapani by raft, with a picnic on a sandbank and the chance of Gangetic dolphins. Includes the extra night it needs.",
              unit: "person",
              pricePerUnit: 115,
            },
          ]
        : []),
    ],
    faqs: faqs(o, nights),
    gallery: galleryLedBy(BARDIA_GALLERY, hero),
    similar: [
      ...([2, 3, 4] as Nights[]).filter((n) => n !== nights).map((n) => bardiaSlug(o, n)),
      bardiaSlug(other, nights),
      chitwanSlug(o, Math.min(3, nights)),
      chitwanSlug(o, nights - 1),
    ].filter((s, i, all) => all.indexOf(s) === i),
    sectionText: {
      itinerary: `${dayCount} days from ${f.city} to Bardia National Park and back, with the ${flies ? "flights and transfers" : "drives"}, the safaris and where you stay each night.`,
      inEx: `${flies ? "Flights, airport transfers" : "Private transport"}, the lodge with all meals, naturalist guides, the safaris and the park fees are included. Hotels in ${f.city}, drinks, tips and insurance are not.`,
      gallery: "Wildlife of Nepal's lowland parks: tigers, elephants, rhinos, deer and birds.",
      map: `From ${f.city} to Thakurdwara at the gate of Bardia National Park, in Nepal's far west. Tap a marker for the place and where you stay.`,
    },
    meta: {
      title,
      description: `${nights} nights ${dayCount} days Bardia jungle safari from ${f.city}: ${SHORT[nights]}, with ${flies ? "flights" : "private transport"}, lodge, meals and park fees.`,
      keywords: [
        `Bardia jungle safari from ${f.city}`,
        `${nights} nights ${dayCount} days Bardia safari`,
        "Bardia National Park tour",
        "Bardiya National Park safari",
        "Bardia tiger safari",
        "jungle safari in Nepal",
        "Thakurdwara",
      ].join(", "),
      tags: ["Bardia", "Jungle Safari", "Wildlife", "Tigers", `From ${f.city}`].join(", "),
    },
  };
}
