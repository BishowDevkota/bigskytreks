import { sectionId } from "../new-treks/content";
import { m, p } from "../new-treks/types";
import { CAMPS, GANJA_LA, KATHMANDU, LAUREBINA_LA } from "./places";
import { LANGTANG_TREKS, type Area, type LangtangTrek } from "./stages";

/**
 * Everything on a Langtang-region page apart from the itinerary itself,
 * derived from the stages so the overview, inclusions and FAQs can never
 * disagree with the day-by-day route.
 */

const WORDS = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
];
const word = (n: number) => WORDS[n] ?? String(n);
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const plural = (n: number, one: string, many = `${one}s`) => `${word(n)} ${n === 1 ? one : many}`;
const list = (items: string[]) => (items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);
const round50 = (n: number) => Math.round(n / 50) * 50;

/** "Langtang Valley Trek – 10 Days" → "Langtang Valley Trek": the versions of one trek share a family. */
export const familyOf = (title: string) => title.replace(/ – \d+ Days$/, "");

export function analyse(t: LangtangTrek) {
  const keys = t.stages.map((s) => s.key);
  const has = (k: string) => keys.includes(k);
  const dayOf = (k: string) => keys.indexOf(k) + 1;
  const stays = t.stages.flatMap((s) => (s.stay ? [s.stay] : []));
  const isCity = (name: string) => name === KATHMANDU.name;
  const trail = stays.filter((s) => !isCity(s.name));
  const points = [...stays, ...t.stages.flatMap((s) => (s.highPoint ? [s.highPoint] : []))];
  const highest = points.reduce((a, b) => (b.elevation > a.elevation ? b : a));
  const highestDay = t.stages.findIndex((s) => s.highPoint?.name === highest.name || s.stay?.name === highest.name) + 1;
  const walking = t.stages.filter((s) => s.walkHours > 0);
  const areas = new Set<Area>(t.areas);
  const visits = (name: string) => t.stages.some((s) => s.stay?.name === name || s.title.includes(name));
  return {
    title: t.title,
    family: familyOf(t.title),
    areaList: t.areas,
    keys,
    has,
    area: (a: Area) => areas.has(a),
    days: t.stages.length,
    kathmanduNights: stays.filter((s) => isCity(s.name)).length,
    campNights: trail.filter((s) => CAMPS.has(s.name)).length,
    lodgeNights: trail.filter((s) => !CAMPS.has(s.name)).length,
    homestayNights: trail.filter((s) => s.name === "Briddim").length,
    /** Every place slept at on the trek, in route order. */
    overnightStops: [...new Set(trail.map((s) => s.name))],
    walkingDays: walking.length,
    minHours: Math.min(...walking.map((s) => s.walkHours)),
    maxHours: Math.max(...walking.map((s) => s.walkHours)),
    highest,
    highestDay,
    /** Nights at 3,800 m or higher. */
    highNights: trail.filter((s) => s.elevation >= 3800 && !CAMPS.has(s.name)).length,
    /** Where the walking starts: the first place slept at, or Sundarijal / Timbu for the walk-in days. */
    start: has("sundarijal-chisapani") ? "Sundarijal" : has("ktm-timbu-tarkeghyang") ? "Timbu" : trail[0].name,
    tourDay: has("kathmandu-tour"),
    kyanjin: has("langtang-kyanjin"),
    kyanjinDay: has("kyanjin-ri"),
    kyanjinRi: has("kyanjin-ri") || has("kyanjin-ri-langtang") || has("kyanjin-ri-ghoda-tabela"),
    /** Kyanjin Ri climbed on the way down, without a full day at Kyanjin. */
    quickKyanjin: has("kyanjin-ri-langtang") || has("kyanjin-ri-ghoda-tabela"),
    tserko: has("tserko-ri"),
    langshisa: has("langshisa"),
    gosaikunda: has("chandanbari-gosaikunda") || has("laurebina-gosaikunda") || has("phedi-gosaikunda"),
    laurebinaNight: has("chandanbari-laurebina"),
    laurebinaLa: has("gosaikunda-ghopte") || has("phedi-gosaikunda"),
    laurebinaDay: Math.max(dayOf("gosaikunda-ghopte"), dayOf("phedi-gosaikunda")),
    /** Walks in from Helambu and crosses the Laurebina La to Gosaikunda. */
    fromHelambu: has("phedi-gosaikunda"),
    ganja: has("ganja-la"),
    ganjaDay: dayOf("ganja-la"),
    gatlang: has("syabru-besi-gatlang"),
    gatlangDay: has("gatlang-parvati-kunda"),
    nagthali: has("tatopani-thuman") || has("tatopani-nagthali"),
    nagthaliNight: has("tatopani-nagthali"),
    timure: has("thuman-timure"),
    briddim: visits("Briddim"),
    sherpagaon: has("briddim-lama-hotel"),
    tatopani: has("gatlang-tatopani"),
    tharepati: visits("Tharepati"),
    melamchiGaon: visits("Melamchi Gaon"),
    tarkeghyang: visits("Tarkeghyang"),
    sermathang: has("tarkeghyang-sermathang"),
    kutumsang: visits("Kutumsang"),
    /** Walks through Shivapuri National Park between Sundarijal and Chisapani. */
    shivapuri: has("sundarijal-chisapani") || has("chisapani-sundarijal-ktm"),
    amaYangri: has("ama-yangri"),
    transport: [...new Set(t.stages.flatMap((s) => (s.transport ? [s.transport] : [])))],
    /** Where the oximeter checks start: the first night at 2,500 m or higher. */
    checksFrom: trail.find((s) => s.elevation >= 2500)?.name ?? trail[0].name,
  };
}

export type Facts = ReturnType<typeof analyse>;

export const difficultyOf = (f: Facts) =>
  f.ganja || (f.laurebinaLa && f.walkingDays >= 14) ? "challenging" : f.highest.elevation >= 3800 ? "moderate" : "easy";

const labelled = (items: [string, string][]) =>
  `<ul>${items.map(([k, v]) => `<li><p><strong>${k}:</strong> ${v}</p></li>`).join("")}</ul><p></p>`;

/** The other versions of the same trek, shortest first. */
const siblings = (f: Facts) =>
  LANGTANG_TREKS.filter((o) => familyOf(o.title) === f.family).sort((a, b) => a.stages.length - b.stages.length);

/** Each area as the overview and FAQs name it. */
const AREA: Record<Area, string> = {
  tamang: "the Tamang Heritage Trail",
  langtang: "the Langtang Valley",
  gosaikunda: "Gosaikunda",
  helambu: "Helambu",
  "ama-yangri": "Ama Yangri",
  ganja: "the Ganja La",
};

// ---------------------------------------------------------------------------
// Overview and highlights
// ---------------------------------------------------------------------------

/** One clause per area, in the order the trek visits them. */
function routeClauses(f: Facts): string[] {
  return f.areaList.map((a) => {
    switch (a) {
      case "tamang":
        return f.gatlang
          ? `the <strong>Tamang Heritage Trail</strong> through Gatlang, the Tatopani hot springs and the Nagthali ridge (3,165 m)${f.timure ? " to Timure and the fort at Rasuwagadhi on the Tibetan border" : ""} to the homestay village of Briddim`
          : "the Tamang homestay village of <strong>Briddim</strong> on the eastern side of the Tamang Heritage Trail";
      case "langtang":
        return `the <strong>Langtang Valley</strong> to Kyanjin Gompa (3,870 m) and the summit of Kyanjin Ri (4,773 m)${f.tserko ? ", with a day for Tserko Ri (4,984 m)" : ""}${f.langshisa ? " and the yak pastures of Langshisa Kharka" : ""}`;
      case "gosaikunda":
        return `the sacred lakes of <strong>Gosaikunda (4,380 m)</strong>${f.laurebinaLa ? ", crossing the Laurebina La (4,610 m)" : ""}`;
      case "helambu":
        if (f.fromHelambu) return "the <strong>Helambu</strong> ridge from Sundarijal through Chisapani and Kutumsang to Tharepati (3,640 m)";
        return f.melamchiGaon
          ? `the Hyolmo villages of <strong>Helambu</strong> — ${list([...(f.tharepati ? ["Tharepati"] : []), "Melamchi Gaon", "Tarkeghyang", ...(f.sermathang ? ["Sermathang"] : [])])}`
          : `the <strong>Helambu</strong> ridge through Tharepati, Kutumsang and Chisapani to Sundarijal on the rim of the Kathmandu Valley`;
      case "ama-yangri":
        return "the sacred summit of <strong>Ama Yangri (3,771 m)</strong> above the Hyolmo village of Tarkeghyang";
      case "ganja":
        return "over the <strong>Ganja La (5,122 m)</strong>, a high camping pass into Helambu";
    }
  });
}

export function buildOverview(t: LangtangTrek, f: Facts): string {
  const title = `<strong>${t.title}</strong>`;
  const single: Partial<Record<Area, string>> = {
    langtang: `The ${title} follows the Langtang Khola from the roadhead at Syabru Besi through forest of oak, rhododendron and bamboo into a broad glacial valley beneath <strong>Langtang Lirung (7,227 m)</strong>. You walk through the rebuilt Tamang village of Langtang to <strong>Kyanjin Gompa (3,870 m)</strong>, with its monastery and cheese factory, and climb <strong>Kyanjin Ri (4,773 m)</strong>${f.tserko ? " and <strong>Tserko Ri (4,984 m)</strong>" : ""} for the view of the glaciers — the closest big-mountain trek to Kathmandu, starting and finishing in the city.`,
    gosaikunda: `The ${title} climbs from Dhunche through fir and rhododendron forest to <strong>Gosaikunda (4,380 m)</strong>, a chain of sacred lakes in a high rocky basin that Hindus believe was created by Shiva. On the way you stop at Chandanbari's monastery and cheese factory and the viewpoint of Laurebina, which looks out over Langtang Lirung, Ganesh Himal, Manaslu and the Annapurnas — a short, high trek starting and finishing in Kathmandu.`,
    tamang: `The ${title} is a cultural trek through the villages of the Tamang people, whose language, dress and Tibetan Buddhist traditions are closely related to those of Tibet, just across the border. From Syabru Besi you walk to Gatlang, the Tatopani hot springs and the meadow of <strong>Nagthali (3,165 m)</strong>, down to Thuman${f.timure ? ", Timure and the old fort at Rasuwagadhi on the Tibetan border," : ""} and on to the homestay village of Briddim, starting and finishing in Kathmandu.`,
    helambu: `The ${title} starts on the rim of the Kathmandu Valley at Sundarijal and climbs through Shivapuri National Park to Chisapani, then follows the long Helambu ridge north through Kutumsang to <strong>Tharepati (3,640 m)</strong>. From there it drops into the valley of the Melamchi Khola to the Hyolmo villages of Melamchi Gaon and Tarkeghyang${f.sermathang ? " and along the hillside to Sermathang" : ""}, finishing with the drive back to the city.`,
    "ama-yangri": `The ${title} is a short trek to <strong>Ama Yangri (3,771 m)</strong>, the summit above Tarkeghyang that the Hyolmo people of Helambu regard as the home of their protector goddess. From Timbu on the Melamchi Khola you walk up to Tarkeghyang, the largest village of Helambu, and climb to the prayer flags on the summit for a view from the Langtang range to the Jugal Himal${f.sermathang ? ", then walk along the hillside to Sermathang" : ""} — starting and finishing in Kathmandu.`,
  };
  const intro = (() => {
    if (f.ganja)
      return `The ${title} is the adventurous way out of the Langtang Valley. ${f.gosaikunda ? "After the sacred lakes of <strong>Gosaikunda (4,380 m)</strong> you" : "You"} walk up the valley to <strong>Kyanjin Gompa (3,870 m)</strong> beneath Langtang Lirung, acclimatise on Kyanjin Ri${f.tserko ? " and Tserko Ri" : ""}, then leave the teahouse trail and camp for three nights to cross the <strong>Ganja La (5,122 m)</strong>, one of the highest and least-visited passes near Kathmandu, and descend the long ridge past Ama Yangri to the Hyolmo village of Tarkeghyang in Helambu.`;
    if (f.areaList.length === 1) return single[f.areaList[0]]!;
    const clauses = routeClauses(f);
    return `The ${title} links ${word(f.areaList.length)} treks of the Langtang region in one journey on foot: ${clauses.slice(0, -1).join("; ")}; and ${clauses.at(-1)}. It starts and finishes in Kathmandu${f.fromHelambu ? ", walking out of the city from Sundarijal and finishing with the drive back from Syabru Besi" : ""}.`;
  })();

  const version = (() => {
    const bits: string[] = [];
    if (f.tourDay) bits.push("a rest day and guided tour of Kathmandu's heritage sites before the drive out");
    if (f.kyanjinDay) bits.push("a full day at Kyanjin Gompa for the climb of Kyanjin Ri");
    if (f.quickKyanjin) bits.push("an early climb of Kyanjin Ri on the way back down instead of a full day at Kyanjin");
    if (f.tserko) bits.push("a second day at Kyanjin for Tserko Ri");
    if (f.langshisa) bits.push("a day up the valley to Langshisa Kharka");
    if (f.laurebinaNight) bits.push("a night at Laurebina to break the climb to the lakes");
    if (f.nagthaliNight) bits.push("a night on the Nagthali meadow for sunset and sunrise");
    if (f.gatlangDay) bits.push("a day in Gatlang with the walk to Parvati Kunda");
    if (f.timure) bits.push("the walk by way of Timure and the fort at Rasuwagadhi");
    if (f.sherpagaon) bits.push("the quiet high trail from Briddim through Sherpagaon into the Langtang Valley");
    if (f.sermathang) bits.push("the walk on to Sermathang");
    return bits.length
      ? `This version includes ${list(bits)}.`
      : `At ${word(f.days)} days, ${word(f.walkingDays)} of them on foot, it is the shortest version of the trek.`;
  })();

  const nights = [
    `${word(f.kathmanduNights)} hotel nights in Kathmandu`,
    `${word(f.lodgeNights)} ${f.homestayNights ? "teahouse and homestay" : "teahouse"} nights`,
    ...(f.campNights ? [`${word(f.campNights)} nights camping with a full crew`] : []),
  ];
  return p(
    intro,
    `${version} Airport transfers, ${list(nights)}, all meals on the trek, the national park permits, a licensed guide, porters and the transport on the route are included.`,
  );
}

type HL = [string, string];

const HL = {
  kyanjinRi: ["Kyanjin Ri (4,773 m)", "Climb the peak behind Kyanjin Gompa for a close-up view of Langtang Lirung (7,227 m) and the glaciers at the head of the valley."],
  tserko: ["Tserko Ri (4,984 m)", "A longer, quieter climb to the highest viewpoint in the Langtang Valley, ringed by Langtang Lirung, Yala Peak and Dorje Lakpa."],
  langshisa: ["Langshisa Kharka", "Walk up the empty upper valley beyond Kyanjin to the yak pastures beneath Langshisa Ri and the Langtang Glacier."],
  langtangVillage: ["Langtang Village", "Walk through the rebuilt Tamang village of the upper valley, past the memorial to those lost in the 2015 earthquake and some of the longest mani walls in Nepal."],
  kyanjin: ["Kyanjin Gompa", "Visit the monastery and the yak-cheese factory at the head of the valley, ringed by Langtang Lirung, Kimshung and Naya Kanga."],
  forest: ["The Langtang Khola Forest", "Walk through oak, rhododendron and bamboo forest that is home to the red panda, with grey langur monkeys in the trees."],
  gosaikunda: ["Gosaikunda (4,380 m)", "Stand on the shore of the sacred lake of Shiva, one of a chain of high lakes visited by thousands of pilgrims at Janai Purnima."],
  laurebinaView: ["Laurebina Viewpoint", "One of the widest mountain views in the region: Langtang Lirung, Ganesh Himal, Manaslu and, on clear days, the Annapurnas."],
  laurebinaLa: ["Laurebina La Pass (4,610 m)", "Cross the high pass between Gosaikunda and Helambu past a chain of small sacred lakes, with the Langtang and Ganesh ranges on the skyline."],
  gatlang: ["Gatlang", "Stay in one of the largest Tamang villages in Nepal, its slate-roofed stone houses and carved wooden windows packed onto a hillside."],
  nagthali: ["Nagthali (3,165 m)", "Cross the open meadow of a former meditation retreat with Langtang Lirung, Ganesh Himal and the peaks of Tibet all around."],
  tatopani: ["Tatopani Hot Springs", "Soak in the natural hot springs in the forest above Gatlang after the climb from the Chilime Khola."],
  rasuwagadhi: ["Timure and Rasuwagadhi", "Walk down to the old trade route to Tibet and visit the 19th-century fort at the border crossing of Rasuwagadhi."],
  briddim: ["Briddim Homestay", "Stay with a Tamang family in a village known for its community homestays, and see daily life from the inside."],
  sherpagaon: ["The High Trail via Sherpagaon", "Reach the Langtang Valley by a quiet path above the gorge through Khangjim and the Sherpa village of Sherpagaon."],
  hyolmo: ["Hyolmo Villages of Helambu", "Melamchi Gaon and Tarkeghyang: stone villages, old gompas and the Tibetan Buddhist culture of the Hyolmo people."],
  tharepati: ["Tharepati Ridge (3,640 m)", "Walk the high ridge of Helambu through rhododendron forest with views of the Jugal Himal and the Langtang range."],
  chisapaniIn: ["Chisapani and Shivapuri National Park", "Walk out of the Kathmandu Valley on foot from Sundarijal through Shivapuri National Park to sunset and sunrise over the Himalaya at Chisapani."],
  chisapaniOut: ["Chisapani and Shivapuri National Park", "Finish on foot with a last sunset and sunrise over the Himalaya at Chisapani and the walk down through Shivapuri National Park to Sundarijal."],
  amaYangri: ["Ama Yangri (3,771 m)", "Climb at first light to the prayer flags on the sacred summit of the Hyolmo people, with the Langtang range and the Jugal Himal all around."],
  tarkeghyang: ["Tarkeghyang Monastery", "Spend two nights in the largest Hyolmo village of Helambu, built closely around its old monastery."],
  sermathang: ["Sermathang", "Walk along the forested hillside to the ridge village of orchards and gompas at the southern end of Helambu."],
  lirung: ["Langtang Lirung (7,227 m)", "Walk for days beneath the highest peak of the Langtang range, its glaciers hanging above the valley from Ghoda Tabela to Kyanjin."],
  chandanbari: ["Chandanbari (Sing Gompa)", "Stop at the small monastery and yak-cheese factory in the fir and rhododendron forest below the lakes."],
  sacredLakes: ["Saraswati Kund and Bhairav Kund", "Pass the chain of smaller sacred lakes that lead to Gosaikunda, each with its own story in Hindu legend."],
  gosaikundaForest: ["Rhododendron and Fir Forest", "Climb from Dhunche through forests of oak, fir and rhododendron, in full flower in spring."],
  kutumsang: ["Gul Bhanjyang and Kutumsang", "Walk the long Helambu ridge through Tamang and Sherpa villages with gompas, prayer wheels and views of the Jugal Himal."],
  helambuForest: ["The Helambu Ridge Forests", "Rhododendron, oak and fir forest between Kutumsang and Tharepati, at its best when the rhododendrons flower in spring."],
  timbuTrail: ["The Old Trail from Timbu", "Climb an old stone trail from the Melamchi Khola through terraced fields and the village of Kakani to Tarkeghyang."],
  jugal: ["The Jugal Himal", "Face Dorje Lakpa and the peaks of the Jugal Himal across the valley, a range few trekkers ever see up close."],
  closeToKathmandu: ["Mountains in a Day", "Reach the Himalayan foothills in a few hours' drive from Kathmandu — one of the shortest treks in Nepal with a real summit."],
  ganja: ["Ganja La Pass (5,122 m)", "Cross one of the highest and quietest passes near Kathmandu from the Langtang Valley into Helambu, with Naya Kanga beside you."],
  camping: ["Wild Camping in the High Himalaya", "Three nights in tents with a full crew on an uninhabited high route, far from the teahouse trails."],
  kathmandu: ["Kathmandu's Heritage Sites", "A guided day at Pashupatinath, Boudhanath, Swayambhunath and Kathmandu Durbar Square before you head for the mountains."],
} satisfies Record<string, HL>;

/** Five highlights, taking the best of each area in turn so a combination shows all its parts. */
export function buildHighlights(f: Facts): HL[] {
  const byArea: Record<Area, (HL | false)[]> = {
    ganja: [HL.ganja, HL.camping],
    "ama-yangri": [HL.amaYangri, HL.tarkeghyang, f.sermathang && HL.sermathang, HL.jugal, HL.timbuTrail, HL.closeToKathmandu],
    gosaikunda: [
      f.laurebinaLa && HL.laurebinaLa,
      HL.gosaikunda,
      HL.laurebinaView,
      HL.chandanbari,
      HL.sacredLakes,
      f.keys.includes("dhunche-chandanbari") && HL.gosaikundaForest,
    ],
    langtang: [HL.kyanjinRi, f.tserko && HL.tserko, f.langshisa && HL.langshisa, HL.langtangVillage, HL.kyanjin, HL.lirung, HL.forest],
    tamang: [
      f.gatlang && HL.gatlang,
      f.nagthali && HL.nagthali,
      f.timure && HL.rasuwagadhi,
      f.sherpagaon && HL.sherpagaon,
      f.tatopani && HL.tatopani,
      HL.briddim,
    ],
    helambu: [
      f.melamchiGaon && HL.hyolmo,
      f.shivapuri && (f.start === "Sundarijal" ? HL.chisapaniIn : HL.chisapaniOut),
      f.tharepati && HL.tharepati,
      f.kutumsang && HL.kutumsang,
      f.sermathang && HL.sermathang,
      f.kutumsang && HL.helambuForest,
    ],
  };
  const order: Area[] = ["ganja", "ama-yangri", "gosaikunda", "langtang", "tamang", "helambu"];
  const queues = order.filter((a) => f.area(a)).map((a) => byArea[a].filter((h): h is HL => !!h));
  const picked: HL[] = [];
  for (let round = 0; picked.length < 5 && queues.some((q) => q.length > round); round++) {
    for (const q of queues) if (q[round] && picked.length < 5 && !picked.includes(q[round])) picked.push(q[round]);
  }
  if (picked.length < 5 && f.tourDay) picked.push(HL.kathmandu);
  return picked.slice(0, 5);
}

// ---------------------------------------------------------------------------
// Detail sections
// ---------------------------------------------------------------------------

/** The permits each route needs, as named in the inclusions. */
function permitList(f: Facts): string[] {
  return [
    "Langtang National Park entry permit",
    ...(f.shivapuri ? ["Shivapuri-Nagarjun National Park entry permit"] : []),
    "TIMS card",
  ];
}

const roads = (f: Facts) => {
  const r: string[] = [];
  if (f.keys.includes("ktm-syabru-besi") || f.keys.includes("syabru-besi-ktm")) r.push("Syabru Besi");
  if (f.keys.includes("ktm-dhunche") || f.keys.includes("dhunche-ktm")) r.push("Dhunche");
  if (f.tarkeghyang || f.sermathang) r.push("Helambu");
  return r;
};

export function buildSections(f: Facts): { heading: string; content: string }[] {
  const snowLine = f.ganja
    ? "From December to March the Ganja La is snowbound and the route cannot be camped safely, so we run this trek only from late September to November and from April to May."
    : f.laurebinaLa
      ? "From December to March snow often lies on the Laurebina La and around Gosaikunda; the pass can close for days after a storm, so we run this route in winter only on request and with flexible dates."
      : f.gosaikunda
        ? "From December to March Gosaikunda is often frozen and snow can lie on the trail above Laurebina; the trek is possible on clear spells, but it is bitterly cold and some lodges close."
        : f.kyanjin
          ? "The valley can be walked in winter too (December to February): skies are often clear and the trail quiet, but nights at Kyanjin Gompa are well below freezing and some lodges close."
          : `Because the route stays below ${m(Math.ceil(f.highest.elevation / 100) * 100)}, it can also be walked from December to February, when skies are usually clear and the days mild, though nights are cold.`;
  const bestTime = p(
    `<strong>October and November</strong> are the best months: clear skies, settled weather and the sharpest mountain views of the year. <strong>March to May</strong> is the second season — warmer, with rhododendrons in flower in the forests${f.kyanjin ? " of the Langtang Khola" : f.area("helambu") ? " of the Helambu ridge" : ""} — but with more afternoon cloud. ${snowLine}`,
    `The <strong>monsoon</strong> (June to August) brings heavy rain, leeches in the forests and landslides on the roads to ${list(roads(f)) || "the trailhead"}, and cloud hides the mountains most days.${f.gosaikunda ? " In August, the full-moon festival of <strong>Janai Purnima</strong> draws thousands of pilgrims to Gosaikunda — a remarkable sight, but the lodges are packed and the weather is wet." : ""}`,
  );

  const crux: string[] = [];
  if (f.ganja)
    crux.push(
      `The crux is the <strong>Ganja La (5,122 m)</strong> on day ${f.ganjaDay}: a pre-dawn start, around nine hours over moraine, scree and often snow, with a steep, sometimes icy final section where your guide may fix a rope, and a steep descent on the far side. It is followed by two more days on an uninhabited ridge, camping each night.`,
    );
  if (f.laurebinaLa)
    crux.push(
      `The hardest day is the crossing of the <strong>Laurebina La (4,610 m)</strong> on day ${f.laurebinaDay}, ${f.fromHelambu ? "a climb of almost 1,000 m from Phedi over rock and boulders" : "with a long, steep and rocky descent of almost 1,000 m from the pass to Phedi before the walk on to Ghopte"}.`,
    );
  else if (f.gosaikunda && !f.ganja)
    crux.push(
      f.area("langtang")
        ? "The hardest days are the climb from Thulo Syabru to Gosaikunda and the long descent afterwards, which loses some 2,400 m."
        : `The hardest day is the climb to <strong>Gosaikunda (4,380 m)</strong>${f.laurebinaNight ? ", split here with a night at Laurebina" : ", which gains more than 1,000 m from Chandanbari"}, followed by a descent of almost 2,500 m to Dhunche.`,
    );
  if (f.kyanjinRi && !f.ganja && !f.gosaikunda) crux.push(`The highest point is ${f.tserko ? "Tserko Ri (4,984 m), around eight hours there and back from Kyanjin, after Kyanjin Ri (4,773 m)" : "Kyanjin Ri (4,773 m), a steep three-hour climb from Kyanjin Gompa"}.`);
  if (f.amaYangri) crux.push("The summit day climbs almost 1,200 m from Tarkeghyang to Ama Yangri (3,771 m) on a steep path, around seven hours there and back.");
  if (!crux.length && f.area("tamang")) crux.push("The climbs out of the Chilime Khola to Tatopani and up to the Nagthali meadow are the steepest sections.");
  if (!crux.length && f.area("helambu")) crux.push("The hardest day is the climb from Kutumsang to Tharepati (3,640 m), and the steep descent of more than 1,100 m to Melamchi Gaon the next morning is hard on the knees.");

  const level = difficultyOf(f);
  const fitness =
    level === "challenging"
      ? `You should be fit, ideally have trekked above 4,000 m before, and be comfortable walking ${f.maxHours >= 8 ? "eight or nine" : "six or seven"} hours a day over rough ground${f.walkingDays >= 14 ? `, day after day for ${word(f.walkingDays)} walking days with few rest days` : " on consecutive days"}.${f.ganja ? " No climbing experience is needed, but you should be happy on steep snow with microspikes or crampons, and with simple camp life." : ""}`
      : level === "moderate"
        ? "No technical skills are needed, and the trek suits anyone who is fit and comfortable walking six or seven hours a day on consecutive days. Previous experience of multi-day hiking helps."
        : "No technical skills are needed, and the trek suits anyone in reasonable health who enjoys walking five or six hours a day on hilly trails. It is a good first trek in Nepal.";
  const difficulty = p(
    `This is ${level === "easy" ? "an" : "a"} <strong>${level}</strong> trek. Over ${f.days} days you walk on ${f.walkingDays} of them, from ${f.minHours} to ${f.maxHours} hours a day, and the highest point is <strong>${f.highest.name} (${m(f.highest.elevation)})</strong>. ${crux.join(" ")}`,
    `${fitness} A few weeks of preparation — long hill walks, stairs and a loaded daypack — make the climbs and long descents much more enjoyable, and trekking poles are a great help on the way down.`,
  );

  const permitNames = permitList(f);
  const permitsText = `The trek needs the ${list(permitNames.map((x) => `<strong>${x}</strong>`))}, which are ${permitNames.length === 2 ? "both" : "all"} included. Since 2023 foreign trekkers in Nepal's national parks must walk with a licensed guide, and your guide carries the permits and shows them at the national park checkposts along the way. We need a scan of your passport and a passport photo to arrange them.`;
  const transportText = (() => {
    const parts = f.transport.map((x) => x.charAt(0).toLowerCase() + x.slice(1));
    const road = f.tarkeghyang || f.sermathang
      ? "The roads in and out of Helambu were badly damaged by the Melamchi floods of 2021; they are rough in places and can be slow after rain."
      : "The road to the Langtang trailheads is narrow and winding in its upper sections and can be slow after rain or landslides.";
    const all = ["airport transfers by private vehicle", ...(f.tourDay ? ["a private vehicle for the Kathmandu sightseeing tour"] : []), ...parts];
    return `Transport is included throughout: ${list(all)}. ${road} A private jeep for the drives can be arranged at extra cost.`;
  })();
  const permits = p(permitsText, transportText);

  const cold = f.ganja || f.highest.elevation >= 4500;
  const packing = p(
    cold
      ? `Nights ${f.ganja ? "in camp on the Ganja La" : f.gosaikunda ? "at Gosaikunda" : "at Kyanjin Gompa"} are well below freezing, so bring a <strong>down jacket</strong> rated to around -15°C, a waterproof and windproof shell jacket and trousers, a fleece, thermal base layers, trekking trousers, a warm hat and sun hat, liner and insulated gloves, and four or five pairs of wool socks. A <strong>sleeping bag rated to -10°C</strong>${f.ganja ? " or colder — ideally a four-season bag for the camps —" : ""} is essential.`
      : f.highest.elevation >= 3500
        ? `Nights above 3,000 m are cold, so bring a <strong>down jacket</strong> rated to around -10°C, a waterproof shell jacket and trousers, a fleece, thermal base layers, trekking trousers, a warm hat and sun hat, gloves and four or five pairs of wool socks. A <strong>sleeping bag rated to -10°C</strong> is recommended for ${f.highest.name}.`
        : "Days are mild and nights cool, so bring a light down jacket or warm fleece, a waterproof shell jacket, thermal base layers, trekking trousers, a warm hat and sun hat, light gloves and three or four pairs of wool socks. A <strong>sleeping bag rated to around -5°C</strong> is comfortable in the lodges and homestays.",
    `Bring broken-in waterproof boots, camp shoes, trekking poles, a 30–35 litre daypack, a headlamp${f.ganja || f.amaYangri ? " for the pre-dawn starts" : ""}, sunglasses, high-SPF sunscreen and lip balm, a water bottle with purification tablets or a filter, a personal first aid kit with blister care, a power bank and a quick-dry towel.${f.ganja ? " Gaiters and microspikes are essential for the Ganja La; crampons and the group rope are carried by the crew." : f.laurebinaLa ? " Lightweight microspikes are useful on the Laurebina La after fresh snow." : ""}${f.tatopani ? " Pack swimwear for the Tatopani hot springs." : ""} Your porter carries 10–12 kg of your kit in the duffel bag we provide; the rest can stay at your Kathmandu hotel, and down jackets and sleeping bags can be hired in Thamel.`,
  );

  const lodges = (() => {
    const bits: string[] = [];
    if (f.homestayNights || f.gatlang) bits.push("On the Tamang Heritage Trail some nights are in community homestays, where you share the family's kitchen and meals.");
    if (f.campNights)
      bits.push(`On the Ganja La there are no lodges, so for ${word(f.campNights)} nights you camp: two-person tents with foam mattresses, a dining tent, a toilet tent and hot meals cooked by the crew.`);
    if (f.gosaikunda) bits.push("The lodges at Gosaikunda are basic and cold, and fill up with pilgrims in August.");
    if (f.kyanjin) bits.push("The lodges at Lama Hotel and Kyanjin Gompa are the most comfortable on the Langtang side.");
    return bits.join(" ");
  })();
  const accommodation = p(
    `You stay in a hotel in Kathmandu for ${word(f.kathmanduNights)} nights with breakfast, and in <strong>teahouses</strong> — family-run trekking lodges — for ${f.lodgeNights === 1 ? "the night" : `the ${word(f.lodgeNights)} nights`} on the trail. Rooms are twin-bedded with mattresses and blankets, and evenings are spent around the stove in a shared dining room. ${lodges}`,
    "Breakfast, lunch and dinner are included on the trek, ordered from the lodge menu: dal bhat, noodles, potatoes, soups, momos, eggs, porridge and Tibetan bread, with yak cheese a speciality in the Langtang region. Tap and stream water must be treated — bring purification tablets or a filter, or buy boiled water from the lodges — rather than buying plastic bottles. Hot showers, Wi-Fi, charging and snacks are paid for locally.",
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

function startFinish(f: Facts): Faq {
  const finish = f.keys.includes("chisapani-sundarijal-ktm")
    ? "walks out to Sundarijal on the rim of the Kathmandu Valley, an hour's drive from the city"
    : f.keys.includes("syabru-besi-ktm")
      ? "finishes at Syabru Besi, where the road takes you back to the city"
      : f.keys.includes("dhunche-ktm")
        ? "finishes at Dhunche, where the road takes you back to the city"
        : f.keys.includes("tarkeghyang-timbu-ktm")
          ? "finishes at Timbu, where the road takes you back to the city"
          : `finishes at ${f.sermathang ? "Sermathang" : "Tarkeghyang"} in Helambu, where a jeep takes you back to the city`;
  const sameEnd =
    (f.keys.includes("dhunche-ktm") && f.start === "Dhunche") ||
    (f.keys.includes("syabru-besi-ktm") && f.start === "Syabru Besi") ||
    (f.keys.includes("tarkeghyang-timbu-ktm") && f.start === "Timbu");
  const begin = f.start === "Sundarijal" ? "starts at Sundarijal, an hour's drive from your hotel" : `starts at ${f.start}, ${f.start === "Timbu" ? "about five" : f.start === "Dhunche" ? "about six" : "about seven"} hours' drive from the city`;
  return {
    question: "Where does the trek start and finish?",
    answer: `In Kathmandu. We meet you at Tribhuvan International Airport on day 1 and take you to your hotel, and drive you back to the airport on day ${f.days}. The walking ${begin}, and ${sameEnd ? `finishes back at ${f.start}, where the road takes you back to the city` : finish}.`,
  };
}

/** What sets one version apart from its siblings, phrase by phrase. */
function features(f: Facts): Record<string, string | null> {
  return {
    tour: f.tourDay ? "starts with a rest and sightseeing day in Kathmandu" : "drives out the morning after you arrive",
    kyanjin: f.kyanjin ? (f.quickKyanjin ? "climbs Kyanjin Ri at dawn on the way back down" : "spends a full day at Kyanjin Gompa to climb Kyanjin Ri") : null,
    tserko: f.tserko ? "adds a day for Tserko Ri (4,984 m)" : null,
    langshisa: f.langshisa ? "adds a day up the valley to Langshisa Kharka" : null,
    laurebina: f.gosaikunda ? (f.laurebinaNight ? "breaks the climb to the lake with a night at Laurebina" : "climbs from Chandanbari to the lake in one day") : null,
    nagthali: f.nagthali ? (f.nagthaliNight ? "spends a night on the Nagthali meadow" : "crosses Nagthali in a day") : null,
    timure: f.area("tamang") && f.gatlang ? (f.timure ? "goes by way of Timure and the fort at Rasuwagadhi" : "goes straight from Thuman to Briddim") : null,
    gatlang: f.gatlangDay ? "adds a day in Gatlang for Parvati Kunda" : null,
    exit: f.tarkeghyang && !f.amaYangri && !f.ganja ? (f.sermathang ? "walks on to Sermathang before the drive back" : "drives back from Tarkeghyang") : f.ganja || f.amaYangri ? (f.sermathang ? "walks on to Sermathang before the drive back" : "drives back from " + (f.amaYangri ? "Timbu" : "Tarkeghyang")) : null,
  };
}

function versions(f: Facts): Faq {
  const sibs = siblings(f);
  if (sibs.length > 1) {
    const all = sibs.map((o) => ({ days: o.stages.length, feat: features(analyse(o)) }));
    const varying = Object.keys(all[0].feat).filter((k) => new Set(all.map((x) => x.feat[k])).size > 1);
    const parts = all.map((x) => {
      const d = varying.map((k) => x.feat[k]).filter((v): v is string => !!v);
      return `the ${x.days}-day trek ${list(d)}`;
    });
    const days = `${list(sibs.map((o) => String(o.stages.length)))}-day`;
    return {
      question: `What is the difference between the ${days} itineraries?`,
      answer: `All ${word(sibs.length)} follow the same route${f.area("ganja") ? " over the Ganja La" : ""} and start and finish in Kathmandu. ${cap(parts.join("; "))}. The longer versions give you more time to acclimatise and to enjoy the places along the way.`,
    };
  }
  // A one-off combination: say how it can be changed and which shorter treks it contains.
  const smaller = LANGTANG_TREKS.filter((o) => o.areas.length < f.areaList.length && o.areas.every((a) => f.area(a)) && o.areas.length >= 1)
    .map((o) => familyOf(o.title));
  const options = [
    ...(f.tourDay ? [] : ["a rest and sightseeing day in Kathmandu"]),
    ...(f.kyanjin && !f.tserko ? ["a day for Tserko Ri (4,984 m) at Kyanjin"] : []),
    ...(f.gosaikunda && !f.laurebinaNight && !f.fromHelambu ? ["a night at Laurebina on the way to Gosaikunda"] : []),
    ...(f.gatlang && !f.timure ? ["the walk via Timure and Rasuwagadhi"] : []),
  ];
  return {
    question: "Can this itinerary be shortened or extended?",
    answer: `Yes. ${smaller.length ? `If you have less time, its parts are also run as shorter treks — ${list([...new Set(smaller)].slice(0, 4))}. ` : ""}${options.length ? `If you have more, we can add ${list(options)}. ` : ""}Every departure can be adjusted; tell us how many days you have and we will suggest the best fit.`,
  };
}

function versionDetail(f: Facts): Faq {
  if (f.ganja)
    return {
      question: "Is the Ganja La a camping trek?",
      answer: `Yes, for ${word(f.campNights)} nights. There are no lodges between Kyanjin Gompa and Tarkeghyang, so a camping crew — a cook, kitchen staff and extra porters — travels with the group, carrying tents, mattresses, a dining tent, a toilet tent, food and fuel. Hot meals and drinks are cooked for you at every camp. Tents, mattresses and the crew are included; bring your own warm sleeping bag.`,
    };
  if (f.fromHelambu)
    return {
      question: "Why start from Sundarijal and finish in the Langtang Valley?",
      answer: "Walking from the rim of the Kathmandu Valley means the trek starts the morning after you arrive, with no long drive, and the Helambu ridge gains height gradually before the Laurebina La. Crossing the pass from the Helambu side and descending to Gosaikunda also keeps the long, steep side of the pass for the climb rather than the descent. The trek finishes in the Langtang Valley and drives back from Syabru Besi.",
    };
  if (f.quickKyanjin)
    return {
      question: "Is there enough time at Kyanjin Gompa?",
      answer: "This version arrives at Kyanjin Gompa in the late morning, which leaves the afternoon for the gompa and the cheese factory, and climbs Kyanjin Ri early the next morning before walking back down the valley. That is enough to see the view and to acclimatise for most fit walkers, but it makes the following day long. If you would like a full day at Kyanjin, choose one of the longer versions.",
    };
  if (f.tserko)
    return {
      question: "What is Tserko Ri like?",
      answer: "Tserko Ri (4,984 m), also spelled Tsergo Ri, is the highest trekking viewpoint in the Langtang Valley, a long day from Kyanjin Gompa: around eight hours there and back, climbing about 1,100 m past the yak pastures of Yala Kharka. It is not technical, but it is steep and loose near the top. The view takes in Langtang Lirung, Langtang II, Yala Peak and Dorje Lakpa, and it is much quieter than Kyanjin Ri.",
    };
  if (f.laurebinaNight)
    return {
      question: "Why stop at Laurebina on the way to Gosaikunda?",
      answer: "Chandanbari to Gosaikunda gains more than 1,000 m in one day, which is a lot for a first climb to 4,380 m. A night at Laurebina (3,920 m) splits it into two short days, gives your body time to adjust, and means you see sunset and sunrise from one of the widest viewpoints in the region.",
    };
  if (f.amaYangri)
    return {
      question: "Do we reach the summit of Ama Yangri for sunrise?",
      answer: "We leave Tarkeghyang before first light, so you see the sunrise from the upper ridge and reach the summit in the early morning, when the mountains are clearest. The climb gains almost 1,200 m and takes three to four hours for most people, so the exact timing depends on the group. Cloud tends to build later in the day, which is why we start early.",
    };
  if (f.timure)
    return {
      question: "Can we visit the Tibetan border at Rasuwagadhi?",
      answer: "Yes. From Timure it is a short walk up the valley to Rasuwagadhi, where a stone fort built in the 1850s during Nepal's war with Tibet stands beside the border crossing. You can look across the bridge into Tibet, but crossing the border is not possible on this trek.",
    };
  if (f.briddim)
    return {
      question: "What is a homestay like?",
      answer: "In Briddim you stay in a village house with a Tamang family, in a simple room with beds and blankets. You eat with the family — dal bhat, potatoes, buckwheat bread, butter tea — and see daily life from the inside. Toilets are usually outside and showers basic. The homestay programme is run by the community, and the money goes directly to the families.",
    };
  if (f.tourDay)
    return {
      question: "What happens on the rest day in Kathmandu?",
      answer: "It gives you a day to recover from the flight before the drive out. You spend it on a guided tour by private vehicle of Pashupatinath, Boudhanath, Swayambhunath and Kathmandu Durbar Square, with time afterwards to pick up any last pieces of kit in Thamel. Entry fees to the heritage sites are paid locally.",
    };
  if (f.gosaikunda)
    return {
      question: "Can we visit during the Janai Purnima festival?",
      answer: "Yes, if you are happy to trek in the monsoon. Janai Purnima falls on the full moon of August, when thousands of Hindu and Buddhist pilgrims walk to Gosaikunda to bathe in the lake. It is an extraordinary sight, but the trail is crowded, lodges are full and the weather is wet. Tell us when you book and we will plan the dates around it.",
    };
  if (f.kyanjin)
    return {
      question: "What happened to Langtang Village in 2015?",
      answer: "During the earthquake of April 2015, an avalanche and landslide from the slopes above buried the old village of Langtang, killing most of the people who were there. The survivors have since rebuilt the village a little further along the valley, and many of the lodges you stay in are run by them. A memorial stands beside the site of the old village. Trekking here supports the families who rebuilt.",
    };
  return {
    question: "Who are the Hyolmo people?",
    answer: "The Hyolmo (also written Yolmo) are the people of Helambu, a Tibetan Buddhist community with their own language who have lived in these valleys for centuries. Their villages — Melamchi Gaon, Tarkeghyang, Sermathang — are built around old gompas, and many families also have homes in Kathmandu. They are sometimes called Helambu Sherpas, though their culture is distinct.",
  };
}

function permitsFaq(f: Facts): Faq {
  return {
    question: "Do I need permits and a guide?",
    answer: `Yes. You need the ${list(permitList(f))}, and since 2023 foreign trekkers in Nepal's national parks must walk with a licensed guide. All of them, and the guide, are included in this package.`,
  };
}

function hardestDay(f: Facts): Faq {
  if (f.ganja)
    return {
      question: "How hard is the Ganja La?",
      answer: "It is the hardest pass near Kathmandu. From the camp at Ngegang you climb over moraine, scree and often snow to 5,122 m, and the last section is steep and can be icy; your guide decides on the day whether to fix a rope, and you wear microspikes or crampons in snow. The descent on the far side is steep and loose. With two acclimatisation hikes from Kyanjin behind you it is a big but manageable day for fit, experienced trekkers, and your guide will wait out bad weather rather than cross in it.",
    };
  if (f.laurebinaLa)
    return {
      question: "How hard is the Laurebina La?",
      answer: f.fromHelambu
        ? "It is a steady but steep climb of almost 1,000 m from Phedi to the pass at 4,610 m over rock and boulders, around three to four hours, followed by a gentle descent past a chain of small lakes to Gosaikunda. No technical skills are needed in normal conditions, although microspikes help after fresh snow."
        : "The climb from Gosaikunda to the pass at 4,610 m is short — around two hours — but the descent on the far side drops almost 1,000 m to Phedi on steep, loose rock and boulders, so take it slowly and use your poles. No technical skills are needed in normal conditions, although microspikes help after fresh snow, and your guide will not cross in bad weather.",
    };
  if (f.gosaikunda)
    return {
      question: "How hard is the climb to Gosaikunda?",
      answer: f.area("langtang")
        ? "After the Langtang Valley you are well acclimatised, so the climb from Thulo Syabru through Chandanbari to the lake at 4,380 m is a steady effort over two days rather than an altitude challenge. The long descent afterwards, which loses some 2,400 m, is the harder part for the knees."
        : `The climb is steep and gains height quickly — from Dhunche (1,960 m) to 4,380 m in ${f.laurebinaNight ? "three" : "two"} walking days. It is not technical, but you should be fit, walk slowly and drink plenty. The descent back to Dhunche in one day is long, losing almost 2,500 m.`,
    };
  if (f.amaYangri)
    return {
      question: "How hard is the climb of Ama Yangri?",
      answer: "It is a short trek but a real climb: almost 1,200 m from Tarkeghyang to the summit at 3,771 m on a steep path, around seven hours there and back. The altitude is modest, so the challenge is fitness rather than acclimatisation. If you walk regularly in hills, you will enjoy it.",
    };
  if (f.kyanjin)
    return {
      question: "How hard is the Langtang Valley trek?",
      answer: `It is a moderate trek with no high pass. The walking days are five to eight hours on good trails, gaining height gradually up the valley, and the hardest part is the climb of Kyanjin Ri (4,773 m)${f.tserko ? " and the long day to Tserko Ri (4,984 m)" : ""}. If you are fit and used to walking six hours a day, you will enjoy it.`,
    };
  if (f.area("tamang"))
    return {
      question: "How hard is the Tamang Heritage Trail?",
      answer: "It is one of the easier treks in Nepal: no high pass, the highest point is the Nagthali meadow at 3,165 m, and most days are five or six hours. The climbs out of the Chilime Khola to Tatopani and up to Nagthali are steep in places. It is a good first trek, and suits families and anyone more interested in culture than in altitude.",
    };
  return {
    question: "How hard is the Helambu trek?",
    answer: "It is an easy to moderate trek with no high pass: the highest point is Tharepati at 3,640 m, and most days are four to seven hours. The ridge goes up and down a lot, and the descent from Tharepati to Melamchi Gaon is steep. It is a good first trek in Nepal for anyone used to hill walking.",
  };
}

function acclimatisation(f: Facts): Faq {
  if (f.highest.elevation < 3800)
    return {
      question: "Is altitude a problem on this trek?",
      answer: `Not for most people. The highest point is ${f.highest.name} at ${m(f.highest.elevation)}, and the nights are spent lower down, so serious altitude sickness is rare. Some people feel a mild headache or breathlessness on the climbs at first; walk slowly, drink plenty and tell your guide if you feel unwell.`,
    };
  const steps: string[] = [];
  for (const a of f.areaList) {
    if (a === "tamang" && f.gatlang) steps.push("The Tamang Heritage Trail starts you gently, with nights at 2,200–2,600 m and a crossing of Nagthali (3,165 m).");
    if (a === "helambu" && f.fromHelambu) steps.push("The Helambu ridge takes you to Tharepati (3,640 m) and Phedi (3,630 m) before the climb over the Laurebina La.");
    if (a === "gosaikunda" && f.laurebinaNight) steps.push("The climb to Gosaikunda is split with a night at Laurebina (3,920 m).");
    if (a === "gosaikunda" && f.areaList.indexOf("langtang") > -1 && f.areaList.indexOf("langtang") < f.areaList.indexOf("gosaikunda"))
      steps.push("By the time you reach Gosaikunda you are well acclimatised from the Langtang Valley.");
    if (a === "langtang")
      steps.push(
        f.quickKyanjin
          ? "The Langtang Valley climbs gradually over three days to Kyanjin Gompa (3,870 m) before the climb of Kyanjin Ri."
          : `The Langtang Valley climbs gradually to Kyanjin Gompa (3,870 m), where you spend ${f.langshisa ? "four" : f.tserko ? "three" : "two"} nights with ${f.tserko ? "climbs of Kyanjin Ri and Tserko Ri" : "the climb of Kyanjin Ri"}.`,
      );
    if (a === "ganja") steps.push("By the time you cross the Ganja La you have slept at 3,870 m for several nights and climbed above 4,700 m.");
  }
  if (f.gosaikunda && f.areaList[0] === "gosaikunda" && !f.laurebinaNight)
    return {
      question: "Is there enough time to acclimatise?",
      answer: `For most fit walkers, yes, but this is the quickest climb in the region: Dhunche (1,960 m), Chandanbari (3,330 m), then Gosaikunda (4,380 m) the next day, gaining more than 1,000 m. Walk slowly and drink plenty, and your guide checks everyone's oxygen saturation with a pulse oximeter every evening from ${f.checksFrom} upward. If you would like more time, choose a version with a night at Laurebina (3,920 m) on the way up.`,
    };
  return {
    question: "Is there enough time to acclimatise?",
    answer: `Yes. ${steps.join(" ")} Your guide checks everyone's oxygen saturation with a pulse oximeter every evening from ${f.checksFrom} upward, and if anyone needs it, the group takes an extra day or turns back.`,
  };
}

function accommodationFaq(f: Facts): Faq {
  const bits = [
    "Twin rooms with mattresses and blankets, shared toilets in most places, and a warm dining room where everyone gathers in the evening.",
    ...(f.kyanjin ? ["Lama Hotel and Kyanjin Gompa have the most comfortable lodges, and most lodges in the valley have hot showers for a small charge."] : []),
    ...(f.gosaikunda ? ["Gosaikunda's lodges are basic and very cold, so a warm sleeping bag makes all the difference."] : []),
    ...(f.homestayNights || f.gatlang ? ["On the Tamang Heritage Trail you stay in small lodges and community homestays, sharing the family's kitchen and meals."] : []),
    ...(f.campNights ? [`On the Ganja La you camp for ${word(f.campNights)} nights in two-person tents, with a dining tent and a crew cooking for you.`] : []),
  ];
  return { question: "What is the accommodation like on the trek?", answer: `Simple but welcoming. ${bits.join(" ")}` };
}

function riskAssessment(f: Facts): string {
  const risks = [
    ...(f.highest.elevation >= 3800
      ? [`Altitude: height is gained gradually, with daily oxygen checks from ${f.checksFrom} upward, and anyone whose symptoms get worse goes down at once.`]
      : []),
    ...(f.ganja || f.laurebinaLa
      ? [`Weather on the ${f.ganja ? "Ganja La" : "Laurebina La"}: we cross early in the day, and your guide holds the group below the pass rather than cross in snow, mist or high wind.`]
      : []),
    `Landslides and rockfall on the roads and in the steep valleys, mostly during and just after the monsoon — the 2015 earthquake left some slopes in the region unstable: we trek in the main seasons, and the guide keeps the group moving through exposed sections.`,
    ...(f.ganja ? ["Remote camping: the Ganja La section is uninhabited for three days, so the crew carries food, fuel and a first-aid kit, and evacuation is by helicopter, weather permitting."] : []),
    `Remoteness: much of the route is days from a road and mobile coverage is patchy, so serious emergencies are handled by helicopter evacuation, weather permitting.`,
  ];
  return `Yes. These are the main risks on this route and how we manage them. ${risks.join(" ")} We are happy to go through this with your group before the trek.`;
}

export function buildFaqs(f: Facts): Faq[] {
  return [
    startFinish(f),
    versions(f),
    versionDetail(f),
    permitsFaq(f),
    {
      question: "Is the trek cheaper for Nepali citizens?",
      answer:
        "Yes. If you have Nepali documents, you pay the much lower national park fee for Nepali citizens and need no TIMS card, so we take the difference off the prices shown on this page. Let us know when you book and we will confirm the exact price, and carry your Nepali citizenship certificate on the trek.",
    },
    {
      question: "Can I do this trek on my own?",
      answer:
        "Yes, with a guide. Foreign trekkers in Nepal's national parks must walk with a licensed guide, so a solo traveller has a guide (and a porter) to themselves — the price for one person is shown in the Pricing section. If you would rather share the trek, get in touch and we will tell you about group departures on your dates.",
    },
    hardestDay(f),
    acclimatisation(f),
    accommodationFaq(f),
    {
      question: "What happens if someone gets altitude sickness?",
      answer: `Your guide watches for symptoms and checks oxygen saturation every evening from ${f.checksFrom} upward. Mild symptoms mean resting or going no higher; anything worse means descending at once, back down the trail on foot. In an emergency a helicopter can be called, which is why your insurance must cover evacuation.`,
    },
    {
      question: "Is helicopter evacuation possible in an emergency?",
      answer: `Yes. In case of an emergency, helicopter evacuation is possible from each overnight stop along the trekking route — ${list(f.overnightStops)} — depending on weather conditions and accessibility. Helicopters fly only in daylight and in clear enough weather; when one cannot reach you, your guide takes you down on foot to a lower village or the road while the evacuation is arranged.`,
    },
    {
      question: "What medical support is there on the trek?",
      answer: `Our trekking guides carry a basic first-aid kit and common medicines, and check everyone's oxygen saturation with a pulse oximeter every evening from ${f.checksFrom} upward. If you require a dedicated medical professional with relevant qualifications and mountain experience, we can arrange one at an additional cost of US$75 per day for the entire group — you can add this under Add-ons. Emergency procedures and evacuation arrangements can also be discussed and clarified before the trek.`,
    },
    { question: "Do you have a risk assessment for this trek?", answer: riskAssessment(f) },
    {
      question: "What travel insurance do I need?",
      answer: `We provide insurance coverage for our trekking staff only. For your personal travel insurance, please arrange a policy that includes emergency helicopter evacuation up to the highest altitude of this trek — ${f.highest.name} at ${m(f.highest.elevation)} — along with medical expenses, and check the policy coverage carefully before purchasing. Please send us the policy details before the trek; your guide carries a copy on the trail.`,
    },
    {
      question: "Who organises this trek?",
      answer: "Big Sky Treks and Expedition Pvt. Ltd, a trekking company based in Pokhara, Nepal. You can reach us by phone or WhatsApp on +977 9846139572.",
    },
    {
      question: "Is Big Sky Treks a registered company?",
      answer: "Yes. Big Sky Treks and Expedition Pvt. Ltd is a registered company in Nepal, registration no. 155491.",
    },
    {
      question: "Who will our guide be, and what are their qualifications?",
      answer: "We have several experienced and qualified trekking guides, all government-licensed. We assign one of our professional guides according to availability and your trekking requirements. If his schedule allows, the company owner, Bhakti Ram Devkota, is also happy to accompany your group personally.",
    },
    {
      question: "What is the guide-to-client ratio?",
      answer: "We provide one guide for every six clients and one porter for every two clients. Our guides speak very good, fluent English.",
    },
    {
      question: "Have your guides done this route before?",
      answer: `Yes. ${f.areaList.length === 1 ? `${cap(AREA[f.areaList[0]])} is one of the treks we organise regularly, and our experienced guides have completed this route many times.` : `${cap(list(f.areaList.map((a) => AREA[a])))} are all routes we organise regularly, and our experienced guides have walked every section of this trek many times.`} They have excellent knowledge of the trails, local conditions and challenges — from the lodges at each overnight stop to ${f.ganja ? "the route over the Ganja La and its camps" : f.laurebinaLa ? "the Laurebina La crossing" : f.gosaikunda ? "the climb to Gosaikunda" : f.kyanjin ? "the climb of Kyanjin Ri" : "the villages along the way"}.`,
    },
    {
      question: "What is the rough total cost?",
      answer: "It is provided above in detail: the per-person price for every group size is in the Pricing section, everything it covers is listed under Inclusions & Exclusions, and optional extras are under Add-ons.",
    },
  ];
}

// ---------------------------------------------------------------------------
// Inclusions, exclusions and add-ons
// ---------------------------------------------------------------------------

export function buildInclusions(f: Facts): string {
  const transport = f.transport.map((x, i) => (i === 0 ? x : x.charAt(0).toLowerCase() + x.slice(1)));
  const nights = [
    `${cap(word(f.kathmanduNights))} nights in a Kathmandu hotel with breakfast`,
    `${word(f.lodgeNights)} ${f.lodgeNights === 1 ? "night" : "nights"} in teahouse lodges${f.homestayNights || f.gatlang ? " and homestays" : ""} on the trek`,
    ...(f.campNights ? [`${word(f.campNights)} nights in tents on the Ganja La`] : []),
  ];
  return labelled([
    ["Airport Transfers", "Pick-up on arrival and drop-off for your departure at Tribhuvan International Airport by private vehicle."],
    ["Transport", `${list(transport)}, as per the itinerary.`],
    ...(f.tourDay
      ? ([["Kathmandu Sightseeing", "A guided tour of Pashupatinath, Boudhanath, Swayambhunath and Kathmandu Durbar Square by private vehicle on day 2."]] as [string, string][])
      : []),
    ["Accommodation", `${list(nights)}.`],
    ["Meals", "Breakfast, lunch and dinner on the trek, from lunch on the first day out of Kathmandu to lunch on the day you return, plus breakfast at your Kathmandu hotel."],
    ...(f.campNights
      ? ([
          [
            "Camping Crew & Equipment",
            "A cook, kitchen staff and extra porters for the Ganja La, with two-person tents, foam mattresses, a dining tent, a toilet tent, kitchen equipment, food and fuel. Crampons and a rope for the pass are carried by the crew.",
          ],
        ] as [string, string][])
      : []),
    ["Documents", `${list(permitList(f))}, official paperwork, service charges and government taxes.`],
    ["Experienced Guide", "One government-licensed, English-speaking trekking guide for every six trekkers, for the whole trek, with their wages, meals, accommodation and insurance."],
    ["Porters", "One porter for every two trekkers to carry your main luggage, with their wages, meals, accommodation and insurance."],
    ["Duffel Bag", "Big Sky Treks duffel bag for the porter to carry. Leave suitcases and anything you don't need at your Kathmandu hotel."],
    ["Trekking Map", "A detailed route map for the group leader."],
    ["Health & Safety", `First aid kit and pulse oximeter carried by the guide, with daily oxygen checks from ${f.checksFrom} upward.`],
    ["Gift and Souvenir", "A special gift from Big Sky Treks to remember your journey in the Langtang region."],
    ["Farewell Dinner", "A farewell dinner of Nepali food in Kathmandu at the end of the trek."],
  ]);
}

export function buildExclusions(f: Facts): string {
  const insurance = f.highest.elevation > 5000 ? "5,500" : f.highest.elevation > 4000 ? "5,000" : "4,000";
  const unforeseen = [
    ...(f.ganja ? ["snow on the Ganja La"] : f.laurebinaLa ? ["snow on the Laurebina La"] : []),
    "landslides on the roads",
    "illness or flight changes",
  ];
  return labelled([
    ["Flight Ticket", "International flights and airport taxes."],
    ["Nepal Visa", "Obtainable on arrival at Tribhuvan International Airport."],
    ["City Meals", "Lunch and dinner in Kathmandu, apart from the farewell dinner."],
    f.tourDay
      ? ["Entry Fees", "Entrance fees to the heritage sites on the Kathmandu sightseeing tour."]
      : ["City Tour", "Sightseeing in Kathmandu, which is not part of this itinerary."],
    ["Extra Nights", "Hotel nights in Kathmandu if you arrive early, leave late or finish the trek early (available as an add-on)."],
    ["Private Jeep", "A private jeep for the drives in and out, available on request at extra cost."],
    ["Personal Expenses", `Snacks, bottled water, drinks, hot showers, Wi-Fi, battery charging${f.tatopani ? ", laundry and hot spring entry fees" : " and laundry"}.`],
    ["Sleeping Bag", f.campNights ? "Your own warm sleeping bag, essential for the camps (can be hired in Kathmandu)." : "Your own sleeping bag (can be hired in Kathmandu)."],
    ["Travel Insurance", `Must cover trekking to ${insurance} m and emergency helicopter evacuation.`],
    ["Trekking Equipment", "Personal gear and clothing. Down jackets can be hired in Kathmandu."],
    ["Tips & Gifts", `Gratuities for guides, porters${f.campNights ? ", the camping crew" : ""} and drivers are expected in Nepalese trekking culture.`],
    ["Monastery Donations", "Donations at the gompas and temples you visit, which are customary and always appreciated."],
    ["Unforeseen Costs", `Extra nights or transport caused by ${list(unforeseen)}.`],
  ]);
}

export type Addon = { title: string; description: string; unit: string; pricePerUnit: number };

export function buildAddons(f: Facts): Addon[] {
  return [
    {
      title: "Extra Night in Kathmandu",
      description: "An extra hotel night in Kathmandu with breakfast, before or after the trek.",
      unit: "room",
      pricePerUnit: 100,
    },
    {
      title: "Dedicated Medical Professional",
      description: `A medical professional with relevant qualifications and mountain experience, travelling with your group. Priced per day for the entire group, not per person — add ${f.days} days to cover the whole trek.`,
      unit: "day",
      pricePerUnit: 75,
    },
  ];
}

// ---------------------------------------------------------------------------
// Page sections, SEO and price
// ---------------------------------------------------------------------------

export function buildCustomSections(slug: string, f: Facts) {
  const all = [{ heading: "Trip Highlights", content: labelled(buildHighlights(f)) }, ...buildSections(f)];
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

export function buildSectionData(t: LangtangTrek, f: Facts) {
  const where = list(f.areaList.map((a) => AREA[a]));
  return {
    itinerary: {
      heading: "Itinerary",
      description: `Day by day from your arrival in Kathmandu to departure on day ${f.days}, with the elevation and accommodation of every overnight stop on ${where}.`,
    },
    inEx: {
      heading: "Inclusions & Exclusions",
      description: `Airport transfers, Kathmandu hotel nights, transport on the route, ${f.campNights ? "teahouse and camping accommodation with a full crew" : "teahouse accommodation"}, all trekking meals, the national park permits, a licensed guide and porters are included. International flights, insurance, city lunches and dinners and personal expenses are not.`,
    },
    pricing: {
      heading: "Pricing",
      description: "Per-person pricing by group size for the services listed in the inclusions, with no hidden charges.",
    },
    addons: { heading: "Add-ons", description: "Optional extras you can add to this trek at an additional cost." },
    faqs: {
      heading: "Frequently Asked Questions",
      description: `Quick answers to common questions about the ${t.title}.`,
    },
    gallery: {
      heading: "Gallery",
      description: `Photos from Big Sky Treks departures on ${where}.`,
    },
    map: {
      heading: "Route Map",
      description: `Every overnight stop from Kathmandu to ${where} and back, pinned at its exact location. Tap a marker for the place and where you stay.`,
    },
    fixedDepartures: {
      heading: "Fix Departure",
      description: "This trek runs every week on the selected day. Choose custom dates for one-off departures.",
    },
  };
}

const KEYWORDS: Record<Area, string[]> = {
  langtang: ["Langtang Valley Trek", "Kyanjin Gompa", "Kyanjin Ri"],
  gosaikunda: ["Gosaikunda Lake Trek", "Gosaikunda", "Laurebina"],
  tamang: ["Tamang Heritage Trail", "Gatlang", "Briddim homestay"],
  helambu: ["Helambu Trek", "Helambu Circuit", "Tharepati"],
  "ama-yangri": ["Ama Yangri Trek", "Ama Yangri", "Tarkeghyang"],
  ganja: ["Ganja La Pass Trek", "Ganja La", "Langtang camping trek"],
};

const TAGS: Record<Area, string> = {
  langtang: "Langtang Valley",
  gosaikunda: "Gosaikunda",
  tamang: "Tamang Heritage Trail",
  helambu: "Helambu",
  "ama-yangri": "Ama Yangri",
  ganja: "Ganja La",
};

export function buildMeta(t: LangtangTrek, f: Facts) {
  const hasDays = /\d+ Days$/.test(t.title);
  const base = t.title.replace(" – ", " ");
  const titles = hasDays
    ? [`${base} – Itinerary, Cost & Permits`, `${base} – Itinerary & Cost`, `${base} Itinerary`, base]
    : [`${t.title} – ${f.days} Days`, `${f.days}-Day ${t.title}`, t.title];
  const title = titles.find((x) => x.length <= 70) ?? titles.at(-1)!;
  const where = list(f.areaList.map((a) => TAGS[a]));
  const top = `${f.highest.name} (${m(f.highest.elevation)})`;
  const reach = where.includes(f.highest.name.replace(" Pass", "")) ? ` (${m(f.highest.elevation)})` : `, up to ${top}`;
  const candidates = [
    `${f.days}-day trek from Kathmandu: ${where}${reach}${f.tourDay ? ", with a Kathmandu tour day" : ""}. Permits, guide, porters, lodges and transport included.`,
    `${f.days}-day trek from Kathmandu: ${where}${reach}. Permits, guide, porters and lodges included.`,
    `${f.days}-day trek: ${where}${reach}. Permits, guide and porters included.`,
    `${f.days}-day trek: ${where}. Guide, porters and permits included.`,
  ];
  const keywords = [base, `${f.days} day ${familyOf(t.title).replace(/ Trek$/, "")} trek`, ...f.areaList.flatMap((a) => KEYWORDS[a]), "Langtang National Park", "Langtang region trekking package"];
  const tags = [...f.areaList.map((a) => TAGS[a]), "Langtang Region", "Nepal Trekking", ...(f.campNights ? ["Camping Trek"] : [])];
  return {
    title,
    description: candidates.find((d) => d.length <= 160) ?? candidates.at(-1)!,
    keywords: [...new Set(keywords)].join(", "),
    tags: [...new Set(tags)].join(", "),
  };
}

/**
 * The "from" price (largest group), built from the cost of what the
 * itinerary uses and calibrated so the standard 10-day Langtang Valley trek
 * comes out at the US$750 on the existing Langtang Valley page. These are a
 * starting point to review, not a quote from the price list.
 */
const COST = {
  fixed: 90, // permits, TIMS, airport transfers, duffel, map, gift, farewell dinner
  kathmanduNight: 40, // hotel with breakfast
  tourDay: 40, // guide and vehicle for the sightseeing day
  lodgeNight: 70, // lodge, three meals and the guide and porter share
  highNight: 10, // supplement for each lodge night at 3,800 m or higher
  campNight: 175, // tents, cook, kitchen crew, extra porters, food and fuel
  driveLeg: 30, // each drive to or from a trailhead
  sundarijalLeg: 15, // the hour's drive to or from Sundarijal
};

export function basePrice(f: Facts): number {
  const legs = f.transport.reduce((sum, x) => sum + (x.includes("Sundarijal") ? COST.sundarijalLeg : COST.driveLeg), 0);
  return round50(
    COST.fixed +
      legs +
      COST.kathmanduNight * f.kathmanduNights +
      (f.tourDay ? COST.tourDay : 0) +
      COST.lodgeNight * f.lodgeNights +
      COST.highNight * f.highNights +
      COST.campNight * f.campNights,
  );
}

/** Group-size bands as on the other Langtang-region pages, with the small-group supplement scaled by the trek's length. */
export function pricingTiers(f: Facts): [string, number][] {
  const base = basePrice(f);
  return [
    ["1-1", round50(base + 50 * f.days)],
    ["2-5", round50(base + 20 * f.days)],
    ["6-15", round50(base + 8 * f.days)],
    ["16-20", base],
  ];
}

export { GANJA_LA, LAUREBINA_LA };
