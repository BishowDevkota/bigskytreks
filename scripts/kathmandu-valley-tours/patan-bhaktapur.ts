/**
 * The two other royal cities of the valley: Bhaktapur, paired with the temple
 * of Changu Narayan on the ridge above it, and Patan.
 */
import { priced } from "./content";
import { FEE } from "./fees";
import { C, g, P } from "./photos";
import { BHAKTAPUR, CHANGU_NARAYAN, GOLDEN_TEMPLE, KUMBHESHWAR, MAHABOUDDHA, PATAN_DURBAR_SQUARE } from "./places";
import type { ValleyTour } from "./types";

// ── Bhaktapur and Changu Narayan Tour ───────────────────────────────────────

const bhaktapurFees = [FEE.changu, FEE.bhaktapur];

export const bhaktapurTour: ValleyTour = {
  title: "Bhaktapur and Changu Narayan Tour",
  slug: "bhaktapur-and-changu-narayan-tour",
  difficulty: "easy",
  bestTime: "Oct-Apr",
  departureDay: "thursday",
  maxGroupSize: 16,
  heroImage: P.bhaktapurSquare.id,
  gallery: [
    g(P.bhaktapurSquare, "Bhaktapur Durbar Square, with the stone Vatsala Durga temple and the column of King Bhupatindra Malla."),
    g(P.nyatapola, "The five-tiered Nyatapola in Taumadhi Square, the tallest pagoda in Nepal, lit up at night."),
    g(P.brickTemple, C.brickTemple),
    g(P.terraces, C.terraces),
  ],
  days: [
    {
      title: "Changu Narayan (1,541 m), the Oldest Temple in the Valley, and the Squares, Potters and Woodcarvers of Bhaktapur",
      stops: [CHANGU_NARAYAN, BHAKTAPUR],
      meals: "Lunch",
      stay: null,
      paras: [
        "Pick-up from your hotel at 8 am and an hour's drive east, past the airport and Bhaktapur, then up a ridge between rice terraces to <strong>Changu Narayan</strong>, the oldest temple in the Kathmandu Valley and one of its seven UNESCO monument zones. A stone pillar in its courtyard carries the inscription of King Manadeva dated 464 AD, the oldest dated inscription in Nepal. The two-tiered pagoda of Vishnu, rebuilt in 1702 after a fire, is guarded by a kneeling Garuda, and the courtyard around it is a gallery of Licchavi stone carving: <strong>Vishnu Vikranta</strong> striding across the three worlds, the man-lion Narasimha, and Vishnu riding Garuda, the image on Nepal's ten-rupee note. Only Hindus may enter the sanctum, but everything else is open to all.",
        "Below the temple, the single street of Changu village is lined with old Newar houses and craft shops. Then we drive down to <strong>Bhaktapur</strong>, about twenty minutes away, the best preserved of the valley's three royal cities, whose name means the City of Devotees. It was the capital of the whole valley until the Malla kingdom split into three in the fifteenth century. Your guide starts you in <strong>Durbar Square</strong>: the Palace of Fifty-Five Windows, the gilded <strong>Golden Gate</strong> of 1754 leading towards the Taleju temple (closed to non-Hindus), the stone Vatsala Durga and the column of King Bhupatindra Malla kneeling in prayer.",
        "Lunch is a Newari meal in the old town, and it ends with <strong>juju dhau</strong>, the creamy king curd that Bhaktapur sets in clay pots and is famous for across Nepal. Afterwards you walk the brick lanes to <strong>Taumadhi Square</strong> and the <strong>Nyatapola</strong>, the five-tiered pagoda of 1702 that is the tallest in Nepal, its stairway flanked by pairs of stone guardians: wrestlers, elephants, lions, griffins and goddesses, each pair said to be ten times stronger than the one below.",
        "From there it is a short walk to <strong>Pottery Square</strong>, where potters throw pots on hand-turned wheels and set them out in rows to dry in the sun, and on through the old town to <strong>Dattatreya Square</strong>, with its fifteenth-century temple and the carved <strong>Peacock Window</strong> of the Pujari Math, the masterpiece of Bhaktapur's woodcarvers. The drive back to Kathmandu takes about an hour, with you at your hotel at around 5 pm.",
      ],
    },
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel."],
    ["9:00 am", "Changu Narayan: the temple, its sculptures and the village street."],
    ["10:45 am", "Drive down to Bhaktapur and walk Durbar Square."],
    ["12:45 pm", "Newari lunch in the old town, finished with juju dhau."],
    ["2:00 pm", "Taumadhi Square and the Nyatapola, Pottery Square and Dattatreya Square."],
    ["4:00 pm", "Drive back to Kathmandu."],
    ["5:00 pm", "Back at your hotel, later if the traffic is heavy."],
  ],
  fees: bhaktapurFees,
  pricing: priced("full", bhaktapurFees),
  overview: [
    "The <strong>Bhaktapur and Changu Narayan Tour</strong> combines two of the Kathmandu Valley's seven UNESCO monument zones on the quieter, eastern side of the valley. <strong>Changu Narayan</strong>, on a ridge among the rice terraces, is the oldest temple in the valley, with stone sculptures more than 1,500 years old. <strong>Bhaktapur</strong>, below it, is the most complete of the old royal cities: a town of brick lanes, temple squares, potters and woodcarvers where traditional Newari life carries on much as it always has.",
    "You visit Changu Narayan in the morning, before the day's visitors arrive, then spend the rest of the day on foot in Bhaktapur with a licensed guide, from Durbar Square to the Nyatapola, Pottery Square and the Peacock Window, with a Newari lunch and the town's famous juju dhau in between. A private vehicle, the entry tickets and lunch are all included.",
  ],
  highlights: [
    ["The Nyatapola", "The five-tiered pagoda of Taumadhi Square, the tallest in Nepal, with its stairway of stone guardians."],
    ["The Oldest Temple in the Valley", "Changu Narayan, with Nepal's oldest dated inscription and its masterpieces of Licchavi sculpture."],
    ["Potters at Work", "Pots thrown on hand-turned wheels and dried in rows in Bhaktapur's Pottery Square."],
    ["Juju Dhau", "Bhaktapur's famous king curd, set in clay pots, after a Newari lunch in the old town."],
    ["The Peacock Window", "The finest carved window in Nepal, in Dattatreya Square, among Bhaktapur's woodcarvers' workshops."],
  ],
  facts: [
    ["Duration", "One day, about 9 hours from pick-up to drop-off"],
    ["Sites", "Changu Narayan; in Bhaktapur, Durbar Square, Taumadhi Square, Pottery Square and Dattatreya Square"],
    ["Getting There", "Kathmandu to Changu Narayan about 22 km (1 hour); Bhaktapur back to Kathmandu about 15 km (1 hour)"],
    ["Walking", "About three hours on foot, on the flat brick lanes of Bhaktapur and a few steps at Changu Narayan"],
    ["Start and Finish", "Your hotel inside the Ring Road, 8 am to about 5 pm"],
    ["Group Departure", "Every Thursday, or as a private tour on any day"],
    ["Best Time", "October to April; Bisket Jatra, Bhaktapur's New Year festival, falls in mid-April"],
  ],
  sections: [
    {
      heading: "Bhaktapur, the City of Devotees",
      paras: [
        "Bhaktapur was the capital of the whole Kathmandu Valley under the early Malla kings, and became an independent kingdom when the valley divided into three in the fifteenth century. It kept its own king until 1769, when Prithvi Narayan Shah of Gorkha took the valley, and much of what you see dates from its last great builders, Bhupatindra Malla and Jaya Ranjit Malla, around 1700.",
        "From the 1970s a German-funded project restored many of its buildings and paved its lanes in brick, and the town now charges a heritage fee that goes to its upkeep. Several temples in and around Durbar Square fell in the 2015 earthquake and have since been rebuilt in the old way; the Nyatapola survived it, as it survived the great earthquake of 1934.",
      ],
    },
    {
      heading: "Newari Culture on the Streets",
      paras: [
        "Bhaktapur is a Newar town, and the Newars' crafts, food and festivals are all around you. Potters work in the squares, woodcarvers and metalworkers in workshops off the lanes, and every neighbourhood has its own temple, water spout and rest house where the older men sit and talk.",
        "The food is a reason to come on its own: samay baji, a platter of beaten rice with spiced meat, soybeans, egg and pickles; bara, a lentil pancake; and juju dhau to finish. Come in mid-April for <strong>Bisket Jatra</strong>, when the town hauls huge chariots through its streets for the Nepali New Year, or in August for <strong>Gai Jatra</strong>, a procession for families who have lost someone in the past year.",
      ],
    },
    {
      heading: "Changu Narayan",
      paras: [
        "Changu Narayan stands on a ridge above the Manohara River, at the eastern end of the valley floor, and has been a place of worship since at least the fifth century. The temple you see was rebuilt after a fire in 1702, but the sculptures in its courtyard are among the finest and oldest in Nepal, some from the Licchavi period more than 1,500 years ago.",
        "If you have time and good legs, the walk down from Changu Narayan to Bhaktapur, about two hours through fields and villages, is a lovely alternative to the drive. Ask your guide on the day.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van for the day, from your hotel to Changu Narayan, on to Bhaktapur and back."],
    ["Lunch", "A Newari lunch in Bhaktapur's old town, with a pot of juju dhau to finish."],
  ],
  exclusions: [
    ["Accommodation", "Your hotel in Kathmandu. We can book one on request."],
    ["Breakfast and Dinner", "Meals other than lunch."],
    ["Museums", "The private museum in Changu village and the art gallery in Bhaktapur's palace, if you want to visit them."],
  ],
  addons: [
    {
      title: "Pottery Lesson",
      description: "Half an hour at a potter's wheel in Pottery Square with one of the town's potters, who will help you throw a pot of your own.",
      unit: "person",
      pricePerUnit: 10,
    },
    {
      title: "Stay the Night in Bhaktapur",
      description: "A night in a guesthouse in the old town, to see the squares at dusk and dawn without the day visitors. Breakfast included; we drive you back the next morning.",
      unit: "room",
      pricePerUnit: 60,
    },
  ],
  faqs: [
    {
      question: "How long do we spend in each place?",
      answer:
        "About an hour and a half at Changu Narayan and five to six hours in Bhaktapur, including lunch. Your guide can shorten or stretch any stop on the day.",
    },
    {
      question: "Can non-Hindus visit Changu Narayan?",
      answer:
        "Yes. The courtyard, the temple's exterior and its famous sculptures are open to everyone; only the inner sanctum is reserved for Hindus. The same applies to the Taleju temple behind Bhaktapur's Golden Gate.",
    },
    {
      question: "What is juju dhau?",
      answer:
        "King curd: a rich, sweet, creamy yoghurt made with buffalo milk and set in clay pots, which absorb some of its moisture. Bhaktapur is famous for it, and you will find it at shops all over the old town.",
    },
    {
      question: "Can we walk from Changu Narayan to Bhaktapur?",
      answer:
        "Yes, if you would like to. It is about two hours downhill and on the flat through fields and villages, and the vehicle meets you in Bhaktapur. It takes time from Bhaktapur, so we suggest it only for those who like walking more than sightseeing.",
    },
  ],
  similar: ["kathmandu-valley-complete-cultural-tour", "patan-heritage-and-cultural-tour", "panauti-heritage-and-cultural-tour"],
  sectionText: {
    itinerary: "One day from your Kathmandu hotel to Changu Narayan and Bhaktapur, with a guide, private transport, a Newari lunch and the entry fees.",
    map: "Changu Narayan on its ridge and Bhaktapur Durbar Square below it, on the eastern side of the Kathmandu Valley. Tap a pin to see the site.",
  },
  meta: {
    title: "Bhaktapur and Changu Narayan Tour from Kathmandu | Big Sky Treks",
    description: "A day tour of Bhaktapur's squares, potters and Nyatapola and the ancient Changu Narayan temple, with a guide, transport, Newari lunch and entry fees.",
    keywords:
      "Bhaktapur and Changu Narayan Tour,Bhaktapur day tour,Changu Narayan temple,Bhaktapur Durbar Square tour,Nyatapola temple,Pottery Square Bhaktapur,Newari culture tour,Bhaktapur from Kathmandu",
    tags: "City Tour,Kathmandu Valley,Bhaktapur,UNESCO World Heritage",
  },
};

// ── Patan Heritage and Cultural Tour ────────────────────────────────────────

const patanFees = [FEE.patan, FEE.goldenTemple];

export const patanTour: ValleyTour = {
  title: "Patan Heritage and Cultural Tour",
  slug: "patan-heritage-and-cultural-tour",
  difficulty: "easy",
  bestTime: "Oct-Apr",
  departureDay: "friday",
  maxGroupSize: 16,
  heroImage: P.pagodaArch.id,
  gallery: [
    g(P.pagodaArch, C.pagodaArch),
    g(P.brickTemple, C.brickTemple),
    g(P.valleyCity, C.valleyCity),
    g(P.rimTown, C.rimTown),
  ],
  days: [
    {
      title: "Patan Durbar Square, the Patan Museum, the Golden Temple, Kumbheshwar and the Metalworkers of Mahabouddha",
      stops: [PATAN_DURBAR_SQUARE, GOLDEN_TEMPLE, KUMBHESHWAR, MAHABOUDDHA],
      meals: "Lunch",
      stay: null,
      paras: [
        "Pick-up from your hotel at 9 am and a short drive south across the Bagmati to <strong>Patan</strong>, which Nepalis call Lalitpur, the City of Beauty: the oldest of the valley's three royal cities, with a Buddhist past that goes back at least as far as the four stupas on its edges, attributed by legend to the emperor Ashoka. We begin at <strong>Manga Hiti</strong>, a sunken stone water spout still in daily use, and step out into <strong>Patan Durbar Square</strong>, the most harmonious of the valley's palace squares. Your guide shows you the stone <strong>Krishna Mandir</strong> of 1637, carved with scenes from the Mahabharata and Ramayana; the Bhimsen temple of the merchants; the Vishwanath temple guarded by stone elephants; and the royal palace with its courtyards, among them Sundari Chowk and its sunken royal bath.",
        "Part of the palace now holds the <strong>Patan Museum</strong>, which your ticket includes: one of the finest small museums in Asia, restored with Austrian help and opened in 1997. Its galleries of bronze, stone and wood images explain who the Hindu and Buddhist gods are, how to recognise them, and how Patan's craftsmen cast them by the lost-wax method. Its café in the courtyard garden at the back is a peaceful place for a coffee.",
        "A short walk north brings you to the <strong>Golden Temple</strong>, Hiranya Varna Mahavihar, a twelfth-century Buddhist monastery behind a gleaming gilded facade. Its priest is a boy under twelve who serves for a month at a time, and tortoises wander the courtyard. Leather is not allowed inside. Beyond it is <strong>Kumbheshwar</strong>, a Shiva temple with five tiers of roofs, one of only two five-roofed temples in the valley, beside a spring-fed pond that is said to be filled from the sacred lake of Gosaikunda in the mountains.",
        "Lunch is at a Newari restaurant, then you walk south through the lanes of the metalworkers, where Buddhist statues are still cast and hand-finished in small workshops, to <strong>Mahabouddha</strong>, the Temple of a Thousand Buddhas. This terracotta tower, modelled on the Mahabodhi temple at Bodh Gaya in India, is tucked into a courtyard so tight that you have to look straight up to see its top. Back at your hotel by about 3:30 pm.",
      ],
    },
  ],
  schedule: [
    ["9:00 am", "Pick-up from your hotel."],
    ["9:30 am", "Manga Hiti and Patan Durbar Square."],
    ["10:45 am", "The Patan Museum."],
    ["12:00 pm", "The Golden Temple and Kumbheshwar."],
    ["1:00 pm", "Newari lunch."],
    ["2:15 pm", "The metalworkers' lanes and Mahabouddha."],
    ["3:30 pm", "Back at your hotel."],
  ],
  fees: patanFees,
  pricing: priced("half", patanFees),
  overview: [
    "The <strong>Patan Heritage and Cultural Tour</strong> spends an unhurried day in Patan, the city of fine arts, just across the Bagmati from Kathmandu. It is built around <strong>Patan Durbar Square</strong>, one of the Kathmandu Valley's seven UNESCO monument zones, and the <strong>Patan Museum</strong> in its old palace, the best introduction anywhere to the Hindu and Buddhist art of Nepal. Then it goes beyond the square to the <strong>Golden Temple</strong>, the five-tiered <strong>Kumbheshwar</strong> and the terracotta <strong>Mahabouddha</strong>, through lanes where craftsmen still cast bronze statues by hand.",
    "Patan is compact and best seen on foot, so after the short drive from your hotel you walk the whole day with a licensed guide, with time in the museum and a Newari lunch in the middle. It is a shorter day than our other tours, back by mid-afternoon, and pairs well with our Khokana and Bungamati Village Tour if you want to see the villages that supply Patan's festivals and carvings.",
  ],
  highlights: [
    ["The Patan Museum", "The finest collection of Nepali sacred art, with displays that explain what you see in every temple of the valley."],
    ["The Krishna Mandir", "Patan's carved stone temple of 1637, the jewel of its Durbar Square."],
    ["The Golden Temple", "A twelfth-century Buddhist monastery with a gilded facade, served by a boy priest."],
    ["Kumbheshwar", "One of only two five-tiered temples in the valley, beside its sacred spring-fed pond."],
    ["The Bronze Casters' Lanes", "Workshops where Buddhist statues are still made by the lost-wax method, on the way to Mahabouddha."],
  ],
  facts: [
    ["Duration", "About 6½ hours from pick-up to drop-off"],
    ["Sites", "Manga Hiti, Patan Durbar Square, the Patan Museum, the Golden Temple, Kumbheshwar and Mahabouddha"],
    ["Getting There", "Patan is about 6 km from Thamel, 20 to 40 minutes depending on traffic"],
    ["Walking", "About 3 km on foot through the old city, on the flat"],
    ["Start and Finish", "Your hotel inside the Ring Road, 9 am to about 3:30 pm"],
    ["Group Departure", "Every Friday, or as a private tour on any day"],
    ["Best Time", "All year; the Rato Machhindranath chariot festival fills Patan from late April to June"],
  ],
  sections: [
    {
      heading: "Patan, the City of Fine Arts",
      paras: [
        "Patan was a kingdom of its own until 1768, and its Malla kings, above all Siddhi Narasingh Malla in the seventeenth century, filled Durbar Square with temples. But the city's real wealth was its craftsmen. Patan's Newar Buddhist families of metalworkers, woodcarvers and painters supplied the monasteries of Tibet for centuries, and many of them are still at work.",
        "The town's old Buddhist monasteries, the bahals, are courtyards set back from the street behind a doorway, with a shrine opposite the entrance. Your guide will take you into several that most visitors walk straight past.",
      ],
    },
    {
      heading: "Bronze Casting and the Craft Lanes",
      paras: [
        "The statues in Patan's workshops are made as they have been for a thousand years. The figure is modelled in wax, coated in clay and heated so the wax runs out, then molten metal is poured into the space it leaves. When the clay is broken away, craftsmen spend days or weeks chasing the details, gilding and painting the faces.",
        "You can buy directly from the workshops. New pieces may be exported freely; anything that looks old needs a certificate from the Department of Archaeology, so keep the shop's receipt with you when you fly home.",
      ],
    },
    {
      heading: "Rato Machhindranath Jatra",
      paras: [
        "Patan's great festival is the chariot procession of Rato Machhindranath, the god of rain worshipped by Hindus and Buddhists alike, which runs for weeks from late April into June, the longest festival in the valley. A towering chariot is hauled through the city by hand, and the festival ends at Jawalakhel with the Bhoto Jatra, when a jewelled vest is held up to the crowd.",
        "The god spends half the year in Patan and half in his home temple in Bungamati, which our Khokana and Bungamati Village Tour visits.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van from your hotel to Patan and back; in Patan itself you walk."],
    ["Lunch", "A Newari lunch at a restaurant in the old city."],
  ],
  exclusions: [
    ["Accommodation", "Your hotel in Kathmandu. We can book one on request."],
    ["Breakfast and Dinner", "Meals other than lunch."],
    ["Other Shrines", "Any donation or small fee asked for at the monasteries and at Mahabouddha."],
  ],
  addons: [
    {
      title: "Newari Cooking Class",
      description: "Two and a half hours in a Patan home kitchen after the tour, cooking and eating bara, chatamari and other Newari dishes with your host.",
      unit: "person",
      pricePerUnit: 35,
    },
    {
      title: "Add Khokana and Bungamati",
      description: "Carry on south after lunch to the Newar villages of Bungamati and Khokana, and walk between them through the fields. Adds about three hours.",
      unit: "person",
      pricePerUnit: 25,
    },
  ],
  faqs: [
    {
      question: "Is the Patan Museum included?",
      answer:
        "Yes. The Patan Durbar Square ticket includes the museum, and your guide buys it on the way in. Keep it with you, because the museum counter checks it.",
    },
    {
      question: "How much walking is there?",
      answer:
        "About 3 km through the old city, on the flat, with stops along the way. Patan's lanes are too narrow for most vehicles, so walking is the only way to see them, but the pace is gentle.",
    },
    {
      question: "Can I buy a bronze statue?",
      answer:
        "Yes, straight from the workshops, and your guide can help you judge quality and price. New pieces can be taken home freely; anything that looks antique needs a certificate from the Department of Archaeology before export, so keep the receipt.",
    },
    {
      question: "Is Patan worth seeing if I have already seen Kathmandu Durbar Square?",
      answer:
        "Yes. Patan's square is more compact and many think it more beautiful, and the Patan Museum, the craft workshops and the monastery courtyards have no equal in Kathmandu.",
    },
  ],
  similar: ["khokana-and-bungamati-village-tour", "kathmandu-unesco-world-heritage-tour", "bhaktapur-and-changu-narayan-tour"],
  sectionText: {
    itinerary: "A day on foot in Patan with a guide: Durbar Square, the Patan Museum, the Golden Temple, Kumbheshwar and Mahabouddha, with private transport and a Newari lunch.",
    map: "The old city of Patan, from Durbar Square north to the Golden Temple and Kumbheshwar and south to Mahabouddha. Tap a pin to see the site.",
  },
  meta: {
    title: "Patan Heritage and Cultural Tour: Square & Museum | Big Sky Treks",
    description: "Patan Durbar Square, the Patan Museum, the Golden Temple, Kumbheshwar and the bronze casters of Mahabouddha, on foot with a guide and Newari lunch.",
    keywords:
      "Patan Heritage and Cultural Tour,Patan Durbar Square tour,Patan Museum,Golden Temple Patan,Kumbheshwar temple,Lalitpur city tour,Patan day tour,Mahabouddha temple",
    tags: "City Tour,Kathmandu Valley,Patan,UNESCO World Heritage",
  },
};
