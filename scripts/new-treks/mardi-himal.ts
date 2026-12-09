import { HERO } from "./content";
import { PHOTO } from "./photos";
import * as s from "./stages";
import type { Stage, TrekDef } from "./types";

/**
 * Mardi Himal on its own, from 2 to 6 days, all trekking only: day 1 starts
 * with a pickup from a Pokhara hotel and the last day arrives back in Pokhara.
 *
 * Each step up the list goes one camp higher: Low Camp and Badal Danda, High
 * Camp, the Upper Viewpoint, Mardi Himal Base Camp, and finally the whole trail
 * at an easy pace with a first night at Australian Camp. The 2-day trek climbs
 * the quiet east side of the ridge from Siding and walks down the main trail to
 * Kande; the others climb from Kande and come down through Siding.
 */

const def = (title: string, heroImage: string, angle: string, stages: Stage[]): TrekDef => ({
  title,
  group: "mardi-himal",
  start: "pokhara",
  heroImage,
  angle,
  stages,
});

export const MARDI_HIMAL_TREKS: TrekDef[] = [
  def(
    "Mardi Himal Short Trek – 2 Days",
    PHOTO.mardiSunrise.id,
    "It is the quickest way onto the Mardi Himal ridge: a jeep to Siding and a steep forest climb to Low Camp for sunset on Machhapuchhre, then sunrise from Badal Danda and the whole ridge on foot down to Kande.",
    [s.pokSidLow, s.lowBadalKandePokhara],
  ),
  def(
    "Mardi Himal Express Trek – 3 Days",
    PHOTO.mardiTeaHouse.id,
    "It reaches High Camp (3,580 m) on day 2, for sunset and sunrise face to face with Machhapuchhre, and comes down the quiet east side of the ridge through Siding on day 3.",
    [s.pokForest, s.forestHigh, s.highSidPokhara],
  ),
  def(
    "Mardi Himal Viewpoint Trek – 4 Days",
    HERO.mardiBinoculars,
    "It adds the dawn climb from High Camp to the Upper Viewpoint (4,200 m), where most groups turn round, with Machhapuchhre, Mardi Himal and Annapurna South close enough to feel.",
    [s.pokForest, s.forestHigh, s.highVpLow, s.lowSidPokhara],
  ),
  def(
    "Mardi Himal Base Camp Trek – 5 Days",
    HERO.mardi,
    "It goes on past the viewpoint where most groups turn round, along the moraine to Mardi Himal Base Camp (4,500 m) — a bare, silent shelf beneath the ice of Mardi Himal and Machhapuchhre's south-west face that few trekkers reach.",
    [s.pokPitam, s.pitamForest, s.forestHigh, s.highBcHigh, s.highSidPokhara],
  ),
  def(
    "Mardi Himal Complete Trek – 6 Days",
    PHOTO.mardiFishtail.id,
    "It walks the whole trail at the easiest pace — a first night at Australian Camp, a night at every camp on the ridge, and both the Upper Viewpoint and Mardi Himal Base Camp — before coming down through Siding.",
    [s.pokAus, s.ausForest, s.forestLow, s.lowHigh, s.highBcHigh, s.highSidPokhara],
  ),
];
