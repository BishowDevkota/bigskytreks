/**
 * Days in Kathmandu, Nagarkot, Dhulikhel, Pokhara, the Pokhara hills,
 * Chitwan and Bardiya, shared by the multi-city tours, the holiday packages
 * and the family and educational tours.
 *
 * Chitwan and Bardiya reuse the paragraphs of the jungle safaris on
 * /activities, so a jeep safari reads the same wherever it appears.
 */
import { driveIn as bardiaDriveIn, flyIn as bardiaFlyIn, jeepDay, raftDay, walkDay } from "../jungle-safaris/bardia";
import {
  ARRIVE,
  BIRD_WALK,
  CANOE,
  FROM,
  JEEP_AFTERNOON,
  VILLAGE_EVENING,
  WALK,
  fullJeepDay,
} from "../jungle-safaris/chitwan";
import type { PackageDay, Stop } from "../tour-packages/types";
import {
  AUSTRALIAN_CAMP,
  BARDIYA,
  CHITWAN,
  FARE,
  FEE,
  GUIDE_DAY,
  KATHMANDU,
  NAGARKOT,
  NAMOBUDDHA,
  NATURALIST_DAY,
  POKHARA,
  POKHARA_AIRPORT,
  ROOM,
  SPOT,
  VEH,
} from "./places";
import type { Seg, Tag } from "./types";

export const at = (s: { name: string; elevation: number }) => `${s.name} (${s.elevation.toLocaleString("en-US")} m)`;

export const STAY = {
  kathmandu: "Hotel in Thamel, Kathmandu",
  pokhara: "Hotel in Lakeside, Pokhara",
  nagarkot: "Hotel with a mountain view, Nagarkot",
  namobuddha: "Resort or monastery guest house, Namobuddha",
  chitwan: "Jungle resort in Sauraha, Chitwan",
  bardiya: "Jungle lodge in Thakurdwara, Bardiya",
  australianCamp: "Lodge at Australian Camp",
};

const day = (title: string, ends: Stop, stay: string | null, paras: string[]): PackageDay => ({ title, ends, stay, paras });

// ── Kathmandu ───────────────────────────────────────────────────────────────

const ARRIVAL_WELCOME =
  "Welcome to Nepal. Our representative meets you outside the arrivals hall of <strong>Tribhuvan International Airport</strong> with a name board and drives you to your hotel in Thamel, 20 to 40 minutes away depending on the traffic. Most nationalities can get a tourist visa on arrival; filling in the online arrival form before you fly saves time in the queue, and it helps to carry US dollars in cash for the visa fee.";

const ARRIVAL_BRIEFING =
  "Once you have checked in and freshened up, your tour guide meets you at the hotel to go through the plan for the coming days, check the details we need for flights and permits, and answer your questions. If you land early, the rest of the day is yours. <strong>Thamel</strong>, the old travellers' quarter, is a maze of lanes full of cafés, bookshops and handicraft stalls, and a short walk south brings you to the old market squares of Asan and Indra Chowk.";

export function arriveKathmandu(evening: "dinner" | "aarti" | "kora" = "dinner"): Seg {
  const last = {
    dinner:
      "In the evening we take you to a <strong>welcome dinner</strong> of Nepali food at a traditional restaurant, with a programme of folk music and dance from around the country. It is an easy first evening, and an early night sets you up for the sightseeing tomorrow. Overnight in Kathmandu.",
    aarti:
      "In the late afternoon your guide takes you to <strong>Pashupatinath</strong>, Nepal's holiest Shiva temple, for the <strong>evening aarti</strong> on the banks of the Bagmati: priests wave great brass lamps to the sound of bells, drums and chanting as the light fades, and the steps fill with pilgrims. Dinner is back at the hotel, followed by an early night. Overnight in Kathmandu.",
    kora:
      "In the late afternoon your guide takes you to <strong>Boudhanath</strong>, the great stupa of Kathmandu's Tibetan community, to join the pilgrims on the evening <strong>kora</strong>, the clockwise circuit of the dome, past the prayer wheels and monasteries as the butter lamps are lit. It is the gentlest possible start to a pilgrimage. Dinner is back at the hotel. Overnight in Kathmandu.",
  }[evening];
  const title = {
    dinner: `Arrival in ${at(KATHMANDU)} – Welcome Dinner`,
    aarti: `Arrival in ${at(KATHMANDU)} – Evening Aarti at Pashupatinath`,
    kora: `Arrival in ${at(KATHMANDU)} – Evening Kora at Boudhanath`,
  }[evening];
  return {
    day: day(title, KATHMANDU, STAY.kathmandu, [ARRIVAL_WELCOME, ARRIVAL_BRIEFING, last]),
    cost: { vehicle: VEH.transfer, room: ROOM.kathmandu, perPerson: evening === "dinner" ? 20 : 0, group: evening === "dinner" ? 0 : GUIDE_DAY / 2 },
    tags: evening === "dinner" ? ["ktm", "welcomeDinner"] : evening === "aarti" ? ["ktm", "pashupatiAarti"] : ["ktm", "buddhistKtm"],
  };
}

const SWAYAMBHU =
  "After breakfast your guide and driver collect you for a full day at four of the seven monument zones that make the <strong>Kathmandu Valley</strong> a UNESCO World Heritage Site. It starts on the hill west of the city at <strong>Swayambhunath</strong>, the Monkey Temple, a gilded stupa whose painted eyes look out over the whole valley. Pilgrims climb the long stone stairway and walk clockwise round the dome, turning the prayer wheels, past shrines, monasteries and the monkeys that give the hill its nickname.";

export const ktmSights: Seg = {
  day: day(
    "Kathmandu Sightseeing – Swayambhunath, Kathmandu Durbar Square, Pashupatinath and Boudhanath",
    KATHMANDU,
    STAY.kathmandu,
    [
      SWAYAMBHU,
      "Next is <strong>Kathmandu Durbar Square</strong>, the old royal square, with its tiered pagoda temples, the Hanuman Dhoka palace and the <strong>Kumari Ghar</strong>, home of the living goddess, who sometimes appears at a carved window above the courtyard. In the afternoon you cross the city to <strong>Pashupatinath</strong>, Nepal's holiest Hindu temple, on the banks of the Bagmati. Only Hindus may enter the main temple, but from the terraces across the river you look over the cremation ghats, the sadhus and the shrines while your guide explains the rites.",
      "The day ends at <strong>Boudhanath</strong>, one of the largest stupas in the world and the centre of Tibetan Buddhist life in Nepal. Join the pilgrims on the evening circuit around the dome as the butter lamps are lit, visit one of the monasteries, or watch from a rooftop café as the light fades. Entry fees for all four sites are included. Overnight in Kathmandu.",
    ],
  ),
  cost: { vehicle: VEH.cityDay, group: GUIDE_DAY, perPerson: FEE.ktmDay, room: ROOM.kathmandu },
  tags: ["ktm", "ktmSights"],
};

const PATAN =
  "<strong>Patan</strong>, across the Bagmati from Kathmandu and also called Lalitpur, the City of Beauty, has the most complete of the valley's three royal squares: a row of temples in brick, stone and timber facing the old palace, among them the stone <strong>Krishna Mandir</strong>. The palace now houses the <strong>Patan Museum</strong>, one of the finest in South Asia for its bronzes and the story of Hindu and Buddhist art. A short walk north brings you to the <strong>Golden Temple</strong>, a twelfth-century Buddhist monastery behind a gilded facade, and the five-roofed Kumbheshwar temple.";

const BHAKTAPUR =
  "<strong>Bhaktapur</strong> is the best preserved of the three royal cities, and cars are kept out of its old centre. From Durbar Square, with the 55-Window Palace and the Golden Gate, you walk to <strong>Taumadhi Square</strong> and the five-tiered <strong>Nyatapola</strong>, the tallest pagoda in Nepal, and on to <strong>Pottery Square</strong>, where potters throw pots on spinning wheels and lay them out to dry in the sun.";

export const patanBhaktapur: Seg = {
  day: day("Patan and Bhaktapur – Two Royal Cities of the Kathmandu Valley", KATHMANDU, STAY.kathmandu, [
    `Today you visit the valley's two other royal cities, starting after breakfast with the short drive south. ${PATAN}`,
    `After lunch you drive east across the valley, about an hour. ${BHAKTAPUR}`,
    "Bhaktapur is famous for its <strong>juju dhau</strong>, the 'king of curds', a sweet yoghurt set in clay pots; try one before the drive back to Kathmandu in the late afternoon. Entry tickets for both cities are included, and the evening is free. Overnight in Kathmandu.",
  ]),
  cost: { vehicle: VEH.cityDay, group: GUIDE_DAY, perPerson: FEE.patan + FEE.bhaktapur, room: ROOM.kathmandu },
  tags: ["ktm", "patan", "bhaktapur"],
};

export const patanVillages: Seg = {
  day: day("Kathmandu Valley – Patan Durbar Square, the Golden Temple and the Villages of Bungamati and Khokana", KATHMANDU, STAY.kathmandu, [
    `After breakfast you cross the Bagmati to the valley's second royal city. ${PATAN}`,
    "In the afternoon you drive south out of the city to <strong>Bungamati</strong>, a Newar village of brick houses and woodcarvers' workshops, where Rato Machhindranath, the god of rain whose great chariot is pulled through Patan each spring, spends half of every year. A field path leads to neighbouring <strong>Khokana</strong>, known for its mustard oil, where the old wooden presses are still worked by hand.",
    "Both villages were badly damaged in the 2015 earthquake and are still being rebuilt, much of it in the traditional way, so you may see carpenters and bricklayers at work in the lanes. You drive back to Kathmandu in the late afternoon, with the evening free. Overnight in Kathmandu.",
  ]),
  cost: { vehicle: VEH.cityDay, group: GUIDE_DAY, perPerson: FEE.patan, room: ROOM.kathmandu },
  tags: ["ktm", "patan", "villages"],
};

const NAGARKOT_ARRIVAL =
  `The road climbs out of the valley through pine forest and terraced fields to <strong>Nagarkot</strong>, a hill resort on the eastern rim at 1,950 m, about 17 km from Bhaktapur. On a clear evening the view from your hotel runs along the Himalaya from Ganesh Himal and Langtang in the west to the Jugal range and Gaurishankar in the east, and on the clearest days a distant glimpse of Everest. Watch the sun go down over the mountains from the terrace, then dinner at the hotel. Overnight in Nagarkot.`;

export const bhaktapurNagarkot: Seg = {
  day: day(`Bhaktapur Durbar Square and Drive to ${at(NAGARKOT)} – Sunset over the Himalaya`, NAGARKOT, STAY.nagarkot, [
    `After breakfast you drive east across the valley, about an hour, with your guide. ${BHAKTAPUR}`,
    "Lunch is in Bhaktapur, where the local speciality is <strong>juju dhau</strong>, the 'king of curds', a sweet yoghurt set in clay pots. Afterwards there is time to wander the lanes behind the squares, where Newar families dry grain on the pavements and woodcarvers and thangka painters work in open shopfronts.",
    NAGARKOT_ARRIVAL,
  ]),
  cost: { vehicle: VEH.cityDay, group: GUIDE_DAY, perPerson: FEE.bhaktapur + 10, room: ROOM.nagarkot },
  tags: ["ktm", "bhaktapur", "nagarkot"],
};

const NAGARKOT_SUNRISE =
  "Set your alarm before dawn: the reason for coming to Nagarkot is the <strong>sunrise over the Himalaya</strong>. From your hotel terrace or the viewing tower on the hilltop, a short drive south of the village, you watch the first light catch the snow peaks one after another while the valleys below are still dark and often filled with cloud. October to December brings the clearest mornings; in the monsoon the peaks are often hidden, but the sea of cloud below can be just as memorable.";

export const nagarkotChanguKtm: Seg = {
  day: day(`Sunrise at Nagarkot, Hike to ${at(SPOT.changu)} and Drive to ${at(KATHMANDU)}`, KATHMANDU, STAY.kathmandu, [
    NAGARKOT_SUNRISE,
    "After breakfast you walk down the ridge with your guide to Changu Narayan, about three hours and mostly downhill, on village trails through pine forest and terraced fields, past farmhouses and the tea shops at Telkot. It is easy walking with views back to the mountains, and your vehicle carries the luggage.",
    "<strong>Changu Narayan</strong>, on its own hilltop above the valley, is the oldest temple in the Kathmandu Valley still in use and one of its seven UNESCO monument zones: a two-tiered pagoda of Vishnu whose courtyard is filled with stone sculpture, including an inscription from the fifth century. After lunch in the village you drive back to Kathmandu, about an hour, with the evening free. Overnight in Kathmandu.",
  ]),
  places: [SPOT.changu],
  cost: { vehicle: VEH.halfDay, group: GUIDE_DAY, perPerson: FEE.changu, room: ROOM.kathmandu },
  tags: ["nagarkot", "changuHike"],
};

export const nagarkotDepart: Seg = {
  day: day("Sunrise at Nagarkot and Final Departure from Kathmandu", KATHMANDU, null, [
    NAGARKOT_SUNRISE,
    "After breakfast there is time to enjoy the view and pack before you check out. The drive down to <strong>Tribhuvan International Airport</strong> takes about an hour, so Nagarkot is an easy last night even before a midday flight; if your flight leaves later, we stop on the way at the hilltop temple of <strong>Changu Narayan</strong>, the oldest in the valley, or in Bhaktapur for a last cup of juju dhau.",
    "Your driver drops you at the international terminal about three hours before your flight, and the tour ends there. We hope to welcome you back to Nepal, perhaps for a trek in the mountains you have been looking at all week.",
  ]),
  cost: { vehicle: VEH.halfDay, perPerson: FEE.changu },
  tags: ["nagarkot"],
};

export const ktmDepart: Seg = {
  day: day("Final Departure from Kathmandu", KATHMANDU, null, [
    "Your last morning in Nepal is free until it is time to leave for the airport. Depending on your flight, there may be time for a last walk through Thamel and the old market of Asan, a visit to the Garden of Dreams, a quiet neo-classical garden a few minutes from the hotel, or some last-minute shopping for tea, pashmina, singing bowls and thangka paintings.",
    "Your driver collects you from the hotel about three hours before your international flight for the transfer to <strong>Tribhuvan International Airport</strong>, 20 to 40 minutes away depending on the traffic. If your flight is late in the day and you would like the room for longer, ask us to arrange a late check-out.",
    "This is where the tour ends. Thank you for travelling with us; we hope Nepal has given you a reason to come back, and we would be glad to plan your next visit, whether it is a trek in the mountains, a safari or simply more time in the valley.",
  ]),
  cost: { vehicle: VEH.transfer },
  tags: ["ktm"],
};

// ── Pokhara and back to Kathmandu ───────────────────────────────────────────

const FLY_TO_KTM =
  "After breakfast your driver takes you to Pokhara's airport for the morning flight to Kathmandu, about 25 minutes. Sit on the left-hand side of the plane for the view of the Himalaya along the northern horizon, from the Annapurnas and Manaslu to Ganesh Himal and Langtang, as the plane follows the hills east.";

export const flyPokharaDepart: Seg = {
  day: day(`Fly from ${at(POKHARA)} to Kathmandu and Final Departure (25 Minutes Flight)`, KATHMANDU, null, [
    FLY_TO_KTM,
    "Your driver meets you at the domestic terminal in Kathmandu and takes you round to the international terminal, or to a hotel for a day room if your flight leaves late. Mountain flights are sometimes held by cloud or haze, so please book an international flight that leaves no earlier than the middle of the afternoon; if the weather closes the airport, we drive you to Kathmandu instead.",
    "This is where the tour ends. Thank you for travelling with us. We hope you will come back to Nepal, perhaps for a trek into the mountains you have just flown past, and we would be glad to help you plan it.",
  ]),
  cost: { vehicle: VEH.transfer.map((v) => v * 2) as Seg["cost"]["vehicle"], perPerson: FARE.ktmPokhara },
  tags: ["flyPokharaKtm"],
};

export function flyPokharaKtm(then: "bhaktapur" | "patan" | "nagarkot"): Seg {
  if (then === "nagarkot")
    return {
      day: day(`Fly from ${at(POKHARA)} to Kathmandu, Visit Bhaktapur and Drive to ${at(NAGARKOT)}`, NAGARKOT, STAY.nagarkot, [
        `${FLY_TO_KTM} Your guide and driver meet you at the domestic terminal and drive straight on east across the valley, about 45 minutes.`,
        BHAKTAPUR,
        NAGARKOT_ARRIVAL,
      ]),
      cost: { vehicle: [70, 85, 110, 170], perPerson: FARE.ktmPokhara + FEE.bhaktapur, group: GUIDE_DAY, room: ROOM.nagarkot },
      tags: ["flyPokharaKtm", "bhaktapur", "nagarkot"],
    };
  const afternoon =
    then === "bhaktapur"
      ? `In the afternoon your guide takes you east across the valley, about an hour, to the old royal city of Bhaktapur. ${BHAKTAPUR} Try the <strong>juju dhau</strong>, the city's sweet clay-pot yoghurt, before the drive back.`
      : `In the afternoon your guide takes you across the river to the old royal city of Patan. ${PATAN}`;
  return {
    day: day(
      `Fly from ${at(POKHARA)} to ${at(KATHMANDU)} and Visit ${then === "bhaktapur" ? "Bhaktapur" : "Patan"} (25 Minutes Flight)`,
      KATHMANDU,
      STAY.kathmandu,
      [
        `${FLY_TO_KTM} Your driver meets you at the domestic terminal and takes you to your hotel to check in.`,
        afternoon,
        "Back at the hotel there is time to pack and rest before your last evening in Kathmandu, perhaps with a farewell meal in one of Thamel's rooftop restaurants. Ending the tour with a night in the capital also keeps a spare day between the domestic flight and your flight home. Overnight in Kathmandu.",
      ],
    ),
    cost: {
      vehicle: [65, 80, 105, 160],
      perPerson: FARE.ktmPokhara + (then === "bhaktapur" ? FEE.bhaktapur : FEE.patan),
      group: GUIDE_DAY,
      room: ROOM.kathmandu,
    },
    tags: ["flyPokharaKtm", then === "bhaktapur" ? "bhaktapur" : "patan"],
  };
}

const LAKESIDE_EVENING =
  "In the evening stroll along the shore of <strong>Phewa Lake</strong>, where the cafés and restaurants of Lakeside look out over the water to the forested ridge of the Peace Pagoda, and watch the sunset, perhaps from a rowing boat. Overnight in Pokhara.";

export const ktmToPokhara: Seg = {
  day: day(`Drive from ${at(KATHMANDU)} to ${at(POKHARA)} – Evening by Phewa Lake (200 km, 6–7 Hours)`, POKHARA, STAY.pokhara, [
    "An early start for the drive west on the <strong>Prithvi Highway</strong>, Nepal's busiest road and one of its most scenic. It climbs over the valley rim at Nagdhunga, drops into the gorge of the <strong>Trishuli River</strong> and follows it past rafting beaches, suspension bridges and roadside fruit stalls to Mugling, where the Trishuli meets the Marsyangdi. Lunch is at a riverside restaurant on the way.",
    "From Mugling the road follows the Marsyangdi and then climbs gently through Dumre and Damauli into the Pokhara valley, with the snow peaks of the Annapurnas and Machhapuchhre appearing ahead on a clear afternoon. The drive takes six to seven hours with stops, depending on the traffic and the roadworks; if you would rather fly, the 25-minute flight can replace it (see the add-ons).",
    `You reach Pokhara in the afternoon and check in to your hotel in Lakeside. ${LAKESIDE_EVENING}`,
  ]),
  cost: { vehicle: VEH.ktmPokhara, room: ROOM.pokhara },
  tags: ["pokhara", "driveKtmPokhara"],
};

export const arrivePokharaAirport: Seg = {
  day: day(`Arrival at Pokhara International Airport and Transfer to Lakeside, ${at(POKHARA)}`, POKHARA, STAY.pokhara, [
    "Welcome to Nepal. Since September 2026, <strong>Pokhara International Airport</strong> has had a daily scheduled flight from Dubai with flydubai, which connects to cities around the world through Dubai, so you can start your tour beneath the Annapurnas without passing through Kathmandu at all. Our representative meets you outside arrivals with a name board; if you fly in from Kathmandu on a domestic flight instead, we meet you at the domestic gate.",
    "Check the visa arrangements for arrival at Pokhara with your airline or Nepal's Department of Immigration before you travel, and carry US dollars in cash for any fee; we send you the latest guidance when you book. The drive from the airport to your hotel in <strong>Lakeside</strong>, on the shore of Phewa Lake, takes about 20 minutes.",
    `Your guide meets you at the hotel to go through the plan for the coming days and answer your questions, and then the evening is yours. ${LAKESIDE_EVENING}`,
  ]),
  cost: { vehicle: [20, 25, 35, 55], room: ROOM.pokhara, perPerson: 20 },
  tags: ["pia", "pokhara", "welcomeDinner"],
};

export const departPokharaAirport: Seg = {
  day: day("Final Departure from Pokhara International Airport", POKHARA_AIRPORT, null, [
    "Your last morning in Nepal is yours until it is time to leave. If the sky is clear, it is worth getting up early for a last look at <strong>Machhapuchhre</strong> and the Annapurnas reflected in Phewa Lake, or for a final row on the water before the breeze picks up. Lakeside's shops are good for last-minute gifts: tea, pashmina, Tibetan rugs and singing bowls.",
    "Your driver collects you from the hotel about three hours before your flight for the 20-minute transfer to <strong>Pokhara International Airport</strong>. If your flight leaves in the evening and you would like to keep the room, ask us to arrange a late check-out.",
    "This is where the tour ends. Thank you for travelling with us. Pokhara is the gateway to the Annapurna treks, and we would be glad to help you plan a return visit to walk among the mountains you have been looking at all week.",
  ]),
  cost: { vehicle: [20, 25, 35, 55] },
  tags: ["pia"],
};

export const pokharaSights: Seg = {
  day: day(
    `Pokhara Sightseeing – Sunrise at ${at(SPOT.sarangkot)}, World Peace Pagoda, Davis Falls and Boating on Phewa Lake`,
    POKHARA,
    STAY.pokhara,
    [
      "An early start, about 4:30 am, for the 30-minute drive up to <strong>Sarangkot</strong>, the ridge above the lake, to watch the sunrise. As the light comes up the whole range appears across the northern sky: Dhaulagiri far to the west, Annapurna South and Annapurna I, the sharp summit of <strong>Machhapuchhre</strong> straight ahead, and the Annapurnas and Lamjung Himal to the east. Back at the hotel for breakfast; later in the day the paragliders take off from the same ridge.",
      "After breakfast your guide takes you round the sights of the valley. The white <strong>World Peace Pagoda</strong>, built by Japanese Buddhist monks on the ridge south of the lake, has one of the best views over Pokhara to the mountains. Below it, at <strong>Davis Falls</strong>, the outflow of the lake plunges into a deep slot and vanishes underground, and across the road the <strong>Gupteshwor Mahadev Cave</strong> leads down to a Shiva shrine and a glimpse of the same water thundering through the rock. You also stop at the Tashiling Tibetan settlement, home to refugee families since the 1960s.",
      "In the late afternoon you take a painted wooden boat out on <strong>Phewa Lake</strong> to the island temple of <strong>Tal Barahi</strong>, dedicated to the goddess Barahi, and drift back across the water as the light softens. The evening is free in Lakeside. Overnight in Pokhara.",
    ],
  ),
  places: [SPOT.sarangkot],
  cost: { vehicle: [45, 55, 70, 110], group: GUIDE_DAY, perPerson: FEE.pokharaDay, room: ROOM.pokhara },
  tags: ["pokhara", "pokharaSights"],
};

export const pokharaValley: Seg = {
  day: day(
    "Pokhara Valley – Bindhyabasini Temple, the Old Bazaar, the Mountain Museum, Mahendra and Bat Caves and Begnas Lake",
    POKHARA,
    STAY.pokhara,
    [
      "A second day in the valley, away from the lakeshore. After breakfast your guide takes you to <strong>Bindhyabasini</strong>, Pokhara's best-loved temple, on a terraced hilltop above the old town, where families bring offerings to the goddess Bhagwati, and then through the <strong>old bazaar</strong>, the Newar trading street with the carved Bhimsen temple at its heart. Nearby, the <strong>Seti River</strong> runs in a gorge so deep and narrow that you can barely see the water from the bridge.",
      "Mid-morning is for the <strong>International Mountain Museum</strong>, which tells the story of the Himalaya, its peoples and the climbers who made their names on its peaks, with Annapurna, Dhaulagiri and Manaslu on the skyline outside. After lunch you drive north of the city to <strong>Mahendra Cave</strong>, a limestone cave with stalactites and a small shrine, and the <strong>Bat Cave</strong> next to it, where hundreds of bats hang from the roof; bring a torch and shoes with grip.",
      "In the late afternoon you drive east to <strong>Begnas Lake</strong>, about 15 km from Lakeside, quieter and wilder than Phewa, with fish farms, rice terraces and a rowing boat for hire. Back in Lakeside for the evening. Overnight in Pokhara.",
    ],
  ),
  cost: { vehicle: [50, 60, 80, 120], group: GUIDE_DAY, perPerson: FEE.pokharaMuseums + 4, room: ROOM.pokhara },
  tags: ["pokhara", "pokharaValley"],
};

// ── Hikes from Pokhara ──────────────────────────────────────────────────────

const KANDE_CLIMB =
  "An hour's drive west of Pokhara on the Baglung highway, over the ridge at Naudanda, brings you to <strong>Kande (1,770 m)</strong>, a roadside village where the trail leaves the road. Your guide shows the Annapurna Conservation Area permit at the checkpoint, and you climb on stone steps through oak and rhododendron forest, red with flowers in March and April, for about an hour.";

const AUSTRALIAN_CAMP_VIEW =
  "The trail comes out on the ridge at <strong>Australian Camp (2,060 m)</strong>, a broad, grassy meadow with a handful of lodges and one of the finest close views in the Annapurna foothills: Annapurna South, Hiunchuli and Machhapuchhre straight ahead across the valley, with the Annapurnas and Lamjung Himal stretching away to the east.";

const DHAMPUS_WALK =
  "From Australian Camp the trail heads east along the ridge and gently down through forest and farmland for about an hour and a half to <strong>Dhampus (1,650 m)</strong>, a large Gurung village of stone houses, slate roofs and terraced fields strung along the ridge. Your guide walks you through the village and explains how Gurung families live and farm, and their long ties to the Gurkha regiments.";

const PHEDI_DESCENT =
  "From Dhampus the old stone staircase drops through terraces and forest, about an hour and a half, to <strong>Phedi (1,130 m)</strong> on the Baglung highway, where your vehicle meets you for the 30-minute drive back to Pokhara. The steps are uneven and steep in places, so take your time.";

export const dayHike: Seg = {
  day: day(
    `Day Hike from Pokhara – ${at(SPOT.kande)} to ${at(AUSTRALIAN_CAMP)}, ${at(SPOT.dhampus)} and ${at(SPOT.phedi)}`,
    POKHARA,
    STAY.pokhara,
    [
      `Your hiking guide collects you from your hotel at 7 am. ${KANDE_CLIMB}`,
      `${AUSTRALIAN_CAMP_VIEW} After a tea break on the meadow you walk on. ${DHAMPUS_WALK}`,
      `Lunch is in Dhampus, with the mountains in front of you. ${PHEDI_DESCENT} You are back at your hotel at about 4 pm, with around four hours of walking behind you and the evening free in Lakeside. Overnight in Pokhara.`,
    ],
  ),
  places: [SPOT.kande, AUSTRALIAN_CAMP, SPOT.dhampus, SPOT.phedi],
  cost: { vehicle: [40, 50, 60, 90], group: GUIDE_DAY, perPerson: FEE.acap + 8, room: ROOM.pokhara },
  tags: ["hike1", "acap"],
};

export const hikeToAustralianCamp: Seg = {
  day: day(`Drive to ${at(SPOT.kande)} and Hike to ${at(AUSTRALIAN_CAMP)} – Sunset over the Annapurnas`, AUSTRALIAN_CAMP, STAY.australianCamp, [
    `Your hiking guide collects you from your hotel at about 10 am; leave the big bags at the hotel and carry only what you need for the night. ${KANDE_CLIMB}`,
    `${AUSTRALIAN_CAMP_VIEW} After lunch at the lodge the afternoon is yours, to rest on the meadow, walk a little way along the ridge towards Pothana, or watch the clouds come and go on the mountains.`,
    "As the sun sets the snow peaks turn pink and gold above the darkening valleys, and the lights of the villages come on far below. Dinner is dal bhat or a simple lodge menu in the dining room, and the night is quiet and cool, with a sky full of stars. Rooms are simple twin rooms with blankets. Overnight at Australian Camp.",
  ]),
  places: [SPOT.kande],
  cost: { vehicle: [25, 30, 40, 60], group: GUIDE_DAY + 15, perPerson: FEE.acap, room: ROOM.australianCamp },
  tags: ["hike2", "acap"],
};

export const hikeAustralianCampToPokhara: Seg = {
  day: day(
    `Sunrise at Australian Camp, Hike to ${at(SPOT.dhampus)} and ${at(SPOT.phedi)} and Drive to ${at(POKHARA)}`,
    POKHARA,
    STAY.pokhara,
    [
      "Wake before dawn for the sunrise from the meadow, when the first light catches the summit of Machhapuchhre and spreads along the whole range, from Annapurna South and Hiunchuli to the Annapurnas and Lamjung Himal, while the valleys below are still dark and often full of cloud. Breakfast is at the lodge, facing the view.",
      `${DHAMPUS_WALK} You stop for tea and an early lunch with the mountains in front of you.`,
      `${PHEDI_DESCENT} You are back at your hotel in Lakeside by the middle of the afternoon, with time for a shower and an evening by the lake. Overnight in Pokhara.`,
    ],
  ),
  places: [SPOT.dhampus, SPOT.phedi],
  cost: { vehicle: [25, 30, 40, 60], group: GUIDE_DAY, perPerson: 8, room: ROOM.pokhara },
  tags: ["hike2"],
};

// ── Chitwan ─────────────────────────────────────────────────────────────────

/** Tharu dance and a share of the village walk; the naturalist is a group cost. */
const CHITWAN_ARRIVAL_PP = 3;
const CHITWAN_FULL_PP = 12 + 10 + 2 + 35 + FEE.chitwanDay; // canoe, walk, breeding centre, jeep seat, park day
const CHITWAN_JEEP_PP = 85 + FEE.chitwanDay;

export function toChitwan(from: "kathmandu" | "pokhara"): Seg {
  const f = FROM[from];
  return {
    day: day(
      `Drive from ${at(from === "kathmandu" ? KATHMANDU : POKHARA)} to ${at(CHITWAN)} – Tharu Village Walk and Sunset (${f.km} km, ${f.hours} Hours)`,
      CHITWAN,
      STAY.chitwan,
      [f.driveOut, ARRIVE, VILLAGE_EVENING],
    ),
    cost: {
      vehicle: from === "kathmandu" ? VEH.ktmChitwan : VEH.chitwanPokhara,
      group: NATURALIST_DAY,
      perPerson: CHITWAN_ARRIVAL_PP,
      room: ROOM.chitwan,
    },
    tags: ["chitwan"],
  };
}

export const chitwanFull: Seg = {
  day: day("Explore Chitwan – Canoe Ride, Jungle Walk, Elephant Breeding Centre and Jeep Safari", CHITWAN, STAY.chitwan, [CANOE, WALK, JEEP_AFTERNOON]),
  cost: { group: NATURALIST_DAY, perPerson: CHITWAN_FULL_PP, room: ROOM.chitwan },
  tags: ["chitwan"],
};

export const chitwanJeepDay: Seg = {
  day: fullJeepDay(),
  cost: { group: NATURALIST_DAY, perPerson: CHITWAN_JEEP_PP, room: ROOM.chitwan },
  tags: ["chitwan", "chitwanFullJeep"],
};

const BIRDS_THEN = (where: string) =>
  `${BIRD_WALK.replace("Back at the resort for breakfast, then check out and say goodbye to your guide.", "")}Back at the resort for breakfast, you check out and say goodbye to your naturalist for the drive to ${where}.`;

export const chitwanToPokhara: Seg = {
  day: day(`Morning Bird Walk in Chitwan and Drive to ${at(POKHARA)} (145 km, 4–5 Hours)`, POKHARA, STAY.pokhara, [
    BIRDS_THEN("Pokhara"),
    "The road runs west across the plains to Narayangadh, then north up the Trishuli to Mugling, where you turn west onto the Prithvi Highway along the Marsyangdi, through Damauli and into the Pokhara valley. It takes four to five hours with a lunch stop, and on a clear afternoon the Annapurnas and Machhapuchhre rise ahead of you as you come into the valley.",
    `You check in to your hotel in Lakeside in the afternoon. ${LAKESIDE_EVENING}`,
  ]),
  cost: { vehicle: VEH.chitwanPokhara, room: ROOM.pokhara },
  tags: ["chitwan", "pokhara"],
};

export const chitwanToKathmandu: Seg = {
  day: day(`Morning Bird Walk in Chitwan and Drive to ${at(KATHMANDU)} (160 km, 5–6 Hours)`, KATHMANDU, STAY.kathmandu, [
    BIRDS_THEN("Kathmandu"),
    FROM.kathmandu.driveBack + " The drive takes five to six hours, depending on the traffic on the climb back into the valley.",
    "You reach your hotel in Kathmandu in the late afternoon, with the evening free. Thamel's rooftop restaurants are a good place for a last dinner, and the shops stay open late if you still have presents to buy. Overnight in Kathmandu.",
  ]),
  cost: { vehicle: VEH.ktmChitwan, room: ROOM.kathmandu },
  tags: ["chitwan"],
};

// ── Bardiya ─────────────────────────────────────────────────────────────────

/** The Bardia safari days, spelled "Bardiya" as on these tours, ending at the Bardiya pin. */
const bardiya = (d: PackageDay, title?: string): PackageDay => ({
  title: (title ?? d.title).replace(/Bardia/g, "Bardiya"),
  ends: BARDIYA,
  stay: STAY.bardiya,
  paras: d.paras.map((x) => x.replace(/Bardia/g, "Bardiya")),
});

const BARDIYA_PARK_DAY = FEE.bardiyaDay;

export const flyToBardiya: Seg = {
  day: bardiya(bardiaFlyIn),
  places: [SPOT.nepalgunj],
  cost: {
    vehicle: VEH.transfer.map((v, i) => v + VEH.nepalgunjBardiya[i]) as Seg["cost"]["vehicle"],
    perPerson: FARE.ktmNepalgunj + 2,
    group: 25,
    room: ROOM.bardiya,
  },
  tags: ["bardiya", "flyNepalgunj"],
};

export const pokharaToBardiya: Seg = {
  day: bardiya(bardiaDriveIn),
  cost: { vehicle: VEH.longWest, group: 25, room: ROOM.bardiya },
  tags: ["bardiya", "longDriveWest"],
};

export const chitwanToBardiya: Seg = {
  day: {
    title: `Drive from ${at(CHITWAN)} to ${at(BARDIYA)} on the East–West Highway (435 km, 10–11 Hours)`,
    ends: BARDIYA,
    stay: STAY.bardiya,
    paras: [
      "A long day on the road, so you leave Sauraha at about 6 am with a packed breakfast. The <strong>East–West Highway</strong> runs west across the Terai through the forests and farmland of Nawalparasi to <strong>Butwal</strong>, where the hills meet the plains, about 115 km and three hours away; the land is flat and the road is good, so this is the quickest way to cross the country to the far west.",
      "From Butwal the highway carries on west along the foot of the Churia hills, through stretches of sal forest and past Lamahi, the turn-off for the Dang valley, to Kohalpur, where the road to Nepalgunj branches south. We stop for lunch on the way and for tea every couple of hours; the last stretch leaves the highway for a country road to <strong>Thakurdwara</strong>, the village beside the park headquarters.",
      "You reach the lodge in the early evening. Dinner is at the lodge, where your naturalist guide goes through the plan for the coming days and the rules for the park. Overnight in Bardiya.",
    ],
  },
  cost: { vehicle: VEH.longWest, group: 25, room: ROOM.bardiya },
  tags: ["bardiya", "longDriveWest"],
};

export const bardiyaJeep: Seg = {
  day: bardiya(jeepDay),
  cost: { perPerson: 50 + BARDIYA_PARK_DAY, group: 25, room: ROOM.bardiya },
  tags: ["bardiya"],
};

export const bardiyaWalk: Seg = {
  day: bardiya(walkDay),
  cost: { perPerson: BARDIYA_PARK_DAY, group: 50, room: ROOM.bardiya },
  tags: ["bardiya", "bardiyaWalk"],
};

export const bardiyaRaft: Seg = {
  day: bardiya(raftDay),
  cost: { vehicle: [30, 40, 50, 70], perPerson: 60 + BARDIYA_PARK_DAY, group: 25, room: ROOM.bardiya },
  tags: ["bardiya", "bardiyaRaft"],
};

export const bardiyaToKathmandu: Seg = {
  day: day(`Drive from ${at(BARDIYA)} to Nepalgunj and Fly to ${at(KATHMANDU)}`, KATHMANDU, STAY.kathmandu, [
    "Early risers can join a last <strong>bird walk</strong> along the edge of the park at dawn, when the forest is at its loudest with hornbills, woodpeckers, parakeets and the many kinds of kingfisher. After breakfast you say goodbye to your guides and drive back to Nepalgunj, about two to two and a half hours.",
    "The afternoon flight to Kathmandu takes about an hour; sit on the left-hand side for the mountains along the northern horizon. Domestic flights in Nepal are often held by winter fog on the plains or by cloud in the monsoon, which is why the tour keeps a night in Kathmandu before your flight home.",
    "Your driver meets you at the domestic terminal and takes you to your hotel in Thamel, with the evening free to enjoy a last dinner in the city after the quiet of the jungle. Overnight in Kathmandu.",
  ]),
  cost: {
    vehicle: VEH.transfer.map((v, i) => v + VEH.nepalgunjBardiya[i]) as Seg["cost"]["vehicle"],
    perPerson: FARE.ktmNepalgunj,
    room: ROOM.kathmandu,
  },
  tags: ["bardiya", "flyNepalgunj"],
};

// ── Dhulikhel, Namobuddha and Panauti ───────────────────────────────────────

export const nagarkotToNamobuddha: Seg = {
  day: day(`Sunrise at Nagarkot, Drive to ${at(SPOT.dhulikhel)} and ${at(NAMOBUDDHA)}`, NAMOBUDDHA, STAY.namobuddha, [
    NAGARKOT_SUNRISE,
    "After breakfast you drive south along the rim of the valley, about 20 km, to <strong>Dhulikhel</strong>, an old Newar trading town on the road to Tibet, whose ridge has one of the widest mountain views near Kathmandu. Your guide walks you through the old town of brick houses and carved windows to the Bhagwati and Harisiddhi temples, and up to the Kali temple on the hilltop above it for the view.",
    "In the afternoon you drive on through farmland and pine forest to <strong>Namobuddha</strong>, one of the three great Buddhist pilgrimage sites of Nepal. The legend tells that a prince, in an earlier life of the Buddha, gave his own body here to a starving tigress who could not feed her cubs; a stupa marks the spot, and the large <strong>Thrangu Tashi Yangtse Monastery</strong> crowns the hill above it. If you are lucky you will hear the young monks at their evening prayers. Overnight at Namobuddha.",
  ]),
  places: [SPOT.dhulikhel],
  cost: { vehicle: [45, 55, 70, 110], group: GUIDE_DAY, room: ROOM.namobuddha },
  tags: ["dhulikhel", "namobuddha"],
};

export const namobuddhaToKathmandu: Seg = {
  day: day(`Morning Prayers at Namobuddha, Visit ${at(SPOT.panauti)} and Drive to ${at(KATHMANDU)}`, KATHMANDU, STAY.kathmandu, [
    "Wake early to the sound of horns and drums from the monastery, where visitors are welcome to sit quietly at the back of the prayer hall during the <strong>morning puja</strong>. After breakfast walk round the stupa and the hilltop with its prayer flags and views to the mountains, and down to the small shrine with the carving of the prince and the tigress.",
    "Then you drive down through the hills, about 30 minutes, to <strong>Panauti</strong>, one of the oldest towns in the valley, at the meeting of the Roshi and Punyamati rivers. Its <strong>Indreshwar Mahadev</strong> temple is one of the oldest and finest pagodas in Nepal, and the town around it is a quiet place of brick lanes, rest houses and riverside shrines, with a small museum on the old ways of the town.",
    "After lunch you drive back to Kathmandu, about an hour and a half via Banepa and Bhaktapur, and check in to your hotel for a last evening in the city. Overnight in Kathmandu.",
  ]),
  places: [SPOT.panauti],
  cost: { vehicle: [45, 55, 70, 110], group: GUIDE_DAY, perPerson: FEE.panauti, room: ROOM.kathmandu },
  tags: ["namobuddha", "panauti"],
};

export const TAGS_OF = (segs: Seg[]) => [...new Set(segs.flatMap((s) => s.tags))] as Tag[];
