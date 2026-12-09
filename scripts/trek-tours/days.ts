/**
 * Days for the trek-and-tour packages.
 *
 * The trekking days are taken from the standalone trek pages, word for word,
 * so a day on Poon Hill or at Namche Bazaar reads the same on every page that
 * walks it. Only the last paragraph changes where the standalone trek ends
 * ("the night in Pokhara is not part of the package", "farewell dinner"),
 * because here the trip goes on to Chitwan, Pokhara or the river.
 *
 * The Kathmandu, Chitwan and Pokhara days are the Nepal tours' own days from
 * scripts/nepal-tours/days-city.ts; a few get a closing paragraph with the
 * trek briefing.
 */
import { EVEREST_TREKS } from "../everest-treks/stages";
import { LANGTANG_TREKS } from "../langtang-treks/stages";
import { ABC_POKHARA_TREKS } from "../new-treks/annapurna-base-camp";
import { MARDI_HIMAL_TREKS } from "../new-treks/mardi-himal";
import { POON_HILL_TREKS } from "../new-treks/poon-hill";
import { STAY, chitwanToPokhara, ktmSights, ktmToPokhara } from "../nepal-tours/days-city";
import { GUIDE_DAY, KATHMANDU, POKHARA, ROOM } from "../nepal-tours/places";
import type { Cost, Seg } from "../nepal-tours/types";
import { GROUND_ACTIVITIES } from "../pokhara/activities-ground";
import type { Stop } from "../tour-packages/types";
import {
  LUKLA_FARE,
  LUKLA_GUIDE_FARE,
  PERMITS,
  PORTER,
  TEAHOUSE_ROOM,
  TRAIL_LUNCH,
  TRAIL_MEALS,
  TREK_GUIDE_DAY,
  TREK_VEH,
  type Area,
} from "./costs";

type Place = { name: string; elevation: number; lat: number; lng: number; placeDescription: string };
type AnyStage = { key: string; title: string; stay: Place | null; paras: string[] };

/** Which standalone page each trek's days come from. */
export type Trek = "poonHill" | "mardi" | "abc" | "everestView" | "ebc" | "langtang" | "gosaikunda";

const SOURCE: Record<Trek, { area: Area; title: string; stages: () => AnyStage[] }> = {
  poonHill: { area: "annapurna", title: "Ghorepani Poon Hill Trek 4 Days", stages: () => find(POON_HILL_TREKS, "Ghorepani Poon Hill Trek 4 Days") },
  mardi: { area: "annapurna", title: "Mardi Himal Base Camp Trek – 5 Days", stages: () => find(MARDI_HIMAL_TREKS, "Mardi Himal Base Camp Trek – 5 Days") },
  abc: { area: "annapurna", title: "Annapurna Base Camp Trek via Ghandruk 7 Days", stages: () => find(ABC_POKHARA_TREKS, "Annapurna Base Camp Trek via Ghandruk 7 Days") },
  // The Kathmandu arrival and departure days are dropped: the tour has its own.
  everestView: { area: "everest", title: "Everest View Trek 7 Days", stages: () => find(EVEREST_TREKS, "Everest View Trek 7 Days").slice(1, -1) },
  ebc: { area: "everest", title: "Everest Base Camp Trek 14 Days", stages: () => find(EVEREST_TREKS, "Everest Base Camp Trek 14 Days").slice(1, -1) },
  langtang: { area: "langtang", title: "Langtang Valley Trek – 10 Days", stages: () => find(LANGTANG_TREKS, "Langtang Valley Trek – 10 Days").slice(1, -1) },
  gosaikunda: { area: "langtang", title: "Gosaikunda Lake Trek – 8 Days", stages: () => find(LANGTANG_TREKS, "Gosaikunda Lake Trek – 8 Days").slice(1, -1) },
};

export const AREA_OF: Record<Trek, Area> = Object.fromEntries(Object.entries(SOURCE).map(([k, v]) => [k, v.area])) as Record<Trek, Area>;

function find(list: { title: string; stages: AnyStage[] }[], title: string): AnyStage[] {
  const t = list.find((x) => x.title === title);
  if (!t) throw new Error(`no trek titled "${title}"`);
  return t.stages;
}

/** "Namche Bazaar (3,440m)" → "Namche Bazaar (3,440 m)", the tours' style. */
const spaced = (s: string) => s.replace(/\((\d[\d,]*)m\)/g, "($1 m)");

/**
 * Every place named with an elevation in a title: the run of capitalised words
 * before "(1,234 m)", e.g. "Hike to Kala Patthar (5,545 m)" → Kala Patthar.
 */
export function placesInTitle(title: string): { name: string; elevation: number }[] {
  return [...title.matchAll(/((?:[A-Z][\w'’-]*\s)+)\(([\d,]+) m\)/g)].map((m) => ({ name: m[1].trim(), elevation: Number(m[2].replace(/,/g, "")) }));
}

/** The pin and accommodation line for where a trek day ends; Kathmandu and Pokhara use the tours' own pins. */
function endOf(p: Place): { ends: Stop; stay: string } {
  if (p.name === "Kathmandu") return { ends: KATHMANDU, stay: STAY.kathmandu };
  if (p.name === "Pokhara") return { ends: POKHARA, stay: STAY.pokhara };
  return { ends: { name: p.name, label: p.name, elevation: p.elevation, lat: p.lat, lng: p.lng, placeDescription: p.placeDescription }, stay: `Teahouse in ${p.name}` };
}

/** What a trek day costs: guide, porter and teahouse, or a city hotel on the day it ends there. */
function costOf(s: AnyStage, area: Area, first: boolean): Cost {
  const city = s.stay?.name === "Kathmandu" || s.stay?.name === "Pokhara";
  const flight = s.key.startsWith("fly-lukla");
  // Porters are hired at Lukla and stay in the hills; they do not fly.
  const porterToday = !(flight && city);
  const cost: Cost = {
    group: TREK_GUIDE_DAY + (porterToday ? PORTER.group : 0) + (flight ? LUKLA_GUIDE_FARE : 0),
    perPerson: (city ? TRAIL_LUNCH : TRAIL_MEALS[area]) + (porterToday ? PORTER.perPerson : 0) + (flight ? LUKLA_FARE : 0) + (first ? PERMITS[area] : 0),
    room: s.stay?.name === "Kathmandu" ? ROOM.kathmandu : s.stay?.name === "Pokhara" ? ROOM.pokhara : TEAHOUSE_ROOM[area],
  };
  if (TREK_VEH[s.key]) cost.vehicle = TREK_VEH[s.key];
  return cost;
}

/** The trek's days as tour segments, with a new last paragraph on the day the trek ends. */
export function trekSegs(trek: Trek, close: string): Seg[] {
  const { area, stages } = SOURCE[trek];
  const all = stages();
  return all.map((s, i) => {
    if (!s.stay) throw new Error(`${trek}: day "${s.title}" has no overnight stop`);
    const title = spaced(s.title);
    const last = i === all.length - 1;
    const { ends, stay } = endOf(s.stay);
    return {
      day: { title, ends, stay, paras: last ? [...s.paras.slice(0, -1), close] : s.paras },
      places: placesInTitle(title),
      cost: costOf(s, area, i === 0),
      tags: [],
    };
  });
}

/** The standalone page the trek days come from, for the sections that describe it. */
export const sourceTitle = (trek: Trek) => SOURCE[trek].title;

// ── Closing paragraphs for the day the trek ends ────────────────────────────

/** Annapurna treks end in Pokhara; what follows decides the last line. */
export const CLOSE_POKHARA = {
  fly: "That is the end of the trek. Your guide sees you to your hotel in Lakeside, where your stored bags are waiting, and there is time for a long hot shower, an evening by Phewa Lake and a last meal with your guide and porters, the usual moment to thank them with a tip. Tomorrow morning you fly back to Kathmandu. Overnight in Pokhara.",
  raft: "That is the end of the trek. Your guide sees you to your hotel in Lakeside, where your stored bags are waiting, and there is time for a long hot shower, an evening by Phewa Lake and a last meal with your guide and porters, the usual moment to thank them with a tip. Tomorrow is a day on the river, half an hour from Lakeside. Overnight in Pokhara.",
};

/** The Everest treks fly back to Kathmandu; the trip goes on to Chitwan. */
export const CLOSE_LUKLA =
  "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel to collect the bags you left in storage, with a long hot shower and the rest of the day to relax. Tomorrow the trip turns from the mountains to the jungle with the drive to Chitwan. If cloud holds up the Lukla flight, your guide rearranges the days in Chitwan and Pokhara so that you still make your flight home. Overnight in Kathmandu.";

/** The Langtang treks drive back to Kathmandu; the trip goes on to Chitwan. */
export const CLOSE_LANGTANG =
  "Back in <strong>Kathmandu (1,400 m)</strong> you are dropped at your hotel to collect the bags you left in storage, with a long hot shower and a free evening, perhaps a celebration meal with your guide in one of Thamel's restaurants. Tomorrow the trip heads south to the jungle of Chitwan. Overnight in Kathmandu.";

// ── City days with the trek briefing ────────────────────────────────────────

/** Replaces "Overnight in X." at the end of a day with a closing paragraph that ends the same way. */
function withClose(seg: Seg, para: string): Seg {
  const paras = [...seg.day.paras];
  paras[paras.length - 1] = paras[paras.length - 1].replace(/ Overnight in [A-Z][a-z]+\.$/, "");
  return { ...seg, day: { ...seg.day, paras: [...paras, para] } };
}

const BRIEFING_POKHARA =
  "Back at the hotel, your trekking guide meets you to go through the trek, check your boots and kit and collect your passport details for the permits. Pack what you need on the trail into the duffel bag we provide, which your porter carries; everything else, including your clothes for the rest of the trip, stays in the hotel's storage room until you are back. Overnight in Pokhara.";

const BRIEFING_LUKLA =
  "Back at the hotel your trekking guide holds a briefing on the route and the acclimatisation plan and checks your kit; down jackets and sleeping bags can be hired in Thamel this evening. Lukla flights allow only about 15 kg per person including hand luggage, so pack the trek kit into the duffel bag we provide and leave everything else, including your clothes for Chitwan and Pokhara, in the hotel's storage room. The flight leaves early tomorrow, from Ramechhap in the main seasons with a pickup at around 1–2 a.m., so have an early night. Overnight in Kathmandu.";

const briefingLangtang = (roadhead: string) =>
  `Back at the hotel your trekking guide holds a briefing on the trek, checks your kit and collects your passport details for the Langtang National Park permit; down jackets and sleeping bags can be hired in Thamel this evening. Pack what you need on the trail into the duffel bag we provide, which your porter carries, and leave everything else, including your clothes for Chitwan and Pokhara, in the hotel's storage room. The jeep to ${roadhead} leaves early tomorrow. Overnight in Kathmandu.`;

/** The Kathmandu sightseeing day, ending with the briefing for the trek that starts tomorrow. */
export const ktmSightsBefore = (trek: "everest" | "langtang" | "gosaikunda"): Seg =>
  withClose(ktmSights, trek === "everest" ? BRIEFING_LUKLA : briefingLangtang(trek === "langtang" ? "Syabru Besi" : "Dhunche"));

/** Into Pokhara the day before an Annapurna trek, with the briefing in the evening. */
export const chitwanToPokharaBriefing = withClose(chitwanToPokhara, BRIEFING_POKHARA);
export const ktmToPokharaBriefing = withClose(ktmToPokhara, BRIEFING_POKHARA);

// ── A day on the Seti ───────────────────────────────────────────────────────

const SETI = GROUND_ACTIVITIES.find((a) => a.slug === "seti-river-rafting");
if (!SETI) throw new Error("no seti-river-rafting activity");

/** The Upper Seti day run, as on the Seti River Rafting page, with the afternoon free in Lakeside. */
export const setiRafting: Seg = {
  day: {
    title: SETI.dayTitle,
    ends: POKHARA,
    stay: STAY.pokhara,
    paras: [
      ...SETI.paras,
      "After a few days on the trail it is a lively way to use different muscles. The rest of the afternoon is yours in Lakeside: a row on Phewa Lake, a massage, or a tandem paragliding flight from Sarangkot, which you can add to the trip. In the evening, a last dinner by the lake. Overnight in Pokhara.",
    ],
  },
  places: placesInTitle(SETI.dayTitle),
  // Raft, kit, safety kayak and lunch from the operator, transfers, and our guide for the day.
  cost: { vehicle: [30, 35, 50, 75], group: GUIDE_DAY, perPerson: 45 + 8, room: ROOM.pokhara },
  tags: [],
};
