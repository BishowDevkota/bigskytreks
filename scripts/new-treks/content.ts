import { PHOTO, SITE_PHOTO } from "./photos";
import { ABC, KATHMANDU, POKHARA_START } from "./places";
import { at, m, p, type FullDay, type Stage, type Tag, type TrekDef, type TrekGroup } from "./types";

/**
 * Everything on a trek page apart from the itinerary itself is derived here
 * from the stages, so the overview, FAQs, inclusions and transport lines can
 * never disagree with the day-by-day route.
 */

export const GROUP_LABEL: Record<TrekGroup, string> = {
  exit: "Annapurna Circuit with different exit points",
  mardi: "Annapurna Circuit with Mardi Himal Trek",
  abc: "Annapurna Circuit with Annapurna Base Camp (ABC) Trek",
  "mardi-abc": "Annapurna Circuit with Mardi Himal and ABC Trek",
  "tilicho-exit": "Tilicho Lake and Annapurna Circuit with different exit points",
  "tilicho-mardi": "Tilicho Lake, Annapurna Circuit and Mardi Himal Trek",
  "tilicho-abc": "Tilicho Lake, Annapurna Circuit and ABC Trek",
  "tilicho-abc-mardi": "Tilicho Lake, Annapurna Circuit, ABC and Mardi Himal Trek",
  "abc-pokhara": "Annapurna Base Camp Trek from Pokhara",
  "abc-poon-hill": "Annapurna Base Camp and Poon Hill Trek",
  "abc-mardi": "Annapurna Base Camp and Mardi Himal Trek",
  "abc-poon-hill-mardi": "Annapurna Base Camp, Poon Hill and Mardi Himal Trek",
  "abc-khopra": "Annapurna Base Camp and Khopra Danda Trek",
  "poon-hill": "Ghorepani Poon Hill Trek from Pokhara",
  "poon-hill-mardi": "Poon Hill and Mardi Himal Trek",
  foothills: "Australian Camp, Dhampus and Mardi Himal Treks from Pokhara",
  "ghandruk-astam": "Ghandruk Loop Trek with Astam",
  "mardi-himal": "Mardi Himal Trek from Pokhara",
  "nar-phu": "Nar Phu Valley and Annapurna Circuit Treks",
};

export const slugify = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const word = (n: number) => WORDS[n] ?? String(n);

/** Lowercase the first letter only, so place names keep their capitals. */
const lc = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);

/** "a, b and c" */
function list(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export function analyse(def: TrekDef) {
  const tags = new Set<Tag>(def.stages.flatMap((s) => s.tags));
  const has = (t: Tag) => tags.has(t);
  const keys = def.stages.map((s) => s.key);
  const walkingDays = def.stages.filter((s) => s.walkHours >= 2);
  const hours = walkingDays.map((s) => s.walkHours);
  // "Typically" ignores the short half-days, unless every day is a short one.
  const usualHours = hours.filter((h) => h >= 3);
  const stays = new Set(def.stages.map((s) => s.stay.name));
  const highNights = [...new Set(def.stages.filter((s) => s.stay.elevation >= 4000).map((s) => s.stay.name))];
  const points = def.stages.flatMap((s) => [s.stay, ...(s.highPoint ? [s.highPoint] : [])]);
  const abcDay = def.stages.findIndex((s) => s.stay === ABC || s.highPoint?.name === ABC.name) + 1;
  const mardiDay = def.stages.findIndex((s) => s.tags.includes("mardi")) + 1;
  const poonHillDay = def.stages.findIndex((s) => s.tags.includes("poon-hill")) + 1;
  return {
    group: def.group,
    tags,
    has,
    keys,
    days: def.stages.length,
    walkingDays: walkingDays.length,
    minHours: Math.min(...(usualHours.length ? usualHours : hours)),
    maxHours: Math.max(...hours.filter((h) => h < 9)),
    passDay: keys.indexOf("thorong-la") + 1,
    acclimatised: keys.includes("manang-acc"),
    complete: keys.includes("bes-dharapani"),
    restNights: def.stages.filter((s) => s.tags.includes("pokhara-night")).length,
    highNights,
    transport: def.stages.flatMap((s) => (s.transport ? [s.transport] : [])),
    jomsomFlight: def.stages.some((s) => s.jomsomFlight),
    mardiBaseCamp: has("mardi-base-camp"),
    fromPokhara: def.start === "pokhara",
    /** Highest point reached, overnight or on a day hike. */
    highest: points.reduce((a, b) => (b.elevation > a.elevation ? b : a)),
    /** Day the trek first reaches Annapurna Base Camp; 0 if it never does. */
    abcDay,
    /** Base camp by day 3 from Pokhara — quick for the altitude. */
    fastAbc: abcDay > 0 && abcDay <= 3,
    mardiFirst: mardiDay > 0 && abcDay > 0 && mardiDay < abcDay,
    /** Poon Hill before the main high point: base camp if the trek has one, else the Mardi ridge. */
    poonHillFirst: poonHillDay > 0 && poonHillDay < (abcDay || mardiDay || Infinity),
    hasAbc: abcDay > 0,
    /** How far up the Mardi Himal ridge the trek goes, if it sleeps on the open ridge at all. */
    mardiTop: keys.some((k) => k.startsWith("high-bc"))
      ? ("base-camp" as const)
      : keys.includes("high-vp-low")
        ? ("viewpoint" as const)
        : stays.has("High Camp")
          ? ("high-camp" as const)
          : stays.has("Low Camp")
            ? ("low-camp" as const)
            : null,
    khayer: keys.includes("khopra-khayer"),
    /** A trek through the restricted Nar Phu valley, over the Kang La. */
    narPhu: has("nar-phu"),
    /** Day the trek crosses the Kang La from Nar to Ngawal; 0 if it never does. */
    kangLaDay: keys.indexOf("nar-ngawal") + 1,
    /** Hotel nights in Besisahar: the first night, and for the trek that drives out from Manang, the last. */
    hotelNights: def.stages.filter((s) => s.stay.name === "Besisahar").length,
    /** Cold nights: everywhere slept at 3,500 m or higher. */
    coldNights: [...new Set(def.stages.filter((s) => s.stay.elevation >= 3500).map((s) => s.stay.name))],
    stays,
  };
}

/** Difficulty grade stored on the trek. */
export function difficultyOf(f: Facts): string {
  if (!f.fromPokhara) return "challenging"; // every circuit trek crosses the Thorong La
  if (f.hasAbc) return f.fastAbc ? "challenging" : "moderate";
  return f.has("mardi") ? "moderate" : "easy";
}

const POKHARA_PICKUP =
  "The trek begins at your hotel in Pokhara, where your guide meets you with the permits already in hand. There is no arrival or briefing day in this package — today you head straight for the trail.";

type Facts = ReturnType<typeof analyse>;

export function buildDays(def: TrekDef): FullDay[] {
  return def.stages.map((s, i) => ({
    title: s.title,
    elevation: m(s.stay.elevation),
    accommodation: s.stay.name,
    placeDescription: s.stay.placeDescription,
    lat: s.stay.lat,
    lng: s.stay.lng,
    html: p(...(i === 0 && def.start === "pokhara" ? [POKHARA_PICKUP, ...s.paras] : s.paras)),
  }));
}

/** Map pins: the Kathmandu or Pokhara start, then one pin per night (Pokhara pins share a marker). */
export function buildWaypoints(def: TrekDef) {
  const start = def.start === "pokhara" ? POKHARA_START : KATHMANDU;
  return [
    { lng: start.lng, lat: start.lat, label: start.name, description: start.placeDescription },
    ...def.stages.flatMap((s, i) =>
      [...(s.via ?? []), s.stay].map((pin) => ({
        lng: pin.lng,
        lat: pin.lat,
        label: pin.name,
        description: pin.placeDescription,
        dayNumber: i + 1,
      })),
    ),
  ];
}

// ---------------------------------------------------------------------------
// Overview
// ---------------------------------------------------------------------------

/** How each leg after the pass reads in the overview. Empty = folded into a neighbour. */
const STORY: Record<string, string> = {
  "muk-pokhara": "drives out through the Kali Gandaki gorge, the deepest in the world, to Pokhara",
  "muk-pokhara-rest": "drives down the Kali Gandaki gorge to Pokhara for a hotel night",
  "muk-kagbeni": "walks down to medieval <strong>Kagbeni</strong> at the gateway to Upper Mustang",
  "kag-pokhara": "drives out through the Kali Gandaki gorge to Pokhara",
  "muk-jomsom": "walks down the Kali Gandaki through Kagbeni to <strong>Jomsom</strong>",
  "kag-jomsom": "continues down the river to <strong>Jomsom</strong>",
  "jom-pokhara": "drives out through the Kali Gandaki gorge to Pokhara",
  "jom-pokhara-rest": "drives down the Kali Gandaki gorge to Pokhara for a hotel night",
  "kag-marpha": "follows the river through Jomsom to the apple-orchard village of <strong>Marpha</strong>",
  "mar-pokhara": "drives out through the Kali Gandaki gorge to Pokhara",
  "jom-kalopani": "walks through Marpha and Tukuche to <strong>Kalopani</strong> beneath Dhaulagiri and Annapurna I",
  "mar-kalopani": "walks past Tukuche to <strong>Kalopani</strong> beneath Dhaulagiri and Annapurna I",
  "kalo-tatopani": "descends the deepest gorge on earth to the hot springs of <strong>Tatopani</strong>",
  "tat-pokhara": "drives out to Pokhara",
  "tat-pokhara-rest": "drives to Pokhara for a hotel night",
  "muk-tatopani": "drops by jeep down the Kali Gandaki to the hot springs of <strong>Tatopani</strong>",
  "jom-tatopani": "drives down to the hot springs of <strong>Tatopani</strong>",
  "mar-tatopani": "drives down to the hot springs of <strong>Tatopani</strong>",
  "tat-shikha": "climbs through Magar villages to <strong>Ghorepani</strong>",
  "tat-ghorepani": "climbs through Magar villages to <strong>Ghorepani</strong>",
  "ph-tik-pokhara": "watches the sunrise from <strong>Poon Hill (3,210 m)</strong> before descending the Ulleri steps to Pokhara",
  "ph-tik-pokhara-rest": "watches the sunrise from <strong>Poon Hill (3,210 m)</strong> before a hotel night in Pokhara",
  "ph-tik": "watches the sunrise from <strong>Poon Hill (3,210 m)</strong> before descending the Ulleri steps to Tikhedhunga",
  "tik-nay-pokhara": "walks out through Birethanti to Nayapul",
  "ph-tadapani": "watches the sunrise from <strong>Poon Hill (3,210 m)</strong> before crossing the rhododendron ridge to Tadapani",
  "tad-ghandruk": "drops to the Gurung village of <strong>Ghandruk</strong>",
  "ghan-nay-pokhara": "walks out to Nayapul",
  "ghan-landruk": "crosses the Modi Khola to <strong>Landruk</strong>",
  "tad-landruk": "descends through <strong>Ghandruk</strong> to <strong>Landruk</strong> across the Modi Khola",
  "landruk-aus": "follows the forest ridge to <strong>Australian Camp</strong>",
  "pok-pitam": "climbs from Kande onto the <strong>Mardi Himal</strong> ridge",
  "ghan-pitam": "crosses via Landruk onto the <strong>Mardi Himal</strong> ridge",
  "landruk-forest": "climbs onto the <strong>Mardi Himal</strong> ridge",
  "aus-forest": "climbs onto the <strong>Mardi Himal</strong> ridge",
  "high-vp-low": "reaches the Mardi Himal Upper Viewpoint (4,200 m)",
  "high-bc-high": "goes all the way to <strong>Mardi Himal Base Camp (4,500 m)</strong>",
  "high-bc-low": "goes all the way to <strong>Mardi Himal Base Camp (4,500 m)</strong>",
  "low-landruk": "drops through the forest to Landruk",
  "pok-chhomrong": "walks up the Modi Khola via Jhinu to Chhomrong",
  "pok-ghandruk": "returns to the hills at <strong>Ghandruk</strong>",
  "tad-chhomrong": "turns north to Chhomrong",
  "ghan-chhomrong": "crosses Komrong Danda to Chhomrong",
  "landruk-chhomrong": "crosses the Modi Khola via Jhinu to Chhomrong",
  "deu-abc": "enters the Annapurna Sanctuary to <strong>Annapurna Base Camp (4,130 m)</strong>",
  "dovan-abc": "enters the Annapurna Sanctuary to <strong>Annapurna Base Camp (4,130 m)</strong>",
  "him-mbc": "spends a night beneath Machhapuchhre at its base camp",
  "mbc-abc": "sleeps at <strong>Annapurna Base Camp (4,130 m)</strong>",
  "bam-jhinu": "soaks in the Jhinu Danda hot springs",
  "jhinu-rest": "rests there for a full day",
  "jhinu-landruk": "crosses the Modi Khola to Landruk",
  "low-sid-pokhara": "descends through Siding to Pokhara",
  "high-sid-pokhara": "descends through Siding to Pokhara",
  "jhinu-pokhara": "walks out to Pokhara",
  "bam-jhinu-pokhara": "walks out past the Jhinu hot springs to Pokhara",
  "aus-pokhara": "descends through Dhampus to Pokhara",
  "ghan-pokhara": "drives down to Pokhara",
  "kag-pokhara-rest": "drives down the Kali Gandaki gorge to Pokhara for a hotel night",
  "mar-pokhara-rest": "drives down the Kali Gandaki gorge to Pokhara for a hotel night",
  "jom-marpha": "walks via Thini and Dhumba Lake to <strong>Marpha</strong>",
  "tat-rest": "rests a full day at the hot springs",
  "tad-bayeli": "follows the community trail through Dobato to Bayeli Kharka",
  "chistibung-khopra": "climbs to the <strong>Khopra Danda (3,660 m)</strong> ridge facing Dhaulagiri",
  "khopra-khayer": "hikes to the sacred <strong>Khayer Lake (4,660 m)</strong>",
  "khopra-swanta": "descends through Swanta",
  "ulleri-pokhara": "walks out via Ulleri to Pokhara",
  "ulleri-pokhara-rest": "walks out via Ulleri to Pokhara for a hotel night",
  "landruk-ghandruk": "crosses the Modi Khola to <strong>Ghandruk</strong>",
  "high-forest": "descends back through the rhododendron forest",
  "forest-aus": "follows the ridge out to <strong>Australian Camp</strong>",
  "aus-dhampus": "drops to the Gurung village of <strong>Dhampus</strong>",
  "dhampus-pokhara": "walks down to Phedi for Pokhara",
  // Treks from Pokhara
  "pok-sinuwa": "drives to Siwai and walks up through Jhinu and Chhomrong to <strong>Sinuwa</strong>",
  "sin-mbc": "climbs the Modi Khola gorge to a night at <strong>Machhapuchhre Base Camp</strong>",
  "mbc-abc-bamboo": "reaches <strong>Annapurna Base Camp (4,130 m)</strong> for sunrise before dropping back down the gorge",
  "sin-deurali": "climbs the Modi Khola gorge to Deurali",
  "pok-kimche-ghandruk": "drives to Kimche and walks up to the Gurung village of <strong>Ghandruk</strong>",
  "chh-himalaya": "follows the Modi Khola gorge up to Himalaya",
  "him-abc": "enters the Annapurna Sanctuary to <strong>Annapurna Base Camp (4,130 m)</strong>",
  "pok-landruk": "walks from Kande over the Australian Camp ridge to <strong>Landruk</strong>",
  "pok-aus": "climbs from Kande to <strong>Australian Camp</strong>",
  "aus-landruk": "follows the ridge down to <strong>Landruk</strong>",
  "pok-ghorepani": "drives to Ulleri and climbs through rhododendron forest to <strong>Ghorepani</strong>",
  "pok-tikhedhunga": "walks in from Nayapul to Tikhedhunga",
  "tik-ghorepani": "climbs the Ulleri staircase to <strong>Ghorepani</strong>",
  "jhinu-landruk-end": "crosses the Modi Khola to a quiet night in <strong>Landruk</strong>",
  "landruk-pokhara": "walks out over the Australian Camp ridge to Pokhara",
  "forest-high": "climbs to High Camp on the open ridge",
  "pok-forest": "climbs from Kande into the forest of the <strong>Mardi Himal</strong> ridge",
  "forest-landruk": "drops west to Landruk in the Modi Khola valley",
  "jhinu-forest": "crosses via Landruk onto the <strong>Mardi Himal</strong> ridge",
  "swanta-ghorepani": "climbs to <strong>Ghorepani</strong>",
  "jhinu-tadapani": "heads west via Chhomrong to Tadapani",
  "tad-ghorepani": "follows the rhododendron ridge to <strong>Ghorepani</strong>",
  "tad-ghandruk-pokhara": "drops through <strong>Ghandruk</strong> and drives back to Pokhara",
  "low-dhampus": "comes down the ridge through Pothana to <strong>Dhampus</strong>",
  "landruk-forest-direct": "climbs the forest trail from Landruk onto the <strong>Mardi Himal</strong> ridge",
  "landruk-dhampus": "follows the ridge out through Pothana to <strong>Dhampus</strong>",
  "aus-dhampus-village": "drops to the Gurung village of <strong>Dhampus</strong>",
  // Ghandruk loop and Astam
  "dhampus-astam": "continues east along the ridge to the eco-village of <strong>Astam</strong>",
  "astam-pokhara": "walks down to Hemja for Pokhara",
  "aus-astam": "takes the ridge north to Pothana and east through <strong>Dhampus</strong> to <strong>Astam</strong>",
  "aus-astam-pokhara": "walks east through <strong>Dhampus</strong> to the eco-village of <strong>Astam</strong> before a jeep back to Pokhara",
  "pok-aus-dhampus-pokhara": "climbs from Kande to <strong>Australian Camp</strong> and drops through <strong>Dhampus</strong> to Phedi for the drive back",
  // After the Kang La on the Nar Phu treks (the circuit treks only tell the story after the Thorong La)
  "ngawal-manang": "walks down through Braga to <strong>Manang</strong>",
  "manang-ice-lake-np": "climbs to the Ice Lake (4,600 m) above Manang",
  "manang-shree-kharka": "detours west to <strong>Tilicho Lake (4,919 m)</strong>",
  "thorong-la": "crosses the <strong>Thorong La (5,416 m)</strong> to Muktinath",
  "manang-besisahar": "drives back down the Marsyangdi to Besisahar",
  "bes-pokhara": "continues to Pokhara",
  // Mardi Himal short treks
  "pok-sid-low": "drives to Siding and climbs through the forest on the quiet east side of the ridge to <strong>Low Camp</strong>",
  "low-badal-kande-pokhara": "watches the sunrise from <strong>Badal Danda (3,210 m)</strong> before walking the whole ridge down past Forest Camp and Australian Camp to Kande",
};

/** The route as a few sentences, one phrase per stage that has a STORY entry. */
function story(stages: Stage[], opening: string): string {
  const phrases = stages.map((s) => STORY[s.key]).filter(Boolean);
  const sentences: string[] = [];
  for (let i = 0; i < phrases.length; i += 4) {
    const chunk = list(phrases.slice(i, i + 4));
    const last = i + 4 >= phrases.length;
    const lead = i === 0 ? opening : last ? "Finally it" : i === 4 ? "From there it" : "It then";
    sentences.push(`${lead} ${chunk}.`);
  }
  return sentences.join(" ");
}

export function buildOverview(def: TrekDef, f: Facts): string {
  if (f.narPhu) return narPhuOverview(def, f);
  if (f.fromPokhara) return pokharaOverview(def, f);
  const approach = f.has("tilicho")
    ? `${f.complete ? "A jeep takes you up the Marsyangdi to Dharapani, and from there you walk the whole upper valley through Chame, Pisang and Manang" : "A jeep carries you up the Marsyangdi valley to Chame, and from there you walk through Pisang and Manang"}, detour west to <strong>Tilicho Lake (4,919 m)</strong>, often called the highest lake of its size in the world, and rejoin the circuit at Yak Kharka to cross the <strong>Thorong La (5,416 m)</strong> to the temple town of <strong>Muktinath</strong>.`
    : f.complete
      ? "A jeep takes you up the Marsyangdi to Dharapani, and from there you walk the whole upper valley — Chame, Pisang and Manang — to the <strong>Thorong La (5,416 m)</strong>, one of the highest trekking passes in the world, and down to the temple town of <strong>Muktinath</strong>."
      : "A jeep carries you up the Marsyangdi valley to Chame, and from there you walk through Pisang and Manang to the <strong>Thorong La (5,416 m)</strong>, one of the highest trekking passes in the world, before descending to the temple town of <strong>Muktinath</strong>.";
  const acclim = f.has("tilicho")
    ? f.acclimatised
      ? `${f.keys.includes("manang-ice-lake") ? "Two acclimatisation days in Manang, one of them at the Ice Lake," : "A full acclimatisation day in Manang"} ${f.keys.includes("manang-ice-lake") ? "come" : "comes"} before the Tilicho detour, and the lake itself prepares you for the pass.`
      : "There is no separate rest day in Manang, but the Tilicho detour — climbing to 4,919 m and sleeping lower — prepares you well for the Thorong La."
    : f.acclimatised
      ? "A full acclimatisation day in Manang is built in before the pass."
      : "There is no separate rest day in Manang — the high trail through Ghyaru and Ngawal does the acclimatising — so this version suits fit trekkers who are short on time.";
  return (
    `<p>The <strong>${def.title}</strong> is trekking only: it begins with the morning drive out of Kathmandu and ends on arrival in Pokhara ${f.days} days later. ${approach} ${def.angle}</p>` +
    `<p>${story(def.stages.slice(f.passDay), "After the pass the route")} ${acclim} Teahouse nights, all meals on the trail, a licensed guide, porters, permits and the transport on the route are included, while hotels in Kathmandu and Pokhara are left to you.</p>`
  );
}

/** How the climb to base camp is paced, in one sentence. */
function abcPace(def: TrekDef, f: Facts): string {
  if (f.mardiFirst) return "Climbing the Mardi Himal ridge to 4,200 m first is the best possible acclimatisation for the sanctuary.";
  if (f.fastAbc) return `It reaches base camp on day ${f.abcDay}, which is quick for the altitude, so it suits fit trekkers who have walked above 3,500 m before.`;
  if (f.has("mbc-night")) return "A night at Machhapuchhre Base Camp breaks the final climb to base camp into two easy stages.";
  if (f.poonHillFirst) return "Crossing Poon Hill first lets your body adjust gradually before the climb into the sanctuary.";
  const before = def.stages[f.abcDay - 2].stay;
  return `The climb to base camp is taken in steady stages, with a night at ${at(before)} before the last climb into the sanctuary.`;
}

/** How a Mardi-only trek is paced up the ridge, in one sentence. */
function mardiPace(def: TrekDef, f: Facts): string {
  if (f.mardiTop === "low-camp") {
    return "Low Camp is just under 3,000 m, so altitude is rarely a concern, but both days are long — more than 1,200 m of climbing from Siding, then the whole ridge on foot back down — so it suits regular walkers.";
  }
  const highDay = def.stages.findIndex((s) => s.stay.name === "High Camp") + 1;
  if (highDay <= 2) {
    return `Reaching High Camp (3,580 m) on day ${highDay} is quick for the altitude, so it suits fit walkers who are comfortable with six-hour days${f.mardiTop === "viewpoint" ? ", and after the dawn climb to the viewpoint you sleep back down at Low Camp (2,970 m)" : ""}.`;
  }
  const before = def.stages.slice(0, highDay - 1).map((s) => s.stay.name);
  return `The ridge is climbed in stages, with nights at ${list(before)} before High Camp (3,580 m), so your body adjusts gradually before ${f.mardiTop === "base-camp" ? "the long day to Mardi Himal Base Camp at 4,500 m" : "the high point"}.`;
}

/** The same, for treks that stay in the foothills or on the Mardi ridge. */
function hillPace(def: TrekDef, f: Facts): string {
  if (f.group === "mardi-himal") return mardiPace(def, f);
  if (!f.has("mardi")) {
    return `The highest point is ${topOf(f)}, low enough that altitude is rarely a concern, so it suits first-time trekkers and fit families.`;
  }
  if (f.poonHillFirst) return "Poon Hill comes first, so your body has already adjusted to 3,000 m before the climb up the Mardi Himal ridge.";
  return "The Mardi Himal ridge is climbed in stages through the forest, so your body adjusts gradually before the high point.";
}

function pokharaOverview(def: TrekDef, f: Facts): string {
  const pace = f.hasAbc ? abcPace(def, f) : hillPace(def, f);
  const hotel = f.restNights ? `, ${f.restNights > 1 ? "hotel nights" : "a hotel night"} in Pokhara between sections` : "";
  if (f.days === 1) {
    return (
      `<p>The <strong>${def.title}</strong> starts and finishes in Pokhara: your guide collects you from your Lakeside hotel in the morning, and you are back there by late afternoon. ${def.angle}</p>` +
      `<p>${story(def.stages, "From Pokhara the route")} ${pace} Lunch on the trail, a licensed guide, permits and the transport to and from the trailheads are included, while hotels in Pokhara and travel from Kathmandu are left to you.</p>`
    );
  }
  return (
    `<p>The <strong>${def.title}</strong> starts and finishes in Pokhara: your guide collects you from your Lakeside hotel on the morning of day 1, and the trek ends back in Pokhara on day ${f.days}. ${def.angle}</p>` +
    `<p>${story(def.stages, "From Pokhara the route")} ${pace} ${f.days === 2 ? "A teahouse night" : "Teahouse nights"}${hotel}, all meals on the trail, a licensed guide, porters, permits and the transport to and from the trailheads are included, while hotels in Pokhara${f.restNights ? " before and after the trek" : ""} and travel from Kathmandu are left to you.</p>`
  );
}

// ---------------------------------------------------------------------------
// Highlights
// ---------------------------------------------------------------------------

const HL = {
  thorong: ["Thorong La Pass (5,416 m)", "Cross one of the world's highest trekking passes at dawn, from the Manang valley into Mustang, with Dhaulagiri ahead on the descent."],
  manang: ["Manang and the Upper Marsyangdi", "Walk the high trail through Ghyaru and Ngawal facing Annapurna II, III and IV, Gangapurna and Tilicho Peak into the Tibetan-style villages of Manang."],
  muktinath: ["Muktinath Temple (3,800 m)", "A pilgrimage site sacred to Hindus and Buddhists alike, with 108 water spouts and a natural flame burning over a spring."],
  kagbeni: ["Kagbeni", "A medieval mud-brick village at the gateway to Upper Mustang, with a red 15th-century monastery above the Kali Gandaki."],
  marpha: ["Marpha and the Thakali Villages", "Whitewashed lanes, apple orchards and apple brandy in the Thakali heartland of the Kali Gandaki."],
  kaliGandaki: ["The Kali Gandaki Gorge", "Travel through the deepest gorge on earth between Dhaulagiri and Annapurna I, from Mustang desert into subtropical forest."],
  tatopani: ["Tatopani Hot Springs", "Natural hot pools on the bank of the Kali Gandaki — the perfect cure for legs that have crossed the Thorong La."],
  poonHill: ["Sunrise from Poon Hill (3,210 m)", "The classic Himalayan sunrise, lighting up Dhaulagiri, Annapurna I, Annapurna South and Machhapuchhre in turn."],
  ghandruk: ["Ghandruk Gurung Village", "Slate-roofed houses, a Gurung museum and Gurkha family history, facing Annapurna South and Machhapuchhre."],
  australianCamp: ["Australian Camp", "A grassy ridge-top meadow with an Annapurna panorama from Annapurna South to Lamjung Himal at sunrise."],
  mardi: ["Mardi Himal Ridge", "Moss-hung rhododendron forest giving way to an open ridge face to face with Machhapuchhre, up to the 4,200 m Upper Viewpoint."],
  mardiBC: ["Mardi Himal Base Camp (4,500 m)", "Go beyond the viewpoint along the moraine to a quiet base camp beneath Mardi Himal and Machhapuchhre's south-west face."],
  abc: ["Annapurna Base Camp (4,130 m)", "Sunrise inside the Annapurna Sanctuary, ringed by Annapurna I, Annapurna South, Hiunchuli and Machhapuchhre."],
  mbc: ["A Night at Machhapuchhre Base Camp", "Sleep beneath the fishtail peak at the entrance to the sanctuary before climbing on to Annapurna Base Camp."],
  jhinu: ["Jhinu Danda Hot Springs", "Natural hot pools on the Modi Khola below Jhinu — the reward on the way out of the sanctuary."],
  lowerMarsyangdi: ["The Forested Middle Marsyangdi", "Walk from Dharapani through the pine forest of Timang, with the best view of Manaslu on the circuit, instead of driving it."],
  pisang: ["Upper Pisang", "A Tibetan-style hill village of stone houses below its monastery, facing the north face of Annapurna II."],
  tilicho: ["Tilicho Lake (4,919 m)", "A vast turquoise lake beneath the glaciers of Tilicho Peak, often called the highest lake of its size in the world."],
  khopra: ["Khopra Danda and Khayer Lake", "A quiet community-lodge ridge facing Dhaulagiri, with a day hike to the sacred Khayer Lake (4,660 m) below Annapurna South."],
  iceLake: ["Ice Lake (4,600 m)", "The finest day hike above Manang, with the whole Annapurna wall from Annapurna II to Gangapurna."],
  khopraRidge: ["Khopra Danda (3,660 m)", "A quiet community-lodge ridge far from the main trails, facing Dhaulagiri, Annapurna South and Nilgiri across the Kali Gandaki."],
  landruk: ["Landruk", "A quiet Gurung village strung along the hillside across the Modi Khola from Ghandruk, with Annapurna South at the head of the valley."],
  chhomrong: ["Chhomrong", "The last Gurung village before the sanctuary, stepped down a steep hillside beneath Annapurna South and Hiunchuli, with a view up the gorge to Machhapuchhre."],
  modiGorge: ["The Modi Khola Gorge", "Bamboo, oak and rhododendron forest in the narrow gorge that leads into the sanctuary, with waterfalls pouring off the walls of Machhapuchhre."],
  machhapuchhre: ["Machhapuchhre (6,993 m)", "The sacred fishtail peak, closed to climbers, towers over the whole route from Chhomrong to the gateway of the sanctuary."],
  mardiHighCamp: ["Mardi Himal High Camp (3,580 m)", "The highest lodges on the ridge, face to face with Machhapuchhre, with sunset and sunrise over Annapurna South and Hiunchuli."],
  ghorepani: ["Ghorepani", "The 'horse water' village on the ridge below Poon Hill, its lodges looking west to Dhaulagiri across the forest."],
  ulleri: ["The Ulleri Staircase", "More than three thousand stone steps through Magar villages and terraced fields — the classic gateway to the Poon Hill trail."],
  tadapani: ["Sunrise at Tadapani", "Machhapuchhre and Annapurna South glowing at dawn above a clearing in the rhododendron forest."],
  dhampus: ["Dhampus", "A Gurung village spread along a foothill ridge, with sunset and sunrise over Annapurna South, Machhapuchhre and Lamjung Himal."],
  badalDanda: ["Badal Danda", "The 'cloud ridge' above Low Camp, where a sea of cloud often fills the valleys far below the trail."],
  rhododendron: ["Rhododendron Forests", "Forests of Nepal's national flower, red, pink and white with blossom in March and April and alive with birds all year."],
  villages: ["Gurung and Magar Villages", "Terraced farmland, stone houses and family-run teahouses in villages that have farmed these hills for generations."],
  annapurnaViews: ["Annapurna Panoramas", "Annapurna South, Hiunchuli, Machhapuchhre and the Lamjung range from foothill ridges that day visitors to Pokhara never reach."],
  astam: ["Astam Eco-Village", "A small farming village on a ridge east of Dhampus, with a handful of family-run lodges, few other trekkers and sunrise over Machhapuchhre and Annapurna South."],
  oldTrail: ["The Old Trail Down the Modi Khola", "Stone steps from Ghandruk through Kimche, Syauli Bazaar and Birethanti, past rice terraces, water mills and village tea shops, instead of the jeep road."],
  ghandrukSunrise: ["Sunrise from Ghandruk", "First light on Annapurna South, Hiunchuli and Machhapuchhre straight from your lodge terrace, with no pre-dawn climb needed."],
  mardiLowCamp: ["Low Camp and Badal Danda (3,210 m)", "Sunset on Machhapuchhre from the top of the forest at Low Camp, then sunrise from the open 'cloud ridge' above it, often over a sea of cloud."],
  mardiViewpoint: ["Mardi Himal Upper Viewpoint (4,200 m)", "Sunrise from the top of the grassy ridge, with Machhapuchhre close enough to feel, Mardi Himal on its shoulder and Annapurna South and Hiunchuli to the west."],
  siding: ["Siding and the Mardi Khola Valley", "A Gurung village of stone houses and millet terraces on the quiet east side of the ridge, on a forest trail that few trekkers use."],
} satisfies Record<string, [string, string]>;

/** Stages that stay among terraced fields and village lanes, with no forest on the way. */
const OPEN_FARMLAND = new Set(["pok-kimche-ghandruk", "ghan-nay-pokhara", "ghan-pokhara"]);

export function buildHighlights(f: Facts): [string, string][] {
  const { has } = f;
  if (f.narPhu) return narPhuHighlights(f);
  if (f.fromPokhara && f.hasAbc) {
    const order: ([string, string] | false)[] = [
      HL.abc,
      has("mbc-night") && HL.mbc,
      has("poon-hill") && HL.poonHill,
      has("mardi") && (f.mardiBaseCamp ? HL.mardiBC : HL.mardi),
      has("khopra") && (f.khayer ? HL.khopra : HL.khopraRidge),
      has("ghandruk") && HL.ghandruk,
      has("australian-camp") && HL.australianCamp,
      has("jhinu") && HL.jhinu,
      has("landruk") && HL.landruk,
      HL.chhomrong,
      HL.modiGorge,
      HL.machhapuchhre,
    ];
    return order.filter((h): h is [string, string] => !!h).slice(0, 5);
  }
  if (f.group === "mardi-himal") {
    const top = { "base-camp": HL.mardiBC, viewpoint: HL.mardiViewpoint, "high-camp": HL.mardiHighCamp, "low-camp": HL.mardiLowCamp }[f.mardiTop ?? "low-camp"];
    const order: ([string, string] | false)[] = [
      top,
      (f.mardiTop === "viewpoint" || f.mardiTop === "base-camp") && HL.mardiHighCamp,
      f.stays.has("Australian Camp") && HL.australianCamp,
      f.mardiTop !== "low-camp" && HL.badalDanda,
      HL.rhododendron,
      HL.siding,
      HL.annapurnaViews,
      HL.villages,
    ];
    return order.filter((h): h is [string, string] => !!h).slice(0, 5);
  }
  if (f.fromPokhara) {
    const mardi = f.mardiTop === "base-camp" ? HL.mardiBC : f.mardiTop === "high-camp" ? HL.mardiHighCamp : HL.mardi;
    const order: ([string, string] | false)[] = [
      has("poon-hill") && HL.poonHill,
      has("mardi") && mardi,
      has("australian-camp") && HL.australianCamp,
      has("ghandruk") && HL.ghandruk,
      has("astam") && HL.astam,
      has("dhampus") && HL.dhampus,
      f.stays.has("Tadapani") && HL.tadapani,
      has("landruk") && HL.landruk,
      f.stays.has("Ghorepani") && HL.ghorepani,
      f.keys.some((k) => ["tik-ghorepani", "ph-tik", "ph-tik-pokhara", "ph-tik-pokhara-rest"].includes(k)) && HL.ulleri,
      f.mardiTop !== null && HL.badalDanda,
      f.keys.includes("ghan-nay-pokhara") && HL.oldTrail,
      !f.keys.every((k) => OPEN_FARMLAND.has(k)) && HL.rhododendron,
      HL.villages,
      HL.annapurnaViews,
      f.stays.has("Ghandruk") && HL.ghandrukSunrise,
    ];
    return order.filter((h): h is [string, string] => !!h).slice(0, 5);
  }
  const order: ([string, string] | false)[] = [
    HL.thorong,
    has("tilicho") && HL.tilicho,
    has("abc") && HL.abc,
    has("mardi") && (f.mardiBaseCamp ? HL.mardiBC : HL.mardi),
    has("khopra") && HL.khopra,
    has("poon-hill") && HL.poonHill,
    HL.muktinath,
    f.keys.includes("manang-ice-lake") && HL.iceLake,
    has("mbc-night") && HL.mbc,
    has("ghandruk") && HL.ghandruk,
    has("australian-camp") && HL.australianCamp,
    has("tatopani") && HL.tatopani,
    has("kagbeni") && HL.kagbeni,
    has("marpha") && HL.marpha,
    has("jhinu") && HL.jhinu,
    f.complete && HL.lowerMarsyangdi,
    HL.manang,
    has("kali-gandaki") && HL.kaliGandaki,
    HL.pisang,
  ];
  return order.filter((h): h is [string, string] => !!h).slice(0, 5);
}

function highlightsHtml(items: [string, string][]): string {
  return `<ul>${items.map(([t, d]) => `<li><p><strong>${t}:</strong> ${d}</p></li>`).join("")}</ul><p></p>`;
}

// ---------------------------------------------------------------------------
// Detail sections
// ---------------------------------------------------------------------------

export function buildSections(f: Facts): { heading: string; content: string }[] {
  if (f.narPhu) return narPhuSections(f);
  if (f.fromPokhara) return f.hasAbc ? abcSections(f) : hillSections(f);
  const { has } = f;
  const ridges = [has("poon-hill") && "Ghorepani", has("mardi") && "Mardi Himal"].filter(Boolean) as string[];

  const bestTime = p(
    `<strong>October and November</strong> are the best months: clear skies, settled weather and the most reliable conditions on the Thorong La. <strong>March to May</strong> is the second season — warmer, with ${ridges.length ? `rhododendrons in flower on the ${list(ridges)} ${ridges.length > 1 ? "ridges" : "ridge"}` : "wildflowers in the lower valleys"}, but more afternoon cloud. In either season heavy snow can close the pass for a day or two, as the October 2014 storm showed, and your guide will wait rather than cross in bad weather.`,
    `From <strong>December to February</strong> the Thorong La is often snowbound and many lodges above Manang close, so we run this route in winter only with flexible dates. The <strong>monsoon</strong> (June to August) brings rain, leeches and landslides to the lower Marsyangdi${has("poon-hill") || has("abc") || has("mardi") ? " and the forest trails south of the Annapurnas" : ""}, although Manang and Mustang lie in the rain shadow.${has("tilicho") ? " Tilicho Lake is frozen from about December to April, and the scree traverse to its base camp is safest in the dry autumn months." : ""}${has("abc") ? " On the sanctuary trail, the section between Deurali and Machhapuchhre Base Camp carries avalanche risk after heavy snow, mainly from January to April." : ""}`,
  );

  const longDays = [
    has("tilicho") && "the Tilicho Lake day",
    has("khopra") && "the Khayer Lake hike",
    has("abc") && "the descent from Annapurna Base Camp",
    has("mardi") && "the Mardi Himal summit day",
  ].filter(Boolean) as string[];
  const difficulty = p(
    `This is a <strong>challenging</strong> trek. Over ${f.days} days you walk on ${f.walkingDays} of them, typically ${f.minHours} to ${f.maxHours} hours, and cross the <strong>Thorong La (5,416 m)</strong> on day ${f.passDay}: an eight-to-ten-hour day with around 1,000 m of ascent and 1,600 m of descent. You sleep above 4,000 m at ${list(f.highNights)}${longDays.length ? `, and ${list(longDays)} ${longDays.length > 1 ? "are" : "is"} also long and steep` : ""}.`,
    `${has("tilicho") ? `${f.acclimatised ? "The itinerary spends a full acclimatisation day in Manang, then" : "There is no rest day in Manang, but the itinerary"} takes you to Tilicho Lake at 4,919 m and sleeps lower before the pass, which is the best possible preparation for the Thorong La.` : f.acclimatised ? "The itinerary takes the high trail to Manang and spends a full acclimatisation day there, then gains height slowly to Thorong Phedi." : "There is no spare acclimatisation day, so you should be fit and ideally have trekked above 3,500 m before; the high trail through Ghyaru and Ngawal and the short days above Manang help your body adjust."} No technical skills are needed, but you should be comfortable walking six to eight hours on consecutive days over rough, steep ground. Two to three months of preparation — long hill walks, stairs and a loaded daypack — is ideal, and trekking poles are worth bringing for the long descents.`,
  );

  const checkposts = list(
    [
      "Besisahar",
      "Chame",
      "Manang",
      "Muktinath",
      has("jomsom") && "Jomsom",
      (has("poon-hill") || has("tatopani")) && "Ghorepani",
      has("abc") && "Chhomrong",
      has("mardi") && "Pothana",
      (has("nayapul") || has("ghandruk")) && "Birethanti",
    ].filter(Boolean) as string[],
  );
  const permits = p(
    `The route lies inside the <strong>Annapurna Conservation Area</strong> and needs an ACAP permit and a TIMS card, both included and arranged in Kathmandu before you start — we need a scan of your passport and a passport photo a week ahead. Since April 2023 foreign trekkers in Nepal must also walk with a licensed guide, who is included and carries the paperwork through the checkposts at ${checkposts}.`,
    `All transport on the route is included: ${list(f.transport.map(lc))}. The trek begins with an early pickup from your Kathmandu hotel on day 1 and ends on arrival in Pokhara on day ${f.days}; the return to Kathmandu is not part of the package but is offered as an add-on by tourist bus or flight.`,
  );

  const coldNights = list(
    [
      has("tilicho") && "Tilicho Base Camp",
      "Thorong Phedi",
      has("khopra") && "Khopra Danda",
      has("mardi") && "Mardi High Camp",
      has("abc") && "Annapurna Base Camp",
    ].filter(Boolean) as string[],
  );
  const springs = [has("tatopani") && "Tatopani", has("jhinu") && "Jhinu Danda"].filter(Boolean) as string[];
  const packing = p(
    `For the Thorong La you need proper cold-weather kit: a <strong>down jacket</strong> rated to around -15°C, a waterproof and windproof shell jacket and trousers, a fleece, thermal base layers, trekking trousers, a warm hat and sun hat, liner and insulated gloves, and four or five pairs of wool socks. A <strong>sleeping bag rated to -10°C</strong> or colder is essential for ${coldNights}.`,
    `Bring broken-in waterproof boots, camp shoes, trekking poles, a 30–35 litre daypack, a headlamp for the pre-dawn starts, category 3–4 sunglasses, high-SPF sunscreen and lip balm, a water bottle with purification tablets or a filter, a personal first aid kit with blister care, a power bank and a quick-dry towel.${springs.length ? ` Pack swimwear for the hot springs at ${list(springs)}.` : ""} In November and spring, lightweight microspikes are useful on the pass. Your porter carries 10–12 kg of your kit in the duffel bag we provide; the rest can stay at your Kathmandu hotel.`,
  );

  const goodLodges = list(["Chame", "Manang", "Muktinath", has("marpha") && "Marpha", has("jomsom") && "Jomsom", has("ghandruk") && "Ghandruk"].filter(Boolean) as string[]);
  const simple = list(
    [
      has("tilicho") && "Shree Kharka and Tilicho Base Camp",
      "Yak Kharka",
      "Thorong Phedi",
      has("khopra") && "the community lodges on the Khopra ridge",
      has("mardi") && "the Mardi Himal ridge",
      has("abc") && "the sanctuary above Bamboo",
    ].filter(Boolean) as string[],
  );
  const accommodation = p(
    `The first night is in a hotel in Besisahar; after that you stay in <strong>teahouses</strong> — family-run trekking lodges — ${f.restNights ? `every night except the included hotel night${f.restNights > 1 ? "s" : ""} in Pokhara` : "every night"}. Rooms are twin-bedded with mattresses and blankets, and evenings are spent in a warm shared dining room. Lodges are good in ${goodLodges}, many with hot showers and attached bathrooms, and simpler at ${simple}.`,
    `Breakfast, lunch and dinner are included on the trail, ordered from the lodge menu: dal bhat, noodles, pasta, potatoes, momos, soups, eggs and Tibetan bread.${has("abc") ? " Above Chhomrong the sanctuary menus are vegetarian out of respect for local beliefs." : ""} Tap and stream water must be treated — bring purification tablets or a filter, or buy boiled water from the lodges — rather than buying plastic bottles. Snacks, hot showers, Wi-Fi and charging are paid for locally.`,
  );

  return [
    { heading: "Best Time to Trek", content: bestTime },
    { heading: "Trek Difficulty & Fitness", content: difficulty },
    { heading: "Permits, Guide & Transport", content: permits },
    { heading: "Packing List", content: packing },
    { heading: "Accommodation, Food & Drinking Water", content: accommodation },
  ];
}

/** The long, steep days of a trek from Pokhara, for the difficulty copy and FAQs. */
function abcLongDays(f: Facts): string[] {
  const on = (...keys: string[]) => keys.some((k) => f.keys.includes(k));
  return [
    on("sin-mbc") && "the climb to Machhapuchhre Base Camp",
    on("chh-himalaya") && "the walk up the gorge to Himalaya",
    "the descent from Annapurna Base Camp",
    on("tik-ghorepani") && "the Ulleri staircase to Ghorepani",
    on("jhinu-forest", "landruk-forest") && "the climb from Landruk onto the Mardi ridge",
    f.has("mardi") && "the Mardi Himal summit day",
    f.khayer && "the Khayer Lake hike",
  ].filter(Boolean) as string[];
}

/** The long or steep days of a Poon Hill, Mardi Himal or foothill trek. */
function hillLongDays(f: Facts): string[] {
  const on = (...keys: string[]) => keys.some((k) => f.keys.includes(k));
  return [
    on("tik-ghorepani") && "the climb up the Ulleri staircase to Ghorepani",
    on("ph-tadapani") && "the day over Poon Hill to Tadapani",
    on("pok-sid-low") && "the climb from Siding to Low Camp",
    on("forest-high") && "the climb from Forest Camp to High Camp",
    on("ghan-pitam", "landruk-forest-direct") && "the climb from the Modi Khola onto the Mardi ridge",
    (f.mardiTop === "viewpoint" || f.mardiTop === "base-camp") && "the Mardi Himal summit day",
    on("low-dhampus", "high-sid-pokhara") && "the long descent off the Mardi ridge",
    on("low-badal-kande-pokhara") && "the long descent from Low Camp to Kande",
    on("aus-astam", "aus-astam-pokhara") && "the walk from Australian Camp to Astam",
  ].filter(Boolean) as string[];
}

/** "4 to 6 hours", or "2 hours" when every day is the same length. */
const hourRange = (f: Facts, words = false) => {
  const n = words ? word : String;
  return f.minHours === f.maxHours ? `${n(f.minHours)} hours` : `${n(f.minHours)} to ${n(f.maxHours)} hours`;
};

/** The highest point by its full name: plain "High Camp" means the one on the Mardi ridge. */
const topOf = (f: Facts) => `${f.highest.name === "High Camp" ? "Mardi Himal High Camp" : f.highest.name} (${m(f.highest.elevation)})`;

/** Sights a foothill trek visits, in page order. */
const hillSights = (f: Facts) => [...areas(f), f.has("dhampus") && "Dhampus", f.has("astam") && "Astam"].filter(Boolean) as string[];

function hillSections(f: Facts): { heading: string; content: string }[] {
  const { has } = f;
  const mardi = has("mardi");
  const grade = difficultyOf(f);
  const top = topOf(f);
  const ridges = [has("poon-hill") && "Ghorepani", mardi && "Mardi Himal"].filter(Boolean) as string[];
  const coldNights = list(f.coldNights.map((n) => (n === "High Camp" ? "Mardi High Camp" : n)));
  const longDays = hillLongDays(f);
  const restDay = f.keys.findIndex((k) => k.endsWith("-rest")) + 1;
  const dayHike = f.days === 1;

  const bestTime = p(
    `<strong>October and November</strong> are the best months: clear skies, dry trails and the sharpest mountain views. <strong>March to May</strong> is the second season, when the rhododendron forests ${ridges.length ? `on the ${list(ridges)} ${ridges.length > 1 ? "ridges" : "ridge"}` : "of the foothills"} are in full bloom, although afternoons are often cloudy.`,
    `${mardi ? (f.mardiTop === "low-camp" ? "From <strong>December to February</strong> the days are often clear and the trail is quiet, but nights at Low Camp drop below freezing and there can be snow on Badal Danda." : `From <strong>December to February</strong> the days are often clear, but nights at High Camp drop well below freezing and snow can lie on the upper ridge${f.mardiTop === "high-camp" ? "." : ", so the climb above High Camp depends on conditions."}`) : `<strong>December to February</strong> is cold at night but often clear, and with the high point at ${top} the trek runs well in winter, when the trails are quiet.`} The <strong>monsoon</strong> (June to August) brings daily rain, leeches and cloud to the forest trails, and mountain views are rare.`,
  );

  const difficulty = p(
    `This is ${grade === "easy" ? "an" : "a"} <strong>${grade}</strong> trek. ${dayHike ? `It is a single day with around ${hourRange(f)} on foot` : `${f.walkingDays === f.days ? (f.days === 2 ? "You walk on both days" : `You walk on all ${f.days} days`) : `Over ${f.days} days you walk on ${f.walkingDays} of them`}, typically ${hourRange(f)}`}, and the highest point is ${top}.${f.coldNights.length ? ` You sleep above 3,500 m at ${coldNights}.` : ""}${longDays.length ? ` The hardest ${longDays.length > 1 ? "days are" : "day is"} ${list(longDays)}.` : ""}`,
    `${mardi ? (f.mardiTop === "low-camp" ? "Low Camp is just under 3,000 m, so altitude is rarely a problem; the challenge is the pace, with more than 1,200 m of climbing on the way up and the whole ridge to walk down." : "Your guide checks everyone's oxygen saturation with a pulse oximeter each evening above 3,000 m.") : "Altitude is rarely a problem at these heights."} No technical skills are needed, but the trails are mostly stone steps — ${has("poon-hill") ? "more than three thousand of them on the Ulleri staircase alone" : "long flights of them through the villages and forest"} — so you should be comfortable walking ${hourRange(f, true)}${dayHike ? " with steady climbs and descents" : " on consecutive days"}. ${grade === "easy" ? "Regular walking and a few weeks of hill walks or stairs beforehand is enough preparation, and trekking poles help on the descents." : "Two to three months of preparation — long hill walks, stairs and a loaded daypack — is ideal, and trekking poles are worth bringing for the descents."}`,
  );

  const passesPothana = f.keys.some((k) =>
    ["pok-forest", "pok-pitam", "pok-landruk", "aus-forest", "aus-landruk", "landruk-aus", "landruk-dhampus", "low-dhampus", "landruk-pokhara", "aus-astam", "low-badal-kande-pokhara"].includes(k),
  );
  const checkposts = [
    has("nayapul") && "Birethanti",
    has("poon-hill") && "Ghorepani",
    has("ghandruk") && "Ghandruk",
    passesPothana && "Pothana",
  ].filter(Boolean) as string[];
  const permits = p(
    `The route lies inside the <strong>Annapurna Conservation Area</strong> and needs an ACAP permit and a TIMS card, both included and arranged before you start — we need a scan of your passport and a passport photo a week ahead. Since April 2023 foreign trekkers in Nepal must also walk with a licensed guide, who is included and carries the paperwork through the checkposts on the way${checkposts.length ? `, including ${list(checkposts)}` : ""}.`,
    `All transport on the route is included: ${list(f.transport.map(lc))}. ${dayHike ? "The hike begins with a pickup from your Pokhara hotel in the morning and ends back there in the late afternoon" : `The trek begins with a pickup from your Pokhara hotel on day 1 and ends back in Pokhara on day ${f.days}`}${restDay ? `, with an included hotel night in Pokhara on day ${restDay}` : ""}; travel between Kathmandu and Pokhara is not part of the package but is offered as an add-on by tourist bus or flight.`,
  );

  const cold = f.mardiTop === "low-camp"
    ? "The night at Low Camp and the dawn climb to Badal Danda are cold, especially from November to February"
    : f.mardiTop
    ? "Nights on the upper Mardi ridge are cold in every season"
    : has("poon-hill")
      ? "The pre-dawn climb to Poon Hill and the evenings at Ghorepani are cold, especially from November to February"
      : "Mornings and evenings in the foothills are cool, and cold from November to February";
  const packing = p(
    `${cold}, so bring warm layers: a <strong>down jacket</strong>, a waterproof and windproof shell jacket, a fleece, thermal base layers, trekking trousers, a warm hat and sun hat, gloves and wool socks. ${f.coldNights.length ? `A <strong>sleeping bag rated to -10°C</strong> is recommended for ${coldNights}, where lodge blankets are not enough on their own.` : "Lodges provide blankets, but a sleeping bag liner adds warmth and comfort."}`,
    `Bring broken-in walking boots, camp shoes, trekking poles, a 25–30 litre daypack, a headlamp for the ${has("poon-hill") ? "pre-dawn climb to Poon Hill" : "early starts"}, sunglasses, high-SPF sunscreen and lip balm, a water bottle with purification tablets or a filter, a personal first aid kit with blister care, a power bank and a quick-dry towel. A light rain jacket is useful in spring, when afternoon showers are common. Your porter carries 10–12 kg of your kit in the duffel bag we provide; the rest can stay at your Pokhara hotel.`,
  );

  const goodLodges = ["Tikhedhunga", "Ghorepani", "Tadapani", "Ghandruk", "Landruk", "Australian Camp", "Dhampus"].filter((n) => f.stays.has(n));
  const lodges = goodLodges.length
    ? ` Lodges are comfortable in ${list(goodLodges)}, many with hot showers and some with attached bathrooms${mardi ? ", and simpler on the Mardi Himal ridge, where rooms are small and hot showers limited above Forest Camp." : "."}`
    : mardi
      ? " Lodges on the Mardi Himal ridge are simple but comfortable: rooms are small, and hot showers are limited above Forest Camp."
      : " Lodges are simple but comfortable.";
  const accommodation = p(
    `${f.days === 2 ? "The night is spent in a <strong>teahouse</strong> — a family-run trekking lodge" : `Every night of the trek is spent in <strong>teahouses</strong> — family-run trekking lodges${f.restNights ? " — apart from the included hotel night in Pokhara" : ""}`}. Rooms are twin-bedded with mattresses and blankets, and evenings are spent in a warm shared dining room.${lodges}${f.stays.has("Astam") ? " Astam has only a few small lodges and guesthouses, so rooms there are simpler and we book them ahead." : ""}`,
    "Breakfast, lunch and dinner are included on the trail, ordered from the lodge menu: dal bhat, noodles, pasta, potatoes, momos, soups, eggs and Tibetan bread. Tap and stream water must be treated — bring purification tablets or a filter, or buy boiled water from the lodges — rather than buying plastic bottles. Snacks, hot showers, Wi-Fi and charging are paid for locally.",
  );

  if (dayHike) {
    return [
      { heading: "Best Time to Trek", content: bestTime },
      { heading: "Trek Difficulty & Fitness", content: difficulty },
      { heading: "Permits, Guide & Transport", content: permits },
      {
        heading: "What to Bring",
        content: p(
          "Mornings in the foothills are cool, and cold from November to February, so bring layers you can take off as you climb: a fleece or light down jacket, a waterproof shell, a sun hat, and a warm hat and gloves in winter. A light rain jacket is useful in spring, when afternoon showers are common.",
          "Wear broken-in walking shoes or boots and carry a 20–25 litre daypack with at least 1.5 litres of water, sunglasses, high-SPF sunscreen, snacks, a small first aid kit with blister care and a camera. Trekking poles help on the long flights of steps down. Everything else can stay at your Pokhara hotel.",
        ),
      },
      {
        heading: "Food & Drinking Water",
        content: p(
          "There is no overnight stay on this trek. Lunch is included at a lodge on the trail, ordered from the menu — dal bhat, noodles, momos, soups, eggs and Tibetan bread — and there are tea stops along the way.",
          "Tap and stream water must be treated — bring a bottle with purification tablets or a filter, or buy boiled water at the lodges — rather than buying plastic bottles. Snacks and extra drinks are paid for locally.",
        ),
      },
    ];
  }

  return [
    { heading: "Best Time to Trek", content: bestTime },
    { heading: "Trek Difficulty & Fitness", content: difficulty },
    { heading: "Permits, Guide & Transport", content: permits },
    { heading: "Packing List", content: packing },
    { heading: "Accommodation, Food & Drinking Water", content: accommodation },
  ];
}

function abcSections(f: Facts): { heading: string; content: string }[] {
  const { has } = f;
  const ridges = [has("poon-hill") && "Ghorepani", has("mardi") && "Mardi Himal", has("khopra") && "Khopra"].filter(Boolean) as string[];
  const coldNights = list(f.coldNights.map((n) => (n === "High Camp" ? "Mardi High Camp" : n)));

  const bestTime = p(
    `<strong>October and November</strong> are the best months: clear skies, dry trails and the sharpest views from inside the sanctuary. <strong>March to May</strong> is the second season — warmer, with rhododendrons in flower ${ridges.length ? `on the ${list(ridges)} ${ridges.length > 1 ? "ridges" : "ridge"} and ` : ""}in the Modi Khola gorge, but more afternoon cloud.`,
    `From <strong>December to February</strong> the days are often clear, but nights at base camp drop well below freezing and snow can lie above Deurali. The section between Deurali and Machhapuchhre Base Camp carries avalanche risk after heavy snow, mainly from January to April, and your guide holds the group lower until it is safe. The <strong>monsoon</strong> (June to August) brings daily rain, leeches and cloud to the forest trails, although the sanctuary is green and quiet.${f.khayer ? " The trail to Khayer Lake is often under snow in winter, when the hike may not be possible." : ""}`,
  );

  const longDays = abcLongDays(f);
  const difficulty = p(
    `This is a <strong>${difficultyOf(f)}</strong> trek. ${f.walkingDays === f.days ? `You walk on all ${f.days} days` : `Over ${f.days} days you walk on ${f.walkingDays} of them`}, typically ${f.minHours} to ${f.maxHours} hours, and reach <strong>Annapurna Base Camp (4,130 m)</strong> on day ${f.abcDay}${f.highest.elevation > ABC.elevation ? `; the highest point is ${f.highest.name} at ${m(f.highest.elevation)}` : ""}. You sleep above 3,500 m at ${coldNights}, and ${list(longDays)} ${longDays.length > 1 ? "are" : "is"} long and hard on the legs.`,
    `${f.fastAbc ? `The itinerary climbs more than 3,000 m from Pokhara in ${word(f.abcDay)} days, so it suits fit trekkers who have been above 3,500 m before; walk slowly, drink plenty and tell your guide about any headache straight away.` : "The itinerary gains height gradually, and your guide checks everyone's oxygen saturation with a pulse oximeter each evening above 3,000 m."} No technical skills are needed, but the trails are mostly stone steps — thousands of them between Chhomrong and the Modi Khola alone — so you should be comfortable walking six to eight hours on consecutive days with plenty of ascent and descent. Two to three months of preparation — long hill walks, stairs and a loaded daypack — is ideal, and trekking poles are worth bringing for the descents.`,
  );

  const checkposts = list(
    [
      has("nayapul") && "Birethanti",
      (has("poon-hill") || has("khopra")) && "Ghorepani",
      has("ghandruk") && "Ghandruk",
      "Chhomrong",
      (has("mardi") || has("australian-camp") || has("landruk")) && "Pothana",
    ].filter(Boolean) as string[],
  );
  const permits = p(
    `The route lies inside the <strong>Annapurna Conservation Area</strong> and needs an ACAP permit and a TIMS card, both included and arranged before you start — we need a scan of your passport and a passport photo a week ahead. Since April 2023 foreign trekkers in Nepal must also walk with a licensed guide, who is included and carries the paperwork through the checkposts on the way, including ${checkposts}.`,
    `All transport on the route is included: ${list(f.transport.map(lc))}. The trek begins with a pickup from your Pokhara hotel on day 1 and ends back in Pokhara on day ${f.days}; travel between Kathmandu and Pokhara is not part of the package but is offered as an add-on by tourist bus or flight.`,
  );

  const packing = p(
    `Nights in the sanctuary are cold in every season, so bring proper warm kit: a <strong>down jacket</strong> rated to around -10°C, a waterproof and windproof shell jacket and trousers, a fleece, thermal base layers, trekking trousers, a warm hat and sun hat, liner and insulated gloves, and four or five pairs of wool socks. A <strong>sleeping bag rated to -10°C</strong> is recommended for ${coldNights}, where lodge blankets are not enough on their own.`,
    `Bring broken-in waterproof boots, camp shoes, trekking poles, a 30–35 litre daypack, a headlamp for the pre-dawn starts, category 3–4 sunglasses, high-SPF sunscreen and lip balm, a water bottle with purification tablets or a filter, a personal first aid kit with blister care, a power bank and a quick-dry towel.${has("jhinu") ? " Pack swimwear for the hot springs at Jhinu Danda." : ""} From December to April, lightweight microspikes are useful on the snow above Deurali. Your porter carries 10–12 kg of your kit in the duffel bag we provide; the rest can stay at your Pokhara hotel.`,
  );

  const goodLodges = ["Ghandruk", "Landruk", "Chhomrong", "Jhinu Danda", "Ghorepani", "Australian Camp"].filter((n) => f.stays.has(n));
  const simple = list(
    ["the sanctuary above Bamboo", has("mardi") && "the Mardi Himal ridge", has("khopra") && "the community lodges on the Khopra ridge"].filter(Boolean) as string[],
  );
  const accommodation = p(
    `Every night of the trek is spent in <strong>teahouses</strong> — family-run trekking lodges. Rooms are twin-bedded with mattresses and blankets, and evenings are spent in a warm shared dining room. ${goodLodges.length ? `Lodges are good in ${list(goodLodges)}, many with hot showers and attached bathrooms, and simpler in ${simple}.` : `Lodges are simple but comfortable, with hot showers at most of them, and get more basic the higher you climb into the sanctuary.`}`,
    "Breakfast, lunch and dinner are included on the trail, ordered from the lodge menu: dal bhat, noodles, pasta, potatoes, momos, soups, eggs and Tibetan bread. Above Chhomrong the sanctuary menus are vegetarian out of respect for local beliefs. Tap and stream water must be treated — bring purification tablets or a filter, or buy boiled water from the lodges — rather than buying plastic bottles. Snacks, hot showers, Wi-Fi and charging are paid for locally.",
  );

  return [
    { heading: "Best Time to Trek", content: bestTime },
    { heading: "Trek Difficulty & Fitness", content: difficulty },
    { heading: "Permits, Guide & Transport", content: permits },
    { heading: "Packing List", content: packing },
    { heading: "Accommodation, Food & Drinking Water", content: accommodation },
  ];
}

// ---------------------------------------------------------------------------
// FAQs
// ---------------------------------------------------------------------------

type Faq = { question: string; answer: string };

/** Answers that read the same on every trek that has the area in question. */
const FAQ = {
  guide: {
    question: "Do I need a guide and permits?",
    answer: "Yes. Since April 2023 foreign trekkers in Nepal's national parks and conservation areas must walk with a licensed guide, and this route needs the Annapurna Conservation Area Permit (ACAP) and a TIMS card. All three are included: we apply for the permits in Kathmandu before the trek, and your guide carries them through the checkposts.",
  },
  khopra: {
    question: "What is Khopra Danda like?",
    answer: "Khopra Danda is a ridge at 3,660 m west of the Poon Hill trail, reached on a community route whose lodges are run by the local villages, so what you spend there goes straight back to them. It has one of the finest views of Dhaulagiri in Nepal, and from the ridge you can hike to the sacred Khayer Lake (4,660 m) below Annapurna South.",
  },
  mardiViewpoint: {
    question: "Do we go to Mardi Himal Base Camp?",
    answer: "This itinerary goes to the Upper Viewpoint (4,200 m), which has the best view on the ridge and is where most groups turn round. The base camp at 4,500 m is a further two to three hours along the moraine; if you would like to include it, we can add a night at High Camp.",
  },
  abcAvalanche: {
    question: "Is the trail to Annapurna Base Camp safe from avalanches?",
    answer: "For most of the year, yes. The section between Deurali and Machhapuchhre Base Camp can be exposed to avalanches after heavy snow, mainly from January to April. Lodges and guides watch it closely, and if it is not safe your guide holds the group at Deurali or Himalaya until it is.",
  },
  abcMeat: {
    question: "Is it true there is no meat in the Annapurna Sanctuary?",
    answer: "Yes. Above Chhomrong the lodges do not serve meat, out of respect for local beliefs about the sanctuary. Meals are vegetarian from Chhomrong to base camp and back, with plenty of dal bhat, pasta, potatoes and eggs, and meat is back on the menu once you are below Chhomrong.",
  },
  poonHill: {
    question: "What time is the Poon Hill sunrise hike?",
    answer: "You leave Ghorepani at around 5 a.m. — a little earlier in summer, later in winter — and climb for 45 minutes to an hour by headlamp to reach the viewing tower before sunrise. It is cold at the top, so take your down jacket and gloves, then come back down to Ghorepani for breakfast.",
  },
  ghandruk: {
    question: "What is there to see in Ghandruk?",
    answer: "Ghandruk is one of the largest Gurung villages in Nepal: slate-roofed stone houses and flagstone lanes, a Gurung museum with traditional tools and dress, and a monastery above the village. Many families here have served in the Gurkha regiments, and the views of Annapurna South, Hiunchuli and Machhapuchhre from the lodge terraces are superb.",
  },
  australianCamp: {
    question: "Why stay at Australian Camp?",
    answer: "For the view. Australian Camp is a grassy meadow on a ridge with one of the widest Himalayan panoramas near Pokhara — Annapurna South, Hiunchuli, Machhapuchhre, Annapurna II and Lamjung Himal in a single sweep — and sunrise from the lawn is unforgettable. It is also a calm, comfortable night with good lodges.",
  },
  charging: {
    question: "Can I charge devices and use Wi-Fi on the trail?",
    answer: "Most teahouses charge a small fee for charging and Wi-Fi, and both get slower and pricier the higher you go. Bring a power bank, and consider a local SIM — NTC and Ncell have patchy but useful coverage along much of the route.",
  },
} satisfies Record<string, Faq>;

export function buildFaqs(def: TrekDef, f: Facts): Faq[] {
  if (f.narPhu) return narPhuFaqs(f);
  if (f.fromPokhara) return f.hasAbc ? abcFaqs(def, f) : hillFaqs(def, f);
  const { has } = f;
  const second =
    has("abc") && has("mardi")
      ? "Mardi Himal and Annapurna Base Camp"
      : has("abc")
        ? "Annapurna Base Camp"
        : has("mardi")
          ? "Mardi Himal"
          : "";

  const always: Faq[] = [
    {
      question: "Where does the trek start and finish?",
      answer: `It starts at your hotel in Kathmandu early on day 1, when your guide collects you for the drive to Besisahar, and it finishes on arrival in Pokhara on day ${f.days}. There is no arrival day, airport transfer or Kathmandu hotel in the package, so plan to reach Nepal at least a day before the start — we are happy to book a Kathmandu hotel for you.`,
    },
    {
      question: "How do I get back to Kathmandu after the trek?",
      answer: "The trek ends in Pokhara, and most trekkers stay a night or two by Phewa Lake before heading back. The tourist bus takes around six to seven hours and the flight about 25 minutes; both are available as add-ons on this page, and we can book your Pokhara hotel too.",
    },
    {
      question: "How hard is the Thorong La?",
      answer: "It is a long, high day rather than a technical one: around 1,000 m of ascent from Thorong Phedi to 5,416 m, then 1,600 m of descent to Muktinath, eight to ten hours in all. No ropes or crampons are needed in normal autumn and spring conditions, although microspikes help after fresh snow, and your guide will wait out bad weather rather than cross in it.",
    },
    has("tilicho") && !f.acclimatised
      ? {
          question: "Why is there no rest day in Manang?",
          answer: "Tilicho does the acclimatising. From Manang you climb to base camp at 4,150 m, reach the lake at 4,919 m and sleep lower at Shree Kharka, then cross to Yak Kharka — so by the time you reach the Thorong La you have already been above 4,900 m. It suits fit trekkers with some altitude experience; if you would like a rest day in Manang, ask us to add one.",
        }
      : has("tilicho")
      ? {
          question: "Is there enough time to acclimatise?",
          answer: "Yes. The itinerary spends a full acclimatisation day in Manang, then climbs to Tilicho Lake at 4,919 m and sleeps lower at Shree Kharka before crossing to Yak Kharka and Thorong Phedi — so by the pass you have already been higher than 4,900 m. Your guide checks everyone's oxygen saturation with a pulse oximeter each evening from Manang upward.",
        }
      : f.acclimatised
      ? {
          question: "Is there enough time to acclimatise?",
          answer: "Yes. The itinerary follows the high trail through Ghyaru and Ngawal on the way to Manang, spends a full acclimatisation day there, then takes two short days to Yak Kharka and Thorong Phedi before the pass. Your guide checks everyone's oxygen saturation with a pulse oximeter each evening from Manang upward.",
        }
      : {
          question: "Why is there no rest day in Manang?",
          answer: "This is the faster version of the circuit. The high trail through Ghyaru (3,670 m) and Ngawal gives you a climb-high, sleep-low day before Manang, and the stages to Yak Kharka and Thorong Phedi are short, but there is no spare day. It suits fit trekkers with some altitude experience. If you would like a rest day in Manang, ask us to add one — it adds a single day to the trek.",
        },
    FAQ.guide,
    {
      question: "How many hours a day will we walk?",
      answer: `There are ${f.walkingDays} walking days, usually ${f.minHours} to ${f.maxHours} hours on foot. The longest is the Thorong La at eight to ten hours. The drives — ${list(f.transport.map(lc))} — are rough mountain roads in places, so expect them to take most of a day when they are the only thing on the schedule.`,
    },
  ];

  const specific: (Faq | false)[] = [
    has("tilicho") && {
      question: "How hard is the Tilicho Lake detour?",
      answer: "The lake day climbs almost 800 m from base camp to 4,919 m and takes around eight hours with the walk back to Shree Kharka. The other demanding section is the scree traverse between Shree Kharka and base camp, which is exposed to rockfall; your guide crosses it early and keeps the group moving. Neither needs technical skills, but both need care.",
    },
    has("tilicho") && {
      question: "Is Tilicho Lake the highest lake in the world?",
      answer: "It is often described as the highest lake of its size in the world. At 4,919 m it is far larger than the small tarns found higher up, nearly four kilometres long beneath the glaciers of Tilicho Peak. It is frozen from roughly December to April and a deep turquoise in autumn.",
    },
    has("khopra") && FAQ.khopra,
    !!second && {
      question: `Why combine the Annapurna Circuit with ${second}?`,
      answer: `Because the circuit acclimatises you for it. After crossing the Thorong La at 5,416 m, ${has("abc") ? "the sanctuary at 4,130 m" : "the Mardi ridge at 4,200 m"} feels far easier, so you can enjoy it rather than recover on it. You also see the Annapurnas from every side: from the north in Manang, from the west in the Kali Gandaki, and from the south ${has("abc") ? "inside the sanctuary" : "on the Mardi Himal ridge"}.`,
    },
    f.complete && {
      question: "Why does this version start walking at Dharapani?",
      answer: "Most circuit itineraries now drive all the way to Chame. Starting at Dharapani gives you an extra day on foot through the pine forest of the middle Marsyangdi — past Timang and its view of Manaslu — and an extra night of gradual height gain before Manang.",
    },
    f.restNights > 0 && {
      question: "Why is there a night in Pokhara during the trek?",
      answer: `The next part of the route starts from the Pokhara side of the Annapurnas, so the trek comes out to Pokhara for ${f.restNights > 1 ? "included hotel nights" : "one included hotel night"} between sections. It is a chance for a hot shower, laundry and a proper bed, and you can leave anything you no longer need at the hotel.`,
    },
    has("mardi") &&
      (f.mardiBaseCamp
        ? {
            question: "Do we go all the way to Mardi Himal Base Camp?",
            answer: "Yes. Most Mardi Himal itineraries turn round at the Upper Viewpoint (4,200 m); this one continues along the moraine to Mardi Himal Base Camp at 4,500 m, directly below Mardi Himal and the south-west face of Machhapuchhre. It is a long day of eight to nine hours, made comfortable by the acclimatisation from the circuit.",
          }
        : FAQ.mardiViewpoint),
    has("abc") && FAQ.abcAvalanche,
    has("abc") && FAQ.abcMeat,
    has("mardi") && {
      question: "How basic are the lodges on the Mardi Himal ridge?",
      answer: "Simpler than on the Annapurna Circuit: small rooms with two beds and blankets, shared toilets and a warm dining room. High Camp is often below freezing at night in autumn, and hot showers are limited above Forest Camp. The food is good and filling, and the setting makes up for everything.",
    },
    has("poon-hill") && FAQ.poonHill,
    has("ghandruk") && FAQ.ghandruk,
    has("australian-camp") && FAQ.australianCamp,
    (has("jhinu") || has("tatopani")) && {
      question: "Can we use the hot springs on the way?",
      answer: `Yes. ${list(
        [
          has("tatopani") && "Tatopani's springs are pools on the bank of the Kali Gandaki a few minutes from the lodges",
          has("jhinu") && "the Jhinu Danda springs are a 20-minute walk below the village beside the Modi Khola",
        ].filter(Boolean) as string[],
      )}. Both charge a small entry fee, so bring swimwear, flip-flops and a little cash.`,
    },
    has("kagbeni") && {
      question: "Can we visit Upper Mustang from Kagbeni?",
      answer: "Kagbeni sits on the boundary of Upper Mustang, a restricted area that needs a separate permit costing US$500 per person for ten days. The village, its monastery and the view north up the Kali Gandaki are open to everyone; a full Upper Mustang trek is a separate trip we are happy to plan.",
    },
    f.jomsomFlight && {
      question: "Can I fly from Jomsom instead of driving?",
      answer: "Yes. The 20-minute morning flight from Jomsom to Pokhara replaces the long jeep ride and is available as an add-on. Flights operate in the early morning only, because the valley wind closes the airstrip later in the day, and they are sometimes delayed by cloud — in that case we fall back to the jeep.",
    },
    has("marpha") && {
      question: "What is special about Marpha?",
      answer: "Marpha is the best preserved of the Thakali villages, with whitewashed houses, flagstone lanes and a cliff-side monastery. It is also the apple capital of Nepal — try the apple pie, the fresh juice and the local apple brandy, which several families still distil.",
    },
  ];

  const fallback: Faq[] = [
    {
      question: "What travel insurance do I need?",
      answer: "Your policy must cover trekking up to at least 5,500 m and emergency helicopter evacuation, because the Thorong La is 5,416 m. Please send us the policy details before the trek; your guide carries a copy on the trail.",
    },
    {
      question: "What happens if someone gets altitude sickness?",
      answer: "Your guide checks oxygen saturation and symptoms every evening from Manang upward. Mild symptoms mean resting or going no higher; anything worse means descending at once, which on this route is always possible on foot or by jeep. Helicopter evacuation is available in an emergency, which is why your insurance must cover it.",
    },
    {
      question: "What should I do with luggage I don't need on the trek?",
      answer: "Leave it at your Kathmandu hotel — almost all of them store bags free of charge. Because the trek ends in Pokhara, you can collect it on your way home, or ask us about sending it ahead to Pokhara by bus so it is waiting for you.",
    },
    FAQ.charging,
    {
      question: "Can the circuit be walked the other way round?",
      answer: "It can, but we don't recommend it. From the Muktinath side the climb to the Thorong La is 1,600 m in a single day from 3,800 m, which is much harder and riskier for acclimatisation. Walking anticlockwise from Besisahar, as this itinerary does, is how almost everyone crosses the pass.",
    },
  ];

  const picked = specific.filter((x): x is Faq => !!x).slice(0, 4);
  return [...always, ...picked, ...fallback].slice(0, 10);
}

function hillFaqs(def: TrekDef, f: Facts): Faq[] {
  const { has } = f;
  const mardi = has("mardi");
  const grade = difficultyOf(f);
  const trailhead = def.stages[0].transport?.match(/ to (.+)$/)?.[1] ?? "the trailhead";
  const top = topOf(f);
  const longDays = hillLongDays(f);
  const dayHike = f.days === 1;
  const kids: Faq = {
    question: "Can children do this trek?",
    answer: mardi
      ? "Yes, if they are used to walking. The walking days on this itinerary are kept short, and children aged around ten and over who hike regularly usually enjoy the forest and the lodges. The nights at High Camp are cold, so they need a good down jacket and sleeping bag, and the guide can turn round below the viewpoint if anyone is tired."
      : dayHike
        ? "Yes. Children who are used to walking a few hours usually love it — the meadow at Australian Camp, the forest and the village lanes. The stone steps are the hardest part, so take them slowly; your guide sets an easy pace and there are plenty of places to stop."
        : "Yes. Children who are used to walking a few hours a day usually love it — the villages, the forest and the lodge evenings. The stone steps are the hardest part, so take them slowly, and our porters can carry the bags.",
  };

  const lowCamp = f.mardiTop === "low-camp";
  const hard: Faq = {
    question: "How hard is the trek?",
    answer: lowCamp
      ? "It is a moderate trek with no technical sections, but both days are long: the climb from Siding to Low Camp gains more than 1,200 m, and the walk down the ridge to Kande loses more than 1,400 m from Badal Danda. Anyone who walks regularly and has done some hill walks or stairs beforehand can do it, and trekking poles help a lot on the descent."
      : mardi
      ? `It is a moderate trek with no technical sections. The forest trail up the Mardi Himal ridge is steep in places and nights at High Camp (3,580 m) are cold, but anyone who walks regularly and prepares with hill walks and stairs for a couple of months can do it.`
      : `It is ${grade === "easy" ? "an easy" : "a moderate"} trek with no technical sections, suitable for beginners and fit families. The trail is mostly stone steps${has("poon-hill") ? ", with a steady climb to Ghorepani" : ""}, but ${dayHike ? "the walk is short" : "the walking days are short"} and the highest point is only ${top}.`,
  };
  const altitude: Faq = lowCamp
    ? {
        question: "Will the altitude affect me?",
        answer: `It is unlikely. The night is spent at Low Camp (2,970 m) and the highest point is ${top}, below the height where altitude sickness usually becomes a problem. You will feel breathless on the steep climb to Low Camp, so walk at a steady pace, drink plenty and tell your guide if you feel unwell.`,
      }
    : mardi
    ? {
        question: "Will the altitude affect me?",
        answer: `The highest point is ${top}. Most people feel little more than breathlessness on the climbs, but a night at High Camp (3,580 m) can bring a mild headache. Walk slowly, drink plenty and tell your guide about any symptoms — your guide checks oxygen saturation each evening above 3,000 m, and descent is quick from anywhere on the ridge.`,
      }
    : has("poon-hill")
      ? {
          question: "Will I get altitude sickness on Poon Hill?",
          answer: "It is unlikely. The highest night is at Ghorepani (2,860 m) and Poon Hill itself is 3,210 m, below the height where altitude sickness usually becomes a problem. Walk at a steady pace on the climbs, drink plenty, and tell your guide if you feel unwell.",
        }
      : {
          question: "Is this trek suitable for beginners?",
          answer: dayHike
            ? `Yes. It never goes higher than ${top}, there are only about ${hourRange(f, true)} of walking with plenty of tea stops, and you are back in Pokhara the same afternoon, so it suits beginners, families with children and anyone short of time in Pokhara.`
            : `Yes. It never goes higher than ${top}, the walking days are ${hourRange(f, true)} long, and the lodges are comfortable, so it suits beginners, families with children and anyone short of time in Pokhara.`,
        };

  const always: Faq[] = [
    {
      question: "Where does the trek start and finish?",
      answer: dayHike
        ? "It starts at your hotel in Pokhara in the morning, when your guide collects you for the drive to the trailhead, and finishes back at your hotel in the late afternoon. Hotels in Pokhara are not included, so plan to arrive the day before — we are happy to book a Lakeside hotel for you."
        : `It starts at your hotel in Pokhara on the morning of day 1, when your guide collects you for the drive to ${trailhead}, and it finishes back in Pokhara on day ${f.days}. Hotels in Pokhara before and after the trek are not included, so plan to arrive in Pokhara at least a day before the start — we are happy to book a Lakeside hotel for you.`,
    },
    {
      question: "How do I get from Kathmandu to Pokhara?",
      answer: "The tourist bus takes six to seven hours along the Prithvi Highway and the flight about 25 minutes. Both are available as return add-ons on this page, and most trekkers spend a night or two by Phewa Lake before and after the trek.",
    },
    hard,
    altitude,
    FAQ.guide,
    dayHike
      ? {
          question: "How long is the day?",
          answer: `Around ${hourRange(f, true)} on foot, plus stops for tea, photos and lunch and about an hour's drive at each end, so expect seven to eight hours from hotel to hotel. The roads out of Pokhara are rough in places, so allow for delays.`,
        }
      : {
          question: "How many hours a day will we walk?",
          answer: `There ${f.walkingDays > 1 ? "are" : "is"} ${f.walkingDays} walking day${f.walkingDays > 1 ? "s" : ""}, usually ${hourRange(f)} on foot.${longDays.length ? ` The hardest ${longDays.length > 1 ? "are" : "is"} ${list(longDays)}.` : ""} The drives — ${list(f.transport.map(lc))} — are on rough mountain roads in places, so allow for delays.`,
        },
  ];

  const specific: (Faq | false)[] = [
    /family/i.test(def.title) && kids,
    has("poon-hill") && mardi && {
      question: "Why combine Poon Hill with Mardi Himal?",
      answer: "They show the Annapurnas from two different sides in a single trip: the classic sunrise panorama from Poon Hill, with Dhaulagiri and the whole range, and Machhapuchhre at close quarters from the open Mardi Himal ridge. Poon Hill also prepares your legs and lungs for the higher ridge.",
    },
    f.restNights > 0 && {
      question: "Why is there a night in Pokhara during the trek?",
      answer: "Poon Hill and the Mardi Himal ridge lie on opposite sides of the Modi Khola, so the trek comes back to Pokhara for one included hotel night between them rather than spending two extra days walking across. It is a chance for a hot shower, laundry and a proper bed, and you can leave anything you no longer need at the hotel.",
    },
    f.mardiTop === "base-camp" && {
      question: "Do we go all the way to Mardi Himal Base Camp?",
      answer: "Yes. Most Mardi Himal itineraries turn round at the Upper Viewpoint (4,200 m); this one continues along the moraine to Mardi Himal Base Camp at 4,500 m, directly below Mardi Himal and the south-west face of Machhapuchhre. It is a long day of eight to nine hours, and your guide sets a slow, steady pace.",
    },
    f.mardiTop === "viewpoint" && FAQ.mardiViewpoint,
    f.mardiTop === "high-camp" && {
      question: "Do we go to the Mardi Himal viewpoint?",
      answer: "This itinerary turns round at High Camp (3,580 m), which faces Machhapuchhre at close quarters and has a fine sunset and sunrise. The Upper Viewpoint at 4,200 m is a further two to three hours up the ridge; if you would like to include it, we can add a day.",
    },
    lowCamp && {
      question: "Do we reach High Camp?",
      answer: `No. This itinerary turns round at Low Camp (2,970 m), where Machhapuchhre fills the view at the top of the forest, with a sunrise climb to ${top}. High Camp is another three to four hours up the ridge and the Upper Viewpoint two to three hours beyond it; if you would like to include them, we can add a day or two.`,
    },
    f.group === "mardi-himal" && {
      question: "Which Mardi Himal trek should I choose?",
      answer: "It depends on how high you want to go and how many days you have. The 2-day short trek turns round at Low Camp (2,970 m) with a sunrise climb to Badal Danda (3,210 m); the 3-day express trek reaches High Camp (3,580 m); the 4-day viewpoint trek adds the dawn climb to the Upper Viewpoint (4,200 m); the 5-day base camp trek goes on along the moraine to Mardi Himal Base Camp (4,500 m); and the 6-day complete trek starts with a night at Australian Camp and climbs the ridge in the easiest stages. If none of them fits, we can build a version around your dates.",
    },
    has("poon-hill") && FAQ.poonHill,
    has("astam") && {
      question: "Where is Astam, and what is it like?",
      answer: "Astam is a small farming village at 1,568 m on a ridge east of Dhampus, above Hemja on the Baglung road and about an hour's drive from Pokhara. It is often called an eco-village, has only a handful of family-run lodges and guesthouses, and sees far fewer trekkers than Dhampus or Australian Camp, with a clear view north to Machhapuchhre, Annapurna South and the Lamjung range.",
    },
    !mardi && !/family/i.test(def.title) && kids,
    has("ghandruk") && FAQ.ghandruk,
    f.stays.has("Australian Camp") && FAQ.australianCamp,
    dayHike && has("australian-camp") && {
      question: "Can we stay overnight at Australian Camp instead?",
      answer: "Yes, and it is worth it if you have the time: the mountains are clearest at sunset and sunrise, and the lodges at Australian Camp and in Dhampus are comfortable. Tell us when you book and we will turn the day hike into an overnight trek, with the night at Australian Camp or in Dhampus.",
    },
    has("dhampus") && {
      question: "What is Dhampus like?",
      answer: "Dhampus is a large Gurung village spread along a ridge above Pokhara, with stone houses, terraced fields and some of the best sunrise and sunset views of Annapurna South, Machhapuchhre and Lamjung Himal in the foothills. Its lodges are comfortable, and the walk down to the road at Phedi takes under two hours.",
    },
    mardi && {
      question: "How basic are the lodges on the Mardi Himal ridge?",
      answer: `Simpler than in the villages: small rooms with two beds and blankets, shared toilets and a warm dining room. ${lowCamp ? "Low Camp can drop below freezing at night from November to February" : "High Camp is often below freezing at night in autumn"}, and hot showers are limited above Forest Camp. The food is good and filling, and the setting makes up for everything.`,
    },
  ];

  const fallback: Faq[] = [
    {
      question: "What travel insurance do I need?",
      answer: `Your policy must cover trekking up to at least ${f.highest.elevation > 3500 ? "5,000" : "4,000"} m and emergency helicopter evacuation; the highest point of this trek is ${top}. Please send us the policy details before the trek; your guide carries a copy on the trail.`,
    },
    {
      question: "What should I do with luggage I don't need on the trek?",
      answer: "Leave it at your Pokhara hotel — almost all of them store bags free of charge while you trek, and you collect it when you come back to Pokhara at the end.",
    },
    FAQ.charging,
    {
      question: "Can the itinerary be changed?",
      answer: "Yes. We can add a night in Ghandruk, Landruk, Australian Camp or Dhampus, slow the climb up the Mardi ridge, or extend the trek to Annapurna Base Camp. Tell us when you book and we will adjust the itinerary and the price.",
    },
  ];

  const picked = specific.filter((x): x is Faq => !!x).slice(0, 4);
  return [...always, ...picked, ...fallback].slice(0, 10);
}

function abcFaqs(def: TrekDef, f: Facts): Faq[] {
  const { has } = f;
  const trailhead = def.stages[0].transport?.match(/ to (.+)$/)?.[1] ?? "the trailhead";
  const sleepsAtJhinu = def.stages.some((s) => s.stay.name === "Jhinu Danda");

  const hard: Faq = {
    question: "How hard is the trek to Annapurna Base Camp?",
    answer: `It is a ${difficultyOf(f)} trek with no technical sections, but it is physically demanding: the trail is mostly stone steps, with long climbs and descents between Chhomrong and the Modi Khola, and base camp sits at 4,130 m. ${f.fastAbc ? "This itinerary also has several long days, so it is best for regular hill walkers." : "Anyone who walks regularly and prepares with hill walks and stairs for a couple of months can do it."}`,
  };
  const acclimatise: Faq = f.fastAbc
    ? {
        question: "Is the quick climb to base camp safe?",
        answer: `It is fast but manageable for fit trekkers. You climb from 822 m in Pokhara to base camp at 4,130 m by day ${f.abcDay}, quicker than most itineraries, so it suits people who have trekked above 3,500 m before. Walk slowly, drink three to four litres a day and tell your guide about any headache or nausea at once — if anyone shows signs of altitude sickness the group goes no higher, and descent is always possible on foot.`,
      }
    : {
        question: "Is there enough time to acclimatise?",
        answer: `Yes. ${abcPace(def, f)} You reach base camp at 4,130 m on day ${f.abcDay}, and your guide checks everyone's oxygen saturation with a pulse oximeter each evening above 3,000 m.`,
      };

  const always: Faq[] = [
    {
      question: "Where does the trek start and finish?",
      answer: `It starts at your hotel in Pokhara on the morning of day 1, when your guide collects you for the drive to ${trailhead}, and it finishes back in Pokhara on day ${f.days}. Hotels in Pokhara before and after the trek are not included, so plan to arrive in Pokhara at least a day before the start — we are happy to book a Lakeside hotel for you.`,
    },
    {
      question: "How do I get from Kathmandu to Pokhara?",
      answer: "The tourist bus takes six to seven hours along the Prithvi Highway and the flight about 25 minutes. Both are available as return add-ons on this page, and most trekkers spend a night or two by Phewa Lake before and after the trek.",
    },
    ...(f.fastAbc ? [acclimatise, hard] : [hard, acclimatise]),
    FAQ.guide,
    {
      question: "How many hours a day will we walk?",
      answer: `There are ${f.walkingDays} walking days, usually ${f.minHours} to ${f.maxHours} hours on foot. The longest ${abcLongDays(f).length > 1 ? "are" : "is"} ${list(abcLongDays(f))}. The drives — ${list(f.transport.map(lc))} — are on rough mountain roads in places, so allow for delays.`,
    },
  ];

  const views = [
    has("poon-hill") && "the classic sunrise panorama from Poon Hill",
    has("mardi") && "Machhapuchhre at close quarters from the Mardi Himal ridge",
    has("khopra") && "Dhaulagiri across the Kali Gandaki from the Khopra ridge",
  ].filter(Boolean) as string[];
  const second = [has("poon-hill") && "Poon Hill", has("mardi") && "Mardi Himal", has("khopra") && "Khopra Danda"].filter(Boolean) as string[];

  const specific: (Faq | false)[] = [
    has("khopra") && FAQ.khopra,
    second.length > 0 && {
      question: `Why combine Annapurna Base Camp with ${list(second)}?`,
      answer: `Because the trails link on foot, you see the Annapurnas from more than one side without going back to Pokhara in between: ${list(views)}, and then the great amphitheatre of the sanctuary from the inside.${f.mardiFirst ? " Climbing the Mardi ridge first also acclimatises you for base camp." : ""}`,
    },
    has("mardi") &&
      (f.mardiBaseCamp
        ? {
            question: "Do we go all the way to Mardi Himal Base Camp?",
            answer: "Yes. Most Mardi Himal itineraries turn round at the Upper Viewpoint (4,200 m); this one continues along the moraine to Mardi Himal Base Camp at 4,500 m, directly below Mardi Himal and the south-west face of Machhapuchhre. It is a long day of eight to nine hours, and your guide sets a slow, steady pace.",
          }
        : FAQ.mardiViewpoint),
    has("poon-hill") && FAQ.poonHill,
    has("ghandruk") && FAQ.ghandruk,
    has("australian-camp") && FAQ.australianCamp,
    has("jhinu") && {
      question: "Can we use the hot springs at Jhinu Danda?",
      answer: `Yes. The springs are natural pools on the bank of the Modi Khola, a 20-minute walk below the village. ${sleepsAtJhinu ? "You spend a night at Jhinu Danda, so there is time for a long soak." : "The itinerary passes them on the way out, and there is usually time for a quick soak."} There is a small entry fee, so bring swimwear, flip-flops and a little cash.`,
    },
    FAQ.abcAvalanche,
    FAQ.abcMeat,
  ];

  const fallback: Faq[] = [
    {
      question: "What travel insurance do I need?",
      answer: `Your policy must cover trekking up to at least 5,000 m and emergency helicopter evacuation, because the highest point of this trek is ${f.highest.name} at ${m(f.highest.elevation)}. Please send us the policy details before the trek; your guide carries a copy on the trail.`,
    },
    {
      question: "What happens if someone gets altitude sickness?",
      answer: "Your guide checks oxygen saturation and symptoms every evening above 3,000 m. Mild symptoms mean resting or going no higher; anything worse means descending at once, which in the Modi Khola gorge is always possible on foot. Helicopter evacuation from the sanctuary is available in an emergency, which is why your insurance must cover it.",
    },
    {
      question: "What should I do with luggage I don't need on the trek?",
      answer: "Leave it at your Pokhara hotel — almost all of them store bags free of charge while you trek, and you collect it when you come back to Pokhara at the end.",
    },
    FAQ.charging,
    {
      question: "Can the itinerary be changed?",
      answer: "Yes. We can add a rest day at the Jhinu hot springs, a night at Machhapuchhre Base Camp to break the climb, or extra days on Poon Hill, Mardi Himal or Khopra Danda. Tell us when you book and we will adjust the itinerary and the price.",
    },
  ];

  const picked = specific.filter((x): x is Faq => !!x).slice(0, 4);
  return [...always, ...picked, ...fallback].slice(0, 10);
}

// ---------------------------------------------------------------------------
// Inclusions, exclusions, add-ons
// ---------------------------------------------------------------------------

const labelled = (items: [string, string][]) =>
  `<ul>${items.map(([k, v]) => `<li><p><strong>${k}:</strong> ${v}</p></li>`).join("")}</ul><p></p>`;

export function buildInclusions(f: Facts): string {
  if (f.narPhu) return narPhuInclusions(f);
  const nights = f.days - 1;
  const teahouse = nights - 1 - f.restNights;
  const transport = list(f.transport.map((t, i) => (i === 0 ? t : lc(t))));
  if (f.days === 1) {
    // A day hike: no lodge nights, no porter and no duffel bag to carry.
    return labelled([
      ["Transport", `${transport}, with pickup and drop-off at your Pokhara hotel.`],
      ["Meals", "Lunch at a lodge on the trail."],
      ["Documents", "Annapurna Conservation Area Permit (ACAP), TIMS card, official paperwork, service charges and government taxes."],
      ["Experienced Guide", "A government-licensed, English-speaking trekking guide for the day, with their wages, lunch and insurance."],
      ["Trekking Map", "A detailed route map for the group leader."],
      ["Health & Safety", "First aid kit and pulse oximeter carried by the guide."],
      ["Gift and Souvenir", "A special gift from Big Sky Treks to remember your day in the Annapurnas."],
    ]);
  }
  return labelled([
    ["Transport", `${transport}, as per the itinerary.`],
    [
      "Accommodation",
      f.fromPokhara
        ? f.restNights
          ? `${nights} nights on the trek: ${nights - f.restNights} night${nights - f.restNights > 1 ? "s" : ""} in teahouse lodges and ${word(f.restNights)} night${f.restNights > 1 ? "s" : ""} in a Pokhara hotel with breakfast between sections.`
          : `${nights} night${nights > 1 ? "s" : ""} in teahouse lodges on the trek.`
        : `${nights} nights on the trek: ${list([
            "a hotel night in Besisahar",
            `${teahouse} nights in teahouse lodges`,
            ...(f.restNights ? [`${word(f.restNights)} night${f.restNights > 1 ? "s" : ""} in a Pokhara hotel with breakfast between sections`] : []),
          ])}.`,
    ],
    ["Meals", "Breakfast, lunch and dinner throughout the trek, from lunch on day 1 to lunch on the final day."],
    ["Documents", "Annapurna Conservation Area Permit (ACAP), TIMS card, official paperwork, service charges and government taxes."],
    ["Experienced Guide", "A government-licensed, English-speaking trekking guide for the whole trek, with their wages, meals, accommodation and insurance."],
    ["Porters", "One porter for every two trekkers to carry your main luggage, with their wages, meals, accommodation and insurance."],
    [
      "Duffel Bag",
      `Big Sky Treks duffel bag for the porter to carry. Leave suitcases and anything you don't need at your ${f.fromPokhara ? "Pokhara" : "Kathmandu"} hotel.`,
    ],
    ["Trekking Map", "A detailed route map for the group leader."],
    [
      "Health & Safety",
      !f.fromPokhara
        ? "First aid kit and pulse oximeter carried by the guide, with daily oxygen checks from Manang upward."
        : f.highest.elevation >= 3500
          ? "First aid kit and pulse oximeter carried by the guide, with daily oxygen checks above 3,000 m."
          : "First aid kit and pulse oximeter carried by the guide.",
    ],
    ["Gift and Souvenir", "A special gift from Big Sky Treks to remember your journey through the Annapurnas."],
  ]);
}

export function buildExclusions(f: Facts): string {
  if (f.narPhu) return narPhuExclusions(f);
  if (f.fromPokhara) {
    return labelled([
      ["Flight Ticket", "International flights and airport taxes."],
      ["Nepal Visa", "Obtainable on arrival at Tribhuvan International Airport."],
      [
        "Kathmandu & Pokhara Hotels",
        f.days === 1
          ? "Accommodation and meals in Kathmandu and Pokhara, and airport transfers. The package runs from the morning pickup at your Pokhara hotel to the drop-off there in the late afternoon."
          : `Accommodation and meals in Kathmandu and in Pokhara before and after the trek, and airport transfers. The package runs from the pickup at your Pokhara hotel on day 1 to arrival back in Pokhara on day ${f.days}.`,
      ],
      ["Kathmandu–Pokhara Travel", "Bus or flight between Kathmandu and Pokhara before and after the trek (available as an add-on)."],
      ...(f.restNights ? ([["City Meals", "Lunch and dinner on the hotel night in Pokhara between sections."]] as [string, string][]) : []),
      [
        "Personal Expenses",
        f.days === 1
          ? "Snacks, bottled water, extra drinks and anything not listed in the inclusions."
          : `Snacks, bottled water, drinks, hot showers, Wi-Fi, battery charging, laundry${f.has("jhinu") ? " and hot spring entry fees" : ""}.`,
      ],
      ["Travel Insurance", `Must cover trekking to ${f.highest.elevation > 3500 ? "5,000" : "4,000"} m and emergency helicopter evacuation.`],
      ["Trekking Equipment", f.days === 1 ? "Personal gear, clothing and a daypack." : "Personal gear and clothing. Sleeping bags and down jackets can be hired in Pokhara."],
      ["Tips & Gifts", `Gratuities for ${f.days === 1 ? "guides and drivers" : "guides, porters and drivers"} are expected in Nepalese trekking culture.`],
      [
        "Unforeseen Costs",
        f.days === 1
          ? "Extra transport caused by bad weather, landslides or road closures."
          : `Extra nights, transport or flights caused by ${f.hasAbc ? "avalanche risk on the sanctuary trail" : "bad weather"}, landslides, road closures, flight cancellations or illness.`,
      ],
    ]);
  }
  return labelled([
    ["Flight Ticket", "International flights and airport taxes."],
    ["Nepal Visa", "Obtainable on arrival at Tribhuvan International Airport."],
    [
      "Kathmandu & Pokhara Hotels",
      `Accommodation and meals in Kathmandu before the trek and in Pokhara after it ends, and airport transfers. The package runs from the morning pickup in Kathmandu on day 1 to arrival in Pokhara on day ${f.days}.`,
    ],
    ["Return to Kathmandu", "Bus or flight from Pokhara to Kathmandu after the trek (available as an add-on)."],
    ...(f.restNights ? ([["City Meals", "Lunch and dinner on the hotel night in Pokhara between sections."]] as [string, string][]) : []),
    ["Personal Expenses", "Snacks, bottled water, drinks, hot showers, Wi-Fi, battery charging, laundry and hot spring entry fees."],
    ["Travel Insurance", "Must cover trekking to 5,500 m and emergency helicopter evacuation."],
    ["Trekking Equipment", "Personal gear and clothing. Sleeping bags and down jackets can be hired in Kathmandu."],
    ["Tips & Gifts", "Gratuities for guides, porters and drivers are expected in Nepalese trekking culture."],
    ["Unforeseen Costs", "Extra nights, transport or flights caused by snow on the Thorong La, landslides, road closures, flight cancellations or illness."],
  ]);
}

export type Addon = { title: string; description: string; unit: string; pricePerUnit: number };

export function buildAddons(f: Facts): Addon[] {
  if (f.fromPokhara) {
    return [
      {
        title: "Return Flights Between Kathmandu and Pokhara",
        description: "A 25-minute flight to Pokhara before the trek and back to Kathmandu after it, with transfers to and from the airports in both cities.",
        unit: "person",
        pricePerUnit: 300,
      },
      {
        title: "Return Tourist Bus Between Kathmandu and Pokhara",
        description: "A reserved seat on the morning tourist bus to Pokhara before the trek and back to Kathmandu after it (around six to seven hours each way).",
        unit: "person",
        pricePerUnit: 50,
      },
    ];
  }
  const addons: Addon[] = [
    {
      title: "Flight From Pokhara to Kathmandu",
      description: "A 25-minute flight back to Kathmandu after the trek ends, with transfers to and from the airports in both cities.",
      unit: "person",
      pricePerUnit: 150,
    },
    {
      title: "Tourist Bus From Pokhara to Kathmandu",
      description: "A reserved seat on the morning tourist bus to Kathmandu (around six to seven hours) after the trek ends.",
      unit: "person",
      pricePerUnit: 25,
    },
  ];
  if (f.jomsomFlight) {
    addons.push({
      title: "Flight From Jomsom to Pokhara",
      description: "Replace the jeep drive from Jomsom with the 20-minute morning flight to Pokhara. Flights depend on the weather and only run early in the day.",
      unit: "person",
      pricePerUnit: 150,
    });
  }
  return addons;
}

// ---------------------------------------------------------------------------
// Page metadata, section ordering, SEO
// ---------------------------------------------------------------------------

/** Stable, unique-per-trek section ids in the shape the admin editor writes. */
export function sectionId(slug: string, index: number): string {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  const stamp = 1792000000000 + (h % 100000000);
  return `custom-${stamp + index}-${h.toString(36).slice(0, 4).padEnd(4, "0")}`;
}

export function buildCustomSections(slug: string, f: Facts) {
  const all = [{ heading: "Trip Highlights", content: highlightsHtml(buildHighlights(f)) }, ...buildSections(f)];
  return all.map((s, i) => ({
    id: sectionId(slug, i),
    type: "custom",
    visible: false,
    label: "Custom Section",
    data: { heading: s.heading, content: s.content },
  }));
}

export function buildSectionOrder(slug: string, f: Facts): string[] {
  const ids = buildCustomSections(slug, f).map((s) => s.id);
  return [
    "details",
    "seo",
    "overview",
    ids[0], // Trip Highlights directly under the overview
    "itinerary",
    "inEx",
    "map",
    "pricing",
    "addons",
    ...ids.slice(1),
    "faqs",
    "gallery",
    "fixedDepartures",
    "similarTreks",
  ];
}

function areas(f: Facts): string[] {
  const { has } = f;
  return [
    has("tilicho") && "Tilicho Lake",
    has("kagbeni") && "Kagbeni",
    has("jomsom") && "Jomsom",
    has("marpha") && "Marpha",
    has("tatopani") && "Tatopani",
    has("poon-hill") && "Poon Hill",
    has("ghandruk") && "Ghandruk",
    has("landruk") && "Landruk",
    has("australian-camp") && "Australian Camp",
    has("khopra") && "Khopra Danda",
    has("mardi") && "Mardi Himal",
    has("abc") && "Annapurna Base Camp",
  ].filter(Boolean) as string[];
}

export function buildSectionData(def: TrekDef, f: Facts) {
  if (f.narPhu) return narPhuSectionData(def, f);
  if (f.fromPokhara) return abcSectionData(def, f);
  const sights = areas(f);
  return {
    itinerary: {
      heading: "Itinerary",
      description: `Day by day from the drive out of Kathmandu on day 1 to arrival in Pokhara on day ${f.days}, with the elevation and accommodation of every overnight stop — ${f.has("tilicho") ? "via Tilicho Lake and " : ""}over the Thorong La${sights.length ? ` and on to ${list(sights)}` : " and down the Kali Gandaki"}.`,
    },
    inEx: {
      heading: "Inclusions & Exclusions",
      description: "Transport on the route, teahouse accommodation, all trekking meals, permits, a licensed guide and porters are included. Kathmandu and end-of-trek Pokhara hotels, international flights, insurance and the return to Kathmandu are not.",
    },
    pricing: {
      heading: "Pricing",
      description: "Per-person pricing by group size for the services listed in the inclusions, with no hidden charges.",
    },
    addons: { heading: "Add-ons", description: "Optional extras you can add to this trek at an additional cost." },
    faqs: {
      heading: "Frequently Asked Questions",
      description: `Quick answers to common questions about the ${def.title}.`,
    },
    gallery: {
      heading: "Gallery",
      description: `Photos from Big Sky Treks departures on the Annapurna Circuit and at ${list(
        [f.has("tilicho") && "Tilicho Lake", "Muktinath", f.has("poon-hill") && "Poon Hill", f.has("khopra") && "Khopra Danda", f.has("mardi") && "Mardi Himal", f.has("abc") && "Annapurna Base Camp"].filter(Boolean) as string[],
      )}.`,
    },
    map: {
      heading: "Route Map",
      description: "Every overnight stop from Kathmandu to Pokhara, pinned at its exact location. Tap a marker for the place and where you stay.",
    },
    fixedDepartures: {
      heading: "Fix Departure",
      description: "This trek runs every week on the selected day. Choose custom dates for one-off departures.",
    },
  };
}

/** What a Pokhara trek visits besides the sanctuary itself. */
const abcSights = (f: Facts) => areas(f).filter((s) => s !== "Annapurna Base Camp");

/** Where a Mardi-only trek turns round, e.g. "the Upper Viewpoint (4,200 m)". */
function mardiGoal(f: Facts): string {
  return {
    "low-camp": "Low Camp and Badal Danda (3,210 m)",
    "high-camp": "High Camp (3,580 m)",
    viewpoint: "the Upper Viewpoint (4,200 m)",
    "base-camp": "Mardi Himal Base Camp (4,500 m)",
  }[f.mardiTop ?? "low-camp"];
}

/** "via Australian Camp up the Mardi Himal ridge to …" — the route of a Mardi-only trek. */
const mardiRoute = (f: Facts) => `${f.stays.has("Australian Camp") ? "via Australian Camp " : ""}up the Mardi Himal ridge to ${mardiGoal(f)}`;

function abcSectionData(def: TrekDef, f: Facts) {
  const sights = f.hasAbc ? abcSights(f) : hillSights(f);
  const route = f.hasAbc
    ? `into the Annapurna Sanctuary to Annapurna Base Camp${sights.length ? `, with ${list(sights)} on the way` : ""}`
    : f.group === "mardi-himal"
      ? mardiRoute(f)
      : `through ${list(sights)}`;
  const dayHike = f.days === 1;
  return {
    itinerary: {
      heading: "Itinerary",
      description: dayHike
        ? `The day from the morning pickup in Pokhara to the drive back in the afternoon — ${route}.`
        : `Day by day from the pickup in Pokhara on day 1 to the return to Pokhara on day ${f.days}, with the elevation and accommodation of every overnight stop — ${route}.`,
    },
    inEx: {
      heading: "Inclusions & Exclusions",
      description: dayHike
        ? "Transport to and from the trailheads, lunch, permits and a licensed guide are included. Pokhara and Kathmandu hotels, travel between Kathmandu and Pokhara, international flights and insurance are not."
        : `Transport to and from the trailheads, teahouse accommodation${f.restNights ? ", the hotel night in Pokhara between sections" : ""}, all trekking meals, permits, a licensed guide and porters are included. Pokhara and Kathmandu hotels, travel between Kathmandu and Pokhara, international flights and insurance are not.`,
    },
    pricing: {
      heading: "Pricing",
      description: "Per-person pricing by group size for the services listed in the inclusions, with no hidden charges.",
    },
    addons: { heading: "Add-ons", description: "Optional extras you can add to this trek at an additional cost." },
    faqs: {
      heading: "Frequently Asked Questions",
      description: `Quick answers to common questions about the ${def.title}.`,
    },
    gallery: {
      heading: "Gallery",
      description: f.hasAbc
        ? `Photos from Big Sky Treks departures to Annapurna Base Camp${sights.length ? ` and ${list(sights)}` : " and the Modi Khola gorge"}.`
        : `Photos from Big Sky Treks departures to ${list(sights)}.`,
    },
    map: {
      heading: "Route Map",
      description: dayHike
        ? "The day's route from Pokhara and back, with each main stop pinned at its exact location. Tap a marker for the place."
        : "Every overnight stop from Pokhara and back, pinned at its exact location. Tap a marker for the place and where you stay.",
    },
    fixedDepartures: {
      heading: "Fix Departure",
      description: "This trek runs every week on the selected day. Choose custom dates for one-off departures.",
    },
  };
}

function abcMeta(def: TrekDef, f: Facts) {
  const sights = abcSights(f);
  const title = def.title.length <= 47 ? `${def.title} from Pokhara` : def.title;
  const withSights = sights.length ? `, with ${list(sights)}` : "";
  let description = `${f.days}-day trek from Pokhara to Annapurna Base Camp (4,130 m)${withSights}. Teahouses, guide, porters, permits and transport included.`;
  if (description.length > 160) description = `${f.days}-day trek from Pokhara to Annapurna Base Camp (4,130 m)${withSights}.`;
  if (description.length > 160) description = `${f.days}-day Annapurna Base Camp trek from Pokhara, plus ${list(sights.slice(-2))}.`;
  return {
    title,
    description,
    keywords: [
      def.title,
      "Annapurna Base Camp Trek",
      `${f.days} day Annapurna Base Camp trek`,
      "ABC trek from Pokhara",
      "Annapurna Sanctuary trek",
      ...sights.map((s) => `Annapurna Base Camp and ${s}`),
      "Annapurna trekking package",
    ].join(", "),
    tags: ["Annapurna Base Camp", "Annapurna Region", "Annapurna Sanctuary", ...sights, GROUP_LABEL[def.group], "Nepal Trekking"].join(", "),
  };
}

function hillMeta(def: TrekDef, f: Facts) {
  const sights = hillSights(f);
  const title = def.title.length <= 47 ? `${def.title} from Pokhara` : def.title;
  const mardiOnly = def.group === "mardi-himal";
  let description =
    f.days === 1
      ? `One-day hike from Pokhara to ${list(sights)}. Guide, permits, lunch and transport included.`
      : mardiOnly
        ? `${f.days}-day Mardi Himal trek from Pokhara ${mardiRoute(f).replace("up the Mardi Himal ridge to ", "to ")}. Teahouses, guide, porters, permits and transport included.`
        : `${f.days}-day trek from Pokhara to ${list(sights)}. Teahouses, guide, porters, permits and transport included.`;
  if (description.length > 160) description = `${f.days}-day trek from Pokhara to ${list(sights)}.`;
  if (description.length > 160) description = `${f.days}-day trek from Pokhara to ${list(sights.slice(0, 3))} and more.`;
  return {
    title,
    description,
    keywords: [
      def.title,
      ...(f.has("poon-hill") ? ["Ghorepani Poon Hill Trek", `${f.days} day Poon Hill trek`, "Poon Hill trek from Pokhara"] : []),
      ...(f.has("mardi") ? ["Mardi Himal Trek", `${f.days} day Mardi Himal trek`] : []),
      ...(mardiOnly
        ? [
            "Mardi Himal trek from Pokhara",
            f.mardiTop === "base-camp" ? "Mardi Himal Base Camp trek" : f.mardiTop === "viewpoint" ? "Mardi Himal viewpoint trek" : "Mardi Himal short trek",
          ]
        : []),
      ...(def.group === "ghandruk-astam" && f.has("ghandruk") ? ["Ghandruk Loop Trek", `${f.days} day Ghandruk trek`] : []),
      ...sights.filter((s) => s !== "Poon Hill" && s !== "Mardi Himal").map((s) => `${s} trek`),
      ...(f.has("astam") ? ["Astam village trek"] : []),
      ...(f.days === 1 ? ["day hike from Pokhara"] : []),
      ...(f.days <= 5 ? ["short trek from Pokhara"] : []),
      "Annapurna trekking package",
    ].join(", "),
    tags: ["Annapurna Region", ...sights, GROUP_LABEL[def.group], "Nepal Trekking"].join(", "),
  };
}

export function buildMeta(def: TrekDef, f: Facts) {
  if (f.narPhu) return narPhuMeta(def, f);
  if (f.fromPokhara) return f.hasAbc ? abcMeta(def, f) : hillMeta(def, f);
  const sights = areas(f);
  const title = def.title.length <= 44 ? `${def.title} – Kathmandu to Pokhara` : def.title;
  const extras = sights.filter((s) => s !== "Tilicho Lake");
  const withSights = extras.length ? `, with ${list(extras)}` : "";
  const over = f.has("tilicho") ? "via Tilicho Lake and the Thorong La" : "over the Thorong La (5,416 m)";
  let description = `${f.days}-day trek from Kathmandu to Pokhara ${over}${withSights}. Teahouses, guide, porters, permits and transport included.`;
  if (description.length > 160) description = `${f.days}-day trek from Kathmandu to Pokhara ${over}${withSights}.`;
  if (description.length > 160) description = `${f.days}-day Annapurna Circuit from Kathmandu to Pokhara ${over}, plus ${list(extras.slice(-2))}.`;
  return {
    title,
    description,
    keywords: [
      def.title,
      "Annapurna Circuit Trek",
      `${f.days} day Annapurna Circuit`,
      "Thorong La Pass trek",
      "Annapurna Circuit Kathmandu to Pokhara",
      ...(f.has("tilicho") ? ["Tilicho Lake Trek", "Tilicho Lake and Annapurna Circuit"] : []),
      ...sights.map((s) => `Annapurna Circuit and ${s}`),
      "Annapurna trekking package",
    ].join(", "),
    tags: ["Annapurna Circuit", "Annapurna Region", "Thorong La", ...sights, GROUP_LABEL[def.group], "Nepal Trekking"].join(", "),
  };
}

// ---------------------------------------------------------------------------
// Gallery — photos already uploaded for the existing Annapurna treks
// ---------------------------------------------------------------------------

const IMG = {
  circuit: [
    "big-sky-treks/annapurna-circuit-trek/1775036160640-annapurna-circuit-trek-gallery-1",
    "big-sky-treks/annapurna-circuit-trek/1775036169140-annapurna-circuit-trek-hero",
    "big-sky-treks/annapurna-circuit-trek/1775036194139-annapurna-circuit-trek-gallery-3",
    "big-sky-treks/annapurna-circuit-trek/1775036172626-annapurna-circuit-trek-gallery-4",
    "big-sky-treks/annapurna-circuit-trek/1775036163464-annapurna-circuit-trek-gallery-2",
    "big-sky-treks/annapurna-circuit-trek/1775036175973-annapurna-circuit-trek-gallery-5",
  ],
  muktinath: [
    "big-sky-treks/jomsom-muktinath-trek/1775719296628-jomsom-muktinath-trek-hero",
    "big-sky-treks/jomsom-muktinath-trek/1775719302616-jomsom-muktinath-trek-gallery-5",
    "big-sky-treks/jomsom-muktinath-trek/1775719268389-jomsom-muktinath-trek-gallery-2",
  ],
  mustang: "big-sky-treks/jomsom-muktinath-trek/1775719282054-jomsom-muktinath-trek-gallery-4",
  kaliGandaki: "big-sky-treks/jomsom-muktinath-trek/1775719290643-jomsom-muktinath-trek-gallery-1",
  poonHill: [
    "big-sky-treks/ghorepani-poonhill-trek/1774970573509-ghorepani-poon-hill-trek-gallery-5",
    "big-sky-treks/ghorepani-poonhill-trek/1774970397487-ghorepani-poon-hill-trek-hero",
    "big-sky-treks/ghorepani-poonhill-trek/1774970382318-ghorepani-poon-hill-trek-gallery-2",
    "big-sky-treks/ghorepani-poonhill-trek/1774970392838-ghorepani-poon-hill-trek-gallery-4",
  ],
  mardi: [
    "big-sky-treks/mardi-himal-trek/1774957945711-mardi-himal-trek-hero",
    "big-sky-treks/mardi-himal-trek/1774957959707-mardi-hiaml-trek-gallery-2",
    "big-sky-treks/mardi-himal-trek/1774957955170-mardi-hiaml-trek-gallery-1",
    "big-sky-treks/mardi-himal-trek/1774957966385-mardi-hiaml-trek-gallery-3",
    "big-sky-treks/mardi-himal-trek/1774957976042-mardi-hiaml-trek-gallery-5",
  ],
  abc: [
    // gallery-5 of the ABC trek is missing from Cloudinary; our own archive photo replaces it.
    PHOTO.abcSunrise.id,
    "big-sky-treks/annapurna-base-camp-trek/1774884875845-annapurna-base-camp-gallery-4",
    "big-sky-treks/annapurna-base-camp-trek/1774884803057-annapurna-base-camp-gallery-1",
    "big-sky-treks/annapurna-base-camp-trek/1774884840935-annapurna-base-camp-gallery-3",
    "big-sky-treks/annapurna-base-camp-trek/1774884781519-annapurna-base-camp",
  ],
};

/** Heroes already used on the existing Annapurna pages, plus strong gallery shots. */
export const HERO = {
  // The circuit page's own hero (…1775034010003…) is missing from Cloudinary.
  circuit: IMG.circuit[1],
  circuitLake: IMG.circuit[1],
  thorongLa: IMG.circuit[0],
  circuitSnow: IMG.circuit[5],
  circuitRidge: IMG.circuit[3],
  muktinath: "big-sky-treks/jomsom-muktinath-trek/1775719246673-jomsom-muktinath-trek-hero",
  mustang: IMG.mustang,
  poonHill: "big-sky-treks/ghorepani-poonhill-trek/1774970690007-ghorepani-poon-hill-trek-hero",
  poonHillSign: IMG.poonHill[0],
  poonHillTerrace: IMG.poonHill[2],
  mardi: "big-sky-treks/mardi-himal-trek/1774956700709-mardi-himal-trek-hero",
  mardiFlag: IMG.mardi[0],
  mardiRidge: IMG.mardi[1],
  mardiClouds: IMG.mardi[3],
  mardiBinoculars: IMG.mardi[2],
  abc: "big-sky-treks/annapurna-base-camp-trek/1774879843278-annapurna-base-camp",
  abcFlags: PHOTO.abcSunrise.id,
  abcGroup: IMG.abc[1],
  abcTrail: IMG.abc[2],
  abcSnow: IMG.abc[3],
};

/** Gallery for the Tilicho combinations, from Big Sky Treks' own archive and page photos. */
function tilichoGallery(f: Facts): string[] {
  const { has } = f;
  const extras = [has("poon-hill"), has("mardi"), has("abc"), has("khopra")].filter(Boolean).length;
  const per = extras >= 3 ? 2 : extras === 2 ? 3 : 4;
  const pick = (on: boolean, ids: string[]) => (on ? ids.slice(0, per) : []);
  return [
    ...new Set([
      SITE_PHOTO.tilichoFrozen,
      SITE_PHOTO.tilichoCairn,
      SITE_PHOTO.tilichoShore,
      ...(extras ? [] : [SITE_PHOTO.tilichoTrail]),
      PHOTO.thorongLaGroup.id,
      PHOTO.manangPanorama.id,
      PHOTO.gangapurnaLake.id,
      ...(extras ? [] : [PHOTO.thorongPhedi.id, PHOTO.pisangView.id, PHOTO.thorongLaSnow.id]),
      PHOTO.muktinathTemple.id,
      PHOTO.muktinathSpouts.id,
      ...(has("kagbeni") ? [PHOTO.kagbeni.id] : []),
      ...(has("marpha") ? [PHOTO.marpha.id] : has("jomsom") ? [PHOTO.jomsom.id] : []),
      ...(has("tatopani") ? [PHOTO.kaliGandakiGorge.id] : []),
      ...pick(has("poon-hill"), [PHOTO.poonHillFlags.id, PHOTO.poonHillTower.id, PHOTO.ghorepaniNight.id, PHOTO.tadapaniPanorama.id]),
      ...pick(has("khopra"), [SITE_PHOTO.khopraHero, PHOTO.khopraView.id, SITE_PHOTO.khayerLake, PHOTO.khopraSteps.id]),
      ...(has("ghandruk") ? [PHOTO.ghandrukNight.id] : []),
      ...(has("australian-camp") ? [PHOTO.australianCamp.id] : []),
      ...(has("dhampus") ? [PHOTO.dhampus.id] : []),
      ...pick(has("abc"), [PHOTO.abcSunrise.id, PHOTO.mbc.id, PHOTO.fishtailSunset.id, PHOTO.chhomrong.id]),
      ...pick(has("mardi"), [PHOTO.mardiFishtail.id, PHOTO.mardiSunrise.id, PHOTO.mardiTeaHouse.id, PHOTO.mardiSunset.id]),
    ]),
  ];
}

/** Gallery for the treks from Pokhara: the sanctuary first, then each extra area. */
function sanctuaryGallery(f: Facts): string[] {
  const { has } = f;
  const extras = [has("poon-hill"), has("mardi"), has("khopra")].filter(Boolean).length;
  const per = extras >= 3 ? 2 : extras === 2 ? 3 : 4;
  const pick = (on: boolean, ids: string[]) => (on ? ids.slice(0, per) : []);
  return [
    ...new Set([
      PHOTO.abcSunrise.id,
      PHOTO.sanctuaryPanorama.id,
      PHOTO.mbc.id,
      PHOTO.fishtailSunset.id,
      PHOTO.abcTrail.id,
      ...IMG.abc.slice(1, extras ? 3 : 5),
      PHOTO.deurali.id,
      PHOTO.fishtailDovan.id,
      ...(extras ? [] : [PHOTO.hiunchuli.id]),
      PHOTO.chhomrong.id,
      ...(has("jhinu") ? [PHOTO.jhinu.id] : []),
      ...pick(has("poon-hill"), [PHOTO.poonHillFlags.id, PHOTO.poonHillTower.id, PHOTO.ghorepaniNight.id, PHOTO.rhododendrons.id]),
      ...pick(has("khopra"), [
        SITE_PHOTO.khopraHero,
        PHOTO.khopraView.id,
        ...(f.khayer ? [SITE_PHOTO.khayerLake] : []),
        PHOTO.khopraSteps.id,
        PHOTO.khopraYak.id,
      ]),
      ...(has("ghandruk") ? [PHOTO.ghandrukNight.id] : []),
      ...(has("australian-camp") ? [PHOTO.australianCamp.id] : []),
      ...pick(has("mardi"), [PHOTO.mardiFishtail.id, PHOTO.mardiSunrise.id, PHOTO.mardiTeaHouse.id, PHOTO.mardiSunset.id]),
    ]),
  ];
}

/** Gallery for the Poon Hill, Mardi Himal and foothill treks from Pokhara. */
function foothillGallery(f: Facts): string[] {
  const { has } = f;
  const per = has("poon-hill") && has("mardi") ? 4 : 6;
  const pick = (on: boolean, ids: string[]) => (on ? ids.slice(0, per) : []);
  return [
    ...new Set([
      ...pick(has("poon-hill"), [
        PHOTO.poonHillFlags.id,
        PHOTO.annapurnaSouthSunrise.id,
        PHOTO.poonHillTower.id,
        PHOTO.ghorepaniNight.id,
        ...IMG.poonHill,
      ]),
      ...(has("poon-hill") ? [PHOTO.rhododendrons.id] : []),
      ...(f.stays.has("Tadapani") ? [PHOTO.tadapaniFishtail.id, PHOTO.tadapaniPanorama.id] : []),
      ...(has("ghandruk") ? [PHOTO.ghandrukNight.id] : []),
      ...(has("australian-camp") ? [PHOTO.australianCamp.id] : []),
      ...(has("dhampus") ? [PHOTO.dhampus.id] : []),
      ...pick(has("mardi"), [
        PHOTO.mardiFishtail.id,
        PHOTO.mardiSunrise.id,
        PHOTO.mardiSunset.id,
        PHOTO.mardiTeaHouse.id,
        PHOTO.mardiAnnapurnas.id,
        PHOTO.mardiClouds.id,
      ]),
    ]),
  ];
}

/** Photos for the gallery, in display order. Fewer per area as more areas share the page. */
export function buildGallery(f: Facts): string[] {
  const { has } = f;
  if (f.narPhu) return narPhuGallery(f);
  if (f.fromPokhara) return f.hasAbc ? sanctuaryGallery(f) : foothillGallery(f);
  if (has("tilicho")) return tilichoGallery(f);
  const extras = [has("poon-hill"), has("mardi"), has("abc")].filter(Boolean).length;
  const per = extras >= 2 ? 3 : 4;
  return [
    ...IMG.circuit.slice(0, extras ? 4 : 6),
    ...IMG.muktinath.slice(0, extras ? 2 : 3),
    ...(has("kagbeni") || has("marpha") || has("jomsom") ? [IMG.mustang] : []),
    ...(has("kali-gandaki") && !extras ? [IMG.kaliGandaki] : []),
    ...(has("poon-hill") ? IMG.poonHill.slice(0, per) : []),
    ...(has("mardi") ? IMG.mardi.slice(0, per) : []),
    ...(has("abc") ? IMG.abc.slice(0, per) : []),
  ];
}

// ---------------------------------------------------------------------------
// Price
// ---------------------------------------------------------------------------

const round50 = (n: number) => Math.round(n / 50) * 50;

/**
 * Per-person price for the largest group. The existing Annapurna treks sit
 * around US$85–100 a day with porters included; the fixed part covers the
 * permits and the jeep legs at each end, which are much shorter from Pokhara
 * (the existing Pokhara-to-Pokhara Mardi Himal and ABC 10 Days is US$1,000).
 * Review before publishing.
 */
export function basePrice(f: Facts): number {
  // A day hike has no lodge nights or porter: a guide, a car each way, the ACAP permit and lunch.
  if (f.fromPokhara && f.days === 1) return 100;
  if (f.fromPokhara) return round50(150 + 85 * f.days + 30 * f.restNights);
  return round50(250 + 85 * f.days + 30 * f.restNights + (f.narPhu ? NAR_PHU_SUPPLEMENT : 0));
}

/**
 * Same group-size bands as the existing Annapurna treks. A trek whose permit
 * is only issued to two or more (Nar Phu) has no price for one.
 */
export function pricingTiers(base: number, solo = true): [string, number][] {
  return [
    ...(solo ? ([["1-1", round50(base * 1.45)]] as [string, number][]) : []),
    ["2-5", round50(base * 1.2)],
    ["6-15", round50(base * 1.08)],
    ["16-100", base],
  ];
}


// ---------------------------------------------------------------------------
// Nar Phu Valley — the restricted valley north of the circuit, over the Kang
// La to Ngawal and Manang, then over the Thorong La or back by jeep.
// ---------------------------------------------------------------------------

/**
 * Added to the circuit price for the restricted-area permit (US$100 for the
 * first week in autumn, US$15 a day after it) and the valley's dearer lodges.
 * Review before publishing, with the rest of the price.
 */
const NAR_PHU_SUPPLEMENT = 200;

/** The permit fee as operators quoted it in 2026; the copy says it is confirmed at booking. */
const NAR_PHU_PERMIT_FEE =
  "US$100 per person for the first week from September to November and US$75 from December to August, plus US$15 for each extra day";

const NP_HL = {
  phu: ["Phu Village (4,080 m)", "A fortified Tibetan village of stone houses stacked beneath the ruins of an old fort, with the Tashi Lhakhang Gompa above it and Himlung Himal at the head of the valley."],
  nar: ["Nar Village (4,110 m)", "Stone houses, gompas and terraced barley fields on a high shelf facing Pisang Peak and Kang Guru, with the yak herds coming home through the lanes at dusk."],
  phuNar: ["Phu and Nar Villages", "Two medieval Tibetan villages in a restricted valley: fortified Phu beneath its ruined fort, and Nar on a high shelf facing Pisang Peak."],
  kangLa: ["Kang La Pass (5,320 m)", "The crossing from Nar back to the Annapurna Circuit, with Annapurna II, III and IV, Gangapurna and Tilicho Peak in one wall across the Manang valley."],
  twoPasses: ["Kang La (5,320 m) and Thorong La (5,416 m)", "Two of the highest trekking passes in the Annapurnas: from Nar down into the Manang valley, then from Manang over to Muktinath."],
  gorge: ["The Nar Phu Gorge", "A narrow forested canyon of suspension bridges, waterfalls and overhanging cliffs on the way in from Koto, and eroded rock pillars below Phu."],
  narPhedi: ["Nar Phedi Monastery", "A night at the Sartek monastery below Nar, where the nuns run the guesthouse and cook for trekkers in their kitchen."],
  restricted: ["A Restricted Valley", "Opened to trekkers only in 2002 and still limited by permit, so the villages see a small fraction of the circuit's traffic."],
} satisfies Record<string, [string, string]>;

/** The big areas after the Kang La that a Nar Phu trek's title and copy name. */
const narPhuExtras = (f: Facts) =>
  [f.has("tilicho") && "Tilicho Lake", f.has("poon-hill") && "Poon Hill", f.has("abc") && "Annapurna Base Camp", f.has("mardi") && "Mardi Himal"].filter(
    Boolean,
  ) as string[];

function narPhuOverview(def: TrekDef, f: Facts): string {
  const narAcc = f.keys.includes("nar-acc");
  const crosses = f.passDay > 0;
  const walkIn = f.keys.includes("dharapani-koto")
    ? "A jeep takes you up the Marsyangdi to Dharapani, and from there you walk past Timang, with its view of Manaslu, to Koto"
    : "A jeep carries you up the Marsyangdi valley to Koto";
  const valley = `${walkIn}, where the trail turns north into the restricted <strong>Nar Phu valley</strong>, opened to trekkers only in 2002. Through the forested gorge to Meta and the winter settlement of Kyang, you reach the fortified village of <strong>Phu (4,080 m)</strong> for two nights, drop to the monastery at Nar Phedi and climb to <strong>Nar (4,110 m)</strong>${narAcc ? " for two more" : ""}, then cross the <strong>Kang La (5,320 m)</strong> to Ngawal on the Annapurna Circuit.`;
  const pace = crosses
    ? `The short day to Kyang and the rest day at Phu${narAcc ? ", with a second at Nar," : ""} acclimatise you for the Kang La, and after it ${f.has("tilicho") ? "Tilicho Lake and the Thorong La come" : "the Thorong La comes"} far more easily than on the circuit alone.`
    : `The short day to Kyang and the rest days at Phu${narAcc ? " and Nar" : ""} acclimatise you for the Kang La, the highest point of the trek.`;
  return (
    `<p>The <strong>${def.title}</strong> is trekking only: it begins with the morning drive out of Kathmandu and ends on arrival in Pokhara on day ${f.days}. ${valley} ${def.angle}</p>` +
    `<p>${story(def.stages.slice(f.kangLaDay), "From Ngawal the route")} ${pace} Because Nar Phu is a restricted area, the trek needs a special permit issued to at least two trekkers, which we arrange in Kathmandu. Teahouse nights, all meals on the trail, a licensed guide, porters, the restricted-area and conservation permits and the transport on the route are included, while hotels in Kathmandu and Pokhara are left to you.</p>`
  );
}

function narPhuHighlights(f: Facts): [string, string][] {
  const { has } = f;
  const crosses = f.passDay > 0;
  // With two or more big areas after the pass, Phu and Nar share a line, and so do the passes.
  const crowded = narPhuExtras(f).length >= 2;
  const order: ([string, string] | false)[] = [
    ...(crowded ? [NP_HL.phuNar, crosses ? NP_HL.twoPasses : NP_HL.kangLa] : [NP_HL.phu, NP_HL.nar, NP_HL.kangLa, crosses && HL.thorong]),
    has("tilicho") && HL.tilicho,
    has("abc") && HL.abc,
    has("mardi") && (f.mardiBaseCamp ? HL.mardiBC : HL.mardi),
    has("poon-hill") && HL.poonHill,
    f.keys.includes("manang-ice-lake-np") && HL.iceLake,
    NP_HL.gorge,
    NP_HL.narPhedi,
    crosses && HL.muktinath,
    NP_HL.restricted,
  ];
  return order.filter((h): h is [string, string] => !!h).slice(0, 5);
}

function narPhuSections(f: Facts): { heading: string; content: string }[] {
  const { has } = f;
  const crosses = f.passDay > 0;
  const narAcc = f.keys.includes("nar-acc");
  const passes = crosses ? "the Kang La and the Thorong La" : "the Kang La";
  const ridges = [has("poon-hill") && "Ghorepani", has("mardi") && "Mardi Himal"].filter(Boolean) as string[];

  const bestTime = p(
    `<strong>October and November</strong> are the best months: clear skies, settled weather and the most reliable conditions on ${passes}. <strong>Late March to May</strong> is the second season — warmer${ridges.length ? `, with rhododendrons in flower on the ${list(ridges)} ${ridges.length > 1 ? "ridges" : "ridge"}` : ", with longer days"} — but snow can lie on the Kang La into April and the afternoons are cloudier. Heavy snow can close ${crosses ? "either pass" : "the pass"} for a day or two in any season, and your guide will wait rather than cross in bad weather.`,
    `From <strong>December to February</strong> ${crosses ? "both passes are" : "the Kang La is"} often snowbound, many families in Nar and Phu move down to their winter settlements and lodges in the valley close, so we do not run this trek in winter. The <strong>monsoon</strong> (June to August) brings rain and landslides to the Marsyangdi road and the gorge below Meta, although Nar and Phu themselves lie in the rain shadow of the Annapurnas.${has("tilicho") ? " Tilicho Lake is frozen from about December to April, and the scree traverse to its base camp is safest in the dry autumn months." : ""}${has("abc") ? " On the sanctuary trail, the section between Deurali and Machhapuchhre Base Camp carries avalanche risk after heavy snow, mainly from January to April." : ""}`,
  );

  const longDays = [
    "the climb from Koto to Meta",
    has("tilicho") && "the Tilicho Lake day",
    has("abc") && "the descent from Annapurna Base Camp",
    has("mardi") && "the Mardi Himal summit day",
  ].filter(Boolean) as string[];
  const difficulty = p(
    `This is a <strong>challenging</strong> trek. Over ${f.days} days you walk on ${f.walkingDays} of them, typically ${f.minHours} to ${f.maxHours} hours, and cross the <strong>Kang La (5,320 m)</strong> on day ${f.kangLaDay}: an eight-to-nine-hour day with around 1,200 m of ascent from Nar and more than 1,600 m of descent to Ngawal.${crosses ? ` The <strong>Thorong La (5,416 m)</strong> follows on day ${f.passDay}, another eight to ten hours.` : ""} You sleep above 4,000 m at ${list(f.highNights)}, and ${list(longDays)} ${longDays.length > 1 ? "are" : "is"} also long and steep.`,
    `The climb from Koto to Phu gains almost 1,500 m in three days, so the itinerary takes a short day to Kyang and a full acclimatisation day at Phu${narAcc ? ", with a second at Nar before the pass" : ""} — days that are there for safety, not padding. You should be fit and ideally have trekked above 3,500 m before. No technical skills are needed, but you should be comfortable walking six to eight hours on consecutive days over rough, steep ground. Two to three months of preparation — long hill walks, stairs and a loaded daypack — is ideal, and trekking poles are worth bringing for the long descents.`,
  );

  const checkposts = list(
    [
      "Besisahar",
      "Koto",
      "Manang",
      crosses && "Muktinath",
      has("jomsom") && "Jomsom",
      has("poon-hill") && "Ghorepani",
      has("abc") && "Chhomrong",
      has("mardi") && "Pothana",
    ].filter(Boolean) as string[],
  );
  const permits = p(
    `Nar Phu is a <strong>restricted area</strong>. Entering it needs a special permit, issued through a registered agency to a group of <strong>at least two trekkers</strong> walking with a licensed guide, and it is checked at Koto on the way in. The permit costs ${NAR_PHU_PERMIT_FEE} — the Department of Immigration sets the rate, and we confirm it when you book — and it is included in the price, with the <strong>Annapurna Conservation Area Permit</strong> and the TIMS card. The application needs your passport and Nepal visa, so it is lodged in Kathmandu once you arrive: plan to reach Kathmandu at least two working days before the trek starts.`,
    `Your guide carries the paperwork through the checkposts at ${checkposts}. All transport on the route is included: ${list(f.transport.map(lc))}. The trek begins with an early pickup from your Kathmandu hotel on day 1 and ends on arrival in Pokhara on day ${f.days}; the return to Kathmandu is not part of the package but is offered as an add-on by tourist bus or flight.`,
  );

  const springs = [has("tatopani") && "Tatopani", has("jhinu") && "Jhinu Danda"].filter(Boolean) as string[];
  const packing = p(
    `For ${passes} you need proper cold-weather kit: a <strong>down jacket</strong> rated to around -15°C, a waterproof and windproof shell jacket and trousers, a fleece, thermal base layers, trekking trousers, a warm hat and sun hat, liner and insulated gloves, gaiters and four or five pairs of wool socks. A <strong>sleeping bag rated to -15°C</strong> is essential: the lodges in Nar and Phu are unheated, and you sleep above 4,000 m at ${list(f.highNights)}.`,
    `Bring broken-in waterproof boots, camp shoes, trekking poles, a 30–35 litre daypack, a headlamp for the pre-dawn starts, category 3–4 sunglasses, high-SPF sunscreen and lip balm, a water bottle with purification tablets or a filter, a personal first aid kit with blister care and a quick-dry towel. Charging in Nar and Phu is solar and unreliable, so bring a large power bank.${springs.length ? ` Pack swimwear for the hot springs at ${list(springs)}.` : ""} In November and spring, lightweight microspikes are useful on ${passes}. Your porter carries 10–12 kg of your kit in the duffel bag we provide; the rest can stay at your Kathmandu hotel.`,
  );

  const goodLodges = list(["Manang", "Muktinath", "Kagbeni", "Marpha", "Jomsom", "Tatopani", "Ghorepani", "Ghandruk", "Chhomrong"].filter((n) => f.stays.has(n)));
  const highLodges = ["Yak Kharka", "Thorong Phedi", "Shree Kharka", "Tilicho Base Camp"].filter((n) => f.stays.has(n));
  const simple = list(
    [
      highLodges.length > 0 && `at ${list(highLodges)}`,
      has("mardi") && "on the Mardi Himal ridge",
      has("abc") && "in the sanctuary above Bamboo",
    ].filter(Boolean) as string[],
  );
  const accommodation = p(
    `${f.hotelNights > 1 ? "The first and last nights are" : "The first night is"} in a hotel in Besisahar; after that you stay in <strong>teahouses</strong> — family-run trekking lodges — ${f.restNights ? "every night except the included hotel night in Pokhara" : "every night"}. Inside the Nar Phu valley the lodges are small and basic: twin rooms with heavy blankets, outside toilets and meals by the stove in the family kitchen. At <strong>Nar Phedi</strong> you stay in the guesthouse of the Sartek monastery, where the nuns cook for trekkers. Back on the main trails, lodges are good in ${goodLodges}, many with hot showers and attached bathrooms${simple ? `, and simpler ${simple}` : ""}.`,
    `Breakfast, lunch and dinner are included on the trail. Menus inside the valley are short and built on what the villages grow and carry in — dal bhat, potatoes, Tibetan bread, noodle soup and eggs — and butter tea is offered in every kitchen.${has("abc") ? " Above Chhomrong the sanctuary menus are vegetarian out of respect for local beliefs." : ""} Tap and stream water must be treated — bring purification tablets or a filter, or buy boiled water from the lodges — and there is little bottled water for sale beyond Koto. Snacks, hot showers, Wi-Fi and charging are paid for locally.`,
  );

  return [
    { heading: "Best Time to Trek", content: bestTime },
    { heading: "Trek Difficulty & Fitness", content: difficulty },
    { heading: "Restricted Area Permit, Guide & Transport", content: permits },
    { heading: "Packing List", content: packing },
    { heading: "Accommodation, Food & Drinking Water", content: accommodation },
  ];
}

function narPhuFaqs(f: Facts): Faq[] {
  const { has } = f;
  const crosses = f.passDay > 0;
  const narAcc = f.keys.includes("nar-acc");

  const always: Faq[] = [
    {
      question: "Where does the trek start and finish?",
      answer: `It starts at your hotel in Kathmandu early on day 1, when your guide collects you for the drive to Besisahar, and it finishes on arrival in Pokhara on day ${f.days}. There is no arrival day or Kathmandu hotel in the package, and the restricted-area permit is issued against your passport and Nepal visa once you are in the country, so plan to reach Kathmandu at least two working days before the start — we are happy to book a hotel for you.`,
    },
    {
      question: "Can I do this trek on my own?",
      answer: "Not alone. Nar Phu is a restricted area, and the special permit is only issued to a group of at least two trekkers walking with a licensed guide; the checkpost at Koto enforces it. If you are travelling solo, book one of the fixed departures and we will pair you with another trekker on the same dates, which is how most solo travellers join this trek.",
    },
    {
      question: "How hard is the Kang La?",
      answer: "It is a long, high day rather than a technical one: a start at around 4 a.m., about 1,200 m of steady climbing from Nar to the pass at 5,320 m, then more than 1,600 m of steep, loose descent to Ngawal — eight to nine hours in all. No ropes or crampons are needed in normal autumn conditions, although microspikes help after fresh snow. If snow makes the pass unsafe, the group walks back down the valley to Koto instead and rejoins the circuit there by jeep.",
    },
    {
      question: "Is there enough time to acclimatise?",
      answer: `Yes. The climb from Koto (2,600 m) to Phu (4,080 m) is quick, so the itinerary takes a short day to Kyang, a full acclimatisation day at Phu${narAcc ? " and a second at Nar" : ""}, and sleeps lower at Nar Phedi before climbing to Nar. By the Kang La you have spent ${narAcc ? "four" : "three"} nights above 4,000 m${crosses ? `, which makes the Thorong La${has("tilicho") ? " and Tilicho Lake" : ""} far easier afterwards` : ""}. Your guide checks everyone's oxygen saturation with a pulse oximeter each evening from Meta upward.`,
    },
    {
      question: "Do I need a guide and permits?",
      answer: "Yes. The trek needs the Nar Phu restricted-area permit, the Annapurna Conservation Area Permit (ACAP) and a TIMS card, and since April 2023 every foreign trekker in Nepal's national parks and conservation areas must also walk with a licensed guide. All of them are included: we apply for the permits in Kathmandu, and your guide carries them through the checkposts.",
    },
    {
      question: "How many hours a day will we walk?",
      answer: `There are ${f.walkingDays} walking days, usually ${f.minHours} to ${f.maxHours} hours on foot. The longest ${crosses ? "are the two passes, at eight to ten hours each" : "is the Kang La, at eight to nine hours"}. The drives — ${list(f.transport.map(lc))} — are on rough mountain roads in places, so expect them to take most of a day when they are the only thing on the schedule.`,
    },
    {
      question: "What travel insurance do I need?",
      answer: `Your policy must cover trekking up to at least 5,500 m and emergency helicopter evacuation, because the highest point is the ${crosses ? "Thorong La at 5,416 m" : "Kang La at 5,320 m"}. Please send us the policy details before the trek; your guide carries a copy on the trail.`,
    },
  ];

  const specific: (Faq | false)[] = [
    crosses && {
      question: "How hard is the Thorong La after the Kang La?",
      answer: "Easier than for most people who cross it. You reach Thorong Phedi having slept at Phu and Nar and crossed 5,320 m already, so the climb to 5,416 m — around 1,000 m of ascent, then 1,600 m down to Muktinath, eight to ten hours in all — is a matter of stamina rather than altitude. No ropes or crampons are needed in normal autumn and spring conditions.",
    },
    has("tilicho") && {
      question: "How hard is the Tilicho Lake detour?",
      answer: "The lake day climbs almost 800 m from base camp to 4,919 m and takes around eight hours with the walk back to Shree Kharka. The other demanding section is the scree traverse between Shree Kharka and base camp, which is exposed to rockfall; your guide crosses it early and keeps the group moving. After Nar Phu and the Kang La you arrive well acclimatised for both.",
    },
    has("abc") && FAQ.abcAvalanche,
    has("mardi") &&
      (f.mardiBaseCamp
        ? {
            question: "Do we go all the way to Mardi Himal Base Camp?",
            answer: "Yes. Most Mardi Himal itineraries turn round at the Upper Viewpoint (4,200 m); this one continues along the moraine to Mardi Himal Base Camp at 4,500 m, directly below Mardi Himal and the south-west face of Machhapuchhre. It is a long day of eight to nine hours, made comfortable by the weeks you have already spent at altitude.",
          }
        : FAQ.mardiViewpoint),
    has("poon-hill") && FAQ.poonHill,
    {
      question: "What are the lodges like in Nar and Phu?",
      answer: "Simple. They are family homes with a few guest rooms: twin beds with heavy blankets, an outside toilet, no heating and usually no shower, and meals eaten by the stove in the family kitchen. At Nar Phedi you sleep in the guesthouse of the Sartek monastery, where the nuns cook for trekkers. It is basic and warm-hearted, and for many people the best part of the trek.",
    },
    {
      question: "What is there to see in Phu?",
      answer: "Phu is a fortified Tibetan village of stone houses stacked up a hillside beneath the ruins of an old fort, where families still herd yaks and dry barley on their roofs. The Tashi Lhakhang Gompa stands on the hill above the village, and the acclimatisation day gives time to visit it, walk up the valley towards Himlung Himal, or simply watch the village at work.",
    },
    f.keys.includes("manang-besisahar") && {
      question: "How do we get back from Manang?",
      answer: "By jeep. A four-wheel-drive jeep takes you down the Marsyangdi valley from Manang to Besisahar in seven to eight hours, with a night in a hotel there, and the next morning a shorter drive brings you to Pokhara around lunchtime. If you would rather carry on over the Thorong La to Muktinath, our longer Nar Phu treks do exactly that.",
    },
  ];

  const fallback: Faq[] = [
    {
      question: "What happens if someone gets altitude sickness?",
      answer: "Your guide checks oxygen saturation and symptoms every evening from Meta upward. Mild symptoms mean resting or going no higher; anything worse means descending at once, which inside the valley means walking back down towards Koto. Helicopter evacuation is available in an emergency, which is why your insurance must cover it.",
    },
    {
      question: "What should I do with luggage I don't need on the trek?",
      answer: "Leave it at your Kathmandu hotel — almost all of them store bags free of charge. Because the trek ends in Pokhara, you can collect it on your way home, or ask us about sending it ahead to Pokhara by bus so it is waiting for you.",
    },
    FAQ.charging,
  ];

  const picked = specific.filter((x): x is Faq => !!x).slice(0, 3);
  return [...always, ...picked, ...fallback].slice(0, 10);
}

function narPhuInclusions(f: Facts): string {
  const nights = f.days - 1;
  const teahouse = nights - f.hotelNights - f.restNights;
  const transport = list(f.transport.map((t, i) => (i === 0 ? t : lc(t))));
  return labelled([
    ["Transport", `${transport}, as per the itinerary.`],
    [
      "Accommodation",
      `${nights} nights on the trek: ${list([
        `${word(f.hotelNights)} hotel night${f.hotelNights > 1 ? "s" : ""} in Besisahar`,
        `${teahouse} nights in teahouse lodges and village guesthouses, including the monastery guesthouse at Nar Phedi`,
        ...(f.restNights ? [`${word(f.restNights)} night${f.restNights > 1 ? "s" : ""} in a Pokhara hotel with breakfast between sections`] : []),
      ])}.`,
    ],
    ["Meals", "Breakfast, lunch and dinner throughout the trek, from lunch on day 1 to lunch on the final day."],
    ["Documents", "Nar Phu Restricted Area Permit, Annapurna Conservation Area Permit (ACAP), TIMS card, official paperwork, service charges and government taxes."],
    ["Experienced Guide", "A government-licensed, English-speaking trekking guide for the whole trek, with their wages, meals, accommodation and insurance."],
    ["Porters", "One porter for every two trekkers to carry your main luggage, with their wages, meals, accommodation and insurance."],
    ["Duffel Bag", "Big Sky Treks duffel bag for the porter to carry. Leave suitcases and anything you don't need at your Kathmandu hotel."],
    ["Trekking Map", "A detailed route map for the group leader."],
    ["Health & Safety", "First aid kit and pulse oximeter carried by the guide, with daily oxygen checks from Meta upward."],
    ["Gift and Souvenir", "A special gift from Big Sky Treks to remember your journey through the Annapurnas."],
  ]);
}

function narPhuExclusions(f: Facts): string {
  const springs = f.has("tatopani") || f.has("jhinu");
  return labelled([
    ["Flight Ticket", "International flights and airport taxes."],
    ["Nepal Visa", "Obtainable on arrival at Tribhuvan International Airport."],
    [
      "Kathmandu & Pokhara Hotels",
      `Accommodation and meals in Kathmandu before the trek — including the days while the restricted-area permit is issued — and in Pokhara after it ends, and airport transfers. The package runs from the morning pickup in Kathmandu on day 1 to arrival in Pokhara on day ${f.days}.`,
    ],
    ["Return to Kathmandu", "Bus or flight from Pokhara to Kathmandu after the trek (available as an add-on)."],
    ...(f.restNights ? ([["City Meals", "Lunch and dinner on the hotel night in Pokhara between sections."]] as [string, string][]) : []),
    ["Personal Expenses", `Snacks, bottled water, drinks, hot showers, Wi-Fi, battery charging, laundry${springs ? " and hot spring entry fees" : ""}.`],
    ["Travel Insurance", "Must cover trekking to 5,500 m and emergency helicopter evacuation."],
    ["Trekking Equipment", "Personal gear and clothing. Sleeping bags and down jackets can be hired in Kathmandu."],
    ["Tips & Gifts", "Gratuities for guides, porters and drivers are expected in Nepalese trekking culture."],
    [
      "Unforeseen Costs",
      `Extra nights, transport or flights caused by snow on ${f.passDay > 0 ? "the Kang La or the Thorong La" : "the Kang La"}, landslides, road closures, flight cancellations or illness.`,
    ],
  ]);
}

function narPhuSectionData(def: TrekDef, f: Facts) {
  const crosses = f.passDay > 0;
  const extras = narPhuExtras(f);
  const route = `into the restricted Nar Phu valley and over the Kang La${crosses ? " and the Thorong La" : " to Manang"}${extras.length ? `, with ${list(extras)} after the passes` : ""}`;
  return {
    itinerary: {
      heading: "Itinerary",
      description: `Day by day from the drive out of Kathmandu on day 1 to arrival in Pokhara on day ${f.days}, with the elevation and accommodation of every overnight stop — ${route}.`,
    },
    inEx: {
      heading: "Inclusions & Exclusions",
      description: "Transport on the route, teahouse accommodation, all trekking meals, the Nar Phu restricted-area permit and the other permits, a licensed guide and porters are included. Kathmandu and end-of-trek Pokhara hotels, international flights, insurance and the return to Kathmandu are not.",
    },
    pricing: {
      heading: "Pricing",
      description: "Per-person pricing by group size for the services listed in the inclusions, with no hidden charges. Nar Phu permits are only issued to groups of two or more.",
    },
    addons: { heading: "Add-ons", description: "Optional extras you can add to this trek at an additional cost." },
    faqs: {
      heading: "Frequently Asked Questions",
      description: `Quick answers to common questions about the ${def.title}.`,
    },
    gallery: {
      heading: "Gallery",
      description: `Photos from Big Sky Treks departures in the Manang valley${crosses ? ", on the Thorong La" : ""}${extras.length ? ` and at ${list(extras)}` : ""}.`,
    },
    map: {
      heading: "Route Map",
      description: "Every overnight stop from Kathmandu to Pokhara, pinned at its exact location — Meta, Kyang, Phu, Nar Phedi and Nar inside the restricted valley included. Tap a marker for the place and where you stay.",
    },
    fixedDepartures: {
      heading: "Fix Departure",
      description: "This trek runs every week on the selected day, and the fixed departures are the easiest way for solo travellers to meet the two-trekker minimum. Choose custom dates for one-off departures.",
    },
  };
}

function narPhuMeta(def: TrekDef, f: Facts) {
  const crosses = f.passDay > 0;
  const extras = narPhuExtras(f);
  const title = def.title.length <= 44 ? `${def.title} – Kathmandu to Pokhara` : def.title;
  const over = crosses ? "over the Kang La and Thorong La" : "over the Kang La (5,320 m) to Manang";
  const withExtras = extras.length ? `, with ${list(extras)}` : "";
  let description = `${f.days}-day trek from Kathmandu into the restricted Nar Phu valley, ${over}${withExtras}. Teahouses, guide, porters and permits included.`;
  if (description.length > 160) description = `${f.days}-day trek from Kathmandu into the restricted Nar Phu valley, ${over}${withExtras}.`;
  if (description.length > 160) description = `${f.days}-day Nar Phu Valley trek ${over}${withExtras}.`;
  return {
    title,
    description,
    keywords: [
      def.title,
      "Nar Phu Valley Trek",
      `${f.days} day Nar Phu trek`,
      "Kang La Pass trek",
      "Nar Phu restricted area permit",
      ...(crosses ? ["Nar Phu and Annapurna Circuit", "Thorong La Pass trek"] : ["Nar Phu and Manang trek"]),
      ...extras.map((s) => `Nar Phu and ${s}`),
      "Annapurna trekking package",
    ].join(", "),
    tags: ["Nar Phu Valley", "Annapurna Region", "Restricted Area", "Kang La", ...(crosses ? ["Thorong La"] : ["Manang"]), ...extras, GROUP_LABEL[def.group], "Nepal Trekking"].join(", "),
  };
}

/** Big Sky Treks has no photos of Nar or Phu yet: Manang and the circuit stand in, then each area after the pass. */
function narPhuGallery(f: Facts): string[] {
  const { has } = f;
  const crosses = f.passDay > 0;
  const extras = narPhuExtras(f).length;
  const per = extras >= 3 ? 2 : extras === 2 ? 3 : 4;
  const pick = (on: boolean, ids: string[]) => (on ? ids.slice(0, per) : []);
  return [
    ...new Set([
      PHOTO.pisangView.id,
      PHOTO.manangPanorama.id,
      PHOTO.braga.id,
      PHOTO.manangSunset.id,
      ...(extras ? [] : [PHOTO.pisangVillage.id, PHOTO.gangapurnaLake.id, PHOTO.manangVillage.id]),
      ...(crosses
        ? [PHOTO.thorongLaGroup.id, PHOTO.muktinathTemple.id, ...(extras ? [] : [PHOTO.thorongLaSnow.id, PHOTO.muktinathSpouts.id])]
        : [PHOTO.gangapurnaGlacier.id, PHOTO.chame.id]),
      ...(has("kagbeni") ? [PHOTO.kagbeni.id] : []),
      ...(has("marpha") ? [PHOTO.marpha.id] : has("jomsom") ? [PHOTO.jomsom.id] : []),
      ...(has("tatopani") ? [PHOTO.kaliGandakiGorge.id] : []),
      ...pick(has("tilicho"), [SITE_PHOTO.tilichoFrozen, SITE_PHOTO.tilichoCairn, SITE_PHOTO.tilichoShore, SITE_PHOTO.tilichoTrail]),
      ...pick(has("poon-hill"), [PHOTO.poonHillFlags.id, PHOTO.poonHillTower.id, PHOTO.ghorepaniNight.id, PHOTO.tadapaniPanorama.id]),
      ...(has("ghandruk") ? [PHOTO.ghandrukNight.id] : []),
      ...pick(has("abc"), [PHOTO.abcSunrise.id, PHOTO.mbc.id, PHOTO.fishtailSunset.id, PHOTO.chhomrong.id]),
      ...pick(has("mardi"), [PHOTO.mardiFishtail.id, PHOTO.mardiSunrise.id, PHOTO.mardiTeaHouse.id, PHOTO.mardiSunset.id]),
    ]),
  ];
}
