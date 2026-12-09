/**
 * Chitwan jungle safaris from Kathmandu and Pokhara: 1, 2 and 3 nights at a
 * jungle resort in Sauraha, by private vehicle on the Prithvi Highway.
 *
 * Facts checked 2026-11-12: the 2026 tiger census (Chitwan 145), the 2021
 * rhino count (694 of Nepal's 752; the 2025 count was called off), the 2026
 * monsoon closures (jungle walks inside the park from 15 June, jeep safaris
 * from 1 July, jeep tracks reopened early October) and the July 2026 Supreme
 * Court order to reconsider elephant rides on welfare grounds.
 */
import type { PackageDay, TourPackage } from "../tour-packages/types";
import { CHITWAN, CHITWAN_FEE_NPR, CHITWAN_GALLERY, KATHMANDU, NPR_PER_USD, PHOTO, POKHARA, galleryLedBy, priceBands } from "./places";

export const CHITWAN_REGION = { name: "Jungle Safari in Chitwan Nepal", slug: "jungle-safari-in-chitwan-nepal" };

export type Origin = "kathmandu" | "pokhara";
type Nights = 1 | 2 | 3;

export const FROM = {
  kathmandu: {
    city: "Kathmandu",
    other: "Pokhara",
    stop: KATHMANDU,
    km: 160,
    hours: "5–6",
    route: "the Prithvi Highway via Mugling",
    pickup: "anywhere in Kathmandu, including Thamel, Lazimpat, Boudha and Patan",
    vehicle: [200, 260, 320, 500] as [number, number, number, number],
    driveOut:
      "Your driver collects you from your hotel in Kathmandu at about 7 am, early enough to be out of the valley before the traffic builds. The <strong>Prithvi Highway</strong> climbs over the valley rim at Nagdhunga and drops into the gorge of the <strong>Trishuli River</strong>, which it follows for most of the morning past suspension bridges, fruit stalls and roadside tea shops. At Mugling the road turns south and follows the river down through the last of the hills to Narayangadh, then runs east across the flat farmland of the Terai to Sauraha, with a tea stop or two on the way.",
    driveBack:
      "The drive back retraces the route: west to Narayangadh, up the Trishuli to Mugling and along the Prithvi Highway over the valley rim to Kathmandu, with a stop on the way.",
  },
  pokhara: {
    city: "Pokhara",
    other: "Kathmandu",
    stop: POKHARA,
    km: 145,
    hours: "4–5",
    route: "the Prithvi Highway via Mugling",
    pickup: "anywhere in Lakeside, Damside or central Pokhara",
    vehicle: [190, 250, 300, 480] as [number, number, number, number],
    driveOut:
      "Your driver collects you from your hotel in Lakeside at about 7:30 am. The <strong>Prithvi Highway</strong> runs east out of the Pokhara valley through Damauli, where the Madi and Seti rivers meet, and Dumre, the turn-off for the hill town of Bandipur, then follows the <strong>Marsyangdi River</strong> down to Mugling, where it joins the Trishuli. From there the road turns south along the Trishuli, through the last of the hills to Narayangadh, and east across the flat farmland of the Terai to Sauraha, with a tea stop on the way.",
    driveBack:
      "The drive back retraces the route: west to Narayangadh, up the Trishuli to Mugling, then along the Marsyangdi and through Dumre and Damauli to the Pokhara valley, with a stop on the way.",
  },
};

const DEPARTS: Record<Origin, Record<Nights, string>> = {
  kathmandu: { 1: "saturday", 2: "friday", 3: "monday" },
  pokhara: { 1: "sunday", 2: "wednesday", 3: "thursday" },
};

const HERO: Record<Origin, Record<Nights, string>> = {
  kathmandu: { 1: PHOTO.rhino, 2: PHOTO.tiger, 3: PHOTO.elephants },
  pokhara: { 1: PHOTO.deer, 2: PHOTO.mahouts, 3: PHOTO.stags },
};

// ── Activities and their per-person costs (US$) ─────────────────────────────

const FEE = CHITWAN_FEE_NPR / NPR_PER_USD;

/** In the order they happen; `parkDays` is how many day permits the programme needs. */
const PROGRAMME: Record<Nights, { list: string; short: string; perPerson: number; parkDays: number }> = {
  1: {
    list: "Half-day jeep safari, Tharu cultural dance, dugout canoe ride on the Rapti, guided jungle walk and Elephant Breeding Centre visit",
    short: "jeep safari, canoe ride, jungle walk and Tharu dance",
    perPerson: 35 + 3 + 12 + 10 + 2, // jeep seat, dance, canoe, walk, breeding centre
    parkDays: 2,
  },
  2: {
    list: "Tharu village walk, sunset on the Rapti, Tharu cultural dance, dugout canoe ride, guided jungle walk, Elephant Breeding Centre visit, half-day jeep safari and dawn bird walk",
    short: "canoe, jungle walk, jeep safari and Tharu villages",
    perPerson: 3 + 12 + 10 + 2 + 35,
    parkDays: 1,
  },
  3: {
    list: "Tharu village walk, sunset on the Rapti, Tharu cultural dance, full-day jeep safari to Kasara and the Gharial Breeding Centre, dugout canoe ride, guided jungle walk, Elephant Breeding Centre visit, Tharu Cultural Museum and dawn bird walk",
    short: "full-day jeep safari, canoe, jungle walk and Tharu villages",
    perPerson: 3 + 85 + 12 + 10 + 2 + 1,
    parkDays: 2,
  },
};

// ── Days ────────────────────────────────────────────────────────────────────

export const ARRIVE =
  "You reach <strong>Sauraha</strong>, the village on the north bank of the Rapti River at the edge of Chitwan National Park, around lunchtime. Your naturalist guide meets you at the resort and goes through the programme and the park rules over lunch; from here until you leave, all meals are included.";

export const VILLAGE_EVENING =
  "In the afternoon your guide walks you through the <strong>Tharu villages</strong> around Sauraha, with their mud-walled houses painted in ochre and white, rice and mustard fields and buffalo carts, and tells the story of the Tharu, who farmed these forests long before malaria was brought under control and the rest of Nepal moved in. The walk ends on the riverbank to watch the <strong>sun set over the Rapti</strong>, sometimes with a rhino grazing on the far bank. After dinner, a <strong>Tharu cultural dance</strong> show in the village, including the famous stick dance. Overnight in Chitwan.";

export const JEEP_EVENING =
  "After lunch you head into the park on a <strong>jeep safari</strong> of about four hours, along forest tracks and through the open grasslands, stopping at the oxbow lakes where mugger crocodiles bask and water birds feed. It is the best way to cover ground on a short visit and the likeliest time to find rhinos grazing, herds of spotted deer, wild boar and monkeys; sloth bears, leopards and tigers are rarely seen but always possible. Back in Sauraha at dusk, you watch a <strong>Tharu cultural dance</strong> show in the village after dinner, including the famous stick dance. Overnight in Chitwan.";

export const CANOE =
  "The day starts at first light with a <strong>dugout canoe</strong> ride down the Rapti, in a narrow boat carved from a single silk-cotton trunk and poled by a boatman. Drifting quietly through the morning mist, you pass mugger crocodiles on the sandbanks, sometimes a gharial with its long thin snout, and kingfishers, storks, herons and ospreys along the banks.";

export const WALK =
  "The canoe drops you downstream for a <strong>guided jungle walk</strong> back through the forest and grassland with your naturalist, reading tracks and droppings, learning the plants the Tharu use and listening for the alarm calls of deer and monkeys that give away a predator. The walk ends at the <strong>Elephant Breeding Centre</strong>, a few kilometres west of Sauraha, where the park breeds and raises the elephants used for its anti-poaching patrols and the calves are usually close by their mothers.";

export const JEEP_AFTERNOON =
  "Back to the resort for lunch and a rest through the heat of the day. In the afternoon a <strong>jeep safari</strong> heads deep into the park for about four hours, through the sal forest and the open grasslands where the rhinos graze and past the oxbow lakes where crocodiles and water birds gather. Spotted deer, wild boar and monkeys are seen on almost every drive; sloth bears, leopards and tigers are rarer but always possible. Return to Sauraha at dusk. Overnight in Chitwan.";

export const BIRD_WALK =
  "Early risers join a <strong>bird-watching walk</strong> with the naturalist at dawn, along the river and the edge of the community forest, the best hour for hornbills, peafowl, parakeets, bee-eaters and the many kinds of kingfisher; Chitwan has recorded more than 500 species of birds. Back at the resort for breakfast, then check out and say goodbye to your guide.";

const leg = (o: Origin) => `(${FROM[o].km} km, ${FROM[o].hours} Hours)`;
const at = (s: { name: string; elevation: number }) => `${s.name} (${s.elevation.toLocaleString("en-US")} m)`;

function arrivalDay(o: Origin, evening: "village" | "jeep"): PackageDay {
  const f = FROM[o];
  return {
    title: `Drive from ${at(f.stop)} to ${at(CHITWAN)} – ${evening === "jeep" ? "Afternoon Jeep Safari" : "Tharu Village Walk and Sunset"} ${leg(o)}`,
    ends: CHITWAN,
    stay: "Jungle resort in Sauraha, Chitwan",
    paras: [f.driveOut, ARRIVE, evening === "jeep" ? JEEP_EVENING : VILLAGE_EVENING],
  };
}

function riverAndJeepDay(): PackageDay {
  return {
    title: "Explore Chitwan – Canoe Ride, Jungle Walk, Elephant Breeding Centre and Jeep Safari",
    ends: CHITWAN,
    stay: "Jungle resort in Sauraha, Chitwan",
    paras: [CANOE, WALK, JEEP_AFTERNOON],
  };
}

export function fullJeepDay(): PackageDay {
  return {
    title: "Full-Day Jeep Safari in Chitwan – Kasara and the Gharial Breeding Centre",
    ends: CHITWAN,
    stay: "Jungle resort in Sauraha, Chitwan",
    paras: [
      "A full day deep in the park. After an early breakfast you set off by jeep with your naturalist guide and a packed lunch, heading west through the heart of Chitwan, beyond the reach of the half-day drives: long stretches of sal forest, riverside woodland and the tall elephant grass of the floodplain, with stops at the lakes and watchtowers along the way. The longer you spend in the park, the better your chance of the shy animals: sloth bears, gaur (the Indian bison), leopards and, if you are very lucky, a tiger crossing the track.",
      "Around midday you reach <strong>Kasara</strong>, the park headquarters on the western side, and the <strong>Gharial Conservation Breeding Centre</strong>, where the park hatches and raises the critically endangered gharial, a fish-eating crocodile with a long, thin snout, before releasing the young into the Rapti and Narayani rivers. Lunch is a picnic in the park before the slow drive back east through the grasslands in the afternoon light, when rhinos and deer come out to graze.",
      "You are back in Sauraha by dusk, when the park closes, tired and dusty, for a shower and dinner at the resort. Overnight in Chitwan.",
    ],
  };
}

function riverAndMuseumDay(): PackageDay {
  return {
    title: "Explore Chitwan – Canoe Ride, Jungle Walk and Tharu Cultural Museum",
    ends: CHITWAN,
    stay: "Jungle resort in Sauraha, Chitwan",
    paras: [
      CANOE,
      WALK,
      "After lunch and a rest, visit the small <strong>Tharu Cultural Museum</strong> in Sauraha, whose murals and displays of tools, clothes and jewellery fill in what you saw in the villages. Spend the last evening as you like: at a riverside café watching for rhinos on the far bank, by the pool if your resort has one, or out with your guide for another walk along the river. Overnight in Chitwan.",
    ],
  };
}

function departureDay(o: Origin, nights: Nights): PackageDay {
  const f = FROM[o];
  const title = `Drive from ${at(CHITWAN)} to ${at(f.stop)}`;
  if (nights === 1)
    return {
      title: `Canoe Ride, Jungle Walk and Elephant Breeding Centre – ${title} ${leg(o)}`,
      ends: f.stop,
      stay: null,
      paras: [
        CANOE,
        WALK,
        `Back at the resort by late morning, you have lunch and check out for the drive to ${f.city}. ${f.driveBack} You are back at your hotel in the early evening, traffic allowing, where the safari ends.`,
      ],
    };
  return {
    title: `${title} – Morning Bird Walk ${leg(o)}`,
    ends: f.stop,
    stay: null,
    paras: [
      BIRD_WALK,
      `${f.driveBack} You reach ${f.city} in the mid to late afternoon, traffic allowing, and your driver drops you back at your hotel, where the safari ends.`,
      `If you would rather not go back the way you came, the trip can end in ${f.other} instead: Sauraha is about the same distance from both cities, so the drive takes much the same time. Tell us when you book.`,
    ],
  };
}

function days(o: Origin, nights: Nights): PackageDay[] {
  if (nights === 1) return [arrivalDay(o, "jeep"), departureDay(o, 1)];
  if (nights === 2) return [arrivalDay(o, "village"), riverAndJeepDay(), departureDay(o, 2)];
  return [arrivalDay(o, "village"), fullJeepDay(), riverAndMuseumDay(), departureDay(o, 3)];
}

// ── Copy ────────────────────────────────────────────────────────────────────

const nightsWord = (n: number) => `${n} night${n > 1 ? "s" : ""}`;
export const chitwanSlug = (o: Origin, nights: number) => `chitwan-jungle-safari-${nights + 1}-days-from-${o}`;
const titleOf = (o: Origin, nights: Nights) => `${nights} Night${nights > 1 ? "s" : ""} ${nights + 1} Days Jungle Safari in Chitwan from ${FROM[o].city}`;

const PLAN: Record<Nights, string> = {
  1: "It is the shortest way to see the park: you arrive by lunchtime, head into the jungle by jeep the same afternoon, and spend the next morning on the Rapti River by dugout canoe and on foot before driving back after lunch.",
  2: "Two nights give you the classic Chitwan programme at an unhurried pace: a Tharu village walk and sunset on arrival, a full day of canoe ride, jungle walk, Elephant Breeding Centre and jeep safari, and a dawn bird walk before the drive back.",
  3: "Three nights add a full day deep in the park, by jeep west to Kasara and the gharial breeding centre through the grasslands and sal forest where your chance of rhinos, sloth bears and perhaps a tiger is highest, to the canoe ride, jungle walk, Tharu villages and a dawn bird walk.",
};

const WHY: Record<Origin, string> = {
  kathmandu:
    "Chitwan is the easiest wildlife trip from Kathmandu: no flights, no altitude and no trekking, just a morning's drive down the Prithvi Highway to the plains.",
  pokhara:
    "From Pokhara, Chitwan is a shorter drive than from Kathmandu, which makes it a natural way to round off a trek in the Annapurnas or a few days by the lake: you swap the mountains for the jungle in a single morning on the road.",
};

const HIGHLIGHTS: Record<Nights, [string, string][]> = {
  1: [
    ["Jeep Safari", "Four hours by jeep through the grasslands and sal forest, the best chance of a rhino on a short visit."],
    ["Canoe on the Rapti", "A dugout canoe at first light, past basking crocodiles and kingfishers in the morning mist."],
    ["Jungle Walk", "On foot with a naturalist, reading tracks and listening for the alarm calls that give away a predator."],
    ["Elephant Breeding Centre", "The elephants and calves raised for the park's anti-poaching patrols."],
    ["Tharu Stick Dance", "An evening of Tharu music and dance in the village, ending with the famous stick dance."],
  ],
  2: [
    ["Rhinos from a Jeep", "An afternoon jeep safari through the grasslands, where the greater one-horned rhino is seen on most drives."],
    ["Canoe on the Rapti", "A dugout canoe at first light, past basking crocodiles and kingfishers in the morning mist."],
    ["Jungle Walk and Elephant Breeding Centre", "Tracking on foot with a naturalist, ending among the elephants raised for the park's patrols."],
    ["Tharu Villages", "A walk through the mud-walled villages, sunset over the Rapti and the stick dance after dinner."],
    ["Dawn Bird Walk", "Hornbills, peafowl, bee-eaters and kingfishers along the river in the best hour for birds."],
  ],
  3: [
    ["A Full Day in the Park", "By jeep deep into Chitwan's forest and grassland, beyond the reach of the half-day drives."],
    ["Gharial Breeding Centre", "The rare fish-eating crocodile raised for release at Kasara, the park headquarters."],
    ["Canoe and Jungle Walk", "A dugout canoe on the misty Rapti, then on foot with your naturalist to the Elephant Breeding Centre."],
    ["Tharu Villages and Museum", "The villages, the Tharu Cultural Museum, sunset over the Rapti and the stick dance."],
    ["Dawn Bird Walk", "Hornbills, peafowl, bee-eaters and kingfishers along the river in the best hour for birds."],
  ],
};

function sections(o: Origin) {
  const f = FROM[o];
  return [
    {
      heading: "About Chitwan National Park",
      paras: [
        "<strong>Chitwan National Park</strong> was set up in 1973 as Nepal's first national park and listed as a UNESCO World Heritage Site in 1984. It protects about 950 square kilometres of sal forest, riverside woodland and tall grassland in the inner Terai, between the Rapti, Reu and Narayani rivers and the low Churia hills, and a buffer zone of community forests around it is run by the villages on its edge.",
        "It is one of the best places in Asia to see the <strong>greater one-horned rhinoceros</strong>: the last national count, in 2021, found 694 of Nepal's 752 rhinos in and around Chitwan. The 2026 tiger census counted <strong>145 Bengal tigers</strong>, the most of any park in the country. They share the forest with leopards, sloth bears, gaur, four kinds of deer, wild boar, two species of crocodile and more than 500 species of birds, among them the great hornbill and the Bengal florican.",
      ],
    },
    {
      heading: "Best Time for a Chitwan Safari",
      paras: [
        "<strong>October to May</strong> is the season. October and November follow the monsoon: the forest is green, the air is clear and the days are warm, but the grass is still tall and can hide the animals. December to February is cool and dry, with thick fog on many mornings that usually lifts by late morning, and migrant birds make it the best time for birdwatching. For a few days each winter, villagers are allowed into the park to cut thatch grass, after which the open grasslands make wildlife easier to spot.",
        "March to May is hot, and humid towards the end, but it is the best time for wildlife: the grass has been cut, the water holes are shrinking and the animals gather at the rivers. From mid-June to September the monsoon brings heavy rain. In 2026 the park stopped jungle walks inside the park from mid-June and jeep safaris from 1 July, reopening the jeep tracks in early October; in those months we run the jeep safari, canoe ride and walks in the community forests of the buffer zone instead.",
      ],
    },
    {
      heading: "Your Resort, Meals and the Drive",
      paras: [
        "You stay at a standard jungle resort in <strong>Sauraha</strong>, within walking distance of the Rapti and the park boundary: garden cottages or rooms with private bathrooms, hot showers and air-conditioning or fans, twin-sharing. Single rooms and upgrades to Chitwan's luxury lodges are available at a supplement. All meals in Chitwan are included, served at the resort as a buffet or set menu of Nepali, Indian and continental dishes, and vegetarian food is never a problem.",
        `The drive from ${f.city} is about ${f.km} km on ${f.route} and takes ${f.hours} hours with stops, in a private vehicle reserved for your party: a car for up to three people, a jeep or van for four to six, a minibus up to twelve and a coach for larger groups. ` +
          (o === "kathmandu"
            ? "You can also fly from Kathmandu to Bharatpur, about 25 minutes, and be met at the airport for the 40-minute drive to Sauraha; ask us to re-price the trip with the flight."
            : "There are no regular flights between Pokhara and Bharatpur, so the road is the only practical route, and an easy one by Nepali standards."),
      ],
    },
    {
      heading: "Park Rules and What to Bring",
      paras: [
        "Visitors may enter the park only with a licensed guide, and nobody walks in the forest alone. On foot, stay together, keep quiet and do exactly what your guide says if you meet a rhino, elephant or sloth bear: the guides are trained for it, and following them is what keeps jungle walks safe. Feeding animals, littering and flying drones are not allowed, and visitors must be out of the park by dusk.",
        "Wear clothes in neutral colours (khaki, green, brown) rather than white or bright colours, with long trousers and closed shoes for the jungle walk. Bring a hat, sunscreen, insect repellent, a refillable water bottle and binoculars if you have them, and a warm layer from December to February, when the canoe ride on the misty river is cold until the sun is up.",
      ],
    },
  ];
}

function faqs(o: Origin, nights: Nights) {
  const f = FROM[o];
  return [
    {
      question: "Are we likely to see a rhino or a tiger?",
      answer: `A rhino, very likely: Chitwan holds most of Nepal's rhinos, and they are seen on most jeep safaris and sometimes from the riverbank at Sauraha itself. Tigers are another matter. The 2026 census counted 145 in Chitwan, but they are shy and mostly active at night, and only a small share of visitors see one${nights === 3 ? "; the full day in the park gives you the best chance" : ""}. Crocodiles, deer, monkeys and a wide variety of birds are almost guaranteed.`,
    },
    {
      question: "Does the monsoon affect the safari?",
      answer:
        "Yes, from mid-June to September. In 2026 the park suspended jungle walks and other activities inside the park from 15 June and jeep safaris from 1 July, and reopened the jeep tracks in early October. In those months the jeep safari, canoe ride and walks run in the community forests of the buffer zone, which stay open; wildlife is harder to see in the tall wet grass, and leeches are out on the trails. We tell you at booking which version your dates will get.",
    },
    {
      question: "Do you include elephant rides?",
      answer:
        "No. Private owners in Sauraha still offer elephant-back rides in the community forests, but a 2026 Supreme Court order asked for them to be reconsidered on animal-welfare grounds, and we don't include them. You'll see elephants at the Elephant Breeding Centre, and often in the evening as their mahouts take them down to the river.",
    },
    {
      question: "Is the jungle walk safe?",
      answer:
        "Yes, as long as you follow your guide. Walks are led by licensed naturalists who know how to read the animals and what to do if you meet a rhino or a sloth bear, which are the real risks, more than tigers. You stay together, keep quiet and keep a safe distance, and your guide chooses the route on the day according to which animals are about. If you would rather not walk, it can be swapped for more time by jeep.",
    },
    {
      question: "Can we take the tourist bus instead of a private car?",
      answer: `Yes. Tourist buses leave ${f.city} for Sauraha every morning at about 7 am and take a little longer, as they stop for passengers and meals. It saves money, especially for one or two travellers, though you lose the freedom of your own vehicle. Ask us to re-price the trip with the bus.`,
    },
    o === "kathmandu"
      ? {
          question: "Can we fly instead of driving?",
          answer:
            "Yes. Buddha Air and Yeti Airlines fly between Kathmandu and Bharatpur several times a day; the flight takes about 25 minutes, and Sauraha is about 40 minutes from the airport by road. Flying saves a long day on the road but adds the airfare, and many people fly one way and drive the other. See the add-ons for the return flight.",
        }
      : {
          question: "Is there a flight from Pokhara to Chitwan?",
          answer:
            "No, there are no regular flights between Pokhara and Bharatpur, so the road is the way to go. It is one of the easier drives in Nepal: east on the Prithvi Highway to Mugling and down the Trishuli to the plains, in four to five hours.",
        },
    {
      question: `Can the trip end in ${f.other} instead of ${f.city}?`,
      answer: `Yes. Chitwan sits roughly between Kathmandu and Pokhara, and the drive from Sauraha to either city takes about the same time, so you can finish in ${f.other} for a small supplement. It is a good way to fit the jungle into a trip between the two cities.`,
    },
    {
      question: "Is it suitable for children and older travellers?",
      answer:
        "Yes. There's no altitude and nothing strenuous: the jungle walk is a gentle couple of hours on flat ground and can be shortened. The drive is the longest part of the trip, so bring snacks and something to pass the time for children. Young children can join the canoe and jeep with a parent, though the guide may ask that the smallest skip the walk.",
    },
    {
      question: "What should we pack?",
      answer:
        "Light clothes in neutral colours, long trousers and closed shoes for the walk, a hat, sunscreen, insect repellent, binoculars and a torch, with a warm layer from December to February. Keep your passport handy: park permits are issued in your name.",
    },
    {
      question: "Is this a private trip, and can we choose our dates?",
      answer:
        "Yes. The vehicle, driver and naturalist guide are reserved for your party. As well as the weekly fixed departure, the safari can start on any date you choose; select custom dates when you book.",
    },
  ];
}

// ── The pages ───────────────────────────────────────────────────────────────

export function chitwanSafari(o: Origin, nights: Nights): TourPackage {
  const f = FROM[o];
  const title = titleOf(o, nights);
  const prog = PROGRAMME[nights];
  const dayCount = nights + 1;
  const hero = HERO[o][nights];
  const other: Origin = o === "kathmandu" ? "pokhara" : "kathmandu";

  return {
    title,
    slug: chitwanSlug(o, nights),
    region: CHITWAN_REGION,
    difficulty: "easy",
    bestTime: "Oct-May",
    fixedDepartureDay: DEPARTS[o][nights],
    maxGroupSize: 20,
    heroImage: hero,
    start: f.stop,
    titlePlaces: [f.stop, CHITWAN],
    pricing: priceBands({
      vehicle: f.vehicle,
      perPerson: prog.perPerson + prog.parkDays * FEE,
      nights,
      lodge: 35,
      group: 20 * dayCount, // naturalist guide
    }),
    days: days(o, nights),
    overview: [
      `The <strong>${title}</strong> takes you from ${f.city} to <strong>Chitwan National Park</strong>, Nepal's first national park and a UNESCO World Heritage Site, on the lowland plains of the Terai. ${PLAN[nights]}`,
      `${WHY[o]} You travel in a private vehicle reserved for your party, stay at a jungle resort in Sauraha with all meals included, and every activity is led by a licensed naturalist guide, with the park fees paid. The pace is easy throughout, which makes it a good trip for families, couples and anyone with a few days to spare.`,
    ],
    highlights: HIGHLIGHTS[nights],
    facts: {
      heading: "Safari Facts",
      rows: [
        ["National Park", "Chitwan National Park, a UNESCO World Heritage Site"],
        ["Base", "Sauraha, on the Rapti River at the park's northern edge"],
        ["Getting There", `Private vehicle from ${f.city}, about ${f.km} km and ${f.hours} hours each way`],
        ["Nights", `${nightsWord(nights)} at a jungle resort in Sauraha, full board`],
        ["Activities", prog.list],
        ["Park Entry", "NPR 2,000 per day for foreign visitors (NPR 1,000 for SAARC nationals), included"],
        ["Best Season", "October to May; in the monsoon the activities move to the buffer zone forests"],
        ["Group Size", "Private trip, up to 20 people"],
      ],
    },
    sections: sections(o),
    inclusions: [
      ["Hotel Pick-up and Drop", `Pick-up from your hotel ${f.pickup}, on day 1, and drop back there on day ${dayCount}.`],
      ["Transport", `Private vehicle with driver for the drive from ${f.city} to Chitwan and back: a car for up to three people, a jeep or van for four to six, a minibus up to twelve and a coach beyond.`],
      ["Accommodation", `${nightsWord(nights)[0].toUpperCase() + nightsWord(nights).slice(1)} at a standard jungle resort in Sauraha, in twin-sharing rooms with private bathrooms.`],
      ["Meals", `All meals in Chitwan, from lunch on day 1 to ${nights === 1 ? "lunch" : "breakfast"} on day ${dayCount}.`],
      ["Naturalist Guide", "A licensed naturalist guide for every activity in and around the park."],
      ["Jungle Activities", `${prog.list}.`],
      ["Park Fees", "Chitwan National Park entry permits, and the community forest fees when the activities move to the buffer zone in the monsoon."],
      ["Taxes", "Government taxes, VAT and service charges."],
    ],
    exclusions: [
      [`Hotels in ${f.city}`, `Nights in ${f.city} before or after the safari. We can book them on request.`],
      ["Meals on the Road", nights === 1 ? "Breakfast on the drive to Chitwan." : "Breakfast on the drive to Chitwan and lunch on the drive back."],
      ["Optional Activities", "Activities not on the itinerary, and the add-ons below."],
      ["Resort Upgrades", "Single rooms and Chitwan's luxury lodges, available at a supplement."],
      ["Travel Insurance", "Recommended, to cover medical treatment and trip cancellation."],
      ["Drinks and Personal Expenses", "Soft drinks, bottled water, alcohol, laundry and souvenirs."],
      ["Tips", "Tips for your naturalist, driver and the resort staff. They are not compulsory, but they are customary and appreciated."],
      ["Unforeseen Costs", "Extra nights or transport caused by landslides, road closures, strikes or other events beyond our control."],
    ],
    addons: [
      {
        title: "Extra Night in Chitwan",
        description: "Another night at the resort with all meals and a morning jungle activity with your naturalist.",
        unit: "person",
        pricePerUnit: 85,
      },
      ...(nights < 3
        ? [
            {
              title: "Full-Day Jeep Safari",
              description: "Swap the half-day jeep safari for a full day deep in the park, west to Kasara and the Gharial Breeding Centre, with a packed lunch. Needs an extra night on the 1-night trip.",
              unit: "person",
              pricePerUnit: 60,
            },
          ]
        : []),
      ...(o === "kathmandu"
        ? [
            {
              title: "Fly Back from Bharatpur",
              description: "Return to Kathmandu by air instead of by road: a transfer to Bharatpur airport, the 25-minute flight and a pick-up at Kathmandu's domestic terminal.",
              unit: "person",
              pricePerUnit: 135,
            },
            {
              title: "Manakamana Cable Car",
              description: "Stop at Kurintar on the drive for the cable car up to the Manakamana temple (1,302 m), one of Nepal's most revered Hindu shrines. Includes the return ticket; adds two to three hours to the drive.",
              unit: "person",
              pricePerUnit: 45,
            },
          ]
        : []),
      {
        title: "Luxury Lodge Upgrade",
        description: "Stay at one of Chitwan's luxury lodges instead of the standard resort, per person per night, twin sharing, with all meals.",
        unit: "night",
        pricePerUnit: 80,
      },
    ],
    faqs: faqs(o, nights),
    gallery: galleryLedBy(CHITWAN_GALLERY, hero),
    similar: [
      ...([1, 2, 3] as Nights[]).filter((n) => n !== nights).map((n) => chitwanSlug(o, n)),
      chitwanSlug(other, nights),
      "chitwan-tour",
      "pokhara-kathmandu-chitwan-tour",
      `bardia-jungle-safari-${Math.max(2, nights) + 1}-days-from-${o}`,
    ],
    sectionText: {
      itinerary: `${dayCount} days from ${f.city} to Chitwan National Park and back, with the drive, the activities and where you stay each night.`,
      inEx: `Hotel pick-up and drop, private transport, the resort with all meals, a naturalist guide, every jungle activity and the park fees are included. Hotels in ${f.city}, drinks, tips and insurance are not.`,
      gallery: "Wildlife of Chitwan National Park: rhinos, tigers, elephants, deer and the birds of the Terai.",
      map: `From ${f.city} to Sauraha at the edge of Chitwan National Park. Tap a marker for the place and where you stay.`,
    },
    meta: {
      title,
      description: `${nightsWord(nights)} ${dayCount} days Chitwan jungle safari from ${f.city}: ${prog.short}, with private transport, resort and meals.`,
      keywords: [
        `Chitwan jungle safari from ${f.city}`,
        `${nightsWord(nights)} ${dayCount} days Chitwan tour`,
        `Chitwan safari package from ${f.city}`,
        "Chitwan National Park tour",
        "jungle safari in Nepal",
        "Chitwan jeep safari",
        "Sauraha",
      ].join(", "),
      tags: ["Chitwan", "Jungle Safari", "Wildlife", `From ${f.city}`, "Family Tour"].join(", "),
    },
  };
}
