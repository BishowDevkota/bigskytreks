import { HERO } from "./content";
import { PHOTO } from "./photos";
import * as s from "./stages";
import type { Stage, TrekDef } from "./types";

/**
 * Ghorepani Poon Hill, Mardi Himal and Annapurna foothill treks, all trekking
 * only: day 1 starts with a pickup from a Pokhara hotel and the last day
 * arrives back in Pokhara. Titles without a day count are kept as given; their
 * length is set by the route.
 */

const def = (title: string, group: TrekDef["group"], heroImage: string, angle: string, stages: Stage[]): TrekDef => ({
  title,
  group,
  start: "pokhara",
  heroImage,
  angle,
  stages,
});

export const POON_HILL_TREKS: TrekDef[] = [
  def(
    "Poon Hill Short Trek 2 Days",
    "poon-hill",
    HERO.poonHill,
    "It is the quickest way to see the Poon Hill sunrise: a jeep to Ulleri and a short climb to Ghorepani on day 1, then the dawn view of Dhaulagiri and the Annapurnas and back in Pokhara by the evening.",
    [s.pokGhorepani, s.phTikPokhara(true)],
  ),
  def(
    "Poon Hill Express Trek 3 Days",
    "poon-hill",
    PHOTO.poonHillTower.id,
    "It walks the classic Poon Hill loop in three days without backtracking: up to Ghorepani, over Poon Hill to Tadapani, and down through Ghandruk.",
    [s.pokGhorepani, s.phTadapani, s.tadGhandrukPokhara],
  ),
  def(
    "Ghorepani Poon Hill Trek 4 Days",
    "poon-hill",
    PHOTO.poonHillFlags.id,
    "It is the classic loop walked in full from the road at Nayapul: up the Ulleri staircase to Ghorepani and back down through Tadapani and Ghandruk.",
    [s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadGhandrukPokhara],
  ),
  def(
    "Ghorepani Poon Hill and Ghandruk Trek 5 Days",
    "poon-hill",
    PHOTO.ghandrukNight.id,
    "It adds a night in Ghandruk, one of the largest Gurung villages in Nepal, and walks out of the hills on the old trail to Nayapul.",
    [s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadGhandruk, s.ghanNayPokhara],
  ),
  def(
    "Ghorepani Poon Hill and Australian Camp Trek 5 Days",
    "poon-hill",
    PHOTO.australianCamp.id,
    "From Poon Hill it crosses the Modi Khola via Ghandruk to Landruk and finishes with a night at Australian Camp, so you see the Annapurnas at sunrise from two of the best viewpoints near Pokhara.",
    [s.pokGhorepani, s.phTadapani, s.tadLandruk, s.landrukAus, s.ausPokhara],
  ),
  def(
    "Poon Hill, Ghandruk and Australian Camp Trek 6 Days",
    "poon-hill",
    PHOTO.tadapaniPanorama.id,
    "It takes the same crossing more slowly, with a night in Ghandruk and another in Landruk before Australian Camp.",
    [s.pokGhorepani, s.phTadapani, s.tadGhandruk, s.ghanLandruk, s.landrukAus, s.ausPokhara],
  ),
  def(
    "Ghorepani Poon Hill, Ghandruk and Australian Camp Trek 7 Days",
    "poon-hill",
    HERO.poonHillTerrace,
    "It walks in from Nayapul up the Ulleri staircase, then crosses Poon Hill, Ghandruk and Landruk to Australian Camp — the complete foothill traverse on foot.",
    [s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadGhandruk, s.ghanLandruk, s.landrukAus, s.ausPokhara],
  ),
  def(
    "Poon Hill Sunrise and Australian Camp Trek",
    "poon-hill",
    PHOTO.annapurnaSouthSunrise.id,
    "It pairs the two best sunrises near Pokhara: Poon Hill after the walk in from Nayapul, and Australian Camp at the end of the crossing through Ghandruk and Landruk.",
    [s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadLandruk, s.landrukAus, s.ausPokhara],
  ),
  def(
    "Ghorepani Poon Hill and Annapurna Panorama Trek",
    "poon-hill",
    PHOTO.tadapaniFishtail.id,
    "It strings together the finest viewpoints of the Annapurna foothills — Poon Hill, Tadapani, Ghandruk, Australian Camp and Dhampus — with a sunrise from a different one almost every morning.",
    [s.pokGhorepani, s.phTadapani, s.tadGhandruk, s.ghanLandruk, s.landrukAus, s.ausDhampusVillage, s.dhampusPokhara],
  ),
  def(
    "Poon Hill, Ghandruk and Dhampus Village Trek",
    "poon-hill",
    PHOTO.dhampus.id,
    "It is a village-to-village walk through the Gurung heartland, from Poon Hill to Ghandruk and Landruk and out along the ridge to Dhampus.",
    [s.pokGhorepani, s.phTadapani, s.tadGhandruk, s.ghanLandruk, s.landrukDhampus, s.dhampusPokhara],
  ),
];

export const POON_HILL_MARDI_TREKS: TrekDef[] = [
  def(
    "Poon Hill and Mardi Himal Short Trek 5 Days",
    "poon-hill-mardi",
    HERO.mardiRidge,
    "It fits both treks into five days with an included hotel night in Pokhara between them: sunrise on Poon Hill, then up the Mardi Himal ridge to High Camp, face to face with Machhapuchhre.",
    [s.pokGhorepani, s.phTikPokhara(false), s.pokForest, s.forestHigh, s.highSidPokhara],
  ),
  def(
    "Ghorepani Poon Hill and Mardi Himal Trek 6 Days",
    "poon-hill-mardi",
    PHOTO.mardiFishtail.id,
    "It adds the dawn climb from High Camp to the Mardi Himal Upper Viewpoint (4,200 m), with a hotel night in Pokhara between the two treks.",
    [s.pokGhorepani, s.phTikPokhara(false), s.pokForest, s.forestHigh, s.highVpLow, s.lowSidPokhara],
  ),
  def(
    "Poon Hill, Mardi Himal and Dhampus Trek 7 Days",
    "poon-hill-mardi",
    PHOTO.mardiSunset.id,
    "It finishes in the foothills instead of driving out from Siding: down from the Mardi ridge through Pothana to a last night in the Gurung village of Dhampus.",
    [s.pokGhorepani, s.phTikPokhara(false), s.pokForest, s.forestHigh, s.highVpLow, s.lowDhampus, s.dhampusPokhara],
  ),
  def(
    "Ghorepani Poon Hill and Mardi Himal Trek via Ghandruk 8 Days",
    "poon-hill-mardi",
    HERO.mardi,
    "It links the two treks entirely on foot: from Poon Hill to Ghandruk, across the Modi Khola via Landruk, and onto the Mardi Himal ridge with no drive in the middle.",
    [s.pokGhorepani, s.phTadapani, s.tadGhandruk, s.ghanPitam, s.pitamForest, s.forestHigh, s.highVpLow, s.lowSidPokhara],
  ),
  def(
    "Poon Hill, Mardi Himal and Australian Camp Trek 8 Days",
    "poon-hill-mardi",
    HERO.mardiClouds,
    "From Poon Hill it crosses through Ghandruk and Landruk to a night at Australian Camp, then climbs the Mardi Himal ridge from there.",
    [s.pokGhorepani, s.phTadapani, s.tadLandruk, s.landrukAus, s.ausForest, s.forestHigh, s.highVpLow, s.lowSidPokhara],
  ),
  def(
    "Ghorepani Poon Hill, Mardi Himal and Dhampus Trek 9 Days",
    "poon-hill-mardi",
    PHOTO.mardiSunrise.id,
    "It walks from Poon Hill through Ghandruk onto the Mardi ridge, and comes down through Pothana to finish with a night in Dhampus.",
    [
      s.pokGhorepani, s.phTadapani, s.tadGhandruk, s.ghanPitam, s.pitamForest, s.forestHigh, s.highVpLow, s.lowDhampus,
      s.dhampusPokhara,
    ],
  ),
  def(
    "Poon Hill, Mardi Himal, Australian Camp and Dhampus Trek 9 Days",
    "poon-hill-mardi",
    PHOTO.australianCamp.id,
    "It takes in the full set of foothill viewpoints — Poon Hill, Australian Camp and Dhampus — with the Mardi Himal ridge in between.",
    [
      s.pokGhorepani, s.phTadapani, s.tadLandruk, s.landrukAus, s.ausForest, s.forestHigh, s.highVpLow, s.lowDhampus,
      s.dhampusPokhara,
    ],
  ),
  def(
    "Annapurna Poon Hill and Mardi Himal Combined Trek 10 Days",
    "poon-hill-mardi",
    PHOTO.mardiAnnapurnas.id,
    "It is the classic combination at an easy pace: on foot from Nayapul, over Poon Hill and through Ghandruk, and up the Mardi ridge with nights at Forest Camp, Low Camp and High Camp.",
    [
      s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadGhandruk, s.ghanPitam, s.pitamForest, s.forestLow, s.lowHigh,
      s.highVpLow, s.lowSidPokhara,
    ],
  ),
  def(
    "Ghorepani Poon Hill, Mardi Himal and Australian Camp Circuit Trek 10 Days",
    "poon-hill-mardi",
    HERO.poonHillSign,
    "It walks a full circuit of the foothills from the road at Nayapul: up the Ulleri staircase, over Poon Hill, across Landruk to Australian Camp, and up the Mardi ridge in easy stages.",
    [
      s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadLandruk, s.landrukAus, s.ausForest, s.forestLow, s.lowHigh,
      s.highVpLow, s.lowSidPokhara,
    ],
  ),
  def(
    "Complete Poon Hill, Mardi Himal, Ghandruk, Australian Camp and Dhampus Trek 11 Days",
    "poon-hill-mardi",
    PHOTO.poonHillFlags.id,
    "It is the most complete foothill journey of the series: Nayapul to Poon Hill, Ghandruk, Landruk and Australian Camp, the Mardi Himal ridge, and a last night in Dhampus.",
    [
      s.pokTikhedhunga, s.tikGhorepani, s.phTadapani, s.tadGhandruk, s.ghanLandruk, s.landrukAus, s.ausForest, s.forestHigh,
      s.highVpLow, s.lowDhampus, s.dhampusPokhara,
    ],
  ),
  def(
    "Poon Hill and Mardi Himal Adventure Trek",
    "poon-hill-mardi",
    HERO.mardiBinoculars,
    "It goes the whole way on the Mardi ridge — past the Upper Viewpoint to Mardi Himal Base Camp at 4,500 m — after walking from Poon Hill through Ghandruk.",
    [
      s.pokGhorepani, s.phTadapani, s.tadGhandruk, s.ghanPitam, s.pitamForest, s.forestLow, s.lowHigh, s.highBcHigh,
      s.highSidPokhara,
    ],
  ),
  def(
    "Poon Hill to Mardi Himal High Viewpoint Trek",
    "poon-hill-mardi",
    HERO.mardiFlag,
    "It is the quickest way to walk from Poon Hill to the Mardi Himal Upper Viewpoint without a drive in between, climbing from Landruk to the ridge on a steep forest trail.",
    [s.pokGhorepani, s.phTadapani, s.tadLandruk, s.landrukForestDirect, s.forestHigh, s.highVpLow, s.lowSidPokhara],
  ),
  def(
    "Annapurna Sunrise and Mardi Himal Ridge Trek",
    "poon-hill-mardi",
    PHOTO.mardiClouds.id,
    "It walks in to Poon Hill from Nayapul for the classic sunrise, rests a night in Pokhara, then climbs the Mardi Himal ridge in easy stages from Kande.",
    [s.pokTikhedhunga, s.tikGhorepani, s.phTikPokhara(false), s.pokForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowSidPokhara],
  ),
  def(
    "Poon Hill and Machhapuchhre Viewpoint Trek",
    "poon-hill-mardi",
    PHOTO.fishtailSunset.id,
    "It is built around Machhapuchhre: sunrise on the fishtail peak from Poon Hill and Tadapani, then a night at Mardi High Camp, directly beneath it.",
    [s.pokGhorepani, s.phTadapani, s.tadLandruk, s.landrukForestDirect, s.forestHigh, s.highSidPokhara],
  ),
  def(
    "Poon Hill and Mardi Himal Family Adventure Trek",
    "poon-hill-mardi",
    PHOTO.mardiTeaHouse.id,
    "It is paced for families and first-time trekkers: short walking days, a hotel night in Pokhara between Poon Hill and Mardi Himal, and four gentle stages up the Mardi ridge.",
    [s.pokGhorepani, s.phTikPokhara(false), s.pokPitam, s.pitamForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowSidPokhara],
  ),
];

export const FOOTHILL_TREKS: TrekDef[] = [
  def(
    "Australian Camp, Pothana and Mardi Himal Trek",
    "foothills",
    PHOTO.australianCamp.id,
    "It starts with a night at Australian Camp and follows the ridge through Pothana onto the Mardi Himal trail, climbing to the Upper Viewpoint in easy stages.",
    [s.pokAus, s.ausForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowSidPokhara],
  ),
  def(
    "Annapurna Short Trek with Australian Camp and Dhampus",
    "foothills",
    PHOTO.dhampus.id,
    "It is the gentlest way to see the Annapurnas up close: three short days on foot from Kande, with sunrise at Australian Camp and sunset in the Gurung village of Dhampus.",
    [s.pokAus, s.ausDhampusVillage, s.dhampusPokhara],
  ),
];
