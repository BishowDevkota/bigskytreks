import { HERO } from "./content";
import * as s from "./stages";
import type { Stage, TrekDef } from "./types";

/**
 * Annapurna Circuit combinations, all trekking only: day 1 is the drive from
 * Kathmandu to Besisahar and the last day arrives in Pokhara.
 */

// The circuit up to Muktinath, in three paces.
const FAST7 = [s.ktmBes, s.besChame, s.chamePisang, s.pisangManang, s.manangYak, s.yakPhedi, s.thorongLa];
const STD8 = [s.ktmBes, s.besChame, s.chamePisang, s.pisangManang, s.manangAcc, s.manangYak, s.yakPhedi, s.thorongLa];
const COMPLETE9 = [
  s.ktmBes, s.besDharapani, s.dharapaniChame, s.chamePisang, s.pisangManang,
  s.manangAcc, s.manangYak, s.yakPhedi, s.thorongLa,
];

// Muktinath down the Kali Gandaki to Ghorepani.
export const JOMSOM_KALOPANI_TATOPANI = [s.mukJomsom, s.jomKalopani, s.kaloTatopani];
export const KAGBENI_MARPHA_KALOPANI_TATOPANI = [s.mukKagbeni, s.kagMarpha, s.marKalopani, s.kaloTatopani];
export const TO_GHOREPANI = [s.tatShikha, s.shikhaGhorepani];

// Mardi Himal, ending at Siding and Pokhara.
export const MARDI_FROM_POKHARA = [s.pokPitam, s.pitamForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowSidPokhara];
export const MARDI_BC_FROM_POKHARA = [s.pokPitam, s.pitamForest, s.forestLow, s.lowHigh, s.highBcHigh, s.highSidPokhara];
export const MARDI_FROM_LANDRUK = [s.landrukForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowSidPokhara];
export const MARDI_FROM_AUSTRALIAN_CAMP = [s.ausForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowSidPokhara];

// The Annapurna Sanctuary, from a night in Chhomrong down to Jhinu Danda.
export const SANCTUARY = [s.chhBamboo, s.bamDeurali, s.deuABC, s.abcBamboo, s.bamJhinu];
export const SANCTUARY_COMPLETE = [s.chhBamboo, s.bamHimalaya, s.himMBC, s.mbcABC, s.abcBamboo, s.bamJhinu];
export const ABC_FROM_POKHARA = [s.pokChhomrong, ...SANCTUARY, s.jhinuPokhara];
export const ABC_FROM_TADAPANI = [s.tadChhomrong, ...SANCTUARY, s.jhinuPokhara];

/** Our ten-day Mardi Himal and ABC loop from Pokhara (mardi-and-annpuran-10-days). */
export const MARDI_ABC_LOOP = [
  s.pokPitam, s.pitamLow, s.lowHigh, s.highBcLow, s.lowLandruk,
  s.landrukChhomrong, s.chhDovan, s.dovanABC, s.abcBamboo, s.bamJhinuPokhara,
];
/** From a night in Chhomrong: the sanctuary, then across via Landruk to the Mardi ridge. */
export const ABC_THEN_MARDI = [...SANCTUARY, s.jhinuLandruk, ...MARDI_FROM_LANDRUK];

const def = (title: string, group: TrekDef["group"], heroImage: string, angle: string, stages: Stage[]): TrekDef => ({
  title,
  group,
  start: "kathmandu",
  heroImage,
  angle,
  stages,
});

export const EXIT_POINT_TREKS: TrekDef[] = [
  def(
    "Annapurna Circuit Trek 8 Days",
    "exit",
    HERO.circuit,
    "It is the shortest way to cross the Thorong La on foot: seven days from Kathmandu to Muktinath, then one long drive down the Kali Gandaki to Pokhara.",
    [...FAST7, s.mukPokhara(true)],
  ),
  def(
    "Annapurna Circuit Trek with Kagbeni 9 Days",
    "exit",
    HERO.mustang,
    "The extra day after the pass is spent walking down to Kagbeni, a medieval mud-brick village on the edge of Upper Mustang, instead of driving straight past it.",
    [...FAST7, s.mukKagbeni, s.kagPokhara(true)],
  ),
  def(
    "Annapurna Circuit Trek with Jomsom 10 Days",
    "exit",
    HERO.thorongLa,
    "It adds an acclimatisation day in Manang and walks down from Muktinath through Kagbeni to Jomsom, Mustang's district headquarters, where you can also fly out to Pokhara.",
    [...STD8, s.mukJomsom, s.jomPokhara(true)],
  ),
  def(
    "Annapurna Circuit Trek with Marpha 10 Days",
    "exit",
    HERO.muktinath,
    "Instead of an acclimatisation day it spends the extra time walking down the Kali Gandaki, with a night in Kagbeni and another in Marpha, the whitewashed apple village of the Thakali people.",
    [...FAST7, s.mukKagbeni, s.kagMarpha, s.marPokhara(true)],
  ),
  def(
    "Annapurna Circuit Trek with Tatopani 12 Days",
    "exit",
    HERO.circuitLake,
    "After the pass it keeps walking — through Jomsom, Marpha and Kalopani and down the deepest gorge on earth — to soak in the natural hot springs at Tatopani.",
    [...STD8, ...JOMSOM_KALOPANI_TATOPANI, s.tatPokhara(true)],
  ),
  def(
    "Annapurna Circuit, Muktinath and Ghorepani Poon Hill Trek 14 Days",
    "exit",
    HERO.poonHill,
    "It walks the Kali Gandaki from Muktinath to Tatopani, then climbs to Ghorepani for the classic sunrise from Poon Hill before finishing in Pokhara.",
    [...STD8, ...JOMSOM_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTikPokhara(true)],
  ),
  def(
    "Annapurna Circuit, Muktinath, Poon Hill and Nayapul Trek 15 Days",
    "exit",
    HERO.poonHillSign,
    "It follows the same route to Poon Hill but takes the descent at an easier pace, with a night at Tikhedhunga and a final morning's walk out through Birethanti to Nayapul.",
    [...STD8, ...JOMSOM_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTik, s.tikNayPokhara],
  ),
  def(
    "Annapurna Circuit, Poon Hill and Ghandruk Trek 16 Days",
    "exit",
    HERO.poonHillTerrace,
    "From Poon Hill it crosses the rhododendron ridge to Tadapani and finishes in Ghandruk, one of the largest and most beautiful Gurung villages in Nepal.",
    [...STD8, ...JOMSOM_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanPokhara],
  ),
  def(
    "Annapurna Circuit, Poon Hill, Ghandruk and Nayapul Trek 16 Days",
    "exit",
    HERO.circuitRidge,
    "It spends its nights after the pass in Kagbeni and Marpha, crosses Poon Hill to Ghandruk, and walks the final day down the old trail to Nayapul rather than driving.",
    [...STD8, s.mukKagbeni, s.kagMarpha, s.marTatopani, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanNayPokhara],
  ),
  def(
    "Complete Annapurna Circuit with Ghorepani Poon Hill and Australian Camp 18 Days",
    "exit",
    HERO.circuitSnow,
    "It is the circuit walked almost end to end: on foot from Dharapani over the Thorong La, down the Kali Gandaki, across Poon Hill and Ghandruk, and out along the ridge to Australian Camp.",
    [...COMPLETE9, ...JOMSOM_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadLandruk, s.landrukAus, s.ausPokhara],
  ),
];

export const MARDI_TREKS: TrekDef[] = [
  def(
    "Annapurna Circuit and Mardi Himal Trek 14 Days",
    "mardi",
    HERO.mardi,
    "It pairs the fast version of the circuit with the Mardi Himal ridge, using a hotel night in Pokhara to switch from the north side of the Annapurnas to the south.",
    [...FAST7, s.mukPokhara(false), ...MARDI_FROM_POKHARA],
  ),
  def(
    "Annapurna Circuit and Mardi Himal Trek 15 Days",
    "mardi",
    HERO.mardiFlag,
    "It is the same pairing at a safer pace, with a full acclimatisation day in Manang before the Thorong La.",
    [...STD8, s.mukPokhara(false), ...MARDI_FROM_POKHARA],
  ),
  def(
    "Annapurna Circuit, Poon Hill and Mardi Himal Trek 16 Days",
    "mardi",
    HERO.mardiRidge,
    "Between the pass and the Mardi ridge it drops by jeep to the Tatopani hot springs and climbs to Ghorepani for the Poon Hill sunrise.",
    [...FAST7, s.mukTatopani, s.tatGhorepani, s.phTikPokhara(false), ...MARDI_FROM_POKHARA],
  ),
  def(
    "Annapurna Circuit, Jomsom and Mardi Himal Trek 17 Days",
    "mardi",
    HERO.mardiClouds,
    "It takes its time on the Mustang side of the circuit, with nights in Kagbeni and Jomsom, before moving round to the Mardi Himal ridge.",
    [...STD8, s.mukKagbeni, s.kagJomsom, s.jomPokhara(false), ...MARDI_FROM_POKHARA],
  ),
  def(
    "Annapurna Circuit, Poon Hill and Mardi Himal Base Camp Trek 17 Days",
    "mardi",
    HERO.mardiBinoculars,
    "It is the one for trekkers who want to go the whole way on the Mardi ridge — past the Upper Viewpoint to Mardi Himal Base Camp at 4,500 m.",
    [...STD8, s.mukTatopani, s.tatGhorepani, s.phTikPokhara(false), ...MARDI_BC_FROM_POKHARA],
  ),
  def(
    "Annapurna Circuit, Muktinath, Poon Hill and Mardi Himal Trek 18 Days",
    "mardi",
    HERO.poonHill,
    "It walks from Muktinath down to Jomsom before dropping to Tatopani, then climbs to Poon Hill and finishes on the Mardi Himal ridge.",
    [...STD8, s.mukJomsom, s.jomTatopani, s.tatGhorepani, s.phTikPokhara(false), ...MARDI_FROM_POKHARA],
  ),
  def(
    "Annapurna Circuit, Poon Hill, Ghandruk and Mardi Himal Trek 19 Days",
    "mardi",
    HERO.mardi,
    "It joins the two sides of the Annapurnas on foot: from Poon Hill to Ghandruk, across the Modi Khola via Landruk and straight onto the Mardi Himal ridge, with no drive in the middle.",
    [
      ...STD8, s.mukJomsom, s.jomTatopani, s.tatGhorepani, s.phTadapani, s.tadGhandruk,
      s.ghanPitam, s.pitamForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowSidPokhara,
    ],
  ),
  def(
    "Annapurna Circuit, Poon Hill, Landruk and Mardi Himal Trek 19 Days",
    "mardi",
    HERO.mardiRidge,
    "It splits the climb from Tatopani at Shikha, crosses from Poon Hill through Ghandruk to a night in Landruk, and walks from there onto the Mardi Himal ridge.",
    [...STD8, s.mukJomsom, s.jomTatopani, ...TO_GHOREPANI, s.phTadapani, s.tadLandruk, ...MARDI_FROM_LANDRUK],
  ),
  def(
    "Annapurna Circuit, Poon Hill, Mardi Himal and Australian Camp Trek 20 Days",
    "mardi",
    HERO.mardiClouds,
    "It adds a night at Australian Camp, with its sunrise panorama of the whole range, between Landruk and the start of the Mardi Himal trail.",
    [...STD8, s.mukJomsom, s.jomTatopani, ...TO_GHOREPANI, s.phTadapani, s.tadLandruk, s.landrukAus, ...MARDI_FROM_AUSTRALIAN_CAMP],
  ),
  def(
    "Complete Annapurna Circuit, Poon Hill and Mardi Himal Trek 23 Days",
    "mardi",
    HERO.circuitSnow,
    "It walks the circuit almost in full — from Dharapani, and every step of the Kali Gandaki from Muktinath to Tatopani — before crossing Poon Hill and Ghandruk to the Mardi Himal ridge.",
    [...COMPLETE9, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanLandruk, ...MARDI_FROM_LANDRUK],
  ),
  def(
    "Annapurna Circuit, Poon Hill, Mardi Himal and Australian Camp Adventure 24 Days",
    "mardi",
    HERO.mardiFlag,
    "It is the longest of the Mardi combinations: the complete circuit on foot, Poon Hill, Ghandruk, Landruk and a night at Australian Camp before the Mardi Himal ridge.",
    [
      ...COMPLETE9, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk,
      s.ghanLandruk, s.landrukAus, ...MARDI_FROM_AUSTRALIAN_CAMP,
    ],
  ),
];

export const ABC_TREKS: TrekDef[] = [
  def(
    "Annapurna Circuit and ABC Trek 15 Days",
    "abc",
    HERO.abc,
    "It pairs the fast version of the circuit with the Annapurna Sanctuary, using a hotel night in Pokhara to switch from the Mustang side to the Modi Khola.",
    [...FAST7, s.mukPokhara(false), ...ABC_FROM_POKHARA],
  ),
  def(
    "Annapurna Circuit and Annapurna Base Camp Trek 16 Days",
    "abc",
    HERO.abcFlags,
    "It is the same pairing with a full acclimatisation day in Manang before the Thorong La.",
    [...STD8, s.mukPokhara(false), ...ABC_FROM_POKHARA],
  ),
  def(
    "Annapurna Circuit, Muktinath and ABC Trek 17 Days",
    "abc",
    HERO.muktinath,
    "After the pass it spends a day walking from Muktinath through Kagbeni to Jomsom before driving round to Pokhara for the sanctuary trek.",
    [...STD8, s.mukJomsom, s.jomPokhara(false), ...ABC_FROM_POKHARA],
  ),
  def(
    "Annapurna Circuit, Poon Hill and ABC Trek 18 Days",
    "abc",
    HERO.abcGroup,
    "It links the two treks on foot: from the Tatopani hot springs up to Ghorepani and Poon Hill, across to Tadapani and straight into the Annapurna Sanctuary.",
    [...STD8, s.mukTatopani, s.tatGhorepani, s.phTadapani, ...ABC_FROM_TADAPANI],
  ),
  def(
    "Annapurna Circuit, Muktinath, Poon Hill and ABC Trek 19 Days",
    "abc",
    HERO.abcTrail,
    "It adds the walk from Muktinath down to Jomsom before the jeep to Tatopani, then crosses Poon Hill into the sanctuary.",
    [...STD8, s.mukJomsom, s.jomTatopani, s.tatGhorepani, s.phTadapani, ...ABC_FROM_TADAPANI],
  ),
  def(
    "Annapurna Circuit, Tatopani, Poon Hill and ABC Trek 20 Days",
    "abc",
    HERO.abc,
    "It walks the whole Kali Gandaki gorge from Jomsom to Tatopani rather than driving it, then climbs to Poon Hill and on to Annapurna Base Camp.",
    [...STD8, ...JOMSOM_KALOPANI_TATOPANI, s.tatGhorepani, s.phTadapani, ...ABC_FROM_TADAPANI],
  ),
  def(
    "Annapurna Circuit, Poon Hill, ABC and Jhinu Hot Spring Trek 21 Days",
    "abc",
    HERO.abcSnow,
    "It finishes with a full rest day at the Jhinu Danda hot springs, the ideal way to come down from the sanctuary after three weeks on the trail.",
    [...STD8, s.mukJomsom, s.jomTatopani, ...TO_GHOREPANI, s.phTadapani, s.tadChhomrong, ...SANCTUARY, s.jhinuRest, s.jhinuPokhara],
  ),
  def(
    "Annapurna Circuit, Muktinath, Poon Hill and ABC via Ghandruk 21 Days",
    "abc",
    HERO.abcFlags,
    "It approaches the sanctuary through Ghandruk, the great Gurung village, and the little-used trail over Komrong Danda to Chhomrong.",
    [...STD8, s.mukJomsom, s.jomTatopani, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanChhomrong, ...SANCTUARY, s.jhinuPokhara],
  ),
  def(
    "Complete Annapurna Circuit and Annapurna Sanctuary Trek 22 Days",
    "abc",
    HERO.abcGroup,
    "It walks the circuit almost end to end — from Dharapani, and down the Kali Gandaki on foot — before crossing Poon Hill into the Annapurna Sanctuary.",
    [...COMPLETE9, ...JOMSOM_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, ...ABC_FROM_TADAPANI],
  ),
  def(
    "Annapurna Circuit, ABC, Ghandruk, Landruk and Australian Camp Trek 23 Days",
    "abc",
    HERO.abcTrail,
    "It walks the Kali Gandaki from Muktinath to Tatopani, rests in Pokhara, then enters the sanctuary via Ghandruk and walks out by Landruk and the Australian Camp ridge.",
    [
      ...STD8, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, s.tatPokhara(false), s.pokGhandruk, s.ghanChhomrong,
      ...SANCTUARY, s.jhinuLandruk, s.landrukAus, s.ausPokhara,
    ],
  ),
  def(
    "Annapurna Circuit, Muktinath, Poon Hill and Complete ABC Trek 24 Days",
    "abc",
    HERO.abcSnow,
    "Its sanctuary section is the slow, complete version, with nights at Himalaya, Machhapuchhre Base Camp and Annapurna Base Camp itself.",
    [...COMPLETE9, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadChhomrong, ...SANCTUARY_COMPLETE, s.jhinuPokhara],
  ),
  def(
    "Complete Annapurna Circuit, Ghorepani Poon Hill and ABC Adventure 25 Days",
    "abc",
    HERO.abc,
    "It is the most complete of the sanctuary combinations: the full circuit on foot, Poon Hill, a night in Ghandruk and the slow approach to base camp via Machhapuchhre Base Camp.",
    [
      ...COMPLETE9, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk,
      s.ghanChhomrong, ...SANCTUARY_COMPLETE, s.jhinuPokhara,
    ],
  ),
];

export const MARDI_ABC_TREKS: TrekDef[] = [
  def(
    "Annapurna Circuit, Mardi Himal and ABC Trek 19 Days",
    "mardi-abc",
    HERO.mardiRidge,
    "After the circuit it follows our classic ten-day Mardi Himal and ABC loop from Pokhara: up the Mardi ridge to its base camp, down through Landruk and into the Annapurna Sanctuary.",
    [...STD8, s.mukPokhara(false), ...MARDI_ABC_LOOP],
  ),
  def(
    "Annapurna Circuit, Poon Hill, Mardi Himal and ABC Trek 20 Days",
    "mardi-abc",
    HERO.poonHill,
    "It is the quickest way to take in all four great viewpoints of the region — the Thorong La, Poon Hill, Mardi Himal and Annapurna Base Camp — in under three weeks.",
    [...FAST7, s.mukTatopani, s.tatGhorepani, s.phTikPokhara(false), ...MARDI_ABC_LOOP],
  ),
  def(
    "Annapurna Circuit, Muktinath, Mardi Himal and ABC Trek 21 Days",
    "mardi-abc",
    HERO.abc,
    "It goes to the sanctuary first, then crosses from Jhinu to Landruk and climbs the Mardi Himal ridge at an unhurried pace, finishing through Siding.",
    [...STD8, s.mukPokhara(false), s.pokChhomrong, ...ABC_THEN_MARDI],
  ),
  def(
    "Annapurna Circuit, Poon Hill, Ghandruk, Mardi Himal and ABC Trek 22 Days",
    "mardi-abc",
    HERO.mardiClouds,
    "It is walked end to end without a break in Pokhara: from the Tatopani hot springs over Poon Hill and Ghandruk onto the Mardi ridge, then down through Landruk into the sanctuary.",
    [
      ...STD8, s.mukTatopani, s.tatGhorepani, s.phTadapani, s.tadGhandruk, s.ghanPitam, s.pitamLow, s.lowHigh,
      s.highBcLow, s.lowLandruk, s.landrukChhomrong, s.chhDovan, s.dovanABC, s.abcBamboo, s.bamJhinuPokhara,
    ],
  ),
  def(
    "Annapurna Circuit, Muktinath, Poon Hill, Mardi Himal and ABC Trek 23 Days",
    "mardi-abc",
    HERO.abcGroup,
    "It walks from Muktinath to Jomsom and takes the climb to Ghorepani in two easy stages before the Mardi Himal and ABC loop from Pokhara.",
    [...STD8, s.mukJomsom, s.jomTatopani, ...TO_GHOREPANI, s.phTikPokhara(false), ...MARDI_ABC_LOOP],
  ),
  def(
    "Annapurna Circuit, Poon Hill, ABC, Mardi Himal and Australian Camp Trek 24 Days",
    "mardi-abc",
    HERO.abcFlags,
    "It walks from Poon Hill straight into the sanctuary, then out by Landruk to a night at Australian Camp before the Mardi Himal ridge.",
    [
      ...STD8, s.mukTatopani, s.tatGhorepani, s.phTadapani, s.tadChhomrong, ...SANCTUARY,
      s.jhinuLandruk, s.landrukAus, ...MARDI_FROM_AUSTRALIAN_CAMP,
    ],
  ),
  def(
    "Complete Annapurna Circuit, Poon Hill, Mardi Himal and ABC Trek 25 Days",
    "mardi-abc",
    HERO.circuitSnow,
    "It starts walking at Dharapani and spends the nights after the pass in Kagbeni and Marpha before the Poon Hill sunrise and the Mardi Himal and ABC loop.",
    [...COMPLETE9, s.mukKagbeni, s.kagMarpha, s.marTatopani, ...TO_GHOREPANI, s.phTikPokhara(false), ...MARDI_ABC_LOOP],
  ),
  def(
    "Annapurna Circuit, Poon Hill, Ghandruk, ABC and Mardi Himal Trek 26 Days",
    "mardi-abc",
    HERO.abcTrail,
    "It approaches the sanctuary through Ghandruk and Komrong Danda, then crosses from Jhinu to Landruk to finish on the Mardi Himal ridge.",
    [...STD8, s.mukJomsom, s.jomTatopani, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanChhomrong, ...ABC_THEN_MARDI],
  ),
  def(
    "Annapurna Circuit, Muktinath, ABC, Mardi Himal and Landruk Trek 27 Days",
    "mardi-abc",
    HERO.mardiBinoculars,
    "It walks every step of the Kali Gandaki from Muktinath to Tatopani, takes the slow approach to base camp, rests at the Jhinu hot springs and crosses to Landruk for the Mardi Himal ridge.",
    [
      ...STD8, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, s.tatPokhara(false), s.pokChhomrong, ...SANCTUARY_COMPLETE,
      s.jhinuRest, s.jhinuLandruk, ...MARDI_FROM_LANDRUK,
    ],
  ),
  def(
    "Complete Annapurna Circuit, Poon Hill, ABC, Mardi Himal and Australian Camp 28 Days",
    "mardi-abc",
    HERO.circuitLake,
    "It joins the complete circuit to the sanctuary and the Mardi ridge entirely on foot, with a night at Australian Camp in between.",
    [
      ...COMPLETE9, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, s.tatGhorepani, s.phTadapani, s.tadChhomrong, ...SANCTUARY,
      s.jhinuLandruk, s.landrukAus, ...MARDI_FROM_AUSTRALIAN_CAMP,
    ],
  ),
  def(
    "Annapurna Circuit, Poon Hill, Ghandruk, Landruk, ABC and Mardi Himal Adventure 30 Days",
    "mardi-abc",
    HERO.mardiFlag,
    "It is the grand tour of the Annapurnas: the circuit, the whole Kali Gandaki on foot, Poon Hill, Ghandruk, the slow approach to base camp, a rest at Jhinu and the Mardi ridge all the way to its base camp.",
    [
      ...STD8, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanChhomrong,
      ...SANCTUARY_COMPLETE, s.jhinuRest, s.jhinuLandruk, s.landrukForest, s.forestLow, s.lowHigh, s.highBcHigh,
      s.highSidPokhara,
    ],
  ),
];
