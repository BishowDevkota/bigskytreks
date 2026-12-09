/**
 * The multi-city tours, in the user's eight groups, each group its own
 * region on /tour. Day counts and hike variants are exactly as listed:
 * the "with 1 Day Hike" and "with 2 Day Hike" versions extend the longer of
 * each group's two base tours by a day hike or an overnight hike from Pokhara.
 *
 * The shorter tours that end in Pokhara fly back to Kathmandu on the
 * morning of departure; the longer ones fly back the day before, so there is
 * a night in hand before the flight home.
 */
import { build, slugify, type Region, type Spec, type Weekday } from "./build";
import {
  arriveKathmandu,
  arrivePokharaAirport,
  bardiyaJeep,
  bardiyaRaft,
  bardiyaToKathmandu,
  bardiyaWalk,
  bhaktapurNagarkot,
  chitwanFull,
  chitwanToKathmandu,
  chitwanToPokhara,
  dayHike,
  departPokharaAirport,
  flyPokharaDepart,
  flyPokharaKtm,
  flyToBardiya,
  hikeAustralianCampToPokhara,
  hikeToAustralianCamp,
  ktmDepart,
  ktmSights,
  ktmToPokhara,
  nagarkotChanguKtm,
  nagarkotDepart,
  patanBhaktapur,
  patanVillages,
  pokharaSights,
  pokharaToBardiya,
  pokharaValley,
  toChitwan,
} from "./days-city";
import { KATHMANDU, POKHARA_AIRPORT, type PhotoKey } from "./places";
import type { Seg } from "./types";

export const REGION = {
  nagarkot: { name: "Kathmandu and Nagarkot Tour", slug: "kathmandu-and-nagarkot-tour" },
  kp: { name: "Kathmandu Pokhara Tour", slug: "kathmandu-pokhara-tour" },
  kpc: { name: "Kathmandu Pokhara Chitwan Tour", slug: "kathmandu-pokhara-chitwan-tour" },
  kc: { name: "Kathmandu Chitwan Tour", slug: "kathmandu-chitwan-tour" },
  kpcn: { name: "Kathmandu Pokhara Chitwan Nagarkot Tour", slug: "kathmandu-pokhara-chitwan-nagarkot-tour" },
  pc: { name: "Pokhara and Chitwan Tour", slug: "pokhara-and-chitwan-tour" },
  kb: { name: "Kathmandu Bardiya Tour", slug: "kathmandu-bardiya-tour" },
  kpb: { name: "Kathmandu Pokhara Bardiya Tour", slug: "kathmandu-pokhara-bardiya-tour" },
} satisfies Record<string, Region>;

type Hike = 0 | 1 | 2;
const hikeSuffix = (h: Hike) => (h ? ` with ${h} Day Hike from Pokhara` : "");
const hikeSegs = (h: Hike): Seg[] => (h === 1 ? [dayHike] : h === 2 ? [hikeToAustralianCamp, hikeAustralianCampToPokhara] : []);
const slugOf = (title: string) => slugify(title);
/** "Kathmandu, Chitwan, Pokhara and Bhaktapur" */
const list = (...items: (string | false)[]) => {
  const xs = items.filter(Boolean) as string[];
  return xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}` : xs[0];
};

const HIKE_SENTENCE: Record<Hike, string> = {
  0: "",
  1: " It adds a <strong>day hike from Pokhara</strong>: up through rhododendron forest from Kande to Australian Camp, with its close view of Annapurna South and Machhapuchhre, along the ridge to the Gurung village of Dhampus and down the old stone staircase to the road.",
  2: " It adds a <strong>night in the hills above Pokhara</strong>: a short hike from Kande to Australian Camp, where you watch the sunset and the sunrise on the Annapurnas from a lodge on the meadow, and the walk down through the Gurung village of Dhampus the next morning.",
};

const HIKE_FIT: Record<Hike, string> = {
  0: "There is no altitude to worry about and nothing more strenuous than a walk round a temple square",
  1: "The hike is the only exercise, about four hours with one steady climb, and anyone in reasonable health can manage it",
  2: "The hike is short on both days, an hour up and three hours down, at around 2,000 m, and anyone in reasonable health can manage it",
};

const COMMON_TAIL =
  "You travel in a private vehicle with your own licensed guide, stay in comfortable 3-star hotels, and can start on any date; it suits first-time visitors, couples, families and anyone with a few days before or after a trek.";

function spec(s: Omit<Spec, "slug" | "kind" | "start" | "startEnd"> & { start?: Spec["start"]; startEnd?: string }): Spec {
  return { kind: "city", start: s.start ?? KATHMANDU, startEnd: s.startEnd ?? "Kathmandu (Tribhuvan International Airport)", ...s };
}

// ── 1. Kathmandu and Nagarkot ───────────────────────────────────────────────

const NAGARKOT_TOURS = ([4, 5, 6] as const).map((n) => {
  const title = `Kathmandu and Nagarkot Tour ${n} Days`;
  const segs: Seg[] = {
    4: [arriveKathmandu(), ktmSights, bhaktapurNagarkot, nagarkotDepart],
    5: [arriveKathmandu(), ktmSights, bhaktapurNagarkot, nagarkotChanguKtm, ktmDepart],
    6: [arriveKathmandu(), ktmSights, patanVillages, bhaktapurNagarkot, nagarkotChanguKtm, ktmDepart],
  }[n];
  const plan = {
    4: "After a day at Swayambhunath, Kathmandu Durbar Square, Pashupatinath and Boudhanath, you drive east to the royal city of Bhaktapur and up to <strong>Nagarkot</strong> on the rim of the valley for the sunset and, the next morning, the sunrise over the Himalaya, before the hour's drive down to the airport.",
    5: "After a day at Swayambhunath, Kathmandu Durbar Square, Pashupatinath and Boudhanath, you drive east to the royal city of Bhaktapur and up to <strong>Nagarkot</strong> for the sunset and sunrise over the Himalaya, then walk down the ridge through villages and pine forest to <strong>Changu Narayan</strong>, the oldest temple in the valley, with a last night in Kathmandu before your flight.",
    6: "It covers all seven of the valley's UNESCO monument zones at an unhurried pace: Kathmandu's four great sites, a day in Patan and the Newar villages of Bungamati and Khokana, Bhaktapur and a night at <strong>Nagarkot</strong> for the sunrise over the Himalaya, and the walk down the ridge to <strong>Changu Narayan</strong>, with a last night in Kathmandu.",
  }[n];
  const zones = { 4: "five", 5: "six", 6: "all seven" }[n];
  return build(
    spec({
      title,
      region: REGION.nagarkot,
      segs,
      overview: [
        `The <strong>${title}</strong> brings together the heritage of the Kathmandu Valley and a night facing the Himalaya. ${plan}`,
        `It visits ${zones} of the seven monument zones that make the valley a UNESCO World Heritage Site. ${HIKE_FIT[0]}${n > 4 ? ", apart from the easy three-hour walk to Changu Narayan" : ""}. ${COMMON_TAIL}`,
      ],
      hero: ({ 4: "nagarkotRidge", 5: "nagarkotSunrise", 6: "bhaktapurSquare" } as Record<number, PhotoKey>)[n],
      gallery: ["nagarkotSunrise", "nagarkotRidge", "bhaktapurSquare", "nyatapola", "boudhaEvening", "pagodaArch", "riversideGhat", "nagarkotHillside"],
      departure: ({ 4: "friday", 5: "sunday", 6: "tuesday" } as Record<number, Weekday>)[n],
      route: n === 6 ? "Kathmandu, Patan, Bungamati, Khokana, Bhaktapur, Nagarkot and Changu Narayan" : n === 5 ? "Kathmandu, Bhaktapur, Nagarkot and Changu Narayan" : "Kathmandu, Bhaktapur and Nagarkot",
      startEnd: "Kathmandu (Tribhuvan International Airport)",
      similar: [4, 5, 6].filter((x) => x !== n).map((x) => slugOf(`Kathmandu and Nagarkot Tour ${x} Days`)).concat(["kathmandu-nagarkot-tour", "kathmandu-chitwan-nagarkot-tour-7-days", "kathmandu-valley-complete-cultural-tour"]),
      meta: {
        description: `${n}-day Kathmandu and Nagarkot tour: Kathmandu's World Heritage Sites, Bhaktapur and the Himalayan sunrise from Nagarkot, with private transport and guide.`,
        keywords: [`Kathmandu Nagarkot tour ${n} days`, "Kathmandu and Nagarkot tour package", "Nagarkot sunrise tour", "Kathmandu sightseeing tour", "Bhaktapur tour", "Nepal short tour"],
        tags: ["Kathmandu", "Nagarkot", "Bhaktapur", "Cultural Tour", "Short Tour"],
      },
    }),
  );
});

// ── 2. Kathmandu Pokhara ────────────────────────────────────────────────────

const KP_VARIANTS: { n: number; hike: Hike }[] = [
  { n: 5, hike: 0 },
  { n: 6, hike: 0 },
  { n: 7, hike: 1 },
  { n: 8, hike: 2 },
];
const kpTitle = (n: number, h: Hike) => `Kathmandu Pokhara Tour ${n} Days${hikeSuffix(h)}`;

const KP_TOURS = KP_VARIANTS.map(({ n, hike }) => {
  const title = kpTitle(n, hike);
  const short = n === 5;
  const segs: Seg[] = [
    arriveKathmandu(),
    ktmSights,
    ktmToPokhara,
    pokharaSights,
    ...hikeSegs(hike),
    ...(short ? [flyPokharaDepart] : [flyPokharaKtm("bhaktapur"), ktmDepart]),
  ];
  return build(
    spec({
      title,
      region: REGION.kp,
      segs,
      overview: [
        `The <strong>${title}</strong> pairs Nepal's capital with its lake city. A day among the temples and stupas of Kathmandu is followed by the scenic drive west along the Trishuli River to <strong>Pokhara</strong>, where you watch the sunrise over the Annapurnas from Sarangkot, visit the World Peace Pagoda and Davis Falls and row across Phewa Lake to the island temple of Tal Barahi.${HIKE_SENTENCE[hike]}`,
        `${short ? "On the last morning you fly back to Kathmandu, 25 minutes along the Himalaya, in time for your flight home." : "The flight back to Kathmandu, 25 minutes along the Himalaya, leaves an afternoon for the royal city of Bhaktapur and a last night in the capital before your flight home."} ${HIKE_FIT[hike]}. ${COMMON_TAIL}`,
      ],
      hero: ({ 5: "phewaDawn", 6: "sarangkotTower", 7: "australianCamp", 8: "sunriseClouds" } as Record<number, PhotoKey>)[n],
      gallery: [
        "phewaDawn",
        "sarangkotTower",
        ...(hike ? (["australianCamp", "dhampus"] as PhotoKey[]) : []),
        "peacePagoda",
        "phewaBoats",
        "boudhaEvening",
        "pagodaArch",
        ...(short ? [] : (["bhaktapurSquare"] as PhotoKey[])),
        "paraglider",
      ],
      departure: ({ 5: "saturday", 6: "monday", 7: "wednesday", 8: "thursday" } as Record<number, Weekday>)[n],
      route: list("Kathmandu", "Pokhara", hike > 0 && "Australian Camp", hike > 0 && "Dhampus", !short && "Bhaktapur"),
      similar: KP_VARIANTS.filter((v) => v.n !== n).map((v) => slugOf(kpTitle(v.n, v.hike))).concat([slugOf(`Kathmandu Pokhara Chitwan Tour ${n + 2} Days${hikeSuffix(hike)}`), "pokhara-city-tour", "australian-camp-dhampus-hike"]),
      meta: {
        description: `${n}-day Kathmandu Pokhara tour: Kathmandu's heritage sites, Sarangkot sunrise and Phewa Lake${hike ? `, plus a ${hike === 1 ? "day" : "2-day"} hike to Australian Camp` : ""}. Private transport and guide.`,
        keywords: [`Kathmandu Pokhara tour ${n} days`, "Kathmandu Pokhara tour package", ...(hike ? [`Kathmandu Pokhara tour with ${hike} day hike`, "Australian Camp hike from Pokhara"] : []), "Pokhara sightseeing tour", "Sarangkot sunrise", "Nepal tour package"],
        tags: ["Kathmandu", "Pokhara", "Cultural Tour", ...(hike ? ["Hiking"] : []), "Lake and Mountains"],
      },
    }),
  );
});

// ── 3. Kathmandu Pokhara Chitwan ────────────────────────────────────────────

const KPC_VARIANTS: { n: number; hike: Hike }[] = [
  { n: 7, hike: 0 },
  { n: 8, hike: 0 },
  { n: 9, hike: 1 },
  { n: 10, hike: 2 },
];
const kpcTitle = (n: number, h: Hike) => `Kathmandu Pokhara Chitwan Tour ${n} Days${hikeSuffix(h)}`;

const KPC_TOURS = KPC_VARIANTS.map(({ n, hike }) => {
  const title = kpcTitle(n, hike);
  const short = n === 7;
  const segs: Seg[] = [
    arriveKathmandu(),
    ktmSights,
    toChitwan("kathmandu"),
    chitwanFull,
    chitwanToPokhara,
    pokharaSights,
    ...hikeSegs(hike),
    ...(short ? [flyPokharaDepart] : [flyPokharaKtm("bhaktapur"), ktmDepart]),
  ];
  return build(
    spec({
      title,
      region: REGION.kpc,
      segs,
      overview: [
        `The <strong>${title}</strong> is Nepal's classic triangle: the heritage of Kathmandu, the wildlife of <strong>Chitwan National Park</strong> and the lakes and mountains of <strong>Pokhara</strong>. After a day at Kathmandu's World Heritage Sites you drive down to the jungle for two nights in Sauraha, with a canoe ride, a jungle walk and a jeep safari in search of rhinos, then on to Pokhara for the sunrise from Sarangkot and a boat on Phewa Lake.${HIKE_SENTENCE[hike]}`,
        `${short ? "On the last morning you fly back to Kathmandu, 25 minutes along the Himalaya, in time for your flight home." : "The flight back to Kathmandu leaves an afternoon for the royal city of Bhaktapur and a last night in the capital before your flight home."} ${HIKE_FIT[hike]}. ${COMMON_TAIL}`,
      ],
      hero: ({ 7: "rhino", 8: "phewaBoats", 9: "dhampus", 10: "australianCamp" } as Record<number, PhotoKey>)[n],
      gallery: [
        "rhino",
        "phewaDawn",
        "boudhaEvening",
        "elephants",
        ...(hike ? (["australianCamp", "dhampus"] as PhotoKey[]) : []),
        "sarangkotTower",
        "deer",
        "pagodaArch",
        "peacePagoda",
        ...(short ? [] : (["bhaktapurSquare"] as PhotoKey[])),
      ],
      departure: ({ 7: "sunday", 8: "tuesday", 9: "friday", 10: "monday" } as Record<number, Weekday>)[n],
      route: list("Kathmandu", "Chitwan", "Pokhara", hike > 0 && "Australian Camp", hike > 0 && "Dhampus", !short && "Bhaktapur"),
      similar: KPC_VARIANTS.filter((v) => v.n !== n).map((v) => slugOf(kpcTitle(v.n, v.hike))).concat([slugOf(`Kathmandu Pokhara Chitwan Nagarkot Tour ${n + 1} Days${hikeSuffix(hike)}`), "pokhara-kathmandu-chitwan-tour", "chitwan-tour"]),
      meta: {
        description: `${n}-day Kathmandu Pokhara Chitwan tour: heritage sites, a Chitwan jungle safari and Pokhara's lakes${hike ? `, with a ${hike === 1 ? "day" : "2-day"} hike from Pokhara` : ""}. Private transport and guide.`,
        keywords: [`Kathmandu Pokhara Chitwan tour ${n} days`, "Kathmandu Pokhara Chitwan tour package", ...(hike ? [`Kathmandu Pokhara Chitwan tour with ${hike} day hike`] : []), "Chitwan jungle safari", "Nepal golden triangle tour", "Nepal tour package"],
        tags: ["Kathmandu", "Pokhara", "Chitwan", "Wildlife", ...(hike ? ["Hiking"] : []), "Cultural Tour"],
      },
    }),
  );
});

// ── 4. Kathmandu Chitwan (and Nagarkot) ─────────────────────────────────────

type KcKey = "kc6" | "kc7" | "kcn7" | "kcn8";
const KC_DEF: Record<KcKey, { title: string; segs: Seg[]; hero: PhotoKey; departure: Weekday; route: string; plan: string; nagarkot: boolean }> = {
  kc6: {
    title: "Kathmandu Chitwan Tour 6 Days",
    segs: [arriveKathmandu(), ktmSights, toChitwan("kathmandu"), chitwanFull, chitwanToKathmandu, ktmDepart],
    hero: "tiger",
    departure: "wednesday",
    route: "Kathmandu and Chitwan National Park",
    plan: "After a day at Swayambhunath, Kathmandu Durbar Square, Pashupatinath and Boudhanath, you drive down to <strong>Chitwan National Park</strong> for two nights at a jungle resort in Sauraha: a Tharu village walk and sunset on the Rapti, then a full day of canoe ride, jungle walk, Elephant Breeding Centre and jeep safari, before the drive back to Kathmandu for a last night.",
    nagarkot: false,
  },
  kc7: {
    title: "Kathmandu Chitwan Tour 7 Days",
    segs: [arriveKathmandu(), ktmSights, patanBhaktapur, toChitwan("kathmandu"), chitwanFull, chitwanToKathmandu, ktmDepart],
    hero: "pagodaArch",
    departure: "saturday",
    route: "Kathmandu, Patan, Bhaktapur and Chitwan National Park",
    plan: "Two days in the valley take in Kathmandu's four great sites and the royal cities of Patan and Bhaktapur; then you drive down to <strong>Chitwan National Park</strong> for two nights at a jungle resort in Sauraha, with a Tharu village walk, a canoe ride, a jungle walk and a jeep safari, before the drive back to Kathmandu for a last night.",
    nagarkot: false,
  },
  kcn7: {
    title: "Kathmandu Chitwan Nagarkot Tour 7 Days",
    segs: [arriveKathmandu(), ktmSights, toChitwan("kathmandu"), chitwanFull, chitwanToKathmandu, bhaktapurNagarkot, nagarkotDepart],
    hero: "elephants",
    departure: "monday",
    route: "Kathmandu, Chitwan National Park, Bhaktapur and Nagarkot",
    plan: "After a day at Kathmandu's World Heritage Sites you drive down to <strong>Chitwan National Park</strong> for two nights in the jungle, with a canoe ride, a jungle walk and a jeep safari, then back to Kathmandu and on to Bhaktapur and <strong>Nagarkot</strong> on the rim of the valley, where the last night ends with the sunrise over the Himalaya, an hour from the airport.",
    nagarkot: true,
  },
  kcn8: {
    title: "Kathmandu Chitwan Nagarkot Tour 8 Days",
    segs: [arriveKathmandu(), ktmSights, patanVillages, toChitwan("kathmandu"), chitwanFull, chitwanToKathmandu, bhaktapurNagarkot, nagarkotDepart],
    hero: "nagarkotHillside",
    departure: "thursday",
    route: "Kathmandu, Patan, Bungamati, Chitwan National Park, Bhaktapur and Nagarkot",
    plan: "Two days in the valley take in Kathmandu's four great sites, Patan and the Newar villages of Bungamati and Khokana; then two nights in the jungle of <strong>Chitwan National Park</strong>, with a canoe ride, a jungle walk and a jeep safari, and finally Bhaktapur and a night at <strong>Nagarkot</strong>, where the tour ends with the sunrise over the Himalaya, an hour from the airport.",
    nagarkot: true,
  },
};

const KC_TOURS = (Object.keys(KC_DEF) as KcKey[]).map((k) => {
  const d = KC_DEF[k];
  return build(
    spec({
      title: d.title,
      region: REGION.kc,
      segs: d.segs,
      overview: [
        `The <strong>${d.title}</strong> combines the temples and stupas of the Kathmandu Valley with the wildlife of the lowland jungle. ${d.plan}`,
        `Chitwan is the easiest wildlife trip from Kathmandu: no flights, no altitude and no trekking, just a morning's drive down the Prithvi Highway to the plains. ${d.nagarkot ? "Ending at Nagarkot also means your last morning is spent facing the mountains rather than in the traffic of the city. " : ""}${COMMON_TAIL}`,
      ],
      hero: d.hero,
      gallery: d.nagarkot
        ? ["elephants", "nagarkotSunrise", "rhino", "boudhaEvening", "bhaktapurSquare", "deer", "nagarkotHillside", "pagodaArch"]
        : ["tiger", "rhino", "boudhaEvening", "pagodaArch", "elephants", "deer", "riversideGhat", ...(k === "kc7" ? (["bhaktapurSquare", "nyatapola"] as PhotoKey[]) : [])],
      departure: d.departure,
      route: d.route,
      similar: (Object.keys(KC_DEF) as KcKey[]).filter((x) => x !== k).map((x) => slugOf(KC_DEF[x].title)).concat(["chitwan-jungle-safari-3-days-from-kathmandu", "kathmandu-pokhara-chitwan-tour-7-days"]),
      meta: {
        description: `${d.segs.length}-day ${d.nagarkot ? "Kathmandu, Chitwan and Nagarkot" : "Kathmandu and Chitwan"} tour: heritage sites, a jungle safari in Chitwan${d.nagarkot ? " and the Nagarkot sunrise" : ""}, with private transport and a guide.`,
        keywords: [
          `${d.title.replace(/ Tour.*/, "")} tour ${d.segs.length} days`.replace(/^./, (c) => c.toUpperCase()),
          d.nagarkot ? "Kathmandu Chitwan Nagarkot tour package" : "Kathmandu Chitwan tour package",
          "Chitwan jungle safari from Kathmandu",
          "Kathmandu sightseeing tour",
          ...(d.nagarkot ? ["Nagarkot sunrise"] : []),
          "Nepal wildlife tour",
        ],
        tags: ["Kathmandu", "Chitwan", ...(d.nagarkot ? ["Nagarkot"] : []), "Wildlife", "Cultural Tour"],
      },
    }),
  );
});

// ── 5. Kathmandu Pokhara Chitwan Nagarkot ───────────────────────────────────

const KPCN_VARIANTS: { n: number; hike: Hike }[] = [
  { n: 8, hike: 0 },
  { n: 9, hike: 0 },
  { n: 10, hike: 1 },
  { n: 11, hike: 2 },
];
const kpcnTitle = (n: number, h: Hike) => `Kathmandu Pokhara Chitwan Nagarkot Tour ${n} Days${hikeSuffix(h)}`;

const KPCN_TOURS = KPCN_VARIANTS.map(({ n, hike }) => {
  const title = kpcnTitle(n, hike);
  const short = n === 8;
  const segs: Seg[] = [
    arriveKathmandu(),
    ktmSights,
    toChitwan("kathmandu"),
    chitwanFull,
    chitwanToPokhara,
    pokharaSights,
    ...hikeSegs(hike),
    ...(short ? [flyPokharaKtm("nagarkot")] : [flyPokharaKtm("patan"), bhaktapurNagarkot]),
    nagarkotDepart,
  ];
  return build(
    spec({
      title,
      region: REGION.kpcn,
      segs,
      overview: [
        `The <strong>${title}</strong> is a complete first journey through Nepal: the heritage of Kathmandu, two nights in the jungle of <strong>Chitwan National Park</strong>, the lake and mountains of <strong>Pokhara</strong> and a last night at <strong>Nagarkot</strong> on the rim of the Kathmandu Valley, facing the Himalaya.${HIKE_SENTENCE[hike]}`,
        `From Pokhara you fly back to Kathmandu along the mountains${short ? " and drive straight on through Bhaktapur to Nagarkot" : ", visit Patan in the afternoon, and spend the next day in Bhaktapur before the drive up to Nagarkot"}. The tour ends with the sunrise over the peaks and the hour's drive down to the airport. ${HIKE_FIT[hike]}. ${COMMON_TAIL}`,
      ],
      hero: ({ 8: "nagarkotSunrise", 9: "peacePagoda", 10: "fishtailGold", 11: "australianCamp" } as Record<number, PhotoKey>)[n],
      gallery: [
        "nagarkotSunrise",
        "rhino",
        "phewaDawn",
        "boudhaEvening",
        ...(hike ? (["australianCamp", "dhampus"] as PhotoKey[]) : []),
        "sarangkotTower",
        "elephants",
        "bhaktapurSquare",
        "nagarkotRidge",
        "peacePagoda",
      ],
      departure: ({ 8: "wednesday", 9: "saturday", 10: "sunday", 11: "tuesday" } as Record<number, Weekday>)[n],
      route: list("Kathmandu", "Chitwan", "Pokhara", hike > 0 && "Australian Camp", hike > 0 && "Dhampus", !short && "Patan", "Bhaktapur", "Nagarkot"),
      similar: KPCN_VARIANTS.filter((v) => v.n !== n).map((v) => slugOf(kpcnTitle(v.n, v.hike))).concat([slugOf(kpcTitle(n - 1, hike)), "nepal-grand-discovery-tour-11-days", "kathmandu-chitwan-nagarkot-tour-7-days"]),
      meta: {
        title: n === 11 ? "Kathmandu Pokhara Chitwan Nagarkot Tour 11 Days with 2-Day Hike" : n === 10 ? "Kathmandu Pokhara Chitwan Nagarkot Tour 10 Days with Day Hike" : undefined,
        description: `${n}-day Kathmandu, Pokhara, Chitwan and Nagarkot tour: heritage sites, jungle safari, Pokhara's lakes${hike ? ", a hike to Australian Camp" : ""} and the Nagarkot sunrise.`,
        keywords: [`Kathmandu Pokhara Chitwan Nagarkot tour ${n} days`, "Nepal tour package with Nagarkot", ...(hike ? [`Kathmandu Pokhara Chitwan Nagarkot tour with ${hike} day hike`] : []), "Chitwan safari and Pokhara tour", "Nagarkot sunrise", "Nepal holiday package"],
        tags: ["Kathmandu", "Pokhara", "Chitwan", "Nagarkot", "Wildlife", ...(hike ? ["Hiking"] : [])],
      },
    }),
  );
});

// ── 6. Pokhara and Chitwan, in and out of Pokhara International Airport ─────

const PC_VARIANTS: { n: number; hike: Hike }[] = [
  { n: 6, hike: 0 },
  { n: 7, hike: 0 },
  { n: 8, hike: 1 },
  { n: 9, hike: 2 },
];
const pcTitle = (n: number, h: Hike) => `Pokhara and Chitwan Tour ${n} Days${hikeSuffix(h)}`;

const PC_TOURS = PC_VARIANTS.map(({ n, hike }) => {
  const title = pcTitle(n, hike);
  const short = n === 6;
  const segs: Seg[] = [
    arrivePokharaAirport,
    pokharaSights,
    ...(short ? [] : [pokharaValley]),
    ...hikeSegs(hike),
    toChitwan("pokhara"),
    chitwanFull,
    chitwanToPokhara,
    departPokharaAirport,
  ];
  return build(
    spec({
      title,
      region: REGION.pc,
      start: POKHARA_AIRPORT,
      startEnd: "Pokhara International Airport",
      segs,
      overview: [
        `The <strong>${title}</strong> starts and ends at <strong>Pokhara International Airport</strong>, which since September 2026 has had a daily scheduled flight from Dubai, so you can land beneath the Annapurnas and never go near Kathmandu. You spend ${short ? "two days" : "three days"} in Pokhara, with the sunrise from Sarangkot, the World Peace Pagoda, Davis Falls and a boat on Phewa Lake${short ? "" : ", and a day out to Bindhyabasini, the Mountain Museum, the caves and Begnas Lake"}, and two nights at a jungle resort in <strong>Chitwan National Park</strong>, four to five hours away by road.${HIKE_SENTENCE[hike]}`,
        `In Chitwan the programme follows the classic pattern: a Tharu village walk and sunset on the Rapti, then a canoe ride, a jungle walk, the Elephant Breeding Centre and a jeep safari, and a dawn bird walk before the drive back to Pokhara for a last night by the lake. ${HIKE_FIT[hike]}. ${COMMON_TAIL}`,
      ],
      hero: ({ 6: "phewaMist", 7: "paraglider", 8: "dhampus", 9: "sunriseClouds" } as Record<number, PhotoKey>)[n],
      gallery: ["phewaMist", "phewaDawn", "rhino", "sarangkotTower", ...(hike ? (["australianCamp", "dhampus"] as PhotoKey[]) : []), "peacePagoda", "elephants", "deer", "paraglider", "phewaBoats"],
      departure: ({ 6: "thursday", 7: "friday", 8: "saturday", 9: "monday" } as Record<number, Weekday>)[n],
      route: list("Pokhara", hike > 0 && "Australian Camp", hike > 0 && "Dhampus", "Chitwan National Park"),
      similar: PC_VARIANTS.filter((v) => v.n !== n).map((v) => slugOf(pcTitle(v.n, v.hike))).concat(["chitwan-jungle-safari-3-days-from-pokhara", "pokhara-city-tour", "pokhara-complete-sightseeing-tour"]),
      faqs: [
        {
          question: "Can the tour start in Pokhara but end in Kathmandu?",
          answer:
            "Yes. Chitwan is about the same distance from Kathmandu as from Pokhara, so after the safari we can drive you to Kathmandu instead, with a night there before your flight home. Tell us when you book and we adjust the price.",
        },
      ],
      meta: {
        description: `${n}-day Pokhara and Chitwan tour from Pokhara International Airport: Sarangkot sunrise, Phewa Lake${hike ? ", a hike to Australian Camp" : ""} and a Chitwan jungle safari.`,
        keywords: [`Pokhara and Chitwan tour ${n} days`, "Pokhara Chitwan tour package", "tour from Pokhara International Airport", ...(hike ? [`Pokhara Chitwan tour with ${hike} day hike`] : []), "Chitwan safari from Pokhara", "flydubai Pokhara"],
        tags: ["Pokhara", "Chitwan", "Wildlife", "Pokhara Airport", ...(hike ? ["Hiking"] : [])],
      },
    }),
  );
});

// ── 7. Kathmandu Bardiya ────────────────────────────────────────────────────

const BARDIYA_CAPTIONS = {
  tiger: "A Bengal tiger in the shallows. Bardiya's tigers come down to the river channels to drink and cool off in the hot months.",
  elephants: "An elephant family with a calf wading across a river. Bardiya is one of the few places in Nepal with a resident herd of wild elephants.",
  rhino: "A greater one-horned rhinoceros cooling off in the water. Bardiya's small population descends from rhinos moved here from Chitwan.",
  mahouts: "Elephants and their mahouts crossing a river at sunset. Domestic elephants carry the anti-poaching patrols of Nepal's parks.",
  deer: "Spotted deer stags at the forest edge, the tiger's most common prey in the Terai.",
  stags: "Spotted deer in tall grass, the kind of open grassland (phanta) the jeep tracks cross in Bardiya.",
  vulture: "A vulture perched in a bare tree, one of the endangered birds of Nepal's lowland forests.",
};

const KB_TOURS = ([7, 8, 9] as const).map((n) => {
  const title = `Kathmandu Bardiya Tour ${n} Days`;
  const segs: Seg[] = [
    arriveKathmandu(),
    ktmSights,
    ...(n >= 8 ? [patanBhaktapur] : []),
    flyToBardiya,
    bardiyaJeep,
    bardiyaWalk,
    ...(n === 9 ? [bardiyaRaft] : []),
    bardiyaToKathmandu,
    ktmDepart,
  ];
  return build(
    spec({
      title,
      region: REGION.kb,
      segs,
      captions: BARDIYA_CAPTIONS,
      overview: [
        `The <strong>${title}</strong> pairs the heritage of the Kathmandu Valley with <strong>Bardiya National Park</strong> in the far west, the wildest park in Nepal's lowlands and one of the best places in Asia to look for tigers. ${n >= 8 ? "Two days in the valley take in Kathmandu's four great sites and the royal cities of Patan and Bhaktapur" : "A day in Kathmandu takes in Swayambhunath, Kathmandu Durbar Square, Pashupatinath and Boudhanath"}; then you fly to Nepalgunj and drive to a jungle lodge at Thakurdwara, by the park gate, for ${n === 9 ? "four" : "three"} nights.`,
        `In Bardiya you spend a full day in the park by jeep, waiting at lookouts over the Geruwa river where tigers come to drink, and a full day on foot with two guides, the walking safari Bardiya is known for${n === 9 ? ", and a day floating down the Karnali by raft past gharials and crocodiles, with a chance of the rare Gangetic dolphin" : ""}. You fly back to Kathmandu for a last night before your flight home. ${COMMON_TAIL}`,
      ],
      hero: ({ 7: "tiger", 8: "elephants", 9: "mahouts" } as Record<number, PhotoKey>)[n],
      gallery: ["tiger", "elephants", "boudhaEvening", "deer", "pagodaArch", "rhino", "stags", ...(n >= 8 ? (["bhaktapurSquare"] as PhotoKey[]) : []), "vulture"],
      departure: ({ 7: "sunday", 8: "wednesday", 9: "friday" } as Record<number, Weekday>)[n],
      route: list("Kathmandu", n >= 8 && "Patan", n >= 8 && "Bhaktapur", "Bardiya National Park"),
      similar: [7, 8, 9].filter((x) => x !== n).map((x) => slugOf(`Kathmandu Bardiya Tour ${x} Days`)).concat([slugOf(`Kathmandu Pokhara Bardiya Tour ${n + 2} Days`), "bardia-jungle-safari-4-days-from-kathmandu", "nepal-complete-wildlife-and-cultural-tour-13-days"]),
      meta: {
        description: `${n}-day Kathmandu Bardiya tour: Kathmandu's heritage sites and Bardiya National Park by jeep and on foot${n === 9 ? ", plus a Karnali float" : ""}, with flights and a guide.`,
        keywords: [`Kathmandu Bardiya tour ${n} days`, "Bardiya tour package", "Bardiya National Park safari", "tiger safari Nepal", "Bardia jungle safari from Kathmandu", "Nepal wildlife tour"],
        tags: ["Kathmandu", "Bardiya", "Wildlife", "Tiger Safari", "Cultural Tour"],
      },
    }),
  );
});

// ── 8. Kathmandu Pokhara Bardiya ────────────────────────────────────────────

const KPB_TOURS = ([9, 10, 11] as const).map((n) => {
  const title = `Kathmandu Pokhara Bardiya Tour ${n} Days`;
  const segs: Seg[] = [
    arriveKathmandu(),
    ktmSights,
    ...(n >= 10 ? [patanBhaktapur] : []),
    ktmToPokhara,
    pokharaSights,
    pokharaToBardiya,
    bardiyaJeep,
    bardiyaWalk,
    ...(n === 11 ? [bardiyaRaft] : []),
    bardiyaToKathmandu,
    ktmDepart,
  ];
  return build(
    spec({
      title,
      region: REGION.kpb,
      segs,
      captions: BARDIYA_CAPTIONS,
      overview: [
        `The <strong>${title}</strong> crosses Nepal from the Kathmandu Valley to the far west: ${n >= 10 ? "two days among the heritage sites of Kathmandu, Patan and Bhaktapur" : "a day at Kathmandu's World Heritage Sites"}, the drive to <strong>Pokhara</strong> for the sunrise from Sarangkot and a boat on Phewa Lake, and then the long road west to <strong>Bardiya National Park</strong>, the wildest park in the Terai, for ${n === 11 ? "four" : "three"} nights at a jungle lodge by the park gate.`,
        `In Bardiya you spend a full day in the park by jeep and a full day on foot with two guides, looking for tigers at the river channels where they come to drink${n === 11 ? ", and a day floating down the Karnali by raft" : ""}. The drive from Pokhara to Bardiya is a long one, 460 km and 11 to 12 hours across the hills and the western Terai, but it shows you a side of Nepal few visitors see; at the end you fly back from Nepalgunj to Kathmandu for a last night. ${COMMON_TAIL}`,
      ],
      hero: ({ 9: "phewaBoats", 10: "tiger", 11: "rhino" } as Record<number, PhotoKey>)[n],
      gallery: ["tiger", "phewaDawn", "elephants", "sarangkotTower", "boudhaEvening", "deer", "peacePagoda", "rhino", ...(n >= 10 ? (["bhaktapurSquare"] as PhotoKey[]) : [])],
      departure: ({ 9: "monday", 10: "thursday", 11: "saturday" } as Record<number, Weekday>)[n],
      route: list("Kathmandu", n >= 10 && "Patan", n >= 10 && "Bhaktapur", "Pokhara", "Bardiya National Park"),
      similar: [9, 10, 11].filter((x) => x !== n).map((x) => slugOf(`Kathmandu Pokhara Bardiya Tour ${x} Days`)).concat([slugOf(`Kathmandu Bardiya Tour ${n - 2} Days`), "bardia-jungle-safari-4-days-from-pokhara", "nepal-complete-country-discovery-tour-14-days"]),
      meta: {
        description: `${n}-day Kathmandu, Pokhara and Bardiya tour: heritage sites, Sarangkot sunrise and a tiger safari in Bardiya National Park, with private transport and guide.`,
        keywords: [`Kathmandu Pokhara Bardiya tour ${n} days`, "Kathmandu Pokhara Bardiya tour package", "Bardiya National Park safari", "Pokhara to Bardiya", "tiger safari Nepal", "Nepal wildlife tour"],
        tags: ["Kathmandu", "Pokhara", "Bardiya", "Wildlife", "Tiger Safari"],
      },
    }),
  );
});

export const COMBO_TOURS = [...NAGARKOT_TOURS, ...KP_TOURS, ...KPC_TOURS, ...KC_TOURS, ...KPCN_TOURS, ...PC_TOURS, ...KB_TOURS, ...KPB_TOURS];
