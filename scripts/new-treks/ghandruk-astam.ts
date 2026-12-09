import { PHOTO } from "./photos";
import * as s from "./stages";
import type { Stage, TrekDef } from "./types";

/**
 * "Ghandruk Loop Trek with Astam – 2 to 6 Days" and its short Australian Camp,
 * Dhampus and Astam companions, all trekking only: day 1 starts with a pickup
 * from a Pokhara hotel and the last day arrives back in Pokhara.
 *
 * The Ghandruk loops drive in to Kimche and walk out a different way — down
 * the old trail to Nayapul, or across the Modi Khola to Landruk and over the
 * Australian Camp ridge. The Astam versions carry on east along the ridge from
 * Dhampus to the eco-village of Astam and walk down to Hemja on the Baglung road.
 */

const def = (title: string, heroImage: string, angle: string, stages: Stage[]): TrekDef => ({
  title,
  group: "ghandruk-astam",
  start: "pokhara",
  heroImage,
  angle,
  stages,
});

export const GHANDRUK_ASTAM_TREKS: TrekDef[] = [
  def(
    "Ghandruk Village Loop Trek – 2 Days",
    PHOTO.ghandrukNight.id,
    "It is the shortest way to spend a night in Ghandruk: a jeep to Kimche and an hour's climb to the village on day 1, then sunrise on Annapurna South and the old stone trail down the Modi Khola to Nayapul on day 2.",
    [s.pokKimcheGhandruk, s.ghanNayPokhara],
  ),
  def(
    "Ghandruk and Landruk Loop Trek – 3 Days",
    PHOTO.ghandrukNight.id,
    "It crosses the Modi Khola from Ghandruk to its quieter neighbour Landruk and walks out over the forest ridge past Pothana and Australian Camp, so no part of the route is walked twice.",
    [s.pokKimcheGhandruk, s.ghanLandruk, s.landrukPokhara],
  ),
  def(
    "Ghandruk, Landruk and Australian Camp Loop Trek – 4 Days",
    PHOTO.australianCamp.id,
    "It adds a night at Australian Camp to the Ghandruk and Landruk loop, for sunset and sunrise over the Annapurna range from the finest meadow in the foothills.",
    [s.pokKimcheGhandruk, s.ghanLandruk, s.landrukAus, s.ausPokhara],
  ),
  def(
    "Ghandruk, Landruk and Astam Village Trek – 5 Days",
    PHOTO.dhampus.id,
    "Instead of turning back towards Pokhara at Dhampus, it follows the ridge east to the eco-village of Astam, one of the quietest corners of the Annapurna foothills.",
    [s.pokKimcheGhandruk, s.ghanLandruk, s.landrukDhampus, s.dhampusAstam, s.astamPokhara],
  ),
  def(
    "Ghandruk, Landruk, Australian Camp and Astam Loop Trek – 6 Days",
    PHOTO.australianCamp.id,
    "It is the full loop at an easy pace, with a night in each of Ghandruk, Landruk, Australian Camp, Dhampus and Astam and no walking day longer than five hours.",
    [s.pokKimcheGhandruk, s.ghanLandruk, s.landrukAus, s.ausDhampusVillage, s.dhampusAstam, s.astamPokhara],
  ),
  def(
    "Australian Camp and Dhampus Short Trek – 1 Day",
    PHOTO.australianCamp.id,
    "It fits the best of the Annapurna foothills into a single day, with the panorama from Australian Camp in the morning and lunch on a lodge terrace in Dhampus.",
    [s.pokAusDhampusPokhara],
  ),
  def(
    "Australian Camp, Dhampus and Astam Trek – 2 Days",
    PHOTO.dhampus.id,
    "It adds a night at Australian Camp for sunset and sunrise over the Annapurnas, then walks east through Dhampus to the eco-village of Astam on day 2.",
    [s.pokAus, s.ausAstamPokhara],
  ),
  def(
    "Australian Camp, Dhampus, Pothana and Astam Village Trek – 3 Days",
    PHOTO.australianCamp.id,
    "It takes the ridge at a gentler pace: a night at Australian Camp, a detour north to the Gurung settlement of Pothana, and a quiet night in Astam before walking down to Hemja.",
    [s.pokAus, s.ausAstam, s.astamPokhara],
  ),
];
