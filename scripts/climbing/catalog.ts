/**
 * The Climbing category as published: five height bands as its regions, and
 * the 83 climbs in the order the company listed them.
 *
 * Each entry points at a climb definition — the October files for the peaks
 * they already covered, ./new for the rest — and may retitle it. The `area`
 * is the mountain group the company listed the climb under inside its band
 * (regions cannot nest, so it is kept as the trek's subtitle and in its tags).
 *
 * `adapt()` turns a definition into what is published: it applies the title,
 * drops the old "Green Compass Treks" brand from the meta title, and removes
 * the track-record claims the October copy invented ("85 to 90 percent on our
 * departures", "the question our returning climbers most often ask") — the
 * company has not run these climbs yet, so it has no record to quote.
 */
import type { Climb, ClimbContent, ClimbDay } from "./types";
import type { PhotoArea } from "./photos";

import { pokaldePeakClimbing, islandPeakClimbing, lobucheEastPeakClimbing, islandPeakFromChhukung } from "./khumbu-island";
import { meraPeakClimbing, meraPeakAmphuLapcha } from "./mera";
import {
  nirekhaPeakClimbing, cholatseExpedition, kyajoRiPeakClimbing, kwangdePeakClimbing, kusumKanguruPeakClimbing,
  phariLapchaPeakClimbing, thamserkuExpedition,
} from "./khumbu-technical";
import { amaDablamExpedition } from "./ama-dablam";
import { everestExpedition, lhotseExpedition, pumoriExpedition } from "./everest-lhotse";
import { lobucheAndIslandPeak, meraAndIslandPeak } from "./khumbu-combos";
import {
  chuluFarEastClimbing, chuluWestPeakClimbing, pisangPeakClimbing, singuChuliPeakClimbing, tharpuChuliAndSinguChuli,
  tilichoPeakExpedition, gangapurnaExpedition, annapurnaExpedition,
} from "./annapurna";
import { dhampusPeakClimbing, tukuchePeakExpedition, puthaHiunchuliExpedition } from "./dhaulagiri";
import { saribungPeakClimbing } from "./mustang";
import { boktaPeakClimbing, kanjirowaExpedition } from "./remote";
import { pachermoPeakClimbing, yalungRiAndPachermo } from "./rolwaling";
import { langshishaRiExpedition, langtangLirungExpedition, dorjeLakpaExpedition, jugalHimalGyalzenPeak } from "./langtang";
import { yalaPeakClimbing, nayaKangaPeakClimbing, paldorPeakClimbing } from "./langtang-peaks";
import { manasluExpedition, samdoPeakClimbing, larkyaPeakClimbing, himlungHimalExpedition, kangGuruExpedition } from "./manaslu";
import { baruntseExpedition, makaluExpedition } from "./makalu";

import {
  khongmaTseClimbing, amphuGyabjenClimbing, abiPeakKhumbu, pachermoFromThame, ebcAndIslandPeak, ebcAndLobucheEast,
  nuptseExpedition,
} from "./new/khumbu";
import {
  tharpuChuliClimbing, mardiHimalClimbing, thorangPeakClimbing, chuluWestDirect, chuluEastDirect, pisangPeakDirect,
  pisangAndChuluEast, hiunchuliClimbing, annapurnaIvExpedition,
} from "./new/annapurna";
import {
  langtangValleyAndYala, yalaAndNayaKanga, badenPowellScoutPeak, yubraHimalExpedition, chekigoPeakClimbing,
} from "./new/langtang";
import { churenHimalExpedition, gurjaHimalExpedition, dhaulagiriExpedition, kanchenjungaExpedition } from "./new/expeditions-nepal";
import {
  everestNorthExpedition, choOyuExpedition, shishapangmaExpedition, choOyuAndShishapangma, lakpaRiExpedition,
} from "./new/tibet";
import { k2Expedition, broadPeakExpedition, gasherbrumIExpedition, gasherbrumIIExpedition } from "./new/karakoram";

export type Band = { name: string; slug: string };

export const BANDS = {
  below6000: { name: "Below 6000m", slug: "below-6000m" },
  to6500: { name: "6000m to 6500m", slug: "6000m-to-6500m" },
  to8000: { name: "6500m to 8000m", slug: "6500m-to-8000m" },
  above8000: { name: "Above 8000m", slug: "above-8000m" },
  combined: { name: "Combined Peak Climbing Program", slug: "combined-peak-climbing-program" },
} satisfies Record<string, Band>;

export const BAND_ORDER: Band[] = [BANDS.below6000, BANDS.to6500, BANDS.to8000, BANDS.above8000, BANDS.combined];

export type Entry = {
  band: Band;
  /** The mountain group the company listed it under. */
  area: string;
  climb: Climb;
  photos: PhotoArea;
  /** Published title, where it differs from the definition's. */
  title?: string;
  /** Shown in the mega menu. */
  menu?: boolean;
};

const e = (band: Band, area: string, climb: Climb, photos: PhotoArea, extra: Partial<Entry> = {}): Entry => ({
  band, area, climb, photos, ...extra,
});

const B = BANDS;
const KHUMBU = "Khumbu / Everest Region";

export const CATALOG: Entry[] = [
  // 1. Below 6000 m
  e(B.below6000, KHUMBU, pokaldePeakClimbing, "khumbu", { menu: true }),
  e(B.below6000, KHUMBU, khongmaTseClimbing, "khumbu"),
  e(B.below6000, KHUMBU, amphuGyabjenClimbing, "khumbu"),
  e(B.below6000, "Annapurna Region", tharpuChuliClimbing, "sanctuary", { menu: true }),
  e(B.below6000, "Annapurna Region", mardiHimalClimbing, "mardi", { menu: true }),
  e(B.below6000, "Annapurna Region", thorangPeakClimbing, "thorong"),
  e(B.below6000, "Langtang Region", yalaPeakClimbing, "langtang", { menu: true }),
  e(B.below6000, "Langtang Region", nayaKangaPeakClimbing, "langtang", { title: "Naya Kanga Climbing" }),
  e(B.below6000, "Langtang Region", paldorPeakClimbing, "langtang"),
  e(B.below6000, "Langtang Region", badenPowellScoutPeak, "langtang"),

  // 2. 6000 m peaks (6,000–6,500 m)
  e(B.to6500, KHUMBU, meraPeakClimbing, "hinku", { menu: true }),
  e(B.to6500, KHUMBU, islandPeakClimbing, "khumbu", { menu: true }),
  e(B.to6500, KHUMBU, lobucheEastPeakClimbing, "khumbu", { menu: true }),
  e(B.to6500, KHUMBU, nirekhaPeakClimbing, "gokyo"),
  e(B.to6500, KHUMBU, cholatseExpedition, "gokyo"),
  e(B.to6500, KHUMBU, kyajoRiPeakClimbing, "gokyo"),
  e(B.to6500, KHUMBU, kwangdePeakClimbing, "khumbu"),
  e(B.to6500, KHUMBU, kusumKanguruPeakClimbing, "khumbu"),
  e(B.to6500, KHUMBU, phariLapchaPeakClimbing, "gokyo"),
  e(B.to6500, KHUMBU, abiPeakKhumbu, "gokyo"),
  e(B.to6500, "Annapurna Region", chuluWestDirect, "manang", { menu: true }),
  e(B.to6500, "Annapurna Region", chuluEastDirect, "manang"),
  e(B.to6500, "Annapurna Region", chuluFarEastClimbing, "manang", { title: "Chulu Far East Peak Climbing" }),
  e(B.to6500, "Annapurna Region", pisangPeakDirect, "manang", { menu: true }),
  e(B.to6500, "Annapurna Region", dhampusPeakClimbing, "dhaulagiri"),
  e(B.to6500, "Annapurna Region", hiunchuliClimbing, "sanctuary"),
  e(B.to6500, "Annapurna Region", singuChuliPeakClimbing, "sanctuary"),
  e(B.to6500, "Langtang Region", langshishaRiExpedition, "langtang"),
  e(B.to6500, "Langtang Region", yubraHimalExpedition, "langtang"),
  e(B.to6500, "Manaslu Region", larkyaPeakClimbing, "manaslu"),
  e(B.to6500, "Rolwaling Region", pachermoFromThame, "rolwaling"),
  e(B.to6500, "Rolwaling Region", chekigoPeakClimbing, "rolwaling"),
  e(B.to6500, "Kanchenjunga Region", boktaPeakClimbing, "kanchenjunga"),
  e(B.to6500, "Other Himalayan Regions", saribungPeakClimbing, "mustang"),
  e(B.to6500, "Other Himalayan Regions", samdoPeakClimbing, "manaslu"),
  e(B.to6500, "Other Himalayan Regions", jugalHimalGyalzenPeak, "jugal", { title: "Gyalzen Peak Climbing" }),

  // 3. 7000 m peak expeditions (6,501–7,999 m)
  e(B.to8000, "Everest / Khumbu Region", amaDablamExpedition, "khumbu", { menu: true }),
  e(B.to8000, "Everest / Khumbu Region", thamserkuExpedition, "khumbu"),
  e(B.to8000, "Everest / Khumbu Region", nuptseExpedition, "khumbu"),
  e(B.to8000, "Everest / Khumbu Region", pumoriExpedition, "khumbu", { menu: true }),
  e(B.to8000, "Everest / Khumbu Region", lakpaRiExpedition, "tibet"),
  e(B.to8000, "Annapurna Region", annapurnaIvExpedition, "manang"),
  e(B.to8000, "Annapurna Region", gangapurnaExpedition, "manang"),
  e(B.to8000, "Annapurna Region", tilichoPeakExpedition, "thorong"),
  e(B.to8000, "Manaslu / Nar Phu Region", himlungHimalExpedition, "narphu", { menu: true }),
  e(B.to8000, "Manaslu / Nar Phu Region", kangGuruExpedition, "narphu"),
  e(B.to8000, "Dhaulagiri / Western Nepal", tukuchePeakExpedition, "dhaulagiri"),
  e(B.to8000, "Dhaulagiri / Western Nepal", puthaHiunchuliExpedition, "dolpo"),
  e(B.to8000, "Dhaulagiri / Western Nepal", churenHimalExpedition, "gurja"),
  e(B.to8000, "Dhaulagiri / Western Nepal", gurjaHimalExpedition, "gurja"),
  e(B.to8000, "Dolpo / Western Himalaya", kanjirowaExpedition, "dolpo"),
  e(B.to8000, "Makalu / Barun Region", baruntseExpedition, "makalu", { menu: true }),
  e(B.to8000, "Langtang / Jugal Region", dorjeLakpaExpedition, "langtang"),
  e(B.to8000, "Langtang / Jugal Region", langtangLirungExpedition, "langtang"),

  // 4. 8000 m peak expeditions
  e(B.above8000, "Nepal Himalaya", everestExpedition, "khumbu", { title: "Mount Everest Expedition (South)", menu: true }),
  e(B.above8000, "Nepal Himalaya", everestNorthExpedition, "tibet", { menu: true }),
  e(B.above8000, "Nepal Himalaya", kanchenjungaExpedition, "kanchenjunga"),
  e(B.above8000, "Nepal Himalaya", lhotseExpedition, "khumbu"),
  e(B.above8000, "Nepal Himalaya", makaluExpedition, "makalu"),
  e(B.above8000, "Nepal Himalaya", choOyuExpedition, "tibet", { menu: true }),
  e(B.above8000, "Nepal Himalaya", dhaulagiriExpedition, "dhaulagiri"),
  e(B.above8000, "Nepal Himalaya", manasluExpedition, "manaslu", { menu: true }),
  e(B.above8000, "Nepal Himalaya", annapurnaExpedition, "sanctuary", { title: "Annapurna I Expedition" }),
  e(B.above8000, "Pakistan / Karakoram Region", k2Expedition, "karakoram", { menu: true }),
  e(B.above8000, "Pakistan / Karakoram Region", broadPeakExpedition, "karakoram"),
  e(B.above8000, "Pakistan / Karakoram Region", gasherbrumIExpedition, "karakoram"),
  e(B.above8000, "Pakistan / Karakoram Region", gasherbrumIIExpedition, "karakoram"),
  e(B.above8000, "Tibet / China Region", shishapangmaExpedition, "tibet"),

  // 5. Combined peak climbing programmes
  e(B.combined, KHUMBU, meraPeakAmphuLapcha, "hinku", { title: "Mera Peak & Amphu Lapcha Pass" }),
  e(B.combined, KHUMBU, ebcAndIslandPeak, "khumbu", { menu: true }),
  e(B.combined, KHUMBU, ebcAndLobucheEast, "khumbu", { menu: true }),
  e(B.combined, KHUMBU, islandPeakFromChhukung, "khumbu", { title: "Island Peak Climbing from Chhukung" }),
  e(B.combined, "Annapurna Region", chuluWestPeakClimbing, "thorong", { title: "Annapurna Circuit & Chulu West Climbing", menu: true }),
  e(B.combined, "Annapurna Region", pisangPeakClimbing, "thorong", { title: "Annapurna Circuit & Pisang Peak Climbing" }),
  e(B.combined, "Langtang Region", langtangValleyAndYala, "langtang", { menu: true }),
  e(B.combined, "Rolwaling Region", pachermoPeakClimbing, "rolwaling", { title: "Rolwaling & Pachermo Peak Climbing" }),
  e(B.combined, "Rolwaling Region", yalungRiAndPachermo, "rolwaling", { title: "Yalung Ri & Pachermo Peak Climbing" }),
  e(B.combined, "Annapurna Region", tharpuChuliAndSinguChuli, "sanctuary", { title: "Singu Chuli & Tharpu Chuli Climbing" }),
  e(B.combined, "Annapurna Region", pisangAndChuluEast, "manang"),
  e(B.combined, "Langtang Region", yalaAndNayaKanga, "langtang"),
  e(B.combined, KHUMBU, lobucheAndIslandPeak, "khumbu", { title: "Lobuche East & Island Peak Climbing" }),
  e(B.combined, KHUMBU, meraAndIslandPeak, "hinku", { title: "Mera Peak & Island Peak Climbing", menu: true }),
  e(B.combined, "Tibet / China Region", choOyuAndShishapangma, "tibet"),
];

// ── Publishing transform ─────────────────────────────────────────────────────

export const slugify = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[()]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Sentences the October copy used to claim a track record the company does not have. */
const INVENTED = /\b(?:on our (?:[\w-]+ )?departures|of our departures|our departures|our clients|our climbers|our returning|[Ww]e have turned|of any (?:[\d,]+ m )?peak we run|we have seen|[Ww]e see roughly)\b/;
const PERCENT_CLAIM = /\bpercent(?:age points)?\b/;

const SUCCESS_ANSWER =
  "It varies from season to season and depends above all on the weather and on how each climber acclimatises, so we do not quote a single figure. The itinerary is built to give you the best chance — a careful acclimatisation profile, reserve time for the summit, and a turnaround time that is set the night before and kept.";
const SEASON_ANSWER =
  "Autumn usually brings the more settled weather and spring the longer, warmer days, but the difference between the seasons is mostly weather rather than the climbing, and we do not quote figures for it. In either season the reserve time in the itinerary does more for your chances than the choice of month.";

function scrubText(html: string): string {
  // Operating claims that carry a real policy: keep the policy, drop the claim.
  let s = html
    .replace(/\b([Ww]e) run (?:a small number of|one or two|one) departures?(?: a year)?(?: at most)? and (will|build|treat)\b/g, "$1 $2")
    .replace(/, and none of our clients has needed it for the ascent/g, "")
    .replace(/, and we retain a doctor at base camp on our larger departures/g, "")
    .replace(/ No previous ice climbing is required and most of our climbers arrive with none\./g, " No previous ice climbing is required.");
  // Drop whole sentences that state an invented record.
  s = s.replace(/<p>([\s\S]*?)<\/p>/g, (_m, inner: string) => {
    const sentences = inner.split(/(?<=[.!?])\s+(?=[A-Z<"“])/);
    const kept = sentences.filter((t) => !INVENTED.test(t) && !(PERCENT_CLAIM.test(t) && /\b(?:our|we)\b/i.test(t)));
    return kept.length ? `<p>${kept.join(" ")}</p>` : "";
  });
  return s;
}

function scrubPlain(text: string): string {
  return scrubText(`<p>${text}</p>`).replace(/^<p>|<\/p>$/g, "");
}

function scrubFaq(f: { question: string; answer: string }) {
  if (/success|summit rate/i.test(f.question) || (PERCENT_CLAIM.test(f.answer) && /\b(?:our|we)\b/i.test(f.answer))) {
    return { question: f.question, answer: /autumn|spring|season/i.test(f.question) ? SEASON_ANSWER : SUCCESS_ANSWER };
  }
  return { question: f.question, answer: scrubPlain(f.answer) };
}

export type Published = Entry & { slug: string; title: string; climb: Climb };

/** The definition as it will be published: retitled, rebranded and scrubbed. */
export function adapt(entry: Entry): Published {
  const src = entry.climb;
  const title = entry.title ?? src.content.title;
  const slug = slugify(title);
  const days = src.days.length;

  let metaTitle = src.content.meta.title.replace(/\s*\|\s*Green Compass Treks\s*$/, "");
  if (entry.title) {
    const withHeight = `${title} (${src.maxAltitude.toLocaleString("en-US")} m) – ${days} Days`;
    metaTitle = !title.includes("(") && withHeight.length <= 70 ? withHeight : `${title} – ${days} Days`;
  }
  if (metaTitle.length > 70) metaTitle = `${title} – ${days} Days`;

  const content: ClimbContent = {
    ...src.content,
    slug,
    title,
    overview: scrubText(src.content.overview),
    sections: src.content.sections.map((s) => ({ ...s, content: scrubText(s.content) })),
    faqs: src.content.faqs.map(scrubFaq),
    highlights: src.content.highlights.map(([h, d]) => [h, scrubPlain(d)] as [string, string]),
    itineraryDescription: scrubPlain(src.content.itineraryDescription),
    inExDescription: scrubPlain(src.content.inExDescription),
    meta: {
      ...src.content.meta,
      title: metaTitle,
      description: scrubPlain(src.content.meta.description),
      tags: [src.content.meta.tags, entry.band.name, entry.area].join(", "),
    },
  };
  const scrubbedDays: ClimbDay[] = src.days.map((d) => ({ ...d, html: scrubText(d.html) }));
  return { ...entry, slug, title, climb: { ...src, content, days: scrubbedDays } };
}

/** Every text field of a published climb, for the leftover-claims check. */
export function allText(c: Climb): string[] {
  const t = c.content;
  return [
    t.overview,
    ...t.sections.map((s) => s.content),
    ...t.faqs.flatMap((f) => [f.question, f.answer]),
    ...t.highlights.flat(),
    t.itineraryDescription,
    t.inExDescription,
    t.meta.title,
    t.meta.description,
    ...c.days.flatMap((d) => [d.title, d.html, d.placeDescription]),
  ];
}
