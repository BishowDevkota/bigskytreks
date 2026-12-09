/**
 * Jeep Tour in Nepal: Muktinath, Upper Mustang, Lower Mustang, Manang,
 * Rara Lake and Ghandruk, each from Pokhara and from Kathmandu, plus Rara via
 * Guthichaur, titled as the user listed them. The un-suffixed lines in the
 * list ("Upper Mustang Jeep Tour", "Rara Lake Jeep Tour" …) are read as
 * group headings, like "Kathmandu Pokhara tour" above them, not as pages.
 *
 * From Kathmandu the Kali Gandaki tours add a drive to Pokhara at each end,
 * Manang drives straight to Besisahar, and Rara flies to Nepalgunj, which
 * saves four days on the plains.
 */
import { build, type Region, type Spec } from "./build";
import {
  besisaharToChame,
  besisaharToKathmandu,
  besisaharToPokhara,
  butwalToPokhara,
  butwalToSurkhet,
  chameToManang,
  finalDay,
  flyNepalgunjToSurkhet,
  ghandrukToPokhara,
  guthichaurToRara,
  jomsomToPokhara,
  jumlaToGuthichaur,
  jumlaToSurkhet,
  kagbeniMuktinathJomsom,
  kagbeniMuktinathMarpha,
  kagbeniToLoManthang,
  ktmToBesisahar,
  ktmToPokharaJeep,
  loManthangExplore,
  loManthangToRanipauwa,
  manangExplore,
  manangToBesisahar,
  manmaToRara,
  manmaToSurkhet,
  marphaToKagbeni,
  marphaToPokhara,
  pokharaToButwal,
  pokharaToChame,
  pokharaToGhandruk,
  pokharaToKtmJeep,
  pokharaToTatopani,
  ranipauwaToTatopani,
  raraExplore,
  raraToJumla,
  raraToManma,
  surkhetToButwal,
  surkhetToJumla,
  surkhetToKathmandu,
  surkhetToManma,
  tatopaniToKagbeni,
  tatopaniToMarpha,
  tatopaniToPokhara,
} from "./days-jeep";
import { JEEP_DAY, KATHMANDU, POKHARA } from "./places";
import type { Seg } from "./types";

export const JEEP_REGION: Region = { name: "Jeep Tour in Nepal", slug: "jeep-tour-in-nepal" };

type From = "pokhara" | "kathmandu";
const START = { pokhara: POKHARA, kathmandu: KATHMANDU };
const CITY = { pokhara: "Pokhara", kathmandu: "Kathmandu" };
const M = JEEP_DAY.mustang;

/** Kali Gandaki tours: Pokhara version as given, Kathmandu version with the drive to and from Pokhara. */
function viaPokhara(core: Seg[], from: From, rate = M): Seg[] {
  if (from === "pokhara") return [...core.slice(0, -1), finalDay(core.at(-1)!)];
  return [ktmToPokharaJeep(rate), ...core, pokharaToKtmJeep(rate)];
}

function jeepSpec(s: Omit<Spec, "kind" | "region" | "maxGroupSize"> & { from: From }): Spec {
  // The Kali Gandaki and Ghandruk routes are written from Pokhara; from Kathmandu they start there.
  const route = s.from === "kathmandu" && s.route.startsWith("Pokhara") ? `Kathmandu, ${s.route}` : s.route;
  return { kind: "jeep", region: JEEP_REGION, maxGroupSize: 18, ...s, route };
}

const FROM_KTM_NOTE: Record<From, string> = {
  pokhara: "",
  kathmandu: " From Kathmandu it adds the drive to Pokhara on the Prithvi Highway at the start and back at the end, in the same jeep.",
};

const JEEP_TAIL =
  "You travel in a private 4WD jeep with an experienced driver and a licensed guide, reserved for your party, and stay in simple, friendly lodges with all meals included.";

// ── 1. Muktinath ────────────────────────────────────────────────────────────

const MUKTINATH_CORE = [pokharaToTatopani, tatopaniToKagbeni, kagbeniMuktinathMarpha, marphaToPokhara];

const muktinath = (from: From) => {
  const title = `Muktinath Jeep Tour from ${CITY[from]}`;
  const segs = viaPokhara(MUKTINATH_CORE, from);
  return build(
    jeepSpec({
      from,
      title,
      start: START[from],
      startEnd: `${CITY[from]}, at your hotel`,
      segs,
      difficulty: "moderate",
      overview: [
        `The <strong>${title}</strong> takes you by road up the Kali Gandaki, the deepest gorge on earth, to the temple of <strong>Muktinath</strong> at 3,800 m, sacred to Hindus and Buddhists alike. On the way up you soak in the hot springs at <strong>Tatopani</strong>, pass between Dhaulagiri and Annapurna I and spend a night in the medieval village of <strong>Kagbeni</strong>; after darshan at the temple you sleep lower down in <strong>Marpha</strong>, the whitewashed village of apples, before the drive back to Pokhara.${FROM_KTM_NOTE[from]}`,
        `It is the easiest way to reach Muktinath without trekking or relying on the weather-dependent flights to Jomsom, and the nights are planned to keep you below 3,000 m while you sleep. ${JEEP_TAIL}`,
      ],
      hero: from === "pokhara" ? "muktinathView" : "kagbeni",
      gallery: ["muktinathView", "kagbeni", "kaliGandakiGorge", "marpha", "tatopani", "kagbeniFields", "jomsom", "kalopani"],
      departure: from === "pokhara" ? "monday" : "saturday",
      bestTime: "Mar-Nov",
      route: "Pokhara, Beni, Tatopani, Kalopani, Marpha, Jomsom, Kagbeni and Muktinath",
      sections: [
        {
          heading: "The Road to Muktinath",
          paras: [
            "From Pokhara the paved Baglung highway runs west to Beni, where the road up the Kali Gandaki begins. Beyond Beni it is gravel and dirt most of the way, climbing from 830 m to 2,800 m in about 80 km, through the subtropical forest of the lower gorge, the pine woods around Ghasa and Kalopani, and into the dry, windswept valley of Mustang above Tukuche, where the mountains close in on both sides.",
            "The drive up takes two days with a night at Tatopani, the return a single long day. Your driver knows every bend, and stops are as frequent as you like, for photos, tea, the Rupse waterfall and the villages along the way.",
          ],
        },
        {
          heading: "Permits and Altitude",
          paras: [
            "Muktinath lies in the Annapurna Conservation Area, so you need the ACAP permit, which we arrange and include; no restricted-area permit is needed for Lower Mustang. Bring a copy of your passport and two photos.",
            "The temple is at 3,800 m, high enough for anyone to feel the altitude. The tour visits it in the morning and sleeps lower, in Kagbeni (2,810 m) the night before and Marpha (2,670 m) the night after. Walk slowly up the path from Ranipauwa, drink plenty, and tell your guide if you have a headache or feel unwell.",
          ],
        },
      ],
      similar: [from === "pokhara" ? "muktinath-jeep-tour-from-kathmandu" : "muktinath-jeep-tour-from-pokhara", "lower-mustang-jeep-tour-from-pokhara", "upper-mustang-jeep-tour-from-pokhara", "hindu-pilgrim-tour", "jomsom-muktinath-trek"],
      meta: {
        description: `Muktinath jeep tour from ${CITY[from]}: ${segs.length} days by private 4WD up the Kali Gandaki, with Tatopani hot springs, Kagbeni, Muktinath darshan and Marpha.`,
        keywords: [`Muktinath jeep tour from ${CITY[from]}`, "Muktinath tour by jeep", "Muktinath darshan by road", "Kali Gandaki jeep tour", "Pokhara to Muktinath by jeep", "Muktinath yatra"],
        tags: ["Jeep Tour", "Muktinath", "Mustang", "Pilgrimage", `From ${CITY[from]}`],
      },
    }),
  );
};

// ── 2. Upper Mustang ────────────────────────────────────────────────────────

const UPPER_CORE = [pokharaToTatopani, tatopaniToKagbeni, kagbeniToLoManthang, loManthangExplore, loManthangToRanipauwa, ranipauwaToTatopani, tatopaniToPokhara];

const upperMustang = (from: From) => {
  const title = `Upper Mustang Jeep Tour from ${CITY[from]}`;
  const segs = viaPokhara(UPPER_CORE, from);
  return build(
    jeepSpec({
      from,
      title,
      start: START[from],
      startEnd: `${CITY[from]}, at your hotel`,
      segs,
      difficulty: "moderate",
      overview: [
        `The <strong>${title}</strong> drives into the old kingdom of Lo, the restricted region of <strong>Upper Mustang</strong>, closed to outsiders until 1992: a high, dry land of red cliffs, cave dwellings and whitewashed villages in the rain shadow of the Himalaya. After the hot springs at Tatopani and a night in Kagbeni, you cross the passes past Ghami's great mani wall to the walled city of <strong>Lo Manthang</strong> for two nights, with its fifteenth-century monasteries, its palace and the cave dwellings of Chhoser.${FROM_KTM_NOTE[from]}`,
        `On the way back you stop at <strong>Muktinath</strong> for the evening at the temple sacred to Hindus and Buddhists, and soak again in Tatopani's hot springs before the drive to Pokhara. The road does what took trekkers two weeks, but it is long and rough, and Lo Manthang is at 3,840 m. ${JEEP_TAIL}`,
      ],
      hero: from === "pokhara" ? "mustangVillage" : "kaliGandakiBed",
      gallery: ["mustangVillage", "kagbeni", "kaliGandakiBed", "muktinathView", "mustangRoad", "kagbeniFields", "kaliGandakiGorge", "tatopani"],
      captions: {
        mustangVillage: "Flat-roofed stone houses below the snow peaks, typical of the villages of Mustang.",
      },
      departure: from === "pokhara" ? "wednesday" : "friday",
      bestTime: "Mar-Nov",
      route: "Pokhara, Tatopani, Kagbeni, Chele, Ghami, Lo Manthang, Chhoser, Muktinath and back",
      sections: [
        {
          heading: "The Road to Lo Manthang",
          paras: [
            "Above Kagbeni the road follows the Kali Gandaki north through Tangbe and Chhusang, where cave dwellings honeycomb the cliffs, then climbs away from the river over a series of passes, most of them above 3,500 m, to Syangboche, Ghami and Tsarang before the last pass above Lo Manthang. It is gravel and dirt all the way, about 85 km and six to seven hours from Kagbeni, and dusty in the dry months.",
            "Two nights in Lo Manthang leave a full day for the walled city and the caves of Chhoser to the north. On the way back the tour spends the night at Ranipauwa, below the Muktinath temple, so you see the temple in the quiet of the evening and again at dawn.",
          ],
        },
        {
          heading: "Permits and Altitude",
          paras: [
            "Upper Mustang is a restricted area. A Cabinet decision announced in November 2025 replaced the old fee of US$500 for the first ten days with a flat US$50 a day for the days you spend there; this tour spends three. The permit is issued only through a registered agency, you must travel with a licensed guide, and the Annapurna Conservation Area permit is needed too. We arrange and include both; bring a copy of your passport and four photos.",
            "Lo Manthang is at 3,840 m and the passes on the way are higher. The tour climbs over two days to Kagbeni (2,810 m) before going up, and the two nights in Lo Manthang help you acclimatise. Walk slowly, drink plenty, avoid alcohol for the first nights up high and tell your guide at once if you feel unwell.",
          ],
        },
      ],
      similar: [from === "pokhara" ? "upper-mustang-jeep-tour-from-kathmandu" : "upper-mustang-jeep-tour-from-pokhara", "lower-mustang-jeep-tour-from-pokhara", "muktinath-jeep-tour-from-pokhara", "mustang-and-damodar-kunda-trek"],
      meta: {
        description: `Upper Mustang jeep tour from ${CITY[from]}: ${segs.length} days by private 4WD to Lo Manthang, with the Chhoser caves, Muktinath and Tatopani hot springs.`,
        keywords: [`Upper Mustang jeep tour from ${CITY[from]}`, "Lo Manthang by jeep", "Upper Mustang tour by road", "Upper Mustang permit", "Mustang jeep safari", "Lo Manthang tour"],
        tags: ["Jeep Tour", "Upper Mustang", "Lo Manthang", "Restricted Area", `From ${CITY[from]}`],
      },
    }),
  );
};

// ── 3. Lower Mustang ────────────────────────────────────────────────────────

const LOWER_CORE = [pokharaToTatopani, tatopaniToMarpha, marphaToKagbeni, kagbeniMuktinathJomsom, jomsomToPokhara];

const lowerMustang = (from: From) => {
  const title = `Lower Mustang Jeep Tour from ${CITY[from]}`;
  const segs = viaPokhara(LOWER_CORE, from);
  return build(
    jeepSpec({
      from,
      title,
      start: START[from],
      startEnd: `${CITY[from]}, at your hotel`,
      segs,
      difficulty: "moderate",
      overview: [
        `The <strong>${title}</strong> explores the villages of <strong>Lower Mustang</strong>, the Thakali and Tibetan Buddhist valley of the Kali Gandaki between the Annapurnas and Dhaulagiri, at an unhurried pace. You soak in the hot springs at <strong>Tatopani</strong>, spend a night among the whitewashed houses and apple orchards of <strong>Marpha</strong>, walk to the sacred <strong>Dhumba Lake</strong> beneath Nilgiri, sleep in the medieval village of <strong>Kagbeni</strong> and visit the temple of <strong>Muktinath</strong> and the old village of Jharkot.${FROM_KTM_NOTE[from]}`,
        `It is a slower, fuller version of the Muktinath trip, with time in each village rather than just the road between them, and no restricted-area permit is needed. ${JEEP_TAIL}`,
      ],
      hero: from === "pokhara" ? "marpha" : "jomsom",
      gallery: ["marpha", "jomsom", "kagbeni", "muktinathView", "kalopani", "kagbeniFields", "tatopani", "kaliGandakiBed"],
      departure: from === "pokhara" ? "thursday" : "sunday",
      bestTime: "Mar-Nov",
      route: "Pokhara, Tatopani, Kalopani, Tukuche, Marpha, Jomsom, Thini, Dhumba Lake, Kagbeni, Muktinath and Jharkot",
      sections: [
        {
          heading: "The Villages of Lower Mustang",
          paras: [
            "Lower Mustang is the land of the <strong>Thakali</strong>, traders who grew rich on the salt route between Tibet and India and built the grand stone houses of Tukuche and Marpha. Above them, Kagbeni, Jharkot and the villages around Muktinath are Tibetan Buddhist, with mud-brick houses, chortens and monasteries of the Sakya school.",
            "Each day is short enough to leave time in the villages: Tukuche's merchant houses and Marpha's monastery and apple distillery, the Mustang Eco Museum in Jomsom, the old village of Thini and Dhumba Lake, the tunnels and monastery of Kagbeni, and Jharkot's fort and centre of traditional Tibetan medicine.",
          ],
        },
        {
          heading: "Permits and Altitude",
          paras: [
            "Lower Mustang lies in the Annapurna Conservation Area, so you need the ACAP permit, which we arrange and include; no restricted-area permit is needed south of Kagbeni and Muktinath.",
            "The nights are all below 3,000 m, and Muktinath, at 3,800 m, is visited in the morning. Walk slowly up the path from Ranipauwa, drink plenty, and tell your guide if you feel unwell.",
          ],
        },
      ],
      similar: [from === "pokhara" ? "lower-mustang-jeep-tour-from-kathmandu" : "lower-mustang-jeep-tour-from-pokhara", "muktinath-jeep-tour-from-pokhara", "upper-mustang-jeep-tour-from-pokhara", "jomsom-muktinath-trek"],
      meta: {
        description: `Lower Mustang jeep tour from ${CITY[from]}: ${segs.length} days by private 4WD to Tatopani, Marpha, Dhumba Lake, Kagbeni and Muktinath, with lodges and meals.`,
        keywords: [`Lower Mustang jeep tour from ${CITY[from]}`, "Lower Mustang tour by jeep", "Marpha and Kagbeni tour", "Jomsom jeep tour", "Muktinath by road", "Mustang road trip"],
        tags: ["Jeep Tour", "Lower Mustang", "Marpha", "Kagbeni", `From ${CITY[from]}`],
      },
    }),
  );
};

// ── 4. Manang ───────────────────────────────────────────────────────────────

const manang = (from: From) => {
  const title = `Manang Jeep Tour from ${CITY[from]}`;
  const segs =
    from === "pokhara"
      ? [pokharaToChame, chameToManang, manangExplore, manangToBesisahar, finalDay(besisaharToPokhara)]
      : [ktmToBesisahar, besisaharToChame, chameToManang, manangExplore, manangToBesisahar, finalDay(besisaharToKathmandu)];
  return build(
    jeepSpec({
      from,
      title,
      start: START[from],
      startEnd: `${CITY[from]}, at your hotel`,
      segs,
      difficulty: "moderate",
      overview: [
        `The <strong>${title}</strong> follows the Annapurna Circuit by road up the gorge of the Marsyangdi to <strong>Manang</strong>, the high, dry valley behind the Annapurnas, at 3,540 m. ${from === "pokhara" ? "A long first day takes you from Pokhara past Besisahar, Tal and Dharapani to Chame" : "You drive from Kathmandu to Besisahar, where the mountain road begins, and on up the gorge past Tal and Dharapani to Chame"}, and the next morning past the great rock face of Paungda Danda, Pisang and the cliff monastery of Braga to Manang, where you spend two nights facing the glacier of Gangapurna.`,
        `The day in Manang is for Gangapurna Lake, Praken Gompa and the Himalayan Rescue Association's talk on altitude, before the long drive back down the valley. It shows you the landscapes of the Annapurna Circuit without the trek, but Manang is high, and the road below Chame is narrow and rough. ${JEEP_TAIL}`,
      ],
      hero: from === "pokhara" ? "manangVillage" : "pisangView",
      gallery: ["manangVillage", "pisangView", "gangapurnaLake", "manangPanorama", "braga", "manangSunset"],
      departure: from === "pokhara" ? "tuesday" : "monday",
      bestTime: "Mar-May, Sep-Nov",
      route: `${from === "pokhara" ? "Pokhara" : "Kathmandu"}, Besisahar, Tal, Dharapani, Chame, Pisang, Braga and Manang`,
      sections: [
        {
          heading: "The Road to Manang",
          paras: [
            "The road leaves the tarmac at Besisahar and climbs the gorge of the Marsyangdi for about 90 km to Manang, cut into the cliffs above the river for much of the way. Below Chame it is narrow and rough, with waterfalls pouring down the rock; above Chame it opens into the wide upper valley, the landscape changing from pine forest to the dry, Tibetan-style villages of Pisang, Braga and Manang.",
            "Jeeps run up the road all year, but landslides can close it in the monsoon and snow in winter. Your driver and guide check the road every morning and change the plan if they need to.",
          ],
        },
        {
          heading: "Permits and Altitude",
          paras: [
            "Manang lies in the Annapurna Conservation Area, so you need the ACAP permit, which we arrange and include. No restricted-area permit is needed unless you add the Nar Phu valley.",
            "Manang is at 3,540 m, and the tour spends two nights there after a night at Chame (2,670 m). The short drive up from Chame and the rest day help you acclimatise; walk slowly, drink plenty, avoid alcohol and tell your guide at once if you have a headache or feel unwell. If you have a heart or lung condition, ask your doctor before booking.",
          ],
        },
      ],
      similar: [from === "pokhara" ? "manang-jeep-tour-from-kathmandu" : "manang-jeep-tour-from-pokhara", "upper-mustang-jeep-tour-from-pokhara", "muktinath-jeep-tour-from-pokhara", "tilicho-lake-annapurna-circuit-and-muktinath-trek-11-days"],
      meta: {
        description: `Manang jeep tour from ${CITY[from]}: ${segs.length} days by private 4WD up the Marsyangdi to Chame, Pisang and Manang, with Gangapurna Lake and Praken Gompa.`,
        keywords: [`Manang jeep tour from ${CITY[from]}`, "Manang tour by jeep", "Annapurna Circuit by jeep", "Besisahar to Manang jeep", "Gangapurna Lake", "Manang road trip"],
        tags: ["Jeep Tour", "Manang", "Annapurna Circuit", `From ${CITY[from]}`],
      },
    }),
  );
};

// ── 5. Rara Lake ────────────────────────────────────────────────────────────

const RARA_GALLERY = ["lakeReflection", "terraces", "herdersHuts", "hillTrail", "flagsHillside", "stoneHouses"] as const;
const RARA_CAPTIONS = {
  lakeReflection: "Snow peaks mirrored in the still water of a high Himalayan lake, as Rara reflects the peaks of Mugu on a calm morning.",
  terraces: "Terraced fields and farmhouses on the hillsides of Karnali.",
  herdersHuts: "Herders' huts on a high ridge, like the summer camps of the shepherds of Jumla.",
  hillTrail: "A walker on a hillside trail above a deep valley, with the snow peaks beyond.",
  flagsHillside: "Prayer flags strung across a hillside below the snow peaks, as on the passes of Mugu.",
  stoneHouses: "Stone houses with slate roofs in a hill village of western Nepal.",
};

const rara = (from: From, guthichaur: boolean) => {
  const title = `Rara Lake Jeep Tour from ${CITY[from]}${guthichaur ? " via Guthichaur" : ""}`;
  const out: Seg[] = from === "pokhara" ? [pokharaToButwal, butwalToSurkhet] : [flyNepalgunjToSurkhet];
  const middle: Seg[] = guthichaur
    ? [surkhetToJumla, jumlaToGuthichaur, guthichaurToRara, raraExplore, raraToManma, manmaToSurkhet]
    : [surkhetToManma, manmaToRara, raraExplore, raraToJumla, jumlaToSurkhet];
  const back: Seg[] = from === "pokhara" ? [surkhetToButwal, butwalToPokhara] : [surkhetToKathmandu];
  const segs = [...out, ...middle, ...back];
  return build(
    jeepSpec({
      from,
      title,
      start: START[from],
      startEnd: from === "pokhara" ? "Pokhara, at your hotel" : "Kathmandu (domestic airport)",
      segs,
      difficulty: "moderate",
      overview: [
        `The <strong>${title}</strong> crosses the remote hills of Karnali by road to <strong>Rara Lake</strong>, the largest lake in Nepal, a sheet of deep blue water ringed by pine and juniper forest and snow peaks in one of the country's least visited national parks. ${from === "pokhara" ? "From Pokhara you drive south through Tansen to Butwal and west across the Terai to Surkhet" : "You fly from Kathmandu to Nepalgunj and drive north to Surkhet"}, where the <strong>Karnali Highway</strong> climbs into the mountains along the gorge of Nepal's longest river.`,
        guthichaur
          ? `This version goes out by way of <strong>Jumla</strong>, the old Khasa Malla capital, and a night on the high summer meadows of <strong>Guthichaur</strong> among the herders' camps, then on over the Ghurchi Lagna pass to the lake for two nights, with a sunrise from Murma Top and a boat on the water, and back by way of Manma. The roads are long and rough and the lodges simple, but few places in Nepal feel so far from the crowds. ${JEEP_TAIL}`
          : `You spend two nights at the lake, with a sunrise from Murma Top and a boat on the water, and come back by way of <strong>Jumla</strong>, the old Khasa Malla capital, with its Chandannath temple and fields of red rice. The roads are long and rough and the lodges simple, but few places in Nepal feel so far from the crowds. ${JEEP_TAIL}`,
      ],
      hero: guthichaur ? "herdersHuts" : "lakeReflection",
      gallery: [...RARA_GALLERY],
      captions: RARA_CAPTIONS,
      departure: ({ "pokhara-false": "saturday", "pokhara-true": "thursday", "kathmandu-false": "sunday", "kathmandu-true": "tuesday" } as const)[`${from}-${guthichaur}`],
      bestTime: "Apr-Jun, Sep-Nov",
      route: `${from === "pokhara" ? "Pokhara, Butwal" : "Kathmandu, Nepalgunj"}, Surkhet, ${guthichaur ? "Jumla, Guthichaur, Rara Lake and Manma" : "Manma, Rara Lake and Jumla"}`,
      sections: [
        {
          heading: "The Road to Rara",
          paras: [
            "The <strong>Karnali Highway</strong> runs north from Surkhet over forested ridges and up the gorge of the Karnali to Manma and Nagma, where one branch heads east to Jumla and the other climbs north over the <strong>Ghurchi Lagna</strong> pass to Gamgadhi, the headquarters of Mugu, and Rara National Park. It is paved in parts and rough in others, and landslides are common after rain; drive times are a guide, and your driver and guide decide the pace on the day.",
            from === "pokhara"
              ? "From Pokhara the trip begins and ends with two days on the plains, by way of Tansen and Butwal, the East–West Highway and Surkhet. If you would rather save those days, we can fly you from Pokhara or Kathmandu to Nepalgunj instead; ask us when you book."
              : "From Kathmandu the trip flies to Nepalgunj and back, which saves four long days of driving across the plains. If you would rather go overland the whole way, we can add the drive by way of Butwal; ask us when you book.",
          ],
        },
        {
          heading: "Permits, Lodges and Altitude",
          paras: [
            "You need the Rara National Park entry permit, NPR 3,000 for foreign visitors plus VAT, which we include. No other permit is needed. Lodges at the lake and the hotels in Manma, Jumla and Surkhet are simple, with blankets and basic bathrooms; bring a sleeping bag liner, a head torch and warm clothes, as nights at the lake are cold for most of the year.",
            `The lake is at 2,990 m${guthichaur ? " and Guthichaur at 2,780 m" : ""}, high enough to feel the altitude but not usually a problem; walk slowly on the climb to Murma Top, at about 3,700 m. Carry enough cash in Nepali rupees for the whole trip, as there are few ATMs beyond Surkhet.`,
          ],
        },
      ],
      faqs: guthichaur
        ? []
        : [
            {
              question: "Can we add Guthichaur?",
              answer:
                "Yes. The Rara Lake Jeep Tour via Guthichaur goes out by way of Jumla and a night on the herders' meadows of Guthichaur, which adds a day. See the related tours below.",
            },
          ],
      similar: [
        ...(["pokhara", "kathmandu"] as From[]).flatMap((f) => [false, true].map((g) => `rara-lake-jeep-tour-from-${f}${g ? "-via-guthichaur" : ""}`)),
        "rara-lake-tour-from-kathmandu",
        "rara-and-guthichaur-tour",
      ],
      meta: {
        description: `Rara Lake jeep tour from ${CITY[from]}${guthichaur ? " via Guthichaur" : ""}: ${segs.length} days on the Karnali Highway to Nepal's largest lake${guthichaur ? ", with a night on the Guthichaur meadows" : " and Jumla"}.`,
        keywords: [`Rara Lake jeep tour from ${CITY[from]}${guthichaur ? " via Guthichaur" : ""}`, "Rara Lake by jeep", "Rara Lake tour by road", "Karnali Highway jeep tour", ...(guthichaur ? ["Guthichaur", "Gothichaur Jumla"] : ["Jumla tour"]), "Rara National Park"],
        tags: ["Jeep Tour", "Rara Lake", "Karnali", ...(guthichaur ? ["Guthichaur"] : ["Jumla"]), `From ${CITY[from]}`],
      },
    }),
  );
};

// ── 6. Ghandruk ─────────────────────────────────────────────────────────────

const ghandruk = (from: From) => {
  const title = `Ghandruk Village Jeep Tour from ${CITY[from]}`;
  const segs = viaPokhara([pokharaToGhandruk, ghandrukToPokhara], from, M);
  return build(
    jeepSpec({
      from,
      title,
      start: START[from],
      startEnd: `${CITY[from]}, at your hotel`,
      segs,
      difficulty: "easy",
      overview: [
        `The <strong>${title}</strong> takes you up the Modi Khola valley to <strong>Ghandruk</strong>, one of the largest and best-kept Gurung villages in Nepal, a cluster of stone houses with slate roofs and terraced fields on a slope facing Annapurna South, Hiunchuli and Machhapuchhre. You visit the Gurung Museum and walk the stone-paved lanes in the afternoon, watch the sunset and, the next morning, the sunrise on the mountains, before driving back to Pokhara.${from === "kathmandu" ? " From Kathmandu it adds the drive to Pokhara and a night by Phewa Lake at each end." : ""}`,
        `It is the easiest way to spend a night in the Annapurna foothills, with no trekking and no altitude to worry about, at 1,940 m, and it suits families, older travellers and anyone short of time. ${JEEP_TAIL.replace("simple, friendly lodges with all meals included", "a village lodge or homestay with all meals included")}`,
      ],
      hero: from === "pokhara" ? "ghandrukNight" : "chhomrong",
      gallery: ["ghandrukNight", "chhomrong", "stoneHouses", "terraces", "fishtailGold", "sunriseClouds", ...(from === "kathmandu" ? (["phewaDawn"] as const) : [])],
      departure: from === "pokhara" ? "friday" : "wednesday",
      bestTime: "Sep-May",
      route: "Pokhara, Nayapul, Birethanti and Ghandruk",
      sections: [
        {
          heading: "Ghandruk and the Gurung",
          paras: [
            "The <strong>Gurung</strong> are one of the peoples of the hills of central Nepal, farmers and herders famous for the soldiers they have given to the Gurkha regiments of the British and Indian armies for two centuries. Ghandruk's prosperity shows in its stone houses, its school and its lodges, and the village has been at the heart of the Annapurna Conservation Area since its early days in the 1980s.",
            "The road from Nayapul up the Modi Khola reaches the village now, but the old stone trails still link Ghandruk with Kimche, Landruk and the Annapurna Base Camp trek; if you would like to walk one way, your guide can arrange it.",
          ],
        },
      ],
      similar: [from === "pokhara" ? "ghandruk-village-jeep-tour-from-kathmandu" : "ghandruk-village-jeep-tour-from-pokhara", "ghandruk-village-hike", "ghandruk-village-loop-trek-2-days", "muktinath-jeep-tour-from-pokhara"],
      meta: {
        description: `Ghandruk village jeep tour from ${CITY[from]}: ${segs.length} days by private jeep to the Gurung village facing Annapurna South, with sunset, sunrise and the Gurung Museum.`,
        keywords: [`Ghandruk village jeep tour from ${CITY[from]}`, "Ghandruk by jeep", "Ghandruk tour", "Pokhara to Ghandruk jeep", "Gurung village tour", "Annapurna South view"],
        tags: ["Jeep Tour", "Ghandruk", "Gurung Village", "Annapurna", `From ${CITY[from]}`],
      },
    }),
  );
};

export const JEEP_TOURS = [
  muktinath("pokhara"),
  muktinath("kathmandu"),
  upperMustang("pokhara"),
  upperMustang("kathmandu"),
  lowerMustang("pokhara"),
  lowerMustang("kathmandu"),
  manang("pokhara"),
  manang("kathmandu"),
  rara("pokhara", false),
  rara("kathmandu", false),
  rara("pokhara", true),
  rara("kathmandu", true),
  ghandruk("pokhara"),
  ghandruk("kathmandu"),
];
