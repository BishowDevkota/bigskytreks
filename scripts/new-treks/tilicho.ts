import {
  ABC_FROM_POKHARA,
  ABC_FROM_TADAPANI,
  ABC_THEN_MARDI,
  JOMSOM_KALOPANI_TATOPANI,
  KAGBENI_MARPHA_KALOPANI_TATOPANI,
  MARDI_ABC_LOOP,
  MARDI_BC_FROM_POKHARA,
  MARDI_FROM_AUSTRALIAN_CAMP,
  MARDI_FROM_LANDRUK,
  MARDI_FROM_POKHARA,
  SANCTUARY,
  SANCTUARY_COMPLETE,
  TO_GHOREPANI,
} from "./annapurna-circuit";
import { PHOTO, SITE_PHOTO } from "./photos";
import * as s from "./stages";
import type { Stage, TrekDef } from "./types";

/**
 * Tilicho Lake and Annapurna Circuit combinations, all trekking only: day 1 is
 * the drive from Kathmandu to Besisahar and the last day arrives in Pokhara.
 * Heroes and galleries use Big Sky Treks' own photos.
 */

// The circuit with the Tilicho detour, up to Muktinath.
const T_FAST9 = [
  s.ktmBes, s.besChame, s.chamePisang, s.pisangManang,
  s.manangTilichoBC, s.tilichoLake, s.shreeKharkaYak, s.yakPhedi, s.thorongLa,
];
const T_STD10 = [
  s.ktmBes, s.besChame, s.chamePisang, s.pisangManang, s.manangAcc,
  s.manangTilichoBC, s.tilichoLake, s.shreeKharkaYak, s.yakPhedi, s.thorongLa,
];
/** Two short days to Tilicho Base Camp via Shree Kharka instead of one long one. */
const T_SLOW11 = [
  s.ktmBes, s.besChame, s.chamePisang, s.pisangManang, s.manangAcc,
  s.manangShreeKharka, s.shreeKharkaBC, s.tilichoLake, s.shreeKharkaYak, s.yakPhedi, s.thorongLa,
];
/** "Complete": walking from Dharapani, with the slow approach to Tilicho. */
const T_COMPLETE12 = [
  s.ktmBes, s.besDharapani, s.dharapaniChame, s.chamePisang, s.pisangManang, s.manangAcc,
  s.manangShreeKharka, s.shreeKharkaBC, s.tilichoLake, s.shreeKharkaYak, s.yakPhedi, s.thorongLa,
];
/** The complete version with a second acclimatisation day at the Ice Lake. */
const T_ULTIMATE13 = [
  s.ktmBes, s.besDharapani, s.dharapaniChame, s.chamePisang, s.pisangManang, s.manangAcc, s.manangIceLake,
  s.manangShreeKharka, s.shreeKharkaBC, s.tilichoLake, s.shreeKharkaYak, s.yakPhedi, s.thorongLa,
];

/** Poon Hill to Khopra Danda and out via Ulleri to a hotel night in Pokhara, as on our Khopra Ridge Trek. */
const KHOPRA_TO_POKHARA = [
  s.phTadapani, s.tadBayeli, s.bayeliChistibung, s.chistibungKhopra,
  s.khopraKhayer, s.khopraSwanta, s.swantaUlleri, s.ulleriPokhara(false),
];

const def = (title: string, group: TrekDef["group"], heroImage: string, angle: string, stages: Stage[]): TrekDef => ({
  title,
  group,
  start: "kathmandu",
  heroImage,
  angle,
  stages,
});

export const TILICHO_EXIT_TREKS: TrekDef[] = [
  def(
    "Tilicho Lake and Annapurna Circuit Trek 10 Days",
    "tilicho-exit",
    SITE_PHOTO.tilichoHero,
    "It is the shortest way to combine the lake and the pass: nine days from Kathmandu to Muktinath, then one long drive down the Kali Gandaki to Pokhara.",
    [...T_FAST9, s.mukPokhara(true)],
  ),
  def(
    "Tilicho Lake and Annapurna Circuit – Exit at Kagbeni 11 Days",
    "tilicho-exit",
    PHOTO.kagbeniFields.id,
    "After the pass it walks down to Kagbeni, the medieval mud-brick village at the gateway to Upper Mustang, for a night before driving out.",
    [...T_FAST9, s.mukKagbeni, s.kagPokhara(true)],
  ),
  def(
    "Tilicho Lake and Annapurna Circuit – Exit at Jomsom 12 Days",
    "tilicho-exit",
    PHOTO.thorongLaGroup.id,
    "It adds an acclimatisation day in Manang and walks from Muktinath through Kagbeni to Jomsom, where you can also fly out to Pokhara.",
    [...T_STD10, s.mukJomsom, s.jomPokhara(true)],
  ),
  def(
    "Tilicho Lake and Annapurna Circuit – Exit at Marpha 12 Days",
    "tilicho-exit",
    PHOTO.gangapurnaLake.id,
    "It spends its extra days walking down the Kali Gandaki, with a night in Kagbeni and another in Marpha, the whitewashed apple village of the Thakali people.",
    [...T_FAST9, s.mukKagbeni, s.kagMarpha, s.marPokhara(true)],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit and Muktinath Trek 11 Days",
    "tilicho-exit",
    SITE_PHOTO.tilichoFrozen,
    "It is the classic pairing at a safer pace, with a full acclimatisation day in Manang and a morning at the Muktinath temple before the drive out.",
    [...T_STD10, s.mukPokhara(true)],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Muktinath and Kagbeni Trek 12 Days",
    "tilicho-exit",
    PHOTO.muktinathView.id,
    "It acclimatises in Manang, then walks from the Muktinath temple down to a night in Kagbeni on the edge of Upper Mustang.",
    [...T_STD10, s.mukKagbeni, s.kagPokhara(true)],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Muktinath and Marpha Trek 13 Days",
    "tilicho-exit",
    PHOTO.manangPanorama.id,
    "It acclimatises in Manang, then walks the Kali Gandaki from Muktinath through Kagbeni to Marpha before driving out.",
    [...T_STD10, s.mukKagbeni, s.kagMarpha, s.marPokhara(true)],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit and Tatopani Trek 14 Days",
    "tilicho-exit",
    PHOTO.annapurnaFromGhasa.id,
    "After the pass it keeps walking — through Jomsom, Marpha and Kalopani and down the deepest gorge on earth — to the hot springs at Tatopani.",
    [...T_STD10, ...JOMSOM_KALOPANI_TATOPANI, s.tatPokhara(true)],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill and Nayapul Trek 17 Days",
    "tilicho-exit",
    PHOTO.poonHillFlags.id,
    "It walks the Kali Gandaki to Tatopani, climbs to Ghorepani for the Poon Hill sunrise and walks out at an easy pace through Tikhedhunga to Nayapul.",
    [...T_STD10, ...JOMSOM_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTik, s.tikNayPokhara],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill and Ghandruk Trek 18 Days",
    "tilicho-exit",
    PHOTO.tadapaniPanorama.id,
    "From Poon Hill it crosses the rhododendron ridge to Tadapani and finishes in Ghandruk, one of the largest Gurung villages in Nepal.",
    [...T_STD10, ...JOMSOM_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanPokhara],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill and Australian Camp Trek 19 Days",
    "tilicho-exit",
    PHOTO.australianCamp.id,
    "From Poon Hill it crosses through Ghandruk to Landruk and finishes with a night at Australian Camp, with the whole range at sunrise.",
    [...T_STD10, ...JOMSOM_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadLandruk, s.landrukAus, s.ausPokhara],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Tatopani and Ghorepani Trek 17 Days",
    "tilicho-exit",
    PHOTO.ghorepaniNight.id,
    "It walks every step of the Kali Gandaki from Muktinath to Tatopani, with nights in Kagbeni, Marpha and Kalopani, then climbs to Ghorepani for Poon Hill.",
    [...T_STD10, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTikPokhara(true)],
  ),
  def(
    "Complete Tilicho Lake, Annapurna Circuit and Poon Hill Adventure 20 Days",
    "tilicho-exit",
    SITE_PHOTO.tilichoHero,
    "It walks the circuit from Dharapani, takes the slow approach to Tilicho via Shree Kharka, and finishes over Poon Hill and down through Ghandruk to Nayapul.",
    [...T_COMPLETE12, s.mukKagbeni, s.kagMarpha, s.marTatopani, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanNayPokhara],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, Ghandruk and Australian Camp 21 Days",
    "tilicho-exit",
    PHOTO.ghandrukNight.id,
    "It walks the whole Kali Gandaki, crosses Poon Hill to Ghandruk and Landruk, and ends with a night on the Australian Camp ridge.",
    [...T_STD10, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanLandruk, s.landrukAus, s.ausPokhara],
  ),
  def(
    "Complete Tilicho Lake, Annapurna Circuit and Annapurna Foothills Trek 22 Days",
    "tilicho-exit",
    PHOTO.australianCamp.id,
    "It is the circuit and Tilicho at their fullest, followed by the Annapurna foothills: Ghorepani, Ghandruk, Landruk and Australian Camp, finishing through Dhampus.",
    [
      ...T_COMPLETE12, s.mukKagbeni, s.kagMarpha, s.marTatopani, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk,
      s.ghanLandruk, s.landrukAus, s.ausPokhara,
    ],
  ),
];

export const TILICHO_MARDI_TREKS: TrekDef[] = [
  def(
    "Tilicho Lake, Annapurna Circuit and Mardi Himal Trek 17 Days",
    "tilicho-mardi",
    PHOTO.mardiFishtail.id,
    "It pairs the lake and the pass with the Mardi Himal ridge, using a hotel night in Pokhara to switch from the north side of the Annapurnas to the south.",
    [...T_STD10, s.mukPokhara(false), ...MARDI_FROM_POKHARA],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill and Mardi Himal Trek 18 Days",
    "tilicho-mardi",
    PHOTO.mardiSunrise.id,
    "Between the pass and the Mardi ridge it drops by jeep to the Tatopani hot springs and climbs to Ghorepani for the Poon Hill sunrise.",
    [...T_FAST9, s.mukTatopani, s.tatGhorepani, s.phTikPokhara(false), ...MARDI_FROM_POKHARA],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit and Mardi Himal Base Camp Trek 19 Days",
    "tilicho-mardi",
    PHOTO.mardiSunset.id,
    "It walks down the Kali Gandaki to Marpha after the pass, then goes all the way on the Mardi ridge to Mardi Himal Base Camp at 4,500 m.",
    [...T_STD10, s.mukKagbeni, s.kagMarpha, s.marPokhara(false), ...MARDI_BC_FROM_POKHARA],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Muktinath and Mardi Himal Trek 19 Days",
    "tilicho-mardi",
    SITE_PHOTO.tilichoFrozen,
    "It takes its time on the Mustang side of the pass, with nights in Kagbeni and Jomsom, before moving round to the Mardi Himal ridge.",
    [...T_STD10, s.mukKagbeni, s.kagJomsom, s.jomPokhara(false), ...MARDI_FROM_POKHARA],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill and Mardi Himal Base Camp 20 Days",
    "tilicho-mardi",
    PHOTO.mardiFishtail.id,
    "It takes the climb to Ghorepani in two easy stages for the Poon Hill sunrise, then goes past the Mardi viewpoint to the base camp at 4,500 m.",
    [...T_STD10, s.mukTatopani, ...TO_GHOREPANI, s.phTikPokhara(false), ...MARDI_BC_FROM_POKHARA],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, Ghandruk and Mardi Himal Trek 21 Days",
    "tilicho-mardi",
    PHOTO.tadapaniPanorama.id,
    "It joins the two sides of the Annapurnas on foot: from Poon Hill to Ghandruk, across the Modi Khola via Landruk and straight onto the Mardi Himal ridge.",
    [
      ...T_STD10, s.mukJomsom, s.jomTatopani, s.tatGhorepani, s.phTadapani, s.tadGhandruk,
      s.ghanPitam, s.pitamForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowSidPokhara,
    ],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Muktinath, Poon Hill and Mardi Himal 22 Days",
    "tilicho-mardi",
    PHOTO.mardiSunrise.id,
    "It walks the Kali Gandaki from Muktinath to Tatopani, climbs to Poon Hill in two stages and finishes on the Mardi Himal ridge.",
    [...T_STD10, ...JOMSOM_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTikPokhara(false), ...MARDI_FROM_POKHARA],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, Mardi Himal and Australian Camp 23 Days",
    "tilicho-mardi",
    PHOTO.australianCamp.id,
    "From Poon Hill it crosses through Ghandruk to Landruk and a night at Australian Camp, then climbs the Mardi Himal ridge from there.",
    [...T_STD10, ...JOMSOM_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadLandruk, s.landrukAus, ...MARDI_FROM_AUSTRALIAN_CAMP],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, Ghandruk and Mardi Himal Base Camp 24 Days",
    "tilicho-mardi",
    PHOTO.mardiSunset.id,
    "It walks every step of the Kali Gandaki to Tatopani, crosses Poon Hill to Ghandruk and Landruk, and goes all the way to Mardi Himal Base Camp.",
    [
      ...T_STD10, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanLandruk,
      s.landrukForest, s.forestLow, s.lowHigh, s.highBcHigh, s.highSidPokhara,
    ],
  ),
  def(
    "Complete Tilicho Lake, Annapurna Circuit, Poon Hill and Mardi Himal Trek 25 Days",
    "tilicho-mardi",
    SITE_PHOTO.tilichoHero,
    "It walks the circuit from Dharapani with the slow approach to Tilicho, then crosses Poon Hill and Ghandruk to the Mardi Himal ridge.",
    [...T_COMPLETE12, s.mukKagbeni, s.kagMarpha, s.marTatopani, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanLandruk, ...MARDI_FROM_LANDRUK],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Mardi Himal, Ghandruk and Landruk Trek 26 Days",
    "tilicho-mardi",
    PHOTO.ghandrukNight.id,
    "It climbs the Mardi Himal ridge from Pokhara, then comes down through the forest to Landruk and across the Modi Khola to Ghandruk before walking out.",
    [
      ...T_SLOW11, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTikPokhara(false),
      s.pokPitam, s.pitamForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowLandruk, s.landrukGhandruk, s.ghanNayPokhara,
    ],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, Mardi Himal and Australian Camp Adventure 28 Days",
    "tilicho-mardi",
    PHOTO.thorongLaGroup.id,
    "It is the longest of the Mardi combinations: the complete circuit with Tilicho, the whole Kali Gandaki, a rest day at Tatopani, Poon Hill, Ghandruk, Landruk and Australian Camp before the Mardi ridge.",
    [
      ...T_COMPLETE12, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, s.tatRest, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk,
      s.ghanLandruk, s.landrukAus, ...MARDI_FROM_AUSTRALIAN_CAMP,
    ],
  ),
];

export const TILICHO_ABC_TREKS: TrekDef[] = [
  def(
    "Tilicho Lake, Annapurna Circuit and ABC Trek 18 Days",
    "tilicho-abc",
    PHOTO.abcSunrise.id,
    "It pairs the lake and the pass with the Annapurna Sanctuary, using a hotel night in Pokhara to switch from the Mustang side to the Modi Khola.",
    [...T_STD10, s.mukPokhara(false), ...ABC_FROM_POKHARA],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Muktinath and ABC Trek 19 Days",
    "tilicho-abc",
    PHOTO.mbc.id,
    "After the pass it walks from Muktinath through Kagbeni to Jomsom before driving round to Pokhara for the sanctuary trek.",
    [...T_STD10, s.mukJomsom, s.jomPokhara(false), ...ABC_FROM_POKHARA],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill and ABC Trek 20 Days",
    "tilicho-abc",
    PHOTO.sanctuaryPanorama.id,
    "It links the treks on foot: from the Tatopani hot springs up to Ghorepani and Poon Hill, across to Tadapani and straight into the Annapurna Sanctuary.",
    [...T_STD10, s.mukTatopani, s.tatGhorepani, s.phTadapani, ...ABC_FROM_TADAPANI],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill and Annapurna Base Camp 22 Days",
    "tilicho-abc",
    PHOTO.fishtailSunset.id,
    "It walks from Muktinath to Jomsom and takes the climb to Ghorepani in two easy stages before crossing Poon Hill into the sanctuary.",
    [...T_STD10, s.mukJomsom, s.jomTatopani, ...TO_GHOREPANI, s.phTadapani, ...ABC_FROM_TADAPANI],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Tatopani, Poon Hill and ABC Trek 23 Days",
    "tilicho-abc",
    PHOTO.annapurnaFromGhasa.id,
    "It walks the whole Kali Gandaki gorge from Jomsom to Tatopani rather than driving it, then climbs to Poon Hill and on to Annapurna Base Camp.",
    [...T_STD10, ...JOMSOM_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, ...ABC_FROM_TADAPANI],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, ABC and Jhinu Hot Spring 23 Days",
    "tilicho-abc",
    PHOTO.jhinu.id,
    "It finishes with a full rest day at the Jhinu Danda hot springs, the ideal way to come down from the sanctuary after more than three weeks on the trail.",
    [...T_STD10, s.mukJomsom, s.jomTatopani, ...TO_GHOREPANI, s.phTadapani, s.tadChhomrong, ...SANCTUARY, s.jhinuRest, s.jhinuPokhara],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Muktinath, Poon Hill and ABC 24 Days",
    "tilicho-abc",
    PHOTO.abcSunrise.id,
    "It walks every step of the Kali Gandaki from Muktinath to Tatopani, with nights in Kagbeni, Marpha and Kalopani, before Poon Hill and the sanctuary.",
    [...T_STD10, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, ...ABC_FROM_TADAPANI],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, ABC and Landruk Trek 25 Days",
    "tilicho-abc",
    PHOTO.mbc.id,
    "After the sanctuary it crosses from Jhinu to Landruk and walks out along the ridge to Australian Camp instead of taking the road.",
    [
      ...T_STD10, ...JOMSOM_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadChhomrong, ...SANCTUARY,
      s.jhinuLandruk, s.landrukAus, s.ausPokhara,
    ],
  ),
  def(
    "Complete Tilicho Lake, Annapurna Circuit, Poon Hill and ABC Adventure 26 Days",
    "tilicho-abc",
    SITE_PHOTO.tilichoHero,
    "It walks the circuit from Dharapani with the slow approach to Tilicho, every step of the Kali Gandaki, then Poon Hill and the Annapurna Sanctuary.",
    [...T_COMPLETE12, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadChhomrong, ...SANCTUARY, s.jhinuPokhara],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, Ghandruk, ABC and Australian Camp 27 Days",
    "tilicho-abc",
    PHOTO.australianCamp.id,
    "It approaches the sanctuary through Ghandruk and Komrong Danda, then walks out by Landruk to a night at Australian Camp.",
    [
      ...T_STD10, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanChhomrong,
      ...SANCTUARY, s.jhinuLandruk, s.landrukAus, s.ausPokhara,
    ],
  ),
  def(
    "Complete Tilicho Lake, Annapurna Circuit and Annapurna Sanctuary Trek 28 Days",
    "tilicho-abc",
    PHOTO.sanctuaryPanorama.id,
    "Its sanctuary section is the slow, complete version via Ghandruk, with nights at Himalaya, Machhapuchhre Base Camp and Annapurna Base Camp itself.",
    [
      ...T_COMPLETE12, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanChhomrong,
      ...SANCTUARY_COMPLETE, s.jhinuPokhara,
    ],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, ABC and Australian Camp 30 Days",
    "tilicho-abc",
    PHOTO.fishtailSunset.id,
    "It is the unhurried version, with rest days at the Tatopani and Jhinu hot springs, the complete approach to base camp and a last night at Australian Camp.",
    [
      ...T_STD10, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, s.tatRest, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk,
      s.ghanChhomrong, ...SANCTUARY_COMPLETE, s.jhinuRest, s.jhinuLandruk, s.landrukAus, s.ausPokhara,
    ],
  ),
];

export const TILICHO_ABC_MARDI_TREKS: TrekDef[] = [
  def(
    "Tilicho Lake, Annapurna Circuit, ABC and Mardi Himal Trek 22 Days",
    "tilicho-abc-mardi",
    PHOTO.mardiFishtail.id,
    "It takes the slow approach to Tilicho, then follows our ten-day Mardi Himal and ABC loop from Pokhara: up the Mardi ridge, down through Landruk and into the sanctuary.",
    [...T_SLOW11, s.mukPokhara(false), ...MARDI_ABC_LOOP],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, ABC and Mardi Himal 23 Days",
    "tilicho-abc-mardi",
    PHOTO.poonHillFlags.id,
    "It drops from Muktinath to Tatopani and climbs to Poon Hill before the Mardi Himal and ABC loop from Pokhara.",
    [...T_STD10, s.mukTatopani, s.tatGhorepani, s.phTikPokhara(false), ...MARDI_ABC_LOOP],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Muktinath, ABC and Mardi Himal 25 Days",
    "tilicho-abc-mardi",
    PHOTO.abcSunrise.id,
    "It spends nights in Kagbeni and Jomsom after the pass, goes to the sanctuary first, then crosses from Jhinu to Landruk to climb the Mardi Himal ridge.",
    [...T_STD10, s.mukKagbeni, s.kagJomsom, s.jomPokhara(false), s.pokChhomrong, ...ABC_THEN_MARDI],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, ABC, Mardi Himal and Ghandruk 26 Days",
    "tilicho-abc-mardi",
    PHOTO.ghandrukNight.id,
    "It approaches the sanctuary through Ghandruk and Komrong Danda, then crosses from Jhinu to Landruk to finish on the Mardi Himal ridge.",
    [...T_STD10, s.mukTatopani, s.tatGhorepani, s.phTadapani, s.tadGhandruk, s.ghanChhomrong, ...ABC_THEN_MARDI],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, ABC, Mardi Himal and Landruk 27 Days",
    "tilicho-abc-mardi",
    PHOTO.mardiSunrise.id,
    "It walks from Poon Hill straight into the sanctuary, then crosses the Modi Khola to Landruk and climbs the Mardi Himal ridge from there.",
    [...T_STD10, s.mukJomsom, s.jomTatopani, ...TO_GHOREPANI, s.phTadapani, s.tadChhomrong, ...ABC_THEN_MARDI],
  ),
  def(
    "Complete Tilicho Lake, Annapurna Circuit, Poon Hill, ABC and Mardi Himal 28 Days",
    "tilicho-abc-mardi",
    SITE_PHOTO.tilichoHero,
    "It walks the circuit from Dharapani with the slow approach to Tilicho, spends the nights after the pass in Kagbeni and Marpha, then Poon Hill and the Mardi Himal and ABC loop.",
    [...T_COMPLETE12, s.mukKagbeni, s.kagMarpha, s.marTatopani, ...TO_GHOREPANI, s.phTikPokhara(false), ...MARDI_ABC_LOOP],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, Ghandruk, ABC, Mardi Himal and Australian Camp 29 Days",
    "tilicho-abc-mardi",
    PHOTO.australianCamp.id,
    "It approaches the sanctuary through Ghandruk, walks out by Landruk to a night at Australian Camp, and climbs the Mardi Himal ridge from there.",
    [
      ...T_STD10, s.mukJomsom, s.jomTatopani, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanChhomrong, ...SANCTUARY,
      s.jhinuLandruk, s.landrukAus, ...MARDI_FROM_AUSTRALIAN_CAMP,
    ],
  ),
  def(
    "Complete Annapurna Circuit, Tilicho Lake, ABC, Mardi Himal and Poon Hill Adventure 30 Days",
    "tilicho-abc-mardi",
    PHOTO.thorongLaGroup.id,
    "It joins the complete circuit and Tilicho to the whole Kali Gandaki on foot, Poon Hill, the sanctuary and the Mardi ridge without a break in Pokhara.",
    [...T_COMPLETE12, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, s.tatGhorepani, s.phTadapani, s.tadChhomrong, ...ABC_THEN_MARDI],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, ABC, Mardi Himal and Khopra Danda 32 Days",
    "tilicho-abc-mardi",
    PHOTO.khopraView.id,
    "From Poon Hill it follows the quiet community trail to Khopra Danda and the sacred Khayer Lake, then walks out to Pokhara for the Mardi Himal and ABC loop.",
    [...T_STD10, s.mukJomsom, s.jomTatopani, ...TO_GHOREPANI, ...KHOPRA_TO_POKHARA, ...MARDI_ABC_LOOP],
  ),
  def(
    "Tilicho Lake, Annapurna Circuit, Poon Hill, ABC, Mardi Himal, Ghandruk and Landruk 33 Days",
    "tilicho-abc-mardi",
    PHOTO.sanctuaryPanorama.id,
    "It is walked end to end: the whole Kali Gandaki, rest days at Tatopani and Jhinu, the complete approach to base camp via Ghandruk, and Landruk to Mardi Himal Base Camp.",
    [
      ...T_STD10, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, s.tatRest, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk,
      s.ghanChhomrong, ...SANCTUARY_COMPLETE, s.jhinuRest, s.jhinuLandruk, s.landrukForest, s.forestLow, s.lowHigh,
      s.highBcHigh, s.highSidPokhara,
    ],
  ),
  def(
    "Complete Annapurna Circuit, Tilicho Lake, Poon Hill, ABC, Mardi Himal and Australian Camp 35 Days",
    "tilicho-abc-mardi",
    PHOTO.manangPanorama.id,
    "It walks the complete circuit and Tilicho, the whole Kali Gandaki, Poon Hill, the complete sanctuary via Ghandruk and Australian Camp to Mardi Himal Base Camp.",
    [
      ...T_COMPLETE12, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, ...TO_GHOREPANI, s.phTadapani, s.tadGhandruk, s.ghanChhomrong,
      ...SANCTUARY_COMPLETE, s.jhinuRest, s.jhinuLandruk, s.landrukAus, s.ausForest, s.forestLow, s.lowHigh,
      s.highBcHigh, s.highSidPokhara,
    ],
  ),
  def(
    "Annapurna Circuit, Tilicho Lake, ABC, Mardi Himal, Khopra Danda and Poon Hill 37 Days",
    "tilicho-abc-mardi",
    SITE_PHOTO.khopraHero,
    "It adds Khopra Danda and the Khayer Lake to the complete circuit and Tilicho, with a rest day at Tatopani, before the Mardi Himal and ABC loop from Pokhara.",
    [...T_COMPLETE12, ...KAGBENI_MARPHA_KALOPANI_TATOPANI, s.tatRest, ...TO_GHOREPANI, ...KHOPRA_TO_POKHARA, ...MARDI_ABC_LOOP],
  ),
  def(
    "Ultimate Annapurna Adventure: Circuit, Tilicho Lake, Poon Hill, ABC, Mardi Himal and Annapurna Foothills 40 Days",
    "tilicho-abc-mardi",
    PHOTO.manangSunset.id,
    "It is everything the region offers in one journey: the complete circuit with Ice Lake and Tilicho, the whole Kali Gandaki, Poon Hill, the complete sanctuary, Mardi Himal Base Camp and a gentle finish through Australian Camp and Dhampus.",
    [
      ...T_ULTIMATE13, s.mukKagbeni, s.kagJomsom, s.jomMarpha, s.marKalopani, s.kaloTatopani, s.tatRest, ...TO_GHOREPANI,
      s.phTadapani, s.tadGhandruk, s.ghanChhomrong, ...SANCTUARY_COMPLETE, s.jhinuRest, s.jhinuLandruk, s.landrukForest,
      s.forestLow, s.lowHigh, s.highBcHigh, s.highForest, s.forestAus, s.ausDhampus, s.dhampusPokhara,
    ],
  ),
];
