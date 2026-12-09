/**
 * The four "Nepal Complete Holiday Packages", the Educational Tour in Nepal
 * and the Nepal Family Tour.
 *
 * The packages follow the places the user listed for each, in an order that
 * avoids doubling back: Pokhara and Chitwan first, then (for the two with
 * Bardiya) the long drive west along the East–West Highway and the flight
 * back, and Nagarkot, Dhulikhel and Namobuddha at the end, close to the
 * airport. "Additional nature experiences" on the 12-day tour are a third
 * night in Chitwan with a full-day jeep safari and a night at Australian Camp.
 */
import { CANOE, JEEP_AFTERNOON } from "../jungle-safaris/chitwan";
import { build, type Region } from "./build";
import {
  STAY,
  arriveKathmandu,
  bardiyaJeep,
  bardiyaToKathmandu,
  bardiyaWalk,
  bhaktapurNagarkot,
  chitwanFull,
  chitwanJeepDay,
  chitwanToBardiya,
  chitwanToPokhara,
  flyPokharaKtm,
  hikeAustralianCampToPokhara,
  hikeToAustralianCamp,
  ktmDepart,
  ktmSights,
  ktmToPokhara,
  nagarkotChanguKtm,
  nagarkotDepart,
  nagarkotToNamobuddha,
  namobuddhaToKathmandu,
  patanVillages,
  pokharaSights,
  toChitwan,
} from "./days-city";
import { CHITWAN, FEE, GUIDE_DAY, KATHMANDU, NATURALIST_DAY, POKHARA, ROOM, SPOT } from "./places";
import type { Seg } from "./types";

export const HOLIDAY_REGION: Region = { name: "Nepal Complete Holiday Packages", slug: "nepal-complete-holiday-packages" };
export const EDUCATION_REGION: Region = { name: "Educational Tour in Nepal", slug: "educational-tour-in-nepal" };
export const FAMILY_REGION: Region = { name: "Nepal Family Tour", slug: "nepal-family-tour" };

const BARDIYA_CAPTIONS = {
  tiger: "A Bengal tiger in the shallows. Bardiya counted 112 tigers in the 2026 census, and Chitwan 145.",
};

const TAIL =
  "You travel in a private vehicle with your own licensed guide, stay in comfortable 3-star hotels, jungle resorts and lodges, and can start on any date. The pace is easy throughout, with no altitude to worry about.";

// ── Nepal Complete Holiday Packages ─────────────────────────────────────────

const grandDiscovery = build({
  title: "Nepal Grand Discovery Tour – 11 Days",
  region: HOLIDAY_REGION,
  kind: "city",
  start: KATHMANDU,
  startEnd: "Kathmandu (Tribhuvan International Airport)",
  segs: [
    arriveKathmandu(),
    ktmSights,
    toChitwan("kathmandu"),
    chitwanFull,
    chitwanToPokhara,
    pokharaSights,
    flyPokharaKtm("patan"),
    bhaktapurNagarkot,
    nagarkotToNamobuddha,
    namobuddhaToKathmandu,
    ktmDepart,
  ],
  overview: [
    "The <strong>Nepal Grand Discovery Tour – 11 Days</strong> brings together the best of central Nepal: the heritage of <strong>Kathmandu</strong>, two nights in the jungle of <strong>Chitwan National Park</strong>, the lake and mountains of <strong>Pokhara</strong>, and then the eastern rim of the valley, with the sunrise at <strong>Nagarkot</strong>, the old Newar town of <strong>Dhulikhel</strong> and a night at the hilltop monastery of <strong>Namobuddha</strong>, one of Nepal's three great Buddhist pilgrimage sites.",
    `After the canoe ride, jungle walk and jeep safari in Chitwan and the Sarangkot sunrise in Pokhara, you fly back to Kathmandu for Patan, spend a day in Bhaktapur on the way up to Nagarkot, and come down through Dhulikhel, Namobuddha and the riverside town of Panauti, visiting six of the valley's seven UNESCO monument zones on the way. ${TAIL}`,
  ],
  hero: "boudhaEvening",
  gallery: ["rhino", "phewaDawn", "nagarkotSunrise", "bhaktapurSquare", "sarangkotTower", "elephants", "nyatapola", "whiteStupa", "peacePagoda"],
  captions: { whiteStupa: "A white stupa and prayer flags beneath the snow peaks, as at Namobuddha on the rim of the Kathmandu Valley." },
  departure: "saturday",
  route: "Kathmandu, Chitwan, Pokhara, Patan, Bhaktapur, Nagarkot, Dhulikhel, Namobuddha and Panauti",
  similar: ["nepal-cultural-and-nature-discovery-tour-12-days", "nepal-complete-country-discovery-tour-14-days", "kathmandu-pokhara-chitwan-nagarkot-tour-9-days"],
  meta: {
    description: "11-day Nepal holiday: Kathmandu, a Chitwan jungle safari, Pokhara, the Nagarkot sunrise, Dhulikhel and Namobuddha, with private transport and guide.",
    keywords: ["Nepal Grand Discovery Tour", "Nepal 11 days tour package", "Nepal complete holiday package", "Kathmandu Pokhara Chitwan Nagarkot tour", "Namobuddha and Dhulikhel tour", "Nepal holiday"],
    tags: ["Kathmandu", "Chitwan", "Pokhara", "Nagarkot", "Namobuddha", "Holiday Package"],
  },
});

const culturalNature = build({
  title: "Nepal Cultural and Nature Discovery Tour – 12 Days",
  region: HOLIDAY_REGION,
  kind: "city",
  start: KATHMANDU,
  startEnd: "Kathmandu (Tribhuvan International Airport)",
  segs: [
    arriveKathmandu(),
    ktmSights,
    toChitwan("kathmandu"),
    chitwanFull,
    chitwanJeepDay,
    chitwanToPokhara,
    pokharaSights,
    hikeToAustralianCamp,
    hikeAustralianCampToPokhara,
    flyPokharaKtm("patan"),
    bhaktapurNagarkot,
    nagarkotDepart,
  ],
  overview: [
    "The <strong>Nepal Cultural and Nature Discovery Tour – 12 Days</strong> balances Nepal's heritage with time in its wild places. Alongside the temples and royal cities of <strong>Kathmandu</strong>, Patan and Bhaktapur and the lakeside of <strong>Pokhara</strong>, it gives you three nights in <strong>Chitwan National Park</strong>, with a full day deep in the jungle by jeep, a night on the meadow at <strong>Australian Camp</strong> facing Annapurna South and Machhapuchhre, and a last night at <strong>Nagarkot</strong> for the sunrise over the Himalaya.",
    `The nature days are gentle: the jeep does the work in Chitwan, the hike to Australian Camp is an hour up and three hours down through rhododendron forest and the Gurung village of Dhampus, and Nagarkot's sunrise is watched from the hotel terrace. ${TAIL.replace(", with no altitude to worry about", "")}`,
  ],
  hero: "australianCamp",
  gallery: ["rhino", "tiger", "australianCamp", "dhampus", "nagarkotSunrise", "phewaDawn", "boudhaEvening", "vulture", "bhaktapurSquare"],
  departure: "monday",
  route: "Kathmandu, Chitwan, Pokhara, Australian Camp, Dhampus, Patan, Bhaktapur and Nagarkot",
  similar: ["nepal-grand-discovery-tour-11-days", "nepal-complete-wildlife-and-cultural-tour-13-days", "kathmandu-pokhara-chitwan-nagarkot-tour-11-days-with-2-day-hike-from-pokhara"],
  meta: {
    description: "12-day Nepal holiday: Kathmandu, three nights in Chitwan, Pokhara, a night at Australian Camp and the Nagarkot sunrise. Private transport and guide.",
    keywords: ["Nepal Cultural and Nature Discovery Tour", "Nepal 12 days tour package", "Nepal nature tour", "Chitwan and Pokhara tour with hike", "Australian Camp", "Nepal holiday package"],
    tags: ["Kathmandu", "Chitwan", "Pokhara", "Nagarkot", "Hiking", "Holiday Package"],
  },
});

const wildlifeCultural = build({
  title: "Nepal Complete Wildlife and Cultural Tour – 13 Days",
  region: HOLIDAY_REGION,
  kind: "city",
  start: KATHMANDU,
  startEnd: "Kathmandu (Tribhuvan International Airport)",
  segs: [
    arriveKathmandu(),
    ktmSights,
    ktmToPokhara,
    pokharaSights,
    toChitwan("pokhara"),
    chitwanFull,
    chitwanToBardiya,
    bardiyaJeep,
    bardiyaWalk,
    bardiyaToKathmandu,
    bhaktapurNagarkot,
    nagarkotChanguKtm,
    ktmDepart,
  ],
  captions: BARDIYA_CAPTIONS,
  overview: [
    "The <strong>Nepal Complete Wildlife and Cultural Tour – 13 Days</strong> visits both of Nepal's great lowland parks. After the heritage sites of <strong>Kathmandu</strong> and the sunrise over the Annapurnas in <strong>Pokhara</strong>, you spend two nights in <strong>Chitwan National Park</strong>, the best place in Nepal for rhinos, and then drive west along the East–West Highway to <strong>Bardiya National Park</strong>, the wildest park in the Terai, for a day by jeep and a day on foot in tiger country.",
    `From Bardiya you fly back to Kathmandu and finish on the rim of the valley: Bhaktapur, a night at <strong>Nagarkot</strong> for the sunrise over the Himalaya, and the walk down to the temple of Changu Narayan. The drive from Chitwan to Bardiya is long, 435 km and ten to eleven hours on good roads, but it crosses a side of Nepal few visitors see. ${TAIL}`,
  ],
  hero: "tiger",
  gallery: ["tiger", "rhino", "elephants", "phewaDawn", "nagarkotSunrise", "boudhaEvening", "deer", "bhaktapurSquare", "sarangkotTower"],
  departure: "tuesday",
  route: "Kathmandu, Pokhara, Chitwan, Bardiya, Bhaktapur, Nagarkot and Changu Narayan",
  similar: ["nepal-complete-country-discovery-tour-14-days", "kathmandu-pokhara-bardiya-tour-10-days", "kathmandu-bardiya-tour-8-days"],
  meta: {
    description: "13-day Nepal wildlife and culture tour: Kathmandu, Pokhara, Chitwan and Bardiya national parks, Bhaktapur and Nagarkot. Private transport and guide.",
    keywords: ["Nepal Complete Wildlife and Cultural Tour", "Nepal 13 days tour package", "Chitwan and Bardiya tour", "Nepal wildlife tour", "tiger safari Nepal", "Nepal holiday package"],
    tags: ["Kathmandu", "Pokhara", "Chitwan", "Bardiya", "Wildlife", "Holiday Package"],
  },
});

const countryDiscovery = build({
  title: "Nepal Complete Country Discovery Tour – 14 Days",
  region: HOLIDAY_REGION,
  kind: "city",
  start: KATHMANDU,
  startEnd: "Kathmandu (Tribhuvan International Airport)",
  segs: [
    arriveKathmandu(),
    ktmSights,
    ktmToPokhara,
    pokharaSights,
    toChitwan("pokhara"),
    chitwanFull,
    chitwanToBardiya,
    bardiyaJeep,
    bardiyaWalk,
    bardiyaToKathmandu,
    bhaktapurNagarkot,
    nagarkotToNamobuddha,
    namobuddhaToKathmandu,
    ktmDepart,
  ],
  overview: [
    "The <strong>Nepal Complete Country Discovery Tour – 14 Days</strong> is the fullest of our holiday packages: the heritage of <strong>Kathmandu</strong>, the lakes and mountains of <strong>Pokhara</strong>, both of Nepal's great lowland parks, <strong>Chitwan</strong> and <strong>Bardiya</strong>, and the eastern rim of the valley, with the sunrise at <strong>Nagarkot</strong>, the old Newar town of <strong>Dhulikhel</strong> and a night at the monastery of <strong>Namobuddha</strong>.",
    `In Chitwan you look for rhinos by jeep, canoe and on foot; in Bardiya, the wildest park in the Terai, you spend a day by jeep and a day walking in tiger country. Then you fly back to Kathmandu for Bhaktapur, Nagarkot, Dhulikhel, Namobuddha and the riverside town of Panauti, ending with a last night in the capital. ${TAIL}`,
  ],
  hero: "nyatapola",
  gallery: ["nyatapola", "tiger", "rhino", "phewaDawn", "nagarkotSunrise", "whiteStupa", "elephants", "boudhaEvening", "sarangkotTower"],
  captions: { ...BARDIYA_CAPTIONS, whiteStupa: "A white stupa and prayer flags beneath the snow peaks, as at Namobuddha on the rim of the Kathmandu Valley." },
  departure: "thursday",
  route: "Kathmandu, Pokhara, Chitwan, Bardiya, Bhaktapur, Nagarkot, Dhulikhel, Namobuddha and Panauti",
  similar: ["nepal-complete-wildlife-and-cultural-tour-13-days", "nepal-grand-discovery-tour-11-days", "kathmandu-pokhara-bardiya-tour-11-days"],
  meta: {
    description: "14-day Nepal tour: Kathmandu, Pokhara, Chitwan and Bardiya national parks, Nagarkot, Dhulikhel and Namobuddha. Private transport and guide.",
    keywords: ["Nepal Complete Country Discovery Tour", "Nepal 14 days tour package", "Nepal complete tour", "Chitwan and Bardiya tour", "Namobuddha and Dhulikhel", "Nepal holiday package"],
    tags: ["Kathmandu", "Pokhara", "Chitwan", "Bardiya", "Namobuddha", "Holiday Package"],
  },
});

// ── Educational Tour in Nepal ───────────────────────────────────────────────

const eduChitwan: Seg = {
  day: {
    title: "Conservation in Chitwan – Canoe Ride, Community Forest, Elephant Breeding Centre and Jeep Safari",
    ends: CHITWAN,
    stay: STAY.chitwan,
    paras: [
      CANOE,
      "Then a day about how a national park and its neighbours live together. Your naturalist walks you through a <strong>community forest</strong> in the buffer zone around the park, where villagers' user groups manage the forest, patrol against poaching and share in the park's income from visitors, and you meet some of the people involved. At the <strong>Elephant Breeding Centre</strong> you learn how the park raises the elephants used for its patrols, and the naturalist explains the work behind Chitwan's rhino and tiger counts.",
      JEEP_AFTERNOON,
    ],
  },
  cost: { group: NATURALIST_DAY + 15, perPerson: 12 + 10 + 2 + 35 + FEE.chitwanDay, room: ROOM.chitwan },
  tags: ["chitwan", "education"],
};

const eduPokhara: Seg = {
  day: {
    title: `Pokhara's Mountains and Landscape – Sunrise at ${SPOT.sarangkot.name} (1,592 m), the Seti Gorge, Davis Falls and the Mountain Museum`,
    ends: POKHARA,
    stay: STAY.pokhara,
    paras: [
      "An early start for the 30-minute drive up to <strong>Sarangkot</strong> to watch the sunrise over the Annapurnas, Dhaulagiri and Machhapuchhre, less than 30 km away and more than 6,000 m higher. Your guide explains how the Himalaya rose, and why Pokhara, at 822 m, sits so close to some of the highest mountains on earth.",
      "After breakfast you see what the rivers have done to the valley. From the bridge in the old town you look down into the <strong>Seti gorge</strong>, where the river has cut a slot tens of metres deep into the gravel and silt it carried down from the mountains. At <strong>Davis Falls</strong> the outflow of Phewa Lake plunges into a sinkhole and vanishes underground, and in the <strong>Gupteshwor Mahadev Cave</strong> across the road you see the same water thundering through the rock.",
      "The afternoon is for the <strong>International Mountain Museum</strong>, on the geology, peoples and mountaineering history of the Himalaya, and the <strong>Gurkha Memorial Museum</strong>, on the Nepali soldiers who have served in the British and Indian armies for two centuries. Overnight in Pokhara.",
    ],
  },
  places: [SPOT.sarangkot],
  cost: { vehicle: [50, 60, 80, 120], group: GUIDE_DAY, perPerson: FEE.pokharaDay + FEE.pokharaMuseums - 4, room: ROOM.pokhara },
  tags: ["pokhara", "pokharaSights", "education"],
};

const educational = build({
  title: "Educational Tour in Nepal",
  region: EDUCATION_REGION,
  kind: "city",
  start: KATHMANDU,
  startEnd: "Kathmandu (Tribhuvan International Airport)",
  segs: [arriveKathmandu(), ktmSights, patanVillages, toChitwan("kathmandu"), eduChitwan, chitwanToPokhara, eduPokhara, flyPokharaKtm("bhaktapur"), ktmDepart],
  overview: [
    "The <strong>Educational Tour in Nepal</strong> is a nine-day study tour for school, college and university groups, built around what Nepal can teach on the ground: living heritage in the <strong>Kathmandu Valley</strong>, traditional crafts in Patan, Bungamati and Bhaktapur, community conservation in <strong>Chitwan National Park</strong>, and the mountains, rivers and caves of <strong>Pokhara</strong>, with the Annapurnas less than 30 km away.",
    "Each day is led by a licensed guide who explains the history, religion and society behind what you see, with naturalists in Chitwan and time at the Patan Museum, the International Mountain Museum and the Gurkha Memorial Museum. The programme is a framework: we can add workshops, talks, longer museum visits or a day with a local organisation to fit your course, and we arrange rooming, meals and safety for groups of students with their teachers.",
  ],
  hero: "pagodaArch",
  gallery: ["pagodaArch", "bhaktapurSquare", "rhino", "elephants", "sarangkotTower", "phewaDawn", "boudhaEvening", "brickTemple", "valleyCity"],
  departure: "sunday",
  maxGroupSize: 40,
  route: "Kathmandu, Patan, Bungamati, Khokana, Chitwan, Pokhara and Bhaktapur",
  similar: ["nepal-family-tour", "kathmandu-pokhara-chitwan-tour-8-days", "kathmandu-unesco-world-heritage-tour"],
  faqs: [
    {
      question: "How large can the group be?",
      answer:
        "Up to about 40 students with their teachers, in one or more coaches with a guide for every 15 to 20 students. Rooms are in hotels and resorts that take groups, with students sharing by gender and teachers nearby. Larger groups can be split across departures or hotels.",
    },
  ],
  meta: {
    description: "Nine-day educational tour of Nepal for school and university groups: heritage, crafts, conservation in Chitwan and Pokhara's mountain landscape.",
    keywords: ["educational tour in Nepal", "school trip to Nepal", "student tour Nepal", "university study tour Nepal", "Nepal educational trip", "Chitwan conservation tour"],
    tags: ["Educational Tour", "Student Groups", "Kathmandu", "Chitwan", "Pokhara"],
  },
});

// ── Nepal Family Tour ───────────────────────────────────────────────────────

const familyPokhara: Seg = {
  day: {
    title: "Family Day in Pokhara – Boating on Phewa Lake, the Bat Cave and the Mountain Museum",
    ends: POKHARA,
    stay: STAY.pokhara,
    paras: [
      "A day planned around the children. In the morning you take a rowing boat or a pedal boat out on <strong>Phewa Lake</strong> from Lakeside, with life jackets for everyone, and stop at the island temple of Tal Barahi, where the boats crowd round the little jetty and the ducks wait for crumbs. Afterwards hire bicycles for a gentle ride along the flat lakeshore road.",
      "After lunch your guide takes you to the <strong>Bat Cave</strong>, where hundreds of bats hang from the roof of a dark limestone cave (bring a torch), and next door to <strong>Mahendra Cave</strong>, with its stalactites. Then on to the <strong>International Mountain Museum</strong>, where life-size figures of climbers and mountain peoples, old equipment and a climbing wall bring the Himalaya to life.",
      "Older children with a head for heights can fly tandem from Sarangkot with a paragliding pilot, or ride the ZipFlyer, one of the world's steepest ziplines, subject to the operators' age and weight limits (see the add-ons and ask us in advance). The evening is free in Lakeside. Overnight in Pokhara.",
    ],
  },
  cost: { vehicle: [50, 60, 80, 120], group: GUIDE_DAY, perPerson: 12 + FEE.pokharaMuseums, room: ROOM.pokhara },
  tags: ["pokhara", "family"],
};

const family = build({
  title: "Nepal Family Tour",
  region: FAMILY_REGION,
  kind: "city",
  start: KATHMANDU,
  startEnd: "Kathmandu (Tribhuvan International Airport)",
  segs: [arriveKathmandu(), ktmSights, toChitwan("kathmandu"), chitwanFull, chitwanToPokhara, pokharaSights, familyPokhara, flyPokharaKtm("bhaktapur"), ktmDepart],
  overview: [
    "The <strong>Nepal Family Tour</strong> is nine days of Nepal at a pace that suits children and parents alike: the monkeys and prayer wheels of Swayambhunath and the great stupa of Boudhanath in <strong>Kathmandu</strong>, two nights in the jungle of <strong>Chitwan National Park</strong>, with rhinos, elephants and a dugout canoe, and three nights by the lake in <strong>Pokhara</strong>, with boats, bicycles, caves and the sunrise over the Annapurnas.",
    "There is no altitude and no long walking, the drives are broken with plenty of stops, and every day has free time for a swim, a rest or an ice cream by the lake. We use family-friendly hotels with family or connecting rooms, provide child seats in the vehicle on request, and our guides know how to keep young travellers interested. It ends with the flight back to Kathmandu along the mountains and an afternoon at Bhaktapur's Pottery Square, where children can try the potter's wheel.",
  ],
  hero: "phewaBoats",
  gallery: ["phewaBoats", "elephants", "rhino", "boudhaWheel", "sarangkotTower", "deer", "phewaDawn", "bhaktapurSquare", "paraglider"],
  departure: "friday",
  route: "Kathmandu, Chitwan, Pokhara and Bhaktapur",
  similar: ["educational-tour-in-nepal", "kathmandu-pokhara-chitwan-tour-8-days", "pokhara-and-chitwan-tour-7-days"],
  faqs: [
    {
      question: "Can children ride in the jeep and canoe in Chitwan?",
      answer:
        "Yes. Children can join the canoe ride and the jeep safari with a parent; life jackets are provided on the river. The naturalist may ask that the youngest skip the jungle walk, which is on foot in the forest, and offer a walk along the river or a visit to the elephants instead.",
    },
  ],
  meta: {
    description: "Nine-day Nepal family tour: Kathmandu's stupas, rhinos and elephants in Chitwan, and boats, caves and mountain views in Pokhara, at an easy pace.",
    keywords: ["Nepal family tour", "family holiday in Nepal", "Nepal tour with kids", "family trip Kathmandu Chitwan Pokhara", "Nepal family package", "kid-friendly Nepal tour"],
    tags: ["Family Tour", "Kathmandu", "Chitwan", "Pokhara", "Kids"],
  },
});

export const HOLIDAY_TOURS = [grandDiscovery, culturalNature, wildlifeCultural, countryDiscovery];
export const EDUCATION_TOURS = [educational];
export const FAMILY_TOURS = [family];
