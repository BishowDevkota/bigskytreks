import { at } from "../new-treks/types";
import { PARK_FEE } from "./hikes-north";
import { C, g, P } from "./photos";
import {
  BATASE_DANDA,
  CHAMPADEVI,
  CHANDRAGIRI,
  CHANDRAGIRI_BASE,
  CHITLANG,
  DAKSHINKALI,
  HALCHOK,
  HATTIBAN,
  ICHANGU_NARAYAN,
  JAMACHO,
  KAKANI,
  KAKANI_VILLAGE,
  PHARPING,
  PHARPING_RESERVOIR,
  PHULBARI_GATE,
  SETO_GUMBA,
  SURYACHAUR,
  YANGLESHO,
} from "./places";
import type { DayHike } from "./types";

/**
 * The western and south-western rim: Nagarjun and Kakani to the north-west,
 * Seto Gumba above Ramkot, the Chandragiri–Champadevi ridge, Chitlang beyond
 * it, and Pharping and Dakshinkali in the south-west corner.
 */

const CABLE_CAR_ONE_WAY = { item: "a one-way Chandragiri cable car ticket", usd: 13 };

export const nagarjun: DayHike = {
  title: "Nagarjun (Jamacho Gumba) Day Hike",
  slug: "nagarjun-jamacho-gumba-day-hike",
  difficulty: "moderate",
  priceClass: "standard",
  fees: [PARK_FEE],
  departureDay: "monday",
  driveOut: { minutes: 25 },
  driveBack: { minutes: 25 },
  stops: [PHULBARI_GATE, JAMACHO, PHULBARI_GATE],
  high: 1,
  walkHours: [6, 6.5],
  dayTitle: `Drive to ${at(PHULBARI_GATE)}, Hike to ${at(JAMACHO)} on the Summit of Nagarjun and Back`,
  paras: [
    "A short drive north-west past Balaju brings you to the <strong>Phulbari Gate (1,380 m)</strong> of the Nagarjun forest, part of Shivapuri Nagarjun National Park. The forest was a protected royal reserve for decades and is still one of the best-kept woods on the valley rim. Near the gate is the cave where the Buddhist sage Nagarjuna is said to have meditated, which gave the hill its name.",
    "A jeep road winds to the summit, but the footpath cuts straight up through the forest, climbing steadily through pine, then oak and rhododendron, on a trail of earth and stone steps. Monkeys are common, and the forest is full of birds — including pheasants, which you are more likely to hear than see. The city drops away below, and in the clearings the view across the valley widens with every hour.",
    "After three to three and a half hours you reach <strong>Jamacho (2,128 m)</strong>, the summit of Nagarjun, where a small Buddhist shrine and stupa stand among prayer flags beside a viewing tower. On a clear day the tower gives one of the widest Himalayan panoramas from the valley rim — from the Annapurnas and Manaslu in the west, past the Ganesh Himal and Langtang, to the peaks east of Kathmandu — with the whole valley spread out on the other side. You eat a packed lunch at the top.",
    "The walk down follows the same forest trail back to the Phulbari Gate, about two and a half hours, and your vehicle drives you back to your hotel in the late afternoon.",
  ],
  schedule: [
    ["7:30 am", "Pick-up from your hotel for the drive to the Phulbari Gate."],
    ["8:00 am", "Enter the park and start the climb through the forest."],
    ["10:00 am", "Rest stop in a forest clearing with a view over the valley."],
    ["11:15 am", "Jamacho summit: the stupa, the shrine and the viewing tower."],
    ["12:00 pm", "Packed lunch at the top."],
    ["12:45 pm", "Walk back down through the forest."],
    ["3:15 pm", "Back at the Phulbari Gate and drive to your hotel."],
    ["3:45 pm", "Back at your hotel."],
  ],
  overview: [
    "The Nagarjun (Jamacho Gumba) Day Hike climbs through the forest on the north-western rim of the Kathmandu Valley to Jamacho, the 2,128 m summit of Nagarjun, crowned by a small Buddhist shrine, a stupa and a viewing tower with one of the widest Himalayan views near the city. The hill takes its name from the sage Nagarjuna, who is said to have meditated in a cave at its foot.",
    "Only half an hour from Thamel, it is a full day's walk — about 900 m up and down through pine, oak and rhododendron — in a former royal forest that is now part of Shivapuri Nagarjun National Park. It suits anyone who walks regularly and wants a real climb with a big view at the top.",
  ],
  highlights: [
    ["Jamacho Summit", "A Buddhist shrine, stupa and prayer flags on the 2,128 m top of Nagarjun."],
    ["The Viewing Tower", "A panorama from the Annapurnas and Manaslu to Langtang on clear days, with the valley below."],
    ["A Protected Forest", "Pine, oak and rhododendron in a former royal forest, full of birds and monkeys."],
    ["Nagarjuna's Cave", "The cave where the Buddhist sage is said to have meditated, near the forest gate."],
    ["Close to the City", "The trailhead is only 25 minutes from Thamel."],
  ],
  trail:
    "A steady climb on earth paths and stone steps through forest, crossing the summit jeep road in a few places, and the same way down. It is shaded almost all the way. The upper section is steeper, and the descent is long, so walking poles help.",
  season:
    "Best from October to April. October to December and February bring the clearest summit view; March and April the rhododendrons in flower and more haze. In the monsoon the trail is slippery and leeches are common, but the forest is at its richest.",
  faqs: [
    {
      question: "Can we drive up and walk down instead?",
      answer: "Yes. Ask for the downhill version: a jeep takes you up the park road to Jamacho and you walk down through the forest, about two and a half hours. It suits anyone who prefers to avoid the climb.",
    },
    {
      question: "Is Nagarjun part of Shivapuri National Park?",
      answer: "Yes. The Nagarjun forest was joined to Shivapuri National Park in 2009, and the park is now called Shivapuri Nagarjun National Park. The entry fee is paid at the Phulbari Gate and is included.",
    },
  ],
  heroImage: P.valleyCity.id,
  gallery: [
    g(P.valleyCity, "Kathmandu spread across the valley floor, as seen from the hills of the valley rim."),
    g(P.whiteStupa, C.whiteStupa),
    g(P.hilltopFlags, C.hilltopFlags),
    g(P.cdForest, C.cdForest),
    g(P.rhododendronForest, C.rhododendronForest),
  ],
  similar: ["white-gumba-seto-gumba-day-hike", "kakani-to-suryachaur-day-hike", "shivapuri-peak-day-hike", "kakani-village-and-himalayan-viewpoint-day-hike"],
  meta: {
    title: "Nagarjun Jamacho Gumba Day Hike from Kathmandu | Big Sky Treks",
    description: "Climb through the Nagarjun forest to Jamacho (2,128 m), with its stupa, shrine and viewing tower facing the Himalaya. A guided day hike near Kathmandu.",
    keywords: ["Nagarjun hike", "Jamacho hike", "Jamacho Gumba", "Nagarjun forest hike", "Nagarjun day hike"],
  },
};

export const champadevi: DayHike = {
  title: "Champadevi Hill Day Hike",
  slug: "champadevi-hill-day-hike",
  difficulty: "moderate",
  priceClass: "standard",
  fees: [],
  departureDay: "tuesday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 60, note: "past Chobhar Gorge" },
  stops: [HATTIBAN, CHAMPADEVI, PHARPING],
  high: 1,
  walkHours: [4.5, 5],
  dayTitle: `Drive to ${at(HATTIBAN)}, Hike to ${at(CHAMPADEVI)} and Down to ${at(PHARPING)}`,
  paras: [
    "After breakfast you drive south-west out of the city, past Chobhar Gorge, to <strong>Hattiban (1,780 m)</strong>, a forested ridge above the Pharping road, about 45 minutes. The trail starts here and climbs west into the woods.",
    "The path follows the ridge up through forest of pine, oak and rhododendron, with gaps in the trees giving views back over the southern valley and the Bagmati gorge. The climb is steady, with a few steep pitches, and the forest gives shade most of the way. In spring the rhododendrons flower red and pink along the upper ridge.",
    "After about two and a half hours you reach the summit of <strong>Champadevi (2,278 m)</strong>, where a shrine to the goddess Champadevi stands among prayer flags and offerings. On a clear day the view runs across the Himalaya from the Annapurnas and Manaslu to Langtang and the peaks beyond, with the whole Kathmandu Valley spread out to the north. You eat a packed lunch at the top.",
    "The descent follows the ridge south-west and then drops steadily through forest and terraced farmland, with the Pharping valley opening below, to <strong>Pharping (1,550 m)</strong>, a Newar town on the southern rim ringed by Tibetan monasteries. There is time to look into a monastery or the Asura Cave, where Guru Rinpoche meditated, before your vehicle drives you back past Chobhar Gorge to your hotel, about an hour.",
  ],
  schedule: [
    ["7:30 am", "Pick-up from your hotel for the drive to Hattiban."],
    ["8:15 am", "Start the climb along the forested ridge."],
    ["10:45 am", "Champadevi summit and the goddess's shrine."],
    ["11:30 am", "Packed lunch with the view."],
    ["12:15 pm", "Descend through forest and farmland to Pharping."],
    ["2:15 pm", "A monastery or the Asura Cave in Pharping, then drive back."],
    ["3:30 pm", "Back at your hotel."],
  ],
  overview: [
    "The Champadevi Hill Day Hike climbs to the summit of Champadevi (2,278 m), one of the high points of the hills that ring the south-west of the Kathmandu Valley, where a shrine to the goddess Champadevi stands among prayer flags with the Himalaya on the northern skyline. It climbs a forested ridge from Hattiban above the Pharping road and descends the far side of the hill to Pharping, the town of monasteries on the southern rim.",
    "With about 500 m of climbing on forest paths and a descent of about 700 m, it is a satisfying full day for regular walkers, with shade nearly all the way and rhododendrons in flower in spring. Because it crosses the hill rather than going up and down the same way, you see both sides of the ridge.",
  ],
  highlights: [
    ["Champadevi Summit", "The 2,278 m top of the south-western rim, with the goddess's shrine among prayer flags."],
    ["Himalayan Panorama", "From the Annapurnas and Manaslu to Langtang on clear days, with the whole valley below."],
    ["Forest Ridge Walk", "Pine, oak and rhododendron forest all the way up, red with flowers in spring."],
    ["Over the Hill", "Up from Hattiban and down the other side — no retracing your steps."],
    ["Pharping", "Finish in the town of Tibetan monasteries and the caves of Guru Rinpoche."],
  ],
  trail:
    "Forest paths along the ridge, steady with a few steep sections on the way up, and a long descent on earth and stone paths through forest and farmland to Pharping. Shaded for most of the day. The descent can be slippery after rain.",
  season:
    "October to April is best. October to December gives the clearest view from the summit; March and April the rhododendrons in flower. In the monsoon the forest trail is muddy and the view usually hidden.",
  faqs: [
    {
      question: "Can we continue along the ridge to Chandragiri?",
      answer: "Yes — the ridge continues west from Champadevi to Chandragiri, a long but beautiful day of seven to eight hours for strong walkers, coming down by cable car. Ask us to plan it.",
    },
    {
      question: "Is there water or food on the trail?",
      answer: "There are no shops between Hattiban and the outskirts of Pharping, so the packed lunch and water are carried from the start. Your guide carries extra water and fruit.",
    },
  ],
  heroImage: P.cdHiker.id,
  gallery: [
    g(P.cdHiker, "Looking out over the forested hills on the way up to Champadevi."),
    g(P.cdShrine, "The stone shrine at the top of Champadevi, hung with offerings left by pilgrims."),
    g(P.cdDeity, "A painted stone deity at the Champadevi temple, decorated with fresh flowers and cloth."),
    g(P.cdSign, "A Department of Tourism signpost on the Champadevi trails."),
    g(P.cdForest, "The forest trail to Champadevi, climbing through oak and rhododendron above the valley."),
    g(P.rimTown, C.rimTown),
  ],
  similar: ["chandragiri-hill-day-hike", "pharping-village-and-dakshinkali-day-hike", "chandragiri-to-chitlang-day-hike", "phulchoki-hill-day-hike"],
  meta: {
    title: "Champadevi Hill Day Hike from Kathmandu | Big Sky Treks",
    description: "Climb the forested ridge from Hattiban to Champadevi (2,278 m), with its shrine and Himalayan view, and descend to Pharping. A guided day hike.",
    keywords: ["Champadevi hike", "Champadevi hill hike", "Champa Devi day hike", "Champadevi hiking from Kathmandu", "Hattiban Champadevi"],
  },
};

export const chandragiri: DayHike = {
  title: "Chandragiri Hill Day Hike",
  slug: "chandragiri-hill-day-hike",
  difficulty: "challenging",
  priceClass: "standard",
  fees: [CABLE_CAR_ONE_WAY],
  departureDay: "wednesday",
  driveOut: { minutes: 40 },
  driveBack: { minutes: 40, note: "from the cable car base station", from: "the cable car base station at Thankot" },
  stops: [CHANDRAGIRI_BASE, CHANDRAGIRI],
  high: 1,
  walkHours: [3, 3.5],
  transport: "The descent from Chandragiri is by cable car, with the ticket included.",
  dayTitle: `Drive to ${at(CHANDRAGIRI_BASE)}, Hike Up to ${at(CHANDRAGIRI)} and Ride the Cable Car Down`,
  paras: [
    "After breakfast you drive west across the city to Thankot, at the western exit of the Kathmandu Valley, about 40 minutes. The hike starts beside the base station of the Chandragiri cable car, where you can see the cabins rising steeply over the forest towards the summit — which is where you are walking.",
    "The trail climbs straight up the forested face of the hill, gaining about 1,000 m in three hours on earth paths and stone steps through pine, oak and rhododendron. It is steep and sustained, with the city falling away below and the cable car gliding silently overhead, but the forest gives shade and there are good places to rest.",
    "At the top, <strong>Chandragiri (2,551 m)</strong>, the Bhaleshwor Mahadev temple of Shiva stands on the summit beside the upper cable car station and a viewing platform. In the mid-eighteenth century, the story goes, Prithvi Narayan Shah of Gorkha first looked down on the Kathmandu Valley from this hill and resolved to conquer it — which he did, uniting Nepal. On a clear day the view runs along the Himalaya from the Annapurnas past Manaslu, the Ganesh Himal and Langtang to the peaks east of Kathmandu. Lunch is at the restaurant on the summit.",
    "Instead of walking down, you ride the cable car — about ten minutes, 2.4 km down over the forest you have just climbed — and your vehicle drives you back from Thankot to your hotel in the early afternoon.",
  ],
  schedule: [
    ["7:30 am", "Pick-up from your hotel for the drive to Thankot."],
    ["8:15 am", "Start the climb from beside the cable car base station."],
    ["10:00 am", "Rest stop in the forest halfway up."],
    ["11:30 am", "Chandragiri summit: the Bhaleshwor Mahadev temple and the view."],
    ["12:30 pm", "Lunch at the summit restaurant."],
    ["1:30 pm", "Cable car down to Thankot."],
    ["2:30 pm", "Back at your hotel."],
  ],
  overview: [
    "The Chandragiri Hill Day Hike climbs the forested face of Chandragiri (2,551 m), the high point of the western rim of the Kathmandu Valley, and rides the cable car back down. From the summit, with its temple of Bhaleshwor Mahadev, the Himalaya stretches from the Annapurnas to Langtang and beyond, and the whole valley lies below — the view that is said to have inspired Prithvi Narayan Shah to unite Nepal.",
    "It is short but steep: about 1,000 m of climbing in three hours, so it is hard work and good training for a trek, but the cable car spares your knees on the way down. It suits fit walkers who want a big view and a proper climb in half a day.",
  ],
  highlights: [
    ["Chandragiri Summit", "The 2,551 m top of the western rim, with the Bhaleshwor Mahadev temple and a viewing platform."],
    ["A Proper Climb", "About 1,000 m of ascent through forest in three hours — a serious workout and good trek training."],
    ["Himalayan Panorama", "From the Annapurnas past Manaslu and the Ganesh Himal to Langtang on clear days."],
    ["Prithvi Narayan Shah's View", "The hill where the king of Gorkha is said to have resolved to conquer the valley."],
    ["Cable Car Down", "A ten-minute ride down over the forest, ticket included, instead of the long descent."],
  ],
  trail:
    "A steep, sustained climb on earth paths and stone steps up the forested north-east face of the hill, with a few loose sections. It is shaded most of the way. There is no water on the trail, so bring at least two litres.",
  season:
    "October to March is best for the views and for climbing in cool air; December and January are cold at the summit in the morning. In spring the view is hazier and the climb warm. In the monsoon the trail is slippery, and if it is unsafe we ride the cable car up and walk a forest loop at the top instead.",
  faqs: [
    {
      question: "Is the cable car running?",
      answer: "Yes. The Chandragiri cable car was damaged during the unrest of September 2025 and reopened in November 2025 after repairs and safety checks by its Austrian manufacturer. It sometimes stops in high wind, in which case we walk down by the forest trail.",
    },
    {
      question: "Can I take the cable car up and walk down instead?",
      answer: "Yes — that is easier on the lungs but harder on the knees. Or ride both ways and spend longer at the top. Tell us when you book.",
    },
  ],
  heroImage: P.rimTown.id,
  gallery: [
    g(P.rimTown, C.rimTown),
    g(P.valleyCity, "Kathmandu spread across the valley floor, as seen from the hills of the western rim."),
    g(P.hilltopFlags, C.hilltopFlags),
    g(P.cdForest, C.cdForest),
    g(P.shrineMan, C.shrineMan),
  ],
  similar: ["chandragiri-to-chitlang-day-hike", "champadevi-hill-day-hike", "nagarjun-jamacho-gumba-day-hike", "phulchoki-hill-day-hike"],
  meta: {
    title: "Chandragiri Hill Day Hike with Cable Car Return | Big Sky Treks",
    description: "Hike up Chandragiri (2,551 m) through the forest to the Bhaleshwor Mahadev temple and its Himalayan view, and ride the cable car down. Guided day hike.",
    keywords: ["Chandragiri hike", "Chandragiri hill hike", "Chandragiri hiking", "Chandragiri cable car", "Chandragiri day trip"],
  },
};

export const chandragiriChitlang: DayHike = {
  title: "Chandragiri to Chitlang Day Hike",
  slug: "chandragiri-to-chitlang-day-hike",
  difficulty: "moderate",
  priceClass: "long",
  fees: [CABLE_CAR_ONE_WAY],
  departureDay: "saturday",
  driveOut: { minutes: 40, note: "to the cable car at Thankot, then about ten minutes up by cable car", to: "the cable car station at Thankot" },
  driveBack: { minutes: 90, note: "on the hill road via Thankot" },
  stops: [CHANDRAGIRI, CHITLANG],
  high: 0,
  walkHours: [2.5, 3],
  transport: "You ride the cable car from Thankot to the summit of Chandragiri; the ticket is included.",
  dayTitle: `Drive to Thankot, Cable Car to ${at(CHANDRAGIRI)}, Hike Down to ${at(CHITLANG)} and Drive Back`,
  paras: [
    "After breakfast you drive west across the city to the cable car station at Thankot, about 40 minutes, and ride up over the forest to the summit of <strong>Chandragiri (2,551 m)</strong>, about ten minutes. At the top, beside the temple of Bhaleshwor Mahadev, the Himalaya runs along the northern horizon from the Annapurnas to Langtang on clear mornings, with the whole valley spread out below.",
    "The walk begins on the far side of the hill. A trail drops south-west from the summit through oak and rhododendron forest towards the Chitlang valley, following the line of the old route into Kathmandu: until the Tribhuvan Rajpath road was built in the 1950s, travellers and porters coming up from the plains walked over this ridge — even the first cars to reach Kathmandu were carried over it on porters' shoulders.",
    "The forest gives way to farmland, and after about two and a half hours of steady descent you reach <strong>Chitlang (1,760 m)</strong>, a broad, peaceful valley of farms, small villages and homestays. Lunch is in the village, and afterwards there is time to taste the goat cheese for which Chitlang is known, walk among the fields and see a way of life that the road has only recently reached.",
    "In the afternoon your vehicle drives you back over the hills to Thankot and into Kathmandu, about an hour and a half.",
  ],
  schedule: [
    ["7:45 am", "Pick-up from your hotel for the drive to Thankot."],
    ["8:30 am", "Cable car up to Chandragiri; the temple and the morning view."],
    ["9:30 am", "Start the descent through the forest to Chitlang."],
    ["12:00 pm", "Arrive in Chitlang; lunch in the village."],
    ["1:00 pm", "Goat cheese tasting and a walk through the farms."],
    ["2:15 pm", "Drive back to Kathmandu."],
    ["3:45 pm", "Back at your hotel."],
  ],
  overview: [
    "The Chandragiri to Chitlang Day Hike rides the cable car to the summit of Chandragiri (2,551 m) for the view over the Himalaya and the Kathmandu Valley, then walks down the far side of the hill to Chitlang, a quiet farming valley on the old porters' route into Kathmandu. It is a walk through history as well as forest: before the first road was built, everyone who came to Kathmandu from the plains came this way on foot.",
    "With the climb done by cable car and about three hours of downhill walking, it is a gentle day for anyone reasonably fit, and it ends in a village known for its goat cheese and homestays, a world away from the city though only an hour and a half's drive from it.",
  ],
  highlights: [
    ["Chandragiri by Cable Car", "Ride up to the 2,551 m summit and the temple of Bhaleshwor Mahadev, ticket included."],
    ["Summit Panorama", "The Himalaya from the Annapurnas to Langtang, with the whole valley below."],
    ["The Old Route to Kathmandu", "Walk down the line of the old porters' trail, over which the first cars were carried into the valley."],
    ["Chitlang Valley", "A peaceful valley of farms and villages beyond the rim of the city."],
    ["Goat Cheese", "A taste of the cheese for which Chitlang's farms are known."],
  ],
  trail:
    "A long, steady descent on forest paths and stone steps, then farm tracks into Chitlang. There is almost no climbing, but the descent is hard on the knees, so walking poles help. The forest gives shade for the first half.",
  season:
    "October to March for the clearest summit view and pleasant walking. Spring is good for the rhododendrons in the forest below the summit. In the monsoon the descent is slippery and the road back from Chitlang slow.",
  faqs: [
    {
      question: "Can we stay overnight in Chitlang?",
      answer: "Yes — Chitlang has homestays and small resorts, and a night there lets you walk on to the Kulekhani reservoir or explore the valley the next day. Ask us for a two-day version.",
    },
    {
      question: "What if the cable car is not running?",
      answer: "It occasionally stops in high wind or for maintenance. If so, we drive you round to Chitlang and walk a loop up into the forest instead, or move the hike to another day.",
    },
  ],
  heroImage: P.hillTrail.id,
  gallery: [
    g(P.hillTrail, C.hillTrail),
    g(P.terraces, "Terraced farms and houses, like the fields of the Chitlang valley."),
    g(P.valleyCity, "Kathmandu spread across the valley floor, as seen from the summit of Chandragiri."),
    g(P.rhododendronForest, C.rhododendronForest),
  ],
  similar: ["chandragiri-hill-day-hike", "champadevi-hill-day-hike", "pharping-village-and-dakshinkali-day-hike", "panauti-to-balthali-village-day-hike"],
  meta: {
    title: "Chandragiri to Chitlang Day Hike | Big Sky Treks",
    description: "Ride the cable car up Chandragiri, then hike down the old porters' trail through the forest to the farming valley of Chitlang. A guided day trip.",
    keywords: ["Chandragiri to Chitlang hike", "Chitlang hike", "Chitlang day trip", "Chandragiri Chitlang hiking", "Chitlang village"],
  },
};

export const kakaniSuryachaur: DayHike = {
  title: "Kakani to Suryachaur Day Hike",
  slug: "kakani-to-suryachaur-day-hike",
  difficulty: "moderate",
  priceClass: "standard",
  fees: [PARK_FEE],
  departureDay: "friday",
  driveOut: { minutes: 60, note: "on the Trishuli road" },
  driveBack: { minutes: 60, note: "via Jhor and Tokha" },
  stops: [KAKANI, SURYACHAUR],
  untraced: { km: 10, ascentM: 350, descentM: 420 },
  high: 0,
  walkHours: [4, 5],
  dayTitle: `Drive to ${at(KAKANI)}, Hike the Ridge to ${at(SURYACHAUR)} and Drive Back`,
  paras: [
    "After breakfast you drive north-west out of the valley on the road to Trishuli, climbing in long bends over the rim to <strong>Kakani (2,050 m)</strong>, about an hour. Kakani looks north over the deep Trishuli valley to the Himalaya, and the morning view is one of the best from the valley rim: the Ganesh Himal close and huge, Langtang to its right and Manaslu to its left, with farms and strawberry fields on the slopes below.",
    "The trail heads east along the ridge into the forest of Shivapuri Nagarjun National Park. For most of the day you walk along or just below the crest, through oak, rhododendron and pine, with the valley on your right and the mountains on your left whenever the trees open. It is a quiet trail with few other walkers, and the ups and downs are short.",
    "Lunch is a packed meal at a clearing on the ridge with the mountains in view. In the early afternoon you reach <strong>Suryachaur (1,975 m)</strong>, a broad grassy meadow on the northern rim that is used as a paragliding launch — on a good day you may see paragliders take off over the valley. The view from the meadow takes in the Langtang range, the Jugal Himal and the hills of Nuwakot below.",
    "Your vehicle meets you at Suryachaur for the drive down through Jhor and Tokha to your hotel, about an hour.",
  ],
  schedule: [
    ["7:30 am", "Pick-up from your hotel for the drive to Kakani."],
    ["8:30 am", "The morning Himalayan view from Kakani."],
    ["9:00 am", "Start walking east along the forested ridge."],
    ["11:30 am", "Packed lunch at a clearing on the ridge."],
    ["1:30 pm", "Arrive at the Suryachaur meadow."],
    ["2:15 pm", "Drive back via Jhor and Tokha."],
    ["3:15 pm", "Back at your hotel."],
  ],
  overview: [
    "The Kakani to Suryachaur Day Hike follows the forested crest of the northern rim of the Kathmandu Valley from Kakani, with its close-up view of the Ganesh Himal, to Suryachaur, an open meadow and paragliding launch facing the Langtang range. It is a ridge walk in the national park, with the valley on one side and the Himalaya on the other, and few other people on the trail.",
    "The walk is four to five hours on forest paths with only short climbs, so it suits most regular walkers. It is quieter than the hikes on the southern and eastern rims and, on a clear day, gives some of the closest mountain views you can get without leaving the valley.",
  ],
  highlights: [
    ["Kakani's Mountain View", "The Ganesh Himal close and huge across the Trishuli valley, with Langtang and Manaslu on either side."],
    ["A Quiet Ridge Walk", "Hours along the forested crest of the northern rim, with few other walkers."],
    ["Oak and Rhododendron Forest", "The national park's forest, red with rhododendrons in spring."],
    ["Suryachaur Meadow", "A grassy hilltop and paragliding launch facing the Langtang range and the Jugal Himal."],
    ["Strawberry Country", "Kakani's farms are known for strawberries, in season from winter into spring."],
  ],
  trail:
    "Forest paths along the ridge with short ups and downs, mostly shaded, ending on the open meadow at Suryachaur. Several paths cross the ridge, so it is easy to go wrong without a guide. The trail is not fully mapped on OpenStreetMap, so the map shows an estimated line between Kakani and Suryachaur.",
  season:
    "October to February has the clearest mountain views from both ends of the ridge, and strawberry season at Kakani runs from about January to April. March and April bring the rhododendrons out but more haze. The monsoon makes the forest paths muddy and the mountains usually invisible.",
  faqs: [
    {
      question: "Can we paraglide from Suryachaur?",
      answer: "Paragliding at Suryachaur is run by local operators on suitable days, mostly in the dry season. We can try to arrange a tandem flight for you, but it depends on the weather and is not included in the price.",
    },
    {
      question: "How clear is the view from Kakani?",
      answer: "From October to February, mornings are usually clear and the Ganesh Himal looks close enough to touch. Clouds tend to build by midday, which is why we start the walk from Kakani rather than finish there.",
    },
  ],
  heroImage: P.langtangPeaks.id,
  gallery: [
    g(P.langtangPeaks, C.langtangPeaks),
    g(P.hillTrail, C.hillTrail),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.terraces, C.terraces),
  ],
  similar: ["kakani-village-and-himalayan-viewpoint-day-hike", "nagarjun-jamacho-gumba-day-hike", "shivapuri-peak-day-hike", "sundarijal-to-chisapani-day-hike"],
  meta: {
    title: "Kakani to Suryachaur Day Hike from Kathmandu | Big Sky Treks",
    description: "Walk the forested northern rim from Kakani, facing the Ganesh Himal, to the Suryachaur meadow and its Langtang view. A quiet guided ridge hike.",
    keywords: ["Kakani to Suryachaur hike", "Kakani hike", "Suryachaur hike", "Kakani Suryachaur hiking", "Suryachaur paragliding"],
  },
};

export const kakaniVillage: DayHike = {
  title: "Kakani Village and Himalayan Viewpoint Day Hike",
  slug: "kakani-village-and-himalayan-viewpoint-day-hike",
  difficulty: "easy",
  priceClass: "standard",
  fees: [],
  departureDay: "thursday",
  driveOut: { minutes: 60, note: "on the Trishuli road" },
  driveBack: { minutes: 60 },
  stops: [KAKANI, KAKANI_VILLAGE, KAKANI],
  high: 0,
  walkHours: [2.5, 3],
  dayTitle: `Drive to ${at(KAKANI)}, Hike Down to ${at(KAKANI_VILLAGE)} and Back to the Viewpoint`,
  paras: [
    "After an early breakfast you drive north-west out of the valley on the road to Trishuli, climbing over the rim to <strong>Kakani (2,050 m)</strong>, about an hour. The viewpoint on the ridge faces north across the deep Trishuli valley to one of the closest mountain views near Kathmandu: the Ganesh Himal filling the skyline, with Langtang Lirung to its right and Manaslu to its left, and on the clearest mornings the Annapurnas far to the west. Your guide names the peaks over tea while the light is best.",
    "The walk drops west from the viewpoint along the ridge and down through forest and farmland to <strong>Kakani Village (1,845 m)</strong>, a farming settlement of scattered houses among terraces, vegetable gardens and the strawberry fields for which Kakani is known. Depending on the season you may see strawberries being picked from January to April, or rice and millet being harvested in autumn, and there is time to talk with the farming families on the way.",
    "After a break in the village you climb gently back up through the fields and forest to the Kakani ridge for lunch at a restaurant with the mountain view, by which time the light has moved round to the east side of the peaks.",
    "In the early afternoon your vehicle drives you back over the rim and down into Kathmandu, about an hour.",
  ],
  schedule: [
    ["7:30 am", "Pick-up from your hotel for the drive to Kakani."],
    ["8:30 am", "Tea at the Kakani viewpoint, with the Ganesh Himal in front of you."],
    ["9:15 am", "Walk down through forest and farmland to Kakani Village."],
    ["10:30 am", "Time in the village and the strawberry fields."],
    ["11:15 am", "Walk back up to the ridge."],
    ["12:15 pm", "Lunch with the mountain view."],
    ["1:15 pm", "Drive back to Kathmandu."],
    ["2:15 pm", "Back at your hotel."],
  ],
  overview: [
    "The Kakani Village and Himalayan Viewpoint Day Hike takes you over the north-western rim of the Kathmandu Valley to Kakani, where the Ganesh Himal, Langtang and Manaslu rise across the Trishuli valley in one of the closest mountain views near the city. After the morning view from the ridge you walk down through forest and farmland to Kakani's village and strawberry fields, then climb back to the ridge for lunch with the mountains.",
    "With under three hours on foot and only a gentle climb back, it is one of the easiest hikes with a true Himalayan view near Kathmandu — good for families, older walkers and anyone short of time who still wants to see the mountains.",
  ],
  highlights: [
    ["A Close Mountain View", "The Ganesh Himal fills the skyline across the Trishuli valley, with Langtang and Manaslu on either side."],
    ["Morning Tea at the Viewpoint", "Your guide names the peaks while the morning light is on them."],
    ["Kakani Village", "Farmhouses, terraces and vegetable gardens on the slopes below the ridge."],
    ["Strawberry Fields", "Kakani is known for its strawberries, picked from about January to April."],
    ["An Easy Day", "Under three hours of gentle walking, with lunch back on the ridge facing the mountains."],
  ],
  trail:
    "Forest paths and farm tracks, with a gentle descent from the ridge to the village and an equally gentle climb back. A few short stretches follow the village road. Easy to walk, with shade in the forest and open farmland below.",
  season:
    "October to February is the time for the clearest view of the Ganesh Himal, and strawberry season runs from about January to April. The mountains are often hazy in spring and hidden by cloud in the monsoon, but the village walk is pleasant all year.",
  faqs: [
    {
      question: "Which mountains can I see from Kakani?",
      answer: "The Ganesh Himal is right in front of you, with Langtang Lirung to the right and Manaslu to the left. On the clearest mornings you can see as far as the Annapurnas in the west. Your guide will point out each peak.",
    },
    {
      question: "Can we pick strawberries?",
      answer: "In season, from about January to April, some farms let visitors pick and buy strawberries. Your guide will take you to one if the fruit is ripe.",
    },
  ],
  heroImage: P.langtangPeaks.id,
  gallery: [
    g(P.langtangPeaks, C.langtangPeaks),
    g(P.terraces, "Terraced farms and houses on the slopes, like those below the Kakani ridge."),
    g(P.hillTrail, C.hillTrail),
    g(P.rhododendronFamily, C.rhododendronFamily),
  ],
  similar: ["kakani-to-suryachaur-day-hike", "nagarjun-jamacho-gumba-day-hike", "white-gumba-seto-gumba-day-hike", "nagi-gompa-day-hike"],
  meta: {
    title: "Kakani Village and Himalayan Viewpoint Day Hike | Big Sky Treks",
    description: "Face the Ganesh Himal, Langtang and Manaslu from the Kakani viewpoint, then walk down to Kakani's village and strawberry fields. An easy day hike.",
    keywords: ["Kakani hike", "Kakani village", "Kakani viewpoint", "Kakani day trip", "Kakani Himalayan view"],
  },
};

export const setoGumba: DayHike = {
  title: "White Gumba (Seto Gumba) Day Hike",
  slug: "white-gumba-seto-gumba-day-hike",
  difficulty: "easy",
  priceClass: "short",
  fees: [],
  departureDay: "sunday",
  driveOut: { minutes: 30 },
  driveBack: { minutes: 25 },
  stops: [BATASE_DANDA, SETO_GUMBA, ICHANGU_NARAYAN, HALCHOK],
  high: 1,
  walkHours: [2.5, 3],
  dayTitle: `Drive to ${at(BATASE_DANDA)}, Hike via ${at(SETO_GUMBA)} and ${at(ICHANGU_NARAYAN)} to ${at(HALCHOK)}`,
  paras: [
    "After breakfast a half-hour drive west past Swayambhu brings you up to Ramkot and <strong>Batase Danda (1,500 m)</strong>, the 'windy ridge', on the western rim of the valley. From here you look back over the whole of Kathmandu, with Swayambhu's stupa on its hill in the foreground and the Nagarjun forest rising to the north.",
    "A short walk along the ridge and through the trees brings you to <strong>Seto Gumba (1,570 m)</strong>, the White Monastery, whose gleaming white buildings you can see from much of the city. Its proper name is Druk Amitabha Mountain. It is a nunnery of the Drukpa order of Tibetan Buddhism, famous around the world as the home of the 'kung fu nuns', who practise martial arts alongside meditation. When the nunnery is open to visitors you can walk through its terraced gardens, see the great statue of Amitabha Buddha in the main temple and take in the view from its courtyards.",
    "From the nunnery the trail drops north-east into a quiet side valley of farms to <strong>Ichangu Narayan (1,465 m)</strong>, one of the four ancient temples of Vishnu that guard the Kathmandu Valley, set in a peaceful village square. The path then climbs gently over the hill to <strong>Halchok (1,495 m)</strong> and down to the edge of the city near Swayambhu.",
    "Lunch is at a café near Swayambhu or back in Thamel, and you are at your hotel in the early afternoon.",
  ],
  schedule: [
    ["8:30 am", "Pick-up from your hotel for the drive to Ramkot."],
    ["9:00 am", "The view over the valley from Batase Danda."],
    ["9:30 am", "Seto Gumba: the gardens, the temple and the courtyards."],
    ["11:00 am", "Walk down to Ichangu Narayan."],
    ["11:45 am", "Over the hill via Halchok towards Swayambhu."],
    ["12:30 pm", "Lunch near Swayambhu."],
    ["1:30 pm", "Back at your hotel."],
  ],
  overview: [
    "The White Gumba (Seto Gumba) Day Hike is a short, easy walk on the hills just west of Kathmandu to the White Monastery — Druk Amitabha Mountain, the gleaming nunnery of the Drukpa 'kung fu nuns'. You start with a view over the whole city from the windy ridge of Batase Danda, visit the nunnery and its gardens, and walk on through a quiet farming valley to the ancient Vishnu temple of Ichangu Narayan.",
    "The nunnery opens its gates to the public only one day a week — Sundays at present, though the day has changed over the years and it has also closed for long periods for repairs — so this group hike runs on Sundays and we check with the nunnery beforehand. On other days the walk is just as pleasant, with the monastery seen from its gate.",
  ],
  highlights: [
    ["Seto Gumba", "The White Monastery, Druk Amitabha Mountain, home of the Drukpa 'kung fu nuns'."],
    ["View Over Kathmandu", "The whole city from Batase Danda, with Swayambhu on its hill below."],
    ["Amitabha Buddha", "The great statue in the nunnery's main temple, when it is open to visitors."],
    ["Ichangu Narayan", "One of the four ancient temples of Vishnu that guard the valley, in a quiet village square."],
    ["Short and Easy", "About three hours of gentle walking, back at your hotel by early afternoon."],
  ],
  trail:
    "Ridge paths, village lanes and farm trails, with a short descent to Ichangu Narayan and a gentle climb over the hill to Halchok. Easy walking with little shade, so bring a hat.",
  season:
    "Good all year. October to March is the most comfortable, with clear views over the city; in the monsoon the walk is short enough to fit between showers.",
  faqs: [
    {
      question: "When is Seto Gumba open to visitors?",
      answer: "The nunnery opens to the public only one day a week — Sundays at the time of writing — and it has closed for long periods in the past, including after the 2015 earthquake. We confirm with the nunnery before every Sunday departure. On other days the hike still runs, and you see the monastery from its gate and the viewpoint beside it.",
    },
    {
      question: "Can we see the kung fu nuns training?",
      answer: "Their training is not a public performance, and visitors rarely see it. You may meet nuns in the gardens; please ask before taking their photographs.",
    },
  ],
  heroImage: P.whiteStupa.id,
  gallery: [
    g(P.whiteStupa, C.whiteStupa),
    g(P.valleyCity, "Kathmandu spread across the valley floor, as it looks from Batase Danda."),
    g(P.flagsHillside, C.flagsHillside),
    g(P.brickTemple, C.brickTemple),
  ],
  similar: ["nagarjun-jamacho-gumba-day-hike", "kopan-monastery-day-hike", "nagi-gompa-day-hike", "pharping-village-and-dakshinkali-day-hike"],
  meta: {
    title: "White Gumba (Seto Gumba) Day Hike from Kathmandu | Big Sky Treks",
    description: "An easy hike to Seto Gumba, the White Monastery of the Drukpa 'kung fu nuns', with a view over Kathmandu and the ancient Ichangu Narayan temple.",
    keywords: ["Seto Gumba hike", "White Gumba hike", "White Monastery Kathmandu", "Druk Amitabha Mountain", "Seto Gumba Kathmandu"],
  },
};

export const pharpingDakshinkali: DayHike = {
  title: "Pharping Village and Dakshinkali Day Hike",
  slug: "pharping-village-and-dakshinkali-day-hike",
  difficulty: "easy",
  priceClass: "short",
  fees: [],
  departureDay: "saturday",
  driveOut: { minutes: 60, note: "past Chobhar Gorge" },
  driveBack: { minutes: 60 },
  stops: [PHARPING, YANGLESHO, DAKSHINKALI, PHARPING_RESERVOIR, PHARPING],
  high: 0,
  walkHours: [3, 3.5],
  dayTitle: `Drive to ${at(PHARPING)}, Walk via ${at(YANGLESHO)} to ${at(DAKSHINKALI)} and Back via the Pharping Reservoir`,
  paras: [
    "After breakfast you drive south out of the city along the Bagmati, past Chobhar Gorge — which, in the valley's founding legend, the bodhisattva Manjushri cut with his sword to drain the lake that once filled it — to <strong>Pharping (1,550 m)</strong>, about an hour. This Newar town on the southern rim is one of the holiest places in the valley for Tibetan Buddhists, ringed by monasteries and the caves of Guru Rinpoche.",
    "Your guide leads you up through the town to the Asura Cave, where Guru Rinpoche — Padmasambhava, who took Buddhism to Tibet — meditated, and where pilgrims touch the handprint he is said to have left in the rock. Below it lies <strong>Yanglesho (1,550 m)</strong>, the cave where he is said to have attained enlightenment, beside the Shesh Narayan temple of Vishnu with its spring-fed ponds and stone carvings, a place sacred to Hindus and Buddhists alike.",
    "From Shesh Narayan a forest trail drops to <strong>Dakshinkali (1,480 m)</strong>, the temple of the goddess Kali in a wooded gorge where two streams meet. It is the most important place of animal sacrifice in the valley: on Saturdays and Tuesdays families bring chickens and goats to offer to the goddess, and the atmosphere is intense, colourful and not for everyone. Visitors watch from the steps above the shrine. After lunch near the temple you walk back through farmland to the reservoir of the Pharping hydropower station, the first in Nepal, built in 1911, and up to Pharping.",
    "Your vehicle drives you back to Kathmandu in the early afternoon, about an hour.",
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel for the drive past Chobhar Gorge to Pharping."],
    ["9:00 am", "The Asura Cave and Pharping's monasteries."],
    ["10:00 am", "Yanglesho Cave and the Shesh Narayan temple."],
    ["10:45 am", "Forest trail down to Dakshinkali."],
    ["11:45 am", "Lunch near the temple."],
    ["12:45 pm", "Walk back via the Pharping reservoir."],
    ["1:45 pm", "Drive back to Kathmandu."],
    ["2:45 pm", "Back at your hotel."],
  ],
  overview: [
    "The Pharping Village and Dakshinkali Day Hike explores the most sacred corner of the Kathmandu Valley's southern rim on foot. In Pharping you visit the caves where Guru Rinpoche, who took Buddhism to Tibet, meditated and is said to have attained enlightenment, and the spring-fed ponds of the Shesh Narayan temple; then a forest trail leads down to Dakshinkali, the temple of the goddess Kali where the valley's great animal sacrifices are made.",
    "It is an easy half-day of walking between sacred sites — about three hours on foot — with a lot to see and absorb. The group hike runs on Saturdays, the main day of sacrifice at Dakshinkali. If you would rather not see the sacrifices, book a private hike on another day of the week, when the temple is quiet.",
  ],
  highlights: [
    ["Guru Rinpoche's Caves", "The Asura and Yanglesho caves, among the holiest places in Nepal for Tibetan Buddhists."],
    ["Shesh Narayan", "A temple of Vishnu with spring-fed ponds and stone carvings, sacred to Hindus and Buddhists alike."],
    ["Dakshinkali", "The temple of Kali in a wooded gorge, the valley's most important place of sacrifice."],
    ["Pharping's Monasteries", "A Newar town ringed by Tibetan monasteries on the southern rim."],
    ["Nepal's First Power Station", "The reservoir of the Pharping hydropower station, built in 1911."],
  ],
  trail:
    "Village lanes and steps in Pharping, a short forest trail down to Dakshinkali and farm paths back via the reservoir. Easy walking with a few steep steps, shaded in the forest and open in the fields.",
  season:
    "Good all year. Dakshinkali is busiest on Saturdays and Tuesdays, and especially during the Dashain festival in autumn, when the queues of worshippers stretch up the hill. Tibetan festivals and full-moon days bring pilgrims to Pharping's caves.",
  faqs: [
    {
      question: "Will I see animal sacrifices at Dakshinkali?",
      answer: "On Saturdays and Tuesdays, almost certainly. Visitors watch from the steps above the shrine and only Hindus enter the inner enclosure. If you would rather not see them, book a private hike on another day, when the temple is quiet.",
    },
    {
      question: "Can we visit inside the caves and monasteries?",
      answer: "Yes. Take off your shoes, walk clockwise and keep your voice low. The Asura Cave is small and low, so you may need to stoop. Your guide will tell you where photographs are welcome.",
    },
  ],
  heroImage: P.flagsHillside.id,
  gallery: [
    g(P.flagsHillside, C.flagsHillside),
    g(P.shrineMan, C.shrineMan),
    g(P.whiteStupa, C.whiteStupa),
    g(P.cdDeity, "A painted stone deity with flower offerings, like the shrines of the southern rim."),
  ],
  similar: ["champadevi-hill-day-hike", "chandragiri-hill-day-hike", "white-gumba-seto-gumba-day-hike", "kopan-monastery-day-hike"],
  meta: {
    title: "Pharping and Dakshinkali Day Hike from Kathmandu | Big Sky Treks",
    description: "Walk between the caves of Guru Rinpoche at Pharping, the Shesh Narayan temple and Dakshinkali, the valley's temple of Kali. An easy guided half-day.",
    keywords: ["Pharping hike", "Dakshinkali hike", "Pharping Dakshinkali", "Pharping monastery", "Asura cave Pharping"],
  },
};

export const WEST: DayHike[] = [nagarjun, champadevi, chandragiri, kakaniSuryachaur, kakaniVillage, pharpingDakshinkali, chandragiriChitlang, setoGumba];
