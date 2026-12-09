/**
 * Outdoor activities in Pokhara, part 1: in the air. Tandem and cross-country
 * paragliding, the ultralight, the hot air balloon, the helicopter flight to
 * Annapurna Base Camp and the ZipFlyer. Built by
 * create-kathmandu-activities.mts --set pokhara.
 *
 * Operator figures were looked up 2026-11-11 from operators' and agents'
 * pages, which disagree on prices and limits; the pages give ranges and leave
 * the final word to the operator. Prices are Big Sky Treks' per-person rates
 * built on those fees plus hotel transfers and a guide, and still need the
 * owner's review.
 */
import type { Activity } from "../kathmandu-activities/types";
import { POKHARA } from "../shared/base-city";
import {
  ANNAPURNA_BASE_CAMP,
  HEMJA_SETI,
  KHAPAUDI_LANDING,
  LAKESIDE,
  POKHARA_AIRPORT,
  SARANGKOT_LAUNCH,
  ZIPFLYER_TOP,
} from "./places";
import { C, g, P, SANCTUARY as S } from "./photos";

/** The guide line for activities of a few hours, in place of "with you all day". */
export const ESCORT: [string, string] = [
  "Big Sky Treks Escort",
  "A member of our Pokhara team who collects you, deals with the operator's check-in and paperwork, and stays until you are back at your hotel.",
];

// ── Tandem Paragliding ──────────────────────────────────────────────────────

const tandem: Activity = {
  base: POKHARA,
  heroImage: P.paraglider.id,
  gallery: [
    g(P.paraglider, "A tandem paraglider over the Pokhara valley, with Machhapuchhre and the Annapurnas behind."),
    g(P.sarangkotTower, "The Sarangkot viewpoint, just above the launch slope."),
    g(P.phewaDawn, "Phewa Lake and the Annapurnas, the view below you on a clear morning flight."),
    g(P.peacePagoda, "The World Peace Pagoda on the ridge across the lake, a landmark from the air."),
  ],
  title: "Tandem Paragliding in Pokhara",
  slug: "tandem-paragliding-in-pokhara",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "saturday",
  maxGroupSize: 16,
  stops: [SARANGKOT_LAUNCH, KHAPAUDI_LANDING],
  site: SARANGKOT_LAUNCH,
  guide: ESCORT,
  dayTitle: "Drive up to the Sarangkot Launch (1,505 m), a Tandem Flight over Phewa Lake and Landing by the Shore",
  paras: [
    "Pick-up from your hotel at the time of your flight slot, usually between 9 am and 3 pm, and a twenty-minute drive with the pilots up the winding road to the <strong>launch slope at Sarangkot</strong>, on the ridge above Phewa Lake. On the way your pilot runs through the flight and what you need to do: little more than walk, then run a few steps forward when told, and sit back once you are in the air.",
    "At the launch your pilot fits your harness and helmet, checks the wind and lays out the wing on the grass. When the air is right you run together down the slope, the wing fills and lifts you off the ground, and within seconds you are hundreds of metres above the valley. On a clear day the Annapurna range and Machhapuchhre fill the view to the north, with Phewa Lake, Lakeside and the World Peace Pagoda below. Often you share the thermals with eagles and vultures.",
    "The standard flight lasts about twenty to thirty minutes, depending on the conditions and the time you choose. Your pilot can make it gentle or, if you ask, add a few spirals and wing-overs near the end. Most pilots carry a camera on a pole, and the photos and video can be bought after landing.",
    "You land on the field at <strong>Khapaudi</strong>, by the north shore of Phewa Lake, where our escort meets you and drives you back to your hotel. The whole outing takes about two and a half to three hours.",
  ],
  meals: "Not included",
  schedule: [
    ["Slot time", "Pick-up from your hotel; the slot is set the day before, usually between 9 am and 3 pm."],
    ["+20 min", "Arrive at the Sarangkot launch, briefing and harness."],
    ["+45 min", "Take-off, when the wind allows."],
    ["+75 min", "Land by Phewa Lake after a 20 to 30-minute flight."],
    ["+2½ hours", "Back at your hotel."],
  ],
  pricing: [["1-1", 110], ["2-5", 100], ["6-15", 95], ["16-100", 90]],
  overview: [
    "<strong>Tandem paragliding in Pokhara</strong> is one of the great flights in the world, and you need no experience at all. You launch from the ridge of Sarangkot, harnessed to a licensed pilot, and glide above Phewa Lake for twenty to thirty minutes with the Annapurna range and Machhapuchhre on the skyline, before landing on a field by the lake.",
    "Pokhara's steady thermals, reliable weather from October to May and its mountain backdrop have made it one of Asia's best-known paragliding sites. We book you with an established operator and look after the timing and transfers, so all you need to do is turn up and fly.",
  ],
  highlights: [
    ["No Experience Needed", "A licensed tandem pilot flies the wing; you run a few steps and sit back."],
    ["The Annapurnas from the Air", "Machhapuchhre and the Annapurna range filling the northern skyline as you fly."],
    ["Over Phewa Lake", "Lakeside, the lake and the World Peace Pagoda spread out below you."],
    ["Flying with Birds", "Eagles and vultures often share the same thermals over Sarangkot."],
    ["Photos and Video", "Most pilots film the flight on a pole camera, for sale after you land."],
  ],
  facts: [
    ["Launch", "Sarangkot, on the ridge above Phewa Lake, about 1,500 m"],
    ["Landing", "The field at Khapaudi, by the north shore of Phewa Lake"],
    ["Flight Time", "About 20 to 30 minutes in the air"],
    ["Door to Door", "About 2½ to 3 hours from pick-up to drop-off"],
    ["Weight", "Roughly 30 to 100 kg; the operator has the final say, so tell us your weight when you book"],
    ["Age", "Children can fly with a parent's consent; the operator decides on the day by size and weight"],
    ["Season", "Flights run most days from about October to May; from June to September only when the weather allows"],
    ["Group Departure", "Every Saturday, or on any day the pilots are flying"],
  ],
  sections: [
    {
      heading: "What to Expect",
      paras: [
        "The take-off is the only part that needs anything from you: a few steps of walking and running as the wing fills. Once you are airborne you sit back in a seat-like harness, which is comfortable and secure, and your pilot does the flying. Landing is usually a gentle run or a slide on your seat.",
        "Most people feel no fear once they are in the air; the motion is smooth and slow. If you are prone to motion sickness, ask your pilot to keep the flight gentle and skip the spirals.",
      ],
    },
    {
      heading: "Weather and Timing",
      paras: [
        "Flights depend on the wind and the cloud, and the pilots decide on the day whether it is safe. The best flying is from October to May; mornings are calmest and clearest, and middays bring stronger thermals and longer flights.",
        "If your flight is cancelled for the weather, we move it to another slot or another day, or refund you in full.",
      ],
    },
    {
      heading: "What to Wear and Bring",
      paras: [
        "Wear trousers, a light jacket and closed shoes that fasten firmly; it is cooler in the air than on the ground, especially in the morning and in winter. Sunglasses and a hat that fits under the helmet are useful.",
        "Leave loose items with our escort, and bring cash if you want to buy the pilot's photos and video.",
      ],
    },
  ],
  inclusions: [
    ["Hotel Transfers", "A private vehicle from your hotel to the launch at Sarangkot (with the pilots) and from the landing field back to your hotel."],
    ["Tandem Flight", "A 20 to 30-minute tandem flight with a licensed pilot, with the harness, helmet, reserve parachute and the operator's insurance."],
  ],
  exclusions: [
    ["Photos and Video", "The pilot's photos and video of your flight, sold after landing (see the add-ons)."],
    ["Meals", "Meals and snacks."],
    ["Travel Insurance", "Travel insurance that covers paragliding, which many standard policies exclude."],
  ],
  addons: [
    { title: "Photos and Video", description: "The pilot's GoPro photos and video of your flight, handed over after landing.", unit: "person", pricePerUnit: 25 },
    { title: "Acrobatic Finish", description: "A few minutes of spirals and wing-overs at the end of the flight, for those who want the adrenaline.", unit: "person", pricePerUnit: 20 },
  ],
  faqs: [
    {
      question: "Do I need any experience?",
      answer: "None at all. Your pilot is licensed and flies the wing; you only need to walk and run a few steps at take-off when told, and keep your legs up when landing.",
    },
    {
      question: "Is it safe?",
      answer:
        "Tandem paragliding with a licensed pilot and maintained equipment has a good safety record, and Pokhara's established operators fly thousands of tandem flights a year. Pilots will not fly in unsafe wind. No adventure activity is free of risk, so follow your pilot's instructions.",
    },
    {
      question: "What is the weight limit?",
      answer: "Roughly 30 to 100 kg, though operators differ and the pilot decides by your weight and the day's conditions. Tell us your weight when you book.",
    },
    {
      question: "Which time of day is best?",
      answer: "Morning flights are usually smoother and the mountains clearer; midday flights tend to be longer because of the stronger thermals. Afternoon slots in spring can be hazy.",
    },
  ],
  similar: ["cross-country-paragliding-in-pokhara", "ultralight-flight-in-pokhara", "zipflyer-in-pokhara"],
  sectionText: {
    itinerary: "A tandem paragliding flight from Sarangkot over Phewa Lake, with transfers from your Pokhara hotel and a licensed pilot.",
    map: "The launch at Sarangkot and the landing field at Khapaudi by Phewa Lake. Tap a pin to see the site.",
  },
  meta: {
    title: "Tandem Paragliding in Pokhara from Sarangkot | Big Sky Treks",
    description: "A 20 to 30-minute tandem paragliding flight from Sarangkot over Phewa Lake with a licensed pilot, facing the Annapurnas. Hotel transfers included.",
    keywords:
      "tandem paragliding in Pokhara,paragliding Pokhara,Sarangkot paragliding,paragliding Nepal,Pokhara paragliding price,Phewa Lake paragliding",
    tags: "Outdoor Activity,Paragliding,Pokhara",
  },
};

// ── Cross-Country Paragliding ───────────────────────────────────────────────

const crossCountry: Activity = {
  base: POKHARA,
  heroImage: P.paraglider.id,
  gallery: [
    g(P.paraglider, C.paraglider),
    g(P.fishtailGold, "Machhapuchhre, which looks much closer and higher from 2,500 m on a cross-country flight."),
    g(P.mardiFishtail, C.mardiFishtail),
    g(P.sarangkotTower, "The Sarangkot viewpoint above the launch, where the flights begin."),
  ],
  title: "Cross-Country Paragliding in Pokhara",
  slug: "cross-country-paragliding-in-pokhara",
  difficulty: "moderate",
  bestTime: "Oct-May",
  departureDay: "sunday",
  maxGroupSize: 8,
  stops: [SARANGKOT_LAUNCH, KHAPAUDI_LANDING],
  site: SARANGKOT_LAUNCH,
  guide: ESCORT,
  dayTitle: "Take Off from the Sarangkot Launch (1,505 m) for a 45 to 60-Minute Cross-Country Tandem Flight and Land by Phewa Lake",
  paras: [
    "Pick-up from your hotel late in the morning, when the thermals are building, and a drive up with your pilot to the <strong>launch at Sarangkot</strong>. A cross-country flight is a longer, higher flight with one of the operator's most experienced tandem pilots, who uses the rising air to climb well above the launch and travel away from it rather than gliding straight down to the lake.",
    "After the briefing and harnessing you take off as on any tandem flight, then begin to climb in the thermals over the ridge, circling with the eagles and vultures that use the same lift. Depending on the day, your pilot may follow the ridges north towards the mountains, cross the lake or work along the Seti valley, and on good days reaches 2,500 m or more above sea level, with Machhapuchhre and the Annapurnas much closer and higher in the view than from the ground.",
    "The flight lasts about forty-five minutes to an hour, though the pilot decides the route and length by the conditions. You return over the valley and land on the field at <strong>Khapaudi</strong> by Phewa Lake, where our escort meets you and drives you back to your hotel, about three to three and a half hours after pick-up.",
  ],
  meals: "Not included",
  schedule: [
    ["10:30 am", "Pick-up from your hotel, as the thermals begin to build."],
    ["11:00 am", "Briefing and harness at the Sarangkot launch."],
    ["11:30 am", "Take-off and the climb in the thermals."],
    ["12:30 pm", "Landing by Phewa Lake after 45 to 60 minutes in the air."],
    ["1:15 pm", "Back at your hotel."],
  ],
  pricing: [["1-1", 165], ["2-5", 155], ["6-15", 150], ["16-100", 145]],
  overview: [
    "<strong>Cross-country paragliding in Pokhara</strong> is the next step up from the standard tandem flight: forty-five minutes to an hour in the air with a senior tandem pilot, who climbs in the thermals well above the Sarangkot ridge and travels across the valley rather than gliding straight down. On good days you reach 2,500 m or more, with Machhapuchhre and the Annapurnas towering ahead.",
    "No experience is needed, but it suits people who have flown a tandem before or know they are comfortable in the air for a longer time. We book you with an established operator and arrange the timing and transfers.",
  ],
  highlights: [
    ["Twice as Long in the Air", "45 to 60 minutes of flying, against 20 to 30 on a standard tandem."],
    ["Climbing in the Thermals", "Circle up above the Sarangkot ridge with the eagles and vultures."],
    ["Closer to the Mountains", "On good days 2,500 m or more, with the Annapurnas much nearer."],
    ["A Senior Pilot", "One of the operator's most experienced tandem pilots chooses the route by the day's conditions."],
    ["Land by the Lake", "Glide back over the valley to the field beside Phewa Lake."],
  ],
  facts: [
    ["Launch", "Sarangkot, about 1,500 m"],
    ["Landing", "Khapaudi, by the north shore of Phewa Lake"],
    ["Flight Time", "About 45 to 60 minutes, at the pilot's discretion"],
    ["Height", "Up to 2,500 m or more on good days, depending on the thermals"],
    ["Door to Door", "About 3 to 3½ hours"],
    ["Weight", "Roughly 30 to 90 kg; the operator has the final say"],
    ["Season", "Best from about October to May; longest flights in spring"],
    ["Group Departure", "Every Sunday, or on any day the conditions are good"],
  ],
  sections: [
    {
      heading: "How It Differs from a Standard Flight",
      paras: [
        "On a standard tandem flight the pilot glides gently down from the launch to the lake in twenty to thirty minutes. On a cross-country flight the pilot uses rising columns of warm air to climb, often several hundred metres above the launch, then glides between thermals to travel away from it and back.",
        "The flight is longer and higher, and you will feel more of the circling as the pilot climbs. Anyone who gets motion sick should fly a standard tandem first.",
      ],
    },
    {
      heading: "When It Runs",
      paras: [
        "Cross-country flying needs strong, reliable thermals, which come in the middle of the day from about October to May, and are at their best in spring. The pilot decides on the day how far and how high to go, and on weaker days the flight may be shorter.",
        "If the conditions are not good enough, we move you to another day or change the booking to a standard tandem flight with a refund of the difference.",
      ],
    },
    {
      heading: "What to Wear and Bring",
      paras: [
        "It is cold at 2,500 m even on a warm day, so wear long trousers, a warm jacket, gloves and closed shoes. Sunglasses and sunscreen are essential.",
        "Eat a light meal beforehand, and bring cash if you want to buy the pilot's photos and video.",
      ],
    },
  ],
  inclusions: [
    ["Hotel Transfers", "A private vehicle from your hotel to the launch at Sarangkot and from the landing field back to your hotel."],
    ["Cross-Country Flight", "A 45 to 60-minute tandem flight with a senior licensed pilot, with the harness, helmet, reserve parachute and the operator's insurance."],
  ],
  exclusions: [
    ["Photos and Video", "The pilot's photos and video of your flight (see the add-ons)."],
    ["Meals", "Meals and snacks."],
    ["Travel Insurance", "Travel insurance that covers paragliding, which many standard policies exclude."],
  ],
  addons: [{ title: "Photos and Video", description: "The pilot's GoPro photos and video of your flight, handed over after landing.", unit: "person", pricePerUnit: 25 }],
  faqs: [
    {
      question: "Do I need to have flown before?",
      answer: "No, but it helps. A cross-country flight is longer, higher and involves more circling, so it suits people who have flown a standard tandem or know they are comfortable in the air.",
    },
    {
      question: "How high do we go?",
      answer: "It depends on the thermals. On good days pilots reach 2,500 m or more above sea level, about 1,000 m above the launch; on weaker days less.",
    },
    {
      question: "What if the conditions are not good enough?",
      answer: "The pilot decides on the day. If cross-country flying is not possible, we move you to another day, or switch you to a standard tandem flight and refund the difference.",
    },
  ],
  similar: ["tandem-paragliding-in-pokhara", "ultralight-flight-in-pokhara", "helicopter-mountain-flight-from-pokhara"],
  sectionText: {
    itinerary: "A 45 to 60-minute cross-country tandem paragliding flight from Sarangkot with a senior pilot, with transfers from your Pokhara hotel.",
    map: "The launch at Sarangkot and the landing field at Khapaudi; the route in between depends on the day's thermals. Tap a pin to see the site.",
  },
  meta: {
    title: "Cross-Country Paragliding in Pokhara (45–60 Min) | Big Sky Treks",
    description: "A 45 to 60-minute cross-country tandem paragliding flight from Sarangkot with a senior pilot, climbing in the thermals towards the Annapurnas.",
    keywords:
      "cross-country paragliding Pokhara,cross country paragliding Nepal,long tandem flight Pokhara,Sarangkot paragliding,paragliding Pokhara price,XC paragliding Nepal",
    tags: "Outdoor Activity,Paragliding,Pokhara",
  },
};

// ── Ultralight Flight ───────────────────────────────────────────────────────

const ultralight: Activity = {
  base: POKHARA,
  heroImage: P.phewaMist.id,
  gallery: [
    g(P.phewaDawn, "Phewa Lake and the Annapurna range, the heart of the 30-minute flight."),
    g(P.peacePagoda, "The World Peace Pagoda above the lake, one of the landmarks you circle."),
    g(P.mardiFishtail, "Machhapuchhre, straight ahead as the flight heads north towards the foothills."),
    g(P.phewaMist, C.phewaMist),
  ],
  title: "Ultralight Flight in Pokhara",
  slug: "ultralight-flight-in-pokhara",
  difficulty: "easy",
  bestTime: "Sep-Jun",
  departureDay: "monday",
  maxGroupSize: 8,
  stops: [LAKESIDE],
  site: LAKESIDE,
  guide: ESCORT,
  dayTitle: "A 30-Minute Ultralight Flight from Pokhara over Phewa Lake and towards Machhapuchhre",
  paras: [
    "Pick-up from your hotel in the early morning, when the air is calmest and the mountains clearest, and a drive to the airfield. An ultralight is a small, open two-seat aircraft, with you sitting behind or beside the pilot and nothing between you and the view, and the flights are run by one of Pokhara's two licensed ultralight operators.",
    "After a safety briefing and a helmet with an intercom, you take off over the valley and climb away from the city. The standard thirty-minute flight takes you out over <strong>Phewa Lake</strong> and the World Peace Pagoda, along the Sarangkot ridge and towards the foothills of the Annapurna range, with Machhapuchhre straight ahead, then back over Lakeside and the Seti River Gorge. The pilot points out the landmarks as you go.",
    "Longer flights, of an hour or an hour and a half, fly deeper towards the mountains, closer to the face of Machhapuchhre and the Annapurnas, and are available as add-ons. After landing, our escort drives you back to your hotel, about two hours after pick-up for the thirty-minute flight.",
  ],
  meals: "Not included",
  schedule: [
    ["6:30 am", "Pick-up from your hotel."],
    ["7:00 am", "Briefing, helmet and intercom at the airfield."],
    ["7:30 am", "Take-off for a 30-minute flight over Phewa Lake and towards the mountains."],
    ["8:00 am", "Landing."],
    ["8:30 am", "Back at your hotel."],
  ],
  pricing: [["1-1", 245], ["2-5", 240], ["6-15", 235], ["16-100", 230]],
  overview: [
    "An <strong>ultralight flight in Pokhara</strong> takes you up in a small open aircraft, just you and the pilot, for a bird's-eye view of Phewa Lake, the city and the Annapurna range. The standard thirty-minute flight circles the lake and the Sarangkot ridge and heads towards the foothills with Machhapuchhre ahead; longer flights go deeper towards the mountains.",
    "It is more personal than a mountain flight in a plane and gentler than paragliding, and there is no need to run or do anything but enjoy the view. We book you with a licensed operator and arrange the transfers.",
  ],
  highlights: [
    ["Open to the View", "A two-seat open aircraft with nothing between you and the mountains."],
    ["Phewa Lake from Above", "The lake, Lakeside, the World Peace Pagoda and the Sarangkot ridge below you."],
    ["Towards Machhapuchhre", "The Fishtail and the Annapurnas straight ahead, closer on the longer flights."],
    ["Calm Morning Air", "Early flights for the clearest views and the smoothest air."],
    ["Longer Flights Available", "Upgrade to an hour or an hour and a half to fly deeper into the mountains."],
  ],
  facts: [
    ["Aircraft", "Two-seat ultralight: one passenger with a licensed pilot"],
    ["Flight Time", "30 minutes as standard; 60 and 90-minute flights as add-ons"],
    ["Door to Door", "About 2 hours for the 30-minute flight"],
    ["Operators", "Avia Club Nepal and Pokhara Ultralight, the two licensed operators in Pokhara"],
    ["Weight", "Up to about 100 kg; tell us your weight when you book"],
    ["Season", "Usually September to June; the monsoon brings too much cloud"],
    ["Group Departure", "Every Monday, or on any day the operators are flying"],
  ],
  sections: [
    {
      heading: "The Flights",
      paras: [
        "The thirty-minute flight covers Phewa Lake, the World Peace Pagoda, Sarangkot, Lakeside and the Seti gorge, with the Annapurna range in front of you. The hour-long flight goes further towards the foothills and closer to Machhapuchhre, and the ninety-minute flight goes deeper still, towards the Annapurna Sanctuary, on clear days.",
        "Each aircraft carries one passenger, so friends and family fly one after another or in two aircraft at once, where both are available.",
      ],
    },
    {
      heading: "Weather",
      paras: [
        "Flights run in the early morning, when the air is calm and the mountains most often clear. The pilots decide on the day whether it is safe and clear enough to fly.",
        "If your flight is cancelled for the weather, we move it to another morning or refund you in full.",
      ],
    },
    {
      heading: "What to Wear",
      paras: [
        "The aircraft is open and it is cold at height, especially in the early morning and in winter. Wear a warm jacket, long trousers, gloves and closed shoes, and bring sunglasses.",
        "Phones and cameras are allowed if they are securely strapped; ask the pilot before take-off. Most operators also sell photos and video taken from a camera on the aircraft.",
      ],
    },
  ],
  inclusions: [
    ["Hotel Transfers", "A private vehicle from your hotel to the airfield and back."],
    ["Ultralight Flight", "A 30-minute ultralight flight with a licensed pilot, with a helmet, intercom and the operator's insurance."],
  ],
  exclusions: [
    ["Longer Flights", "The 60 and 90-minute flights (see the add-ons)."],
    ["Photos and Video", "The operator's in-flight photos and video, if offered."],
    ["Meals", "Breakfast and other meals."],
  ],
  addons: [
    { title: "Upgrade to 60 Minutes", description: "Double the flight time, flying deeper towards the foothills and Machhapuchhre.", unit: "person", pricePerUnit: 120 },
    { title: "Upgrade to 90 Minutes", description: "An hour and a half in the air, towards the Annapurna Sanctuary on clear days.", unit: "person", pricePerUnit: 230 },
  ],
  faqs: [
    {
      question: "How many people fit in an ultralight?",
      answer: "One passenger and the pilot. Couples and groups fly one after another, or at the same time when two aircraft are free.",
    },
    {
      question: "Is it like paragliding?",
      answer: "No. An ultralight is a small powered aircraft with a motor, wheels and a pilot who takes off and lands on a runway. There is no running and no harness launch, and it covers far more distance than a paraglider.",
    },
    {
      question: "Which flight should I choose?",
      answer: "The thirty-minute flight shows you Phewa Lake, the city and the mountains ahead. If the mountains are what you came for, the hour-long flight gets you much closer to them.",
    },
  ],
  similar: ["helicopter-mountain-flight-from-pokhara", "hot-air-balloon-in-pokhara", "tandem-paragliding-in-pokhara"],
  sectionText: {
    itinerary: "A 30-minute ultralight flight from Pokhara over Phewa Lake and towards Machhapuchhre, with transfers from your hotel.",
    map: "Ultralight flights leave from Pokhara and circle Phewa Lake, the Sarangkot ridge and the foothills to the north. Tap the pin to see the meeting point.",
  },
  meta: {
    title: "Ultralight Flight in Pokhara over Phewa Lake | Big Sky Treks",
    description: "A 30, 60 or 90-minute ultralight flight from Pokhara over Phewa Lake and towards Machhapuchhre in an open two-seat aircraft, with hotel transfers.",
    keywords:
      "ultralight flight Pokhara,ultralight Pokhara price,Avia Club Nepal,Pokhara Ultralight,scenic flight Pokhara,Machhapuchhre flight",
    tags: "Outdoor Activity,Ultralight,Pokhara",
  },
};

// ── Hot Air Balloon ─────────────────────────────────────────────────────────

const balloon: Activity = {
  base: POKHARA,
  heroImage: P.phewaDawn.id,
  gallery: [
    g(P.phewaDawn, "Dawn on the Annapurna range over Phewa Lake, the time the balloon flies."),
    g(P.sunriseClouds, C.sunriseClouds),
    g(P.fishtailGold, "Machhapuchhre catching the first light, the view from the basket on a clear morning."),
    g(P.phewaMist, C.phewaMist),
  ],
  title: "Hot Air Balloon in Pokhara",
  slug: "hot-air-balloon-in-pokhara",
  difficulty: "easy",
  bestTime: "Sep-Apr",
  departureDay: "wednesday",
  maxGroupSize: 12,
  stops: [LAKESIDE],
  site: LAKESIDE,
  guide: ESCORT,
  dayTitle: "A Sunrise Hot Air Balloon Flight over the Pokhara Valley, Facing the Annapurna Range",
  paras: [
    "An early start: pick-up from your hotel before dawn and a drive to the balloon's launch field, chosen on the morning by the wind. You watch the crew lay out the envelope and fill it with cold air from a fan, then heat it with the burners until the great balloon rises upright above the basket.",
    "As the sun comes up you climb aboard and lift gently off the ground. Balloons fly with the wind, so there is no sense of movement, only the roar of the burner now and then and the view widening beneath you: Phewa Lake, the city and the Seti River, and the whole Annapurna range catching the first light to the north, from Dhaulagiri to Machhapuchhre and the Annapurnas. The pilot climbs and descends to find the best views and the right wind.",
    "The flight lasts about thirty minutes to an hour, depending on the package and the wind, and ends in a field chosen by the pilot, where the crew packs the balloon away. Our escort follows the balloon by road, meets you at the landing and drives you back to your hotel in time for breakfast.",
  ],
  meals: "Not included",
  schedule: [
    ["5:30 am", "Pick-up from your hotel before dawn (earlier in summer, later in winter)."],
    ["6:00 am", "Watch the crew inflate the balloon at the launch field."],
    ["6:30 am", "Lift off as the sun rises over the Annapurna range."],
    ["7:30 am", "Landing, with the crew packing up the balloon."],
    ["8:30 am", "Back at your hotel."],
  ],
  pricing: [["1-1", 210], ["2-5", 200], ["6-15", 195], ["16-100", 190]],
  overview: [
    "A <strong>hot air balloon flight in Pokhara</strong> lifts you silently above the valley at sunrise, with Phewa Lake below and the whole Annapurna range lit up in front of you. It is the gentlest way to see the mountains from the air: no motor, no wind in your face and no need for a head for adventure, just the view widening as you climb.",
    "Flights run in the early morning from about September to April, when the air is calm and the peaks most often clear. We book you with the operator and arrange the early transfers.",
  ],
  highlights: [
    ["Sunrise on the Annapurnas", "The first light on Dhaulagiri, Machhapuchhre and the Annapurnas from the basket."],
    ["Silent and Gentle", "Drift with the wind, with only the burner breaking the quiet."],
    ["The Whole Valley Below", "Phewa Lake, the city and the Seti River from above."],
    ["Watch the Inflation", "See the crew fill and raise the balloon before you climb in."],
    ["Back for Breakfast", "Home at your hotel by mid-morning."],
  ],
  facts: [
    ["Flight Time", "About 30 to 60 minutes, depending on the package and the wind"],
    ["Door to Door", "About 3 hours, from before dawn to mid-morning"],
    ["Launch and Landing", "Fields in the Pokhara valley, chosen on the morning by the wind"],
    ["Basket", "Shared with other passengers, with a licensed pilot"],
    ["Age", "Children usually from about 6 with an adult; the operator has the final say"],
    ["Season", "About September to April; flights depend on calm, clear mornings"],
    ["Group Departure", "Every Wednesday, or on any morning the balloon is flying"],
  ],
  sections: [
    {
      heading: "How a Balloon Flight Works",
      paras: [
        "A balloon has no engine and no steering. It flies with the wind, and the pilot controls only its height, climbing with the burner and descending by letting the air cool, to catch winds blowing in different directions at different heights.",
        "That is why the launch and landing fields change from day to day, and why the crew follows by road to collect you. The whole flight is calm and smooth; there is no feeling of wind because you move with it.",
      ],
    },
    {
      heading: "Weather",
      paras: [
        "Balloons fly only in calm, settled air, which is why flights are at dawn and the season runs from about September to April. The pilot decides on the morning whether it is safe to fly.",
        "If the flight is cancelled for the weather, we move it to another morning or refund you in full. Allow a spare morning in your plans if you can.",
      ],
    },
    {
      heading: "What to Wear",
      paras: [
        "Wear warm layers, as dawn is cold in winter even though the burner throws out heat overhead, and a hat to protect your head from it. Flat, closed shoes are best for climbing in and out of the basket and walking in the landing field.",
        "Cameras and phones are welcome; there is plenty of time to take photos on a balloon flight.",
      ],
    },
  ],
  inclusions: [
    ["Hotel Transfers", "A private vehicle from your hotel to the launch field and back from the landing site."],
    ["Balloon Flight", "A shared balloon flight of about 30 minutes to an hour with a licensed pilot and crew, with the operator's insurance."],
  ],
  exclusions: [
    ["Private Basket", "A basket for your group alone, on request at extra cost."],
    ["Meals", "Breakfast and other meals."],
  ],
  addons: [{ title: "Breakfast in Lakeside", description: "A full breakfast at a Lakeside café after the flight.", unit: "person", pricePerUnit: 10 }],
  faqs: [
    {
      question: "Is the balloon still flying in Pokhara?",
      answer: "Yes. Balloon flights have run in Pokhara for many years, and we confirm the operator's schedule when you book. Flights depend on the weather each morning.",
    },
    {
      question: "Is it suitable for people afraid of heights?",
      answer: "Many people who dislike heights find a balloon surprisingly calm, because there is no wind and the motion is smooth. The basket has high sides and you stand throughout.",
    },
    {
      question: "Where do we land?",
      answer: "In a field chosen by the pilot as the wind carries the balloon, usually somewhere in the valley. The crew and our escort follow by road and drive you back.",
    },
  ],
  similar: ["ultralight-flight-in-pokhara", "tandem-paragliding-in-pokhara", "helicopter-mountain-flight-from-pokhara"],
  sectionText: {
    itinerary: "A sunrise hot air balloon flight over the Pokhara valley facing the Annapurna range, with transfers from your hotel.",
    map: "Balloons launch and land in fields around the Pokhara valley, chosen each morning by the wind. Tap the pin to see the meeting point.",
  },
  meta: {
    title: "Hot Air Balloon in Pokhara at Sunrise | Big Sky Treks",
    description: "A sunrise hot air balloon flight over the Pokhara valley, with Phewa Lake below and the Annapurna range lit up ahead. Hotel transfers included.",
    keywords:
      "hot air balloon Pokhara,balloon flight Pokhara,hot air balloon Nepal,sunrise balloon Pokhara,Pokhara balloon price,Annapurna balloon flight",
    tags: "Outdoor Activity,Hot Air Balloon,Pokhara",
  },
};

// ── Helicopter Mountain Flight ──────────────────────────────────────────────

const helicopter: Activity = {
  base: POKHARA,
  heroImage: S.annapurnaSunrise.id,
  gallery: [
    g(S.annapurnaSunrise, "Sunrise on the south face of Annapurna I, which towers over the landing at base camp."),
    g(S.sanctuaryPano, "The Annapurna Sanctuary in snow, the bowl of peaks the helicopter flies into."),
    g(S.fishtailGorge, "Machhapuchhre from the Modi Khola gorge, the route the flight follows into the Sanctuary."),
    g(S.hiunchuli, "Hiunchuli from the Annapurna Sanctuary."),
    g(S.mbc, "The lodges of Machhapuchhre Base Camp, passed just before the landing."),
  ],
  title: "Helicopter Mountain Flight from Pokhara",
  slug: "helicopter-mountain-flight-from-pokhara",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "tuesday",
  maxGroupSize: 5,
  stops: [POKHARA_AIRPORT, ANNAPURNA_BASE_CAMP],
  site: ANNAPURNA_BASE_CAMP,
  guide: ESCORT,
  dayTitle: "Helicopter from Pokhara into the Annapurna Sanctuary, a Landing at Annapurna Base Camp (4,130 m) and the Flight Back",
  paras: [
    "Pick-up from your hotel at about 6 am for the short drive to <strong>Pokhara International Airport</strong>, where you check in for a morning helicopter flight; the early hours bring the clearest skies. After a safety briefing you board the helicopter, which carries up to five passengers.",
    "The flight heads north up the Modi Khola valley, over the terraced villages of Ghandruk and Chhomrong, then into the deep gorge that leads to the Annapurna Sanctuary. Machhapuchhre rises sheer on your right, and the walls of the valley close in until the helicopter lifts over the last ridge into the Sanctuary, a great bowl of ice and rock ringed by Annapurna I, Annapurna South, Hiunchuli, Gangapurna and Machhapuchhre. The flight in takes about twenty to twenty-five minutes.",
    "The helicopter lands at <strong>Annapurna Base Camp (4,130 m)</strong>, where you have about fifteen to twenty minutes on the ground to walk around, take photos and stand among the giants. The time is kept short because of the altitude: you have climbed more than 3,000 m in minutes. Then you fly back down the valley to Pokhara, and our escort drives you to your hotel, about two hours after pick-up.",
  ],
  meals: "Not included",
  schedule: [
    ["6:00 am", "Pick-up from your hotel."],
    ["6:30 am", "Check-in and safety briefing at Pokhara International Airport."],
    ["7:00 am", "Take-off and the flight up the Modi Khola into the Annapurna Sanctuary."],
    ["7:25 am", "Landing at Annapurna Base Camp: about 15 to 20 minutes on the ground."],
    ["7:45 am", "Flight back to Pokhara."],
    ["8:30 am", "Back at your hotel."],
  ],
  pricing: [["1-1", 1850], ["2-2", 950], ["3-5", 650], ["6-100", 600]],
  overview: [
    "A <strong>helicopter mountain flight from Pokhara</strong> takes you into the heart of the Annapurna Sanctuary and lands at <strong>Annapurna Base Camp</strong>, at 4,130 m, in about twenty minutes, a journey that takes a week on foot. You fly up the Modi Khola valley past Machhapuchhre, land among the walls of Annapurna I, Annapurna South and Hiunchuli, and spend a short time on the ground before flying back.",
    "It is the most spectacular mountain experience you can have in a morning, and needs no fitness at all. We book you on a helicopter with an established operator, either sharing with other passengers or as a private charter, and arrange the transfers.",
  ],
  highlights: [
    ["Land at Annapurna Base Camp", "Stand at 4,130 m in the Annapurna Sanctuary, ringed by the giants of the range."],
    ["Past Machhapuchhre", "Fly up the Modi Khola with the sheer face of the Fishtail beside you."],
    ["A Week's Trek in 20 Minutes", "Over Ghandruk and Chhomrong and through the gorge into the Sanctuary."],
    ["No Fitness Needed", "The most dramatic mountain views in Nepal, without the walk."],
    ["Back by Breakfast", "The whole trip takes about two and a half hours from your hotel."],
  ],
  facts: [
    ["Flight", "Pokhara International Airport to Annapurna Base Camp (4,130 m) and back"],
    ["Flight Time", "About 20 to 25 minutes each way"],
    ["Time on the Ground", "About 15 to 20 minutes at Annapurna Base Camp"],
    ["Door to Door", "About 2½ hours"],
    ["Capacity", "Up to 5 passengers per helicopter; the price per person falls as more seats are filled"],
    ["Season", "Best from October to May, in the morning; the monsoon brings frequent cancellations"],
    ["Group Departure", "Every Tuesday, sharing seats, or as a private charter on any day"],
  ],
  sections: [
    {
      heading: "Shared Seats or a Private Charter",
      paras: [
        "A helicopter carries up to five passengers, and the cost of the flight is shared between them. Our group flight leaves every Tuesday, when solo travellers can share; on other days, or for a private flight, the price depends on how many of you there are, which is why the rate per person falls so steeply as the group grows.",
        "Larger groups fly in more than one helicopter or in two rotations.",
      ],
    },
    {
      heading: "Altitude",
      paras: [
        "Annapurna Base Camp is at 4,130 m, and you arrive there from 800 m in about twenty minutes, without time to acclimatise. The short time on the ground keeps the risk low, but some people feel light-headed or breathless; move slowly, and tell the pilot if you feel unwell.",
        "The flight is not recommended for people with serious heart or lung conditions, or in late pregnancy. Ask your doctor if in doubt.",
      ],
    },
    {
      heading: "Weather",
      paras: [
        "Mountain flights need clear weather in the Sanctuary, and the pilots decide on the morning whether it is safe to fly. Mornings are clearest, and October to December and March to May are the best months.",
        "If the flight is cancelled for the weather, we move it to the next suitable morning or refund you in full. Leave a spare day in your plans if you can.",
      ],
    },
  ],
  inclusions: [
    ["Hotel Transfers", "A private vehicle from your hotel to Pokhara International Airport and back."],
    ["Helicopter Flight", "The return helicopter flight to Annapurna Base Camp with a landing, with the operator's insurance, airport taxes and the Annapurna Conservation Area fees for the landing."],
  ],
  exclusions: [
    ["Meals", "Breakfast and other meals."],
    ["Extra Time", "Longer stops on the ground or extra landings, at the operator's hourly rate."],
    ["Travel Insurance", "Travel insurance, which we recommend."],
  ],
  addons: [{ title: "Breakfast Stop", description: "A stop for breakfast at a lodge on the way back down, where the operator allows, adding about half an hour.", unit: "person", pricePerUnit: 40 }],
  faqs: [
    {
      question: "Is it safe to land at 4,130 m without acclimatising?",
      answer:
        "For a short stop, it is safe for most healthy people, which is why the time on the ground is limited to about fifteen to twenty minutes. Move slowly and tell the pilot at once if you feel unwell. People with heart or lung conditions should ask their doctor first.",
    },
    {
      question: "Why is the price so much higher for one person?",
      answer:
        "The helicopter costs the same to fly whether one or five people are on board, so the cost is shared between the passengers. A solo traveller can join our Tuesday shared flight, or ask us about other days when seats are free.",
    },
  ],
  similar: ["ultralight-flight-in-pokhara", "hot-air-balloon-in-pokhara", "cross-country-paragliding-in-pokhara"],
  sectionText: {
    itinerary: "A morning helicopter flight from Pokhara into the Annapurna Sanctuary, with a landing at Annapurna Base Camp and transfers from your hotel.",
    map: "Pokhara International Airport and Annapurna Base Camp in the Annapurna Sanctuary, about 40 km north. Tap a pin to see the site.",
  },
  meta: {
    title: "Helicopter Mountain Flight from Pokhara to ABC | Big Sky Treks",
    description: "Fly from Pokhara into the Annapurna Sanctuary and land at Annapurna Base Camp (4,130 m), past Machhapuchhre, in a morning. Shared or private.",
    keywords:
      "helicopter mountain flight Pokhara,Annapurna Base Camp helicopter tour,ABC heli tour from Pokhara,helicopter tour Pokhara price,Annapurna helicopter flight,Machhapuchhre helicopter",
    tags: "Outdoor Activity,Helicopter,Pokhara",
  },
};

// ── ZipFlyer ────────────────────────────────────────────────────────────────

const zipflyer: Activity = {
  base: POKHARA,
  heroImage: P.fishtailGold.id,
  gallery: [
    g(P.fishtailGold, "Machhapuchhre, which faces you across the valley as the ZipFlyer drops off Sarangkot."),
    g(P.sarangkotTower, "The Sarangkot viewpoint, a short way above the ZipFlyer launch."),
    g(P.mardiFishtail, C.mardiFishtail),
    g(P.terraces, C.terraces),
  ],
  title: "ZipFlyer in Pokhara",
  slug: "zipflyer-in-pokhara",
  difficulty: "moderate",
  bestTime: "Sep-May",
  departureDay: "thursday",
  maxGroupSize: 16,
  stops: [ZIPFLYER_TOP, HEMJA_SETI],
  site: ZIPFLYER_TOP,
  guide: ESCORT,
  dayTitle: "Drive to the ZipFlyer Launch at Sarangkot (1,550 m), a 1.8 km Zipline Ride Down to Hemja (1,100 m) and Back to Pokhara",
  paras: [
    "Pick-up from your hotel for the drive up the north side of the Sarangkot ridge to the <strong>ZipFlyer launch</strong>, run by HighGround Nepal. At the top you are weighed, fitted with a harness and helmet and briefed by the crew, then you look down the line: about 1.8 km long, falling some 600 m to the Seti valley, and one of the longest and steepest ziplines in the world.",
    "Strapped into your harness and lying back in the seat, you are released down the first steep section, which drops at an angle of more than 50 degrees, and within seconds you are travelling at up to about 120 km/h, high above the forest and fields, with the Annapurna range and Machhapuchhre across the valley. Up to three people ride side by side on parallel lines, so you can fly with friends.",
    "The ride takes about two minutes, and a braking system slows you smoothly at the landing station by the Seti River at <strong>Hemja</strong>, where the crew unclips you. Photos and video can be bought at the landing. Our escort meets you there and drives you back to your hotel, about two and a half to three hours after pick-up.",
  ],
  meals: "Not included",
  schedule: [
    ["Slot time", "Pick-up from your hotel; slots run through the day."],
    ["+30 min", "Arrive at the launch on Sarangkot: weigh-in, harness and briefing."],
    ["+60 min", "The ride: about two minutes and 1.8 km down to Hemja."],
    ["+75 min", "Landing at Hemja; buy your photos and video if you wish."],
    ["+2½ hours", "Back at your hotel."],
  ],
  pricing: [["1-1", 105], ["2-5", 95], ["6-15", 90], ["16-100", 85]],
  overview: [
    "The <strong>ZipFlyer in Pokhara</strong> is a zipline ride of about 1.8 km from the Sarangkot ridge down to the Seti River at Hemja, falling some 600 m, at speeds of up to about 120 km/h. Its operator, HighGround Nepal, bills it as one of the longest, steepest and fastest ziplines in the world, and the view of the Annapurnas as you drop is unforgettable.",
    "No experience or fitness is needed: you sit back in a harness and let gravity do the rest. We arrange the booking, the transfers to the top and the pick-up at the bottom.",
  ],
  highlights: [
    ["1.8 km and 600 m Down", "One of the longest and steepest ziplines in the world, from Sarangkot to the Seti River."],
    ["Up to 120 km/h", "A steep launch section of more than 50 degrees, then a high-speed glide over the valley."],
    ["Fly Side by Side", "Up to three riders on parallel lines, so friends can ride together."],
    ["The Annapurnas Ahead", "Machhapuchhre and the Annapurna range across the valley as you ride."],
    ["Easy for Anyone", "No experience or fitness needed, just a harness and a head for speed."],
  ],
  facts: [
    ["Operator", "HighGround Nepal (ZipFlyer Nepal)"],
    ["Length", "About 1.8 km"],
    ["Vertical Drop", "About 600 m"],
    ["Speed", "Up to about 120 km/h, depending on your weight and the wind"],
    ["Ride Time", "About 2 minutes"],
    ["Door to Door", "About 2½ to 3 hours"],
    ["Weight and Age", "Minimum and maximum weights apply and the crew weighs everyone at the top; minimum age about 10; the operator has the final say"],
    ["Group Departure", "Every Thursday, or on any day the ZipFlyer is running"],
  ],
  sections: [
    {
      heading: "The Ride",
      paras: [
        "You ride lying back in a full-body harness, attached by a trolley to a steel cable. The first section is the steepest, and the acceleration is the most thrilling part; after that you glide fast and smoothly over the forest and fields, with time to look around.",
        "A magnetic braking system slows you at the bottom, so you do not need to brake or steer.",
      ],
    },
    {
      heading: "Who Can Ride",
      paras: [
        "The ZipFlyer suits most people, including those who would never bungee or paraglide. There are weight and age limits, and the crew weighs everyone at the top; tell us your weight when you book.",
        "It is not suitable for anyone with back or neck problems, heart conditions, recent surgery or in pregnancy.",
      ],
    },
    {
      heading: "Combine It",
      paras: [
        "The ZipFlyer's launch is near the Sarangkot viewpoint, so it combines well with a sunrise at Sarangkot or a tandem paraglide on the same day. HighGround Nepal also runs ATV rides and the Hemja bungee from the same area, and combination tickets are available.",
        "Ask us and we will plan the timing so you do not have to go up the hill twice.",
      ],
    },
  ],
  inclusions: [
    ["Hotel Transfers", "A private vehicle from your hotel to the ZipFlyer launch at Sarangkot, and from the landing at Hemja back to your hotel."],
    ["ZipFlyer Ride", "One ZipFlyer ride with the operator's harness, helmet, briefing and taxes."],
  ],
  exclusions: [
    ["Photos and Video", "The operator's photos and video of your ride, sold at the landing."],
    ["Meals", "Meals and snacks."],
  ],
  addons: [
    { title: "Photos and Video", description: "The operator's photos and video of your ride, handed over at the landing.", unit: "person", pricePerUnit: 15 },
    { title: "Sarangkot Sunrise First", description: "Start with sunrise at the Sarangkot viewpoint and breakfast on the ridge before your ride.", unit: "person", pricePerUnit: 20 },
  ],
  faqs: [
    {
      question: "How fast do you go?",
      answer: "Up to about 120 km/h on the steep first section, depending on your weight and the wind. The ride takes about two minutes from top to bottom.",
    },
    {
      question: "Is it scary?",
      answer: "The launch and the first steep drop are a thrill, but you are lying back, fully supported in a harness, and you do not have to do anything. Many people who would not bungee or paraglide love the ZipFlyer.",
    },
    {
      question: "Can we ride together?",
      answer: "Yes. There are parallel lines, so up to three riders can launch side by side.",
    },
  ],
  similar: ["atv-adventure-in-pokhara", "hemja-bungee-jump", "tandem-paragliding-in-pokhara"],
  sectionText: {
    itinerary: "A ZipFlyer ride of about 1.8 km from Sarangkot down to the Seti River at Hemja, with transfers from your Pokhara hotel.",
    map: "The ZipFlyer launch on the north side of Sarangkot and the landing at Hemja on the Seti River. Tap a pin to see the site.",
  },
  meta: {
    title: "ZipFlyer in Pokhara: 1.8 km Zipline from Sarangkot | Big Sky Treks",
    description: "Ride the ZipFlyer, a 1.8 km zipline dropping 600 m from Sarangkot to the Seti River at up to 120 km/h, facing the Annapurnas. Transfers included.",
    keywords:
      "ZipFlyer Pokhara,ZipFlyer Nepal,zipline Pokhara,Sarangkot zipline,longest zipline Nepal,HighGround Nepal zipline",
    tags: "Outdoor Activity,Zipline,Pokhara",
  },
};

export const AIR_ACTIVITIES: Activity[] = [tandem, crossCountry, ultralight, balloon, helicopter, zipflyer];
