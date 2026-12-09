/**
 * The trek-and-tour packages the user listed on 2026-11-12 under "Trekking
 * and Tour", in their order, as one region on /tour. Built by
 * `scripts/create-tour-packages.mts --set trek-tours`.
 *
 * No lengths were given, so each trip is the standalone trek's own days plus
 * the tour around it:
 *  - Annapurna treks (Poon Hill, Mardi Himal, ABC) start and end in Pokhara,
 *    so the trip loops Kathmandu → Chitwan → Pokhara → trek → flight back to
 *    Kathmandu, which drives 305 km instead of 505 km for the reverse order.
 *  - Everest and Langtang treks start and end in Kathmandu, so the tour
 *    follows the trek: Kathmandu → Chitwan → Pokhara → flight back.
 *  - The Poon Hill and Seti rafting trip drives to Pokhara, rafts the morning
 *    after the trek and flies back.
 * Every trip starts with an arrival day and a sightseeing day in Kathmandu
 * and ends with the flight from Pokhara, an afternoon in Bhaktapur and the
 * departure day. Paragliding in Pokhara is the first add-on on every page.
 */
import {
  arriveKathmandu,
  chitwanFull,
  chitwanToPokhara,
  flyPokharaKtm,
  ktmDepart,
  ktmSights,
  pokharaSights,
  toChitwan,
} from "../nepal-tours/days-city";
import { KATHMANDU } from "../nepal-tours/places";
import type { TourPackage } from "../tour-packages/types";
import { buildTrekTour, type TrekTourSpec } from "./build";
import {
  CLOSE_LANGTANG,
  CLOSE_LUKLA,
  CLOSE_POKHARA,
  chitwanToPokharaBriefing,
  ktmSightsBefore,
  ktmToPokharaBriefing,
  setiRafting,
  trekSegs,
} from "./days";
import { CITY_PHOTOS as C, TREK_PHOTOS as T } from "./photos";

export const REGION = { name: "Trekking and Tour", slug: "trekking-and-tour" };

type Spec = Omit<TrekTourSpec, "region" | "start">;
const spec = (s: Spec): TrekTourSpec => ({ region: REGION, start: KATHMANDU, ...s });

/** Kathmandu, Chitwan, then Pokhara the evening before an Annapurna trek. */
const BEFORE_ANNAPURNA = [arriveKathmandu(), ktmSights, toChitwan("kathmandu"), chitwanFull, chitwanToPokharaBriefing];
/** Back from an Everest or Langtang trek: Chitwan, Pokhara and the flight to Kathmandu. */
const AFTER_KATHMANDU_TREK = [toChitwan("kathmandu"), chitwanFull, chitwanToPokhara, pokharaSights, flyPokharaKtm("bhaktapur"), ktmDepart];
const FLY_HOME = [flyPokharaKtm("bhaktapur"), ktmDepart];

const SAFARI: [string, string] = ["Jeep Safari in Chitwan", "Rhinos, deer and crocodiles in Nepal's first national park, a UNESCO World Heritage Site."];
const SARANGKOT: [string, string] = ["Sunrise at Sarangkot", "The Annapurnas, Dhaulagiri and Machhapuchhre at dawn from the ridge above Pokhara."];
const KTM_SITES: [string, string] = ["Kathmandu's World Heritage Sites", "Swayambhunath, Kathmandu Durbar Square, Pashupatinath and Boudhanath in one guided day."];
const POON_HILL: [string, string] = ["Sunrise on Poon Hill", "Dhaulagiri, Annapurna I, Machhapuchhre and more than twenty peaks at dawn from 3,210 m."];
const VILLAGES: [string, string] = ["Magar and Gurung Villages", "The stone staircase of Ulleri and the slate-roofed lanes of Ghandruk."];

/** The tour after an Everest or Langtang trek, for the second overview paragraph. */
const AFTER_TOUR =
  "Back in Kathmandu, the trip heads south to <strong>Chitwan National Park</strong> for a canoe ride, a jungle walk and a jeep safari among rhinos and crocodiles, then west to <strong>Pokhara</strong> for the sunrise over the Annapurnas from Sarangkot, the World Peace Pagoda and a boat on Phewa Lake. You fly back to Kathmandu along the Himalaya, with an afternoon in the royal city of Bhaktapur before your flight home.";
const PARAGLIDING = "Paragliding over Phewa Lake can be added on the Pokhara sightseeing day.";

const TOURS: TrekTourSpec[] = [
  // 1 ─────────────────────────────────────────────────────────────────────────
  spec({
    title: "Poon Hill Trek and Chitwan Tour",
    trek: "poonHill",
    segs: [...BEFORE_ANNAPURNA, ...trekSegs("poonHill", CLOSE_POKHARA.fly), ...FLY_HOME],
    chitwan: true,
    pokharaTour: false,
    overview: [
      "The <strong>Poon Hill Trek and Chitwan Tour</strong> puts Nepal's favourite short trek and its best-known national park into one trip. After a day among the temples and stupas of Kathmandu you drive south to <strong>Chitwan National Park</strong> for a canoe ride, a jungle walk and a jeep safari in search of rhinos, then west to Pokhara for the four-day <strong>Ghorepani Poon Hill trek</strong>: up through Magar and Gurung villages and rhododendron forest to the dawn view of Dhaulagiri, the Annapurnas and Machhapuchhre from <strong>Poon Hill (3,210 m)</strong>.",
      "The trail comes down through the Gurung village of Ghandruk, and the next morning you fly back to Kathmandu along the Himalaya, with an afternoon in the royal city of Bhaktapur before your flight home. The trek is easy, with short days and comfortable teahouses, and the rest of the trip is by private vehicle with your own guides, so it suits first-time trekkers, families with older children and anyone who wants the mountains and the jungle in under two weeks. Paragliding over Phewa Lake can be added in Pokhara.",
    ],
    highlights: [POON_HILL, SAFARI, VILLAGES, KTM_SITES, ["Mountain Flight and Bhaktapur", "Twenty-five minutes along the Himalaya from Pokhara, then the valley's best-preserved royal city."]],
    gallery: [...T.poonHill.slice(0, 5), C.chitwan[0], C.chitwan[1], C.pokhara[0], C.pokhara[1], ...C.kathmandu],
    departure: "friday",
    difficulty: "easy",
    route: "Kathmandu, Chitwan, Pokhara, Ghorepani, Poon Hill, Ghandruk and Bhaktapur",
    similar: ["poon-hill-trek-and-1-day-rafting-on-the-seti-river", "mardi-himal-trek-with-chitwan-tour", "kathmandu-pokhara-chitwan-tour-8-days"],
    meta: {
      description: "11-day Poon Hill trek and Chitwan tour: Kathmandu's heritage sites, a jungle safari in Chitwan and the Poon Hill sunrise trek from Pokhara. Private guides.",
      keywords: ["Poon Hill trek and Chitwan tour", "Poon Hill trek with Chitwan safari", "Ghorepani Poon Hill trek", "Chitwan jungle safari", "Nepal trek and tour package", "Kathmandu Chitwan Pokhara tour"],
      tags: ["Poon Hill", "Chitwan", "Trek and Tour", "Annapurna", "Jungle Safari"],
    },
  }),

  // 2 ─────────────────────────────────────────────────────────────────────────
  spec({
    title: "Poon Hill Trek and 1 Day Rafting on the Seti River",
    trek: "poonHill",
    segs: [arriveKathmandu(), ktmSights, ktmToPokharaBriefing, ...trekSegs("poonHill", CLOSE_POKHARA.raft), setiRafting, ...FLY_HOME],
    chitwan: false,
    pokharaTour: false,
    rafting: true,
    drivesToPokhara: true,
    overview: [
      "The <strong>Poon Hill Trek and 1 Day Rafting on the Seti River</strong> combines the classic short trek of the Annapurna foothills with a day of white water. After a day at Kathmandu's World Heritage Sites you drive west to Pokhara and walk the four-day <strong>Ghorepani Poon Hill trek</strong>: up the stone staircase of Ulleri to Ghorepani, the dawn view of Dhaulagiri and the Annapurnas from <strong>Poon Hill (3,210 m)</strong>, and down through the Gurung village of Ghandruk.",
      "Back in Pokhara you spend a morning rafting the <strong>Upper Seti</strong>, the milky glacial river of Pokhara's gorge, half an hour from Lakeside: about 8 km of grade III and IV rapids with licensed river guides and a safety kayaker, and no experience needed. The afternoon is free for paragliding from Sarangkot, which can be added to the trip, and the next morning you fly back to Kathmandu along the Himalaya, with an afternoon in Bhaktapur. The Seti is rafted from October to May.",
    ],
    highlights: [
      POON_HILL,
      ["Rafting the Upper Seti", "A morning of continuous grade III to IV rapids on Pokhara's milky glacial river."],
      VILLAGES,
      ["Lakeside, Pokhara", "Evenings on the shore of Phewa Lake, and a free afternoon for paragliding."],
      ["Kathmandu and Bhaktapur", "Kathmandu's four great World Heritage Sites and the valley's best-preserved royal city."],
    ],
    gallery: [...T.poonHill, ...C.lakeside, ...C.kathmandu],
    departure: "sunday",
    difficulty: "moderate",
    route: "Kathmandu, Pokhara, Ghorepani, Poon Hill, Ghandruk, the Upper Seti and Bhaktapur",
    similar: ["poon-hill-trek-and-chitwan-tour", "seti-river-rafting", "mardi-himal-trek-with-chitwan-tour"],
    meta: {
      description: "10-day Poon Hill trek and Seti River rafting: Kathmandu sightseeing, the Poon Hill sunrise trek and a day of white water on the Upper Seti from Pokhara.",
      keywords: ["Poon Hill trek and rafting", "Seti River rafting", "Poon Hill trek with rafting", "Upper Seti rafting Pokhara", "Ghorepani Poon Hill trek", "Nepal trek and rafting package"],
      tags: ["Poon Hill", "Rafting", "Trek and Tour", "Annapurna", "Pokhara"],
    },
  }),

  // 3 ─────────────────────────────────────────────────────────────────────────
  spec({
    title: "Mardi Himal Trek with Chitwan Tour",
    trek: "mardi",
    segs: [...BEFORE_ANNAPURNA, ...trekSegs("mardi", CLOSE_POKHARA.fly), ...FLY_HOME],
    chitwan: true,
    pokharaTour: false,
    overview: [
      "The <strong>Mardi Himal Trek with Chitwan Tour</strong> pairs a quiet ridge trek beneath Machhapuchhre with a few days in the jungle. After a day among the temples and stupas of Kathmandu you drive south to <strong>Chitwan National Park</strong> for a canoe ride, a jungle walk and a jeep safari among rhinos and crocodiles, then on to Pokhara for the five-day <strong>Mardi Himal trek</strong>: through rhododendron forest to <strong>High Camp (3,580 m)</strong>, face to face with the Fishtail, and up to <strong>Mardi Himal Base Camp (4,500 m)</strong> beneath its ice.",
      "The trail comes down through the Gurung village of Siding, and the next morning you fly back to Kathmandu along the Himalaya, with an afternoon in Bhaktapur before your flight home. The trek is moderate, with steep days and simple teahouses, while the rest of the trip is by private vehicle with your own guides. Paragliding over Phewa Lake can be added in Pokhara.",
    ],
    highlights: [
      ["Face to Face with Machhapuchhre", "Two nights at High Camp (3,580 m), with the Fishtail filling the sky at sunset and sunrise."],
      ["Mardi Himal Base Camp", "A bare shelf at 4,500 m beneath the ice of Mardi Himal, reached by few trekkers."],
      SAFARI,
      ["Rhododendron Ridge", "Moss-hung forest of rhododendron and oak between Pitam Deurali and High Camp, red with flowers in spring."],
      KTM_SITES,
    ],
    gallery: [...T.mardi, C.chitwan[0], C.chitwan[1], C.pokhara[0], C.pokhara[1], ...C.kathmandu],
    departure: "monday",
    difficulty: "moderate",
    route: "Kathmandu, Chitwan, Pokhara, the Mardi Himal ridge, Mardi Himal Base Camp and Bhaktapur",
    similar: ["poon-hill-trek-and-chitwan-tour", "annapurna-base-camp-trek-with-chitwan-tour", "kathmandu-pokhara-chitwan-tour-8-days"],
    meta: {
      description: "12-day Mardi Himal trek and Chitwan tour: Kathmandu, a jungle safari in Chitwan and the ridge trek to High Camp and Mardi Himal Base Camp. Private guides.",
      keywords: ["Mardi Himal trek with Chitwan tour", "Mardi trek with Chitwan tour", "Mardi Himal Base Camp trek", "Chitwan jungle safari", "Nepal trek and tour package", "Mardi Himal trek package"],
      tags: ["Mardi Himal", "Chitwan", "Trek and Tour", "Annapurna", "Jungle Safari"],
    },
  }),

  // 4 ─────────────────────────────────────────────────────────────────────────
  spec({
    title: "Annapurna Base Camp Trek with Chitwan Tour",
    trek: "abc",
    segs: [...BEFORE_ANNAPURNA, ...trekSegs("abc", CLOSE_POKHARA.fly), ...FLY_HOME],
    chitwan: true,
    pokharaTour: false,
    overview: [
      "The <strong>Annapurna Base Camp Trek with Chitwan Tour</strong> takes you from the lowland jungle to the heart of the Annapurna Sanctuary. After a day at Kathmandu's World Heritage Sites you drive south to <strong>Chitwan National Park</strong> for a canoe ride, a jungle walk and a jeep safari among rhinos and crocodiles, then on to Pokhara for the seven-day <strong>Annapurna Base Camp trek</strong>: through the Gurung villages of Ghandruk and Chhomrong and up the gorge of the Modi Khola to <strong>Annapurna Base Camp (4,130 m)</strong>, ringed by Annapurna I, Annapurna South, Hiunchuli and Machhapuchhre.",
      "The way down passes the hot springs at Jhinu Danda, and the morning after the trek you fly back to Kathmandu along the Himalaya, with an afternoon in Bhaktapur before your flight home. The trek is moderate, with long days of stone steps and a night above 4,000 m, while the rest of the trip is by private vehicle with your own guides. Paragliding over Phewa Lake can be added in Pokhara.",
    ],
    highlights: [
      ["A Night at Annapurna Base Camp", "Sunrise on the south face of Annapurna I and the ring of peaks around the sanctuary."],
      ["Machhapuchhre Base Camp", "The Fishtail towering above the trail as the gorge opens into the sanctuary."],
      SAFARI,
      ["Ghandruk and Chhomrong", "Slate-roofed Gurung villages facing Annapurna South, with the Gurung Museum in Ghandruk."],
      KTM_SITES,
    ],
    gallery: [...T.abc, C.chitwan[0], C.chitwan[1], C.pokhara[0], C.pokhara[1], ...C.kathmandu],
    departure: "tuesday",
    difficulty: "moderate",
    route: "Kathmandu, Chitwan, Pokhara, Ghandruk, Chhomrong, Annapurna Base Camp, Jhinu Danda and Bhaktapur",
    similar: ["mardi-himal-trek-with-chitwan-tour", "poon-hill-trek-and-chitwan-tour", "annapurna-base-camp-trek"],
    meta: {
      description: "14-day Annapurna Base Camp trek with Chitwan tour: Kathmandu, a Chitwan jungle safari and the trek to the Annapurna Sanctuary from Pokhara. Private guides.",
      keywords: ["Annapurna Base Camp trek with Chitwan tour", "ABC trek and Chitwan safari", "Annapurna Base Camp trek", "ABC trek package", "Chitwan jungle safari", "Nepal trek and tour package"],
      tags: ["Annapurna Base Camp", "Chitwan", "Trek and Tour", "Annapurna", "Jungle Safari"],
    },
  }),

  // 5 ─────────────────────────────────────────────────────────────────────────
  spec({
    title: "Everest View Trek with Pokhara and Chitwan Tour",
    trek: "everestView",
    segs: [arriveKathmandu(), ktmSightsBefore("everest"), ...trekSegs("everestView", CLOSE_LUKLA), ...AFTER_KATHMANDU_TREK],
    chitwan: true,
    pokharaTour: true,
    overview: [
      "The <strong>Everest View Trek with Pokhara and Chitwan Tour</strong> fits Everest, the jungle and the lakes into two weeks. After a day at Kathmandu's World Heritage Sites you fly to Lukla for the five-day <strong>Everest View trek</strong>: up the Dudh Koshi to Namche Bazaar, the Sherpa capital, and on to the terrace of the <strong>Everest View Hotel (3,880 m)</strong>, which looks straight up the valley to Everest, Lhotse and Ama Dablam, with a visit to the Hillary School at Khumjung on the way back.",
      `${AFTER_TOUR} The trek is moderate and never higher than 3,880 m, and the rest of the trip is by private vehicle with your own guides. ${PARAGLIDING}`,
    ],
    highlights: [
      ["Everest from the Everest View Hotel", "Everest, Lhotse and Ama Dablam from the terrace at 3,880 m."],
      ["Namche Bazaar and Khumjung", "The Sherpa capital and the village of the Hillary School."],
      ["Flight to Lukla", "A short, spectacular flight along the Himalaya to the mountain airstrip at 2,860 m."],
      SAFARI,
      SARANGKOT,
    ],
    gallery: [...T.everestView, C.chitwan[0], C.chitwan[1], ...C.pokhara, C.kathmandu[0]],
    departure: "wednesday",
    difficulty: "moderate",
    route: "Kathmandu, Lukla, Namche Bazaar, the Everest View Hotel, Khumjung, Chitwan, Pokhara and Bhaktapur",
    similar: ["everest-base-camp-trek-with-pokhara-and-chitwan-tour", "langtang-valley-trek-with-pokhara-and-chitwan-tour", "kathmandu-pokhara-chitwan-tour-8-days"],
    meta: {
      description: "13-day Everest View trek with Pokhara and Chitwan: fly to Lukla, see Everest from above Namche, then a Chitwan safari and Pokhara sightseeing.",
      keywords: ["Everest View trek with Pokhara and Chitwan tour", "Everest View trek and Chitwan", "Everest View trek", "Everest trek and tour package", "Chitwan jungle safari", "Pokhara sightseeing tour"],
      tags: ["Everest View", "Chitwan", "Pokhara", "Trek and Tour", "Everest Region"],
    },
  }),

  // 6 ─────────────────────────────────────────────────────────────────────────
  spec({
    title: "Everest Base Camp Trek with Pokhara and Chitwan Tour",
    trek: "ebc",
    segs: [arriveKathmandu(), ktmSightsBefore("everest"), ...trekSegs("ebc", CLOSE_LUKLA), ...AFTER_KATHMANDU_TREK],
    chitwan: true,
    pokharaTour: true,
    overview: [
      "The <strong>Everest Base Camp Trek with Pokhara and Chitwan Tour</strong> is the classic trek to the foot of the world's highest mountain, followed by the jungle and the lakes to recover. After a day at Kathmandu's World Heritage Sites you fly to Lukla and walk the twelve-day <strong>Everest Base Camp trek</strong>: up the Dudh Koshi to Namche Bazaar, past the monastery of Tengboche to Dingboche, with two acclimatisation days, and along the Khumbu Glacier to <strong>Everest Base Camp (5,364 m)</strong> and the dawn view of Everest from <strong>Kala Patthar (5,545 m)</strong>.",
      `${AFTER_TOUR} The trek is challenging, with two nights near 5,000 m, but the days after it are easy, and the rest of the trip is by private vehicle with your own guides. ${PARAGLIDING}`,
    ],
    highlights: [
      ["Everest Base Camp", "The foot of the Khumbu Icefall at 5,364 m, where the expeditions set off for the summit."],
      ["Sunrise from Kala Patthar", "The classic view of Everest from top to bottom, from the highest point of the trek at 5,545 m."],
      ["Tengboche Monastery", "The spiritual centre of the Khumbu, with Ama Dablam framed behind it."],
      SAFARI,
      SARANGKOT,
    ],
    gallery: [...T.ebc, C.chitwan[0], C.chitwan[1], C.pokhara[0], C.pokhara[1], C.kathmandu[0]],
    departure: "thursday",
    difficulty: "challenging",
    route: "Kathmandu, Lukla, Namche Bazaar, Tengboche, Dingboche, Everest Base Camp, Kala Patthar, Chitwan, Pokhara and Bhaktapur",
    similar: ["everest-view-trek-with-pokhara-and-chitwan-tour", "langtang-valley-trek-with-pokhara-and-chitwan-tour", "everest-base-camp-trek"],
    meta: {
      description: "20-day Everest Base Camp trek with Pokhara and Chitwan: EBC and Kala Patthar from Lukla, then a Chitwan safari and Pokhara to recover. Private guides.",
      keywords: ["Everest Base Camp trek with Pokhara and Chitwan tour", "EBC trek and Chitwan safari", "Everest Base Camp trek", "EBC trek package", "Nepal trek and tour package", "Chitwan jungle safari"],
      tags: ["Everest Base Camp", "Chitwan", "Pokhara", "Trek and Tour", "Everest Region"],
    },
  }),

  // 7 ─────────────────────────────────────────────────────────────────────────
  spec({
    title: "Langtang Valley Trek with Pokhara and Chitwan Tour",
    trek: "langtang",
    segs: [arriveKathmandu(), ktmSightsBefore("langtang"), ...trekSegs("langtang", CLOSE_LANGTANG), ...AFTER_KATHMANDU_TREK],
    chitwan: true,
    pokharaTour: true,
    overview: [
      "The <strong>Langtang Valley Trek with Pokhara and Chitwan Tour</strong> combines the closest major trek to Kathmandu with Nepal's jungle and lake country. After a day at Kathmandu's World Heritage Sites you drive north to Syabru Besi for the eight-day <strong>Langtang Valley trek</strong>: up through forest to Langtang Village and <strong>Kyanjin Gompa (3,870 m)</strong> at the head of the valley, with a day to climb <strong>Kyanjin Ri (4,773 m)</strong> for the view of Langtang Lirung and its glaciers.",
      `${AFTER_TOUR} The trek is moderate, through Tamang villages with simple teahouses, and the rest of the trip is by private vehicle with your own guides. ${PARAGLIDING}`,
    ],
    highlights: [
      ["Kyanjin Ri", "Langtang Lirung and its glaciers from the summit at 4,773 m, above the head of the valley."],
      ["Kyanjin Gompa", "The monastery and yak-cheese factory of the highest village in the valley."],
      ["Tamang Villages", "Stone houses, mani walls and prayer flags on a trail far quieter than Everest or Annapurna."],
      SAFARI,
      SARANGKOT,
    ],
    gallery: [...T.langtang, C.chitwan[0], C.chitwan[1], C.pokhara[0], C.pokhara[1], C.kathmandu[0]],
    departure: "saturday",
    difficulty: "moderate",
    route: "Kathmandu, Syabru Besi, Lama Hotel, Langtang Village, Kyanjin Gompa, Kyanjin Ri, Chitwan, Pokhara and Bhaktapur",
    similar: ["gosaikunda-lake-trek-with-pokhara-and-chitwan-tour", "everest-view-trek-with-pokhara-and-chitwan-tour", "langtang-valley-trek"],
    meta: {
      description: "16-day Langtang Valley trek with Pokhara and Chitwan: Kyanjin Gompa and Kyanjin Ri, then a Chitwan jungle safari and Pokhara sightseeing. Private guides.",
      keywords: ["Langtang Valley trek with Pokhara and Chitwan tour", "Langtang trek and Chitwan", "Langtang Valley trek", "Langtang trek package", "Chitwan jungle safari", "Nepal trek and tour package"],
      tags: ["Langtang", "Chitwan", "Pokhara", "Trek and Tour", "Langtang Region"],
    },
  }),

  // 8 ─────────────────────────────────────────────────────────────────────────
  spec({
    title: "Gosaikunda Lake Trek with Pokhara and Chitwan Tour",
    trek: "gosaikunda",
    segs: [arriveKathmandu(), ktmSightsBefore("gosaikunda"), ...trekSegs("gosaikunda", CLOSE_LANGTANG), ...AFTER_KATHMANDU_TREK],
    chitwan: true,
    pokharaTour: true,
    overview: [
      "The <strong>Gosaikunda Lake Trek with Pokhara and Chitwan Tour</strong> pairs a pilgrim trail to Nepal's most sacred high lakes with the jungle and the lakeside. After a day at Kathmandu's World Heritage Sites you drive north to Dhunche for the six-day <strong>Gosaikunda Lake trek</strong>: up through forest to Chandanbari and the viewpoint ridge of Laurebina, and on past the smaller lakes to <strong>Gosaikunda (4,380 m)</strong>, the lake Hindus believe Shiva made with his trident, where you spend the night by the shore.",
      `${AFTER_TOUR} The trek is moderate, with a steep climb and a long descent, and the rest of the trip is by private vehicle with your own guides. ${PARAGLIDING}`,
    ],
    highlights: [
      ["A Night at Gosaikunda", "The sacred lake at 4,380 m, with its Shiva shrine and the pilgrims' cairns on the shore."],
      ["Laurebina Viewpoint", "Langtang, Ganesh Himal and, on clear mornings, Manaslu and the Annapurnas from the ridge."],
      ["Chandanbari", "The forest village of Sing Gompa, with its small monastery and yak-cheese factory."],
      SAFARI,
      SARANGKOT,
    ],
    gallery: [...T.gosaikunda, C.chitwan[0], C.chitwan[1], C.pokhara[0], C.pokhara[1], C.kathmandu[0]],
    departure: "sunday",
    difficulty: "moderate",
    route: "Kathmandu, Dhunche, Chandanbari, Laurebina, Gosaikunda, Chitwan, Pokhara and Bhaktapur",
    similar: ["langtang-valley-trek-with-pokhara-and-chitwan-tour", "everest-view-trek-with-pokhara-and-chitwan-tour", "gosaikunda-lake-trek"],
    meta: {
      description: "14-day Gosaikunda Lake trek with Pokhara and Chitwan: the sacred lakes of Langtang National Park, a Chitwan jungle safari and Pokhara sightseeing.",
      keywords: ["Gosaikunda Lake trek with Pokhara and Chitwan tour", "Gosaikunda trek and Chitwan", "Gosaikunda Lake trek", "Gosaikunda trek package", "Chitwan jungle safari", "Nepal trek and tour package"],
      tags: ["Gosaikunda", "Chitwan", "Pokhara", "Trek and Tour", "Langtang Region"],
    },
  }),
];

export const TREK_TOURS: TourPackage[] = TOURS.map(buildTrekTour);
