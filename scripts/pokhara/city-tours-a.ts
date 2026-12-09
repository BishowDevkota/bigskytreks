/**
 * Pokhara city tours, part 1: the half-day and full-day city tours, the
 * heritage and cultural tour, and the two-day complete sightseeing tour.
 * Built by create-kathmandu-valley-tours.mts --set pokhara.
 */
import { priced } from "../kathmandu-valley-tours/content";
import type { ValleyTour } from "../kathmandu-valley-tours/types";
import { POKHARA } from "../shared/base-city";
import { BOAT, FEE } from "./fees";
import { C, g, P } from "./photos";
import {
  BHADRAKALI,
  BHAIRAB,
  BINDHYABASINI,
  DAVIS_FALLS,
  GUPTESHWOR,
  GURKHA_MUSEUM,
  LAKESIDE,
  MATEPANI,
  MOUNTAIN_MUSEUM,
  OLD_BAZAAR,
  PEACE_PAGODA,
  PUMDIKOT,
  RATNA_MANDIR,
  SARANGKOT,
  SETI_GORGE,
  TAL_BARAHI,
  TASHILING,
} from "./places";

/** Shared lines for every Pokhara day tour. */
export const OWN_HOTEL: [string, string] = ["Accommodation", "Your hotel in Pokhara. We can book one on request."];
export const OTHER_MEALS: [string, string] = ["Breakfast and Dinner", "Meals other than lunch."];
export const PKR_LUNCH: [string, string] = ["Lunch", "Lunch at a restaurant in Lakeside or on the route, with Nepali, Thakali and international dishes."];
export const PKR_VEHICLE: [string, string] = ["Transport", "A private car, jeep or van for the day, sized to your group, from site to site around the city."];
export const PKR_BOAT: [string, string] = ["Boat on Phewa Lake", "A rowing boat with its boatman from Lakeside to the island temple of Tal Barahi and back, with life jackets."];

// ── Pokhara Half-Day City Tour ──────────────────────────────────────────────

const halfFees = [FEE.davisFalls, FEE.gupteshwor];

export const halfDayTour: ValleyTour = {
  base: POKHARA,
  title: "Pokhara Half-Day City Tour",
  slug: "pokhara-half-day-city-tour",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "monday",
  maxGroupSize: 16,
  heroImage: P.peacePagoda.id,
  gallery: [
    g(P.peacePagoda, C.peacePagoda),
    g(P.phewaBoats, C.phewaBoats),
    g(P.phewaMist, C.phewaMist),
    g(P.phewaDawn, C.phewaDawn),
  ],
  days: [
    {
      title: "Davis Falls, the Gupteshwor Mahadev Cave, the World Peace Pagoda and a Boat to Tal Barahi",
      stops: [DAVIS_FALLS, GUPTESHWOR, PEACE_PAGODA, TAL_BARAHI],
      meals: "Lunch",
      stay: null,
      paras: [
        "Your guide collects you from your hotel at 9 am for the short drive south to <strong>Davis Falls</strong>, which Nepalis call Patale Chhango, the Underworld Falls. Here the outflow of Phewa Lake drops into a narrow chasm and vanishes underground. Its English name comes from a visitor, remembered as Mrs Davis, who is said to have been swept into it in 1961. The falls are at their wildest in the monsoon and after it; in the dry months the flow shrinks, but the sinkhole itself is the sight.",
        "Across the road, steps lead down into the <strong>Gupteshwor Mahadev Cave</strong>, a cave shrine of Shiva with a lingam in a lit chamber deep inside. Beyond the shrine a damp passage carries on under the road towards the foot of Davis Falls, where you can look up at the water pouring in from above, except when high water closes it.",
        "Then the vehicle climbs the ridge on the south side of Phewa Lake to the <strong>World Peace Pagoda</strong>, a gleaming white stupa built by the Japanese Buddhist order Nipponzan Myohoji and completed in 1999. From its terrace the whole of Phewa Lake lies below you, with Lakeside on the far shore and, on a clear morning, the Annapurna range and Machhapuchhre behind. Walk the circuit of the stupa past the four gilded Buddhas in its niches, and take your shoes off for the upper terrace.",
        "Back down in Lakeside a rowing boat takes you out across the lake to <strong>Tal Barahi</strong>, a small two-tiered pagoda of the goddess Barahi on an island near the shore, busy with pilgrims and pigeons, especially on Saturdays. After the row back, the tour ends with lunch in Lakeside at about 2 pm.",
      ],
    },
  ],
  schedule: [
    ["9:00 am", "Pick-up from your hotel."],
    ["9:15 am", "Davis Falls."],
    ["9:45 am", "The Gupteshwor Mahadev Cave."],
    ["10:45 am", "The World Peace Pagoda and the view over Phewa Lake."],
    ["12:00 pm", "Boat across Phewa Lake to Tal Barahi and back."],
    ["1:15 pm", "Lunch in Lakeside."],
    ["2:00 pm", "Tour ends in Lakeside, or a drop at your hotel."],
  ],
  fees: halfFees,
  pricing: priced("half", [...halfFees, BOAT]),
  overview: [
    "The <strong>Pokhara Half-Day City Tour</strong> covers the four sights most visitors want to see in Pokhara in one unhurried morning: <strong>Davis Falls</strong>, where Phewa Lake's outflow plunges underground; the <strong>Gupteshwor Mahadev Cave</strong>, a Shiva shrine deep in the rock opposite; the <strong>World Peace Pagoda</strong> on the ridge above the lake; and a boat out to the island temple of <strong>Tal Barahi</strong>.",
    "A licensed guide and a private vehicle collect you from your hotel, the entry tickets and the boat are included, and the morning ends with lunch in Lakeside, so you have the afternoon free for paragliding, a rest or a walk along the lake. It suits a first day in Pokhara, or a last morning before a trek or a flight.",
  ],
  highlights: [
    ["Davis Falls", "Phewa Lake's outflow plunging into a chasm and disappearing underground."],
    ["A Cave Shrine of Shiva", "The Gupteshwor Mahadev Cave, with a passage running on to the foot of the falls."],
    ["The World Peace Pagoda", "A white stupa above Phewa Lake, facing the Annapurnas and Machhapuchhre."],
    ["A Boat to Tal Barahi", "A rowing boat across Phewa Lake to its island temple."],
    ["Free by the Afternoon", "Back in Lakeside for lunch, with the rest of the day your own."],
  ],
  facts: [
    ["Duration", "About 5 hours, from 9 am to about 2 pm"],
    ["Sites", "Davis Falls, the Gupteshwor Mahadev Cave, the World Peace Pagoda and Tal Barahi"],
    ["Getting Around", "A private vehicle around the city and a rowing boat on Phewa Lake"],
    ["Walking", "About an hour in all, with the steps down into the cave and a short climb to the pagoda"],
    ["Start and Finish", "Your hotel in Lakeside, Damside or central Pokhara"],
    ["Group Departure", "Every Monday, or as a private tour on any day"],
    ["Best Time", "October to May for the mountain view from the pagoda; the falls are fullest from July to October"],
  ],
  sections: [
    {
      heading: "Phewa Lake and Its Outflow",
      paras: [
        "Phewa Lake is the second-largest lake in Nepal and the reason Pokhara grew where it did. A dam at its southern end controls the level, and the water leaving it runs a short way across the valley floor before disappearing into the ground at Davis Falls, reappearing far below to join the Seti River.",
        "The Gupteshwor cave is part of the same system of limestone passages, which is why the inner part of the cave fills with the roar of the falls. Both are at their most dramatic during and just after the monsoon.",
      ],
    },
    {
      heading: "Visiting the Shrines",
      paras: [
        "Gupteshwor Mahadev and Tal Barahi are working Hindu shrines. Take off your shoes where others do, walk clockwise around the shrines and do not photograph inside the inner sanctum of the cave, where cameras are not allowed. Saturdays are the busiest day at both.",
        "At the World Peace Pagoda, shoes come off before the upper terrace, and visitors are asked to keep quiet. The gilded Buddhas in the niches were gifts from Buddhist countries.",
      ],
    },
    {
      heading: "Make More of the Day",
      paras: [
        "The half-day tour leaves your afternoon free, and it combines well with an afternoon tandem paraglide from Sarangkot, an evening by the lake, or our Sarangkot sunrise trip the next morning.",
        "If you would rather see everything in one day, our Pokhara Full-Day City Tour adds the old bazaar, Bindhyabasini temple, the Seti River Gorge and the city's two museums.",
      ],
    },
  ],
  inclusions: [PKR_VEHICLE, PKR_BOAT, PKR_LUNCH],
  exclusions: [OWN_HOTEL, OTHER_MEALS],
  addons: [
    { title: "Afternoon at the International Mountain Museum", description: "An extra two hours at the museum of the Himalaya after lunch, with the entry ticket.", unit: "person", pricePerUnit: 12 },
    { title: "Walk Down from the Pagoda", description: "Walk down from the World Peace Pagoda through the forest to the lake shore (about 45 minutes) and take the boat back to Lakeside from there.", unit: "group", pricePerUnit: 10 },
  ],
  faqs: [
    {
      question: "Is the half-day tour in the morning or the afternoon?",
      answer:
        "The group tour runs in the morning, when the mountain view from the pagoda is usually clearest. A private tour can run in the afternoon instead, finishing at the pagoda in the late light; tell us when you book.",
    },
    {
      question: "Can I go inside the Gupteshwor cave?",
      answer:
        "Yes, anyone can go in. The steps down are steep and the floor is wet in places, so wear shoes with a grip. The passage beyond the shrine to the foot of Davis Falls closes when the water is high.",
    },
    {
      question: "Is the boat safe?",
      answer:
        "The boats are wooden rowing boats with an experienced boatman, and life jackets are provided and worn. The row to Tal Barahi takes about ten minutes each way on calm water close to the shore.",
    },
    {
      question: "Is it suitable for children and older travellers?",
      answer:
        "Yes. There is little walking, the vehicle is never far away, and the only steps are into the cave and up to the pagoda terrace, both of which can be skipped.",
    },
  ],
  similar: ["pokhara-full-day-city-tour", "pokhara-complete-sightseeing-tour", "pokhara-city-tour"],
  sectionText: {
    itinerary: "A morning from your Pokhara hotel to Davis Falls, the Gupteshwor cave, the World Peace Pagoda and Tal Barahi, with a guide, private transport, the boat and lunch.",
    map: "Davis Falls and the Gupteshwor cave south of the city, the World Peace Pagoda on the ridge above Phewa Lake and Tal Barahi on its island. Tap a pin to see the site.",
  },
  meta: {
    title: "Pokhara Half-Day City Tour: Falls, Cave & Pagoda | Big Sky Treks",
    description: "Davis Falls, the Gupteshwor cave, the World Peace Pagoda and a boat to Tal Barahi in one morning, with a guide, private transport, tickets and lunch.",
    keywords:
      "Pokhara Half-Day City Tour,Pokhara half day tour,Pokhara sightseeing,Davis Falls,Gupteshwor Mahadev Cave,World Peace Pagoda Pokhara,Tal Barahi boat,Pokhara city tour",
    tags: "City Tour,Pokhara,Half Day",
  },
};

// ── Pokhara Full-Day City Tour ──────────────────────────────────────────────

const fullFees = [FEE.gurkhaMuseum, FEE.mountainMuseum, FEE.davisFalls, FEE.gupteshwor];

export const fullDayTour: ValleyTour = {
  base: POKHARA,
  title: "Pokhara Full-Day City Tour",
  slug: "pokhara-full-day-city-tour",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "wednesday",
  maxGroupSize: 16,
  heroImage: P.phewaBoats.id,
  gallery: [
    g(P.phewaBoats, C.phewaBoats),
    g(P.peacePagoda, "The World Peace Pagoda, the last stop of the day, facing the Annapurna range across Phewa Lake."),
    g(P.phewaDawn, C.phewaDawn),
    g(P.mardiFishtail, C.mardiFishtail),
    g(P.paraglider, "Paragliders ride the thermals above the city most days from October to May, a sight you will see all day."),
  ],
  days: [
    {
      title: "Bindhyabasini, the Old Bazaar, the Seti River Gorge, the Gurkha and Mountain Museums, Davis Falls and the World Peace Pagoda",
      stops: [BINDHYABASINI, OLD_BAZAAR, SETI_GORGE, GURKHA_MUSEUM, MOUNTAIN_MUSEUM, DAVIS_FALLS, GUPTESHWOR, PEACE_PAGODA],
      meals: "Lunch",
      stay: null,
      paras: [
        "Pick-up from your hotel at 8:30 am and a drive north through the city to <strong>Bindhyabasini</strong>, Pokhara's best-loved temple, on a terraced hilltop above the old town. It is dedicated to Bhagwati, a form of the goddess Durga whose image, legend says, was brought from Vindhyachal in India, and the morning is when the bells ring most and families come with offerings. On a clear day Machhapuchhre rises straight behind the temple roofs. Below it you walk the <strong>Old Pokhara Bazaar</strong>, the street of brick houses and carved wooden windows built by Newar merchants who settled here from Bhaktapur in the eighteenth century, to the two-tiered <strong>Bhimsen temple</strong> of the god of trade.",
        "From the old town it is a short drive to the <strong>K.I. Singh Bridge</strong>, where you look down into the <strong>Seti River Gorge</strong>: the milky glacial water of the Seti Gandaki has cut a slot through the city so narrow and deep that from most of Pokhara you would never know a river was there. Beside the bridge, the <strong>Gurkha Memorial Museum</strong> tells the story of the Gurkha soldiers who have served in the British and Indian armies since 1815, through their uniforms, medals and the stories of their Victoria Cross holders.",
        "Then south across the city to the <strong>International Mountain Museum</strong>, devoted to the Himalaya, the peoples who live among them and the history of mountaineering, from the first ascent of Annapurna in 1950 to the present, followed by lunch.",
        "In the afternoon you visit <strong>Davis Falls</strong>, where Phewa Lake's outflow drops into a chasm and disappears underground, and the <strong>Gupteshwor Mahadev Cave</strong> across the road, a Shiva shrine deep in the rock. The day ends on the ridge above the lake at the <strong>World Peace Pagoda</strong>, in the late-afternoon light, looking across Phewa Lake to the Annapurnas, before the drive back to your hotel at about 5:45 pm.",
      ],
    },
  ],
  schedule: [
    ["8:30 am", "Pick-up from your hotel."],
    ["9:00 am", "Bindhyabasini temple and a walk through the old bazaar to the Bhimsen temple."],
    ["10:30 am", "The Seti River Gorge from the K.I. Singh Bridge, and the Gurkha Memorial Museum."],
    ["12:00 pm", "The International Mountain Museum."],
    ["1:30 pm", "Lunch."],
    ["2:30 pm", "Davis Falls and the Gupteshwor Mahadev Cave."],
    ["4:00 pm", "The World Peace Pagoda in the late-afternoon light."],
    ["5:45 pm", "Back at your hotel."],
  ],
  fees: fullFees,
  pricing: priced("full", fullFees),
  overview: [
    "The <strong>Pokhara Full-Day City Tour</strong> is the complete introduction to Pokhara in one day, from its temples and old town to its museums, its gorge and its lakeside ridge. You start at <strong>Bindhyabasini</strong>, the city's favourite temple, walk the <strong>Old Pokhara Bazaar</strong> of its Newar merchants, look into the <strong>Seti River Gorge</strong>, visit the <strong>Gurkha Memorial Museum</strong> and the <strong>International Mountain Museum</strong>, then see <strong>Davis Falls</strong> and the <strong>Gupteshwor Mahadev Cave</strong> before finishing at the <strong>World Peace Pagoda</strong> above Phewa Lake.",
    "A licensed guide explains each place, a private vehicle takes you between them, and lunch and the entry tickets are included. The order follows the light: the temples in the morning bustle and the pagoda at the end of the afternoon, when the lake and the mountains are at their best.",
  ],
  highlights: [
    ["Bindhyabasini and the Old Bazaar", "Pokhara's favourite temple, and the carved houses of its eighteenth-century Newar merchants."],
    ["The Seti River Gorge", "A river so deep in its slot gorge that it is barely visible from the bridge."],
    ["Two Museums", "The Gurkha Memorial Museum and the International Mountain Museum."],
    ["Davis Falls and Gupteshwor Cave", "Phewa Lake's outflow vanishing underground, and the Shiva shrine beside it."],
    ["Late Light at the Peace Pagoda", "The end of the day above Phewa Lake, facing the Annapurnas."],
  ],
  facts: [
    ["Duration", "One day, about 9 hours from pick-up to drop-off"],
    ["Sites", "Bindhyabasini, the Old Bazaar and Bhimsen temple, the Seti River Gorge, the Gurkha Memorial Museum, the International Mountain Museum, Davis Falls, the Gupteshwor cave and the World Peace Pagoda"],
    ["Getting Around", "A private vehicle around the city, about 30 km in all"],
    ["Walking", "About two hours on foot in total, on the flat apart from the temple steps and a short climb to the pagoda"],
    ["Start and Finish", "Your hotel in Lakeside, Damside or central Pokhara, 8:30 am to about 5:45 pm"],
    ["Group Departure", "Every Wednesday, or as a private tour on any day"],
    ["Best Time", "October to May; the mountain views are clearest from October to December"],
  ],
  sections: [
    {
      heading: "Pokhara Beyond Lakeside",
      paras: [
        "Most visitors see only Lakeside, the hotel district on Phewa Lake. The real city lies to the east: the old bazaar on its ridge, the temples, the markets of Mahendrapul and the deep cut of the Seti River. Pokhara grew as a trading town on the route between the plains and Tibet, and its old houses and temples are a reminder of that past.",
        "This tour takes you through both sides of the city, so you understand how Lakeside, the old town and the mountains fit together.",
      ],
    },
    {
      heading: "The Gurkhas and Pokhara",
      paras: [
        "Pokhara has long been tied to the Gurkha regiments. The hill villages around it, mostly Gurung and Magar, have sent men to serve in the British and Indian armies for more than two hundred years, and the British Gurkha recruitment camp is still in the city.",
        "The Gurkha Memorial Museum tells that story through the soldiers themselves, from the Anglo-Nepalese War of 1814–16 to the present day, and is a moving visit even for those with no interest in military history.",
      ],
    },
    {
      heading: "What You Will See from the Pagoda",
      paras: [
        "From the World Peace Pagoda the view runs from Dhaulagiri in the west across the Annapurna range to Machhapuchhre, with Phewa Lake and the whole of Lakeside spread out below. Morning is clearer, but the late afternoon brings warmer light, and on clear days in autumn and winter the mountains turn gold.",
        "From June to September cloud usually hides the peaks, but the lake view alone is worth the visit.",
      ],
    },
  ],
  inclusions: [PKR_VEHICLE, PKR_LUNCH],
  exclusions: [OWN_HOTEL, OTHER_MEALS],
  addons: [
    { title: "Boat to Tal Barahi", description: "Finish with a rowing boat from Lakeside to the island temple of Tal Barahi and back, about an hour.", unit: "person", pricePerUnit: 8 },
    { title: "Thakali Dinner", description: "A Thakali set dinner of dal bhat, curries and pickles at a Lakeside restaurant after the tour.", unit: "person", pricePerUnit: 15 },
  ],
  faqs: [
    {
      question: "Is a full day too much?",
      answer:
        "It is a full but easy day, with short drives between the sites and very little walking. Your guide sets the pace and can skip or shorten any stop if you are tired.",
    },
    {
      question: "How long do we spend in the museums?",
      answer:
        "About an hour in each, which is enough for most visitors. If you are a mountaineering or military history enthusiast, tell us and we can allow longer.",
    },
    {
      question: "What is the difference between this and the half-day tour?",
      answer:
        "The half-day tour covers the sights in the south of the city: Davis Falls, the Gupteshwor cave, the World Peace Pagoda and a boat to Tal Barahi. The full day adds Bindhyabasini, the old bazaar, the Seti River Gorge and both museums.",
    },
  ],
  similar: ["pokhara-half-day-city-tour", "pokhara-complete-sightseeing-tour", "pokhara-heritage-and-cultural-tour"],
  sectionText: {
    itinerary: "One day from your Pokhara hotel around the city's temples, old bazaar, gorge, museums, falls and the World Peace Pagoda, with a guide, private transport and lunch.",
    map: "The sites of the day, from Bindhyabasini and the old bazaar in the north of the city to the museums, Davis Falls and the World Peace Pagoda in the south. Tap a pin to see the site.",
  },
  meta: {
    title: "Pokhara Full-Day City Tour: Temples, Museums & Pagoda | Big Sky Treks",
    description: "A full day around Pokhara: Bindhyabasini, the old bazaar, Seti Gorge, the Gurkha and Mountain museums, Davis Falls and the Peace Pagoda, with lunch.",
    keywords:
      "Pokhara Full-Day City Tour,Pokhara full day tour,Pokhara sightseeing tour,Bindhyabasini temple,Gurkha Memorial Museum,International Mountain Museum,Seti River Gorge,Pokhara city tour",
    tags: "City Tour,Pokhara,Full Day",
  },
};

// ── Pokhara Heritage and Cultural Tour ──────────────────────────────────────

const heritageFees = [FEE.gurkhaMuseum, FEE.ratnaMandir];

export const heritageTour: ValleyTour = {
  base: POKHARA,
  title: "Pokhara Heritage and Cultural Tour",
  slug: "pokhara-heritage-and-cultural-tour",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "thursday",
  maxGroupSize: 16,
  heroImage: P.phewaMist.id,
  gallery: [
    g(P.phewaMist, C.phewaMist),
    g(P.phewaBoats, C.phewaBoats),
    g(P.mardiFishtail, "Machhapuchhre, the Fishtail, which rises behind the temple roofs of Bindhyabasini on a clear morning."),
    g(P.stoneHouses, C.stoneHouses),
  ],
  days: [
    {
      title: "The Old Bazaar, Bhimsen and Bhairab, Bindhyabasini, the Gurkha Museum, Matepani, Bhadrakali, Tashiling and Ratna Mandir",
      stops: [OLD_BAZAAR, BHAIRAB, BINDHYABASINI, GURKHA_MUSEUM, MATEPANI, BHADRAKALI, TASHILING, RATNA_MANDIR],
      meals: "Lunch",
      stay: null,
      paras: [
        "Pick-up from your hotel at 9 am and a drive to the north of the city, where your guide walks you through the <strong>Old Pokhara Bazaar</strong>. In the eighteenth century the king of Kaski invited Newar merchant families from Bhaktapur to settle here and run the trade between the plains and Tibet, and their tall brick houses with carved windows still line the street. At its heart stands the two-tiered <strong>Bhimsen temple</strong>, about two hundred years old, dedicated to the Newar god of trade and decorated with carved roof struts, and a few minutes away is the shrine of <strong>Bhairab</strong>, Shiva in his fierce form.",
        "Up the steps from the bazaar is <strong>Bindhyabasini</strong>, the hilltop temple of the goddess Bhagwati that is the religious heart of the old town, with Machhapuchhre behind it on a clear morning. Then a short drive to the <strong>Gurkha Memorial Museum</strong>, which tells the story of the men from the hill villages around Pokhara who have served in the British and Indian armies since 1815.",
        "After a Thakali lunch you cross to the east side of the city and climb to <strong>Matepani Gumba</strong>, a Kagyu Buddhist monastery founded in 1960 by monks from Manang, whose community of Nyeshang people settled in Pokhara. Its prayer hall is rich with paintings and gilded images, and the hill looks across the whole city. Nearby, steps lead up through the trees to the temple of <strong>Bhadrakali</strong>, one of the city's oldest places of worship.",
        "Late in the afternoon you visit <strong>Tashiling</strong>, one of the Tibetan refugee settlements founded around Pokhara in the 1960s, where families still weave carpets by hand and the monastery is at the centre of daily life. The tour ends at <strong>Ratna Mandir</strong>, the former royal palace on the shore of Phewa Lake, opened to visitors in 2023, before the drive back to your hotel at about 5:30 pm.",
      ],
    },
  ],
  schedule: [
    ["9:00 am", "Pick-up from your hotel."],
    ["9:30 am", "A walk through the Old Pokhara Bazaar to the Bhimsen and Bhairab temples."],
    ["10:45 am", "Bindhyabasini temple."],
    ["11:30 am", "The Gurkha Memorial Museum."],
    ["12:45 pm", "Thakali lunch."],
    ["2:00 pm", "Matepani Gumba and the Bhadrakali temple."],
    ["3:45 pm", "Tashiling Tibetan settlement."],
    ["4:45 pm", "Ratna Mandir, the former royal palace, if it is open to visitors that day."],
    ["5:30 pm", "Back at your hotel."],
  ],
  fees: heritageFees,
  pricing: priced("full", heritageFees),
  overview: [
    "The <strong>Pokhara Heritage and Cultural Tour</strong> shows the side of Pokhara that most visitors miss: the people who made the city. You walk the <strong>Old Pokhara Bazaar</strong> built by Newar merchants from Bhaktapur, visit its <strong>Bhimsen</strong>, <strong>Bhairab</strong> and <strong>Bindhyabasini</strong> temples, learn the story of the Gurkhas at the <strong>Gurkha Memorial Museum</strong>, see the Manangi monastery of <strong>Matepani</strong> and the temple of <strong>Bhadrakali</strong>, meet the Tibetan community of <strong>Tashiling</strong> and end at the former royal palace of <strong>Ratna Mandir</strong>.",
    "It is a day about communities rather than scenery: Newar traders, Gurung and Magar soldiers, Manangi and Tibetan Buddhists and the Hindu families of the old town, each of whom has left its mark on the city. A licensed guide brings their stories together, with a private vehicle, a Thakali lunch and the entry tickets included.",
  ],
  highlights: [
    ["The Old Pokhara Bazaar", "The carved brick houses and temples of the Newar merchants who built the old town."],
    ["Bindhyabasini", "The hilltop temple of the goddess Bhagwati, the religious heart of old Pokhara."],
    ["The Gurkha Story", "The Gurkha Memorial Museum, in the city from whose hills the soldiers come."],
    ["Matepani and Tashiling", "The Buddhist communities of Manang and Tibet, and their monasteries."],
    ["Ratna Mandir", "The former royal palace on Phewa Lake, open to visitors since 2023."],
  ],
  facts: [
    ["Duration", "One day, about 8½ hours from pick-up to drop-off"],
    ["Sites", "The Old Bazaar with the Bhimsen and Bhairab temples, Bindhyabasini, the Gurkha Memorial Museum, Matepani Gumba, Bhadrakali, Tashiling and Ratna Mandir"],
    ["Getting Around", "A private vehicle across the city, with a walk through the old bazaar"],
    ["Walking", "About two hours on foot in all, with steps up to Bindhyabasini, Matepani and Bhadrakali"],
    ["Start and Finish", "Your hotel in Lakeside, Damside or central Pokhara, 9 am to about 5:30 pm"],
    ["Group Departure", "Every Thursday, or as a private tour on any day"],
    ["Best Time", "All year; the old town is liveliest during Dashain and Tihar in October and November"],
  ],
  sections: [
    {
      heading: "The Communities of Pokhara",
      paras: [
        "Pokhara was a small market town until the second half of the twentieth century. Its Newar merchants ran the bazaar, Gurung and Magar farmers worked the surrounding hills and sent their sons to the Gurkha regiments, and after 1959 Tibetan refugees and people from Manang arrived and built their monasteries on the edges of the town.",
        "The road from Kathmandu arrived only in the 1970s, and with it the hotels of Lakeside. This tour visits each of those layers, with a guide who can explain how they fit together.",
      ],
    },
    {
      heading: "Ratna Mandir",
      paras: [
        "Ratna Mandir was built as the royal family's palace in Pokhara and named after Queen Ratna, the wife of King Mahendra. After the monarchy ended in 2008 it stood closed for years, and it was opened to the public with a ticket in May 2023.",
        "Visitors may see the grounds and parts of the building, but some inner areas remain closed, and photography is not allowed inside the main building. Opening days and hours can change, so if it is closed on the day your guide will show you the grounds from the lake shore instead.",
      ],
    },
    {
      heading: "Visiting Respectfully",
      paras: [
        "Dress modestly, with shoulders and knees covered, and take off your shoes before entering temples and monastery halls. Walk clockwise around shrines and stupas, and ask before photographing people at worship.",
        "In Tashiling, the carpet workshops welcome visitors, and buying a carpet or a small piece of handicraft directly from the makers supports the settlement.",
      ],
    },
  ],
  inclusions: [PKR_VEHICLE, ["Lunch", "A Thakali lunch at a restaurant in the city: dal bhat with curries, greens and pickles."]],
  exclusions: [OWN_HOTEL, OTHER_MEALS],
  addons: [
    { title: "Thakali Cooking Lesson", description: "An hour in a Thakali restaurant kitchen before lunch, learning to make dal, curry and achar with the cook.", unit: "person", pricePerUnit: 20 },
    { title: "Boat to Tal Barahi", description: "Finish with a rowing boat from Lakeside to the island temple of Tal Barahi and back, about an hour.", unit: "person", pricePerUnit: 8 },
  ],
  faqs: [
    {
      question: "Is Ratna Mandir open to visitors?",
      answer:
        "It has been open to the public with a ticket since May 2023, though some inner areas stay closed and photography is not allowed inside the main building. Its hours can change, so your guide checks on the day; if it is closed, you see the grounds from the lake shore instead.",
    },
    {
      question: "Can we visit a Tibetan carpet workshop?",
      answer:
        "Yes. The weavers in Tashiling welcome visitors and are happy to show how the carpets are made. There is no pressure to buy, but if you do, the money goes straight to the makers.",
    },
    {
      question: "Is this tour more about culture than sightseeing?",
      answer:
        "Yes. It skips the scenic sights of the south of the city, such as Davis Falls and the World Peace Pagoda, in favour of the old town, its temples and the communities that built Pokhara. Our Full-Day City Tour covers the scenic side.",
    },
  ],
  similar: ["pokhara-full-day-city-tour", "pokhara-temples-and-monasteries-tour", "pokhara-complete-sightseeing-tour"],
  sectionText: {
    itinerary: "One day from your Pokhara hotel through the old bazaar, its temples, the Gurkha Museum, Matepani, Bhadrakali, Tashiling and Ratna Mandir, with a guide, private transport and lunch.",
    map: "The old bazaar and Bindhyabasini in the north of the city, Matepani and Bhadrakali in the east, Tashiling in the south and Ratna Mandir on Phewa Lake. Tap a pin to see the site.",
  },
  meta: {
    title: "Pokhara Heritage and Cultural Tour: Old Town | Big Sky Treks",
    description: "Pokhara's old Newar bazaar, Bindhyabasini, the Gurkha Museum, Matepani Gumba, a Tibetan settlement and Ratna Mandir, with a guide, transport and lunch.",
    keywords:
      "Pokhara Heritage and Cultural Tour,Pokhara cultural tour,Old Pokhara Bazaar,Bhimsen temple Pokhara,Bindhyabasini temple,Matepani Gumba,Tashiling Tibetan settlement,Ratna Mandir",
    tags: "City Tour,Pokhara,Heritage",
  },
};

// ── Pokhara Complete Sightseeing Tour ───────────────────────────────────────

const completeFees = [FEE.sarangkot, FEE.gurkhaMuseum, FEE.mountainMuseum, FEE.davisFalls, FEE.gupteshwor, FEE.ratnaMandir];

export const completeTour: ValleyTour = {
  base: POKHARA,
  title: "Pokhara Complete Sightseeing Tour",
  slug: "pokhara-complete-sightseeing-tour",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "saturday",
  maxGroupSize: 16,
  heroImage: P.phewaMist.id,
  gallery: [
    g(P.sarangkotTower, "The viewing tower at Sarangkot, where the tour begins with sunrise over the Annapurna range."),
    g(P.phewaDawn, C.phewaDawn),
    g(P.peacePagoda, C.peacePagoda),
    g(P.phewaBoats, C.phewaBoats),
    g(P.phewaMist, C.phewaMist),
    g(P.paraglider, C.paraglider),
  ],
  days: [
    {
      title: "Sunrise at Sarangkot (1,592 m), Bindhyabasini, the Old Bazaar, the Seti Gorge, Matepani, Bhadrakali and the Mountain Museum",
      stops: [SARANGKOT, BINDHYABASINI, OLD_BAZAAR, BHAIRAB, SETI_GORGE, GURKHA_MUSEUM, MATEPANI, BHADRAKALI, MOUNTAIN_MUSEUM],
      meals: "Breakfast and lunch",
      stay: null,
      paras: [
        "An early start: your guide collects you about an hour before sunrise for the drive up to <strong>Sarangkot (1,592 m)</strong>, the ridge above Phewa Lake. From the viewpoint the sun comes up over Dhaulagiri, Annapurna South, Hiunchuli, Machhapuchhre and the Annapurnas, with Manaslu far to the east on the clearest mornings, while the valley and the lake are still in shadow below. Breakfast is on the ridge.",
        "Back in the city you visit <strong>Bindhyabasini</strong>, the hilltop temple of the goddess Bhagwati, at the busiest hour of morning worship, then walk through the <strong>Old Pokhara Bazaar</strong> of the Newar merchants to the carved <strong>Bhimsen temple</strong> and the shrine of <strong>Bhairab</strong>. A short drive brings you to the <strong>K.I. Singh Bridge</strong> over the <strong>Seti River Gorge</strong>, where the milky river runs in a slot deep below the city, and the <strong>Gurkha Memorial Museum</strong> beside it.",
        "After lunch you cross to the east of the city for <strong>Matepani Gumba</strong>, the Kagyu monastery founded by monks from Manang in 1960, and the nearby temple of <strong>Bhadrakali</strong> on its wooded knoll. The day ends at the <strong>International Mountain Museum</strong>, the museum of the Himalaya and the people who live and climb in them, and you are back at your hotel by about 5 pm.",
      ],
    },
    {
      title: "Davis Falls, Gupteshwor Cave, Pumdikot, the World Peace Pagoda, a Boat to Tal Barahi and Ratna Mandir",
      stops: [DAVIS_FALLS, GUPTESHWOR, PUMDIKOT, PEACE_PAGODA, TAL_BARAHI, RATNA_MANDIR],
      meals: "Lunch",
      stay: null,
      paras: [
        "Pick-up at 8:30 am for the south side of the city: <strong>Davis Falls</strong>, where the outflow of Phewa Lake drops into a chasm and disappears underground, and the <strong>Gupteshwor Mahadev Cave</strong> across the road, a Shiva shrine deep in the rock with a passage that leads on to the foot of the falls.",
        "Then the vehicle climbs the hills south-west of the lake to <strong>Pumdikot</strong>, where a 51-foot statue of Shiva, completed in 2021, sits on a white stupa on the hilltop and looks across Phewa Lake to the Annapurnas. From there it is a short drive along the ridge to the <strong>World Peace Pagoda</strong>, the white stupa built by Japanese Buddhists above the south shore, for the view over the whole lake and city.",
        "After lunch you walk down from the pagoda through the forest to the lake shore, about forty-five minutes, where a rowing boat collects you and takes you across <strong>Phewa Lake</strong> to the island temple of <strong>Tal Barahi</strong> and on to Lakeside.",
        "The tour ends a short walk along the shore at <strong>Ratna Mandir</strong>, the former royal palace, opened to visitors in 2023, before your guide sees you back to your hotel at about 4:30 pm.",
      ],
    },
  ],
  fees: completeFees,
  pricing: priced("two", [...completeFees, BOAT]),
  overview: [
    "The <strong>Pokhara Complete Sightseeing Tour</strong> spends two days seeing everything Pokhara has to offer, without rushing. Day one begins with sunrise over the Annapurna range from <strong>Sarangkot</strong> and goes on to <strong>Bindhyabasini</strong>, the <strong>Old Pokhara Bazaar</strong> with its <strong>Bhimsen</strong> and <strong>Bhairab</strong> temples, the <strong>Seti River Gorge</strong>, the <strong>Gurkha Memorial Museum</strong>, <strong>Matepani Gumba</strong>, <strong>Bhadrakali</strong> and the <strong>International Mountain Museum</strong>. Day two takes in <strong>Davis Falls</strong>, the <strong>Gupteshwor Mahadev Cave</strong>, the Shiva statue of <strong>Pumdikot</strong>, the <strong>World Peace Pagoda</strong>, a boat to <strong>Tal Barahi</strong> and the former royal palace of <strong>Ratna Mandir</strong>.",
    "A licensed guide and a private vehicle are with you on both days, and breakfast at Sarangkot, both lunches, the boat and the entry tickets are included. You sleep at your own Pokhara hotel between the two days, and either day can be booked on its own.",
  ],
  highlights: [
    ["Sunrise from Sarangkot", "The first light on Dhaulagiri, the Annapurnas and Machhapuchhre from the ridge above Phewa Lake."],
    ["Every Major Sight in the City", "All the temples, museums, caves, viewpoints and the old bazaar, over two unhurried days."],
    ["Pumdikot and the Peace Pagoda", "The great Shiva statue and the white stupa on the ridges above Phewa Lake."],
    ["Down Through the Forest to the Lake", "A walk from the pagoda to the shore and a boat across Phewa Lake to Tal Barahi."],
    ["Old and New Pokhara", "From the Newar bazaar and the Gurkha story to the former royal palace on the lake."],
  ],
  facts: [
    ["Duration", "Two days from your Pokhara hotel; either day can be booked on its own"],
    ["Day 1", "Sarangkot sunrise, Bindhyabasini, the Old Bazaar, the Seti River Gorge, the Gurkha Memorial Museum, Matepani, Bhadrakali and the International Mountain Museum; pre-dawn to about 5 pm"],
    ["Day 2", "Davis Falls, the Gupteshwor cave, Pumdikot, the World Peace Pagoda, a boat to Tal Barahi and Ratna Mandir; 8:30 am to about 4:30 pm"],
    ["Walking", "One to two hours a day, including a 45-minute forest walk down from the pagoda on day 2"],
    ["Start and Finish", "Your hotel in Lakeside, Damside or central Pokhara"],
    ["Group Departure", "Every Saturday, so day 2 falls on Sunday, or as a private tour on any day"],
    ["Best Time", "October to May; the clearest sunrise views are from October to December"],
  ],
  sections: [
    {
      heading: "Why Two Days",
      paras: [
        "It is possible to rush Pokhara's main sights into a single day, but the best of them depend on the time of day: Sarangkot at sunrise, Bindhyabasini at morning worship, the pagoda and the lake in the softer light later on. Two days let you see each at its best and still have your evenings free in Lakeside.",
        "The days are planned geographically, with the north and east of the city on day one and the south and the lake on day two, so little time is spent in the car.",
      ],
    },
    {
      heading: "The Sunrise at Sarangkot",
      paras: [
        "Sunrise at Sarangkot varies from about 5:15 am in June to 6:50 am in January, and we set the pick-up about an hour before it. On clear mornings, most often from October to February, the whole range turns pink and then gold, from Dhaulagiri in the west to the Annapurnas and Machhapuchhre straight ahead.",
        "If the morning is cloudy, the rest of day one goes ahead as planned; you can ask us to swap in the sunrise on day two if the forecast is better.",
      ],
    },
    {
      heading: "Ratna Mandir",
      paras: [
        "The former royal palace on the shore of Phewa Lake was opened to the public with a ticket in May 2023. Some inner areas remain closed and photography is not allowed in the main building.",
        "Its opening hours can change, so your guide checks on the day; if it is closed, you see the palace grounds from the lake shore.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van on both days, including the pre-dawn drive to Sarangkot."],
    PKR_BOAT,
    ["Meals", "Breakfast on the ridge at Sarangkot on day 1, and lunch on both days."],
  ],
  exclusions: [
    ["Accommodation", "Your hotel in Pokhara, including the night between the two days. We can book one on request."],
    ["Dinner", "Dinner on both days, and breakfast on day 2."],
  ],
  addons: [
    { title: "Tandem Paragliding from Sarangkot", description: "A 20 to 30-minute tandem flight from Sarangkot after sunrise on day 1, landing by Phewa Lake, with a licensed pilot.", unit: "person", pricePerUnit: 95 },
    { title: "Thakali Dinner", description: "A Thakali set dinner at a Lakeside restaurant at the end of either day.", unit: "person", pricePerUnit: 15 },
  ],
  faqs: [
    {
      question: "What time does the tour start on day one?",
      answer:
        "About an hour before sunrise, which means between about 4:15 am in June and 5:50 am in January. Your guide confirms the exact pick-up time the evening before.",
    },
    {
      question: "Can I do just one of the two days?",
      answer:
        "Yes, as a private day tour. Day 1 is the sunrise, the old town, the gorge and the eastern sights; day 2 is the falls, the cave, the ridge above the lake and the boat. Ask us for the price of a single day.",
    },
    {
      question: "Can I add paragliding?",
      answer:
        "Yes. The launch is at Sarangkot, so a tandem flight fits neatly after the sunrise on day 1. It is one of the add-ons on this page; the flight depends on the weather on the day.",
    },
  ],
  similar: ["pokhara-full-day-city-tour", "pokhara-nature-and-mountain-view-tour", "pokhara-city-tour"],
  sectionText: {
    itinerary: "Two days from your Pokhara hotel to every major sight in and around the city, from sunrise at Sarangkot to the World Peace Pagoda, with a guide, private transport, meals and the boat.",
    map: "Day 1 runs from Sarangkot through the old town and the east of the city; day 2 from Davis Falls to Pumdikot, the World Peace Pagoda and across Phewa Lake. Tap a pin to see the site.",
  },
  meta: {
    title: "Pokhara Complete Sightseeing Tour (2 Days) | Big Sky Treks",
    description: "Every major sight in Pokhara over two days: Sarangkot sunrise, temples, museums, the Seti Gorge, Davis Falls, Pumdikot, the Peace Pagoda and Tal Barahi.",
    keywords:
      "Pokhara Complete Sightseeing Tour,Pokhara 2 day tour,Pokhara sightseeing,Sarangkot sunrise tour,Pumdikot Shiva statue,World Peace Pagoda,Pokhara city tour package",
    tags: "City Tour,Pokhara,Tour Package",
  },
};
