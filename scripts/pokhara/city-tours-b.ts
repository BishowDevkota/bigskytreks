/**
 * Pokhara city tours, part 2: the nature and mountain view tour, the temples
 * and monasteries tour, the valley lake tour, the monasteries tour and the
 * temple tour. Built by create-kathmandu-valley-tours.mts --set pokhara.
 */
import { priced } from "../kathmandu-valley-tours/content";
import type { ValleyTour } from "../kathmandu-valley-tours/types";
import { POKHARA } from "../shared/base-city";
import { OTHER_MEALS, OWN_HOTEL, PKR_BOAT, PKR_LUNCH, PKR_VEHICLE } from "./city-tours-a";
import { BOAT, FEE } from "./fees";
import { C, g, P } from "./photos";
import {
  BAT_CAVE,
  BEGNAS,
  BHADRAKALI,
  BHAIRAB,
  BINDHYABASINI,
  GUPTESHWOR,
  LAKESIDE,
  MAHENDRA_CAVE,
  MATEPANI,
  OLD_BAZAAR,
  PANCHBHAIYA,
  PEACE_PAGODA,
  PUMDIKOT,
  RUPA,
  SARANGKOT,
  SETI_GORGE,
  TAL_BARAHI,
  TASHI_PALKHEL,
  TASHILING,
} from "./places";

// ── Pokhara Nature and Mountain View Tour ───────────────────────────────────

const natureFees = [FEE.sarangkot, FEE.mahendraCave, FEE.batCave];

export const natureTour: ValleyTour = {
  base: POKHARA,
  title: "Pokhara Nature and Mountain View Tour",
  slug: "pokhara-nature-and-mountain-view-tour",
  difficulty: "easy",
  bestTime: "Oct-Apr",
  departureDay: "friday",
  maxGroupSize: 16,
  heroImage: P.fishtailGold.id,
  gallery: [
    g(P.fishtailGold, "Machhapuchhre in the first light, the view that draws people up to the ridges above Pokhara before dawn."),
    g(P.sarangkotTower, C.sarangkotTower),
    g(P.phewaDawn, C.phewaDawn),
    g(P.peacePagoda, C.peacePagoda),
    g(P.sunriseClouds, C.sunriseClouds),
    g(P.paraglider, C.paraglider),
  ],
  days: [
    {
      title: "Sunrise at Sarangkot (1,592 m), Mahendra Cave and the Bat Cave, the Seti River Gorge, Pumdikot (1,350 m) and the World Peace Pagoda",
      stops: [SARANGKOT, MAHENDRA_CAVE, BAT_CAVE, SETI_GORGE, PUMDIKOT, PEACE_PAGODA, LAKESIDE],
      meals: "Breakfast and lunch",
      stay: null,
      paras: [
        "Your guide collects you about an hour before sunrise for the drive up to <strong>Sarangkot (1,592 m)</strong>. From the ridge-top viewpoint you watch the first light reach Dhaulagiri in the west, then Annapurna South, Hiunchuli, Machhapuchhre and the Annapurnas, while Phewa Lake and the valley lie in shadow and mist below. On clear mornings Manaslu appears far to the east. Breakfast is on the ridge, with the paragliders setting up for their first flights.",
        "Then down to the north of the city and underground. <strong>Mahendra Cave</strong> is a limestone cave with stalactites and a small Shiva shrine, lit along its main passage, and a short walk away the <strong>Bat Cave</strong> is the opposite: dark, wet and full of roosting bats, with a torch-lit scramble to a tight squeeze at the exit, which you can skip by walking back the way you came. On the way back into the city you stop at the K.I. Singh Bridge to look down into the <strong>Seti River Gorge</strong>, where the milky glacial river runs in a slot so narrow and deep that it is almost invisible.",
        "After lunch the vehicle climbs the hills south-west of Phewa Lake to <strong>Pumdikot (1,350 m)</strong>, a hilltop crowned by a great statue of Shiva, 51 feet tall on its white stupa, completed in 2021, with one of the widest views of the Annapurnas above the lake. A short drive along the ridge brings you to the <strong>World Peace Pagoda</strong>, the white stupa above the south shore, for the late-afternoon light.",
        "To finish, you walk down from the pagoda through the forest to the shore of Phewa Lake, about forty-five minutes on a stone path, and a rowing boat carries you back across the water to <strong>Lakeside</strong> as the light fades, at about 5:30 pm.",
      ],
    },
  ],
  schedule: [
    ["5:00 am", "Pick-up from your hotel, about an hour before sunrise (earlier in summer, later in winter)."],
    ["6:00 am", "Sunrise over the Himalaya from Sarangkot, then breakfast on the ridge."],
    ["8:30 am", "Mahendra Cave and the Bat Cave."],
    ["10:30 am", "The Seti River Gorge from the K.I. Singh Bridge."],
    ["12:00 pm", "Lunch."],
    ["1:30 pm", "Pumdikot and its view of the Annapurnas."],
    ["3:00 pm", "The World Peace Pagoda."],
    ["4:30 pm", "Walk down to Phewa Lake and take the boat back to Lakeside."],
    ["5:30 pm", "Back in Lakeside."],
  ],
  fees: natureFees,
  pricing: priced("full", [...natureFees, BOAT]),
  overview: [
    "The <strong>Pokhara Nature and Mountain View Tour</strong> is a day for the landscape rather than the city: the Himalaya, the caves under the valley floor, the gorge of the Seti River and the ridges above Phewa Lake. It starts with sunrise over the Annapurna range from <strong>Sarangkot</strong>, goes underground into <strong>Mahendra Cave</strong> and the <strong>Bat Cave</strong>, looks into the <strong>Seti River Gorge</strong>, then climbs to the Shiva statue of <strong>Pumdikot</strong> and the <strong>World Peace Pagoda</strong> for the afternoon views.",
    "It ends the best way to finish a day in Pokhara: a forest walk down from the pagoda to the lake and a rowing boat back across Phewa to Lakeside at dusk. A licensed guide, a private vehicle, breakfast on the ridge, lunch, the boat and the entry tickets are all included.",
  ],
  highlights: [
    ["Sunrise from Sarangkot", "The first light on Dhaulagiri, the Annapurnas and Machhapuchhre, with the valley still in mist below."],
    ["Two Caves", "The lit limestone halls of Mahendra Cave, and the bats and the tight squeeze of the Bat Cave."],
    ["The Seti River Gorge", "A milky glacial river running in a slot so deep that it barely shows from the bridge."],
    ["Pumdikot and the Peace Pagoda", "The two finest viewpoints above Phewa Lake, in the afternoon light."],
    ["Back by Boat", "A forest walk down to the lake and a row back across Phewa at dusk."],
  ],
  facts: [
    ["Duration", "One day, from about an hour before sunrise to about 5:30 pm"],
    ["Places", "Sarangkot, Mahendra Cave, the Bat Cave, the Seti River Gorge, Pumdikot, the World Peace Pagoda and Phewa Lake"],
    ["Getting Around", "A private vehicle, a 45-minute walk down to the lake and a rowing boat back to Lakeside"],
    ["Walking", "About two hours in all, including the caves and the forest path from the pagoda"],
    ["Start and Finish", "Your hotel in Lakeside, Damside or central Pokhara; the tour ends in Lakeside"],
    ["Group Departure", "Every Friday, or as a private tour on any day"],
    ["Best Time", "October to April; from June to September cloud usually hides the mountains"],
  ],
  sections: [
    {
      heading: "The Mountains You See",
      paras: [
        "From the ridges above Pokhara the Himalaya fill the northern skyline: Dhaulagiri (8,167 m) far to the west, then Annapurna South, Hiunchuli, Machhapuchhre (6,993 m), the Annapurnas and Lamjung Himal, with Manaslu far to the east on the clearest days. Machhapuchhre, the sacred Fishtail that has never been climbed, dominates every view because it is so close.",
        "The air is clearest from October to December and after rain, and haze often builds by late morning in spring.",
      ],
    },
    {
      heading: "The Caves",
      paras: [
        "The Pokhara valley sits on thick deposits of limestone and gravel, which the water has hollowed into caves, sinkholes and gorges. Mahendra Cave is an easy walk on a lit path. The Bat Cave needs a torch, which your guide brings, and ends in a narrow squeeze up through a gap in the rock; anyone who prefers not to squeeze simply walks back out the way they came in.",
        "Wear shoes with a good grip, as both caves are wet underfoot. Mahendra Cave is reported to close on some Tuesdays, which is why this tour does not run on that day.",
      ],
    },
    {
      heading: "If the Weather Is Cloudy",
      paras: [
        "The tour runs whatever the weather, because the caves, the gorge and the walk down to the lake are worth seeing in any light. If cloud hides the mountains at dawn, your guide can swap the order and try the viewpoints later in the day if the sky clears.",
        "On a private tour, you can also ask to move the sunrise to the next clear morning.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van for the day, including the pre-dawn drive to Sarangkot."],
    ["Boat on Phewa Lake", "A rowing boat with its boatman from below the World Peace Pagoda back to Lakeside, with life jackets."],
    ["Meals", "Breakfast on the ridge at Sarangkot and lunch on the way."],
  ],
  exclusions: [OWN_HOTEL, ["Dinner", "Dinner, and any food beyond the breakfast and lunch named in the inclusions."]],
  addons: [
    { title: "Tandem Paragliding from Sarangkot", description: "A 20 to 30-minute tandem flight from Sarangkot after sunrise, landing by Phewa Lake, with a licensed pilot.", unit: "person", pricePerUnit: 95 },
    { title: "Torch and Headlamp Hire", description: "A headlamp of your own for the Bat Cave, instead of sharing the guide's torch.", unit: "person", pricePerUnit: 3 },
  ],
  faqs: [
    {
      question: "Is the Bat Cave difficult?",
      answer:
        "The cave itself is an easy walk on a wet, uneven floor. The challenge is the exit, a narrow squeeze up through the rock that needs some wriggling. It is optional: anyone can walk back out the way they came in.",
    },
    {
      question: "What if it is cloudy at sunrise?",
      answer:
        "The rest of the day still goes ahead, and your guide can rearrange the order to try the viewpoints later if the sky clears. On a private tour we can move the sunrise to another morning.",
    },
    {
      question: "How long is the walk down from the pagoda?",
      answer:
        "About forty-five minutes downhill on a stone and dirt path through the forest. If you would rather not walk, the vehicle takes you back to Lakeside by road instead.",
    },
  ],
  similar: ["pokhara-complete-sightseeing-tour", "pokhara-valley-lake-tour", "pokhara-full-day-city-tour"],
  sectionText: {
    itinerary: "A day from your Pokhara hotel to Sarangkot for sunrise, the caves, the Seti Gorge, Pumdikot and the World Peace Pagoda, ending by boat across Phewa Lake.",
    map: "Sarangkot and the caves north of the city, the Seti River Gorge, and Pumdikot and the World Peace Pagoda on the ridge above Phewa Lake. Tap a pin to see the place.",
  },
  meta: {
    title: "Pokhara Nature and Mountain View Tour | Big Sky Treks",
    description: "Sunrise at Sarangkot, Mahendra and Bat caves, the Seti Gorge, Pumdikot and the World Peace Pagoda, ending by boat across Phewa Lake. Guide and meals included.",
    keywords:
      "Pokhara Nature and Mountain View Tour,Sarangkot sunrise,Pokhara mountain view tour,Mahendra Cave,Bat Cave Pokhara,Pumdikot,World Peace Pagoda,Pokhara day tour",
    tags: "City Tour,Pokhara,Mountain View",
  },
};

// ── Pokhara Temples and Monasteries Tour ────────────────────────────────────

const tmFees = [FEE.gupteshwor];

export const templesMonasteriesTour: ValleyTour = {
  base: POKHARA,
  title: "Pokhara Temples and Monasteries Tour",
  slug: "pokhara-temples-and-monasteries-tour",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "sunday",
  maxGroupSize: 16,
  heroImage: P.peacePagoda.id,
  gallery: [
    g(P.peacePagoda, C.peacePagoda),
    g(P.phewaBoats, "Boats waiting at Lakeside to row pilgrims out to the island temple of Tal Barahi."),
    g(P.phewaMist, C.phewaMist),
    g(P.mardiFishtail, "Machhapuchhre, the sacred Fishtail, which no one is allowed to climb, rising above Pokhara's temples."),
  ],
  days: [
    {
      title: "Bindhyabasini, Bhimsen and Bhairab, Matepani Gumba, Bhadrakali, Tashiling, the Gupteshwor Cave and Tal Barahi",
      stops: [BINDHYABASINI, OLD_BAZAAR, BHAIRAB, MATEPANI, BHADRAKALI, TASHILING, GUPTESHWOR, TAL_BARAHI],
      meals: "Lunch",
      stay: null,
      paras: [
        "Pick-up from your hotel at 8:30 am for <strong>Bindhyabasini</strong>, the hilltop temple of the goddess Bhagwati above the old town, at the busiest time of morning worship, when bells ring and families bring flowers, rice and red powder. From there you walk down into the <strong>Old Pokhara Bazaar</strong> to the two-tiered <strong>Bhimsen temple</strong> of the Newar god of trade, with its carved roof struts, and the nearby shrine of <strong>Bhairab</strong>.",
        "Then across the city to its eastern hills and the Buddhist side of Pokhara. <strong>Matepani Gumba</strong> is a Kagyu monastery founded in 1960 by monks from Manang, with a painted prayer hall where the monks chant in the mornings and a view over the whole city. A few minutes away, on a wooded knoll, is the temple of the goddess <strong>Bhadrakali</strong>, reached by a flight of steps through the trees. Lunch is in the city.",
        "After lunch you visit <strong>Tashiling</strong>, one of the Tibetan settlements founded for refugees in the 1960s, where the monastery is the centre of the community and the older residents walk the prayer wheels in the afternoon. Next door, the <strong>Gupteshwor Mahadev Cave</strong> leads down into the rock to a lit shrine of Shiva.",
        "The day ends on Phewa Lake, with a rowing boat out to <strong>Tal Barahi</strong>, the island pagoda of the goddess Barahi, the most visited temple in Pokhara, and back to Lakeside at about 5 pm.",
      ],
    },
  ],
  schedule: [
    ["8:30 am", "Pick-up from your hotel."],
    ["9:00 am", "Bindhyabasini temple during morning worship."],
    ["10:00 am", "The old bazaar, the Bhimsen temple and the Bhairab shrine."],
    ["11:00 am", "Matepani Gumba and the Bhadrakali temple."],
    ["12:30 pm", "Lunch."],
    ["1:45 pm", "Tashiling Tibetan settlement and its monastery."],
    ["2:45 pm", "The Gupteshwor Mahadev Cave."],
    ["3:45 pm", "Boat across Phewa Lake to Tal Barahi and back."],
    ["5:00 pm", "Back in Lakeside."],
  ],
  fees: tmFees,
  pricing: priced("full", [...tmFees, BOAT]),
  overview: [
    "The <strong>Pokhara Temples and Monasteries Tour</strong> visits the places where Pokhara's Hindus and Buddhists worship, in a single day. The Hindu side runs from <strong>Bindhyabasini</strong>, the city's favourite temple, and the <strong>Bhimsen</strong> and <strong>Bhairab</strong> temples of the old bazaar to <strong>Bhadrakali</strong>, the cave shrine of <strong>Gupteshwor Mahadev</strong> and the island temple of <strong>Tal Barahi</strong>. The Buddhist side is the Manangi monastery of <strong>Matepani</strong> and the Tibetan settlement of <strong>Tashiling</strong>.",
    "A licensed guide explains the gods, the rituals and the etiquette of each place, a private vehicle takes you between them, and lunch, the boat to Tal Barahi and the entry ticket for the cave are included.",
  ],
  highlights: [
    ["Bindhyabasini at Morning Worship", "Bells, offerings and the view of Machhapuchhre from Pokhara's favourite temple."],
    ["The Old Bazaar Temples", "The carved Bhimsen temple of the Newar merchants, and the shrine of Bhairab."],
    ["Matepani and Tashiling", "The monasteries of Pokhara's Manangi and Tibetan Buddhist communities."],
    ["A Cave Shrine of Shiva", "The lit shrine of Gupteshwor Mahadev, deep in the rock below the city."],
    ["Tal Barahi by Boat", "A rowing boat to the island pagoda on Phewa Lake to end the day."],
  ],
  facts: [
    ["Duration", "One day, about 8½ hours from pick-up to the end in Lakeside"],
    ["Sites", "Bindhyabasini, the Bhimsen and Bhairab temples, Matepani Gumba, Bhadrakali, Tashiling, the Gupteshwor cave and Tal Barahi"],
    ["Getting Around", "A private vehicle across the city and a rowing boat on Phewa Lake"],
    ["Walking", "About two hours on foot in all, with steps at Bindhyabasini, Matepani and Bhadrakali"],
    ["Start and Finish", "Your hotel in Lakeside, Damside or central Pokhara; the tour ends in Lakeside"],
    ["Group Departure", "Every Sunday, or as a private tour on any day"],
    ["Best Time", "All year; Dashain and Tihar in October and November are the most colourful times"],
  ],
  sections: [
    {
      heading: "The Gods of Pokhara",
      paras: [
        "Most of Pokhara's temples are dedicated to forms of the goddess: Bhagwati at Bindhyabasini, Barahi on her island in Phewa Lake and Bhadrakali on her hill. Saturday is the goddess's day and the busiest at all three. Bhimsen, a hero of the Mahabharata, is worshipped by the Newars as the god of trade, and Shiva is worshipped in the cave of Gupteshwor and as Bhairab.",
        "The Buddhist monasteries belong to the Tibetan and Manangi communities who settled here from the 1950s and 1960s, and follow the Tibetan traditions.",
      ],
    },
    {
      heading: "Temple and Monastery Etiquette",
      paras: [
        "Take off your shoes before entering a temple or a monastery prayer hall, walk clockwise around shrines and stupas, and do not touch offerings or images. Leather may not be welcome in some Hindu shrines.",
        "Ask before photographing people at prayer, and never photograph inside the sanctum of a Hindu temple or during a ceremony in a monastery without permission. A small donation at the altar is always welcome but never expected.",
      ],
    },
    {
      heading: "Festivals",
      paras: [
        "During Dashain, in late September or October, Bindhyabasini and Bhadrakali fill with families making offerings and sacrifices to the goddess. In Tihar, a few weeks later, the old bazaar is lit with oil lamps.",
        "At the monasteries, Losar, the Tibetan New Year in February or March, brings masked dances and family gatherings. Tell us if you would like your tour to coincide with a festival, or to avoid the crowds.",
      ],
    },
  ],
  inclusions: [PKR_VEHICLE, PKR_BOAT, PKR_LUNCH],
  exclusions: [OWN_HOTEL, OTHER_MEALS, ["Offerings", "Flowers, butter lamps and other offerings at the temples and monasteries, if you wish to make them."]],
  addons: [
    { title: "Butter Lamp Offering", description: "Light butter lamps at the Tashiling monastery with your guide, a traditional Tibetan offering.", unit: "group", pricePerUnit: 10 },
    { title: "Sarangkot Sunrise First", description: "Start the day at Sarangkot for sunrise over the Annapurna range before the temples, with breakfast on the ridge.", unit: "person", pricePerUnit: 20 },
  ],
  faqs: [
    {
      question: "Can non-Hindus enter the temples?",
      answer:
        "Yes. Pokhara's temples are open to visitors of any faith, though you should not enter the inner sanctum where only priests go, and photography is not allowed inside the Gupteshwor cave shrine.",
    },
    {
      question: "Will we see the monks at prayer?",
      answer:
        "Often. Morning and late-afternoon prayers are the most common times, and visitors may sit quietly at the back of the hall. Prayer times vary, so your guide will tell you what is happening on the day.",
    },
    {
      question: "How is this different from the separate temple and monastery tours?",
      answer:
        "This tour mixes both faiths in one day. Our Pokhara Temple Sightseeing Tour concentrates on the Hindu temples and adds the Shiva statue of Pumdikot, and our Pokhara Monasteries Sightseeing Tour spends the whole day with the Buddhist communities, including the large monastery of Tashi Palkhel.",
    },
  ],
  similar: ["pokhara-temple-sightseeing-tour", "pokhara-monasteries-sightseeing-tour", "pokhara-heritage-and-cultural-tour"],
  sectionText: {
    itinerary: "One day from your Pokhara hotel to the city's Hindu temples and Buddhist monasteries, ending with a boat to Tal Barahi, with a guide, private transport and lunch.",
    map: "Bindhyabasini and the old bazaar in the north of the city, Matepani and Bhadrakali in the east, Tashiling and the Gupteshwor cave in the south and Tal Barahi on Phewa Lake. Tap a pin to see the site.",
  },
  meta: {
    title: "Pokhara Temples and Monasteries Tour | Big Sky Treks",
    description: "Pokhara's Hindu temples and Buddhist monasteries in a day: Bindhyabasini, Bhimsen, Matepani, Bhadrakali, Tashiling, Gupteshwor and Tal Barahi by boat.",
    keywords:
      "Pokhara Temples and Monasteries Tour,Pokhara temple tour,Pokhara monastery tour,Bindhyabasini temple,Matepani Gumba,Tal Barahi temple,Gupteshwor Mahadev Cave,Tashiling",
    tags: "City Tour,Pokhara,Temples",
  },
};

// ── Pokhara Valley Lake Tour ────────────────────────────────────────────────

export const lakeTour: ValleyTour = {
  base: POKHARA,
  title: "Pokhara Valley Lake Tour",
  slug: "pokhara-valley-lake-tour",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "tuesday",
  maxGroupSize: 16,
  heroImage: P.phewaBoats.id,
  gallery: [
    g(P.phewaBoats, C.phewaBoats),
    g(P.phewaDawn, "Dawn on Phewa Lake, where the tour starts on the water before the day's crowds."),
    g(P.phewaMist, C.phewaMist),
    g(P.terraces, "Terraced hillsides and farmhouses, the countryside around Begnas and Rupa lakes."),
  ],
  days: [
    {
      title: "Dawn on Phewa Lake and Tal Barahi, Begnas Lake by Boat, the Panchbhaiya Danda Ridge and Rupa Lake",
      stops: [LAKESIDE, TAL_BARAHI, BEGNAS, PANCHBHAIYA, RUPA],
      meals: "Breakfast and lunch",
      stay: null,
      paras: [
        "An early start on <strong>Phewa Lake</strong>, the largest of the Pokhara valley's lakes: your guide meets you at 6:30 am in Lakeside and a rowing boat takes you out across the still water, when the mist is still lifting and, on clear mornings, the Annapurnas and Machhapuchhre are reflected in the lake. You stop at the island temple of <strong>Tal Barahi</strong> as the first pilgrims arrive, then row back for breakfast by the lake.",
        "After breakfast the vehicle drives east across the valley, about 45 minutes, to <strong>Begnas Lake</strong>, the second of the valley's lakes, quieter and greener than Phewa, ringed by forest, rice fields and fish ponds. From the dam at its western end a boat takes you out onto the water for an hour, past the floating fish-farm cages towards the forested shore.",
        "Then you walk up onto <strong>Panchbhaiya Danda</strong>, the wooded ridge that divides Begnas from its smaller neighbour, about an hour on village paths, to the view tower on top. From here both lakes lie below you, and on a clear day the whole Annapurna range rises beyond them. Lunch is a fish curry, the local speciality, at a restaurant by the lake.",
        "In the afternoon you walk or drive down to <strong>Rupa Lake</strong>, a small, reed-fringed lake that a local co-operative manages for fishing and conservation, and one of the best places in the valley for waterbirds. The drive back to your hotel takes about an hour, getting you back at about 4:30 pm.",
      ],
    },
  ],
  schedule: [
    ["6:30 am", "Meet your guide in Lakeside for a dawn boat on Phewa Lake to Tal Barahi."],
    ["8:00 am", "Breakfast by the lake."],
    ["9:00 am", "Drive east to Begnas Lake."],
    ["10:00 am", "An hour on Begnas Lake by boat."],
    ["11:15 am", "Walk up to the view tower on Panchbhaiya Danda."],
    ["12:45 pm", "Fish-curry lunch by Begnas Lake."],
    ["2:00 pm", "Rupa Lake and its birds."],
    ["3:30 pm", "Drive back to Pokhara."],
    ["4:30 pm", "Back at your hotel."],
  ],
  fees: [],
  pricing: priced("full", [BOAT, BOAT]),
  overview: [
    "The <strong>Pokhara Valley Lake Tour</strong> spends a day on and around the lakes that give Pokhara its character. Nine lakes in the valley, from Phewa to Begnas and Rupa, are protected together as the Lake Cluster of Pokhara Valley, a Ramsar wetland of international importance. You start on <strong>Phewa Lake</strong> at dawn with a boat to the island temple of <strong>Tal Barahi</strong>, then cross the valley to <strong>Begnas Lake</strong> for an hour on the water, walk the ridge of <strong>Panchbhaiya Danda</strong> between the lakes and finish at <strong>Rupa Lake</strong>, the best for birds.",
    "It is a gentle day of boats, short walks and village countryside, away from the busy centre. A licensed guide, a private vehicle, both boats, breakfast and a lakeside fish-curry lunch are included.",
  ],
  highlights: [
    ["Dawn on Phewa Lake", "A rowing boat on still water with the Annapurnas reflected in it, before the crowds."],
    ["Tal Barahi", "The island temple of the goddess Barahi as the morning pilgrims arrive."],
    ["Begnas Lake by Boat", "An hour on Pokhara's quieter second lake, among forest, rice fields and fish farms."],
    ["Between Two Lakes", "The view tower on Panchbhaiya Danda, looking down on Begnas and Rupa with the Himalaya beyond."],
    ["Rupa Lake", "A small, community-managed lake that is one of the valley's best spots for waterbirds."],
  ],
  facts: [
    ["Duration", "One day, about 10 hours from 6:30 am to about 4:30 pm"],
    ["Lakes", "Phewa, Begnas and Rupa, with Tal Barahi temple and the Panchbhaiya Danda ridge"],
    ["Getting Around", "Rowing boats on Phewa and Begnas, a private vehicle across the valley (about 15 km each way) and short walks"],
    ["Walking", "About two hours in all, on village paths with a gentle climb to the view tower"],
    ["Start and Finish", "Lakeside at 6:30 am; back at your hotel at about 4:30 pm"],
    ["Group Departure", "Every Tuesday, or as a private tour on any day"],
    ["Best Time", "October to May; the winter months bring the most migrant waterbirds"],
  ],
  sections: [
    {
      heading: "The Lakes of the Pokhara Valley",
      paras: [
        "The Pokhara valley holds a cluster of lakes formed where rivers and landslides dammed the valley floor. Phewa is by far the largest and the one most visitors know; Begnas, Rupa, Dipang, Maidi, Khaste, Neureni, Gunde and Kamalpokhari lie east and south of the city. In 2016 the nine were listed together as a Ramsar wetland of international importance.",
        "Begnas and Rupa, in the old municipality of Lekhnath, are still lakes of farming villages, fish ponds and forest, and give a very different picture of the valley from Lakeside.",
      ],
    },
    {
      heading: "Birds on the Lakes",
      paras: [
        "Rupa and the quieter shores of Begnas are good places to see waterbirds, especially from November to February, when migrant ducks arrive from the north. Herons, egrets, kingfishers and cormorants can be seen all year, and the forest on the ridge between the lakes holds woodland birds.",
        "Bring binoculars if you have them; if birds are your main interest, see our Birdwatching in Pokhara outing, which spends the day with a specialist guide.",
      ],
    },
    {
      heading: "On the Water",
      paras: [
        "The boats on both lakes are wooden rowing boats with experienced boatmen, and life jackets are provided and worn. The water is calm, and the boats keep close to the shore.",
        "The dawn boat on Phewa is the most beautiful part of the day when the sky is clear. In the monsoon, mornings are often cloudy, but the lakes are at their fullest and greenest.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van from Lakeside to Begnas and Rupa and back to your hotel."],
    ["Boats", "A rowing boat with its boatman on Phewa Lake at dawn and on Begnas Lake, with life jackets."],
    ["Meals", "Breakfast in Lakeside after the dawn boat, and a fish-curry lunch by Begnas Lake (vegetarian on request)."],
  ],
  exclusions: [OWN_HOTEL, ["Dinner", "Dinner, and any food beyond the breakfast and lunch named in the inclusions."]],
  addons: [
    { title: "Kayak on Begnas Lake", description: "Swap the rowing boat on Begnas for an hour in a sit-on-top kayak, with a paddle, a life jacket and a short lesson.", unit: "person", pricePerUnit: 10 },
    { title: "Birding Guide", description: "A specialist birdwatching guide with a spotting scope for the day, in place of the regular guide.", unit: "group", pricePerUnit: 40 },
  ],
  faqs: [
    {
      question: "Do I need to be able to swim?",
      answer:
        "No. The boats are rowed by experienced boatmen on calm water close to the shore, and everyone wears a life jacket. If you take a kayak, tell us if you are not a confident swimmer.",
    },
    {
      question: "Is there an entry fee for the lakes?",
      answer:
        "No. The lakes and the ridge are free to visit. The price includes both boats, which are hired by the hour.",
    },
    {
      question: "Why does the tour start so early?",
      answer:
        "Because Phewa Lake is at its most beautiful at dawn: still water, mist and, on clear mornings, the mountains reflected in it. By late morning the wind picks up and the lake is busy with boats.",
    },
  ],
  similar: ["pokhara-nature-and-mountain-view-tour", "pokhara-half-day-city-tour", "pokhara-complete-sightseeing-tour"],
  sectionText: {
    itinerary: "A day on and around Pokhara's lakes, from a dawn boat on Phewa to Begnas, the Panchbhaiya Danda ridge and Rupa Lake, with a guide, private transport, boats and meals.",
    map: "Phewa Lake and Tal Barahi by the city, and Begnas Lake, the Panchbhaiya Danda ridge and Rupa Lake about 15 km to the east. Tap a pin to see the place.",
  },
  meta: {
    title: "Pokhara Valley Lake Tour: Phewa, Begnas and Rupa | Big Sky Treks",
    description: "A dawn boat on Phewa Lake, Begnas Lake by boat, the ridge between Begnas and Rupa and a lakeside fish-curry lunch: Pokhara's lakes in a day.",
    keywords:
      "Pokhara Valley Lake Tour,Pokhara lakes tour,Phewa Lake boating,Begnas Lake,Rupa Lake,Panchbhaiya Danda,Lake Cluster of Pokhara Valley,Tal Barahi",
    tags: "City Tour,Pokhara,Lakes",
  },
};

// ── Pokhara Monasteries Sightseeing Tour ────────────────────────────────────

export const monasteriesTour: ValleyTour = {
  base: POKHARA,
  title: "Pokhara Monasteries Sightseeing Tour",
  slug: "pokhara-monasteries-sightseeing-tour",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "monday",
  maxGroupSize: 16,
  heroImage: P.peacePagoda.id,
  gallery: [
    g(P.peacePagoda, "The World Peace Pagoda, built by the Japanese Buddhist order Nipponzan Myohoji above Phewa Lake."),
    g(P.phewaDawn, C.phewaDawn),
    g(P.mardiFishtail, C.mardiFishtail),
    g(P.phewaMist, C.phewaMist),
  ],
  days: [
    {
      title: "Matepani Gumba, the Monasteries of Tashi Palkhel, the Tashiling Settlement and the World Peace Pagoda",
      stops: [MATEPANI, TASHI_PALKHEL, TASHILING, PEACE_PAGODA],
      meals: "Lunch",
      stay: null,
      paras: [
        "Pick-up from your hotel at 8 am for <strong>Matepani Gumba</strong>, on its hill on the east side of the city, in time for the monks' morning prayers. The monastery was founded in 1960 by monks from Manang, whose Nyeshang community had settled in Pokhara, and belongs to the Kagyu school of Tibetan Buddhism. Its prayer hall is painted from floor to ceiling and holds large gilded images, and from its courtyard you look out over the whole of Pokhara to the mountains.",
        "Then north up the Baglung road to Hemja and <strong>Tashi Palkhel</strong>, the largest of the Tibetan refugee settlements around Pokhara, founded in the 1960s. At its heart is the <strong>Jangchub Choeling</strong> monastery, home to hundreds of monks, and beside it the <strong>Pema Ts'al Sakya Monastic Institute</strong>, where young monks of the Sakya school study. Your guide takes you into the prayer halls and around the settlement, where elderly Tibetans walk the prayer wheels and weave carpets. Lunch is Tibetan food in the settlement: momos, thukpa and butter tea for the brave.",
        "In the afternoon you drive back through the city to <strong>Tashiling</strong>, the smaller Tibetan settlement near Davis Falls, with its own monastery, carpet workshop and craft stalls, and a quieter, village feel.",
        "The day ends on the ridge above Phewa Lake at the <strong>World Peace Pagoda</strong>, the white stupa built by the Japanese Buddhist order Nipponzan Myohoji and completed in 1999, one of more than eighty peace pagodas the order has built around the world. You walk its circuit in the late-afternoon light before the drive back to your hotel at about 5 pm.",
      ],
    },
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel."],
    ["8:30 am", "Matepani Gumba during morning prayers."],
    ["10:00 am", "Drive to Hemja; Jangchub Choeling and the Pema Ts'al Sakya Monastic Institute in Tashi Palkhel."],
    ["12:30 pm", "Tibetan lunch in the settlement."],
    ["2:00 pm", "Tashiling settlement, its monastery and carpet workshop."],
    ["3:30 pm", "The World Peace Pagoda."],
    ["5:00 pm", "Back at your hotel."],
  ],
  fees: [],
  pricing: priced("full", []),
  overview: [
    "The <strong>Pokhara Monasteries Sightseeing Tour</strong> spends a day with Pokhara's Buddhist communities. It begins at <strong>Matepani Gumba</strong>, the Kagyu monastery founded by monks from Manang, during morning prayers, then visits the two Tibetan settlements founded for refugees in the 1960s: <strong>Tashi Palkhel</strong> at Hemja, with the large <strong>Jangchub Choeling</strong> monastery and the <strong>Pema Ts'al Sakya Monastic Institute</strong>, and the smaller <strong>Tashiling</strong>. It ends at the <strong>World Peace Pagoda</strong>, the Japanese stupa on the ridge above Phewa Lake.",
    "A licensed guide explains the Tibetan Buddhist traditions and the history of the settlements, a private vehicle takes you between them and lunch is Tibetan food in Tashi Palkhel. None of the monasteries charges an entry fee.",
  ],
  highlights: [
    ["Morning Prayers at Matepani", "Chanting monks in the painted hall of Pokhara's Manangi monastery."],
    ["Tashi Palkhel", "The largest Tibetan settlement around Pokhara, with the great monastery of Jangchub Choeling."],
    ["A Monastic School", "The Pema Ts'al Sakya Monastic Institute, where young monks study."],
    ["Tibetan Lunch", "Momos and thukpa in the settlement, with butter tea for the brave."],
    ["The World Peace Pagoda", "The white Japanese stupa above Phewa Lake in the late-afternoon light."],
  ],
  facts: [
    ["Duration", "One day, about 9 hours from pick-up to drop-off"],
    ["Sites", "Matepani Gumba, Jangchub Choeling and the Pema Ts'al Sakya Monastic Institute at Tashi Palkhel, Tashiling and the World Peace Pagoda"],
    ["Getting Around", "A private vehicle, about 35 km in all"],
    ["Walking", "About an hour and a half on foot in all, with steps at Matepani and a short climb to the pagoda"],
    ["Start and Finish", "Your hotel in Lakeside, Damside or central Pokhara, 8 am to about 5 pm"],
    ["Group Departure", "Every Monday, or as a private tour on any day"],
    ["Best Time", "All year; Losar, the Tibetan New Year in February or March, brings ceremonies and dances"],
  ],
  sections: [
    {
      heading: "Tibetans and Manangis in Pokhara",
      paras: [
        "After 1959, thousands of Tibetans crossed the Himalaya into Nepal, and several settlements were founded for them around Pokhara in the 1960s, Tashi Palkhel and Tashiling among them. Each has its monastery, school and carpet workshops, and for many years carpet weaving was their main livelihood.",
        "Matepani belongs to a different community: the Nyeshang people of Manang, north of the Annapurnas, whose Buddhism and language are close to Tibet's and who moved to Pokhara as traders.",
      ],
    },
    {
      heading: "Visiting a Monastery",
      paras: [
        "Visitors are welcome in the courtyards and, usually, the prayer halls. Take off your shoes before entering a hall, walk clockwise around the stupas and prayer wheels, and do not point your feet at the altar if you sit down.",
        "Ask before photographing monks or ceremonies, and keep quiet near classrooms. A small offering at the altar or a donation to the monastery is welcome but never expected.",
      ],
    },
    {
      heading: "Supporting the Settlements",
      paras: [
        "The settlements receive little outside support today, and visitors' purchases make a real difference. Hand-knotted carpets, singing bowls, prayer flags and jewellery are sold in both, often by the families who make them.",
        "Your guide will not take you to commission shops, and there is never any obligation to buy.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van for the day, from the city to Hemja and back."],
    ["Lunch", "A Tibetan lunch in Tashi Palkhel: momos, thukpa or a set meal, with tea."],
  ],
  exclusions: [OWN_HOTEL, OTHER_MEALS, ["Offerings", "Butter lamps, khata scarves and donations at the monasteries, if you wish to make them."]],
  addons: [
    { title: "Meditation Session", description: "A short guided meditation with a monk or a teacher at one of the monasteries, where one is available on the day.", unit: "group", pricePerUnit: 15 },
    { title: "Singing Bowl Session", description: "An hour's singing-bowl sound session with a practitioner in Lakeside after the tour.", unit: "person", pricePerUnit: 20 },
  ],
  faqs: [
    {
      question: "Can we watch the monks pray?",
      answer:
        "Usually, yes. Visitors may sit quietly at the back of the prayer hall during morning and afternoon prayers. The times vary between monasteries and on festival days, so your guide plans the visits around them where possible.",
    },
    {
      question: "Is there an entry fee?",
      answer:
        "No. None of the monasteries, the settlements or the World Peace Pagoda charges for entry. Donations are welcome but entirely up to you.",
    },
  ],
  similar: ["pokhara-temples-and-monasteries-tour", "pokhara-heritage-and-cultural-tour", "pokhara-temple-sightseeing-tour"],
  sectionText: {
    itinerary: "A day from your Pokhara hotel with the city's Buddhist communities: Matepani, Tashi Palkhel, Tashiling and the World Peace Pagoda, with a guide, private transport and a Tibetan lunch.",
    map: "Matepani on the east side of the city, Tashi Palkhel at Hemja to the north-west, Tashiling in the south and the World Peace Pagoda above Phewa Lake. Tap a pin to see the site.",
  },
  meta: {
    title: "Pokhara Monasteries Sightseeing Tour | Big Sky Treks",
    description: "Pokhara's Buddhist monasteries in a day: Matepani at morning prayers, Tashi Palkhel and Tashiling Tibetan settlements and the World Peace Pagoda.",
    keywords:
      "Pokhara Monasteries Sightseeing Tour,Pokhara monastery tour,Matepani Gumba,Tashi Palkhel,Jangchub Choeling monastery,Tashiling,Tibetan settlement Pokhara,World Peace Pagoda",
    tags: "City Tour,Pokhara,Monasteries",
  },
};

// ── Pokhara Temple Sightseeing Tour ─────────────────────────────────────────

const templeFees = [FEE.gupteshwor];

export const templeTour: ValleyTour = {
  base: POKHARA,
  title: "Pokhara Temple Sightseeing Tour",
  slug: "pokhara-temple-sightseeing-tour",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "thursday",
  maxGroupSize: 16,
  heroImage: P.phewaMist.id,
  gallery: [
    g(P.phewaMist, C.phewaMist),
    g(P.phewaBoats, "Boats at Lakeside waiting to row pilgrims out to Tal Barahi, the last temple of the day."),
    g(P.phewaDawn, C.phewaDawn),
    g(P.mardiFishtail, "Machhapuchhre, the sacred Fishtail, which rises behind Bindhyabasini on a clear morning."),
  ],
  days: [
    {
      title: "Bindhyabasini, the Bhimsen and Bhairab Temples, Bhadrakali, Pumdikot (1,350 m), the Gupteshwor Cave and Tal Barahi",
      stops: [BINDHYABASINI, OLD_BAZAAR, BHAIRAB, BHADRAKALI, PUMDIKOT, GUPTESHWOR, TAL_BARAHI],
      meals: "Lunch",
      stay: null,
      paras: [
        "Pick-up from your hotel at 8:30 am for <strong>Bindhyabasini</strong>, the hilltop temple of the goddess Bhagwati that is the religious heart of old Pokhara. Its main shrine, legend says, holds an image of the goddess brought from Vindhyachal in India, and around it stand smaller shrines of Shiva, Ganesh, Hanuman and Saraswati. In the morning the courtyard fills with families making offerings, and on a clear day Machhapuchhre rises behind the roofs.",
        "Down the steps you walk into the <strong>Old Pokhara Bazaar</strong> to the two-tiered <strong>Bhimsen temple</strong>, about two hundred years old, built by the Newar merchants for their god of trade and decorated with carved roof struts, and the nearby shrine of <strong>Bhairab</strong>, the fierce form of Shiva. Then across to the east of the city and up a flight of steps through the trees to the temple of <strong>Bhadrakali</strong> on its wooded knoll, followed by lunch.",
        "In the afternoon the vehicle climbs the hills south-west of Phewa Lake to <strong>Pumdikot (1,350 m)</strong>, where a 51-foot statue of Shiva, cast in India and completed in 2021, sits on a white stupa on the hilltop, looking across the lake to the Annapurnas. On the way back you go down into the <strong>Gupteshwor Mahadev Cave</strong>, where a lingam of Shiva is worshipped in a lit chamber deep in the rock beneath the road.",
        "The day ends on Phewa Lake, with a rowing boat out to the island pagoda of <strong>Tal Barahi</strong>, the temple of the goddess Barahi and the most visited in Pokhara, and back to Lakeside at about 5 pm.",
      ],
    },
  ],
  schedule: [
    ["8:30 am", "Pick-up from your hotel."],
    ["9:00 am", "Bindhyabasini temple during morning worship."],
    ["10:00 am", "The Bhimsen and Bhairab temples in the old bazaar."],
    ["11:00 am", "The Bhadrakali temple."],
    ["12:15 pm", "Lunch."],
    ["1:30 pm", "Pumdikot and the Shiva statue."],
    ["3:00 pm", "The Gupteshwor Mahadev Cave."],
    ["4:00 pm", "Boat across Phewa Lake to Tal Barahi and back."],
    ["5:00 pm", "Back in Lakeside."],
  ],
  fees: templeFees,
  pricing: priced("full", [...templeFees, BOAT]),
  overview: [
    "The <strong>Pokhara Temple Sightseeing Tour</strong> spends a day with Pokhara's Hindu temples and the goddesses and gods who protect the city. It starts at <strong>Bindhyabasini</strong>, the city's favourite temple, during morning worship, visits the <strong>Bhimsen</strong> and <strong>Bhairab</strong> temples of the old Newar bazaar and the hill temple of <strong>Bhadrakali</strong>, climbs to the great Shiva statue of <strong>Pumdikot</strong>, goes down into the cave shrine of <strong>Gupteshwor Mahadev</strong> and ends by boat at the island temple of <strong>Tal Barahi</strong>.",
    "A licensed guide explains the gods, the stories and the rituals at each temple, a private vehicle takes you between them, and lunch, the boat and the cave ticket are included.",
  ],
  highlights: [
    ["Bindhyabasini", "Morning worship at Pokhara's favourite temple, with Machhapuchhre behind it."],
    ["The Old Bazaar Temples", "The carved Bhimsen temple of the Newar merchants and the shrine of Bhairab."],
    ["The Shiva of Pumdikot", "A 51-foot statue of Shiva on its hilltop above Phewa Lake."],
    ["Gupteshwor Mahadev", "A shrine of Shiva in a lit chamber deep in the rock."],
    ["Tal Barahi by Boat", "The island temple of the goddess Barahi on Phewa Lake."],
  ],
  facts: [
    ["Duration", "One day, about 8½ hours from pick-up to the end in Lakeside"],
    ["Temples", "Bindhyabasini, Bhimsen, Bhairab, Bhadrakali, Pumdikot, the Gupteshwor cave and Tal Barahi"],
    ["Getting Around", "A private vehicle across the city and up to Pumdikot, and a rowing boat on Phewa Lake"],
    ["Walking", "About an hour and a half on foot in all, with steps at Bindhyabasini, Bhadrakali and into the cave"],
    ["Start and Finish", "Your hotel in Lakeside, Damside or central Pokhara; the tour ends in Lakeside"],
    ["Group Departure", "Every Thursday, or as a private tour on any day"],
    ["Best Time", "All year; Saturdays and Dashain in October are the busiest at the goddess temples"],
  ],
  sections: [
    {
      heading: "The Goddesses of Pokhara",
      paras: [
        "Three of the city's most important temples belong to forms of the goddess: Bhagwati at Bindhyabasini, Bhadrakali on her hill and Barahi on her island in Phewa Lake. Saturday is the goddess's day, and all three are crowded with worshippers, especially during Dashain in late September or October, the greatest festival of the year.",
        "Shiva is present at Gupteshwor, at Pumdikot and as Bhairab, and Bhimsen, a hero of the Mahabharata, is the patron of the Newar traders.",
      ],
    },
    {
      heading: "Temple Etiquette",
      paras: [
        "Pokhara's temples are open to visitors of any faith. Take off your shoes where others do, walk clockwise around shrines, do not touch images or offerings, and stay out of the inner sanctum, where only priests go.",
        "Photography is not allowed inside the Gupteshwor cave shrine, and you should ask before photographing people at worship.",
      ],
    },
    {
      heading: "Pumdikot",
      paras: [
        "The great statue of Shiva at Pumdikot was cast in Mathura in India, carried to Pokhara and assembled on its hilltop, and completed in 2021. The statue is 51 feet tall and sits on a white stupa, bringing the whole monument to 108 feet, a sacred number.",
        "The hilltop has become one of the city's favourite viewpoints, with Phewa Lake below and the Annapurna range behind, and entry is free.",
      ],
    },
  ],
  inclusions: [PKR_VEHICLE, PKR_BOAT, PKR_LUNCH],
  exclusions: [OWN_HOTEL, OTHER_MEALS, ["Offerings", "Flowers, incense and other offerings at the temples, if you wish to make them."]],
  addons: [
    { title: "Puja with a Priest", description: "A short blessing ceremony with a priest at one of the temples, with your guide to explain each step.", unit: "group", pricePerUnit: 15 },
    { title: "Sarangkot Sunrise First", description: "Start the day at Sarangkot for sunrise over the Annapurna range before the temples, with breakfast on the ridge.", unit: "person", pricePerUnit: 20 },
  ],
  faqs: [
    {
      question: "Can non-Hindus visit these temples?",
      answer:
        "Yes. All the temples on this tour are open to visitors of any faith, though the inner sanctum is reserved for priests and photography is not allowed inside the cave shrine.",
    },
    {
      question: "When are the temples busiest?",
      answer:
        "Mornings and Saturdays, and above all during Dashain in late September or October. If you would like to see a temple at its busiest, choose a Saturday private tour; if you prefer quiet, avoid it.",
    },
    {
      question: "Is Pumdikot worth the drive?",
      answer:
        "Yes. Besides the statue, it is one of the best viewpoints over Phewa Lake and the Annapurnas, and the drive from the city takes about forty minutes.",
    },
  ],
  similar: ["pokhara-temples-and-monasteries-tour", "pokhara-heritage-and-cultural-tour", "pokhara-monasteries-sightseeing-tour"],
  sectionText: {
    itinerary: "A day from your Pokhara hotel to the city's Hindu temples, from Bindhyabasini to the Shiva of Pumdikot and Tal Barahi, with a guide, private transport, lunch and the boat.",
    map: "Bindhyabasini and the old bazaar in the north of the city, Bhadrakali in the east, Pumdikot above Phewa Lake, the Gupteshwor cave in the south and Tal Barahi on the lake. Tap a pin to see the temple.",
  },
  meta: {
    title: "Pokhara Temple Sightseeing Tour: Hindu Temples | Big Sky Treks",
    description: "Pokhara's Hindu temples in a day: Bindhyabasini, Bhimsen, Bhairab, Bhadrakali, the Shiva of Pumdikot, Gupteshwor cave and Tal Barahi by boat.",
    keywords:
      "Pokhara Temple Sightseeing Tour,Pokhara temple tour,Bindhyabasini temple,Bhimsen temple Pokhara,Bhadrakali temple,Pumdikot Shiva statue,Tal Barahi temple,Gupteshwor Mahadev",
    tags: "City Tour,Pokhara,Temples",
  },
};
