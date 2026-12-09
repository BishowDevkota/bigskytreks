/**
 * Kathmandu Valley Complete Cultural Tour: four days that take in everything
 * the other tours in the region cover — all seven UNESCO monument zones, plus
 * Kirtipur, Bungamati, Khokana and Panauti — with a night in Bhaktapur.
 *
 * It is the only tour in the region that books hotels, because the Bhaktapur
 * night is part of the plan. Its price is set by hand, not from the day-tour
 * ladders: four days of vehicle and guide, three hotel nights, four lunches,
 * airport transfers and about US$45 of entry tickets. PLACEHOLDER figures.
 */
import { FEE } from "./fees";
import { C, g, P } from "./photos";
import {
  BHAKTAPUR,
  BOUDHANATH,
  BUNGAMATI,
  CHANGU_NARAYAN,
  GOLDEN_TEMPLE,
  KATHMANDU_DURBAR_SQUARE,
  KHOKANA,
  KIRTIPUR,
  PANAUTI,
  PASHUPATINATH,
  PATAN_DURBAR_SQUARE,
  SWAYAMBHUNATH,
} from "./places";
import type { ValleyTour } from "./types";

const THAMEL_HOTEL = "Hotel in Thamel, Kathmandu";
const BHAKTAPUR_GUESTHOUSE = "Guesthouse in Bhaktapur's old town";

export const completeTour: ValleyTour = {
  title: "Kathmandu Valley Complete Cultural Tour",
  slug: "kathmandu-valley-complete-cultural-tour",
  difficulty: "easy",
  bestTime: "Oct-Apr",
  departureDay: "sunday",
  maxGroupSize: 16,
  heroImage: P.nyatapola.id,
  gallery: [
    g(P.boudhaSunset, "Boudhanath in the late-afternoon light, on day 2 of the tour."),
    g(P.pagodaArch, C.pagodaArch),
    g(P.bhaktapurSquare, "Bhaktapur Durbar Square, with the stone Vatsala Durga temple and the column of King Bhupatindra Malla."),
    g(P.nyatapola, "The Nyatapola lit up at night: the view you have after the day visitors leave, on the night in Bhaktapur."),
    g(P.boudhaWheel, C.boudhaWheel),
    g(P.brickTemple, C.brickTemple),
    g(P.valleyCity, C.valleyCity),
  ],
  days: [
    {
      title: "Kathmandu Durbar Square, the Old Bazaar, Swayambhunath and the Hilltop Town of Kirtipur",
      stops: [KATHMANDU_DURBAR_SQUARE, SWAYAMBHUNATH, KIRTIPUR],
      meals: "Lunch",
      stay: THAMEL_HOTEL,
      paras: [
        "Your guide meets you at your hotel at 9 am and takes you into the old city on foot, through the market streets of <strong>Asan</strong> and <strong>Indra Chowk</strong>, where spice sellers, brass merchants and bead shops crowd round small temples, to <strong>Kathmandu Durbar Square</strong>. Here you see the <strong>Kumari Ghar</strong>, home of the Living Goddess; the <strong>Kasthamandap</strong>, the wooden rest house that gave the city its name, rebuilt since the 2015 earthquake; the stone <strong>Kal Bhairav</strong>; and the old royal palace of Hanuman Dhoka with its museum.",
        "After lunch the vehicle takes you up to <strong>Swayambhunath</strong>, the stupa on its hill west of the city, with its painted Buddha eyes, prayer wheels, monkeys and the widest view over Kathmandu. Your guide tells the legend of the lake that once filled the valley and the lotus that bloomed where the stupa stands.",
        "Late in the afternoon we drive on to <strong>Kirtipur</strong>, the Newar town on a ridge south-west of the city that held out against Prithvi Narayan Shah in 1767. You walk its steep brick lanes from the tiger temple of <strong>Bagh Bhairab</strong>, hung with the weapons of the town's defenders, up to <strong>Uma Maheshwar</strong> as the light softens over the valley. Back to your hotel in Thamel at around 6:30 pm.",
      ],
    },
    {
      title: "Pashupatinath, Boudhanath and Patan: the Golden Temple, Durbar Square and the Patan Museum",
      stops: [PASHUPATINATH, BOUDHANATH, GOLDEN_TEMPLE, PATAN_DURBAR_SQUARE],
      meals: "Breakfast and lunch",
      stay: THAMEL_HOTEL,
      paras: [
        "After breakfast, a drive east to <strong>Pashupatinath</strong> in the morning, when the temple is at its busiest with worshippers. Only Hindus may enter the main courtyard, but from the terraces on the east bank of the Bagmati you look across at its gilded roofs and the cremation ghats, among the sadhus and the rows of small Shiva shrines, while your guide explains the rites.",
        "Then on to <strong>Boudhanath</strong>, the great stupa at the heart of Tibetan Buddhist life in Nepal. You walk the kora with the pilgrims, visit one of the monasteries around the square and have lunch on a rooftop looking out at the dome.",
        "In the afternoon we cross the city to <strong>Patan</strong>, the city of fine arts. You start at the <strong>Golden Temple</strong>, a twelfth-century Buddhist monastery with a gilded facade and a boy priest, and walk south to <strong>Patan Durbar Square</strong>, with its stone Krishna Mandir and its palace courtyards. Part of the palace holds the <strong>Patan Museum</strong>, the best introduction there is to Nepal's Hindu and Buddhist art, which you visit until it closes. Back to your hotel in Thamel at around 6 pm.",
      ],
    },
    {
      title: "The Newar Villages of Bungamati and Khokana, Then Bhaktapur for the Night",
      stops: [BUNGAMATI, KHOKANA, BHAKTAPUR],
      meals: "Breakfast and lunch",
      stay: BHAKTAPUR_GUESTHOUSE,
      paras: [
        "Check out after breakfast and drive south past Patan to <strong>Bungamati</strong>, a Newar village of woodcarvers and the home of Rato Machhindranath, the god of rain, whose temple has been rebuilt since the 2015 earthquake. You watch the carvers in their workshops, then walk half an hour through the fields, past the forest shrine of Karya Binayak, to <strong>Khokana</strong>, where some families still press mustard oil in traditional wooden presses. Lunch is in the villages.",
        "In the afternoon we drive right across the valley to <strong>Bhaktapur</strong>, about an hour away, and check in to a guesthouse in the old town. Your guide walks you through <strong>Durbar Square</strong> with its Palace of Fifty-Five Windows and Golden Gate, then on to <strong>Taumadhi Square</strong> and the <strong>Nyatapola</strong>, the tallest pagoda in Nepal.",
        "The day visitors leave in the late afternoon, and Bhaktapur becomes a town again: families on the temple steps, bells at evening worship, and the squares lit up after dark. Dinner is your choice of the old town's restaurants; try the juju dhau, the king curd Bhaktapur is famous for. Overnight in Bhaktapur.",
      ],
    },
    {
      title: "Bhaktapur at Dawn, Changu Narayan (1,541 m) and the Old Town of Panauti (1,450 m), Then Back to Kathmandu",
      stops: [BHAKTAPUR, CHANGU_NARAYAN, PANAUTI],
      meals: "Breakfast and lunch",
      stay: null,
      paras: [
        "Get up early for Bhaktapur at its best: the potters setting out their wheels in <strong>Pottery Square</strong>, the morning offerings at the temples, and <strong>Dattatreya Square</strong> with the carved Peacock Window before the shops open. After breakfast, a twenty-minute drive up the ridge to <strong>Changu Narayan</strong>, the oldest temple in the valley, whose courtyard holds Nepal's oldest dated inscription, of 464 AD, and some of its finest stone sculpture.",
        "From there we drive out of the valley through Banepa to <strong>Panauti</strong>, about an hour and a quarter, a small medieval Newar town at the meeting of two rivers. You see the <strong>Indreshwar Mahadev</strong> temple from the late thirteenth century, one of the oldest pagodas in Nepal, and the <strong>Triveni Ghat</strong> below it, then have lunch with a local family of the Panauti Community Homestay.",
        "The drive back to Kathmandu takes an hour and a half to two hours. We drop you at your hotel, or at the airport if you are flying out that evening, at about 5:30 pm.",
      ],
    },
  ],
  fees: [
    FEE.kathmanduDurbar,
    FEE.swayambhu,
    FEE.pashupati,
    FEE.boudha,
    FEE.goldenTemple,
    FEE.patan,
    FEE.bhaktapur,
    FEE.changu,
    FEE.panauti,
  ],
  pricing: [
    ["1-1", 690],
    ["2-5", 480],
    ["6-15", 420],
    ["16-100", 395],
  ],
  overview: [
    "The <strong>Kathmandu Valley Complete Cultural Tour</strong> is four days for travellers who want to see the valley properly. It takes in all seven of its UNESCO monument zones: <strong>Kathmandu Durbar Square</strong>, <strong>Swayambhunath</strong>, <strong>Pashupatinath</strong>, <strong>Boudhanath</strong>, <strong>Patan Durbar Square</strong>, <strong>Bhaktapur Durbar Square</strong> and <strong>Changu Narayan</strong>. It also visits the Newar towns and villages most visitors never reach: <strong>Kirtipur</strong> on its hill, <strong>Bungamati</strong> and <strong>Khokana</strong> among the fields, and <strong>Panauti</strong> beyond the valley rim.",
    "One night is spent in a guesthouse in Bhaktapur's old town, so you see it in the evening and at dawn, when the day visitors have gone. A licensed guide is with you throughout, with a private vehicle, three hotel nights, airport transfers, a lunch every day and all the entry tickets included. It runs as a group tour every Sunday and as a private tour on any other day.",
  ],
  highlights: [
    ["All Seven UNESCO Monument Zones", "Every World Heritage site in the valley, from Swayambhunath to Changu Narayan, with a licensed guide."],
    ["A Night in Bhaktapur", "The old town in the evening and at dawn, after the day visitors have left."],
    ["Newar Villages", "The woodcarvers of Bungamati, the oil presses of Khokana and the hill town of Kirtipur."],
    ["Panauti", "A medieval Newar town beyond the valley rim, with lunch in a local home."],
    ["Faith in Daily Life", "The ghats of Pashupatinath and the evening kora at Boudhanath, where the valley's two faiths are lived every day."],
  ],
  facts: [
    ["Duration", "4 days and 3 nights"],
    ["UNESCO Sites", "Kathmandu, Patan and Bhaktapur Durbar Squares, Swayambhunath, Boudhanath, Pashupatinath and Changu Narayan"],
    ["Also Visits", "Kirtipur, Bungamati, Khokana and Panauti"],
    ["Hotels", "Two nights in Thamel and one in Bhaktapur's old town, twin sharing, with breakfast"],
    ["Walking", "Two to four hours a day, mostly on the flat; Kirtipur has steep lanes"],
    ["Start and Finish", "Your Kathmandu hotel at 9 am on day 1; your hotel or the airport at about 5:30 pm on day 4"],
    ["Group Departure", "Every Sunday, or as a private tour on any day"],
    ["Best Time", "October to April; the tour runs all year"],
  ],
  sections: [
    {
      heading: "All Seven Monument Zones",
      paras: [
        "UNESCO lists the Kathmandu Valley as a single World Heritage Site made up of seven monument zones, and this tour visits every one: the palace squares of Kathmandu, Patan and Bhaktapur, the stupas of Swayambhunath and Boudhanath, and the temples of Pashupatinath and Changu Narayan.",
        "Seeing all seven shows how the valley's three old kingdoms rivalled each other in building, how Hinduism and Buddhism grew up side by side, and how much has been rebuilt since the 2015 earthquake. Your guide links them together over the four days.",
      ],
    },
    {
      heading: "Why a Night in Bhaktapur",
      paras: [
        "Most visitors see Bhaktapur on a day trip, between late morning and mid-afternoon, when its squares are at their busiest. Staying the night lets you see a different town: families sitting on the temple steps in the evening, the bells of evening worship, and the potters and the first offerings at dawn.",
        "The guesthouses in the old town are small and simple, in traditional brick houses, and some have rooftop terraces looking over the squares. If you would rather have a larger hotel, tell us and we will book one on the edge of the old town.",
      ],
    },
    {
      heading: "Arriving and Leaving",
      paras: [
        "The tour begins at your hotel at 9 am on day 1, so arrive in Kathmandu the day before. We meet you at the airport whenever you land and take you to your hotel, and we can book that first night for you as an add-on.",
        "Day 4 ends in Kathmandu at about 5:30 pm. Fly out on the evening of day 4 only if your flight leaves after about 8:30 pm; otherwise book an extra night and fly out the next day. The airport drop-off is included either way.",
      ],
    },
  ],
  inclusions: [
    ["Airport Transfers", "Pick-up at Tribhuvan International Airport when you arrive and drop-off for your departing flight, by private vehicle."],
    ["Accommodation", "Three nights, twin sharing, with breakfast: two in a comfortable hotel in Thamel and one in a guesthouse in Bhaktapur's old town."],
    ["Transport", "A private car, jeep or van on all four days, sized to your group."],
    ["Lunch", "Lunch every day: in Kirtipur, Boudha, the villages of Bungamati and Khokana, and with a family in Panauti."],
  ],
  exclusions: [
    ["Dinner", "Dinner on all three evenings, at the restaurant of your choice. Your guide will recommend places."],
    ["Extra Nights", "Hotel nights before or after the tour, available as an add-on."],
    ["Flights and Visa", "International flights and your Nepal visa, which you can get on arrival at the airport."],
    ["Travel Insurance", "Travel insurance, which we recommend for any trip to Nepal."],
  ],
  addons: [
    {
      title: "Extra Night in Kathmandu",
      description: "A night at the tour hotel in Thamel before or after the tour, with breakfast. The price is per room.",
      unit: "room",
      pricePerUnit: 60,
    },
    {
      title: "Single Room",
      description: "A room to yourself on all three nights instead of twin sharing.",
      unit: "person",
      pricePerUnit: 90,
    },
    {
      title: "Newari Cooking Class",
      description: "Two and a half hours in a home kitchen in Patan or Bhaktapur, cooking and eating bara, chatamari and other Newari dishes with your host.",
      unit: "person",
      pricePerUnit: 35,
    },
  ],
  faqs: [
    {
      question: "Are the airport transfers included?",
      answer:
        "Yes, both ways. We meet you at Tribhuvan International Airport when you arrive, whatever the day and time, and take you to the airport for your departing flight. The hotel night before day 1 is not included, but we can book it for you.",
    },
    {
      question: "How tiring is it?",
      answer:
        "It is an easy tour physically, with two to four hours on foot each day, mostly on the flat; only Kirtipur's lanes are steep. The days are full, though, so if you would like a slower pace, ask us to spread the tour over five days.",
    },
    {
      question: "Can the order of the days change?",
      answer:
        "Yes. On a private tour we can move the days around to suit your arrival, a festival or your interests. On the Sunday group departure the order is fixed, although your guide may swap stops within a day to avoid crowds or closures.",
    },
    {
      question: "How is this different from the Kathmandu City Tour?",
      answer:
        "Our Kathmandu City Tour is a shorter package with two days of sightseeing between arrival and departure. This tour has four full days of touring, covers all seven UNESCO sites and the Newar villages, includes a night in Bhaktapur and a lunch every day.",
    },
  ],
  similar: ["kathmandu-unesco-world-heritage-tour", "bhaktapur-and-changu-narayan-tour", "kathmandu-buddhist-and-hindu-pilgrimage-tour"],
  sectionText: {
    itinerary: "Four days across the Kathmandu Valley, from its seven UNESCO monument zones to the Newar towns of Kirtipur, Bungamati, Khokana and Panauti, with a night in Bhaktapur.",
    map: "The sites of all four days, numbered by day: Kathmandu and Kirtipur on day 1, Pashupatinath, Boudha and Patan on day 2, the villages and Bhaktapur on day 3, Changu Narayan and Panauti on day 4.",
  },
  meta: {
    title: "Kathmandu Valley Complete Cultural Tour (4 Days) | Big Sky Treks",
    description: "Four days, all seven UNESCO sites of the Kathmandu Valley, plus Kirtipur, Bungamati, Khokana and Panauti, with a night in Bhaktapur, a guide and hotels.",
    keywords:
      "Kathmandu Valley Complete Cultural Tour,Kathmandu Valley tour package,4 day Kathmandu tour,Kathmandu Valley cultural tour,seven UNESCO sites Kathmandu,Bhaktapur overnight,Kathmandu heritage tour",
    tags: "City Tour,Kathmandu Valley,UNESCO World Heritage,Tour Package",
  },
};
