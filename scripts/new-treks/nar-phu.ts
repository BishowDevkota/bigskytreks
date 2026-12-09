import { SANCTUARY } from "./annapurna-circuit";
import { PHOTO, SITE_PHOTO } from "./photos";
import * as s from "./stages";
import type { Stage, TrekDef } from "./types";

/**
 * Nar Phu Valley and Annapurna Circuit treks, all trekking only: day 1 is the
 * drive from Kathmandu to Besisahar and the last day arrives in Pokhara.
 *
 * Every one turns north off the circuit at Koto into the restricted Nar Phu
 * valley — Meta, Kyang, two nights at Phu, the Sartek monastery at Nar Phedi
 * and Nar — and crosses the Kang La (5,320 m) to Ngawal and Manang. From there
 * the shortest goes back down the Marsyangdi by jeep; the others carry on over
 * the Thorong La, some by way of Tilicho Lake, Poon Hill, the Annapurna
 * Sanctuary or the Mardi Himal ridge.
 *
 * There are no photos of Nar or Phu themselves in the library yet, so heroes
 * and galleries use Big Sky Treks' own pictures from Manang and the circuit.
 */

/** Into the valley by jeep to Koto, then through to Nar. */
const NP_FROM_KOTO = [s.ktmBes, s.besKoto, s.kotoMeta, s.metaKyang, s.kyangPhu, s.phuAcc, s.phuNarPhedi, s.narPhediNar];
/** The same, walking the middle Marsyangdi from Dharapani to Koto instead of driving it. */
const NP_FROM_DHARAPANI = [
  s.ktmBes, s.besDharapani, s.dharapaniKoto, s.kotoMeta, s.metaKyang, s.kyangPhu, s.phuAcc, s.phuNarPhedi, s.narPhediNar,
];

/** Ngawal to Muktinath. After the Kang La there is no need for a rest day in Manang. */
const KANG_LA_TO_MUKTINATH = [s.narNgawal, s.ngawalManang, s.manangYak, s.yakPhedi, s.thorongLa];
/** The same with the two-day approach to Tilicho Lake between Manang and Yak Kharka. */
const KANG_LA_TILICHO_TO_MUKTINATH = [
  s.narNgawal, s.ngawalManang, s.manangShreeKharka, s.shreeKharkaBC, s.tilichoLake, s.shreeKharkaYak, s.yakPhedi, s.thorongLa,
];

const KALI_GANDAKI_TO_TATOPANI = [s.mukKagbeni, s.kagMarpha, s.marKalopani, s.kaloTatopani];
const TATOPANI_TO_TADAPANI = [s.tatShikha, s.shikhaGhorepani, s.phTadapani];

const def = (title: string, heroImage: string, angle: string, stages: Stage[]): TrekDef => ({
  title,
  group: "nar-phu",
  start: "kathmandu",
  heroImage,
  angle,
  stages,
});

export const NAR_PHU_TREKS: TrekDef[] = [
  def(
    "Nar Phu Valley and Manang Village Trek 14 Days",
    PHOTO.manangVillage.id,
    "It is the Nar Phu valley on its own: after the Kang La it spends two nights in Manang, with a free day for the Ice Lake, before a jeep takes you back down the Marsyangdi.",
    [...NP_FROM_KOTO, s.narAcc, s.narNgawal, s.ngawalManang, s.manangIceLakeNP, s.manangBesisahar, s.besPokhara],
  ),
  def(
    "Nar Phu Valley and Annapurna Circuit Trek 18 Days",
    PHOTO.pisangView.id,
    "From the Kang La it carries on over the Thorong La to Muktinath and walks down the Kali Gandaki through Jomsom and Kalopani to the hot springs at Tatopani.",
    [...NP_FROM_KOTO, s.narAcc, ...KANG_LA_TO_MUKTINATH, s.mukJomsom, s.jomKalopani, s.kaloTatopani, s.tatPokhara(true)],
  ),
  def(
    "Nar Phu Valley and Thorong La Pass Trek 19 Days",
    PHOTO.thorongLaGroup.id,
    "It is built around the two passes at the steadiest pace: on foot from Dharapani, a second night at Nar, a free day in Manang for the Ice Lake, and a short exit through Kagbeni and Jomsom, where you can fly out.",
    [...NP_FROM_DHARAPANI, s.narAcc, s.narNgawal, s.ngawalManang, s.manangIceLakeNP, s.manangYak, s.yakPhedi, s.thorongLa, s.mukKagbeni, s.kagJomsom, s.jomPokhara(true)],
  ),
  def(
    "Nar Phu Valley, Tilicho Lake and Annapurna Circuit Trek 23 Days",
    SITE_PHOTO.tilichoShore,
    "Between the Kang La and the Thorong La it detours west to Tilicho Lake, then walks every step of the Kali Gandaki to Tatopani and rests a full day at the hot springs.",
    [...NP_FROM_DHARAPANI, ...KANG_LA_TILICHO_TO_MUKTINATH, ...KALI_GANDAKI_TO_TATOPANI, s.tatRest, s.tatPokhara(true)],
  ),
  def(
    "Nar Phu Valley, Annapurna Circuit and Poon Hill Trek 25 Days",
    PHOTO.manangPanorama.id,
    "After the Thorong La it walks the Kali Gandaki to Tatopani, climbs to Ghorepani for the Poon Hill sunrise, and finishes through Ghandruk and Landruk on the forest ridge above Pokhara.",
    [
      ...NP_FROM_DHARAPANI, s.narAcc, ...KANG_LA_TO_MUKTINATH, ...KALI_GANDAKI_TO_TATOPANI, ...TATOPANI_TO_TADAPANI,
      s.tadGhandruk, s.ghanLandruk, s.landrukPokhara,
    ],
  ),
  def(
    "Nar Phu Valley, Tilicho Lake, Poon Hill and Annapurna Base Camp Trek 30 Days",
    PHOTO.manangSunset.id,
    "It joins the restricted valley, Tilicho Lake and the Thorong La to the south side of the range on foot: down the Kali Gandaki, over Poon Hill and straight into the Annapurna Sanctuary.",
    [
      ...NP_FROM_DHARAPANI, ...KANG_LA_TILICHO_TO_MUKTINATH, s.mukJomsom, s.jomKalopani, s.kaloTatopani, ...TATOPANI_TO_TADAPANI,
      s.tadChhomrong, ...SANCTUARY, s.jhinuPokhara,
    ],
  ),
  def(
    "Nar Phu Valley, Annapurna Circuit and Mardi Himal Trek 29 Days",
    PHOTO.mardiAnnapurnas.id,
    "It crosses the whole Annapurna range on foot with no drive in the middle: from Nar Phu over both passes, down the Kali Gandaki, over Poon Hill and through Ghandruk and Landruk to Mardi Himal Base Camp.",
    [
      ...NP_FROM_DHARAPANI, s.narAcc, ...KANG_LA_TO_MUKTINATH, ...KALI_GANDAKI_TO_TATOPANI, ...TATOPANI_TO_TADAPANI,
      s.tadGhandruk, s.ghanLandruk, s.landrukForest, s.forestLow, s.lowHigh, s.highBcHigh, s.highSidPokhara,
    ],
  ),
  def(
    "Nar Phu Valley, Tilicho Lake, Annapurna Base Camp and Mardi Himal Trek 32 Days",
    PHOTO.gangapurnaGlacier.id,
    "It is the longest of the Nar Phu treks, with four high points — the Kang La, Tilicho Lake, the Thorong La and Annapurna Base Camp — before it finishes on the Mardi Himal ridge.",
    [
      ...NP_FROM_DHARAPANI, ...KANG_LA_TILICHO_TO_MUKTINATH, s.mukKagbeni, s.kagJomsom, s.jomPokhara(false), s.pokChhomrong,
      ...SANCTUARY, s.jhinuLandruk, s.landrukForest, s.forestLow, s.lowHigh, s.highVpLow, s.lowSidPokhara,
    ],
  ),
];
