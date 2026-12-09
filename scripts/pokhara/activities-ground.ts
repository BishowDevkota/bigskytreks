/**
 * Outdoor activities in Pokhara, part 2: on the water and on the ground.
 * Seti River rafting, the three bungee jumps (Go Bungee Nepal, Hemja and The
 * Cliff at Kushma), ATV rides, boating and kayaking on Phewa and Begnas,
 * cycling and mountain biking, horse riding and birdwatching.
 *
 * Operator figures were looked up 2026-11-11 and conflict between sources; the
 * Go Bungee jump height (the operator quotes 101 m; some agents say 70 m) and
 * the Hemja tower height (70 to 80 m) are given as ranges or as the operator's
 * own claim. Prices are placeholders for the owner's review.
 */
import type { Activity } from "../kathmandu-activities/types";
import { POKHARA } from "../shared/base-city";
import { ESCORT } from "./activities-air";
import {
  ANADU,
  BEGNAS,
  GO_BUNGY_SITE,
  HEMJA_SETI,
  KASKIKOT,
  KUSHMA_BRIDGE,
  LAKESIDE,
  PAME,
  PANCHBHAIYA,
  PEACE_PAGODA,
  RANIBAN,
  SARANGKOT,
  SETI_DAM,
  SETI_PUTIN,
  TAL_BARAHI,
  ZIPFLYER_TOP,
} from "./places";
import { C, g, P } from "./photos";

const BUNGEE_HEALTH =
  "Do not jump if you have a heart condition, high blood pressure, epilepsy, back or neck problems, a recent operation, fracture or dislocation, or if you are pregnant. Alcohol on the day rules you out, and the crew will refuse anyone they are unsure about.";

// ── Seti River Rafting ──────────────────────────────────────────────────────

const setiRafting: Activity = {
  base: POKHARA,
  title: "Seti River Rafting",
  slug: "seti-river-rafting",
  difficulty: "moderate",
  bestTime: "Oct-May",
  departureDay: "saturday",
  maxGroupSize: 16,
  stops: [SETI_PUTIN, SETI_DAM],
  site: SETI_PUTIN,
  dayTitle: "Drive to the Upper Seti Put-in near Hemja (1,020 m), Raft the Seti Gorge Down to the Seti Dam (920 m) and Back to Pokhara",
  paras: [
    "Pick-up from your hotel at 8:30 am and a thirty-minute drive north of the city to the <strong>put-in on the Upper Seti</strong> near Hemja. Here the rafting company's river guides hand out life jackets, helmets and paddles and give the safety briefing: how to sit and brace in the raft, the paddle commands, what to do if you fall in and how to help someone back aboard. You practise the strokes in a calm stretch before the first rapid.",
    "The Upper Seti is the river that runs through Pokhara in its famous gorge, milky-white with glacial silt from the Annapurnas. Above the city it is a short, lively run of continuous grade III rapids with a few harder grade IV moves, through a narrowing valley with forest and cliffs on both sides. A licensed guide steers each raft and calls the strokes, and a safety kayaker comes down with the group.",
    "The run of about 8 km takes an hour and a half to two hours, with stops, and ends at the <strong>Seti Dam</strong> at the northern edge of Pokhara. You change into dry clothes and have lunch by the river or back in Lakeside, and you are at your hotel by about 2 pm, with the afternoon free.",
  ],
  meals: "Lunch",
  schedule: [
    ["8:30 am", "Pick-up from your hotel."],
    ["9:00 am", "Arrive at the Upper Seti put-in: kit, safety briefing and paddle practice."],
    ["9:45 am", "On the water, rafting down the Seti."],
    ["11:45 am", "Take out at the Seti Dam and change into dry clothes."],
    ["12:30 pm", "Lunch."],
    ["2:00 pm", "Back at your hotel."],
  ],
  pricing: [["1-1", 120], ["2-5", 75], ["6-15", 65], ["16-100", 60]],
  overview: [
    "<strong>Seti River rafting</strong> is the quickest white water from Pokhara: a half-day run on the Upper Seti, the milky glacial river that flows through the city's gorge, starting only half an hour from Lakeside. The run of about 8 km is short but busy, with continuous grade III rapids and a few grade IV moves, and it is a good first taste of Nepali rafting.",
    "No rafting experience is needed. Licensed river guides run every raft and teach you the strokes before you start, and a safety kayaker comes down with the group. We collect you from your hotel, lunch is included and you are back by early afternoon.",
  ],
  highlights: [
    ["Half an Hour from Lakeside", "The quickest white water from Pokhara, with the afternoon still free."],
    ["Grade III to IV Rapids", "A short, continuous run with hardly a pause between rapids."],
    ["The Milky Seti", "The glacial river of Pokhara's famous gorge, white with silt from the Annapurnas."],
    ["No Experience Needed", "Licensed guides in every raft, a full briefing and practice before the first rapid."],
    ["Safety Kayaker", "A kayaker comes down with the rafts, ready to pick up anyone who falls in."],
  ],
  facts: [
    ["River", "The Upper Seti, north of Pokhara"],
    ["Run", "About 8 km, from near Hemja to the Seti Dam at the edge of the city"],
    ["Grade", "III, with some IV"],
    ["Time on the Water", "About 1½ to 2 hours with stops"],
    ["Door to Door", "About 5½ hours, 8:30 am to about 2 pm"],
    ["Age and Swimming", "Minimum age about 14; you do not need to be a strong swimmer, but must be comfortable in water"],
    ["Season", "October to May; the river is too high in the monsoon and is usually not run in September"],
    ["Group Departure", "Every Saturday, or as a private trip on any day the river is running"],
  ],
  sections: [
    {
      heading: "The River",
      paras: [
        "The Seti Gandaki rises on the slopes of the Annapurnas and Machhapuchhre and carries so much fine limestone silt that it runs white, which is what seti means. Above Pokhara it drops steeply through a narrow valley, and the Upper Seti day run is one of the most continuous short runs in Nepal.",
        "Below the city it disappears into its slot gorge, which is not run, and further south it becomes a gentle river for longer, multi-day trips.",
      ],
    },
    {
      heading: "Safety",
      paras: [
        "Every raft has a licensed river guide at the back, who steers and calls the strokes, and everyone wears a life jacket and helmet. A safety kayaker comes down with the rafts. You practise the strokes and what to do if you fall in before the first rapid.",
        "The operators do not run the Upper Seti at high water in the monsoon and usually not in September, when it is too powerful; the season runs from October to May.",
      ],
    },
    {
      heading: "What to Wear and Bring",
      paras: [
        "Wear shorts or quick-drying trousers, a T-shirt or rash vest, and sandals that strap on or old trainers. Bring a change of clothes and a towel for the end, sunscreen, and a strap for your glasses.",
        "Leave phones, wallets and anything valuable with our team; the company keeps a dry bag for small essentials. In winter the water is cold, and the company provides splash jackets.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private vehicle from your hotel to the put-in and from the take-out back to your hotel."],
    ["Rafting", "A half-day Upper Seti raft trip with a licensed river guide in every raft, a safety kayaker, life jackets, helmets, paddles and the company's taxes."],
    ["Lunch", "Lunch after the run."],
  ],
  exclusions: [
    ["Photos and Video", "Photos and video from the rafting company, where offered."],
    ["Travel Insurance", "Travel insurance that covers rafting."],
  ],
  addons: [
    { title: "Photos and Video", description: "The rafting company's photos and video of your run, where offered.", unit: "person", pricePerUnit: 15 },
    { title: "Sunrise and Ride First", description: "Start with sunrise at Sarangkot and a mountain-bike descent to the river before the raft.", unit: "person", pricePerUnit: 60 },
  ],
  faqs: [
    {
      question: "Do I need to be able to swim?",
      answer: "You do not need to be a strong swimmer, but you should be comfortable in water. Everyone wears a life jacket, and the guides teach you what to do if you fall in.",
    },
    {
      question: "How difficult is the Upper Seti?",
      answer: "It is graded III with some IV: continuous, splashy rapids that need everyone paddling, but no experience. It is more lively than the gentle Trishuli day runs and shorter than the Bhote Koshi.",
    },
    {
      question: "Can I raft in the monsoon?",
      answer: "No. From June to September the Upper Seti is too high and powerful for commercial trips. The season runs from October to May.",
    },
  ],
  similar: ["boating-and-kayaking-on-phewa-lake", "white-water-rafting-near-kathmandu", "cycling-and-mountain-biking-in-pokhara"],
  sectionText: {
    itinerary: "A half-day white-water raft trip on the Upper Seti from near Hemja to the Seti Dam, with transfers from your Pokhara hotel and lunch.",
    map: "The Upper Seti from the put-in near Hemja to the Seti Dam at the northern edge of Pokhara. Tap a pin to see the site.",
  },
  meta: {
    title: "Seti River Rafting from Pokhara: Upper Seti Day Trip | Big Sky Treks",
    description: "Half-day white-water rafting on the Upper Seti, grade III to IV, half an hour from Lakeside. Licensed guides, safety kayaker, transfers and lunch.",
    keywords: "Seti River rafting,Upper Seti rafting,rafting in Pokhara,Pokhara white water rafting,half day rafting Pokhara,Seti Gandaki rafting",
    tags: "Outdoor Activity,Rafting,Pokhara",
  },
};

// ── Go Bungee Nepal ─────────────────────────────────────────────────────────

const goBungee: Activity = {
  base: POKHARA,
  title: "Bungee Jumping with Go Bungee Nepal",
  slug: "bungee-jumping-with-go-bungee-nepal",
  difficulty: "moderate",
  bestTime: "Sep-May",
  departureDay: "friday",
  maxGroupSize: 16,
  stops: [GO_BUNGY_SITE],
  site: GO_BUNGY_SITE,
  guide: ESCORT,
  dayTitle: "A Short Drive to the Seti River Gorge and a Bungee Jump with Go Bungee Nepal, Back to Pokhara the Same Morning",
  paras: [
    "Pick-up from your hotel and a drive of about ten to fifteen minutes from Lakeside to the jump site of <strong>Go Bungee Nepal</strong>, which spells itself Go Bungy, on the edge of the <strong>Seti River Gorge</strong> in the south of the city near the International Mountain Museum. Here the milky Seti runs deep below in its narrow limestone slot, and the jump is made from a platform built out over the gorge.",
    "At the site you check in, sign the declaration and are weighed, since your weight decides the cord. After the safety briefing the jump crew fits your harness and checks it again before you walk out to the platform. The operator quotes a free fall of 101 m into the gorge; other agents give a lower figure, so ask the crew on the day.",
    "On the count you lean out and go: a few seconds of free fall towards the river, then the cord takes your weight and you bounce several times before the swinging settles and you are lowered. Most people take less than an hour from arrival to the end of the jump. Our escort waits with you throughout and drives you back to your hotel, usually within two and a half hours of pick-up.",
  ],
  meals: "Not included",
  schedule: [
    ["Slot time", "Pick-up from your hotel; jump slots run through the day."],
    ["+15 min", "Arrive at the Seti gorge: check-in, weigh-in and safety briefing."],
    ["+45 min", "Harness check and the jump."],
    ["+1½ hours", "Photos and video, if you want them."],
    ["+2 hours", "Back at your hotel."],
  ],
  pricing: [["1-1", 100], ["2-5", 90], ["6-15", 85], ["16-100", 80]],
  overview: [
    "<strong>Bungee jumping with Go Bungee Nepal</strong> is the closest bungee to Lakeside: a jump into the <strong>Seti River Gorge</strong>, Pokhara's famous slot canyon, only ten to fifteen minutes' drive from your hotel. The operator quotes a free fall of 101 m towards the milky Seti, which runs far below between sheer limestone walls.",
    "It fits into a morning or an afternoon, so you can jump and still have time for the lake. We book your jump, take you there and back and stay with you while you work up the nerve.",
  ],
  highlights: [
    ["Into the Seti Gorge", "A jump into Pokhara's narrow limestone canyon, with the milky river below."],
    ["Minutes from Lakeside", "The nearest bungee to the city, about ten to fifteen minutes' drive."],
    ["A Long Free Fall", "The operator quotes 101 m from the platform."],
    ["In and Out in a Morning", "About two to two and a half hours door to door."],
    ["Photos and Video", "The operator films the jump, for sale at the site."],
  ],
  facts: [
    ["Operator", "Go Bungee Nepal (Go Bungy), at Ratopahira on the Seti River Gorge"],
    ["Jump Height", "The operator quotes 101 m; check on the day"],
    ["From Lakeside", "About 10 to 15 minutes by road"],
    ["Door to Door", "About 2 to 2½ hours"],
    ["Weight and Age", "Weight limits apply and the crew weighs everyone; under-18s need a parent's written consent"],
    ["Season", "Most of the year; the operator may close in heavy monsoon weather"],
    ["Group Departure", "Every Friday, or on any day the operator is open"],
  ],
  sections: [
    {
      heading: "The Jump, Step by Step",
      paras: [
        "Everyone is weighed on arrival, because your weight decides the cord. The crew runs the safety briefing, fits the harness and checks it again before you walk out to the jump platform.",
        "The jump master counts you down. You lean out and drop: a few seconds of free fall, then the cord stretches and you rebound several times before you are lowered. Almost everyone says the moment before stepping off is the hardest part.",
      ],
    },
    {
      heading: "Who Can Jump",
      paras: [
        BUNGEE_HEALTH,
        "There are weight limits for each cord, so tell us your weight when you book and we will confirm it with the operator. Jumpers under 18 need written consent from a parent or guardian.",
      ],
    },
    {
      heading: "Three Bungees from Pokhara",
      paras: [
        "Pokhara has three bungee jumps. Go Bungee Nepal, into the Seti gorge in the south of the city, is the closest to Lakeside. The Hemja Bungee, a steel tower above the Seti at Hemja, is next to the ZipFlyer landing. The Cliff, at Kushma, two hours west, is the big one: 228 m from a suspension bridge over the Kali Gandaki.",
        "If you want the biggest jump, choose The Cliff; if you want a jump in a morning without leaving the city, choose Go Bungee or Hemja.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private vehicle from your hotel to the jump site and back."],
    ["Bungee Jump", "One bungee jump with the operator's harness, cord, jump crew, safety briefing and taxes."],
  ],
  exclusions: [
    ["Photos and Video", "The operator's video and photos of your jump (see the add-ons)."],
    ["Meals", "Meals and snacks."],
    ["Travel Insurance", "Travel insurance that covers bungee jumping, which many standard policies exclude."],
  ],
  addons: [{ title: "Jump Video", description: "The operator's video and photos of your jump, handed over at the site.", unit: "person", pricePerUnit: 15 }],
  faqs: [
    {
      question: "How high is the jump?",
      answer: "The operator quotes 101 m. Some agents give lower figures, so if the exact height matters to you, ask the crew on the day. Either way, it is a long free fall into a deep, narrow gorge.",
    },
    {
      question: "Is it safe?",
      answer:
        "The crew weighs every jumper, chooses the cord for that weight and checks the harness before you jump. No adventure sport is free of risk, so be honest on the medical declaration and follow the crew's instructions.",
    },
    {
      question: "Which Pokhara bungee should I choose?",
      answer: "For the biggest jump, The Cliff at Kushma (228 m), a full day out. For a jump without leaving the city, Go Bungee Nepal in the Seti gorge or the Hemja tower bungee, each about two hours door to door.",
    },
  ],
  similar: ["hemja-bungee-jump", "the-cliff-kushma-bungee-jump", "zipflyer-in-pokhara"],
  sectionText: {
    itinerary: "A bungee jump into the Seti River Gorge with Go Bungee Nepal, about ten to fifteen minutes from Lakeside, with transfers from your Pokhara hotel.",
    map: "The Go Bungee Nepal jump site on the Seti River Gorge in the south of Pokhara; the pin is approximate. Tap it to see the site.",
  },
  meta: {
    title: "Bungee Jumping with Go Bungee Nepal, Seti Gorge | Big Sky Treks",
    description: "Bungee jump into the Seti River Gorge with Go Bungee Nepal, 10 to 15 minutes from Lakeside. Transfers, the jump and the safety crew included.",
    keywords: "Go Bungee Nepal,Go Bungy Nepal,bungee jumping in Pokhara,Seti River Gorge bungee,Pokhara bungee price,bungee jump Pokhara",
    tags: "Outdoor Activity,Bungee Jumping,Pokhara",
  },
};

// ── Hemja Bungee ────────────────────────────────────────────────────────────

const hemjaBungee: Activity = {
  base: POKHARA,
  title: "Hemja Bungee Jump",
  slug: "hemja-bungee-jump",
  difficulty: "moderate",
  bestTime: "Sep-May",
  departureDay: "sunday",
  maxGroupSize: 16,
  stops: [HEMJA_SETI],
  site: HEMJA_SETI,
  guide: ESCORT,
  dayTitle: "Drive to Hemja (1,100 m) on the Seti River, a Bungee Jump from the Steel Tower and Back to Pokhara",
  paras: [
    "Pick-up from your hotel and a drive of about twenty to twenty-five minutes north of Pokhara on the Baglung road to <strong>Hemja</strong>, where the Seti River runs below the north side of the Sarangkot ridge. The <strong>Hemja Bungee</strong>, run by HighGround Nepal, the company behind the ZipFlyer, jumps from a free-standing steel tower above the river, often described as Nepal's first tower bungee.",
    "At the site you are weighed, sign the declaration and are briefed by the jump crew, who fit your harness and choose your cord. Then you climb, or ride the lift, to the platform at the top of the tower, some 70 to 80 m above the ground, with the Seti valley below and the Annapurnas across it on a clear day.",
    "On the count you lean out and drop: a few seconds of free fall, then the cord takes your weight and you rebound several times before you are lowered to the ground. The whole visit takes about an hour, and our escort drives you back to your hotel about two and a half hours after pick-up. The ZipFlyer lands nearby, so the two make a good pair on the same day.",
  ],
  meals: "Not included",
  schedule: [
    ["Slot time", "Pick-up from your hotel; jump slots run through the day."],
    ["+25 min", "Arrive at Hemja: check-in, weigh-in and safety briefing."],
    ["+50 min", "Up the tower and the jump."],
    ["+1½ hours", "Photos and video, if you want them."],
    ["+2½ hours", "Back at your hotel."],
  ],
  pricing: [["1-1", 95], ["2-5", 85], ["6-15", 80], ["16-100", 75]],
  overview: [
    "The <strong>Hemja Bungee Jump</strong> is a jump from a steel tower above the Seti River at Hemja, twenty to twenty-five minutes north of Lakeside. Run by HighGround Nepal, the company behind the ZipFlyer, it is a drop of roughly 70 to 80 m, with the Seti valley below you and the Annapurna range across it on a clear day.",
    "It is a shorter drop than the gorge and bridge jumps, which makes it a good first bungee, and it fits into a morning or an afternoon. Pair it with the ZipFlyer, which lands at Hemja, for a day of adrenaline. We arrange the booking and the transfers.",
  ],
  highlights: [
    ["A Tower Jump", "A free-standing steel tower above the Seti, often called Nepal's first tower bungee."],
    ["A Good First Bungee", "A drop of roughly 70 to 80 m, shorter than the gorge and bridge jumps."],
    ["The Annapurnas Behind", "The Seti valley below and the range across it on clear days."],
    ["Pair It with the ZipFlyer", "The ZipFlyer lands at Hemja, a few minutes away."],
    ["Close to the City", "About 20 to 25 minutes from Lakeside."],
  ],
  facts: [
    ["Operator", "HighGround Nepal"],
    ["Structure", "Steel tower above the Seti River at Hemja"],
    ["Jump Height", "Roughly 70 to 80 m; sources differ, so check on the day"],
    ["From Lakeside", "About 20 to 25 minutes on the Baglung road"],
    ["Door to Door", "About 2½ hours"],
    ["Weight and Age", "Weight limits apply and the crew weighs everyone; under-18s need a parent's written consent"],
    ["Group Departure", "Every Sunday, or on any day the tower is open"],
  ],
  sections: [
    {
      heading: "Tower, Gorge or Bridge",
      paras: [
        "Pokhara has three bungee jumps. The Hemja tower is the most compact: a steel structure on open ground above the river, so you jump with the whole valley around you. Go Bungee Nepal jumps into the Seti gorge in the south of the city, and The Cliff at Kushma, two hours away, drops 228 m from a bridge over the Kali Gandaki.",
        "First-timers often choose Hemja; the bigger thrill-seekers save themselves for The Cliff.",
      ],
    },
    {
      heading: "Who Can Jump",
      paras: [BUNGEE_HEALTH, "Tell us your weight when you book and we will confirm it with the operator. Jumpers under 18 need written consent from a parent or guardian."],
    },
    {
      heading: "Combine It",
      paras: [
        "HighGround Nepal runs the ZipFlyer, the ATV rides and the Hemja Bungee from the same part of the valley, and combination tickets are available. A popular day starts with the ZipFlyer from Sarangkot, lands at Hemja and ends with the bungee.",
        "Ask us and we will plan the timing and the transfers.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private vehicle from your hotel to Hemja and back."],
    ["Bungee Jump", "One bungee jump from the tower with the operator's harness, cord, crew, briefing and taxes."],
  ],
  exclusions: [
    ["Photos and Video", "The operator's video and photos of your jump (see the add-ons)."],
    ["Meals", "Meals and snacks."],
    ["Travel Insurance", "Travel insurance that covers bungee jumping."],
  ],
  addons: [
    { title: "Jump Video", description: "The operator's video and photos of your jump.", unit: "person", pricePerUnit: 15 },
    { title: "Add the ZipFlyer", description: "Ride the ZipFlyer from Sarangkot down to Hemja before your jump, with the extra transfer to the top.", unit: "person", pricePerUnit: 75 },
  ],
  faqs: [
    {
      question: "How high is the Hemja bungee?",
      answer: "Roughly 70 to 80 m from the tower; sources differ, so ask the crew on the day. It is a shorter drop than the Seti gorge jump or The Cliff, which makes it a good first bungee.",
    },
    {
      question: "Can I do the ZipFlyer on the same day?",
      answer: "Yes. The ZipFlyer lands at Hemja, a few minutes from the tower, and the operator sells combination tickets. It is one of the add-ons on this page.",
    },
    {
      question: "Is it safe?",
      answer: "The crew weighs every jumper, chooses the cord and checks the harness before the jump. No adventure sport is free of risk, so be honest on the medical declaration and follow the crew's instructions.",
    },
  ],
  similar: ["zipflyer-in-pokhara", "bungee-jumping-with-go-bungee-nepal", "the-cliff-kushma-bungee-jump"],
  sectionText: {
    itinerary: "A bungee jump from the steel tower at Hemja on the Seti River, with transfers from your Pokhara hotel.",
    map: "Hemja on the Seti River, about 20 to 25 minutes north of Lakeside on the Baglung road. Tap the pin to see the site.",
  },
  meta: {
    title: "Hemja Bungee Jump from Pokhara | Big Sky Treks",
    description: "Bungee jump from the steel tower at Hemja above the Seti River, 20 minutes from Lakeside. A good first jump; pair it with the ZipFlyer.",
    keywords: "Hemja bungee,Hemja bungee jump,tower bungee Nepal,bungee jumping in Pokhara,HighGround Nepal bungee,Pokhara bungee price",
    tags: "Outdoor Activity,Bungee Jumping,Pokhara",
  },
};

// ── The Cliff, Kushma ───────────────────────────────────────────────────────

const theCliff: Activity = {
  base: POKHARA,
  title: "The Cliff Kushma Bungee Jump",
  slug: "the-cliff-kushma-bungee-jump",
  difficulty: "challenging",
  bestTime: "Sep-May",
  departureDay: "saturday",
  maxGroupSize: 16,
  stops: [KUSHMA_BRIDGE],
  site: KUSHMA_BRIDGE,
  dayTitle: "Drive from Pokhara to Kushma (690 m), the 228 m Bungee Jump at The Cliff over the Kali Gandaki and Back to Pokhara",
  paras: [
    "Pick-up from your hotel at 7 am for the drive west out of Pokhara on the Baglung highway, through Naudanda and down into the valley of the Modi Khola, then on to <strong>Kushma</strong>, the headquarters of Parbat district, about 57 km and two hours away. Just beyond the bazaar, a 520 m suspension bridge spans the gorge of the Kali Gandaki between Kushma and Balewa, and this is <strong>The Cliff</strong>.",
    "At The Cliff you check in, sign the declaration and are weighed, then the crew fits your harness and walks you out along the bridge to the jump platform. The drop is 228 m from the bridge to the river below, which the operator says makes it the second-highest bungee jump in the world. The jump is several seconds of free fall into the gorge before the cord stretches and you rebound, high above the Kali Gandaki.",
    "After the jump you are lowered and brought back up to the bridge, and there is time for lunch at The Cliff's restaurant on the rim of the gorge, and for the swing, which uses the same height, if you dare. In the early afternoon we drive back to Pokhara, and you are at your hotel by about 5 pm.",
  ],
  meals: "Lunch",
  schedule: [
    ["7:00 am", "Pick-up from your hotel."],
    ["9:00 am", "Arrive at The Cliff in Kushma: check-in, weigh-in and briefing."],
    ["10:00 am", "Out onto the bridge and the 228 m jump."],
    ["12:00 pm", "Lunch at The Cliff, and the swing for anyone who booked it."],
    ["2:30 pm", "Drive back to Pokhara."],
    ["5:00 pm", "Back at your hotel."],
  ],
  pricing: [["1-1", 245], ["2-5", 170], ["6-15", 150], ["16-100", 140]],
  overview: [
    "<strong>The Cliff Kushma Bungee Jump</strong> is the biggest jump in Nepal and one of the biggest anywhere: a 228 m drop from a 520 m suspension bridge over the gorge of the Kali Gandaki at Kushma, about two hours west of Pokhara. The operator, The Cliff, which opened in 2020, says it is the second-highest bungee jump in the world.",
    "It is a full day out from Pokhara, with a private vehicle there and back, the jump, and lunch on the rim of the gorge. The Cliff also runs a swing from the same height, which can be added on the day.",
  ],
  highlights: [
    ["A 228 m Jump", "From a bridge over the Kali Gandaki gorge, said by the operator to be the second-highest bungee in the world."],
    ["A 520 m Bridge", "Walk out along the suspension bridge between Kushma and Balewa to the jump platform."],
    ["The Kali Gandaki Gorge", "One of the great river gorges of Nepal, far below your feet."],
    ["The Swing", "The Cliff's swing from the same height, for anyone who wants a second thrill."],
    ["A Full Day Out", "A scenic drive west from Pokhara, with lunch at The Cliff."],
  ],
  facts: [
    ["Operator", "The Cliff, at the Kushma–Balewa bridge"],
    ["Jump Height", "228 m from the bridge to the river"],
    ["Bridge", "About 520 m long, across the Kali Gandaki between Kushma (Parbat) and Balewa (Baglung)"],
    ["Drive from Pokhara", "About 57 km, 2 hours each way"],
    ["Door to Door", "About 10 hours, 7 am to about 5 pm"],
    ["Weight and Age", "Weight limits apply and the crew weighs everyone; under-18s need a parent's written consent"],
    ["Season", "Most of the year; the monsoon road can be slow"],
    ["Group Departure", "Every Saturday, or on any day The Cliff is open"],
  ],
  sections: [
    {
      heading: "The Jump",
      paras: [
        "You walk out along the bridge, harnessed and checked, to the jump platform over the deepest part of the gorge. The free fall from 228 m lasts several seconds, much longer than on a lower jump, before the cord begins to take your weight.",
        "After the rebounds settle you are brought back to the bridge. Most people need a few minutes on solid ground afterwards; there is a restaurant at The Cliff for exactly that.",
      ],
    },
    {
      heading: "Who Can Jump",
      paras: [BUNGEE_HEALTH, "Tell us your weight when you book and we will confirm the limits with the operator. Jumpers under 18 need written consent from a parent or guardian."],
    },
    {
      heading: "The Drive",
      paras: [
        "The road from Pokhara to Kushma follows the Baglung highway west through Naudanda and Lumle, with views back to the Annapurnas on clear mornings, then drops to the Modi Khola and climbs again to Kushma, a market town on a terrace above the Kali Gandaki.",
        "It takes about two hours each way, sometimes longer in the monsoon, when landslides can slow the road.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van from Pokhara to Kushma and back, about 57 km each way."],
    ["Bungee Jump", "One 228 m bungee jump with the operator's harness, cord, crew, briefing and taxes."],
    ["Lunch", "Lunch at The Cliff's restaurant on the rim of the gorge."],
  ],
  exclusions: [
    ["The Swing and Extras", "The swing, a second jump and the operator's other activities, available as add-ons or on the day."],
    ["Photos and Video", "The operator's video of your jump."],
    ["Travel Insurance", "Travel insurance that covers bungee jumping."],
  ],
  addons: [
    { title: "The Swing", description: "The Cliff's swing from the same bridge after your jump.", unit: "person", pricePerUnit: 70 },
    { title: "Jump Video", description: "The operator's video and photos of your jump.", unit: "person", pricePerUnit: 20 },
  ],
  faqs: [
    {
      question: "Is The Cliff really the second-highest bungee in the world?",
      answer: "That is the operator's claim, for a 228 m drop from the bridge to the river. It is certainly the highest bungee in Nepal, well above the 160 m jump at The Last Resort near Kathmandu.",
    },
    {
      question: "How far is it from Pokhara?",
      answer: "About 57 km, two hours each way by road, so it is a full day out. We drive you there and back privately.",
    },
    {
      question: "Can I do the swing as well?",
      answer: "Yes. The Cliff runs a swing from the same height, and you can book it as an add-on or on the day if there is time.",
    },
  ],
  similar: ["bungee-jumping-with-go-bungee-nepal", "hemja-bungee-jump", "bungee-jumping-near-kathmandu"],
  sectionText: {
    itinerary: "A day trip from Pokhara to The Cliff at Kushma for the 228 m bungee jump over the Kali Gandaki, with private transport and lunch.",
    map: "The Cliff at the Kushma–Balewa bridge over the Kali Gandaki, about 57 km west of Pokhara. Tap the pin to see the site.",
  },
  meta: {
    title: "The Cliff Kushma Bungee Jump: 228 m from Pokhara | Big Sky Treks",
    description: "Jump 228 m from the Kushma–Balewa bridge over the Kali Gandaki at The Cliff, Nepal's highest bungee. A day trip from Pokhara with transport and lunch.",
    keywords: "The Cliff Kushma,Kushma bungee jump,228 m bungee Nepal,highest bungee Nepal,Kali Gandaki bungee,bungee from Pokhara",
    tags: "Outdoor Activity,Bungee Jumping,Kushma",
  },
};

// ── ATV Adventure ───────────────────────────────────────────────────────────

const atv: Activity = {
  base: POKHARA,
  title: "ATV Adventure in Pokhara",
  slug: "atv-adventure-in-pokhara",
  difficulty: "moderate",
  bestTime: "Sep-May",
  departureDay: "wednesday",
  maxGroupSize: 12,
  stops: [ZIPFLYER_TOP],
  site: ZIPFLYER_TOP,
  guide: ESCORT,
  dayTitle: "Drive to the ATV Base beside the ZipFlyer Launch at Sarangkot (1,550 m) and Ride the Forest and Village Tracks on a Quad Bike",
  paras: [
    "Pick-up from your hotel and a drive up the north side of the Sarangkot ridge to the <strong>ATV base</strong> run by HighGround Nepal, beside the ZipFlyer launch. The crew briefs you on the controls, the route and the rules, fits your helmet and lets you practise on a short circuit until you are comfortable with the machine.",
    "Then you set off behind a lead rider on the trail: about 8 km of dirt tracks over roughly an hour through the forest and the farming hamlets on the slopes of Sarangkot, with ruts, puddles and short climbs to keep it interesting and the Annapurna range opening up across the valley whenever the trees clear. The pace is set to the slowest rider, and there are stops for photos.",
    "Back at the base you hand in your helmet and wash off the mud, and our escort drives you down to your hotel, about two and a half to three hours after pick-up. The ZipFlyer starts from the same base, so the two make a good pair.",
  ],
  meals: "Not included",
  schedule: [
    ["Slot time", "Pick-up from your hotel; rides run through the day."],
    ["+30 min", "Arrive at the ATV base: briefing, helmet and practice."],
    ["+45 min", "The ride, about an hour on forest and village tracks."],
    ["+2 hours", "Back at the base."],
    ["+2½ hours", "Back at your hotel."],
  ],
  pricing: [["1-1", 95], ["2-5", 85], ["6-15", 80], ["16-100", 75]],
  overview: [
    "The <strong>ATV Adventure in Pokhara</strong> is an hour on a quad bike on the dirt tracks of the Sarangkot ridge, through forest and farming hamlets, with the Annapurnas across the valley. Run by HighGround Nepal from beside the ZipFlyer launch, it starts with a briefing and practice, so no experience is needed, just a driving licence.",
    "Expect mud, ruts and a few short climbs, at a pace set to the group. We arrange the booking and the transfers, and you can pair it with the ZipFlyer from the same base.",
  ],
  highlights: [
    ["An Hour Off-Road", "About 8 km of forest and village tracks on the slopes of Sarangkot."],
    ["The Annapurnas Across the Valley", "Views of the range whenever the trees open."],
    ["No Experience Needed", "A briefing and a practice circuit before you set off."],
    ["Mud and Ruts", "Enough rough ground to make it fun, at a pace set to the group."],
    ["Pair It with the ZipFlyer", "The ZipFlyer launches from the same base."],
  ],
  facts: [
    ["Operator", "HighGround Nepal, beside the ZipFlyer launch on Sarangkot"],
    ["Ride", "About 8 km and an hour on forest and village tracks; longer routes on request"],
    ["Door to Door", "About 2½ to 3 hours"],
    ["Licence", "A valid driving licence is required to drive; passengers can ride with a driver"],
    ["Age", "The operator sets a minimum age for drivers and passengers; tell us the ages in your group"],
    ["Season", "Most of the year; the tracks are deep in mud in the monsoon"],
    ["Group Departure", "Every Wednesday, or on any day the operator is running"],
  ],
  sections: [
    {
      heading: "What to Expect",
      paras: [
        "The machines are automatic quad bikes, easy to drive once you have had the practice run. The track is a mix of forest trail, farm track and village lanes, with some rutted and muddy sections and short, steep climbs.",
        "The lead rider sets the pace to the slowest in the group, and there are stops for photos where the view opens out.",
      ],
    },
    {
      heading: "Safety",
      paras: [
        "Everyone wears a helmet, and the crew briefs you on the controls and the rules before you set off. Drive within your ability, follow the lead rider and keep your distance from the bike in front.",
        "The ride is not suitable for anyone with back problems or in pregnancy.",
      ],
    },
    {
      heading: "What to Wear",
      paras: [
        "Wear clothes you do not mind getting muddy, long trousers and closed shoes. Sunglasses help keep the dust and mud out of your eyes, and a change of clothes for afterwards is a good idea.",
        "Leave valuables with our escort; phones can come in a zipped pocket for photos at the stops.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private vehicle from your hotel to the ATV base and back."],
    ["ATV Ride", "About an hour's guided ATV ride with a lead rider, helmet, fuel, briefing and the operator's taxes."],
  ],
  exclusions: [
    ["Meals", "Meals and snacks."],
    ["Damage", "Any damage to the machine through careless driving, as set out in the operator's terms."],
  ],
  addons: [
    { title: "Add the ZipFlyer", description: "Ride the ZipFlyer from the same base down to Hemja after your ATV ride.", unit: "person", pricePerUnit: 75 },
    { title: "Longer Ride", description: "A two-hour route further along the ridge, where the operator is running it.", unit: "person", pricePerUnit: 40 },
  ],
  faqs: [
    {
      question: "Do I need a driving licence?",
      answer: "Yes, to drive the ATV. Anyone without a licence can ride as a passenger behind a driver.",
    },
    {
      question: "Is it suitable for beginners?",
      answer: "Yes. The machines are automatic, and the crew gives you a briefing and a practice run before the trail. The pace is set to the slowest rider.",
    },
    {
      question: "Will I get muddy?",
      answer: "Probably, especially after rain. Wear old clothes and bring a change.",
    },
  ],
  similar: ["zipflyer-in-pokhara", "cycling-and-mountain-biking-in-pokhara", "hemja-bungee-jump"],
  sectionText: {
    itinerary: "An hour's ATV ride on the forest and village tracks of Sarangkot, with transfers from your Pokhara hotel.",
    map: "The ATV base beside the ZipFlyer launch on the north side of Sarangkot. Tap the pin to see the site.",
  },
  meta: {
    title: "ATV Adventure in Pokhara: Quad Biking on Sarangkot | Big Sky Treks",
    description: "An hour's ATV ride on the forest and village tracks of Sarangkot, facing the Annapurnas, with a briefing, helmet and hotel transfers.",
    keywords: "ATV Pokhara,ATV adventure Pokhara,quad bike Pokhara,Sarangkot ATV,HighGround Nepal ATV,off road Pokhara",
    tags: "Outdoor Activity,ATV,Pokhara",
  },
};

// ── Boating and Kayaking on Phewa Lake ──────────────────────────────────────

const phewaBoating: Activity = {
  base: POKHARA,
  heroImage: P.phewaBoats.id,
  gallery: [
    g(P.phewaBoats, C.phewaBoats),
    g(P.phewaMist, C.phewaMist),
    g(P.phewaDawn, C.phewaDawn),
    g(P.peacePagoda, "The World Peace Pagoda above the forested south shore, where you paddle to Anadu."),
  ],
  title: "Boating and Kayaking on Phewa Lake",
  slug: "boating-and-kayaking-on-phewa-lake",
  difficulty: "easy",
  bestTime: "Sep-May",
  departureDay: "sunday",
  maxGroupSize: 16,
  stops: [LAKESIDE, TAL_BARAHI, ANADU],
  site: LAKESIDE,
  dayTitle: "A Rowing Boat to Tal Barahi, then Kayaks along the Forested South Shore of Phewa Lake to Anadu and Back",
  paras: [
    "Your guide meets you at <strong>Lakeside</strong> at 8 am, when the lake is calm and often still misty, and the morning starts in one of the painted wooden rowing boats. Your boatman rows you out to the island temple of <strong>Tal Barahi</strong>, where pilgrims are already making their offerings, and back to the shore.",
    "Then you swap to sit-on-top kayaks. After a short lesson from the instructor on holding the paddle, steering and getting back on if you fall off, you paddle out across the lake towards its quiet southern shore, where the forest of Raniban comes down to the water below the World Peace Pagoda. On a clear morning the Annapurna range and Machhapuchhre are reflected in the water ahead of you.",
    "You land at <strong>Anadu</strong> on the south shore for tea at a lakeside café, then paddle back to Lakeside, about an hour each way at an easy pace. The morning ends at about noon, before the afternoon wind picks up.",
  ],
  meals: "Tea and a snack",
  schedule: [
    ["8:00 am", "Meet your guide in Lakeside; rowing boat to Tal Barahi and back."],
    ["9:00 am", "Kayak lesson and paddle across the lake to the south shore."],
    ["10:15 am", "Tea at a café in Anadu."],
    ["11:00 am", "Paddle back to Lakeside."],
    ["12:00 pm", "Back in Lakeside."],
  ],
  pricing: [["1-1", 55], ["2-5", 40], ["6-15", 35], ["16-100", 30]],
  overview: [
    "<strong>Boating and kayaking on Phewa Lake</strong> spends a calm morning on Pokhara's great lake: a traditional rowing boat out to the island temple of <strong>Tal Barahi</strong>, then sit-on-top kayaks across the water to the forested south shore below the World Peace Pagoda, with tea at <strong>Anadu</strong> before the paddle back.",
    "No paddling experience is needed: an instructor gives you a lesson before you set off and stays with the group. It is an easy, quiet way to see the lake and its reflections, and you are back in Lakeside by noon.",
  ],
  highlights: [
    ["Tal Barahi by Rowing Boat", "A painted wooden boat to the island temple at the start of the day."],
    ["Kayaks on Calm Water", "Sit-on-top kayaks with an instructor, on the lake before the wind picks up."],
    ["The Quiet South Shore", "The forest of Raniban running down to the water below the Peace Pagoda."],
    ["Mountain Reflections", "The Annapurnas and Machhapuchhre in the still water on clear mornings."],
    ["Tea at Anadu", "A break at a lakeside café on the far shore."],
  ],
  facts: [
    ["Where", "Phewa Lake, from Lakeside to Tal Barahi and the south shore at Anadu"],
    ["Time on the Water", "About 3½ hours: a rowing boat and about 2 hours of kayaking"],
    ["Boats", "A traditional rowing boat with a boatman, then sit-on-top kayaks with an instructor"],
    ["Experience", "None needed; a lesson before you start"],
    ["Season", "Most of the year; mornings are calmest"],
    ["Group Departure", "Every Sunday, or on any morning as a private trip"],
  ],
  sections: [
    {
      heading: "On the Water",
      paras: [
        "Phewa Lake is calmest in the morning; by early afternoon a breeze usually picks up from the south-west, which is why the trip finishes by noon. The kayaks are stable sit-on-top boats, hard to capsize, and easy to climb back onto if you do fall off.",
        "Everyone wears a life jacket, and the instructor stays with the group throughout.",
      ],
    },
    {
      heading: "Respecting the Lake",
      paras: [
        "Phewa Lake is a protected wetland and the source of Pokhara's character. Take all litter back with you, keep away from the fishermen's nets, and give the pilgrim boats room near Tal Barahi.",
        "At Tal Barahi, take off your shoes before entering the temple and do not photograph inside the shrine.",
      ],
    },
    {
      heading: "What to Wear and Bring",
      paras: [
        "Wear quick-drying clothes and sandals, and bring a hat, sunglasses and sunscreen: the sun reflects strongly off the water. A light jacket helps on cool mornings.",
        "Phones and cameras should go in a dry bag, which we provide.",
      ],
    },
  ],
  inclusions: [
    ["Boats", "A rowing boat with its boatman to Tal Barahi, and sit-on-top kayaks with paddles and life jackets for about two hours."],
    ["Kayak Instructor", "A kayak instructor who teaches you before you set off and paddles with the group."],
    ["Tea and Snack", "Tea or coffee and a snack at a lakeside café at Anadu."],
  ],
  exclusions: [
    ["Meals", "Breakfast and lunch."],
    ["Stand-Up Paddleboard", "Stand-up paddleboards, available as an add-on."],
  ],
  addons: [
    { title: "Stand-Up Paddleboard", description: "Swap the kayak for a stand-up paddleboard for part of the morning, with the instructor.", unit: "person", pricePerUnit: 10 },
    { title: "Walk Up to the Peace Pagoda", description: "From Anadu, walk up through the forest to the World Peace Pagoda (about 45 minutes each way) before paddling back.", unit: "group", pricePerUnit: 15 },
  ],
  faqs: [
    {
      question: "Do I need to be able to swim?",
      answer: "It is better if you can, but everyone wears a life jacket, the kayaks are stable and the instructor stays with you. Tell us if you are not confident in water and we will keep you in the rowing boat.",
    },
    {
      question: "Can children join?",
      answer: "Yes. Children can share a double kayak with an adult, or stay in the rowing boat with the boatman.",
    },
    {
      question: "Why does it finish at noon?",
      answer: "Because the lake is calm in the morning and a breeze usually picks up in the early afternoon, which makes paddling harder work.",
    },
  ],
  similar: ["boating-and-kayaking-on-begnas-lake", "seti-river-rafting", "birdwatching-in-pokhara"],
  sectionText: {
    itinerary: "A morning on Phewa Lake by rowing boat and kayak, from Lakeside to Tal Barahi and across to the south shore at Anadu, with an instructor.",
    map: "Lakeside, the island temple of Tal Barahi and the landing at Anadu on the south shore of Phewa Lake. Tap a pin to see the place.",
  },
  meta: {
    title: "Boating and Kayaking on Phewa Lake, Pokhara | Big Sky Treks",
    description: "A morning on Phewa Lake: a rowing boat to Tal Barahi, then kayaks with an instructor to the forested south shore at Anadu. No experience needed.",
    keywords: "Phewa Lake boating,kayaking Phewa Lake,Pokhara kayaking,Phewa Lake boat,Tal Barahi boat,stand up paddle Pokhara",
    tags: "Outdoor Activity,Boating,Pokhara",
  },
};

// ── Boating and Kayaking on Begnas Lake ─────────────────────────────────────

const begnasBoating: Activity = {
  base: POKHARA,
  title: "Boating and Kayaking on Begnas Lake",
  slug: "boating-and-kayaking-on-begnas-lake",
  difficulty: "easy",
  bestTime: "Sep-May",
  departureDay: "thursday",
  maxGroupSize: 16,
  stops: [BEGNAS, PANCHBHAIYA],
  site: PANCHBHAIYA,
  dayTitle: "Drive to Begnas Lake (700 m), a Rowing Boat and Kayaks on the Lake, Lunch by the Water and the View Tower on Panchbhaiya Danda",
  paras: [
    "Pick-up from your hotel at 8:30 am and a drive of about forty-five minutes east across the Pokhara valley to <strong>Begnas Lake</strong>, the second-largest of the valley's lakes and far quieter than Phewa, ringed by forest, rice terraces and the fish ponds of the farming villages around it.",
    "From the boat station by the dam at the western end, a boatman rows you out onto the lake, past the floating fish-farm cages and along the forested shore. Then you swap to sit-on-top kayaks for an hour and a half with an instructor, who gives you a lesson first, exploring the inlets and reed beds where herons, egrets and kingfishers fish. On clear days the Annapurnas rise beyond the far shore.",
    "Lunch is a fish curry, the lake's speciality, at a restaurant by the water (vegetarian on request). In the afternoon you walk up for about forty-five minutes onto <strong>Panchbhaiya Danda</strong>, the wooded ridge that divides Begnas from Rupa Lake, for the view of both lakes from the tower on top, before the drive back to your hotel at about 4 pm.",
  ],
  meals: "Lunch",
  schedule: [
    ["8:30 am", "Pick-up from your hotel."],
    ["9:15 am", "A rowing boat on Begnas Lake."],
    ["10:30 am", "Kayak lesson and an hour and a half on the lake."],
    ["12:30 pm", "Fish-curry lunch by the water."],
    ["1:45 pm", "Walk up to the view tower on Panchbhaiya Danda."],
    ["3:15 pm", "Drive back to Pokhara."],
    ["4:00 pm", "Back at your hotel."],
  ],
  pricing: [["1-1", 95], ["2-5", 65], ["6-15", 55], ["16-100", 50]],
  overview: [
    "<strong>Boating and kayaking on Begnas Lake</strong> takes you to Pokhara's quieter second lake, forty-five minutes east of the city, for a day on the water away from the crowds of Phewa. A traditional rowing boat, then an hour and a half in sit-on-top kayaks with an instructor, explore the forested shore and the reed beds full of birds.",
    "After a fish-curry lunch by the lake you walk up to the view tower on <strong>Panchbhaiya Danda</strong>, the ridge between Begnas and Rupa, for the view of both lakes. Transport, the boats, the instructor and lunch are included.",
  ],
  highlights: [
    ["A Quiet Lake", "Begnas, far less busy than Phewa, ringed by forest, terraces and fish ponds."],
    ["Rowing Boat and Kayaks", "A boatman first, then an hour and a half paddling yourself with an instructor."],
    ["Birds of the Reed Beds", "Herons, egrets and kingfishers along the quiet inlets."],
    ["Fish-Curry Lunch", "The lake's speciality, at a restaurant by the water."],
    ["Between Two Lakes", "The view of Begnas and Rupa from the tower on Panchbhaiya Danda."],
  ],
  facts: [
    ["Where", "Begnas Lake, about 15 km east of Pokhara, and Panchbhaiya Danda"],
    ["Drive", "About 45 minutes each way"],
    ["Time on the Water", "About 2½ hours: a rowing boat and about 1½ hours of kayaking"],
    ["Walking", "About an hour and a half, up to the view tower and back"],
    ["Door to Door", "About 7½ hours, 8:30 am to about 4 pm"],
    ["Group Departure", "Every Thursday, or as a private trip on any day"],
  ],
  sections: [
    {
      heading: "Begnas and Rupa",
      paras: [
        "Begnas and Rupa are the two largest of the lakes east of Pokhara, part of the Lake Cluster of Pokhara Valley that was listed as a Ramsar wetland in 2016. The villages around them farm rice and raise fish in cages on the lake and in ponds along its edges.",
        "Panchbhaiya Danda, the ridge between them, is a short walk from the boat station, and its tower looks down on both lakes, with the Annapurna range beyond.",
      ],
    },
    {
      heading: "On the Water",
      paras: [
        "Begnas is calm in the morning, and the kayaks are stable sit-on-top boats that are hard to capsize. Everyone wears a life jacket, and the instructor stays with the group.",
        "Keep clear of the fish-farm cages and the fishermen's nets, and give the reed beds a wide berth where birds are nesting.",
      ],
    },
    {
      heading: "What to Wear and Bring",
      paras: [
        "Wear quick-drying clothes and sandals for the boats, with walking shoes for the ridge. Bring a hat, sunglasses, sunscreen and binoculars if you have them.",
        "Phones and cameras go in a dry bag, which we provide.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van from your hotel to Begnas Lake and back."],
    ["Boats", "A rowing boat with its boatman, and sit-on-top kayaks with paddles and life jackets for about an hour and a half."],
    ["Kayak Instructor", "A kayak instructor who teaches you and paddles with the group."],
    ["Lunch", "A fish-curry lunch by the lake, or a vegetarian meal on request."],
  ],
  exclusions: [["Other Meals", "Breakfast and dinner."]],
  addons: [
    { title: "Rupa Lake", description: "Walk on from the ridge down to Rupa Lake, a smaller lake known for its birds, before the drive back.", unit: "group", pricePerUnit: 10 },
    { title: "Birding Guide", description: "A specialist birdwatching guide with a spotting scope for the day.", unit: "group", pricePerUnit: 40 },
  ],
  faqs: [
    {
      question: "How is Begnas different from Phewa?",
      answer: "Begnas is smaller, quieter and more rural, with farming villages, fish ponds and forest around it instead of hotels. It is the better choice for a peaceful day on the water.",
    },
    {
      question: "Do I need any kayaking experience?",
      answer: "No. The instructor gives you a lesson before you start, the kayaks are stable, and everyone wears a life jacket.",
    },
    {
      question: "Can children join?",
      answer: "Yes. Children can share a double kayak with an adult, or stay in the rowing boat.",
    },
  ],
  similar: ["boating-and-kayaking-on-phewa-lake", "birdwatching-in-pokhara", "pokhara-valley-lake-tour"],
  sectionText: {
    itinerary: "A day on Begnas Lake by rowing boat and kayak, with a fish-curry lunch and the view tower on Panchbhaiya Danda, with transport from your Pokhara hotel.",
    map: "Begnas Lake, about 15 km east of Pokhara, and the view tower on Panchbhaiya Danda between Begnas and Rupa. Tap a pin to see the place.",
  },
  meta: {
    title: "Boating and Kayaking on Begnas Lake, Pokhara | Big Sky Treks",
    description: "A quiet day on Begnas Lake: a rowing boat, kayaks with an instructor, a fish-curry lunch and the view of Begnas and Rupa from Panchbhaiya Danda.",
    keywords: "Begnas Lake boating,kayaking Begnas Lake,Begnas Lake Pokhara,Rupa Lake,Panchbhaiya Danda,Pokhara kayaking",
    tags: "Outdoor Activity,Boating,Pokhara",
  },
};

// ── Cycling and Mountain Biking ─────────────────────────────────────────────

const cycling: Activity = {
  base: POKHARA,
  heroImage: P.sarangkotTower.id,
  gallery: [
    g(P.sarangkotTower, "The Sarangkot viewpoint, where the ride starts with sunrise."),
    g(P.phewaDawn, C.phewaDawn),
    g(P.terraces, "Terraced fields and farmhouses, like the villages on the descent from Kaskikot to Phewa Lake."),
    g(P.phewaBoats, "Lakeside on Phewa Lake, where the ride ends."),
  ],
  title: "Cycling and Mountain Biking in Pokhara",
  slug: "cycling-and-mountain-biking-in-pokhara",
  difficulty: "moderate",
  bestTime: "Oct-May",
  departureDay: "tuesday",
  maxGroupSize: 12,
  stops: [SARANGKOT, KASKIKOT, PAME, LAKESIDE],
  site: KASKIKOT,
  dayTitle: "Shuttle to Sarangkot (1,592 m) for Sunrise, Ride the Ridge to Kaskikot (1,735 m), Descend to Pame and Cycle the Shore of Phewa Lake to Lakeside",
  paras: [
    "An early start: a van collects you and the bikes about an hour before sunrise and shuttles you up to <strong>Sarangkot (1,592 m)</strong> for the sunrise over Dhaulagiri, the Annapurnas and Machhapuchhre. After a quick breakfast your guide checks your bike, a hardtail or full-suspension mountain bike with a helmet, and runs through the day's route.",
    "The ride heads west along the ridge on jeep tracks and village trails, with short climbs and fast stretches, through farming hamlets and patches of forest, to <strong>Kaskikot (1,735 m)</strong>, the hilltop of the old kings of Kaski, now crowned by a temple of Kalika, with a wide view over the valley and the mountains.",
    "From Kaskikot the real descent begins: rocky trails and switchbacks down through terraced fields and villages to <strong>Pame</strong>, at the quiet north-west end of Phewa Lake, about 900 m below. The last stretch is an easy ride along the north shore of the lake, past rice fields and reed beds, back to <strong>Lakeside</strong> for lunch, at about 1 pm.",
  ],
  meals: "Breakfast and lunch",
  schedule: [
    ["5:00 am", "Pick-up with the bikes, about an hour before sunrise."],
    ["6:00 am", "Sunrise at Sarangkot, then breakfast and a bike check."],
    ["7:30 am", "Ride the ridge west to Kaskikot."],
    ["9:30 am", "Descend through the villages to Pame."],
    ["11:30 am", "Cycle the north shore of Phewa Lake to Lakeside."],
    ["12:30 pm", "Lunch in Lakeside."],
  ],
  pricing: [["1-1", 120], ["2-5", 90], ["6-15", 80], ["16-100", 75]],
  overview: [
    "<strong>Cycling and mountain biking in Pokhara</strong> starts the best way: with sunrise at Sarangkot. A van carries you and the bikes up before dawn, then you ride the ridge west on jeep tracks and village trails to the old hilltop fort of <strong>Kaskikot</strong>, and descend about 900 m on rocky switchbacks through the terraced villages to <strong>Pame</strong> at the end of Phewa Lake, before an easy cruise along the shore to Lakeside.",
    "It is mostly downhill, with a few short climbs on the ridge, and suits anyone who rides off-road with some confidence. Good mountain bikes, helmets, a guide, breakfast and lunch are included.",
  ],
  highlights: [
    ["Sunrise at Sarangkot", "The Annapurna range at first light before you start riding."],
    ["The Ridge to Kaskikot", "Jeep tracks and trails along the ridge to the hilltop of the old Kaski kings."],
    ["A 900 m Descent", "Rocky switchbacks through terraced villages down to Phewa Lake."],
    ["The Shore of Phewa", "An easy ride past rice fields and reed beds back to Lakeside."],
    ["Good Bikes", "Hardtail or full-suspension mountain bikes and helmets, checked before you ride."],
  ],
  facts: [
    ["Route", "Sarangkot, Kaskikot, Pame and the north shore of Phewa Lake to Lakeside"],
    ["Distance", "About 25 to 30 km"],
    ["Climbing and Descent", "Some short climbs on the ridge; about 900 m of descent"],
    ["Riding Time", "About 5 hours with stops"],
    ["Door to Door", "About 7½ hours, from before dawn to lunch"],
    ["Bikes", "Hardtail or full-suspension mountain bikes, helmets and gloves"],
    ["Group Departure", "Every Tuesday, or as a private ride on any day"],
  ],
  sections: [
    {
      heading: "The Ride and Difficulty",
      paras: [
        "The route is mostly downhill, but the trails are rocky and steep in places, with loose stones, roots and tight switchbacks on the descent from Kaskikot. You need to be comfortable riding off-road and braking on steep ground; the guide shows you the line and you can walk any section you prefer.",
        "Beginners who want something gentler can ask for an easy ride around Phewa Lake on village roads instead.",
      ],
    },
    {
      heading: "Safety",
      paras: [
        "Everyone wears a helmet, and the guide checks the bikes and brakes before the ride and carries tools and spare tubes. A support vehicle can collect anyone who wants to stop.",
        "Ride within your ability, keep your distance from the rider in front, and watch for animals, children and vehicles in the villages.",
      ],
    },
    {
      heading: "What to Wear and Bring",
      paras: [
        "Wear padded cycling shorts or comfortable trousers, a light warm layer for the dawn at Sarangkot, closed shoes with a good grip and gloves. Bring sunglasses, sunscreen and a water bottle.",
        "Your guide carries a small first-aid kit, a pump and tools.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A van shuttle with the bikes from your hotel to Sarangkot before dawn."],
    ["Mountain Bike", "A hardtail or full-suspension mountain bike, helmet and gloves, checked before the ride."],
    ["Cycling Guide", "An experienced mountain-bike guide who leads the ride and carries tools and spares."],
    ["Meals", "Breakfast at Sarangkot and lunch in Lakeside."],
  ],
  exclusions: [["Dinner", "Dinner, and any food beyond the meals named in the inclusions."]],
  addons: [
    { title: "Raft the Seti", description: "Finish the ride at the Upper Seti and raft back towards the city instead of riding the lake shore.", unit: "person", pricePerUnit: 60 },
    { title: "Full-Suspension Bike", description: "A full-suspension bike in place of the hardtail.", unit: "person", pricePerUnit: 15 },
  ],
  faqs: [
    {
      question: "How fit do I need to be?",
      answer: "Moderately. The route is mostly downhill, but there are short climbs on the ridge and the descent needs strength and concentration. Riding off-road experience helps.",
    },
    {
      question: "Can I bring my own bike?",
      answer: "Yes, and the price is lower; ask us. The van carries your bike to Sarangkot with ours.",
    },
    {
      question: "Is there an easier ride?",
      answer: "Yes. We can arrange a gentle ride around Phewa Lake on village roads and lanes for beginners and families. Ask us when you book.",
    },
  ],
  similar: ["atv-adventure-in-pokhara", "seti-river-rafting", "horse-riding-in-pokhara"],
  sectionText: {
    itinerary: "A sunrise at Sarangkot and a mountain-bike ride along the ridge to Kaskikot and down to Phewa Lake, with a guide, bikes and meals.",
    map: "Sarangkot and Kaskikot on the ridge above Phewa Lake, Pame at the north-west end of the lake and the shore back to Lakeside. Tap a pin to see the place.",
  },
  meta: {
    title: "Cycling and Mountain Biking in Pokhara | Big Sky Treks",
    description: "Sunrise at Sarangkot, then a mountain-bike ride along the ridge to Kaskikot and 900 m down to Phewa Lake. Bikes, guide, breakfast and lunch included.",
    keywords: "mountain biking Pokhara,cycling Pokhara,Sarangkot downhill bike,Pokhara MTB tour,Kaskikot bike ride,bike rental Pokhara",
    tags: "Outdoor Activity,Mountain Biking,Pokhara",
  },
};

// ── Horse Riding ────────────────────────────────────────────────────────────

const horseRiding: Activity = {
  base: POKHARA,
  heroImage: P.sarangkotTower.id,
  gallery: [
    g(P.sarangkotTower, "The viewpoint at Sarangkot, where you stop for tea before riding back down."),
    g(P.phewaDawn, C.phewaDawn),
    g(P.terraces, "Terraced fields and farmhouses, like the villages you ride through above Phewa Lake."),
    g(P.phewaBoats, "Lakeside on Phewa Lake, where the ride begins and ends."),
  ],
  title: "Horse Riding in Pokhara",
  slug: "horse-riding-in-pokhara",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "friday",
  maxGroupSize: 8,
  stops: [LAKESIDE, SARANGKOT],
  site: SARANGKOT,
  dayTitle: "Ride from Lakeside through the Villages and Forest to Sarangkot (1,592 m), a Break with the View and the Ride Back Down",
  paras: [
    "Your guide and the horse handlers meet you in <strong>Lakeside</strong> at 8 am, where you are matched with a horse by your size and experience and shown how to sit, steer and stop. The horses are calm, sure-footed hill ponies used to the trail, and each rider has a handler walking alongside who can lead the horse whenever you want.",
    "The ride leaves the lake shore and climbs gradually through the farming villages and patches of forest on the slopes north of Phewa Lake, on stone paths and dirt trails, with the lake falling away behind you. It takes about two hours to reach <strong>Sarangkot (1,592 m)</strong>, the ridge-top viewpoint, where you dismount for tea and the view of the Annapurna range and Machhapuchhre across the valley.",
    "After a break of about half an hour you ride back down by a slightly different path, with the lake and Lakeside ahead of you, reaching the shore at about 1 pm. The whole ride takes about five hours, and the pace is gentle throughout.",
  ],
  meals: "Tea and a snack",
  schedule: [
    ["8:00 am", "Meet the horses and handlers in Lakeside; a short lesson."],
    ["8:30 am", "Ride up through the villages and forest."],
    ["10:30 am", "Arrive at Sarangkot: tea and the view."],
    ["11:00 am", "Ride back down towards the lake."],
    ["1:00 pm", "Back in Lakeside."],
  ],
  pricing: [["1-1", 150], ["2-5", 130], ["6-15", 120], ["16-100", 115]],
  overview: [
    "<strong>Horse riding in Pokhara</strong> takes you from the shore of Phewa Lake up through the hill villages to the viewpoint of <strong>Sarangkot</strong> on a calm, sure-footed hill pony, with a handler walking beside every rider. At the top you stop for tea with the Annapurna range and Machhapuchhre in front of you, then ride back down to the lake.",
    "No riding experience is needed: you are shown the basics before you set off and the pace is gentle all the way. It is a lovely way for families and anyone who prefers not to walk to reach the best view in Pokhara.",
  ],
  highlights: [
    ["Ride to Sarangkot", "From the lake shore up to Pokhara's classic viewpoint on horseback."],
    ["A Handler Beside You", "Every rider has a handler walking alongside, so no experience is needed."],
    ["Hill Villages and Forest", "Stone paths through farming hamlets and woods above Phewa Lake."],
    ["Tea with the View", "A break at Sarangkot facing the Annapurnas and Machhapuchhre."],
    ["Good for Families", "A gentle pace that suits children and first-time riders."],
  ],
  facts: [
    ["Route", "Lakeside to Sarangkot and back, through the villages north of Phewa Lake"],
    ["Riding Time", "About 4 hours, with a 30-minute break at the top"],
    ["Door to Door", "About 5 hours, 8 am to about 1 pm"],
    ["Horses", "Calm hill ponies, each with a handler on foot"],
    ["Experience", "None needed; a short lesson before you start"],
    ["Weight and Age", "Tell us the weight and age of each rider; the stable matches horses to riders and may set limits"],
    ["Group Departure", "Every Friday, or as a private ride on any day"],
  ],
  sections: [
    {
      heading: "The Horses",
      paras: [
        "The horses are small, sure-footed hill ponies used to the steep, stony trails around Pokhara. Each has a handler who walks beside it the whole way and can lead it on the steeper sections or whenever you prefer.",
        "Riders are matched to horses by size and experience. Experienced riders can ask for more freedom on the easier sections.",
      ],
    },
    {
      heading: "Who Can Ride",
      paras: [
        "Anyone who is comfortable sitting on a horse for a few hours can join, including children with an adult. The ride is not suitable in pregnancy or for anyone with back or hip problems.",
        "Tell us the weight and age of everyone in your group when you book, so the stable can match the horses.",
      ],
    },
    {
      heading: "What to Wear",
      paras: [
        "Wear long trousers that will not chafe, closed shoes with a small heel, and a hat and sunscreen. A light jacket helps at Sarangkot, which is cooler than the lake.",
        "Riding helmets are provided.",
      ],
    },
  ],
  inclusions: [
    ["Horse and Handler", "A horse for each rider with its handler on foot, saddle and riding helmet."],
    ["Riding Guide", "A guide who rides or walks with the group and explains the villages and the view."],
    ["Tea and Snack", "Tea or coffee and a snack at Sarangkot."],
  ],
  exclusions: [["Meals", "Breakfast and lunch."]],
  addons: [
    { title: "Sunrise Ride", description: "An earlier start to reach Sarangkot for sunrise, with breakfast at the top in place of the tea.", unit: "person", pricePerUnit: 25 },
    { title: "Lunch in Lakeside", description: "Lunch at a Lakeside restaurant after the ride.", unit: "person", pricePerUnit: 12 },
  ],
  faqs: [
    {
      question: "I have never ridden before. Can I join?",
      answer: "Yes. You get a short lesson before you start, the horses are calm, and a handler walks beside you the whole way and can lead your horse.",
    },
    {
      question: "Is it suitable for children?",
      answer: "Yes, with an adult. Children ride their own pony with a handler, and the pace is gentle. Tell us their ages and weights when you book.",
    },
    {
      question: "Can we ride for sunrise?",
      answer: "Yes. The sunrise ride starts before dawn and reaches Sarangkot as the sun comes up over the Annapurnas; it is one of the add-ons.",
    },
  ],
  similar: ["cycling-and-mountain-biking-in-pokhara", "birdwatching-in-pokhara", "tandem-paragliding-in-pokhara"],
  sectionText: {
    itinerary: "A five-hour horse ride from Lakeside through the villages north of Phewa Lake to Sarangkot and back, with handlers and a guide.",
    map: "Lakeside on Phewa Lake and the Sarangkot viewpoint on the ridge above it. Tap a pin to see the place.",
  },
  meta: {
    title: "Horse Riding in Pokhara: Lakeside to Sarangkot | Big Sky Treks",
    description: "Ride a calm hill pony from Lakeside through the villages to Sarangkot for tea facing the Annapurnas, with a handler beside every rider.",
    keywords: "horse riding Pokhara,pony trek Pokhara,horse ride to Sarangkot,Pokhara horse riding price,family activity Pokhara",
    tags: "Outdoor Activity,Horse Riding,Pokhara",
  },
};

// ── Birdwatching ────────────────────────────────────────────────────────────

const birdwatching: Activity = {
  base: POKHARA,
  heroImage: P.phewaMist.id,
  gallery: [
    g(P.phewaMist, "Phewa Lake in the morning haze, when the waterbirds are most active."),
    g(P.phewaDawn, C.phewaDawn),
    g(P.peacePagoda, "The World Peace Pagoda, where the morning ends with raptors soaring over the ridge."),
    g(P.phewaBoats, "The boats at Lakeside that carry you across to the forest of Raniban."),
  ],
  title: "Birdwatching in Pokhara",
  slug: "birdwatching-in-pokhara",
  difficulty: "easy",
  bestTime: "Oct-Apr",
  departureDay: "monday",
  maxGroupSize: 8,
  stops: [PAME, LAKESIDE, RANIBAN, PEACE_PAGODA],
  site: PEACE_PAGODA,
  dayTitle: "Dawn on the Wetlands at the Head of Phewa Lake, a Boat across the Lake and the Woodland Birds of Raniban up to the World Peace Pagoda",
  paras: [
    "An early start: your birding guide collects you at 6 am and drives you to <strong>Pame</strong>, at the quiet north-west end of Phewa Lake, where the river flows in through reed beds, rice fields and marsh. At first light this is the best place on the lake for waterbirds: egrets and herons, little cormorants, kingfishers and, in winter, ducks and other migrants. Your guide carries a spotting scope and helps you find and name each bird.",
    "After a packed breakfast you return to <strong>Lakeside</strong> and take a rowing boat across the lake to its southern shore, watching for terns, gulls in winter and raptors over the water, then walk up into <strong>Raniban</strong>, the forest that clothes the steep south shore. Its quiet trails are among the best places near Pokhara for woodland birds: barbets, bulbuls, drongos, minivets, flycatchers and woodpeckers, with eagles and vultures soaring over the ridge.",
    "The walk ends at the <strong>World Peace Pagoda</strong> on the ridge, about two hours of slow walking with frequent stops, where you can scan the sky for raptors before the drive back to your hotel at about noon. Your guide gives you a list of everything you have seen.",
  ],
  meals: "Packed breakfast",
  schedule: [
    ["6:00 am", "Pick-up from your hotel."],
    ["6:30 am", "Waterbirds on the wetlands at Pame, at the head of Phewa Lake."],
    ["8:30 am", "Packed breakfast, then a boat across the lake."],
    ["9:30 am", "Woodland birds on the forest trails of Raniban."],
    ["11:15 am", "The World Peace Pagoda and the raptors over the ridge."],
    ["12:00 pm", "Back at your hotel."],
  ],
  pricing: [["1-1", 110], ["2-5", 80], ["6-15", 70], ["16-100", 65]],
  overview: [
    "<strong>Birdwatching in Pokhara</strong> spends a morning with a specialist birding guide in two of the valley's best habitats: the wetlands at the head of Phewa Lake at dawn, for herons, egrets, kingfishers and winter ducks, and the forest of Raniban on the lake's south shore, for woodland birds, with eagles and vultures over the ridge.",
    "Your guide carries a spotting scope and knows the calls, and the morning ends at the World Peace Pagoda with a list of everything you have seen. Transport, the boat across the lake and a packed breakfast are included.",
  ],
  highlights: [
    ["Dawn on the Wetlands", "Herons, egrets, cormorants and kingfishers at the head of Phewa Lake."],
    ["The Forest of Raniban", "Barbets, bulbuls, minivets, flycatchers and woodpeckers on quiet trails."],
    ["Raptors over the Ridge", "Eagles and vultures soaring over the World Peace Pagoda."],
    ["A Specialist Guide", "A birding guide with a spotting scope, who knows the calls."],
    ["Winter Migrants", "Ducks and other visitors from the north from November to February."],
  ],
  facts: [
    ["Habitats", "The wetlands at Pame, Phewa Lake and the forest of Raniban on the south shore"],
    ["Walking", "About two hours of slow walking, uphill through the forest to the pagoda"],
    ["Door to Door", "About 6 hours, 6 am to noon"],
    ["Guide", "A specialist birding guide with a spotting scope"],
    ["Best Time", "October to April; winter brings the most waterbirds"],
    ["Group Departure", "Every Monday, or as a private outing on any day"],
  ],
  sections: [
    {
      heading: "Birds Around Pokhara",
      paras: [
        "The Pokhara valley sits between the plains and the high Himalaya, and its lakes, rivers and forests hold a wide range of birds. The Nepal Tourism Board names the wetlands at Pame, Begnas and Rupa for waterbirds and the forest of Raniban for woodland species.",
        "Exactly what you see depends on the season and luck, but most mornings bring several dozen species, from common garden birds to raptors and kingfishers.",
      ],
    },
    {
      heading: "When to Go",
      paras: [
        "October to April is the best time, with clear mornings and, from November to February, migrant ducks and waders on the lakes. Spring, from March to May, brings breeding colours and song in the forest.",
        "The monsoon is the hardest season for birding, with rain, cloud and leeches in the forest.",
      ],
    },
    {
      heading: "What to Bring",
      paras: [
        "Bring binoculars if you have them; your guide carries a spotting scope, and spare binoculars can be added. Wear dull, quiet clothes, walking shoes and a warm layer for the early morning.",
        "A field guide or a birding app helps, and your guide will give you a list of the species seen.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private vehicle from your hotel to Pame and back from the World Peace Pagoda."],
    ["Birding Guide", "A specialist birdwatching guide with a spotting scope, who knows the calls and the local sites."],
    ["Boat", "A rowing boat across Phewa Lake from Lakeside to the south shore."],
    ["Breakfast", "A packed breakfast and a flask of tea or coffee."],
  ],
  exclusions: [["Other Meals", "Lunch and dinner."], ["Binoculars", "Binoculars, available as an add-on."]],
  addons: [
    { title: "Binocular Hire", description: "A pair of binoculars for the morning.", unit: "person", pricePerUnit: 5 },
    { title: "Begnas and Rupa Afternoon", description: "Carry on after lunch to the wetlands of Begnas and Rupa lakes east of the city.", unit: "group", pricePerUnit: 45 },
  ],
  faqs: [
    {
      question: "Do I need to be an experienced birder?",
      answer: "No. The guide helps you find and identify the birds, and the morning suits beginners as well as keen birders. Tell us if you have particular species in mind.",
    },
    {
      question: "How many birds will we see?",
      answer: "It depends on the season and luck, but most mornings bring several dozen species. Winter is the best season for waterbirds.",
    },
    {
      question: "Is there much walking?",
      answer: "About two hours of slow walking through the forest of Raniban, uphill to the pagoda, with frequent stops. The wetland part is mostly standing and watching.",
    },
  ],
  similar: ["boating-and-kayaking-on-begnas-lake", "boating-and-kayaking-on-phewa-lake", "horse-riding-in-pokhara"],
  sectionText: {
    itinerary: "A morning's birdwatching with a specialist guide at the wetlands of Pame and in the forest of Raniban up to the World Peace Pagoda.",
    map: "The wetlands at Pame at the head of Phewa Lake, Lakeside, the forest of Raniban on the south shore and the World Peace Pagoda. Tap a pin to see the place.",
  },
  meta: {
    title: "Birdwatching in Pokhara: Phewa Wetlands and Raniban | Big Sky Treks",
    description: "A morning with a specialist birding guide: waterbirds on the wetlands at the head of Phewa Lake and woodland birds in the forest of Raniban.",
    keywords: "birdwatching Pokhara,bird watching Pokhara,Phewa Lake birds,Raniban forest birds,birding tour Nepal,Pokhara birding guide",
    tags: "Outdoor Activity,Birdwatching,Pokhara",
  },
};

export const GROUND_ACTIVITIES: Activity[] = [
  setiRafting,
  goBungee,
  hemjaBungee,
  theCliff,
  atv,
  phewaBoating,
  begnasBoating,
  cycling,
  horseRiding,
  birdwatching,
];
