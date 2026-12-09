import { HERO } from "./content";
import { PHOTO, SITE_PHOTO } from "./photos";
import * as s from "./stages";
import type { Stage, TrekDef } from "./types";

/**
 * Annapurna Base Camp combinations, all trekking only: day 1 starts with a
 * pickup from a Pokhara hotel and the last day arrives back in Pokhara.
 */

// The sanctuary from a night in Chhomrong to a night at Bamboo on the way out, at three paces.
const FAST_ABC = [s.chhHimalaya, s.himABC, s.abcBamboo];
const STD_ABC = [s.chhBamboo, s.bamDeurali, s.deuABC, s.abcBamboo];
/** With nights at Himalaya and Machhapuchhre Base Camp. */
const SLOW_ABC = [s.chhBamboo, s.bamHimalaya, s.himMBC, s.mbcABC, s.abcBamboo];

/** From Bamboo, out past the Jhinu hot springs and west over Tadapani to the Khopra ridge. */
const TO_KHOPRA = [s.bamJhinu, s.jhinuTadapani, s.tadBayeli, s.bayeliChistibung, s.chistibungKhopra];
/** From Khopra down to Swanta and out via Ghorepani and Ulleri, without Poon Hill. */
const KHOPRA_OUT = [s.khopraSwanta, s.swantaUlleri, s.ulleriPokhara(true)];

const def = (title: string, group: TrekDef["group"], heroImage: string, angle: string, stages: Stage[]): TrekDef => ({
  title,
  group,
  start: "pokhara",
  heroImage,
  angle,
  stages,
});

export const ABC_POKHARA_TREKS: TrekDef[] = [
  def(
    "Annapurna Base Camp Short Trek 4 Days",
    "abc-pokhara",
    PHOTO.abcSunrise.id,
    "It is the quickest way into the Annapurna Sanctuary on foot: two long days up the Modi Khola gorge to a night at Machhapuchhre Base Camp, sunrise at Annapurna Base Camp on day 3 and back in Pokhara the next evening.",
    [s.pokSinuwa, s.sinMBC, s.mbcAbcBamboo, s.bamJhinuPokhara],
  ),
  def(
    "Annapurna Base Camp Short Trek 5 Days",
    "abc-pokhara",
    HERO.abc,
    "It adds a night at Annapurna Base Camp itself, so you see both sunset and sunrise from inside the sanctuary, while still reaching base camp on day 3.",
    [s.pokSinuwa, s.sinDeurali, s.deuABC, s.abcBamboo, s.bamJhinuPokhara],
  ),
  def(
    "Annapurna Base Camp Trek via Ghandruk 6 Days",
    "abc-pokhara",
    PHOTO.ghandrukNight.id,
    "It starts with an afternoon in Ghandruk, the great Gurung village, and crosses Komrong Danda to Chhomrong before a quick climb through the gorge to base camp.",
    [s.pokKimcheGhandruk, s.ghanChhomrong, ...FAST_ABC, s.bamJhinuPokhara],
  ),
  def(
    "Annapurna Base Camp Trek via Ghandruk 7 Days",
    "abc-pokhara",
    HERO.abcFlags,
    "It takes the same route through Ghandruk and over Komrong Danda at the standard pace, with nights at Bamboo and Deurali before base camp.",
    [s.pokKimcheGhandruk, s.ghanChhomrong, ...STD_ABC, s.bamJhinuPokhara],
  ),
  def(
    "Annapurna Base Camp and Landruk Trek 7 Days",
    "abc-pokhara",
    PHOTO.chhomrong.id,
    "It walks in from Kande over the Australian Camp ridge to a night in Landruk, then crosses the Modi Khola via Jhinu to Chhomrong and the sanctuary.",
    [s.pokLandruk, s.landrukChhomrong, ...STD_ABC, s.bamJhinuPokhara],
  ),
  def(
    "Annapurna Base Camp and Landruk Trek 8 Days",
    "abc-pokhara",
    PHOTO.jhinu.id,
    "It follows the same route in through Landruk and adds a night at Jhinu Danda on the way out, with time for a long soak in the hot springs.",
    [s.pokLandruk, s.landrukChhomrong, ...STD_ABC, s.bamJhinu, s.jhinuPokhara],
  ),
  def(
    "Annapurna Base Camp, Landruk and Australian Camp Trek 8 Days",
    "abc-pokhara",
    PHOTO.australianCamp.id,
    "It begins with an easy afternoon walk to Australian Camp for sunset and sunrise over the whole range, then follows the ridge down to Landruk and on into the sanctuary.",
    [s.pokAus, s.ausLandruk, s.landrukChhomrong, ...STD_ABC, s.bamJhinuPokhara],
  ),
  def(
    "Annapurna Base Camp, Landruk and Australian Camp Trek 9 Days",
    "abc-pokhara",
    HERO.abcTrail,
    "It takes the same route in by Australian Camp and Landruk, with a night at the Jhinu Danda hot springs on the way out.",
    [s.pokAus, s.ausLandruk, s.landrukChhomrong, ...STD_ABC, s.bamJhinu, s.jhinuPokhara],
  ),
  def(
    "Annapurna Base Camp, Landruk and Australian Camp Trek 10 Days",
    "abc-pokhara",
    PHOTO.mbc.id,
    "Its sanctuary section is the slow, complete version, with nights at Himalaya and Machhapuchhre Base Camp before Annapurna Base Camp.",
    [s.pokAus, s.ausLandruk, s.landrukChhomrong, ...SLOW_ABC, s.bamJhinu, s.jhinuPokhara],
  ),
];

export const ABC_POON_HILL_TREKS: TrekDef[] = [
  def(
    "Annapurna Base Camp and Poon Hill Trek 7 Days",
    "abc-poon-hill",
    HERO.poonHill,
    "It is the shortest way to combine the two: a jeep to Ulleri, sunrise on Poon Hill on day 2, then across Tadapani to Chhomrong and a quick climb through the gorge to base camp.",
    [s.pokGhorepani, s.phTadapani, s.tadChhomrong, ...FAST_ABC, s.bamJhinuPokhara],
  ),
  def(
    "Annapurna Base Camp and Poon Hill Trek 8 Days",
    "abc-poon-hill",
    PHOTO.poonHillFlags.id,
    "It follows the same route at the standard pace through the sanctuary, with nights at Bamboo and Deurali before base camp.",
    [s.pokGhorepani, s.phTadapani, s.tadChhomrong, ...STD_ABC, s.bamJhinuPokhara],
  ),
  def(
    "Annapurna Base Camp and Poon Hill Trek 9 Days",
    "abc-poon-hill",
    PHOTO.annapurnaSouthSunrise.id,
    "It walks in the classic way, from Nayapul up the Ulleri staircase to Ghorepani, instead of taking the jeep.",
    [s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadChhomrong, ...STD_ABC, s.bamJhinuPokhara],
  ),
  def(
    "Annapurna Base Camp and Poon Hill Trek 10 Days",
    "abc-poon-hill",
    PHOTO.fishtailSunset.id,
    "It takes the slow, complete approach to base camp, with a night beneath Machhapuchhre, and finishes with a night at the Jhinu Danda hot springs.",
    [s.pokGhorepani, s.phTadapani, s.tadChhomrong, ...SLOW_ABC, s.bamJhinu, s.jhinuPokhara],
  ),
  def(
    "Annapurna Base Camp, Poon Hill and Ghandruk Trek 9 Days",
    "abc-poon-hill",
    PHOTO.tadapaniPanorama.id,
    "From Poon Hill it drops to Ghandruk, one of the largest Gurung villages in Nepal, and crosses Komrong Danda to Chhomrong and the sanctuary.",
    [s.pokGhorepani, s.phTadapani, s.tadGhandruk, s.ghanChhomrong, ...STD_ABC, s.bamJhinuPokhara],
  ),
  def(
    "Annapurna Base Camp, Poon Hill and Ghandruk Trek 10 Days",
    "abc-poon-hill",
    HERO.abcGroup,
    "It walks in from Nayapul up the Ulleri staircase, crosses Poon Hill to Ghandruk and approaches the sanctuary over Komrong Danda.",
    [s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadGhandruk, s.ghanChhomrong, ...STD_ABC, s.bamJhinuPokhara],
  ),
  def(
    "Annapurna Base Camp, Poon Hill and Ghandruk Trek 11 Days",
    "abc-poon-hill",
    PHOTO.rhododendrons.id,
    "It is the same walk from Nayapul through Poon Hill and Ghandruk, with a night at the Jhinu Danda hot springs on the way out.",
    [s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadGhandruk, s.ghanChhomrong, ...STD_ABC, s.bamJhinu, s.jhinuPokhara],
  ),
  def(
    "Annapurna Base Camp, Poon Hill and Ghandruk Trek 12 Days",
    "abc-poon-hill",
    PHOTO.sanctuaryPanorama.id,
    "It is the unhurried version: on foot from Nayapul, through Poon Hill and Ghandruk, the slow approach to base camp via Machhapuchhre Base Camp and a last night at Jhinu.",
    [s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadGhandruk, s.ghanChhomrong, ...SLOW_ABC, s.bamJhinu, s.jhinuPokhara],
  ),
  def(
    "Annapurna Base Camp, Poon Hill and Landruk Trek 10 Days",
    "abc-poon-hill",
    PHOTO.poonHillTower.id,
    "After the sanctuary it crosses the Modi Khola to a quiet night in Landruk and walks out over the Australian Camp ridge rather than taking the jeep.",
    [s.pokGhorepani, s.phTadapani, s.tadChhomrong, ...STD_ABC, s.bamJhinu, s.jhinuLandrukEnd, s.landrukPokhara],
  ),
  def(
    "Annapurna Base Camp, Poon Hill and Landruk Trek 11 Days",
    "abc-poon-hill",
    PHOTO.ghorepaniNight.id,
    "It walks in from Nayapul up the Ulleri staircase and out through Landruk and Australian Camp, so the whole journey is on foot apart from short drives at each end.",
    [s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadChhomrong, ...STD_ABC, s.bamJhinu, s.jhinuLandrukEnd, s.landrukPokhara],
  ),
  def(
    "Annapurna Base Camp, Poon Hill and Landruk Trek 12 Days",
    "abc-poon-hill",
    HERO.abcSnow,
    "It adds the slow approach to base camp, with a night at Machhapuchhre Base Camp, to the walk in from Nayapul and the walk out through Landruk.",
    [s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadChhomrong, ...SLOW_ABC, s.bamJhinu, s.jhinuLandrukEnd, s.landrukPokhara],
  ),
];

export const ABC_MARDI_TREKS: TrekDef[] = [
  def(
    "Annapurna Base Camp and Mardi Himal Trek 9 Days",
    "abc-mardi",
    PHOTO.mardiFishtail.id,
    "It climbs the Mardi Himal ridge first, which acclimatises you for the sanctuary, then drops to Landruk and crosses to Chhomrong for a quick climb to base camp.",
    [s.pokForest, s.forestHigh, s.highVpLow, s.lowLandruk, s.landrukChhomrong, ...FAST_ABC, s.bamJhinuPokhara],
  ),
  def(
    "Annapurna Base Camp and Mardi Himal Trek 10 Days",
    "abc-mardi",
    HERO.mardi,
    "It is the same loop with an extra night at Low Camp on the way up the Mardi ridge, so the climb to High Camp is split into two easy days.",
    [s.pokForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowLandruk, s.landrukChhomrong, ...FAST_ABC, s.bamJhinuPokhara],
  ),
  def(
    "Annapurna Base Camp, Mardi Himal and Landruk Trek 12 Days",
    "abc-mardi",
    PHOTO.mardiSunrise.id,
    "It goes to the sanctuary first, then crosses from Jhinu to Landruk and climbs the Mardi Himal ridge at an unhurried pace, finishing through Siding.",
    [s.pokChhomrong, ...STD_ABC, s.bamJhinu, s.jhinuLandruk, s.landrukForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowSidPokhara],
  ),
  def(
    "Annapurna Base Camp, Mardi Himal and Australian Camp Trek 12 Days",
    "abc-mardi",
    HERO.mardiClouds,
    "It starts with a night at Australian Camp, climbs the Mardi Himal ridge from there, and comes down through Landruk into the sanctuary.",
    [s.pokAus, s.ausForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowLandruk, s.landrukChhomrong, ...STD_ABC, s.bamJhinuPokhara],
  ),
];

export const ABC_POON_HILL_MARDI_TREKS: TrekDef[] = [
  def(
    "Annapurna Base Camp, Poon Hill and Mardi Himal Trek 11 Days",
    "abc-poon-hill-mardi",
    HERO.mardiRidge,
    "It takes in the region's three great viewpoints in under two weeks — Poon Hill, Annapurna Base Camp and the Mardi Himal ridge — linked on foot from Jhinu via Landruk.",
    [s.pokGhorepani, s.phTadapani, s.tadChhomrong, ...FAST_ABC, s.bamJhinu, s.jhinuForest, s.forestHigh, s.highVpLow, s.lowSidPokhara],
  ),
  def(
    "Annapurna Base Camp, Poon Hill and Mardi Himal Trek 12 Days",
    "abc-poon-hill-mardi",
    PHOTO.mardiSunset.id,
    "It is the same route at the standard pace through the sanctuary, with nights at Bamboo and Deurali before base camp.",
    [s.pokGhorepani, s.phTadapani, s.tadChhomrong, ...STD_ABC, s.bamJhinu, s.jhinuForest, s.forestHigh, s.highVpLow, s.lowSidPokhara],
  ),
  def(
    "Annapurna Base Camp, Poon Hill and Mardi Himal Trek 13 Days",
    "abc-poon-hill-mardi",
    PHOTO.mardiAnnapurnas.id,
    "It adds a quiet night in Landruk between the hot springs and the Mardi ridge, which it reaches by the forest trail through Pitam Deurali.",
    [s.pokGhorepani, s.phTadapani, s.tadChhomrong, ...STD_ABC, s.bamJhinu, s.jhinuLandruk, s.landrukForest, s.forestHigh, s.highVpLow, s.lowSidPokhara],
  ),
  def(
    "Annapurna Base Camp, Poon Hill, Mardi Himal and Australian Camp Trek 14 Days",
    "abc-poon-hill-mardi",
    HERO.mardiFlag,
    "After the sanctuary it walks out by Landruk to a night at Australian Camp, then climbs the Mardi Himal ridge from there.",
    [
      s.pokGhorepani, s.phTadapani, s.tadChhomrong, ...STD_ABC, s.bamJhinu, s.jhinuLandruk, s.landrukAus, s.ausForest,
      s.forestHigh, s.highVpLow, s.lowSidPokhara,
    ],
  ),
  def(
    "Annapurna Base Camp, Poon Hill, Mardi Himal and Australian Camp Trek 15 Days",
    "abc-poon-hill-mardi",
    HERO.poonHillSign,
    "It walks in from Nayapul up the Ulleri staircase to Poon Hill before the sanctuary, Australian Camp and the Mardi ridge.",
    [
      s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadChhomrong, ...STD_ABC, s.bamJhinu, s.jhinuLandruk, s.landrukAus,
      s.ausForest, s.forestHigh, s.highVpLow, s.lowSidPokhara,
    ],
  ),
  def(
    "Annapurna Base Camp, Poon Hill, Mardi Himal and Australian Camp Trek 16 Days",
    "abc-poon-hill-mardi",
    PHOTO.mardiTeaHouse.id,
    "It climbs the Mardi Himal ridge in easy stages, with a night at Low Camp below the open ridge, after the walk in from Nayapul and the sanctuary.",
    [
      s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadChhomrong, ...STD_ABC, s.bamJhinu, s.jhinuLandruk, s.landrukAus,
      s.ausForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowSidPokhara,
    ],
  ),
  def(
    "Annapurna Base Camp, Poon Hill, Mardi Himal and Australian Camp Trek 17 Days",
    "abc-poon-hill-mardi",
    HERO.mardiBinoculars,
    "It is the complete version: the slow approach to Annapurna Base Camp via Machhapuchhre Base Camp, and the whole Mardi ridge to Mardi Himal Base Camp at 4,500 m.",
    [
      s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadChhomrong, ...SLOW_ABC, s.bamJhinu, s.jhinuLandruk, s.landrukAus,
      s.ausForest, s.forestLow, s.lowHigh, s.highBcHigh, s.highSidPokhara,
    ],
  ),
  def(
    "Annapurna Base Camp, Ghorepani Poon Hill and Mardi Himal Trek 18 Days",
    "abc-poon-hill-mardi",
    PHOTO.hiunchuli.id,
    "It is the slow, complete tour of all three: on foot from Nayapul, through Ghandruk to the sanctuary via Machhapuchhre Base Camp, a rest day at Jhinu and the Mardi ridge to its base camp.",
    [
      s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadGhandruk, s.ghanChhomrong, ...SLOW_ABC, s.bamJhinu, s.jhinuRest,
      s.jhinuLandruk, s.landrukForest, s.forestLow, s.lowHigh, s.highBcHigh, s.highSidPokhara,
    ],
  ),
  def(
    "Annapurna Base Camp, Poon Hill, Mardi Himal and Landruk Trek 19 Days",
    "abc-poon-hill-mardi",
    PHOTO.deurali.id,
    "It walks the loop the other way round: up the Mardi Himal ridge first, down through Landruk and Ghandruk into the sanctuary, and out over Tadapani to finish with the sunrise on Poon Hill.",
    [
      s.pokPitam, s.pitamForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowLandruk, s.landrukGhandruk, s.ghanChhomrong,
      ...SLOW_ABC, s.bamJhinu, s.jhinuRest, s.jhinuTadapani, s.tadGhorepani, s.phTik, s.tikNayPokhara,
    ],
  ),
];

export const ABC_KHOPRA_TREKS: TrekDef[] = [
  def(
    "Annapurna Base Camp and Khopra Danda Trek 12 Days",
    "abc-khopra",
    SITE_PHOTO.khopraHero,
    "From base camp it crosses west to Tadapani and follows the quiet community trail to Khopra Danda, a ridge facing Dhaulagiri, before walking out via Swanta and Ulleri.",
    [s.pokSinuwa, s.sinDeurali, s.deuABC, s.abcBamboo, ...TO_KHOPRA, ...KHOPRA_OUT],
  ),
  def(
    "Annapurna Base Camp and Khopra Danda Trek 13 Days",
    "abc-khopra",
    PHOTO.khopraView.id,
    "It is the same crossing from the sanctuary to Khopra Danda, with the standard approach to base camp through Chhomrong, Bamboo and Deurali.",
    [s.pokChhomrong, ...STD_ABC, ...TO_KHOPRA, ...KHOPRA_OUT],
  ),
  def(
    "Annapurna Base Camp, Khopra Danda and Poon Hill Trek 14 Days",
    "abc-khopra",
    SITE_PHOTO.khayerLake,
    "It adds a day hike from Khopra to the sacred Khayer Lake (4,660 m) beneath Annapurna South, then climbs to Ghorepani for the Poon Hill sunrise before driving back from Tikhedhunga.",
    [s.pokChhomrong, ...STD_ABC, ...TO_KHOPRA, s.khopraKhayer, s.khopraSwanta, s.swantaGhorepani, s.phTikPokhara(true)],
  ),
  def(
    "Annapurna Base Camp, Khopra Danda and Poon Hill Trek 15 Days",
    "abc-khopra",
    PHOTO.khopraSteps.id,
    "It is the same route via Khayer Lake and Poon Hill, finishing at an easier pace with a night at Tikhedhunga and a last morning's walk out to Nayapul.",
    [s.pokChhomrong, ...STD_ABC, ...TO_KHOPRA, s.khopraKhayer, s.khopraSwanta, s.swantaGhorepani, s.phTik, s.tikNayPokhara],
  ),
  def(
    "Annapurna Base Camp, Khopra Danda and Mardi Himal Trek 16 Days",
    "abc-khopra",
    PHOTO.mardiClouds.id,
    "It is the grand traverse of the southern Annapurnas, walked end to end without a break in Pokhara: up the Mardi Himal ridge, down through Landruk into the sanctuary, and west over Tadapani to Khopra Danda.",
    [s.pokForest, s.forestHigh, s.highVpLow, s.lowLandruk, s.landrukChhomrong, ...FAST_ABC, ...TO_KHOPRA, ...KHOPRA_OUT],
  ),
  def(
    "Annapurna Base Camp, Khopra Danda and Mardi Himal Trek 17 Days",
    "abc-khopra",
    PHOTO.khopraYak.id,
    "It follows the same traverse with the standard approach to base camp through Bamboo and Deurali.",
    [s.pokForest, s.forestHigh, s.highVpLow, s.lowLandruk, s.landrukChhomrong, ...STD_ABC, ...TO_KHOPRA, ...KHOPRA_OUT],
  ),
  def(
    "Annapurna Base Camp, Khopra Danda and Mardi Himal Trek 18 Days",
    "abc-khopra",
    PHOTO.khopraSign.id,
    "It adds the day hike from Khopra to the sacred Khayer Lake (4,660 m) beneath Annapurna South, the highest point of the trek.",
    [s.pokForest, s.forestHigh, s.highVpLow, s.lowLandruk, s.landrukChhomrong, ...STD_ABC, ...TO_KHOPRA, s.khopraKhayer, ...KHOPRA_OUT],
  ),
  def(
    "Annapurna Base Camp, Khopra Danda and Mardi Himal Trek 19 Days",
    "abc-khopra",
    PHOTO.fishtailDovan.id,
    "It splits the climb up the Mardi ridge with a night at Low Camp, then crosses the sanctuary to Khopra Danda and Khayer Lake.",
    [
      s.pokForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowLandruk, s.landrukChhomrong, ...STD_ABC, ...TO_KHOPRA,
      s.khopraKhayer, ...KHOPRA_OUT,
    ],
  ),
  def(
    "Annapurna Base Camp, Khopra Danda and Mardi Himal Trek 20 Days",
    "abc-khopra",
    PHOTO.abcTrail.id,
    "It takes the slow, complete approach to base camp, with a night at Machhapuchhre Base Camp, between the Mardi ridge and Khopra Danda.",
    [
      s.pokForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowLandruk, s.landrukChhomrong, ...SLOW_ABC, ...TO_KHOPRA,
      s.khopraKhayer, ...KHOPRA_OUT,
    ],
  ),
  def(
    "Annapurna Base Camp, Khopra Danda and Mardi Himal Trek 21 Days",
    "abc-khopra",
    HERO.mardiBinoculars,
    "It goes the whole way at both ends — past the Mardi viewpoint to Mardi Himal Base Camp at 4,500 m, and from Khopra to Khayer Lake at 4,660 m — with the complete approach to Annapurna Base Camp in between.",
    [
      s.pokForest, s.forestLow, s.lowHigh, s.highBcHigh, s.highForest, s.forestLandruk, s.landrukChhomrong, ...SLOW_ABC,
      ...TO_KHOPRA, s.khopraKhayer, ...KHOPRA_OUT,
    ],
  ),
  def(
    "Annapurna Base Camp, Khopra Danda, Poon Hill and Ghandruk Trek 18 Days",
    "abc-khopra",
    PHOTO.ghandrukNight.id,
    "It starts in Ghandruk, takes the slow approach to base camp and rests a day at the Jhinu hot springs, then crosses to Khopra Danda and Khayer Lake and finishes over Poon Hill.",
    [
      s.pokKimcheGhandruk, s.ghanChhomrong, ...SLOW_ABC, s.bamJhinu, s.jhinuRest, s.jhinuTadapani, s.tadBayeli,
      s.bayeliChistibung, s.chistibungKhopra, s.khopraKhayer, s.khopraSwanta, s.swantaGhorepani, s.phTik, s.tikNayPokhara,
    ],
  ),
  def(
    "Annapurna Base Camp, Khopra Danda, Mardi Himal and Australian Camp Trek 20 Days",
    "abc-khopra",
    PHOTO.australianCamp.id,
    "It starts with a night at Australian Camp and climbs the Mardi Himal ridge from there, then crosses the sanctuary and the Tadapani ridge to Khopra Danda and Khayer Lake.",
    [
      s.pokAus, s.ausForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowLandruk, s.landrukChhomrong, ...STD_ABC, ...TO_KHOPRA,
      s.khopraKhayer, ...KHOPRA_OUT,
    ],
  ),
  def(
    "Annapurna Base Camp, Khopra Danda, Poon Hill, Mardi Himal and Australian Camp Trek 22 Days",
    "abc-khopra",
    SITE_PHOTO.khopraHero,
    "It is the most complete journey of the series: Australian Camp, the Mardi Himal ridge, the slow approach to Annapurna Base Camp, Khopra Danda and Khayer Lake, finishing with the sunrise on Poon Hill.",
    [
      s.pokAus, s.ausForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowLandruk, s.landrukChhomrong, ...SLOW_ABC, ...TO_KHOPRA,
      s.khopraKhayer, s.khopraSwanta, s.swantaGhorepani, s.phTik, s.tikNayPokhara,
    ],
  ),
];
