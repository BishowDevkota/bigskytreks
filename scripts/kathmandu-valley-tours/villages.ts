/**
 * The Newar village and small-town tours: Khokana and Bungamati, Kirtipur,
 * and Panauti with Balthali. None is a UNESCO site; they are where the
 * valley's Newar life is least changed by tourism.
 */
import { priced } from "./content";
import { FEE } from "./fees";
import { C, g, P } from "./photos";
import { ADINATH, BALTHALI, BUNGAMATI, KHOKANA, KIRTIPUR, PANAUTI } from "./places";
import type { ValleyTour } from "./types";

// ── Khokana and Bungamati Village Tour ──────────────────────────────────────

export const khokanaBungamatiTour: ValleyTour = {
  title: "Khokana and Bungamati Village Tour",
  slug: "khokana-and-bungamati-village-tour",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "saturday",
  maxGroupSize: 16,
  heroImage: P.rimTown.id,
  gallery: [
    g(P.rimTown, C.rimTown),
    g(P.terraces, "Terraced fields and farmhouses, like the fields of mustard and rice you walk through between Bungamati and Khokana."),
    g(P.brickTemple, C.brickTemple),
    g(P.valleyCity, C.valleyCity),
  ],
  days: [
    {
      title: "Chobhar Gorge, the Woodcarvers of Bungamati and a Field Walk to the Oil Presses of Khokana",
      stops: [ADINATH, BUNGAMATI, KHOKANA],
      meals: "Lunch",
      stay: null,
      paras: [
        "Pick-up from your hotel at 9 am and a drive south past Patan to <strong>Chobhar</strong>, where the Bagmati leaves the valley through a narrow gorge. In legend the bodhisattva Manjushri cut it with his sword to drain the lake that once filled the valley. Above it, the hilltop temple of <strong>Adinath Lokeshwar</strong> is hung with hundreds of pots and pans nailed to its walls by newly married couples, and below it an iron suspension bridge of 1903, shipped out in parts from Scotland, still crosses the river near the temple of Jal Binayak.",
        "Then on, past the new houses spreading south from the city, to <strong>Bungamati</strong>, a Newar village of the sixteenth century on a spur above the Bagmati. It is the home of <strong>Rato Machhindranath</strong>, the god of rain honoured by Hindus and Buddhists alike, who spends half the year here and half in Patan. His great shikhara temple in the village square collapsed in the 2015 earthquake; it has been rebuilt by the villagers, and the god was reinstalled in it in 2025. Around the square and in the lanes off it, Bungamati's woodcarvers work on doors, windows and statues in open-fronted workshops, and you can watch them at work.",
        "After lunch at a village eatery, you walk to Khokana, about half an hour along a path through the fields, past the forest shrine of <strong>Karya Binayak</strong>, a Ganesh temple on its wooded hilltop. The vehicle meets you at the other end.",
        "<strong>Khokana</strong> is a farming village of brick houses around a long central street and a pond, famous across the valley for its mustard oil, which some families still press in traditional wooden presses. Your guide takes you to see the oil being made, to the pagoda temple of the goddess <strong>Rudrayani</strong>, and through the courtyards where grain is spread to dry in the sun. The drive back to your hotel takes about 45 minutes, getting you back at about 4 pm.",
      ],
    },
  ],
  schedule: [
    ["9:00 am", "Pick-up from your hotel."],
    ["9:30 am", "Chobhar: the gorge, the suspension bridge and the Adinath Lokeshwar temple."],
    ["10:45 am", "Bungamati: the Rato Machhindranath temple and the woodcarvers' workshops."],
    ["12:30 pm", "Lunch in Bungamati."],
    ["1:30 pm", "Walk through the fields past Karya Binayak to Khokana."],
    ["2:15 pm", "Khokana: the oil presses, the Rudrayani temple and the village."],
    ["4:00 pm", "Back at your hotel."],
  ],
  fees: [],
  pricing: priced("half", []),
  overview: [
    "The <strong>Khokana and Bungamati Village Tour</strong> visits two Newar villages on the southern edge of the Kathmandu Valley, less than an hour from the city but a world away from it. <strong>Bungamati</strong> is a village of woodcarvers and the home of Rato Machhindranath, the valley's god of rain, whose temple has been rebuilt since the 2015 earthquake. <strong>Khokana</strong>, a short walk away through the fields, is known for its mustard oil, pressed in the old way, and for its unchanged village life.",
    "On the way you stop at the <strong>Chobhar Gorge</strong>, where legend says the valley's ancient lake drained away, and the pot-hung temple of Adinath Lokeshwar above it. The day is easy, with a half-hour walk between the two villages, lunch in Bungamati and a private vehicle and licensed guide throughout. It is back by mid-afternoon, and combines well with our Patan Heritage and Cultural Tour.",
  ],
  highlights: [
    ["The Home of the Rain God", "Bungamati's rebuilt temple of Rato Machhindranath, honoured by Hindus and Buddhists alike."],
    ["Woodcarvers at Work", "Open-fronted workshops in Bungamati where carvers make doors, windows and statues by hand."],
    ["Mustard Oil Presses", "Khokana's traditional wooden presses, and the oil the village is famous for."],
    ["A Walk Through the Fields", "Half an hour between the two villages, past the forest shrine of Karya Binayak."],
    ["Chobhar Gorge", "Where Manjushri drained the lake, with its pot-hung hilltop temple and 1903 suspension bridge."],
  ],
  facts: [
    ["Duration", "About 7 hours from pick-up to drop-off"],
    ["Places", "Chobhar Gorge and Adinath Lokeshwar, Bungamati, Karya Binayak and Khokana"],
    ["Getting There", "Bungamati is about 10 km south of Patan, 45 minutes to an hour from Thamel"],
    ["Walking", "About 2½ hours on foot in all, including the 1½ km field path between the villages"],
    ["Start and Finish", "Your hotel inside the Ring Road, 9 am to about 4 pm"],
    ["Group Departure", "Every Saturday, or as a private tour on any day"],
    ["Best Time", "October to May; the mustard fields are yellow with flowers from December to February"],
  ],
  sections: [
    {
      heading: "Two Newar Villages",
      paras: [
        "Bungamati and Khokana are old Newar farming villages, long tied to Patan by its festivals and its god, and they still feel like it. Most families farm, and many also follow a craft: carving in Bungamati, oil pressing in Khokana. Their lanes, squares, water spouts and shrines follow the same pattern as the old towns, on a village scale.",
        "Both were badly damaged in the 2015 earthquake, and much has been rebuilt since, some in the old style of brick and carved wood and some in concrete. Walking through them shows you both the craft that went into the old Newar house and how the valley is changing.",
      ],
    },
    {
      heading: "Rato Machhindranath, the God of Rain",
      paras: [
        "Rato Machhindranath, or Bunga Dyah to the Newars, is the god who brings the monsoon rains on which the valley's rice depends. Buddhists know him as Karunamaya, a form of Avalokiteshvara. He lives for six months in his temple in Bungamati and six in Ta Bahal in Patan.",
        "Every spring he is drawn through Patan in a towering chariot, the longest festival in the valley, and every twelve years the procession begins in Bungamati itself. His temple here stood empty for ten years after 2015, and his return to it in 2025 was a great day for the village.",
      ],
    },
    {
      heading: "Visiting Respectfully",
      paras: [
        "These are working villages, not museums. Ask before photographing people, especially at their work or at a shrine, and do not enter a house or courtyard unless you are invited. Your guide can usually arrange a look inside a workshop or an oil press.",
        "If you want to support the villages, buy something there: a bottle of Khokana mustard oil, or a small carving from a Bungamati workshop.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van from your hotel to Chobhar and Bungamati, and from Khokana back to your hotel."],
    ["Lunch", "Lunch at a local eatery in Bungamati."],
  ],
  exclusions: [
    ["Accommodation", "Your hotel in Kathmandu. We can book one on request."],
    ["Breakfast and Dinner", "Meals other than lunch."],
  ],
  addons: [
    {
      title: "Woodcarving Lesson",
      description: "An hour in a Bungamati workshop with one of the village's carvers, who will start you on a small piece of your own to take home.",
      unit: "person",
      pricePerUnit: 20,
    },
    {
      title: "Add Kirtipur",
      description: "Carry on to the hilltop town of Kirtipur after Khokana for its temples, its view of the Himalaya and a late tea. Adds about two hours.",
      unit: "person",
      pricePerUnit: 20,
    },
  ],
  faqs: [
    {
      question: "How far apart are Bungamati and Khokana?",
      answer:
        "About 1½ km, half an hour's walk on a path through the fields past the Karya Binayak temple. It is flat apart from a short rise to the temple. If you would rather not walk, the vehicle can take you round by road.",
    },
    {
      question: "Has the Rato Machhindranath temple been rebuilt?",
      answer:
        "Yes. It collapsed in the 2015 earthquake, and after long delays it was rebuilt by a committee of villagers. The god was reinstalled in the new temple in 2025.",
    },
    {
      question: "Is there an entry fee?",
      answer:
        "Not at present. Neither village charges a fixed fee, though a temple or workshop may welcome a small donation. If a local fee is introduced, your guide pays it.",
    },
    {
      question: "Is it suitable for children?",
      answer:
        "Yes. It is an easy day with a short walk, plenty to watch and the vehicle never far away, and children usually love the workshops and the oil presses.",
    },
  ],
  similar: ["kirtipur-heritage-tour", "patan-heritage-and-cultural-tour", "panauti-heritage-and-cultural-tour"],
  sectionText: {
    itinerary: "A day from your Kathmandu hotel to Chobhar, Bungamati and Khokana, with a walk between the villages, a guide, private transport and lunch.",
    map: "Chobhar Gorge, Bungamati and Khokana, south of Patan on the edge of the valley. Tap a pin to see the place.",
  },
  meta: {
    title: "Khokana and Bungamati Village Tour from Kathmandu | Big Sky Treks",
    description: "Newar villages south of Kathmandu: Bungamati's woodcarvers and rebuilt Machhindranath temple, Khokana's oil presses and Chobhar Gorge, with lunch.",
    keywords:
      "Khokana and Bungamati Village Tour,Bungamati tour,Khokana village,Newari village tour,Rato Machhindranath Bungamati,Khokana mustard oil,Chobhar Gorge,Kathmandu village tour",
    tags: "City Tour,Kathmandu Valley,Newari Village",
  },
};

// ── Kirtipur Heritage Tour ──────────────────────────────────────────────────

export const kirtipurTour: ValleyTour = {
  title: "Kirtipur Heritage Tour",
  slug: "kirtipur-heritage-tour",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "sunday",
  maxGroupSize: 16,
  heroImage: P.brickTemple.id,
  gallery: [
    g(P.brickTemple, C.brickTemple),
    g(P.valleyCity, "Kathmandu spread across the valley floor, the view Kirtipur's hilltop has looked out over for centuries."),
    g(P.rimTown, C.rimTown),
    g(P.pagodaArch, C.pagodaArch),
  ],
  days: [
    {
      title: "Bagh Bhairab, Uma Maheshwar and the Chilancho Stupa on the Hill of Kirtipur, with a Newari Lunch and Chobhar Gorge",
      stops: [KIRTIPUR, ADINATH],
      meals: "Lunch",
      stay: null,
      paras: [
        "Pick-up from your hotel at 9 am and a half-hour drive south-west, past the campus of Tribhuvan University, to <strong>Kirtipur</strong>, a Newar town built along a ridge with views across the whole valley. In 1767 it held out for months against the army of Prithvi Narayan Shah of Gorkha, the king who went on to unite Nepal, and it fell only after his third attack. The story of the siege, and of the terrible revenge the conqueror took on its men, is still told in the town today, and your guide will tell it to you as you walk.",
        "We start at <strong>Bagh Bhairab</strong>, the three-tiered temple of Bhairab in the form of a tiger, whose walls are hung with the swords and shields of the soldiers who defended the town. Then up through steep brick lanes to the top of the hill and the temple of <strong>Uma Maheshwar</strong>, guarded by stone elephants, which lost the top of its four roofs in the earthquake of 1934. From its steps, on a clear morning, you look north over Kathmandu to the snow peaks of the Langtang and Ganesh Himal ranges.",
        "Along the ridge stands the <strong>Chilancho Stupa</strong>, built in 1515 and ringed by small shrines, in the Buddhist quarter of the town. On the way you pass weavers' houses, old water spouts and courtyards where the town's farmers dry their grain. Lunch is a Newari meal at a restaurant run by the women of Kirtipur, one of the best places in the valley to try the full range of the food: beaten rice, spiced buffalo meat, black soybeans, bara and chatamari.",
        "In the afternoon we drive down to <strong>Chobhar</strong>, ten minutes away, to the hilltop temple of <strong>Adinath Lokeshwar</strong>, hung with hundreds of pots and pans nailed up by newly married couples, and the gorge below it, where in legend Manjushri cut through the hills to drain the valley's lake. Back at your hotel by about 3:30 pm.",
      ],
    },
  ],
  schedule: [
    ["9:00 am", "Pick-up from your hotel."],
    ["9:30 am", "Kirtipur: Bagh Bhairab, the lanes up to Uma Maheshwar and the view of the valley."],
    ["11:15 am", "The Chilancho Stupa and the Buddhist quarter."],
    ["12:30 pm", "Newari lunch."],
    ["2:00 pm", "Chobhar: the Adinath Lokeshwar temple and the gorge."],
    ["3:30 pm", "Back at your hotel."],
  ],
  fees: [],
  pricing: priced("half", []),
  overview: [
    "The <strong>Kirtipur Heritage Tour</strong> visits the hilltop Newar town that held out longest against the unification of Nepal, just south-west of Kathmandu yet seldom seen by visitors. Its brick lanes climb a ridge from the tiger-faced <strong>Bagh Bhairab</strong> temple, its walls hung with its defenders' weapons, to the temple of <strong>Uma Maheshwar</strong> at the top, with a view across the whole valley to the Himalaya, and along to the old <strong>Chilancho Stupa</strong>.",
    "You walk the town with a licensed guide who tells its story, eat a Newari lunch at a restaurant run by local women, and finish at the <strong>Chobhar Gorge</strong>, where legend says the valley's lake drained away. It is a half day, back at your hotel by mid-afternoon, with a private vehicle there and back.",
  ],
  highlights: [
    ["The Town that Held Out", "The story of the 1767 siege of Kirtipur, told in the streets where it happened."],
    ["Bagh Bhairab", "The tiger temple whose walls are hung with the swords and shields of Kirtipur's defenders."],
    ["The View from Uma Maheshwar", "Across the whole valley to the Himalaya, from the top of Kirtipur's hill."],
    ["A Newari Lunch", "Kirtipur's food at a restaurant run by the women of the town."],
    ["Chobhar Gorge", "The pot-hung Adinath Lokeshwar temple and the gorge of the legend."],
  ],
  facts: [
    ["Duration", "About 6½ hours from pick-up to drop-off"],
    ["Places", "Bagh Bhairab, Uma Maheshwar and the Chilancho Stupa in Kirtipur; Adinath Lokeshwar and the gorge at Chobhar"],
    ["Getting There", "Kirtipur is about 6 km south-west of central Kathmandu, a 30-minute drive"],
    ["Walking", "About 2½ hours on foot, on steep brick lanes and steps up and along Kirtipur's ridge"],
    ["Start and Finish", "Your hotel inside the Ring Road, 9 am to about 3:30 pm"],
    ["Group Departure", "Every Sunday, or as a private tour on any day"],
    ["Best Time", "October to May; the clearest mountain views are from October to December"],
  ],
  sections: [
    {
      heading: "The Siege of Kirtipur",
      paras: [
        "In the 1760s Prithvi Narayan Shah, the king of Gorkha, set out to conquer the three kingdoms of the Kathmandu Valley. Kirtipur, a fortified hill town belonging to Patan, stood in his way. His first attack ended in defeat and the death of one of his commanders, and his second also failed. In 1767, after a long siege, the town surrendered.",
        "Accounts of what followed tell how the victors cut off the noses and lips of Kirtipur's men as punishment for their resistance. The next year Kathmandu and Patan fell, and in 1769 Bhaktapur. The Shah dynasty he founded ruled Nepal until 2008.",
      ],
    },
    {
      heading: "Newari Food in Kirtipur",
      paras: [
        "Kirtipur is a good place to eat Newari food, and lunch is part of the tour. A typical plate is <strong>samay baji</strong>: beaten rice with spiced buffalo meat, black soybeans, boiled egg, ginger and pickles. Look out also for <strong>bara</strong>, a lentil pancake, <strong>chatamari</strong>, a thin rice crepe with toppings, and <strong>choila</strong>, grilled spiced meat.",
        "Vegetarians eat well too, since bara, chatamari and beaten rice with vegetables are all meat-free. Tell us about any dietary needs when you book.",
      ],
    },
    {
      heading: "A Town that Kept Its Character",
      paras: [
        "Kirtipur is a short drive from Thamel, but few tour groups come, and the old town on the hill has kept its scale: houses of brick and carved wood, small squares with shrines and water spouts, and neighbours talking on the steps. The new town and the university spread around the foot of the hill.",
        "The lanes are steep in places, so wear comfortable shoes, and take your time; much of the pleasure is in wandering.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van from your hotel to Kirtipur, on to Chobhar and back."],
    ["Lunch", "A Newari lunch at a restaurant run by the women of Kirtipur."],
  ],
  exclusions: [
    ["Accommodation", "Your hotel in Kathmandu. We can book one on request."],
    ["Breakfast and Dinner", "Meals other than lunch."],
  ],
  addons: [
    {
      title: "Newari Feast",
      description: "Upgrade lunch to a full Newari feast of a dozen small dishes, served on leaf plates with a glass of aila, the local rice spirit.",
      unit: "person",
      pricePerUnit: 15,
    },
    {
      title: "Add Khokana and Bungamati",
      description: "Carry on south from Chobhar to the Newar villages of Bungamati and Khokana for the afternoon. Adds about three hours.",
      unit: "person",
      pricePerUnit: 25,
    },
  ],
  faqs: [
    {
      question: "Is there an entry fee in Kirtipur?",
      answer:
        "Not at present. Kirtipur's council voted for a tourist fee in 2014, but no fee is being collected as far as we know. If one is introduced, your guide pays it.",
    },
    {
      question: "How much walking is there?",
      answer:
        "About 2½ hours at a gentle pace, but Kirtipur is on a hill and its lanes and steps are steep in places. Anyone who can manage a few flights of stairs will be fine, and the vehicle can meet you at the top if you would rather not walk back down.",
    },
    {
      question: "Will we see the Himalaya?",
      answer:
        "On a clear day, yes, from the top of the hill: Langtang and Ganesh Himal to the north across the valley. The views are best from October to December and on the mornings after rain; the haze of spring and the monsoon clouds often hide them.",
    },
    {
      question: "Can I combine Kirtipur with other places?",
      answer:
        "Yes. Khokana and Bungamati are about twenty minutes south, and can be added to make a full day (see the add-ons). Our four-day Kathmandu Valley Complete Cultural Tour also includes Kirtipur.",
    },
  ],
  similar: ["khokana-and-bungamati-village-tour", "patan-heritage-and-cultural-tour", "kathmandu-valley-complete-cultural-tour"],
  sectionText: {
    itinerary: "A half day from your Kathmandu hotel to the hilltop town of Kirtipur and the Chobhar Gorge, with a guide, private transport and a Newari lunch.",
    map: "Kirtipur on its ridge south-west of Kathmandu, and the Adinath Lokeshwar temple above the Chobhar Gorge. Tap a pin to see the place.",
  },
  meta: {
    title: "Kirtipur Heritage Tour: Hilltop Newar Town | Big Sky Treks",
    description: "Kirtipur's Bagh Bhairab, Uma Maheshwar and Chilancho Stupa, the story of the 1767 siege, a Newari lunch and Chobhar Gorge, with a guide and transport.",
    keywords:
      "Kirtipur Heritage Tour,Kirtipur tour,Kirtipur Newar town,Bagh Bhairab temple,Uma Maheshwar temple Kirtipur,Chilancho Stupa,Chobhar Gorge,Kathmandu half day tour",
    tags: "City Tour,Kathmandu Valley,Newari Village",
  },
};

// ── Panauti Heritage and Cultural Tour ──────────────────────────────────────

const panautiFees = [FEE.panauti];

export const panautiTour: ValleyTour = {
  title: "Panauti Heritage and Cultural Tour",
  slug: "panauti-heritage-and-cultural-tour",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "tuesday",
  maxGroupSize: 12,
  heroImage: P.riversideGhat.id,
  gallery: [
    g(P.riversideGhat, C.riversideGhat),
    g(P.terraces, "Terraced hillsides above the Roshi Khola, the farming country around Balthali."),
    g(P.rimTown, C.rimTown),
    g(P.brickTemple, C.brickTemple),
    g(P.hillTrail, "A hillside path with the snow peaks along the northern horizon, like the ridge walk at Balthali."),
  ],
  days: [
    {
      title: "Panauti (1,450 m), Indreshwar Mahadev and the Triveni Ghat, Lunch with a Local Family and the Ridge at Balthali (1,560 m)",
      stops: [PANAUTI, BALTHALI],
      meals: "Lunch",
      stay: null,
      paras: [
        "Pick-up from your hotel at 8 am and a drive east out of the valley on the Araniko Highway, past Bhaktapur and through the market town of Banepa, then south to <strong>Panauti</strong>, about 32 km and an hour and a half to two hours from Kathmandu. Said to have been a stop on the old trade route to Tibet, it is a small Newar town of brick houses and temple squares at the meeting of two rivers, which is said to stand on a single great rock, the reason, people say, that earthquakes have spared it.",
        "Your guide starts at <strong>Indreshwar Mahadev</strong>, a three-tiered Shiva temple from the late thirteenth century and one of the oldest and largest pagodas in Nepal, famous for the carved figures on its roof struts. A small museum in the temple compound shows carvings and objects from the temple. Below it is the <strong>Triveni Ghat</strong>, where the Roshi and Punyamati rivers meet a third, invisible river of legend. It is a sacred bathing and cremation place, and every twelve years it hosts the great Makar Mela fair. Across the river stands the temple of the goddess Brahmayani.",
        "You then walk the old town's lanes, past wooden balconies, courtyards and water spouts, to lunch with a family of the <strong>Panauti Community Homestay</strong>, who cook a home-style Newari meal and are happy to show you round their house and answer your questions about life in the town.",
        "After lunch a jeep takes you south over the Roshi Khola at Khopasi and up the unpaved road to <strong>Balthali</strong>, a farming village on a terraced ridge. From the top, on a clear afternoon, the Himalaya stretch along the northern horizon from Langtang to Gaurishankar. You can walk for an hour along the ridge between the houses and fields before the drive back to your hotel, which you reach at about 6:30 pm.",
      ],
    },
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel."],
    ["9:45 am", "Panauti: Indreshwar Mahadev, the museum, the Triveni Ghat and Brahmayani."],
    ["11:45 am", "A walk through the old town."],
    ["12:30 pm", "Lunch with a family of the community homestay."],
    ["2:00 pm", "Jeep to Balthali and a walk along the ridge."],
    ["4:15 pm", "Drive back to Kathmandu."],
    ["6:30 pm", "Back at your hotel, later if the traffic is heavy."],
  ],
  fees: panautiFees,
  pricing: priced("full", panautiFees),
  overview: [
    "The <strong>Panauti Heritage and Cultural Tour</strong> takes you an hour and a half beyond the valley rim to Panauti, a Newar town that has kept its medieval layout, its temples and its unhurried pace, and sees a fraction of Bhaktapur's visitors. Its <strong>Indreshwar Mahadev</strong> temple, from the late thirteenth century, is one of the oldest pagodas in Nepal, and its <strong>Triveni Ghat</strong>, where three rivers meet, is one of the holiest bathing places in the region.",
    "You explore the town with a licensed guide, eat lunch in a local home through Panauti's community homestay, and spend the afternoon on the terraced ridge of <strong>Balthali</strong>, with the Himalaya along the horizon on a clear day. It is a full day out, with a private vehicle there and back, a jeep for the Balthali road, lunch and the temple ticket included.",
  ],
  highlights: [
    ["Indreshwar Mahadev", "One of the oldest and largest pagodas in Nepal, from the late thirteenth century."],
    ["The Triveni Ghat", "The sacred meeting of three rivers, two seen and one of legend, below the temple."],
    ["Lunch in a Local Home", "A home-cooked Newari meal with a family of the Panauti Community Homestay."],
    ["The Ridge at Balthali", "Terraced fields and a Himalayan view from Langtang to Gaurishankar."],
    ["A Town Without Crowds", "A medieval Newar town that sees a fraction of Bhaktapur's visitors."],
  ],
  facts: [
    ["Duration", "One day, about 10½ hours from pick-up to drop-off"],
    ["Places", "Panauti's Indreshwar Mahadev temple and museum, Triveni Ghat, Brahmayani temple and old town; Balthali"],
    ["Getting There", "Panauti is about 32 km from Kathmandu by the Araniko Highway, 1½ to 2 hours; Balthali is a further 30 to 45 minutes by jeep"],
    ["Walking", "About three hours on foot, on the flat in Panauti and on a ridge path at Balthali"],
    ["Start and Finish", "Your hotel inside the Ring Road, 8 am to about 6:30 pm"],
    ["Group Departure", "Every Tuesday, or as a private tour on any day"],
    ["Best Time", "October to May; the Himalayan view from Balthali is clearest from October to December"],
  ],
  sections: [
    {
      heading: "Panauti, a Town Apart",
      paras: [
        "Panauti sits in its own small valley south-east of Kathmandu, at the confluence of the Roshi Khola and the Punyamati. It prospered under the Malla kings, and many of its temples and houses date from that time. Because it is off the main road, it has kept more of its old buildings than most towns of its size.",
        "Local belief holds that the town stands on one solid rock, and its people say that is why it came through the earthquakes of 1934 and 2015 with less damage than its neighbours.",
      ],
    },
    {
      heading: "The Community Homestay",
      paras: [
        "Panauti runs a community homestay, in which local families host visitors in their own homes. Lunch on this tour is with one of those families, and what you pay for it goes to them.",
        "If one day is not enough, you can stay the night with a family (see the add-ons) and see the town in the evening and early morning, when the temple bells ring and the ghats fill with bathers.",
      ],
    },
    {
      heading: "Festivals of Panauti",
      paras: [
        "The great event is the <strong>Makar Mela</strong>, held at the Triveni Ghat in January once every twelve years, when pilgrims come from all over Nepal and India to bathe at the confluence. Every year in early summer the town also hauls the chariots of its gods through the streets in the <strong>Panauti Jatra</strong>.",
        "If you would like to time your visit for a festival, ask us when you book and we will check the dates for your year.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private vehicle from your hotel to Panauti and back, and a jeep for the unpaved road to Balthali."],
    ["Lunch", "A home-cooked Newari lunch with a family of the Panauti Community Homestay."],
  ],
  exclusions: [
    ["Accommodation", "Your hotel in Kathmandu. We can book one on request, or a night with a Panauti family (see the add-ons)."],
    ["Breakfast and Dinner", "Meals other than lunch."],
  ],
  addons: [
    {
      title: "A Night with a Panauti Family",
      description: "Stay the night with your lunch hosts in the community homestay, with dinner and breakfast, and return to Kathmandu the next morning.",
      unit: "person",
      pricePerUnit: 45,
    },
    {
      title: "Namobuddha on the Way Back",
      description: "Detour to Namobuddha, the hilltop stupa and monastery where the Buddha is said to have given his body to a starving tigress. Adds about 1½ hours.",
      unit: "person",
      pricePerUnit: 15,
    },
  ],
  faqs: [
    {
      question: "How long is the drive?",
      answer:
        "An hour and a half to two hours each way between Kathmandu and Panauti, depending on the traffic on the Araniko Highway, plus 30 to 45 minutes each way between Panauti and Balthali.",
    },
    {
      question: "Is the road to Balthali paved?",
      answer:
        "No. The last stretch from Khopasi up to Balthali is a rough dirt road, which is why we use a jeep for it. In heavy monsoon rain it can become impassable; if so, we spend the afternoon in Panauti or visit Namobuddha instead.",
    },
    {
      question: "How is Panauti different from Bhaktapur?",
      answer:
        "Panauti is much smaller and quieter, with a fraction of the visitors, and feels more like a working town than a showpiece. Bhaktapur has the grander squares and temples; Panauti has the atmosphere of a place that is mostly left alone.",
    },
    {
      question: "Can I stay overnight in Panauti?",
      answer:
        "Yes, with a family of the community homestay, including dinner and breakfast. It is one of the add-ons on this page; we bring you back to Kathmandu the next morning.",
    },
  ],
  similar: ["bhaktapur-and-changu-narayan-tour", "khokana-and-bungamati-village-tour", "kathmandu-valley-complete-cultural-tour"],
  sectionText: {
    itinerary: "A full day from your Kathmandu hotel to the old Newar town of Panauti and the ridge at Balthali, with a guide, private transport and lunch in a local home.",
    map: "Panauti, beyond the valley rim south-east of Kathmandu, and the village of Balthali on its ridge above the Roshi Khola. Tap a pin to see the place.",
  },
  meta: {
    title: "Panauti Heritage and Cultural Tour with Balthali | Big Sky Treks",
    description: "Panauti's Indreshwar Mahadev temple and Triveni Ghat, lunch with a local family and the Balthali ridge: a day from Kathmandu with a guide and transport.",
    keywords:
      "Panauti Heritage and Cultural Tour,Panauti tour,Panauti day trip,Indreshwar Mahadev temple,Panauti homestay,Balthali village,Newari town tour,day trip from Kathmandu",
    tags: "City Tour,Kathmandu Valley,Newari Village",
  },
};
