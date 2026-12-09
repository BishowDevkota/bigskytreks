import { sectionId } from "../new-treks/content";
import { m, p } from "../new-treks/types";
import { KATHMANDU, LARKE_LA, THORONG_LA } from "./places";
import { MANASLU_TREKS, type Exit, type Kind, type ManasluTrek } from "./stages";

/**
 * Everything on a Manaslu-family page apart from the itinerary itself, derived
 * from the stages so the overview, inclusions and FAQs can never disagree with
 * the day-by-day route.
 */

const WORDS = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
];
const TENS = ["", "", "twenty", "thirty"];
const word = (n: number) => (n <= 20 ? WORDS[n] : n < 40 ? `${TENS[Math.floor(n / 10)]}${n % 10 ? `-${WORDS[n % 10]}` : ""}` : String(n));
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const plural = (n: number, one: string, many = `${one}s`) => `${word(n)} ${n === 1 ? one : many}`;

/** "a, b and c" */
const list = (items: string[]) => (items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);

export function analyse(t: ManasluTrek) {
  const keys = t.stages.map((s) => s.key);
  const has = (k: string) => keys.includes(k);
  const tags = new Set(t.stages.flatMap((s) => s.tags ?? []));
  const stays = t.stages.flatMap((s) => (s.stay ? [s.stay] : []));
  const isCity = (name: string) => name === KATHMANDU.name || name === "Pokhara";
  const points = [...stays, ...t.stages.flatMap((s) => (s.highPoint ? [s.highPoint] : []))];
  return {
    kind: t.kind,
    exit: t.exit,
    keys,
    has,
    tag: (x: string) => tags.has(x),
    days: t.stages.length,
    kathmanduNights: stays.filter((s) => s.name === KATHMANDU.name).length,
    pokharaNights: stays.filter((s) => s.name === "Pokhara").length,
    teahouseNights: stays.filter((s) => !isCity(s.name)).length,
    /** Every village slept at on the trek, in route order. */
    overnightStops: [...new Set(stays.filter((s) => !isCity(s.name)).map((s) => s.name))],
    walkingDays: t.stages.filter((s) => s.walkHours > 0).length,
    manaslu: has("larke-la"),
    tsum: has("nile-mu-gompa"),
    annapurna: has("thorong-la"),
    passDay: keys.indexOf("larke-la") + 1,
    thorongDay: keys.indexOf("thorong-la") + 1,
    muGompaDay: keys.indexOf("nile-mu-gompa") + 1,
    /** A rest and sightseeing day in Kathmandu before the drive out. */
    tourDay: has("kathmandu-tour"),
    /** Namrung to Samagaun split with a night at Lho. */
    lhoNight: has("namrung-lho"),
    samagaunAcc: has("samagaun-acclimatisation"),
    samdoAcc: has("samdo-acclimatisation"),
    lungdang: has("chhokangparo-lungdang"),
    /** The jeep goes beyond Machha Khola to Jagat. */
    jagatJeep: has("ktm-jagat"),
    /** A hotel night in Pokhara between the circuit and the Annapurna side trek. */
    midPokhara: tags.has("pokhara-night"),
    transport: [...new Set(t.stages.flatMap((s) => (s.transport ? [s.transport] : [])))],
    jomsomFlight: t.stages.some((s) => s.jomsomFlight),
    hotSprings: tags.has("tatopani") || tags.has("jhinu"),
    highest: points.reduce((a, b) => (b.elevation > a.elevation ? b : a)),
  };
}

export type Facts = ReturnType<typeof analyse>;

const labelled = (items: [string, string][]) =>
  `<ul>${items.map(([k, v]) => `<li><p><strong>${k}:</strong> ${v}</p></li>`).join("")}</ul><p></p>`;

/** The other versions of the same trek, for the "difference between" answers. */
const siblings = (f: Facts) => MANASLU_TREKS.filter((o) => o.kind === f.kind).sort((a, b) => a.stages.length - b.stages.length);

/** Where the oximeter checks start. */
const checksFrom = (f: Facts) => (f.tsum ? "Chhokangparo" : "Samagaun");

const ROUTE_NAME: Record<Kind, string> = {
  manaslu: "the Manaslu Circuit",
  tsum: "the Tsum Valley trek",
  "manaslu-tsum": "the Manaslu Circuit and Tsum Valley",
  "manaslu-annapurna": "the Manaslu and Annapurna circuits",
  "manaslu-tsum-annapurna": "the Tsum Valley and the Manaslu and Annapurna circuits",
};

/** What each Annapurna combination does after the Thorong La. */
const EXIT_DOES: Record<Exit, string> = {
  muktinath: "walks down from Muktinath through Kagbeni to Jomsom and drives down the Kali Gandaki to Pokhara",
  poonHill: "drives down the Kali Gandaki to the Tatopani hot springs and climbs to Ghorepani for the sunrise from Poon Hill",
  ghandruk: "drives down to Tatopani, climbs to Ghorepani and Poon Hill, and walks on through Tadapani to the Gurung village of Ghandruk",
  australianCamp: "crosses Poon Hill, walks through Ghandruk and Landruk to Australian Camp and finishes through Dhampus",
  abc: "drives round to Pokhara and walks up the Modi Khola into the Annapurna Sanctuary to Annapurna Base Camp",
  mardi: "drives round to Pokhara and climbs the Mardi Himal ridge to its Upper Viewpoint beneath Machhapuchhre",
  abcMardi: "drives round to Pokhara for our Mardi Himal and Annapurna Base Camp loop",
};

/** Short label for each finish, for lists of the versions. */
const EXIT_LABEL: Record<Exit, string> = {
  muktinath: "via Muktinath and Jomsom",
  poonHill: "with Ghorepani Poon Hill",
  ghandruk: "with Poon Hill and Ghandruk",
  australianCamp: "with Australian Camp and Dhampus",
  abc: "with Annapurna Base Camp",
  mardi: "with Mardi Himal",
  abcMardi: "with ABC and Mardi Himal",
};

/** The permits each route needs, as named in the inclusions. */
function permitList(f: Facts): string[] {
  return [
    ...(f.manaslu ? ["Manaslu Restricted Area Permit"] : []),
    ...(f.tsum ? ["Tsum Valley Restricted Area Permit"] : []),
    "Manaslu Conservation Area Permit (MCAP)",
    ...(f.manaslu ? ["Annapurna Conservation Area Permit (ACAP)"] : []),
    ...(f.annapurna ? ["TIMS card"] : []),
  ];
}

/** Where the walking starts and how the trek gets back to Kathmandu. */
const walkStart = (f: Facts) => (f.jagatJeep ? "Jagat" : "Machha Khola");

// ---------------------------------------------------------------------------
// Overview and highlights
// ---------------------------------------------------------------------------

export function buildOverview(t: ManasluTrek, f: Facts): string {
  const title = `<strong>${t.title}</strong>`;
  const intro: Record<Kind, string> = {
    manaslu: `The ${title} is a full loop around <strong>Manaslu (8,163 m)</strong>, the eighth-highest mountain in the world, starting and finishing in Kathmandu. From the roadhead at Machha Khola you walk up the subtropical gorge of the Budhi Gandaki into the Tibetan Buddhist villages of Lho, Samagaun and Samdo, cross the <strong>Larke La Pass (5,106 m)</strong> — one of the longest and highest pass days in Nepal — and descend to Dharapani on the Annapurna Circuit for the drive back to the city.`,
    tsum: `The ${title} follows the Budhi Gandaki north from ${walkStart(f)} and turns east into the Tsum Valley, a hidden Tibetan Buddhist valley on the border with Tibet that was opened to trekkers only in 2008. You walk up through Chumling and Chhokangparo, past Milarepa's Cave and the nunnery of Rachen Gompa, to <strong>Mu Gompa (3,700 m)</strong>, the largest monastery in the valley, and return the same way — a trek through living culture rather than over high passes, starting and finishing in Kathmandu.`,
    "manaslu-tsum": `The ${title} joins the two great treks of the Manaslu region. From ${walkStart(f)} you walk up the Budhi Gandaki and turn east into the hidden Tsum Valley as far as <strong>Mu Gompa (3,700 m)</strong> near the Tibetan border, then return to the main valley and walk all the way around <strong>Manaslu (8,163 m)</strong>, through Samagaun and Samdo and over the <strong>Larke La Pass (5,106 m)</strong> to Dharapani, starting and finishing in Kathmandu.`,
    "manaslu-annapurna": `The ${title} links two of the great circuits of the Nepal Himalaya on foot. You walk all the way around <strong>Manaslu (8,163 m)</strong>, up the Budhi Gandaki and over the <strong>Larke La Pass (5,106 m)</strong>, and instead of driving out at Dharapani you turn up the Marsyangdi on the Annapurna Circuit, through Chame and Manang and over the <strong>Thorong La (5,416 m)</strong> to Muktinath. After the second pass the trek ${f.exit ? EXIT_DOES[f.exit] : ""}, then returns to Kathmandu.`,
    "manaslu-tsum-annapurna": `The ${title} is the grand traverse of central Nepal. From the Budhi Gandaki you turn east into the hidden Tsum Valley as far as <strong>Mu Gompa (3,700 m)</strong>, walk all the way around <strong>Manaslu (8,163 m)</strong> over the <strong>Larke La Pass (5,106 m)</strong>, and carry on up the Marsyangdi on the Annapurna Circuit, through Manang and over the <strong>Thorong La (5,416 m)</strong> to Muktinath. After the second pass the trek ${f.exit ? EXIT_DOES[f.exit] : ""}, then returns to Kathmandu.`,
  };

  const version = (() => {
    if (f.kind === "manaslu") {
      if (f.samdoAcc)
        return "This is the slowest and safest version: it starts with a rest day in Kathmandu and a guided tour of the valley's heritage sites while your permits are finalised, takes a short day to Lho beneath Ribung Gompa, and has two full acclimatisation days, at Samagaun and Samdo, before the pass.";
      if (f.tourDay)
        return "This version starts with a rest day in Kathmandu and a guided tour of the valley's heritage sites while your permits are finalised, then takes a short day to Lho beneath Ribung Gompa and a full acclimatisation day at Samagaun before the pass.";
      return "This version drives to the trailhead the morning after you arrive, then keeps the gentler pace on the trail: a short day to Lho beneath Ribung Gompa and a full acclimatisation day at Samagaun before the pass.";
    }
    if (f.kind === "tsum") {
      if (f.jagatJeep)
        return "This is the fastest version: it takes the jeep track beyond Machha Khola as far as Jagat in both directions, saving a day each way, and walks the valley itself at the standard pace.";
      if (f.lungdang)
        return "This version adds a rest day and guided tour in Kathmandu before the drive out and, on the way back down, a night at the Gumba Lungdang nunnery beneath the Ganesh Himal.";
      return "This version walks the whole way from Machha Khola and back, including the gorge of the Budhi Gandaki and its hot springs at Tatopani.";
    }
    if (f.kind === "manaslu-tsum") {
      if (f.jagatJeep)
        return "This is the fastest version: it takes the jeep as far as Jagat and walks from Namrung to Samagaun in one long day, with the days in Tsum doing the work of an acclimatisation day.";
      if (f.lungdang)
        return "This is the most complete version: it adds a night at the Gumba Lungdang nunnery beneath the Ganesh Himal and a full acclimatisation day at Samagaun before the pass.";
      return "This version walks in from Machha Khola and stops at Lho beneath Ribung Gompa on the way to Samagaun, with the days in Tsum doing the work of an acclimatisation day.";
    }
    return `At ${word(f.days)} days, ${word(f.walkingDays)} of them on foot, it is a trek for fit, experienced walkers with time to spare.`;
  })();

  const nights = [
    `${word(f.kathmanduNights)} hotel nights in Kathmandu`,
    ...(f.pokharaNights ? [`${plural(f.pokharaNights, "hotel night")} in Pokhara`] : []),
    `${word(f.teahouseNights)} ${f.tsum ? "teahouse and monastery-guesthouse" : "teahouse"} nights with all meals on the trail`,
  ];
  return p(
    intro[f.kind],
    `${version} Airport transfers, ${nights.join(", ")}, the restricted-area and conservation-area permits, a licensed guide, porters and the transport on the route are included.`,
  );
}

const HL = {
  larkeLa: ["Larke La Pass (5,106 m)", "Cross one of the longest and highest pass days in Nepal at dawn, with Himlung Himal, Cheo Himal, Kang Guru and Annapurna II spread out on the far side."],
  manaslu: ["Manaslu (8,163 m)", "Walk all the way around the world's eighth-highest mountain, with its summit filling the view from Lho, Samagaun and Bhimtang."],
  samagaun: ["Samagaun and Birendra Lake", "Time in the largest village of the upper valley, with the walk to the glacial lake below Manaslu or up to Pungyen Gompa."],
  gorge: ["The Budhi Gandaki Gorge", "Follow a wild river gorge from rice terraces and waterfalls to alpine pasture, crossing it again and again on long suspension bridges, with a stop at the Tatopani hot springs."],
  kathmandu: ["Kathmandu's Heritage Sites", "A guided day at Pashupatinath, Boudhanath, Swayambhunath and Kathmandu Durbar Square before you head for the mountains."],
  villages: ["Tibetan Buddhist Villages", "Mani walls, chortens, prayer wheels and gompas in Lho, Samagaun and Samdo, the last village before the Tibetan border."],
  samdo: ["Two Acclimatisation Days", "Full days at Samagaun and Samdo before the pass — the safest pace on the Manaslu Circuit, with a day in hand for the weather."],
  muGompa: ["Mu Gompa (3,700 m)", "Sleep beside the largest monastery in the Tsum Valley, at the end of the trail a few kilometres from the Tibetan border."],
  milarepa: ["Milarepa's Cave and Rachen Gompa", "Visit the cave where the Tibetan poet-saint Milarepa is said to have meditated, and the great nunnery of Rachen Gompa."],
  tsumVillages: ["The Hidden Valley of Tsum", "Chhokangparo, Chhule and Nile: barley terraces, long mani walls and stone villages in a valley opened to trekkers only in 2008."],
  tsumCulture: ["Tibetan Buddhist Culture", "Mani walls, chortens and kani gates in every village, in a valley whose people have long kept a pledge against hunting and animal slaughter."],
  chumling: ["Chumling and the Siyar Khola", "Walk the forested gorge of the Siyar Khola into lower Tsum, where Chumling's old gompa and chortens stand among terraced fields."],
  lungdang: ["Gumba Lungdang", "A night at a remote nunnery on a ridge facing the Ganesh Himal, with the evening prayers and a sunrise you will not forget."],
  thorongLa: ["Thorong La Pass (5,416 m)", "Cross the second great pass of the trek, one of the highest trekking passes in the world, from Manang over into Mustang."],
  manang: ["Manang and the Upper Pisang Trail", "Walk the high trail through Ghyaru and Ngawal, with Annapurna II, III and IV and Gangapurna across the valley, to the old trading village of Manang."],
} satisfies Record<string, [string, string]>;

const EXIT_HL: Record<Exit, [string, string]> = {
  muktinath: ["Muktinath, Kagbeni and Jomsom", "Visit the temple of the 108 water spouts, sacred to Hindus and Buddhists, and walk down through medieval Kagbeni to Jomsom beneath Nilgiri."],
  poonHill: ["Poon Hill Sunrise (3,210 m)", "Dhaulagiri, Annapurna I and a skyline of snow peaks light up at dawn, after a soak in the Tatopani hot springs."],
  ghandruk: ["Poon Hill and Ghandruk", "Sunrise from Poon Hill, a night beneath Machhapuchhre at Tadapani and a stay in Ghandruk, one of the largest Gurung villages in Nepal."],
  australianCamp: ["Australian Camp and Dhampus", "Walk out through Ghandruk and Landruk to the meadow of Australian Camp, with sunrise over the whole Annapurna range, and down through Dhampus."],
  abc: ["Annapurna Base Camp (4,130 m)", "Stand in the Annapurna Sanctuary, ringed by Annapurna I, Annapurna South, Hiunchuli and Machhapuchhre, and soak in the Jhinu Danda hot springs on the way out."],
  mardi: ["The Mardi Himal Ridge", "Climb from rhododendron forest to the Upper Viewpoint (4,200 m), face to face with the fishtail summit of Machhapuchhre."],
  abcMardi: ["Mardi Himal and Annapurna Base Camp", "Climb the Mardi Himal ridge to its base camp below Machhapuchhre, then cross via Landruk into the Annapurna Sanctuary."],
};

export function buildHighlights(f: Facts): [string, string][] {
  switch (f.kind) {
    case "manaslu":
      return [HL.larkeLa, HL.manaslu, HL.samagaun, HL.gorge, f.samdoAcc ? HL.samdo : f.tourDay ? HL.kathmandu : HL.villages];
    case "tsum":
      return [
        HL.muGompa,
        HL.milarepa,
        HL.tsumVillages,
        f.lungdang ? HL.lungdang : f.jagatJeep ? HL.chumling : HL.gorge,
        f.tourDay ? HL.kathmandu : HL.tsumCulture,
      ];
    case "manaslu-tsum":
      return [HL.larkeLa, HL.muGompa, HL.milarepa, HL.manaslu, f.lungdang ? HL.lungdang : HL.villages];
    case "manaslu-annapurna":
      return [HL.larkeLa, HL.thorongLa, HL.manaslu, HL.manang, EXIT_HL[f.exit!]];
    case "manaslu-tsum-annapurna":
      return [HL.larkeLa, HL.thorongLa, HL.muGompa, HL.manaslu, EXIT_HL[f.exit!]];
  }
}

// ---------------------------------------------------------------------------
// Detail sections
// ---------------------------------------------------------------------------

export function buildSections(f: Facts): { heading: string; content: string }[] {
  const abc = f.exit === "abc" || f.exit === "abcMardi";

  const bestTime = f.manaslu
    ? p(
        `<strong>October and November</strong> are the best months: clear skies, settled weather and the most reliable conditions on the ${f.annapurna ? "Larke La and the Thorong La" : "Larke La"}. <strong>March to May</strong> is the second season — warmer, with rhododendrons in flower in the forests ${f.annapurna ? "of both valleys" : "below Namrung"}, but more afternoon cloud. In either season fresh snow can close ${f.annapurna ? "either pass" : "the pass"} for a day or two, and your guide will wait ${f.annapurna ? "below it" : "at Samdo or Dharamsala"} rather than cross in bad weather.${f.days >= 25 ? " On a trek this long, autumn departures in late September or early October leave the most margin before the cold of December." : ""}`,
        `From <strong>December to February</strong> the ${f.annapurna ? "passes are" : "pass is"} often snowbound and lodges near ${f.annapurna ? "Dharamsala and Thorong Phedi" : "Samdo and Dharamsala"} close, so we run this trek in winter only on request and with flexible dates. The <strong>monsoon</strong> (June to August) brings heavy rain, leeches and landslides to the Budhi Gandaki gorge and the road to ${walkStart(f)}, and cloud hides the mountains most days.${abc ? " On the sanctuary trail, the section between Deurali and Machhapuchhre Base Camp carries avalanche risk after heavy snow, mainly from January to April." : ""}`,
      )
    : p(
        "<strong>March to May</strong> and <strong>September to November</strong> are the best seasons. Autumn brings the clearest skies and the harvest in the barley fields of upper Tsum; spring is warmer, with rhododendrons in flower in the forest between Lokpa and Chumling.",
        `Because the trek crosses no high pass and goes no higher than ${m(f.highest.elevation)}, it can also be walked in early December, when nights at Mu Gompa are bitterly cold but the skies are usually clear. From January to February snow can lie in upper Tsum and some lodges close. The <strong>monsoon</strong> (June to August) brings heavy rain, leeches and landslides to the Budhi Gandaki gorge and the road to ${walkStart(f)}${f.jagatJeep ? ", and the jeep track beyond Machha Khola is often closed" : ""}.`,
      );

  const longDays = f.jagatJeep
    ? "Two days are spent almost entirely in a jeep, around ten hours each on a rough mountain track."
    : "The first walking days through the Budhi Gandaki gorge are long — 20 to 22 km and around eight hours each.";
  const difficulty = (() => {
    if (f.kind === "tsum")
      return p(
        `This is a <strong>moderate</strong> trek. Over ${f.days} days you walk on ${f.walkingDays} of them, from three to seven hours a day, and the highest point is <strong>Mu Gompa (3,700 m)</strong> on day ${f.muGompaDay}. There is no high pass, but the trail is steep in places — the climbs out of the Budhi Gandaki to Lokpa and through the Lungwa Khola below Chumling — and ${f.jagatJeep ? "two days are spent almost entirely in a jeep on a rough mountain track" : "the days through the gorge from Machha Khola are long, at around eight hours"}.${f.lungdang ? " The climb to Gumba Lungdang gains some 700 m in three hours, and the day back down to Lokpa is around seven hours." : ""}`,
        "No technical skills are needed, and the trek suits anyone who is fit and comfortable walking six or seven hours on consecutive days. Previous experience of multi-day hiking helps, and a few weeks of preparation — long hill walks, stairs and a loaded daypack — make the steep sections much more enjoyable. Nights above 3,000 m are cold, and the altitude at Mu Gompa is enough to feel, so walk slowly and drink plenty.",
      );
    const pace = f.kind === "manaslu"
      ? `${longDays} The days above Namrung are short, about four hours each, to let your body adjust.`
      : f.tsum
        ? `${longDays} The days in the Tsum Valley, up to Mu Gompa (3,700 m), are shorter and do the work of acclimatisation before the circuit.`
        : `${longDays} The days above Namrung are short, about four hours each, to let your body adjust.`;
    return p(
      `This is a <strong>challenging</strong> trek. Over ${f.days} days you walk on ${f.walkingDays} of them, from three to ten hours a day. ${pace} The crux is the <strong>Larke La Pass (5,106 m)</strong> on day ${f.passDay}: around 24 km and ten hours with a pre-dawn start, about 630 m of ascent and nearly 1,400 m of descent, followed by a 25 km day down to Dharapani.${f.annapurna ? ` The second pass, the <strong>Thorong La (5,416 m)</strong> on day ${f.thorongDay}, is higher but shorter: around nine hours from Thorong Phedi with 1,000 m of ascent and 1,600 m of descent to Muktinath.` : ""}`,
      `${f.annapurna ? `The length is as much of a challenge as the altitude: ${word(f.walkingDays)} walking days with very few rest days, so you should be fit, ideally have trekked above 4,000 m before, and be ready for the routine of a long expedition.` : `You should be fit and ideally have trekked above 3,500 m before${f.samdoAcc ? "; with two acclimatisation days this is the gentlest of our Manaslu itineraries" : ""}.`} No technical climbing skills are needed, but you should be comfortable walking eight hours or more on consecutive days over rough, steep ground. Two to three months of preparation — long hill walks, stairs and a loaded daypack — is ideal, and trekking poles are essential for the descent from ${f.annapurna ? "each pass" : "the pass"}.`,
    );
  })();

  const permitRules =
    "Restricted-area permits are only issued through a registered agency to groups of at least two trekkers walking with a licensed guide, and they are checked at checkposts along the way, starting at Jagat. We need a scan of your passport and a passport photo to arrange them.";
  const permitsText = f.kind === "tsum"
    ? `The Tsum Valley is a <strong>restricted area</strong>, and the trek needs the <strong>Tsum Valley Restricted Area Permit</strong> and the <strong>Manaslu Conservation Area Permit (MCAP)</strong>. Both are included. ${permitRules}`
    : `The upper Budhi Gandaki is a <strong>restricted area</strong>, and the trek needs ${f.tsum ? "four" : "three"} permits: the <strong>Manaslu Restricted Area Permit</strong>${f.tsum ? ", the <strong>Tsum Valley Restricted Area Permit</strong>" : ""}, the <strong>Manaslu Conservation Area Permit (MCAP)</strong> and, from the descent of the Larke La onward, the <strong>Annapurna Conservation Area Permit (ACAP)</strong>${f.annapurna ? ", together with a <strong>TIMS card</strong> for the Annapurna Circuit" : ""}. All are included. ${permitRules}`;
  const transportText = (() => {
    const parts = f.transport.map((x) => x.charAt(0).toLowerCase() + x.slice(1));
    const road = f.jagatJeep
      ? "The track beyond Machha Khola to Jagat is rough and narrow and can close after heavy rain or a landslide; if it does, your guide adjusts the itinerary on the trail."
      : "The last few hours of the drive in follow a rough, narrow track up the Budhi Gandaki and can take longer after rain or landslides.";
    return `Transport is included throughout: airport transfers by private vehicle${f.tourDay ? " and the Kathmandu sightseeing tour" : ""}, ${list(parts)}. ${road}${f.annapurna ? " Flights from Pokhara to Kathmandu, and from Jomsom where the route drives from there, are available as add-ons." : " A private jeep for the drives can be arranged at extra cost."}`;
  })();
  const permits = p(permitsText, transportText);

  const packing = p(
    f.manaslu
      ? `For the ${f.annapurna ? "two passes" : "Larke La"} you need proper cold-weather kit: a <strong>down jacket</strong> rated to around -15°C, a waterproof and windproof shell jacket and trousers, a fleece, thermal base layers, trekking trousers, a warm hat and sun hat, liner and insulated gloves, and four or five pairs of wool socks. A <strong>sleeping bag rated to -10°C</strong> or colder is essential for ${f.annapurna ? "Dharamsala and Thorong Phedi" : "Samdo and Dharamsala"}, where nights are well below freezing.`
      : "Nights in upper Tsum are cold, so bring a <strong>down jacket</strong> rated to around -10°C, a waterproof and windproof shell jacket and trousers, a fleece, thermal base layers, trekking trousers, a warm hat and sun hat, gloves and four or five pairs of wool socks. A <strong>sleeping bag rated to -10°C</strong> is recommended for Mu Gompa and Chhokangparo, where nights in autumn drop below freezing.",
    `Bring broken-in waterproof boots, camp shoes, trekking poles, a 30–35 litre daypack, a headlamp${f.manaslu ? " for the pre-dawn start on pass day" : ""}, category 3–4 sunglasses, high-SPF sunscreen and lip balm, a water bottle with purification tablets or a filter, a personal first aid kit with blister care, a power bank and a quick-dry towel.${f.manaslu ? " In November and in spring, lightweight microspikes are useful on icy descents after fresh snow." : ""}${f.hotSprings ? " Pack swimwear for the hot springs." : ""} Your porter carries 10–12 kg of your kit in the duffel bag we provide; the rest can stay at your Kathmandu hotel, and down jackets and sleeping bags can be hired in Thamel.`,
  );

  const hotels = f.pokharaNights
    ? `a hotel in Kathmandu for ${word(f.kathmanduNights)} nights and in Pokhara for ${plural(f.pokharaNights, "night")}, with breakfast,`
    : `a hotel in Kathmandu for ${word(f.kathmanduNights)} nights with breakfast,`;
  const lodges = (() => {
    if (f.kind === "tsum")
      return `Lodges in the Tsum Valley are simple, family-run houses, often with shared toilets and bucket showers; at Mu Gompa${f.lungdang ? " and Gumba Lungdang" : ""} you stay in the monastery's own guesthouse.`;
    const tsum = f.tsum ? `Lodges in the Tsum Valley are simple, family-run houses, and at Mu Gompa${f.lungdang ? " and Gumba Lungdang" : ""} you sleep in the monastery's own guesthouse. ` : "";
    const ann = f.annapurna ? " On the Annapurna side the lodges are larger and better equipped, with hot showers and long menus in most villages." : "";
    return `${tsum}On the circuit, the lodges at Namrung, Samagaun and Bhimtang are the most comfortable; those at Deng, Samdo and above all Dharamsala are basic, with shared toilets and few or no hot showers.${ann}`;
  })();
  const accommodation = p(
    `You stay in ${hotels} and in <strong>teahouses</strong> — family-run trekking lodges — for the ${word(f.teahouseNights)} nights on the trek. Rooms are twin-bedded with mattresses and blankets, and evenings are spent around the stove in a shared dining room. ${lodges}`,
    "Breakfast, lunch and dinner are included on the trek, ordered from the lodge menu: dal bhat, noodles, potatoes, soups, momos, eggs, porridge and Tibetan bread. Menus get shorter and prices higher the further you are from the road. Tap and stream water must be treated — bring purification tablets or a filter, or buy boiled water from the lodges — rather than buying plastic bottles. Hot showers, Wi-Fi, charging and snacks are paid for locally.",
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
  const answer = (() => {
    if (f.annapurna)
      return `In Kathmandu. We meet you at Tribhuvan International Airport on day 1 and take you to your hotel. The walking starts at Machha Khola, about seven hours' drive from the city, and finishes in Pokhara on day ${f.days - 2}, where a hotel night is included; on day ${f.days - 1} the tourist bus takes you back to Kathmandu, and on day ${f.days} we drive you to the airport.`;
    const out =
      f.kind === "tsum"
        ? `back down the same valley to ${walkStart(f)}, where ${f.jagatJeep ? "the jeep" : "the road"} takes you back to the city`
        : "around Manaslu to Dharapani, where the route joins the Annapurna Circuit for the drive back via Besisahar";
    return `In Kathmandu. We meet you at Tribhuvan International Airport on day 1 and take you to your hotel, and drive you back to the airport on day ${f.days}. The walking runs from ${walkStart(f)}, ${f.jagatJeep ? "about ten hours' drive from the city by jeep" : "about seven hours' drive from the city"}, ${f.tsum ? "into the Tsum Valley as far as Mu Gompa and " : ""}${out}.`;
  })();
  return { question: "Where does the trek start and finish?", answer };
}

function versions(f: Facts): Faq {
  const lengths = siblings(f).map((o) => o.stages.length);
  const days = `${list(lengths.map(String))}-day`;
  switch (f.kind) {
    case "manaslu":
      return {
        question: `What is the difference between the ${days} itineraries?`,
        answer: "All three walk the same route over the same pass, with a night at Lho and a full acclimatisation day at Samagaun. The 14-day trek drives to the trailhead the morning after you arrive. The 15-day trek adds a rest and sightseeing day in Kathmandu before the drive out. The 16-day trek has that day too, and a second acclimatisation day at Samdo before the Larke La — the safest pace of the three.",
      };
    case "tsum":
      return {
        question: `What is the difference between the ${days} itineraries?`,
        answer: "All three go up the valley to Mu Gompa, past Milarepa's Cave and Rachen Gompa, and walk the valley itself at the same pace. The 14-day trek walks the whole way from Machha Khola and back. The 12-day trek takes the jeep track beyond Machha Khola as far as Jagat in both directions, saving a day each way. The 16-day trek walks from Machha Khola like the 14-day, and adds a sightseeing day in Kathmandu and a night at the Gumba Lungdang nunnery beneath the Ganesh Himal.",
      };
    case "manaslu-tsum":
      return {
        question: `What is the difference between the ${days} itineraries?`,
        answer: "All three go up the Tsum Valley to Mu Gompa and then around Manaslu over the Larke La. The 18-day trek takes the jeep as far as Jagat and walks from Namrung to Samagaun in one long day. The 20-day trek walks in from Machha Khola and stops at Lho on the way to Samagaun. The 22-day trek adds a night at the Gumba Lungdang nunnery and a full acclimatisation day at Samagaun before the pass.",
      };
    default: {
      const others = siblings(f).map((o) => `${EXIT_LABEL[o.exit!]} (${o.stages.length} days)`);
      return {
        question: "How is this trek different from the other combinations?",
        answer: `Every version walks the same route for the first ${word(f.thorongDay)} days${f.tsum ? ", through the Tsum Valley," : ""} around Manaslu over the Larke La and up the Marsyangdi over the Thorong La to Muktinath. They differ in how they finish: ${list(others)}. This one ${EXIT_DOES[f.exit!]}.`,
      };
    }
  }
}

function versionDetail(f: Facts): Faq {
  if (f.kind === "manaslu") {
    if (f.samdoAcc)
      return {
        question: "Why is there a second acclimatisation day at Samdo?",
        answer: "Samdo (3,860 m) is the last village before the pass, and a second night there before Dharamsala (4,480 m) gives your body more time to adjust before the 5,106 m crossing. It also builds a spare day into the schedule: if snow or wind closes the Larke La, the group can wait without cutting anything else short. On the day itself your guide leads an acclimatisation hike above the village.",
      };
    if (f.tourDay)
      return {
        question: "What happens on the rest day in Kathmandu?",
        answer: "It gives you a day to recover from the flight while your guide finalises the restricted-area permit, which can only be issued once you are in Nepal with your visa. You spend it on a guided tour by private vehicle of Pashupatinath, Boudhanath, Swayambhunath and Kathmandu Durbar Square, with time afterwards to pick up any last pieces of kit in Thamel. Entry fees to the heritage sites are paid locally.",
      };
    return {
      question: "Is there time for sightseeing in Kathmandu?",
      answer: "Not on this version: the drive to Machha Khola leaves the morning after you arrive. If you would like a guided day at Kathmandu's heritage sites, choose the 15 or 16-day version of this trek, which adds a rest and sightseeing day before the drive, or add an extra night in Kathmandu at the end and ask us about a tour.",
    };
  }
  if (f.jagatJeep)
    return {
      question: "Does the jeep really go as far as Jagat?",
      answer: "In the main seasons, yes: the track up the Budhi Gandaki now continues beyond Machha Khola, past Khorlabesi and Tatopani, to Jagat. It is narrow and slow — the drive from Kathmandu takes around ten hours — and after heavy rain or a landslide the upper section can close. If that happens, you walk from wherever the jeep can reach, and your guide adjusts the following days on the trail. If you would rather walk the gorge, choose one of the longer versions, which start at Machha Khola.",
    };
  if (f.lungdang)
    return {
      question: "What is Gumba Lungdang like?",
      answer: "It is a small nunnery on a forested ridge in a side valley of Tsum, at 3,200 m, directly facing the snow peaks of the Ganesh Himal. The nuns run a simple guesthouse, and visitors can usually sit quietly at the back of the evening prayers. It is a steep three-hour climb from the valley floor at Domje, and well worth it for the setting and the sunrise.",
    };
  if (f.kind === "tsum")
    return {
      question: "Why walk from Machha Khola when the jeep goes further?",
      answer: "Because the gorge between Machha Khola and Jagat is one of the most beautiful sections of the trek — waterfalls, suspension bridges and the hot springs at Tatopani — and the jeep track through it is slow and rough. Walking it in both directions also gives your body a gentler start. If you are short on time, the 12-day version takes the jeep to Jagat.",
    };
  if (f.kind === "manaslu-tsum")
    return {
      question: "Why is there no acclimatisation day at Samagaun?",
      answer: "Because the Tsum Valley does that job. By the time you reach Samagaun you have spent several days above 3,000 m, with a night at Mu Gompa (3,700 m), and the route from there to the pass gains height slowly — Samdo, then Dharamsala. Your guide still checks everyone's oxygen saturation every evening, and if anyone needs it, the group takes an extra day. If you would like the rest day built in, choose the 22-day version.",
    };
  // Annapurna combinations: one question about the finish.
  const byExit: Record<Exit, Faq> = {
    muktinath: {
      question: "Can I fly from Jomsom to Pokhara instead of driving?",
      answer: "Yes. The itinerary drives from Jomsom to Pokhara by jeep, a long day down the Kali Gandaki gorge, but the 20-minute morning flight is available as an add-on. Flights from Jomsom only run early in the day and are often delayed by wind or cloud, so the Pokhara hotel night that follows gives a useful buffer.",
    },
    poonHill: {
      question: "How hard is the climb from Tatopani to Ghorepani?",
      answer: "It is a long day — around 17 km and eight hours, with almost 1,700 m of ascent on stone steps through Shikha and the rhododendron forest. After the two passes you will be fit and acclimatised, but start early and take it steadily. The sunrise from Poon Hill the next morning is the reward.",
    },
    ghandruk: {
      question: "What is there to see in Ghandruk?",
      answer: "Ghandruk is one of the largest Gurung villages in Nepal: slate-roofed stone houses and flagstone lanes, a Gurung museum with traditional tools and dress, and a monastery above the village. Many families here have served in the Gurkha regiments, and the views of Annapurna South, Hiunchuli and Machhapuchhre from the lodge terraces are superb.",
    },
    australianCamp: {
      question: "Why stay at Australian Camp?",
      answer: "For the view. Australian Camp is a grassy meadow on a ridge with one of the widest Himalayan panoramas near Pokhara — Annapurna South, Hiunchuli, Machhapuchhre, Annapurna II and Lamjung Himal in a single sweep — and sunrise from the lawn is unforgettable. The last morning walks down through the Gurung village of Dhampus to the road at Phedi.",
    },
    abc: {
      question: "Is the trail to Annapurna Base Camp safe from avalanches?",
      answer: "For most of the year, yes. The section between Deurali and Machhapuchhre Base Camp can be exposed to avalanches after heavy snow, mainly from January to April. Lodges and guides watch it closely, and if it is not safe your guide holds the group at Deurali or Himalaya until it is.",
    },
    mardi: {
      question: "Do we go to Mardi Himal Base Camp?",
      answer: "This itinerary goes to the Upper Viewpoint (4,200 m), which has the best view on the ridge and is where most groups turn round. The base camp at 4,500 m is a further two to three hours along the moraine; if you would like to include it, we can add a night at High Camp.",
    },
    abcMardi: {
      question: "Why go to Mardi Himal before Annapurna Base Camp?",
      answer: "The loop climbs the Mardi Himal ridge first, all the way to its base camp at 4,500 m, then drops through Landruk and enters the Annapurna Sanctuary from Chhomrong. That order keeps the long descents for the end and finishes at the Jhinu Danda hot springs. After the two passes you are well acclimatised for both.",
    },
  };
  return byExit[f.exit!];
}

function permitsFaq(f: Facts): Faq {
  if (f.kind === "tsum")
    return {
      question: "Do I need special permits and a guide?",
      answer: "Yes. The Tsum Valley is a restricted area, so you need the Tsum Valley Restricted Area Permit as well as the Manaslu Conservation Area Permit (MCAP). Restricted-area permits are only issued through a registered trekking agency to trekkers walking with a licensed guide. Both permits and the guide are included in this package.",
    };
  return {
    question: "Do I need special permits and a guide?",
    answer: `Yes. The route passes through ${f.tsum ? "two restricted areas" : "a restricted area"}, so you need the ${list(permitList(f))}. Restricted-area permits are only issued through a registered trekking agency to trekkers walking with a licensed guide. All of them, and the guide, are included in this package.`,
  };
}

function hardestDay(f: Facts): Faq {
  if (f.kind === "tsum")
    return {
      question: "How hard is the Tsum Valley trek?",
      answer: `It is a moderate trek with no high pass — the highest point is Mu Gompa at 3,700 m — but it is not an easy one. ${f.jagatJeep ? "The two jeep days are long and bumpy, and the" : "The days through the gorge from Machha Khola are long, and the"} climbs to Lokpa and out of the Lungwa Khola below Chumling are steep. If you are fit and used to walking six or seven hours a day, you will enjoy it.`,
    };
  if (f.annapurna)
    return {
      question: "Which is harder, the Larke La or the Thorong La?",
      answer: "The Larke La (5,106 m) is the longer day — around 24 km and ten hours from Dharamsala to Bhimtang — and the more remote, with basic lodges on either side. The Thorong La (5,416 m) is higher and steeper, with about 1,000 m of ascent from Thorong Phedi and 1,600 m of descent to Muktinath, but busier and better served. Both start before dawn, and in normal autumn and spring conditions neither needs ropes, although microspikes help after fresh snow.",
    };
  return {
    question: "How hard is the Larke La Pass?",
    answer: "It is a long, high day rather than a technical one: about 630 m of ascent from Dharamsala to 5,106 m, then nearly 1,400 m of descent to Bhimtang — around 24 km and ten hours in all. You set off at about 4 a.m. to cross before the wind picks up. No ropes are needed in normal autumn and spring conditions, although microspikes help on the icy descent after fresh snow, and your guide will wait out bad weather rather than cross in it.",
  };
}

function acclimatisation(f: Facts): Faq {
  if (f.kind === "tsum")
    return {
      question: "Is altitude a problem in the Tsum Valley?",
      answer: "For most people it is noticeable but manageable. The trek climbs gradually to Chhokangparo (3,010 m) and Nile (3,361 m) before the night at Mu Gompa (3,700 m), which is the only night above 3,500 m, and then descends. Walk slowly, drink plenty and tell your guide about any headache; your guide checks everyone's oxygen saturation every evening from Chhokangparo upward.",
    };
  if (f.annapurna)
    return {
      question: "Do I need to acclimatise again before the Thorong La?",
      answer: `Not with a rest day. ${f.samagaunAcc ? "After the acclimatisation day at Samagaun and the Larke La" : "After the days in the Tsum Valley and the Larke La"}, your body keeps much of its adaptation, and the route up the Marsyangdi climbs back to altitude steadily — Chame, Upper Pisang, Manang on the high trail through Ghyaru, then Yak Kharka and Thorong Phedi. Your guide checks everyone's oxygen saturation every evening, and if anyone needs it, the group spends an extra day in Manang.`,
    };
  if (f.kind === "manaslu-tsum")
    return {
      question: "Is there enough time to acclimatise?",
      answer: `Yes. The days in the Tsum Valley take you above 3,000 m for several nights, with a night at Mu Gompa (3,700 m), before you join the circuit${f.samagaunAcc ? ", and this version also has a full acclimatisation day at Samagaun" : ""}. From Samagaun two short days to Samdo and Dharamsala lead to the pass. Your guide checks everyone's oxygen saturation with a pulse oximeter every evening from Chhokangparo upward and on the circuit.`,
    };
  return {
    question: "Is there enough time to acclimatise?",
    answer: f.samdoAcc
      ? "Yes — this is the slowest of our Manaslu itineraries, with a night at Lho and two full acclimatisation days, at Samagaun (3,500 m) and Samdo (3,860 m), before Dharamsala and the pass. Your guide checks everyone's oxygen saturation with a pulse oximeter every evening from Samagaun upward."
      : "The itinerary has a night at Lho and one full acclimatisation day at Samagaun (3,500 m), with a hike to Birendra Lake, Pungyen Gompa or toward Manaslu Base Camp, followed by two short days to Samdo and Dharamsala before the pass. That is enough for most fit trekkers. Your guide checks everyone's oxygen saturation with a pulse oximeter every evening from Samagaun upward; if you would like a second acclimatisation day at Samdo, choose the 16-day version or ask us to add one.",
  };
}

function teahouses(f: Facts): Faq {
  if (f.kind === "tsum")
    return {
      question: "What are the lodges like in the Tsum Valley?",
      answer: `Simple and welcoming: small family-run lodges with twin rooms, blankets, shared toilets and a warm kitchen or dining room where everyone gathers in the evening. Hot showers are often a bucket of hot water. At Mu Gompa${f.lungdang ? " and Gumba Lungdang" : ""} you stay in the monastery's own guesthouse, which is basic but a memorable place to sleep. Bring a warm sleeping bag.`,
    };
  return {
    question: "What are the teahouses like?",
    answer: `Simple but welcoming: twin rooms with mattresses and blankets, shared toilets in most places, and a warm dining room where everyone gathers in the evening. The lodges at Namrung, Samagaun and Bhimtang are the most comfortable. Dharamsala, the night before the Larke La, is the most basic and very cold, so a warm sleeping bag makes all the difference.${f.tsum ? " In the Tsum Valley the lodges are smaller and simpler still, and at Mu Gompa you sleep in the monastery guesthouse." : ""}${f.annapurna ? " On the Annapurna side the lodges are larger, with hot showers and long menus." : ""}`,
  };
}

function altitudeSickness(f: Facts): Faq {
  return {
    question: "What happens if someone gets altitude sickness?",
    answer: `Your guide watches for symptoms and checks oxygen saturation every evening from ${checksFrom(f)} upward. Mild symptoms mean resting or going no higher; anything worse means descending at once, back down the valley on foot. In an emergency a helicopter can be called, which is why your insurance must cover evacuation.`,
  };
}

function nepaliCitizens(f: Facts): Faq {
  return {
    question: "Is the trek cheaper for Nepali citizens?",
    answer:
      f.kind === "manaslu"
        ? "Yes. If you have Nepali documents, you won't need the permits that foreign trekkers need for this route, so the trek costs US$200 less per person than the prices shown on this page. Let us know when you book, and carry your Nepali citizenship certificate on the trek."
        : "Yes. If you have Nepali documents, you won't need the restricted-area and conservation-area permits that foreign trekkers need for this route, so we take the permit fees off the prices shown on this page. Let us know when you book and we will confirm the exact price, and carry your Nepali citizenship certificate on the trek.",
  };
}

const SOLO: Faq = {
  question: "Can I do this trek on my own?",
  answer: "Restricted-area permits are only issued to groups of at least two trekkers, so a solo traveller cannot hold one alone. If you are travelling by yourself, get in touch before booking and we will talk you through the options.",
};

function riskAssessment(f: Facts): string {
  const risks = [
    `Altitude: height is gained gradually, with ${f.samagaunAcc || f.samdoAcc ? `${f.samdoAcc ? "acclimatisation days at Samagaun and Samdo" : "an acclimatisation day at Samagaun"}` : f.tsum ? "the days in the Tsum Valley acclimatising you" : "short days above Namrung"} and daily oxygen checks from ${checksFrom(f)} upward, and anyone whose symptoms get worse goes down at once.`,
    ...(f.manaslu
      ? [`Weather on the ${f.annapurna ? "Larke La and the Thorong La" : "Larke La"}: we cross before dawn, and your guide holds the group below the pass rather than cross in snow or high wind.`]
      : []),
    `Landslides and rockfall in the Budhi Gandaki gorge and on the road to ${walkStart(f)}, mostly during and just after the monsoon: we trek in the main seasons, and the guide keeps the group moving through exposed sections.`,
    ...(f.exit === "abc" || f.exit === "abcMardi"
      ? ["Avalanches between Deurali and Machhapuchhre Base Camp after heavy snow, mainly from January to April: the guide holds the group lower until the trail is safe."]
      : []),
    `Remoteness: ${f.tsum ? "the Tsum Valley and " : ""}the upper Budhi Gandaki ${f.tsum ? "are" : "is"} days from a road and mobile coverage is patchy, so serious emergencies are handled by helicopter evacuation, weather permitting.`,
  ];
  return `Yes. These are the main risks on ${ROUTE_NAME[f.kind]} and how we manage them. ${risks.join(" ")} We are happy to go through this with your group before the trek.`;
}

export function buildFaqs(f: Facts): Faq[] {
  const insuranceHeight = f.annapurna
    ? "the Thorong La at 5,416 m"
    : f.manaslu
      ? "the Larke La Pass at 5,106 m"
      : "Mu Gompa at 3,700 m";
  return [
    startFinish(f),
    versions(f),
    versionDetail(f),
    permitsFaq(f),
    nepaliCitizens(f),
    SOLO,
    hardestDay(f),
    acclimatisation(f),
    teahouses(f),
    altitudeSickness(f),
    {
      question: "Is helicopter evacuation possible in an emergency?",
      answer: `Yes. In case of an emergency, helicopter evacuation is possible from each overnight stop along the trekking route — ${list(f.overnightStops)} — depending on weather conditions and accessibility. Helicopters fly only in daylight and in clear enough weather; when one cannot reach you, your guide takes you down on foot to a lower village while the evacuation is arranged.`,
    },
    {
      question: "What medical support is there on the trek?",
      answer: `Our trekking guides carry a basic first-aid kit and common medicines, and check everyone's oxygen saturation with a pulse oximeter every evening from ${checksFrom(f)} upward. If you require a dedicated medical professional with relevant qualifications and mountain experience, we can arrange one at an additional cost of US$75 per day for the entire group — you can add this under Add-ons. Emergency procedures and evacuation arrangements can also be discussed and clarified before the trek.`,
    },
    { question: "Do you have a risk assessment for this trek?", answer: riskAssessment(f) },
    {
      question: "What travel insurance do I need?",
      answer: `We provide insurance coverage for our trekking staff only. For your personal travel insurance, please arrange a policy that includes emergency helicopter evacuation up to the highest altitude of this trek — ${insuranceHeight} — along with medical expenses, and check the policy coverage carefully before purchasing. Please send us the policy details before the trek; your guide carries a copy on the trail.`,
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
      answer: "We have several experienced and qualified trekking guides, all government-licensed, as a restricted-area trek requires. We assign one of our professional guides according to availability and your trekking requirements. If his schedule allows, the company owner, Bhakti Ram Devkota, is also happy to accompany your group personally.",
    },
    {
      question: "What is the guide-to-client ratio?",
      answer: "We provide one guide for every six clients and one porter for every two clients. Our guides speak very good, fluent English.",
    },
    {
      question: "Have your guides done this route before?",
      answer: `Yes. ${
        f.kind === "manaslu" || f.kind === "tsum"
          ? `${cap(ROUTE_NAME[f.kind])} is one of the treks we organise regularly, and our experienced guides have completed this route many times.`
          : `${cap(ROUTE_NAME[f.kind])} are among the routes we organise regularly, and our experienced guides have walked every section of this trek many times.`
      } They have excellent knowledge of the trails, local conditions and challenges — from the lodges at each overnight stop to ${
        f.annapurna ? "the Larke La and Thorong La crossings" : f.manaslu ? "the Larke La crossing" : "the monasteries of upper Tsum"
      } and the sections of the gorge most affected by landslides.`,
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
    ...(f.pokharaNights ? [`${plural(f.pokharaNights, "night")} in a Pokhara hotel with breakfast`] : []),
    `${word(f.teahouseNights)} nights in teahouse lodges${f.tsum ? " and monastery guesthouses" : ""} on the trek`,
  ];
  return labelled([
    ["Airport Transfers", "Pick-up on arrival and drop-off for your departure at Tribhuvan International Airport by private vehicle."],
    ["Transport", `${list(transport)}, as per the itinerary.`],
    ...(f.tourDay
      ? ([["Kathmandu Sightseeing", "A guided tour of Pashupatinath, Boudhanath, Swayambhunath and Kathmandu Durbar Square by private vehicle on day 2."]] as [string, string][])
      : []),
    ["Accommodation", `${list(nights)}.`],
    [
      "Meals",
      `Breakfast, lunch and dinner on the trek, from lunch on the drive out of Kathmandu to ${f.annapurna ? "lunch on the day you reach Pokhara" : "lunch on the drive back"}, plus breakfast at your ${f.pokharaNights ? "Kathmandu and Pokhara hotels" : "Kathmandu hotel"}.`,
    ],
    ["Documents", `${list(permitList(f))}, official paperwork, service charges and government taxes.`],
    ["Experienced Guide", "One government-licensed, English-speaking trekking guide for every six trekkers, for the whole trek, with their wages, meals, accommodation and insurance."],
    ["Porters", "One porter for every two trekkers to carry your main luggage, with their wages, meals, accommodation and insurance."],
    ["Duffel Bag", "Big Sky Treks duffel bag for the porter to carry. Leave suitcases and anything you don't need at your Kathmandu hotel."],
    ["Trekking Map", "A detailed route map for the group leader."],
    ["Health & Safety", `First aid kit and pulse oximeter carried by the guide, with daily oxygen checks from ${checksFrom(f)} upward.`],
    ["Gift and Souvenir", `A special gift from Big Sky Treks to remember your journey ${f.manaslu ? "around Manaslu" : "through the Tsum Valley"}.`],
    ["Farewell Dinner", "A farewell dinner of Nepali food in Kathmandu at the end of the trek."],
  ]);
}

export function buildExclusions(f: Facts): string {
  const insurance = f.highest.elevation > 5000 ? "5,500" : "4,000";
  const unforeseen = [
    ...(f.manaslu ? [`snow on the ${f.annapurna ? "passes" : "Larke La"}`] : []),
    `landslides on the Budhi Gandaki road`,
    ...(f.exit === "abc" || f.exit === "abcMardi" ? ["avalanche risk on the sanctuary trail"] : []),
    "flight changes or illness",
  ];
  return labelled([
    ["Flight Ticket", "International flights and airport taxes."],
    ["Nepal Visa", "Obtainable on arrival at Tribhuvan International Airport."],
    ["City Meals", `Lunch and dinner in Kathmandu${f.pokharaNights ? " and Pokhara" : ""}, apart from the farewell dinner.`],
    f.tourDay
      ? ["Entry Fees", "Entrance fees to the heritage sites on the Kathmandu sightseeing tour."]
      : ["City Tour", "Sightseeing in Kathmandu, which is not part of this itinerary."],
    ["Extra Nights", "Hotel nights in Kathmandu if you arrive early, leave late or finish the trek early (available as an add-on)."],
    ...(f.annapurna
      ? ([["Flights", `Flights from ${f.jomsomFlight ? "Jomsom and " : ""}Pokhara in place of the included road transport (available as add-ons).`]] as [string, string][])
      : ([["Private Jeep", "A private jeep for the drives in and out, available on request at extra cost."]] as [string, string][])),
    ["Personal Expenses", `Snacks, bottled water, drinks, hot showers, Wi-Fi, battery charging${f.hotSprings ? ", laundry and hot spring entry fees" : " and laundry"}.`],
    ["Travel Insurance", `Must cover trekking to ${insurance} m and emergency helicopter evacuation.`],
    ["Trekking Equipment", "Personal gear and clothing. Sleeping bags and down jackets can be hired in Kathmandu."],
    ["Tips & Gifts", "Gratuities for guides, porters and drivers are expected in Nepalese trekking culture."],
    ["Monastery Donations", "Donations at the gompas and nunneries you visit, which are customary and always appreciated."],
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
    ...(f.annapurna
      ? [
          {
            title: "Flight From Pokhara to Kathmandu",
            description: "Replace the tourist bus back to Kathmandu with the 25-minute flight, with transfers to and from the airports in both cities.",
            unit: "person",
            pricePerUnit: 125,
          },
        ]
      : []),
    ...(f.jomsomFlight
      ? [
          {
            title: "Flight From Jomsom to Pokhara",
            description: "Replace the jeep drive from Jomsom with the 20-minute morning flight to Pokhara. Flights depend on the weather and only run early in the day.",
            unit: "person",
            pricePerUnit: 150,
          },
        ]
      : []),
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

export function buildSectionData(t: ManasluTrek, f: Facts) {
  const route = f.annapurna
    ? `around Manaslu over the Larke La (${m(LARKE_LA.elevation)}) and around the Annapurnas over the Thorong La (${m(THORONG_LA.elevation)})`
    : f.manaslu
      ? `${f.tsum ? "into the Tsum Valley, then " : "up the Budhi Gandaki, "}over the Larke La Pass (${m(LARKE_LA.elevation)}) and down to Dharapani`
      : "up the Budhi Gandaki and into the Tsum Valley to Mu Gompa";
  return {
    itinerary: {
      heading: "Itinerary",
      description: `Day by day from your arrival in Kathmandu to departure on day ${f.days}, with the elevation and accommodation of every overnight stop — ${route}.`,
    },
    inEx: {
      heading: "Inclusions & Exclusions",
      description: `Airport transfers, ${f.pokharaNights ? "Kathmandu and Pokhara hotel nights" : "Kathmandu hotel nights"}, transport on the route, teahouse accommodation, all trekking meals, the restricted-area and conservation-area permits, a licensed guide and porters are included. International flights, insurance, city lunches and dinners and personal expenses are not.`,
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
      description: f.annapurna
        ? "Photos from Big Sky Treks departures around Manaslu and the Annapurnas: the Larke La, the Thorong La and the villages and viewpoints along the way."
        : f.manaslu
          ? `Photos from Big Sky Treks departures ${f.tsum ? "in the Tsum Valley and " : ""}on the Manaslu Circuit: the villages beneath Manaslu and the Larke La Pass.`
          : "Photos from Big Sky Treks departures in the Tsum Valley: its stone villages, chortens and the mountains above them.",
    },
    map: {
      heading: "Route Map",
      description: `Every overnight stop from Kathmandu ${f.annapurna ? "around Manaslu and the Annapurnas" : f.manaslu ? "around Manaslu" : "up the Tsum Valley"} and back, pinned at its exact location. Tap a marker for the place and where you stay.`,
    },
    fixedDepartures: {
      heading: "Fix Departure",
      description: "This trek runs every week on the selected day. Choose custom dates for one-off departures.",
    },
  };
}

export function buildMeta(t: ManasluTrek, f: Facts) {
  const hasDays = /\d+ Days$/.test(t.title);
  const title = hasDays ? `${t.title.replace(" – ", " ")} – Itinerary, Cost & Permits` : `${t.title} – ${f.days} Days`;
  const description = {
    manaslu: `${f.days}-day Manaslu Circuit from Kathmandu over the Larke La Pass (5,106 m)${f.samdoAcc ? ", with two acclimatisation days" : f.tourDay ? ", with a Kathmandu tour day" : ""}. Permits, guide, porters, lodges and transport included.`,
    tsum: `${f.days}-day Tsum Valley trek from Kathmandu to Mu Gompa (3,700 m), Milarepa's Cave and Rachen Gompa${f.lungdang ? ", with Gumba Lungdang" : ""}. Permits, guide and porters included.`,
    "manaslu-tsum": `${f.days}-day trek into the Tsum Valley to Mu Gompa, then around Manaslu over the Larke La Pass (5,106 m). Permits, guide, porters and teahouses included.`,
    "manaslu-annapurna": `${f.days}-day trek around Manaslu and the Annapurnas over the Larke La and Thorong La, ${EXIT_LABEL[f.exit!]}. Permits, guide, porters and lodges included.`,
    "manaslu-tsum-annapurna": `${f.days}-day trek: Tsum Valley, Manaslu Circuit and Annapurna Circuit over two passes, ${EXIT_LABEL[f.exit!]}. Permits, guide and porters included.`,
  }[f.kind];
  const keywords = [
    t.title.replace(" – ", " "),
    ...(f.manaslu ? ["Manaslu Circuit Trek", "Larke La Pass trek", "Manaslu restricted area permit"] : []),
    ...(f.tsum ? ["Tsum Valley Trek", "Mu Gompa", "Tsum Valley restricted area permit"] : []),
    ...(f.annapurna ? ["Annapurna Circuit Trek", "Thorong La Pass", "Manaslu and Annapurna Circuit trek"] : []),
    `${f.days} day ${f.manaslu ? "Manaslu" : "Tsum Valley"} trek`,
    "Budhi Gandaki",
    "Manaslu region trekking package",
  ];
  const tags = [
    ...(f.manaslu ? ["Manaslu Circuit", "Larke La"] : []),
    ...(f.tsum ? ["Tsum Valley", "Mu Gompa"] : []),
    ...(f.annapurna ? ["Annapurna Circuit", "Thorong La"] : []),
    "Manaslu Region",
    "Restricted Area Trek",
    "Nepal Trekking",
  ];
  return { title, description, keywords: keywords.join(", "), tags: tags.join(", ") };
}

/**
 * Per-person price for groups of 12 or more. The 14 and 15-day Manaslu
 * Circuit keep the price list supplied for them (US$1,300 and US$1,350);
 * everything else is derived from it at US$50 a day, with adjustments for
 * the permits (the Tsum-only trek needs no Manaslu permit or ACAP; the
 * combinations need both restricted-area permits) and the extra transport.
 * Review before publishing.
 */
export function basePrice(f: Facts): number {
  const permits = f.tsum ? (f.manaslu ? 100 : -100) : 0;
  const transport = (f.jagatJeep ? 50 : 0) + (f.annapurna ? 50 : 0);
  return Math.round((1300 + 50 * (f.days - 14) + permits + transport) / 50) * 50;
}

/**
 * Group-size bands and steps from the Manaslu price list: priced for groups
 * of 2, 4, 6, 8, 10 and 12+, an odd-sized group paying the rate of the size
 * below. The 2-person rate also covers one trekker, so the calculator never
 * quotes a solo enquiry the 12+ rate — restricted-area permits need two anyway.
 */
const BANDS: [string, number][] = [["1-3", 250], ["4-5", 150], ["6-7", 125], ["8-9", 100], ["10-11", 50], ["12-100", 0]];

export function pricingTiers(f: Facts): [string, number][] {
  const base = basePrice(f);
  return BANDS.map(([band, step]) => [band, base + step]);
}
