/**
 * The two tours based in Kathmandu itself: the four UNESCO monument zones of
 * the city in one day, and a two-day Hindu and Buddhist pilgrimage that adds
 * the shrines on the valley's northern and southern edges.
 */
import { priced } from "./content";
import { FEE } from "./fees";
import { C, g, P } from "./photos";
import {
  ADINATH,
  BOUDHANATH,
  BUDHANILKANTHA,
  DAKSHINKALI,
  KATHMANDU_DURBAR_SQUARE,
  KOPAN,
  PASHUPATINATH,
  PHARPING_VAJRAYOGINI,
  SWAYAMBHUNATH,
  YANGLESHO,
} from "./places";
import type { ValleyTour } from "./types";

// ── Kathmandu UNESCO World Heritage Tour ────────────────────────────────────

const unescoFees = [FEE.swayambhu, FEE.kathmanduDurbar, FEE.pashupati, FEE.boudha];

export const unescoTour: ValleyTour = {
  title: "Kathmandu UNESCO World Heritage Tour",
  slug: "kathmandu-unesco-world-heritage-tour",
  difficulty: "easy",
  bestTime: "Oct-Apr",
  departureDay: "wednesday",
  maxGroupSize: 16,
  heroImage: P.boudhaSunset.id,
  gallery: [
    g(P.boudhaSunset, "Boudhanath in the late-afternoon light, the last stop of the day, when the evening circuit of the stupa begins."),
    g(P.pagodaArch, C.pagodaArch),
    g(P.boudhaWheel, C.boudhaWheel),
    g(P.valleyCity, "Kathmandu spread across the valley floor: the view the terrace at Swayambhunath looks out over."),
    g(P.boudhaLit, C.boudhaLit),
    g(P.brickTemple, C.brickTemple),
  ],
  days: [
    {
      title: "Swayambhunath, Kathmandu Durbar Square, Pashupatinath and Boudhanath: Four UNESCO Monument Zones in a Day",
      stops: [SWAYAMBHUNATH, KATHMANDU_DURBAR_SQUARE, PASHUPATINATH, BOUDHANATH],
      meals: "Lunch",
      stay: null,
      paras: [
        "Your guide collects you from your hotel at 8:30 am for the short drive west to <strong>Swayambhunath</strong>, the stupa on a wooded hill that the monkeys have made famous as the Monkey Temple. Legend says the valley was once a lake, and that a lotus flowering on it gave off a self-born light, Swayambhu, where the stupa now stands. You can climb the long stone stairway on the east side or drive round to the car park near the top. Up on the terrace the painted eyes of the Buddha look out in four directions over the city, pilgrims turn the prayer wheels clockwise, and the Harati temple, sacred to the goddess who protects children, sits among the shrines and Tibetan monasteries that crowd the hilltop.",
        "From there we drive into the old city to <strong>Kathmandu Durbar Square</strong>, the palace square of the kings of Kathmandu, also called Hanuman Dhoka after the statue of the monkey god at the palace gate. Your guide walks you through it: the <strong>Kumari Ghar</strong>, home of the Living Goddess, a young girl worshipped as an incarnation of the goddess Taleju; the <strong>Kasthamandap</strong>, the wooden rest house that gave Kathmandu its name, rebuilt after it collapsed in the 2015 earthquake; the great stone <strong>Kal Bhairav</strong>; the carved roof struts of the Jagannath temple; and the nine-storey tower above the Basantapur courtyard. The palace museum is included in the ticket if you want to look inside.",
        "After lunch at a restaurant near the square we cross the city to <strong>Pashupatinath</strong>, the most sacred Shiva temple in Nepal, on the banks of the Bagmati. Only Hindus may enter the main temple courtyard, but from the terraces on the east bank you look straight across at its gilded roofs and at the cremation ghats beside the river, where families bring their dead to be burned in the open, as they have for centuries. Your guide explains the rituals as they happen, among the rows of small Shiva shrines, the sadhus in saffron and the pilgrims bathing below.",
        "The day ends at <strong>Boudhanath</strong>, one of the largest stupas in the world and the centre of Tibetan Buddhist life in Nepal, in the late afternoon, when Tibetan and Sherpa families come out to walk the kora, the clockwise circuit of the stupa, spinning prayer wheels and murmuring mantras. Join them, look into one of the monasteries around the square, or take a tea on a rooftop facing the great white dome, before the drive back to your hotel at about 6 pm.",
      ],
    },
  ],
  schedule: [
    ["8:30 am", "Pick-up from your hotel."],
    ["9:00 am", "Swayambhunath: the stupa, the shrines on the hilltop and the view over the city."],
    ["10:45 am", "Kathmandu Durbar Square: the Kumari Ghar, Kasthamandap, Kal Bhairav and the palace."],
    ["1:00 pm", "Lunch near the square."],
    ["2:15 pm", "Pashupatinath: the temple, the ghats and the shrines on the east bank."],
    ["4:15 pm", "Boudhanath: the evening kora and the monasteries around the stupa."],
    ["6:00 pm", "Back at your hotel."],
  ],
  fees: unescoFees,
  pricing: priced("full", unescoFees),
  overview: [
    "The <strong>Kathmandu UNESCO World Heritage Tour</strong> visits four of the seven monument zones that put the Kathmandu Valley on the World Heritage List in 1979, all of them inside the city: the hilltop stupa of <strong>Swayambhunath</strong>, the royal palace square of <strong>Kathmandu Durbar Square</strong>, the Hindu temple and cremation ghats of <strong>Pashupatinath</strong> and the great Buddhist stupa of <strong>Boudhanath</strong>. Between them they show the two faiths that share the valley, and how closely their shrines, festivals and people are intertwined.",
    "It is the classic first day in Kathmandu, and a gentle one: short drives between the sites in a private vehicle, a licensed guide to explain what you are seeing, lunch in the old city and the entry tickets all included, with the day ending at Boudhanath as the evening light comes in. The valley's other three monument zones are on our Patan Heritage and Cultural Tour and our Bhaktapur and Changu Narayan Tour, and all seven are on the four-day Kathmandu Valley Complete Cultural Tour.",
  ],
  highlights: [
    ["Four World Heritage Sites in a Day", "Swayambhunath, Kathmandu Durbar Square, Pashupatinath and Boudhanath, all with a licensed guide."],
    ["The Living Goddess", "The Kumari Ghar, home of the young girl worshipped as the goddess Taleju, in Kathmandu Durbar Square."],
    ["The Ghats of Pashupatinath", "Watch the cremations and rituals on the Bagmati from the terraces across the river."],
    ["The Evening Kora at Boudhanath", "Walk the circuit of the great stupa with Tibetan and Sherpa families at the end of the day."],
    ["The City from Swayambhunath", "The widest view over Kathmandu, from the hilltop stupa of the Monkey Temple."],
  ],
  facts: [
    ["Duration", "One day, about 9½ hours from pick-up to drop-off"],
    ["Sites", "Swayambhunath, Kathmandu Durbar Square, Pashupatinath and Boudhanath"],
    ["Getting Around", "A private vehicle between the sites, about 25 km in all across the city"],
    ["Walking", "Two to three hours in total, mostly on flat paving; the stairway at Swayambhunath can be skipped by driving to the top"],
    ["Start and Finish", "Your hotel inside the Ring Road, 8:30 am to about 6 pm"],
    ["Group Departure", "Every Wednesday, or as a private tour on any day"],
    ["Best Time", "October to April for clear skies; the tour runs all year"],
  ],
  sections: [
    {
      heading: "The Seven Monument Zones",
      paras: [
        "UNESCO listed the Kathmandu Valley as a single World Heritage Site made up of seven monument zones: the three royal palace squares of Kathmandu, Patan and Bhaktapur, the Buddhist stupas of Swayambhunath and Boudhanath, and the Hindu temples of Pashupatinath and Changu Narayan. This tour covers the four that lie within Kathmandu itself.",
        "The zones are not museums. People still worship, trade, marry and cremate their dead in them every day, which is what makes them worth visiting and why the rules on dress and photography matter. Many of the monuments were damaged in the 2015 earthquake; most have been rebuilt with the old materials and methods, and your guide can point out what is new.",
      ],
    },
    {
      heading: "Seeing the Kumari",
      paras: [
        "The Kumari is a girl from a Newar Buddhist family, chosen as a small child and worshipped by Hindus and Buddhists alike as the goddess Taleju until she reaches puberty. She lives in the Kumari Ghar, the carved house on the edge of Durbar Square, and leaves it only for festivals, most famously Indra Jatra in September, when she is drawn through the old city in a chariot.",
        "Visitors may enter the courtyard of her house, and she sometimes appears briefly at an upper window, but she does not appear on request and there is no fixed time. Photographing her is forbidden, though the building itself may be photographed. Your guide will tell you if she is expected.",
      ],
    },
    {
      heading: "How to Visit Respectfully",
      paras: [
        "Walk clockwise around stupas and shrines, and turn prayer wheels clockwise as you pass. Take off your shoes where you see others do so, and ask before photographing people at worship, sadhus included; some sadhus expect a small payment for a photo.",
        "At Pashupatinath, the cremations are private grief in a public place. Watch from the east bank, keep your voice low, and do not photograph the mourners or film the ceremonies up close. Your guide will show you where to stand.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van for the day, sized to your group, from site to site across the city."],
    ["Lunch", "Lunch at a restaurant near Kathmandu Durbar Square, with Nepali, Newari and international dishes on the menu."],
  ],
  exclusions: [
    ["Accommodation", "Your hotel in Kathmandu. We can book one on request."],
    ["Breakfast and Dinner", "Meals other than lunch."],
  ],
  addons: [
    {
      title: "Old Bazaar Walk",
      description: "An extra hour on foot from Durbar Square through Indra Chowk and Asan, the old market streets, past the Seto Machhindranath temple.",
      unit: "person",
      pricePerUnit: 10,
    },
    {
      title: "Dinner by the Stupa",
      description: "A Tibetan or Nepali dinner at a rooftop restaurant overlooking Boudhanath, with your drop-off afterwards.",
      unit: "person",
      pricePerUnit: 20,
    },
  ],
  faqs: [
    {
      question: "Can non-Hindus go inside Pashupatinath?",
      answer:
        "Only Hindus may enter the main temple courtyard. Everyone else sees the temple, its gilded roofs, the ghats and the riverside shrines from the open areas around it, especially the terraces on the east bank, which give the best view in any case. The ticket covers the whole complex.",
    },
    {
      question: "Will we see the Kumari?",
      answer:
        "Perhaps. You can enter the courtyard of the Kumari Ghar, and the Living Goddess sometimes appears at an upper window for a moment, but there is no fixed time and she cannot be asked to appear. Photographing her is not allowed.",
    },
    {
      question: "Is it respectful to watch the cremations?",
      answer:
        "Yes, from the east bank of the Bagmati, which is where visitors are expected to stand. Keep a respectful distance, keep your voice low and do not photograph the mourners. Your guide explains the rites as they happen.",
    },
    {
      question: "Is the tour suitable for children and older travellers?",
      answer:
        "Yes. It is an easy day with short walks on flat ground and the vehicle never far away. The only climb is the stairway at Swayambhunath, which you can avoid by driving round to the car park near the top.",
    },
    {
      question: "Can I see all seven UNESCO sites?",
      answer:
        "This tour covers the four in Kathmandu. Patan Durbar Square is on our Patan Heritage and Cultural Tour, and Bhaktapur Durbar Square and Changu Narayan are on our Bhaktapur and Changu Narayan Tour. The four-day Kathmandu Valley Complete Cultural Tour includes all seven.",
    },
  ],
  similar: ["kathmandu-valley-complete-cultural-tour", "patan-heritage-and-cultural-tour", "bhaktapur-and-changu-narayan-tour"],
  sectionText: {
    itinerary: "One day from your Kathmandu hotel to Swayambhunath, Kathmandu Durbar Square, Pashupatinath and Boudhanath, with a guide, private transport and lunch.",
    map: "The four UNESCO monument zones of Kathmandu, in the order of the day from Swayambhunath in the west to Boudhanath in the east. Tap a pin to see the site.",
  },
  meta: {
    title: "Kathmandu UNESCO World Heritage Tour: 4 Sites in a Day | Big Sky Treks",
    description: "Swayambhunath, Kathmandu Durbar Square, Pashupatinath and Boudhanath in one day, with a licensed guide, private transport, lunch and entry fees.",
    keywords:
      "Kathmandu UNESCO World Heritage Tour,Kathmandu sightseeing tour,Kathmandu day tour,Kathmandu Durbar Square tour,Swayambhunath tour,Pashupatinath tour,Boudhanath tour,UNESCO sites Kathmandu",
    tags: "City Tour,Kathmandu Valley,UNESCO World Heritage",
  },
};

// ── Kathmandu Buddhist and Hindu Pilgrimage Tour ────────────────────────────

const pilgrimageFees = [FEE.pashupati, FEE.boudha, FEE.swayambhu];

export const pilgrimageTour: ValleyTour = {
  title: "Kathmandu Buddhist and Hindu Pilgrimage Tour",
  slug: "kathmandu-buddhist-and-hindu-pilgrimage-tour",
  difficulty: "easy",
  bestTime: "Oct-Apr",
  departureDay: "monday",
  maxGroupSize: 16,
  heroImage: P.boudhaEvening.id,
  gallery: [
    g(P.boudhaEvening, "Boudhanath under the evening sky, the heart of Tibetan Buddhist life in the valley and a stop on the first day."),
    g(P.boudhaWheel, C.boudhaWheel),
    g(P.riversideGhat, C.riversideGhat),
    g(P.shrineMan, "A moment of prayer at a Shiva shrine, as at the lingam shrines along the Bagmati at Pashupatinath."),
    g(P.cdDeity, "A stone deity daubed with red powder and flowers: the daily offerings found at shrines all over the valley."),
    g(P.boudhaLit, C.boudhaLit),
  ],
  days: [
    {
      title: "Budhanilkantha, Kopan Monastery, Boudhanath, Guhyeshwari and the Pashupatinath Evening Aarti",
      stops: [BUDHANILKANTHA, KOPAN, BOUDHANATH, PASHUPATINATH],
      meals: "Lunch",
      stay: null,
      paras: [
        "Pick-up from your hotel at 8 am and a drive north to the foot of the Shivapuri hills and <strong>Budhanilkantha</strong>, where a five-metre figure of Vishnu, carved from a single block of stone more than a thousand years ago, lies asleep on the coils of the serpent Shesha in a pool of water. Morning is when the priests and worshippers are busiest. Visitors of any faith may enter the compound and watch from the edge of the pool, though only the priests go down to the god. Your guide tells the story of why the kings of Nepal never came here.",
        "From there we cross to <strong>Kopan Monastery</strong>, on its hill above Boudha, founded in 1969 by Lama Thubten Yeshe and Lama Zopa Rinpoche and known around the world for its courses in Buddhism and meditation. You can visit the main prayer hall and the stupa garden, see the young monks between classes and look out over the whole valley. Kopan closes to day visitors from mid-November to mid-December for its annual month-long course; at that time we visit <strong>Shechen Monastery</strong> in Boudha instead, a great Nyingma monastery whose shrine hall is painted from floor to ceiling.",
        "Lunch is in <strong>Boudha</strong>, the Tibetan quarter, then an afternoon at <strong>Boudhanath</strong> itself. Your guide explains the symbolism of the stupa, a three-dimensional mandala from its square base to its gilded spire, as you walk the kora with the pilgrims, and takes you into one of the monasteries around the square, where butter lamps burn and you may catch the afternoon prayers.",
        "Late in the afternoon we drive to <strong>Guhyeshwari</strong>, the temple of the goddess on the Bagmati, one of the holiest seats of Shakti worship (only Hindus may go inside), and walk down the river through the forest to <strong>Pashupatinath</strong>. Here you see the temple and its riverside ghats, and as dusk falls you join the crowds on the steps for the <strong>evening aarti</strong>, when priests on the far bank swing great brass lamps in unison to the sound of bells, drums and chanting. Drop at your hotel at about 7:30 pm.",
      ],
    },
    {
      title: "Swayambhunath at Dawn, Dakshinkali, the Caves of Pharping and Chobhar",
      stops: [SWAYAMBHUNATH, DAKSHINKALI, YANGLESHO, PHARPING_VAJRAYOGINI, ADINATH],
      meals: "Lunch",
      stay: null,
      paras: [
        "An early start: pick-up at 6:30 am for <strong>Swayambhunath</strong>, where at dawn the hilltop belongs to the faithful rather than the tour groups. Newar and Tibetan Buddhists walk the circuit of the stupa, light butter lamps and make offerings at the Harati temple, the shrine of the goddess who protects children, and the monks' chanting drifts out of the monasteries. Breakfast is at a café on the hill or one of your own choosing on the way down.",
        "Then south out of the city on the road to the valley's southern rim, about an hour, to <strong>Dakshinkali</strong>, the shrine of the goddess Kali in a forested gorge. Tuesdays and Saturdays are the main days of sacrifice, when the queue of families with cockerels and goats stretches up the steps, and the animals are offered to the goddess and then taken away to be cooked for a family feast. Only Hindus may enter the enclosure, so visitors watch from the steps above. It is a powerful and bloody sight; if you would rather not see it, your guide will wait with you in Pharping.",
        "A kilometre up the road, <strong>Pharping</strong> is sacred to both faiths. At its foot the Vishnu temple of <strong>Shesh Narayan</strong> stands over spring-fed ponds, beside the <strong>Yanglesho</strong> cave where Guru Rinpoche, who carried Buddhism to Tibet, meditated in the eighth century. Above the town, stone steps climb to the Newar Buddhist temple of <strong>Vajrayogini</strong> and the <strong>Asura Cave</strong>, where pilgrims press their hands to the print they say he left in the rock. Tibetan monasteries ring the hillside, and you can sit in on prayers at one of them. Lunch is in Pharping.",
        "On the way back we stop at <strong>Chobhar</strong>, where the hilltop temple of <strong>Adinath Lokeshwar</strong>, worshipped by Buddhists as a form of Avalokiteshvara, is hung with hundreds of pots and pans nailed up by newly married couples. Below it, the Bagmati cuts through the gorge that, in legend, the bodhisattva Manjushri opened with his sword to drain the lake that once filled the valley. Back at your hotel by about 4:30 pm.",
      ],
    },
  ],
  fees: pilgrimageFees,
  pricing: priced("two", pilgrimageFees),
  overview: [
    "The <strong>Kathmandu Buddhist and Hindu Pilgrimage Tour</strong> is two days among the valley's most sacred places, where both faiths are still practised, often side by side. On the first day you visit the sleeping Vishnu of <strong>Budhanilkantha</strong>, the Tibetan monastery of <strong>Kopan</strong>, the great stupa of <strong>Boudhanath</strong> and the goddess temple of <strong>Guhyeshwari</strong>, ending with the evening aarti at <strong>Pashupatinath</strong>. On the second you walk the circuit of <strong>Swayambhunath</strong> at dawn, then head south to the Kali temple of <strong>Dakshinkali</strong>, the caves of Guru Rinpoche at <strong>Pharping</strong> and the hilltop temple of <strong>Chobhar</strong>.",
    "You go at the times the pilgrims go: Budhanilkantha in the morning worship, Boudhanath for the afternoon kora, Pashupatinath at dusk, Swayambhunath at sunrise and Dakshinkali on a Tuesday, one of its two days of sacrifice. A licensed guide explains the rituals and the etiquette of each place, a private vehicle takes you between them and you sleep at your own Kathmandu hotel between the two days. Either day can also be booked on its own.",
  ],
  highlights: [
    ["The Pashupatinath Evening Aarti", "Lamps, bells and chanting on the banks of the Bagmati as dusk falls at Nepal's holiest Shiva temple."],
    ["The Sleeping Vishnu", "The great stone Vishnu of Budhanilkantha, lying on a bed of serpents in a sacred pool."],
    ["Kopan and the Monasteries of Boudha", "Prayer halls, young monks and the kora around one of the world's largest stupas."],
    ["Guru Rinpoche's Caves", "The Asura and Yanglesho caves at Pharping, where the founder of Tibetan Buddhism meditated."],
    ["Swayambhunath at Dawn", "Walk the circuit of the hilltop stupa with the faithful before the tour groups arrive."],
  ],
  facts: [
    ["Duration", "Two days from your Kathmandu hotel; either day can be booked on its own"],
    ["Day 1", "Budhanilkantha, Kopan Monastery, Boudhanath, Guhyeshwari and Pashupatinath; 8 am to about 7:30 pm"],
    ["Day 2", "Swayambhunath, Dakshinkali, Pharping and Chobhar; 6:30 am to about 4:30 pm"],
    ["Walking", "Two to three hours each day; the steps up to the Asura Cave are the only real climb"],
    ["Kopan Monastery", "Closed to day visitors from mid-November to mid-December; we visit Shechen Monastery instead"],
    ["Group Departure", "Every Monday, so the second day falls on a Tuesday, one of Dakshinkali's days of sacrifice"],
    ["Best Time", "October to April; the festivals are worth planning around (see below)"],
  ],
  sections: [
    {
      heading: "Where the Two Faiths Meet",
      paras: [
        "In the Kathmandu Valley the line between Hinduism and Buddhism has never been sharp. Newar Buddhists and Hindus honour many of the same gods under different names: the deity of Chobhar is Adinath to one and a form of Avalokiteshvara to the other, the Kumari is a Buddhist girl worshipped as a Hindu goddess, and Swayambhunath's Harati temple and Pharping's Shesh Narayan draw worshippers of both faiths.",
        "Since 1959 Tibetan refugees have added their own monasteries, above all around Boudhanath and in Pharping. This tour visits places from all three traditions, and your guide explains how they overlap.",
      ],
    },
    {
      heading: "Visiting as an Outsider",
      paras: [
        "Buddhist monasteries welcome visitors. Take your shoes off before entering a prayer hall, walk clockwise, do not point your feet at the altar, and ask before taking photos, especially during prayers. A small offering at the altar is welcome but never expected.",
        "Some Hindu temples are open only to Hindus. At Pashupatinath, Guhyeshwari and Dakshinkali visitors of other faiths see the temples from outside or from above, and at Budhanilkantha from the edge of the pool. Leather is not allowed inside some temples, so wear a canvas belt and leave leather bags in the vehicle.",
      ],
    },
    {
      heading: "Festivals Worth Planning Around",
      paras: [
        "<strong>Maha Shivaratri</strong> (February or March) brings hundreds of thousands of pilgrims and sadhus to Pashupatinath. <strong>Losar</strong>, the Tibetan New Year (February or March), fills Boudhanath with families in their best clothes. <strong>Buddha Jayanti</strong> (April or May) is celebrated at Swayambhunath and Boudhanath, and <strong>Haribodhini Ekadashi</strong> (October or November) is the great festival of Budhanilkantha, when Vishnu is believed to wake from his four months' sleep.",
        "During <strong>Dashain</strong> (September or October) Dakshinkali sees its biggest sacrifices of the year. Festival days are unforgettable but crowded and slow, so tell us if you want to plan your dates around one, or avoid it.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van on both days, sized to your group."],
    ["Lunch", "Lunch on both days: in the Tibetan quarter of Boudha on day 1 and in Pharping on day 2."],
  ],
  exclusions: [
    ["Accommodation", "Your hotel in Kathmandu, including the night between the two days. We can book one on request, or a guesthouse beside the stupa in Boudha."],
    ["Breakfast and Dinner", "Meals other than lunch, including breakfast at Swayambhunath on day 2."],
    ["Offerings", "Butter lamps, flowers and other offerings at the temples and monasteries, if you wish to make them."],
  ],
  addons: [
    {
      title: "A Night by the Stupa",
      description: "A guesthouse in Boudha for the night after day 1, so you can walk the kora again after dark and at dawn. Breakfast included.",
      unit: "room",
      pricePerUnit: 55,
    },
    {
      title: "Butter Lamp Offering",
      description: "Light a set of 108 butter lamps at a Boudhanath shrine with your guide, a traditional offering for a wish or for someone you have lost.",
      unit: "group",
      pricePerUnit: 15,
    },
  ],
  faqs: [
    {
      question: "Can non-Hindus enter Pashupatinath, Guhyeshwari, Budhanilkantha and Dakshinkali?",
      answer:
        "Not all the way. Only Hindus may enter the main courtyard of Pashupatinath and the inner shrines of Guhyeshwari and Dakshinkali, so visitors of other faiths see them from outside or above. At Budhanilkantha anyone may enter the compound and watch from the edge of the pool; only the priests go down to the image. The Buddhist sites are open to everyone.",
    },
    {
      question: "Is Kopan Monastery open to visitors?",
      answer:
        "Yes, during the day, except from mid-November to mid-December, when it closes to day visitors for its annual month-long course. In that period we visit Shechen Monastery in Boudha instead. Kopan asks visitors to dress modestly and keep quiet near the classrooms.",
    },
    {
      question: "Do I have to watch the sacrifices at Dakshinkali?",
      answer:
        "No. The sacrifices are part of the tour because they are part of the valley's religious life, but they are bloody, and you are free to skip them. Your guide will wait with you in Pharping while anyone who wants to goes down to the shrine.",
    },
    {
      question: "Why does the tour start on a Monday?",
      answer:
        "So that the second day falls on a Tuesday, when Dakshinkali holds one of its two weekly days of sacrifice. On a private tour on other days, Saturday is the other sacrifice day; on the rest of the week the shrine is quieter.",
    },
    {
      question: "Can I do just one of the two days?",
      answer:
        "Yes, as a private day tour. Day 1 suits anyone interested in Tibetan Buddhism and the Pashupatinath aarti; day 2 suits those drawn to Guru Rinpoche's caves and the shrines of the southern valley. Ask us for the price of a single day.",
    },
  ],
  similar: ["kathmandu-unesco-world-heritage-tour", "kathmandu-valley-complete-cultural-tour", "patan-heritage-and-cultural-tour"],
  sectionText: {
    itinerary: "Two days from your Kathmandu hotel to the valley's most sacred Hindu and Buddhist sites, with a guide, private transport and lunch each day.",
    map: "Day 1 runs from Budhanilkantha in the north through Kopan and Boudha to Pashupatinath; day 2 from Swayambhunath south to Dakshinkali, Pharping and Chobhar. Tap a pin to see the site.",
  },
  meta: {
    title: "Kathmandu Buddhist and Hindu Pilgrimage Tour (2 Days) | Big Sky Treks",
    description: "Two days at Kathmandu's sacred sites: Budhanilkantha, Kopan, Boudhanath, the Pashupatinath aarti, Swayambhunath at dawn, Pharping and Dakshinkali.",
    keywords:
      "Kathmandu pilgrimage tour,Buddhist pilgrimage Kathmandu,Hindu temple tour Kathmandu,Kathmandu monastery tour,Pashupatinath evening aarti,Kopan Monastery visit,Pharping Guru Rinpoche cave,Dakshinkali temple",
    tags: "City Tour,Kathmandu Valley,Pilgrimage",
  },
};
