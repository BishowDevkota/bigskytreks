import { sectionId } from "../new-treks/content";
import { m, p, type Place } from "../new-treks/types";
import { GOKYO, GORAK_SHEP, KATHMANDU } from "./places";
import { EVEREST_TREKS, type EverestTrek, type Family, type Mark } from "./stages";

/**
 * Everything on an Everest page apart from the itinerary itself, derived from
 * the stages so the overview, inclusions, FAQs and price can never disagree
 * with the day-by-day route.
 */

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty", "twenty-one", "twenty-two", "twenty-three", "twenty-four", "twenty-five"];
const word = (n: number) => WORDS[n] ?? String(n);
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** "a, b and c" */
const list = (items: string[]) => (items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);

/** "Kongma La Pass" → "Kongma La" */
const short = (name: string) => name.replace(/ Pass$/, "");

/** "the Everest View Hotel" but plain "Kala Patthar", bolded for the copy. */
const theName = (pl: { name: string }, html = true) => {
  const name = html ? `<strong>${pl.name}</strong>` : pl.name;
  return /Hotel$|Base Camp$/.test(pl.name) ? `the ${name}` : name;
};

const PASS_MARKS: Mark[] = ["kongma-la", "cho-la", "renjo-la"];

const ACCLIMATISATION_LABEL: Record<string, string> = {
  "namche-acclimatisation": "Namche Bazaar",
  "dingboche-acclimatisation": "Dingboche",
  "thame-acclimatisation": "Thame",
  "chhukung-ri": "Chhukung, with the climb up Chhukung Ri",
  "gokyo-ri-fifth-lake": "Gokyo, with the climb up Gokyo Ri",
  "gokyo-fourth-fifth-lakes": "Gokyo, with the walk to the upper lakes",
};

export type Approach = "flight" | "surke" | "jiri" | "salleri";
export type Exit = "flight" | "heli" | "drive";

export function analyse(t: EverestTrek) {
  const keys = t.stages.map((s) => s.key);
  const marks = new Set(t.stages.flatMap((s) => s.marks ?? []));
  const stays = t.stages.flatMap((s) => (s.stay ? [s.stay] : []));
  const trail = stays.filter((s) => s !== KATHMANDU);
  const reached = t.stages.flatMap((s) => [...(s.highPoint ? [s.highPoint] : []), ...(s.stay ? [s.stay] : [])]);
  const passes = t.stages.flatMap((s, i) =>
    s.highPoint && s.marks?.some((mk) => PASS_MARKS.includes(mk)) ? [{ name: short(s.highPoint.name), elevation: s.highPoint.elevation, day: i + 1 }] : [],
  );
  const approach: Approach = keys.includes("ktm-jiri") ? "jiri" : keys.includes("ktm-salleri") ? "salleri" : keys.includes("ktm-surke") ? "surke" : "flight";
  const exit: Exit = marks.has("heli-out") ? "heli" : marks.has("drive-out") ? "drive" : "flight";
  const heliFrom: Place | null = keys.includes("kala-patthar-heli") ? GORAK_SHEP : keys.includes("gokyo-ri-heli") ? GOKYO : null;
  const walking = t.stages.filter((s) => s.walkHours > 0);

  return {
    family: t.family,
    days: t.stages.length,
    /**
     * The trek on its own: it starts by leaving Kathmandu on day 1 and ends
     * back there on the last day, with no arrival or departure day, airport
     * transfer or city hotel in the package.
     */
    kathmanduToKathmandu: !keys[0].startsWith("arrival"),
    kathmanduNights: stays.filter((s) => s === KATHMANDU).length,
    teahouseNights: trail.length,
    /** Lodge nights at 4,000 m or higher — the dearer, colder ones. */
    highNights: trail.filter((s) => s.elevation >= 4000).length,
    /** Every village slept at on the trek, in route order. */
    overnightStops: [...new Set(trail.map((s) => s.name))],
    walkingDays: walking.length,
    minHours: Math.min(...walking.map((s) => s.walkHours)),
    maxHours: Math.max(...walking.map((s) => s.walkHours)),
    acclimatisationDays: t.stages.filter((s) => s.marks?.includes("acclimatisation")).length,
    /** Where each acclimatisation day is spent, in route order, for the FAQ. */
    acclimatisationPlaces: t.stages.flatMap((s) => (s.marks?.includes("acclimatisation") ? [ACCLIMATISATION_LABEL[s.key] ?? s.stay!.name] : [])),
    /** The Cho La crosses the Ngozumpa Glacier, the Kongma La the Khumbu Glacier. */
    glacierCrossing: keys.some((k) => ["cho-la-west", "cho-la-east", "kongma-la-west", "kongma-la-east"].includes(k)),
    highest: reached.reduce((a, b) => (b.elevation > a.elevation ? b : a)),
    highestSleep: trail.reduce((a, b) => (b.elevation > a.elevation ? b : a)),
    passes,
    approach,
    exit,
    heliFrom,
    flightIn: marks.has("fly-in"),
    flightOut: marks.has("fly-out"),
    tourDay: marks.has("tour"),
    freeDay: marks.has("free-day"),
    ebc: marks.has("ebc"),
    kalaPatthar: marks.has("kala-patthar"),
    gokyo: trail.includes(GOKYO),
    gokyoRi: marks.has("gokyo-ri"),
    chhukungRi: marks.has("chhukung-ri"),
    everestView: marks.has("everest-view"),
    tengboche: marks.has("tengboche"),
    thame: trail.some((s) => s.name === "Thame"),
    phortse: trail.some((s) => s.name === "Phortse"),
    /** Anticlockwise three-passes route: the Renjo La first. */
    renjoFirst: passes[0]?.name === "Renjo La",
  };
}

export type Facts = ReturnType<typeof analyse>;

export const difficultyOf = (f: Facts) => (f.highest.elevation < 4000 ? "moderate" : "challenging");

const labelled = (items: [string, string][]) =>
  `<ul>${items.map(([k, v]) => `<li><p><strong>${k}:</strong> ${v}</p></li>`).join("")}</ul><p></p>`;

const daysOf = (title: string) => EVEREST_TREKS.find((t) => t.title === title)!.stages.length;

// ---------------------------------------------------------------------------
// Overview
// ---------------------------------------------------------------------------

const EBC_KP = "stand at <strong>Everest Base Camp (5,364 m)</strong> at the foot of the Khumbu Icefall and climb <strong>Kala Patthar (5,545 m)</strong> at dawn for the closest full view of Everest's summit";

function logistics(f: Facts): string {
  if (f.exit === "heli") return `starting and finishing in Kathmandu, with a flight in to Lukla and a helicopter flight back to the city from ${f.heliFrom!.name}`;
  if (f.exit === "drive") return "starting and finishing in Kathmandu, with a flight in to Lukla and the jeep road back from Surke";
  if (f.approach === "surke") return "starting and finishing in Kathmandu, with the jeep road in to Surke, below Lukla, and a flight back from Lukla";
  if (f.approach === "jiri") return "starting and finishing in Kathmandu: you drive to Jiri, walk in for a week through the hills of Solu, and fly back from Lukla";
  if (f.approach === "salleri") return "starting and finishing in Kathmandu: you drive to Salleri, walk in for four days through the hills of Solu, and fly back from Lukla";
  return "starting and finishing in Kathmandu, with flights to and from Lukla";
}

function routeSummary(f: Facts): string {
  const passNames = f.passes.map((x) => `the <strong>${x.name} (${m(x.elevation)})</strong>`);
  if (f.passes.length === 3) {
    return `crosses all three of the Everest region's high passes — ${list(passNames)} — on a full circuit of the Khumbu, ${logistics(f)}. Along the way you ${EBC_KP}, climb <strong>Gokyo Ri (5,357 m)</strong> above the turquoise Gokyo lakes, and walk through the Sherpa villages of Namche Bazaar${f.thame ? " and Thame" : ""}${f.tengboche ? " and past the monastery at Tengboche" : ""}.`;
  }
  if (f.passes.length === 2) {
    return `crosses two of the Everest region's three high passes, ${list(passNames)}, ${logistics(f)}. You ${EBC_KP}, and spend a night on the shore of the turquoise Gokyo lakes${f.gokyoRi ? ", with a climb up <strong>Gokyo Ri (5,357 m)</strong> for its view of four 8,000 m peaks" : ""}.`;
  }
  if (f.passes.length === 1 && f.passes[0].name === "Kongma La") {
    return `reaches Everest Base Camp over the <strong>Kongma La Pass (5,535 m)</strong>, the highest of the Everest region's three passes, from the quiet Imja valley below the south face of Lhotse, ${logistics(f)}. After an acclimatisation climb up <strong>Chhukung Ri (5,550 m)</strong> you cross the pass and the Khumbu Glacier to Lobuche, then ${EBC_KP}.`;
  }
  if (f.passes.length === 1) {
    return `links the Gokyo valley and the Khumbu over the <strong>Cho La Pass (5,420 m)</strong>, a glaciated notch between the two, ${logistics(f)}. You visit the turquoise Gokyo lakes and climb <strong>Gokyo Ri (5,357 m)</strong> for its view of four 8,000 m peaks, then ${EBC_KP}.`;
  }
  if (f.ebc && f.gokyo) {
    return `combines the two great valleys of the Khumbu without crossing a high pass, ${logistics(f)}. You walk up the Gokyo valley to the chain of turquoise lakes beside the Ngozumpa Glacier and climb <strong>Gokyo Ri (5,357 m)</strong> at sunrise, then cross to the Khumbu by way of the Sherpa village of Phortse to ${EBC_KP}.`;
  }
  if (f.gokyo) {
    return `follows the Gokyo valley to the chain of turquoise glacial lakes beside the Ngozumpa Glacier, the longest in Nepal, ${logistics(f)}. From the lakeshore village of Gokyo you climb <strong>Gokyo Ri (5,357 m)</strong> at sunrise for a view of four 8,000 m peaks — Everest, Lhotse, Makalu and Cho Oyu — and explore the upper lakes below Cho Oyu.`;
  }
  if (f.ebc) {
    return `is the classic trek to the foot of <strong>Mount Everest (8,849 m)</strong>, ${logistics(f)}. You follow the Dudh Koshi to Namche Bazaar, the Sherpa capital of the Khumbu, pass the monastery at Tengboche and climb the Khumbu valley through Dingboche and Lobuche to ${EBC_KP.replace("stand at ", "")}.`;
  }
  return `is the shortest trek to see Mount Everest with your own eyes, ${logistics(f)}. From the airstrip at Lukla you follow the Dudh Koshi into Sagarmatha National Park and climb to Namche Bazaar, the Sherpa capital of the Khumbu, then hike to the terrace of the <strong>Everest View Hotel (3,880 m)</strong>, which looks straight up the valley to Everest, Lhotse and Ama Dablam.`;
}

function transportIncluded(f: Facts): string {
  if (f.exit === "heli") return "the flight to Lukla and the helicopter back to Kathmandu";
  if (f.exit === "drive") return "the flight to Lukla and the jeep back from Surke";
  if (f.approach === "surke") return "the jeep to Surke and the flight back from Lukla";
  if (f.approach === "jiri") return "the drive to Jiri and the flight back from Lukla";
  if (f.approach === "salleri") return "the jeep to Salleri and the flight back from Lukla";
  return "return flights to Lukla";
}

const permitsShort = (f: Facts) =>
  f.approach === "jiri"
    ? "the Gaurishankar Conservation Area, Sagarmatha National Park and Khumbu municipality permits"
    : "the Sagarmatha National Park and Khumbu municipality permits";

export function buildOverview(t: EverestTrek, f: Facts): string {
  const included = f.kathmanduToKathmandu
    ? `${cap(word(f.teahouseNights))} teahouse nights with all meals on the trail, the pickup from and drop-off at your Kathmandu hotel, ${transportIncluded(f)}, ${permitsShort(f)}, a licensed guide and porters are included; airport transfers and hotel nights in Kathmandu are not.`
    : `Airport transfers, ${word(f.kathmanduNights)} hotel nights in Kathmandu, ${word(f.teahouseNights)} teahouse nights with all meals on the trail, ${transportIncluded(f)}, ${permitsShort(f)}, a licensed guide and porters are included.`;
  return p(`The <strong>${t.title}</strong> ${routeSummary(f)}`, `${t.angle} ${included}`);
}

// ---------------------------------------------------------------------------
// Highlights
// ---------------------------------------------------------------------------

export function buildHighlights(f: Facts): [string, string][] {
  const PASS_HIGHLIGHT: Record<string, [string, string]> = {
    "Kongma La": ["Kongma La Pass (5,535 m)", "The highest of the three passes, between the Imja valley and the Khumbu Glacier, with Makalu, Baruntse and Island Peak spread out around you."],
    "Cho La": ["Cho La Pass (5,420 m)", "Cross the small glacier on the pass between the Khumbu and Gokyo valleys, with Ama Dablam and Cholatse rising beyond it."],
    "Renjo La": ["Renjo La Pass (5,360 m)", "Many trekkers' favourite view of the trip: Everest, Lhotse, Makalu and Cho Oyu above the turquoise Gokyo lake and the Ngozumpa Glacier."],
  };
  const pool: [boolean, [string, string]][] = [
    // The passes in the order this trek crosses them.
    ...f.passes.map((x): [boolean, [string, string]] => [true, PASS_HIGHLIGHT[x.name]]),
    [f.ebc, ["Everest Base Camp and Kala Patthar", "Stand at the foot of the Khumbu Icefall, then climb Kala Patthar (5,545 m) at first light for the closest full view of Everest's summit."]],
    [f.gokyoRi, ["Gokyo Lakes and Gokyo Ri (5,357 m)", "A chain of turquoise glacial lakes beside the Ngozumpa Glacier, and a sunrise view of four 8,000 m peaks from the summit above them."]],
    [
      f.exit === "heli",
      ["Helicopter Flight Back to Kathmandu", `Fly from ${f.heliFrom?.name} down the whole length of the valley, over the glaciers, Ama Dablam and Tengboche, in under an hour instead of walking out for three days.`],
    ],
    [f.approach === "jiri", ["The Pioneers' Route from Jiri", "A week of ridges, rivers and Sherpa and Rai villages over the Lamjura La and Taksindu La, the way the first Everest expeditions walked in."]],
    [f.approach === "salleri", ["The Walk in from Salleri", "Four quiet days through the hills of Solu, over the Taksindu La and past apple orchards and monasteries, before you join the main trail."]],
    [f.approach === "surke", ["Drive In, Fly Out", "The new road to Surke, below Lukla, replaces the inbound flight and its weather delays — no 1 a.m. transfer to Ramechhap, and no waiting for a window."]],
    [f.exit === "drive", ["Fly In, Drive Out", "Fly in to Lukla for the classic arrival, then walk out to the road at Surke and drive back — no waiting for a flight at the end of the trek."]],
    [f.chhukungRi, ["Chhukung Ri (5,550 m)", "An acclimatisation climb at the foot of Lhotse's south face, facing Island Peak, Baruntse and Makalu."]],
    [f.family === "everest-view", ["Everest View Hotel (3,880 m)", "Tea on the terrace of one of the highest-placed hotels in the world, with Everest, Lhotse and Ama Dablam straight ahead."]],
    [f.tengboche, ["Tengboche Monastery", "The Khumbu's largest monastery on its ridge-top saddle, with Ama Dablam behind it and afternoon prayers open to visitors."]],
    [f.phortse, ["Phortse", "A quiet, traditional Sherpa village of terraced fields away from the main trail, home to many of the climbers who work on Everest."]],
    [f.thame, ["Thame and the Bhote Koshi Valley", "The old trade route to Tibet, and the cliff-side monastery of Thame, home village of many famous Everest climbers."]],
    [
      f.everestView,
      f.family === "everest-view"
        ? ["Namche Bazaar and Khumjung", "The Sherpa capital of the Khumbu, and the village of the Hillary School and the monastery's famous 'yeti scalp'."]
        : ["Namche Bazaar and the Everest View Hotel", "The Sherpa capital of the Khumbu, and an acclimatisation hike to the hotel terrace that looks straight up the valley to Everest and Ama Dablam."],
    ],
    [f.tourDay, ["Kathmandu's Heritage Sites", "A guided day at Pashupatinath, Boudhanath, Swayambhunath and Kathmandu Durbar Square before you head for the mountains."]],
    [f.flightIn, ["The Flight to Lukla", "One of the most famous flights in the world, along the Himalaya to the short, sloping airstrip of Lukla."]],
    [true, ["Sagarmatha National Park", "A UNESCO World Heritage Site of rhododendron forest, glaciers and the world's highest peaks, home to Himalayan tahr, musk deer and the danphe pheasant."]],
    [true, ["The Dudh Koshi Valley", "Suspension bridges strung with prayer flags, carved mani stones and the high Hillary Bridge on the trail up the milk-white river."]],
  ];
  return pool.filter(([on]) => on).map(([, h]) => h).slice(0, 5);
}

// ---------------------------------------------------------------------------
// Detail sections
// ---------------------------------------------------------------------------

function passDescription(name: string): string {
  if (name === "Kongma La") return "The <strong>Kongma La (5,535 m)</strong> is the highest and hardest of the three: a long, steep climb, with an hour or more across the rubble of the Khumbu Glacier.";
  if (name === "Cho La") return "The <strong>Cho La (5,420 m)</strong> has a short glacier crossing near the top and a steep, rocky side with some easy scrambling.";
  return "The <strong>Renjo La (5,360 m)</strong> is a long climb on a good path, partly a stone staircase, and the least technical of the three.";
}

/** One sentence per pass this trek crosses, in route order. */
const passSentences = (f: Facts, html = true) =>
  f.passes.map((x) => passDescription(x.name)).map((s) => (html ? s : s.replace(/<\/?strong>/g, ""))).join(" ");

export function buildSections(f: Facts): { heading: string; content: string }[] {
  const passText = f.passes.length
    ? ` The passes are the reason the season matters: in either window fresh snow can close ${f.passes.length > 1 ? "them" : "the pass"} for a day or two, and your guide will wait rather than cross in bad weather.`
    : "";
  const bestTime = p(
    `<strong>October and November</strong> are the best months: clear skies, settled weather and the sharpest mountain views of the year, with ${difficultyOf(f) === "moderate" ? "frosty nights in Namche" : "cold nights above 4,000 m"}. <strong>March to May</strong> is the second season — warmer, with rhododendrons in flower in the forests of the lower valleys${f.ebc ? " and, in April and May, expedition teams camped at Everest Base Camp" : ""} — but with more afternoon cloud.${passText}`,
    `From <strong>December to February</strong> the skies are often clear and the trails quiet, but it is bitterly cold at the top of the valley and some high lodges close${f.passes.length ? "; the passes are often snowbound, so we run this trek in winter only on request and with flexible dates" : ""}. The <strong>monsoon</strong> (June to August) brings rain, leeches in the lower forests and frequent cancellations of Lukla flights${f.approach !== "flight" || f.exit === "drive" ? ", and landslides on the roads to Jiri, Salleri and Surke" : ""}, and cloud hides the mountains most days.`,
  );

  const crux = f.passes.length
    ? ` The crux is the pass days — ${list(f.passes.map((x) => `the ${x.name} on day ${x.day}`))} — each a pre-dawn start and seven to eight hours over rough, high ground. ${passSentences(f)}`
    : f.ebc
      ? ` The hardest day is the one to Gorak Shep and Everest Base Camp, about eight hours over rough moraine above 5,000 m, followed by the pre-dawn climb of Kala Patthar (5,545 m).`
      : f.gokyo
        ? ` The hardest part is the pre-dawn climb of Gokyo Ri (5,357 m), two to three hours up a steep path from the lakeshore.`
        : " The hardest part is the climb from the Dudh Koshi to Namche Bazaar, around 600 m of steady switchbacks, and the steep paths up to the Everest View Hotel.";
  const approachNote =
    f.approach === "jiri"
      ? " The walk in from Jiri adds a week of long days with big climbs and descents below 3,500 m — up one ridge and down to the next river — which makes you fit and well acclimatised for the high ground."
      : f.approach === "salleri"
        ? " The walk in from Salleri adds four days of long climbs and descents below 3,100 m, which make you fit and well acclimatised for the high ground."
        : "";
  const difficulty = p(
    `This is ${difficultyOf(f) === "moderate" ? "a <strong>moderate</strong>" : "a <strong>challenging</strong>"} trek. Over ${f.days} days you walk on ${f.walkingDays} of them, from ${f.minHours} to ${f.maxHours} hours a day${f.acclimatisationDays ? `, with ${word(f.acclimatisationDays)} acclimatisation ${f.acclimatisationDays > 1 ? "days" : "day"} built in` : ""}, and the highest point is ${theName(f.highest)} <strong>(${m(f.highest.elevation)})</strong>.${crux}${approachNote}`,
    difficultyOf(f) === "moderate"
      ? "No previous trekking experience is needed, but you should be comfortable walking five to eight hours on steep stone paths and stairs on consecutive days. The altitude is modest by Khumbu standards — the highest night is at Namche Bazaar — but you will still feel the thin air above 3,000 m, so walk slowly and drink plenty. A few weeks of regular hill walks or stair climbing beforehand makes the trek far more enjoyable."
      : `Altitude is the real difficulty: you sleep as high as <strong>${f.highestSleep.name} (${m(f.highestSleep.elevation)})</strong>, and your guide checks everyone's oxygen saturation with a pulse oximeter every evening from Namche upward. No technical climbing skills are needed, but you should be fit and comfortable walking ${f.passes.length ? "eight hours or more" : "six to eight hours"} on consecutive days over rough, steep ground${f.passes.length ? ", and previous trekking above 4,000 m is a real advantage" : ""}. Two to three months of preparation — long hill walks, stairs and a loaded daypack — is ideal, and trekking poles are essential on the descents.`,
  );

  const flights =
    "Lukla flights are short, scenic and weather-dependent. In spring and autumn most of them operate from <strong>Manthali airport in Ramechhap</strong>, four to five hours' drive from Kathmandu, and the private transfer to and from Ramechhap is included; in the quieter months they fly from Kathmandu itself. The baggage allowance is about 15 kg per person including hand luggage.";
  const transport =
    f.exit === "heli"
      ? `${flights} The return is by helicopter from ${f.heliFrom!.name} to Kathmandu, included in the price on a shared basis; it flies in the morning, weather permitting, and may shuttle the group down to a lower helipad in two runs before flying on to the city.`
      : f.exit === "drive"
        ? `${flights} You fly in only: the return is on foot to Surke and by jeep to Kathmandu, about 14 hours on a road that is paved from Salleri but rough and unpaved above it.`
        : f.approach === "surke"
          ? `You drive in rather than fly: the jeep to Surke takes about 14 hours, paved as far as Salleri and a rough, unpaved mountain track beyond it. ${flights} You fly out only.`
          : f.approach === "jiri"
            ? `You drive in rather than fly: the road to Jiri is about 188 km and eight hours. ${flights} You fly out only.`
            : f.approach === "salleri"
              ? `You drive in rather than fly: the jeep to Salleri is about 270 km and nine to ten hours, mostly on paved road. ${flights} You fly out only.`
              : flights;
  const permits = p(
    `${f.approach === "jiri" ? "The trek needs three permits: the <strong>Gaurishankar Conservation Area Permit</strong> for the first days of the walk from Jiri, the" : "The trek needs two permits: the"} <strong>Sagarmatha National Park entry permit</strong> and the <strong>Khumbu Pasang Lhamu Rural Municipality permit</strong>, the local government's entry fee for the Khumbu. ${f.approach === "jiri" ? "All three are" : "Both are"} included and arranged by us, and they are checked on the trail — the municipality permit at ${f.flightIn ? "Lukla" : "the start of the Khumbu"} and the national park permit at the Monjo entrance. We need a scan of your passport to arrange them.`,
    `${transport} All our treks are led by a government-licensed, English-speaking guide, with porters to carry your main luggage.`,
  );

  const microspikes = f.passes.some((x) => x.name !== "Renjo La")
    ? " Lightweight microspikes are essential for the Cho La and the Kongma La, where ice is common in autumn and after fresh snow; your guide will check them before the first pass."
    : "";
  const packing = p(
    difficultyOf(f) === "moderate"
      ? "Bring layers you can add and remove through the day: a <strong>warm down or synthetic jacket</strong>, a waterproof and windproof shell, a fleece, thermal base layers, trekking trousers, a warm hat and sun hat, gloves and several pairs of wool socks. Mornings and evenings in Namche are cold even in spring, and nights drop below freezing in autumn. A sleeping bag rated to around -5°C is comfortable in the lodges."
      : `Above ${f.passes.length ? "Dingboche and Gokyo" : f.ebc ? "Dingboche" : "Dole"} you need proper cold-weather kit: a <strong>down jacket</strong> rated to around -15°C, a waterproof and windproof shell jacket and trousers, a fleece, thermal base layers, trekking trousers, a warm hat and sun hat, liner and insulated gloves, and four or five pairs of wool socks. A <strong>sleeping bag rated to -15°C</strong> is the right choice for ${f.highestSleep.name}, where nights are well below freezing.${microspikes}`,
    `Bring broken-in waterproof boots, camp shoes, trekking poles, a 30–35 litre daypack, a headlamp${f.ebc || f.gokyoRi || f.passes.length ? " for the pre-dawn starts" : ""}, category 3–4 sunglasses, high-SPF sunscreen and lip balm, a water bottle with purification tablets or a filter, a personal first aid kit with blister care, a power bank and a quick-dry towel. Your porter carries 10–12 kg of your kit in the duffel bag we provide; keep the total within the Lukla flight allowance of about 15 kg${f.exit === "heli" ? " — the helicopter has a similar limit" : ""}. The rest can stay at your Kathmandu hotel, and down jackets and sleeping bags can be hired in Thamel.`,
  );

  const accommodation = p(
    `${
      f.kathmanduToKathmandu
        ? `You stay in <strong>teahouses</strong> — family-run trekking lodges — for all ${word(f.teahouseNights)} nights of the trek. Hotel nights in Kathmandu before and after it are not part of this package, but can be added under Add-ons.`
        : `You stay in a hotel in Kathmandu for ${word(f.kathmanduNights)} ${f.kathmanduNights === 1 ? "night" : "nights"} with breakfast, and in <strong>teahouses</strong> — family-run trekking lodges — for the ${word(f.teahouseNights)} nights on the trek.`
    } Rooms are twin-bedded with mattresses and blankets, and evenings are spent around the yak-dung stove in a shared dining room. The lodges at Lukla, Phakding and Namche are comfortable, many with attached bathrooms; ${f.highestSleep.elevation >= 4500 ? `higher up they become simpler, and at ${f.highestSleep.name} they are basic, with shared toilets and few or no hot showers` : "higher up they are simpler, with shared toilets"}.`,
    "Breakfast, lunch and dinner are included on the trek, ordered from the lodge menu: dal bhat, noodles, fried rice, potatoes, soups, momos, eggs, porridge and Tibetan bread. We recommend a vegetarian diet above Namche, since meat is carried up unrefrigerated. Tap and stream water must be treated — bring purification tablets or a filter, or buy boiled water from the lodges — rather than buying plastic bottles, which cannot be disposed of in the valley. Hot showers, Wi-Fi, charging and snacks are paid for locally and get dearer the higher you go.",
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

const COMPARISON: Record<Family, () => Faq> = {
  ebc: () => ({
    question: "What is the difference between the 11, 12, 14, 15 and 16-day itineraries?",
    answer:
      "All five follow the same route up to Everest Base Camp and Kala Patthar, with acclimatisation days at Namche Bazaar and Dingboche. The 12-day trek is the trek on its own, Kathmandu to Kathmandu: it starts with the flight to Lukla and ends when you land back in Kathmandu, with no arrival or departure day and no hotel nights in the city. The 14-day trek adds the arrival and departure days, and flies to Lukla the morning after you arrive. The 15-day trek adds a sightseeing and preparation day in Kathmandu before the flight. The 16-day trek adds that day and a spare day in Kathmandu after the trek, in case the Lukla flight is delayed. The 11-day trek flies back to Kathmandu by helicopter from Gorak Shep instead of walking down to Lukla.",
  }),
  "ebc-gokyo": () => ({
    question: "What is the difference between the Everest Base Camp and Gokyo Lakes itineraries?",
    answer:
      "The 17, 18 and 19-day treks follow the same route: up the Gokyo valley to the lakes and Gokyo Ri, then down to Phortse and up the Khumbu valley to Everest Base Camp and Kala Patthar, without a high pass. The 17-day trek flies to Lukla the morning after you arrive, the 18-day trek adds a sightseeing day in Kathmandu, and the 19-day trek adds that and a spare day after the trek in case of flight delays. The 11-day Gokyo Lakes trek visits the lakes and Gokyo Ri only, and flies back to Kathmandu by helicopter from Gokyo.",
  }),
  "cho-la": () => ({
    question: "What is the difference between the 18 and 19-day Cho La itineraries?",
    answer:
      "Both cross the Cho La between the Gokyo valley and the Khumbu, and both visit Everest Base Camp, Kala Patthar, the Gokyo lakes and Gokyo Ri, with a sightseeing day in Kathmandu before the trek. The 18-day trek goes up the Gokyo valley first and crosses the pass eastward to reach base camp, then has a spare day in Kathmandu at the end. The 19-day trek goes to base camp first, by Tengboche and Dingboche, crosses the pass westward and finishes with a full day at Gokyo for Gokyo Ri and the fifth lake.",
  }),
  "high-pass": () => ({
    question: "Which of the high-pass itineraries should I choose?",
    answer:
      "All four visit Everest Base Camp and Kala Patthar and include a sightseeing day in Kathmandu. The 18-day trek adds the Kongma La (5,535 m), the highest of the three passes, after a hike up Chhukung Ri. The 19-day Kongma La and Cho La trek adds the Cho La and a night at Gokyo. The 19-day Cho La and Renjo La trek skips the Kongma La but adds a full day at Gokyo and leaves over the Renjo La and down the Bhote Koshi valley. The 20-day trek crosses all three passes.",
  }),
  "three-passes": () => ({
    question: "What is the difference between the Three Passes itineraries?",
    answer:
      "The 19, 20 and 21-day treks run anticlockwise: from Namche west through Thame to the Renjo La, then the Cho La, Everest Base Camp and Kala Patthar, and the Kongma La last, returning by Tengboche. The 19-day trek flies to Lukla the morning after you arrive, the 20-day trek adds a sightseeing day in Kathmandu, and the 21-day trek adds that and an acclimatisation day at Thame before the Renjo La. The 22-day Everest Base Camp and Three Passes trek runs clockwise from the Kongma La, with acclimatisation days at Namche and Dingboche, a hike up Chhukung Ri and a night at Thame on the way out.",
  }),
  "everest-view": () => ({
    question: "What is the difference between the 7, 8 and 9-day Everest View treks?",
    answer:
      "All three fly to Lukla, walk to Namche Bazaar and visit the Everest View Hotel and the Sherpa village of Khumjung. The 7-day trek does this from a base in Namche and walks back down to Lukla. The 8-day trek adds a sightseeing and preparation day in Kathmandu before the flight. The 9-day trek goes further instead: a night in Khumjung and a night at Tengboche, with its monastery and the view of Ama Dablam, before returning through Namche.",
  }),
  jiri: () => ({
    question: "What is the difference between the two Jiri treks?",
    answer: `Both start with a sightseeing day in Kathmandu, the drive to Jiri and the week-long walk in to Phakding over the Lamjura La and Taksindu La, and both fly out from Lukla. The 22-day trek then follows the classic route to Everest Base Camp and Kala Patthar, with acclimatisation days at Namche and Dingboche. The ${daysOf("Jiri to Three Passes Trek")}-day Jiri to Three Passes trek crosses the Kongma La, the Cho La and the Renjo La as well, with Gokyo Ri and the Gokyo lakes.`,
  }),
  salleri: () => ({
    question: "What is the difference between the three Salleri treks?",
    answer: `All three drive to Salleri, walk in for four days to Phakding and fly out from Lukla. The 19-day trek follows the classic route to Everest Base Camp and Kala Patthar, with a sightseeing day in Kathmandu before the drive. The 20-day trek goes up the Gokyo valley instead, climbs Gokyo Ri and crosses the Cho La to base camp. The ${daysOf("Salleri to Everest Three Passes Trek")}-day Salleri to Everest Three Passes trek crosses the Kongma La, the Cho La and the Renjo La.`,
  }),
  road: () => ({
    question: "Which road and flight option should I choose?",
    answer:
      "Driving to Surke avoids the most weather-affected part of the trip, the inbound Lukla flight and the night-time transfer to Ramechhap, at the cost of a 14-hour jeep day; flying in and driving out gives you the classic arrival at Lukla and no flight to wait for at the end. On the road-in options you can choose Everest Base Camp (15 days), the Gokyo lakes (17 days), Everest Base Camp via the Cho La (18 days) or the Three Passes (22 days); the fly-in, drive-out option goes to Everest Base Camp in 16 days.",
  }),
};

function versionFaq(t: EverestTrek, f: Facts): Faq {
  if (f.kathmanduToKathmandu) {
    // The same route with the arrival and departure days, and no extra city days.
    const full = EVEREST_TREKS.find((o) => {
      const g = analyse(o);
      return o.family === t.family && !g.kathmanduToKathmandu && !g.tourDay && !g.freeDay && g.exit === f.exit;
    });
    return {
      question: "Why are there no arrival or departure days?",
      answer: `This version is the trek on its own, for travellers who are already in Nepal, want to choose their own hotel or are combining the trek with other plans. Day 1 is the flight to Lukla and day ${f.days} the flight back to Kathmandu, so plan to reach Kathmandu at least a day before the trek, and send us a scan of your passport in advance so that the flights and permits are ready. ${full ? `If you would rather we handled the airport transfers and a Kathmandu hotel as well, choose the ${full.title}, or` : "If you would rather we handled a Kathmandu hotel as well,"} add extra nights in Kathmandu under Add-ons.`,
    };
  }
  if (f.tourDay && f.freeDay) {
    return {
      question: "Why are there extra days in Kathmandu?",
      answer: `Day 2 is a sightseeing and preparation day: your guide collects the permits and confirms the ${f.approach === "flight" ? "flight" : "transport"} while you tour Pashupatinath, Boudhanath, Swayambhunath and Kathmandu Durbar Square by private vehicle. The free day before your departure is a spare day: if ${f.exit === "drive" ? "the drive from Surke is held up" : "the Lukla flight is delayed"}, it absorbs the delay so you still make your international flight; if not, it is yours to enjoy, with a farewell dinner in the evening. Entry fees to the heritage sites are paid locally.`,
    };
  }
  if (f.tourDay) {
    return {
      question: "What happens on the sightseeing day in Kathmandu?",
      answer: `It gives you a day to recover from the flight while your guide collects the permits and confirms the ${f.approach === "flight" ? "Lukla flight" : "onward transport"}. You spend it on a guided tour by private vehicle of Pashupatinath, Boudhanath, Swayambhunath and Kathmandu Durbar Square, with time afterwards to pick up any last pieces of kit in Thamel. Entry fees to the heritage sites are paid locally.`,
    };
  }
  if (f.freeDay) {
    return {
      question: "Why is there a free day in Kathmandu at the end?",
      answer: "It is a spare day for the Lukla flight, which depends on clear weather and can be held up for a day or more. If your flight out of Lukla is delayed, the free day absorbs it so you still make your international flight; if not, the day is yours for Bhaktapur, Patan or shopping in Thamel, with a farewell dinner in the evening.",
    };
  }
  const withTour = EVEREST_TREKS.find((o) => o.family === t.family && o !== t && analyse(o).tourDay);
  return {
    question: "Is there time for sightseeing in Kathmandu?",
    answer: `Not on this version: ${f.approach === "flight" ? "the flight to Lukla leaves the morning after you arrive" : "the drive leaves the morning after you arrive"}. ${withTour ? `If you would like a guided day at Kathmandu's heritage sites, choose the ${withTour.title}, which adds one before the trek, or` : "If you would like a guided day at Kathmandu's heritage sites,"} add an extra night in Kathmandu under Add-ons and ask us about a tour.`,
  };
}

function routeFaq(f: Facts): Faq {
  if (f.exit === "heli") {
    return {
      question: "How does the helicopter return work?",
      answer: `On the last morning in the mountains you climb ${f.heliFrom === GOKYO ? "Gokyo Ri" : "Kala Patthar"} at sunrise, and the helicopter picks you up at ${f.heliFrom!.name} after breakfast. Seats are shared, so you may fly with people from another group. At this altitude the aircraft can lift only a few passengers at a time and may shuttle the group down to a lower helipad in two runs before flying on to Kathmandu; there is a weight limit of about 15 kg of baggage per person. If cloud grounds the helicopter, your guide waits with you or walks you down to a lower helipad; after a long delay we take you down to Lukla for the scheduled flight. Extra nights caused by weather are not included.`,
    };
  }
  if (f.approach === "jiri") {
    return {
      question: "Why walk in from Jiri instead of flying to Lukla?",
      answer: "The walk in from Jiri is the route the first Everest expeditions took before the Lukla airstrip was built in 1964. It takes you through a week of Sherpa, Rai and Jirel villages, rhododendron forests and two passes that most Everest trekkers never see, and it gets you fit and well acclimatised before you reach the Khumbu. It also removes the inbound Lukla flight and its weather delays; you still fly out from Lukla at the end.",
    };
  }
  if (f.approach === "salleri") {
    return {
      question: "Why start from Salleri instead of flying to Lukla?",
      answer: "The four days from Salleri follow part of the old approach route through the hills of Solu — apple orchards at Ringmo, the monastery at Taksindu and the Dudh Koshi gorge — and get you fit and partly acclimatised before you reach the Khumbu. The drive to Salleri is on a mostly paved road, so it avoids the inbound Lukla flight and its weather delays. You still fly out from Lukla at the end.",
    };
  }
  if (f.approach === "surke") {
    return {
      question: "What is the road to Surke like?",
      answer: "It is a long day of about 14 hours. The road is paved as far as Salleri, nine to ten hours from Kathmandu, and beyond that it is an unpaved mountain track above the Dudh Koshi — slow, bumpy and spectacular. It is best from October to May; after rain it can be muddy or blocked by small landslides, and on rare occasions the jeep stops for the night at Salleri. A private jeep for your group can be arranged at extra cost.",
    };
  }
  if (f.exit === "drive") {
    return {
      question: "What is the drive back from Surke like?",
      answer: "It is a long day of about 14 hours. The first part is an unpaved mountain track above the Dudh Koshi to Salleri — slow, bumpy and spectacular — and from Salleri the road is paved all the way to Kathmandu. After rain the track can be muddy or blocked by small landslides, which is why a spare day in Kathmandu follows the drive. A private jeep for your group can be arranged at extra cost.",
    };
  }
  return {
    question: "Where does the Lukla flight leave from?",
    answer: "In spring and autumn most Lukla flights operate from Manthali airport in Ramechhap, about four to five hours' drive from Kathmandu, so the private transfer picks you up at around 1–2 a.m.; it is included, and the return transfer from Ramechhap after the trek is too. In the quieter months the flights leave from Kathmandu itself. The flight takes about half an hour, and the baggage allowance is about 15 kg per person including hand luggage.",
  };
}

function flightDelayFaq(f: Facts): Faq {
  const buffer = f.freeDay && f.flightOut
    ? "This itinerary has a spare day in Kathmandu after the trek, which absorbs most delays on the way out."
    : f.kathmanduToKathmandu && f.flightOut
      ? `The trek ends when you land in Kathmandu on day ${f.days}, so we recommend keeping one or two spare days before your international flight; extra nights in Kathmandu can be added under Add-ons.`
      : f.flightOut
      ? "There is no spare day after the trek on this itinerary, so we recommend not booking your international flight for the day after you return from Lukla, or adding an extra night in Kathmandu under Add-ons."
      : "On this itinerary you only fly in, so a delay costs time at the start; your guide adjusts the days on the trail where possible.";
  return {
    question: "What happens if the Lukla flight is delayed or cancelled?",
    answer: `Lukla flights only operate in clear weather, and cloud or wind can hold them up for hours or, occasionally, days — most often in the monsoon and in early spring. If your flight is delayed, your guide stays with you, rebooks the first available flight and keeps you informed. ${buffer} When fixed-wing flights are grounded for several days, a helicopter seat is usually possible at extra cost, which travel insurance with flight-delay cover may reimburse.`,
  };
}

function cruxFaq(f: Facts): Faq {
  if (f.passes.length) {
    return {
      question: f.passes.length > 1 ? "How hard are the high passes?" : `How hard is the ${f.passes[0].name}?`,
      answer: `${f.passes.length > 1 ? "They are" : "It is"} long, high ${f.passes.length > 1 ? "days" : "day"} rather than technical: a pre-dawn start and seven to eight hours of walking. ${passSentences(f, false)} No ropes are needed in normal autumn and spring conditions, although microspikes help on the ice after fresh snow, and your guide will wait out bad weather rather than cross in it.`,
    };
  }
  if (f.ebc) {
    return {
      question: "How hard is the Everest Base Camp trek?",
      answer: "It is a challenging trek, but not a technical one: no climbing skills are needed, just the fitness to walk five to eight hours a day for a week and a half. The real difficulty is altitude — the nights at Lobuche and Gorak Shep are above 4,900 m — which is why the itinerary climbs slowly, with acclimatisation days at Namche and Dingboche. The hardest days are the walk to Gorak Shep and base camp and the pre-dawn climb of Kala Patthar.",
    };
  }
  if (f.gokyo) {
    return {
      question: "How hard is the Gokyo Lakes trek?",
      answer: "It is a challenging trek, but not a technical one, and quieter than the main base-camp trail. The days are mostly five to six hours, with an acclimatisation day at Namche and short days above Dole, and the hardest part is the pre-dawn climb of Gokyo Ri (5,357 m), two to three hours up a steep path. The nights at Gokyo are at 4,790 m, so you need to be fit and to take the altitude seriously.",
    };
  }
  return {
    question: "Is the Everest View trek suitable for beginners?",
    answer: "Yes. It is a moderate trek with no technical sections, and the highest point is the Everest View Hotel at 3,880 m. The hardest part is the climb from the Dudh Koshi to Namche Bazaar, about 600 m of steady switchbacks. Anyone who is reasonably fit and used to walking five to eight hours a day on steep paths can do it, and it is a good choice for families with older children and for anyone short of time.",
  };
}

function acclimatisationFaq(f: Facts): Faq {
  if (difficultyOf(f) === "moderate") {
    return {
      question: "Will I get altitude sickness?",
      answer: "Serious altitude sickness is rare at the heights of this trek — the highest night is at Namche Bazaar (3,440 m) and the highest point the Everest View Hotel (3,880 m) — but mild symptoms such as a headache or poor sleep are common on the first night in Namche. Walk slowly, drink plenty and tell your guide how you feel; the day hike above Namche and back down to sleep helps your body adjust.",
    };
  }
  return {
    question: "Is there enough time to acclimatise?",
    answer: `Yes. The itinerary has ${word(f.acclimatisationDays)} acclimatisation ${f.acclimatisationDays > 1 ? "days" : "day"} — at ${list(f.acclimatisationPlaces)} — where you climb high during the day and come back down to sleep, and above 3,000 m it gains height slowly.${f.approach === "jiri" || f.approach === "salleri" ? " The walk in from " + (f.approach === "jiri" ? "Jiri" : "Salleri") + " also prepares you well before you reach the Khumbu." : ""}${f.exit === "heli" ? " The helicopter saves time on the way down only; the ascent is never shortened." : ""} Your guide checks everyone's oxygen saturation with a pulse oximeter every evening from Namche upward, and if you would like an extra acclimatisation day, ask us to add one.`,
  };
}

function riskFaq(f: Facts): Faq {
  const risks = [
    `Altitude: the itinerary gains height slowly, with ${f.acclimatisationDays > 1 ? "acclimatisation days" : "an acclimatisation day"} and daily oxygen checks from Namche upward, and anyone whose symptoms get worse goes down at once.`,
    ...(f.passes.length
      ? [`Weather and ice on the ${list(f.passes.map((x) => x.name))}: we cross before dawn, carry microspikes, and your guide holds the group rather than cross in snow or high wind.`]
      : []),
    ...(f.glacierCrossing
      ? ["Glacier crossings: the route over the rubble-covered ice shifts from season to season, and your guide chooses the safest line on the day."]
      : []),
    "Lukla flights: they depend on the weather, so we build in time where we can and your guide rebooks immediately if a flight is held up.",
    ...(f.approach !== "flight" || f.exit === "drive"
      ? ["The roads: landslides and mud are possible, mostly in and just after the monsoon, so we drive in the main seasons and with experienced drivers."]
      : []),
    "Remoteness: the upper valleys are days from a road, so serious emergencies are handled by helicopter evacuation, weather permitting.",
  ];
  return {
    question: "Do you have a risk assessment for this trek?",
    answer: `Yes. These are the main risks on this trek and how we manage them. ${risks.join(" ")} We are happy to go through this with your group before the trek.`,
  };
}

export function buildFaqs(t: EverestTrek, f: Facts): Faq[] {
  const start =
    f.approach === "jiri"
      ? "The walking starts at Jiri, about eight hours' drive from the city, and finishes at Lukla, where you fly back to Kathmandu."
      : f.approach === "salleri"
        ? "The walking starts at Salleri, about ten hours' drive from the city, and finishes at Lukla, where you fly back to Kathmandu."
        : f.approach === "surke"
          ? "The walking starts at Surke, at the end of the jeep road below Lukla, and finishes at Lukla, where you fly back to Kathmandu."
          : f.exit === "heli"
            ? `The walking starts at Lukla, after the flight from Kathmandu, and finishes at ${f.heliFrom!.name}, where the helicopter picks you up.`
            : f.exit === "drive"
              ? "The walking starts at Lukla, after the flight from Kathmandu, and finishes at Surke, where the jeep picks you up."
              : "The walking starts and finishes at Lukla, a short flight from Kathmandu.";

  return [
    {
      question: "Where does the trek start and finish?",
      answer: f.kathmanduToKathmandu
        ? `In Kathmandu. Your guide collects you from your hotel early on day 1, and on day ${f.days} we drop you back at your hotel. There is no arrival day, airport transfer or Kathmandu hotel in the package, so plan to reach Nepal at least a day before the start — we are happy to book a Kathmandu hotel for you. ${start}`
        : `In Kathmandu. We meet you at Tribhuvan International Airport on day 1 and take you to your hotel, and drive you back to the airport on day ${f.days}. ${start}`,
    },
    COMPARISON[t.family](),
    versionFaq(t, f),
    routeFaq(f),
    flightDelayFaq(f),
    {
      question: "Do I need permits and a guide?",
      answer: `Yes. You need the Sagarmatha National Park entry permit and the Khumbu Pasang Lhamu Rural Municipality permit${f.approach === "jiri" ? ", plus the Gaurishankar Conservation Area permit for the walk in from Jiri" : ""}. All of them, and a government-licensed English-speaking guide for the whole trek, are included in this package, and we arrange the permits from a scan of your passport.`,
    },
    cruxFaq(f),
    acclimatisationFaq(f),
    {
      question: "What are the teahouses like?",
      answer: `Simple but welcoming: twin rooms with mattresses and blankets, and a warm dining room where everyone gathers in the evening. The lodges at Lukla, Phakding and Namche are the most comfortable, many with attached bathrooms and hot showers. ${f.highestSleep.elevation >= 4500 ? `Higher up they become more basic, and ${f.highestSleep.name} is the simplest and coldest of all, so a warm sleeping bag makes all the difference.` : "Higher up they are simpler, with shared toilets."}`,
    },
    {
      question: "What happens if someone gets altitude sickness?",
      answer: `Your guide watches for symptoms and checks oxygen saturation every evening from Namche upward. Mild symptoms mean resting or going no higher; anything worse means descending at once, which in the Khumbu is almost always possible on foot.${f.overnightStops.includes("Pheriche") || f.overnightStops.includes("Dingboche") ? " The Himalayan Rescue Association runs an aid post at Pheriche in the main seasons." : ""} In an emergency a helicopter can be called, which is why your insurance must cover evacuation.`,
    },
    {
      question: "Is helicopter evacuation possible in an emergency?",
      answer: `Yes. In case of an emergency, helicopter evacuation is possible from each overnight stop along the trekking route — ${list(f.overnightStops)} — depending on weather conditions and accessibility. Helicopters fly only in daylight and in clear enough weather; when one cannot reach you, your guide takes you down on foot to a lower village while the evacuation is arranged.`,
    },
    {
      question: "What medical support is there on the trek?",
      answer: "Our trekking guides carry a basic first-aid kit and common medicines, and check everyone's oxygen saturation with a pulse oximeter every evening from Namche upward. If you require a dedicated medical professional with relevant qualifications and mountain experience, we can arrange one at an additional cost of US$75 per day for the entire group — you can add this under Add-ons. Emergency procedures and evacuation arrangements can also be discussed and clarified before the trek.",
    },
    riskFaq(f),
    {
      question: "What travel insurance do I need?",
      answer: `We provide insurance coverage for our trekking staff only. For your personal travel insurance, please arrange a policy that includes emergency helicopter evacuation up to the highest altitude of this trek — ${theName(f.highest, false)} at ${m(f.highest.elevation)} — along with medical expenses and, ideally, flight delay and cancellation, and check the policy coverage carefully before purchasing. Please send us the policy details before the trek; your guide carries a copy on the trail.`,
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
      answer: `Yes. The Everest region is one of the areas we trek most often, and our experienced guides have walked this route many times. They know the lodges at each overnight stop, the local conditions and the challenges${f.passes.length ? ` — from the glacier crossings to the ${list(f.passes.map((x) => x.name))}` : f.approach === "jiri" || f.approach === "salleri" ? " — from the long climbs of the walk in to the high ground below Everest" : ""}.`,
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

const RAMECHHAP = "from Ramechhap in the main seasons, with the private transfer between Kathmandu and Ramechhap";

function transportLine(f: Facts): [string, string] {
  if (f.exit === "heli") return ["Flights", `Flight from Kathmandu to Lukla (${RAMECHHAP}), and the helicopter flight from ${f.heliFrom!.name} to Kathmandu on a shared basis.`];
  if (f.exit === "drive") return ["Flight & Transport", `Flight from Kathmandu to Lukla (${RAMECHHAP}), and the jeep from Surke to Kathmandu.`];
  if (f.approach === "surke") return ["Transport & Flight", `Jeep from Kathmandu to Surke, and the flight from Lukla to Kathmandu (${RAMECHHAP.replace("from Ramechhap", "to Ramechhap")}).`];
  if (f.approach === "jiri") return ["Transport & Flight", `Ground transport from Kathmandu to Jiri, and the flight from Lukla to Kathmandu (${RAMECHHAP.replace("from Ramechhap", "to Ramechhap")}).`];
  if (f.approach === "salleri") return ["Transport & Flight", `Jeep from Kathmandu to Salleri, and the flight from Lukla to Kathmandu (${RAMECHHAP.replace("from Ramechhap", "to Ramechhap")}).`];
  return ["Flights", `Return flights between Kathmandu and Lukla (${RAMECHHAP}).`];
}

export function buildInclusions(f: Facts): string {
  const k2k = f.kathmanduToKathmandu;
  return labelled([
    k2k
      ? ["Hotel Transfers", `Pick-up from your Kathmandu hotel on day 1 and drop-off back at your hotel on day ${f.days} by private vehicle.`]
      : ["Airport Transfers", "Pick-up on arrival and drop-off for your departure at Tribhuvan International Airport by private vehicle."],
    transportLine(f),
    ...(f.tourDay
      ? ([["Kathmandu Sightseeing", "A guided tour of Pashupatinath, Boudhanath, Swayambhunath and Kathmandu Durbar Square by private vehicle on day 2."]] as [string, string][])
      : []),
    [
      "Accommodation",
      k2k
        ? `${cap(word(f.teahouseNights))} nights in teahouse lodges on the trek.`
        : `${cap(word(f.kathmanduNights))} ${f.kathmanduNights === 1 ? "night" : "nights"} in a Kathmandu hotel with breakfast and ${word(f.teahouseNights)} nights in teahouse lodges on the trek.`,
    ],
    ["Meals", k2k ? "Breakfast, lunch and dinner throughout the trek." : "Breakfast, lunch and dinner throughout the trek, plus breakfast at your Kathmandu hotel."],
    [
      "Documents",
      `${f.approach === "jiri" ? "Gaurishankar Conservation Area Permit, " : ""}Sagarmatha National Park entry permit, Khumbu Pasang Lhamu Rural Municipality permit, official paperwork, service charges and government taxes.`,
    ],
    ["Experienced Guide", "One government-licensed, English-speaking trekking guide for every six trekkers, for the whole trek, with their wages, meals, accommodation, flights and insurance."],
    ["Porters", "One porter for every two trekkers to carry your main luggage, with their wages, meals, accommodation and insurance."],
    ["Duffel Bag", "Big Sky Treks duffel bag for the porter to carry. Leave suitcases and anything you don't need at your Kathmandu hotel."],
    ["Trekking Map", "A detailed route map for the group leader."],
    ["Health & Safety", "First aid kit and pulse oximeter carried by the guide, with daily oxygen checks from Namche upward."],
    ["Gift and Souvenir", "A special gift from Big Sky Treks to remember your journey in the Everest region."],
    ...(k2k ? [] : ([["Farewell Dinner", "A farewell dinner of Nepali food in Kathmandu at the end of the trek."]] as [string, string][])),
  ]);
}

export function buildExclusions(f: Facts): string {
  const k2k = f.kathmanduToKathmandu;
  return labelled([
    ["Flight Ticket", "International flights and airport taxes."],
    ["Nepal Visa", "Obtainable on arrival at Tribhuvan International Airport."],
    ...(k2k
      ? ([["Airport Transfers", "Transfers between Tribhuvan International Airport and your hotel when you arrive in and leave Nepal."]] as [string, string][])
      : []),
    ["City Meals", k2k ? "All meals in Kathmandu." : "Lunch and dinner in Kathmandu, apart from the farewell dinner."],
    f.tourDay ? ["Entry Fees", "Entrance fees to the heritage sites on the Kathmandu sightseeing tour."] : ["City Tour", "Sightseeing in Kathmandu, which is not part of this itinerary."],
    k2k
      ? ["Kathmandu Hotel", "Hotel nights in Kathmandu before and after the trek (available as an add-on)."]
      : ["Extra Nights", "Hotel nights in Kathmandu if you arrive early, leave late or finish the trek early (available as an add-on)."],
    ["Excess Baggage", `Charges for baggage over the ${f.exit === "heli" ? "flight and helicopter allowances" : "Lukla flight allowance"} of about 15 kg per person.`],
    ...(f.approach === "surke" || f.exit === "drive" || f.approach === "salleri"
      ? ([["Private Jeep", "A private jeep for your group in place of the reserved seats, available on request at extra cost."]] as [string, string][])
      : []),
    ["Personal Expenses", "Snacks, bottled water, drinks, hot showers, Wi-Fi, battery charging and laundry."],
    ["Travel Insurance", `Must cover trekking to ${m(Math.ceil((f.highest.elevation + 1) / 500) * 500)} and emergency helicopter evacuation.`],
    ["Trekking Equipment", `Personal gear and clothing${f.passes.length ? ", including microspikes for the passes" : ""}. Sleeping bags and down jackets can be hired in Kathmandu.`],
    ["Tips & Gifts", "Gratuities for guides, porters and drivers are expected in Nepalese trekking culture."],
    [
      "Unforeseen Costs",
      `Extra nights or transport caused by Lukla flight delays${f.exit === "heli" ? " or a grounded helicopter" : ""}${f.passes.length ? ", snow on the passes" : ""}${f.approach !== "flight" || f.exit === "drive" ? ", landslides on the road" : ""} or illness, including a helicopter seat if fixed-wing flights are grounded for several days.`,
    ],
  ]);
}

export type Addon = { title: string; description: string; unit: string; pricePerUnit: number };

export function buildAddons(f: Facts): Addon[] {
  return [
    {
      title: "Extra Night in Kathmandu",
      description: "An extra hotel night in Kathmandu with breakfast, before or after the trek — a good buffer against Lukla flight delays.",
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
// Page structure and SEO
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

function routeShort(f: Facts): string {
  if (f.passes.length === 3) return `over the ${list(f.passes.map((x) => x.name))} with Everest Base Camp`;
  if (f.passes.length) return `over the ${list(f.passes.map((x) => `${x.name} (${m(x.elevation)})`))} to Everest Base Camp${f.gokyo && f.passes.length === 1 && f.passes[0].name === "Cho La" ? " and Gokyo" : ""}`;
  if (f.ebc && f.gokyo) return "to the Gokyo lakes, Gokyo Ri and Everest Base Camp";
  if (f.gokyo) return "to the Gokyo lakes and Gokyo Ri (5,357 m)";
  if (f.ebc) return "to Everest Base Camp (5,364 m) and Kala Patthar";
  return "to Namche Bazaar and the Everest View Hotel";
}

function wayShort(f: Facts): string {
  if (f.exit === "heli") return `, flying back by helicopter from ${f.heliFrom!.name}`;
  if (f.exit === "drive") return ", flying in to Lukla and driving back from Surke";
  if (f.approach === "surke") return ", driving in to Surke and flying out from Lukla";
  if (f.approach === "jiri") return ", walking in from Jiri";
  if (f.approach === "salleri") return ", walking in from Salleri";
  return " from Lukla";
}

export function buildSectionData(t: EverestTrek, f: Facts) {
  const highs = [
    ...(f.ebc ? ["Everest Base Camp (5,364 m)"] : []),
    ...f.passes.map((x) => `the ${x.name} (${m(x.elevation)})`),
    ...(f.gokyo && !f.passes.length ? ["the Gokyo lakes"] : []),
  ];
  return {
    itinerary: {
      heading: "Itinerary",
      description: `Day by day from ${f.kathmanduToKathmandu ? "the flight to Lukla on day 1 to the flight back to Kathmandu" : "your arrival in Kathmandu to departure"} on day ${f.days}, with the elevation and accommodation of every overnight stop${highs.length ? ` — up to ${list(highs)} and back` : " — up to Namche Bazaar and the Everest View Hotel and back"}.`,
    },
    inEx: {
      heading: "Inclusions & Exclusions",
      description: f.kathmanduToKathmandu
        ? `The Kathmandu hotel pickup and drop-off, ${transportIncluded(f)}, teahouse accommodation, all trekking meals, the permits, a licensed guide and porters are included. International flights, airport transfers, Kathmandu hotels, insurance and personal expenses are not.`
        : `Airport transfers, Kathmandu hotel nights, ${transportIncluded(f)}, teahouse accommodation, all trekking meals, the permits, a licensed guide and porters are included. International flights, insurance, city lunches and dinners and personal expenses are not.`,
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
      description: "Photos from Big Sky Treks departures in the Everest region: the Sherpa villages of the Khumbu, the high valleys and the peaks around Everest.",
    },
    map: {
      heading: "Route Map",
      description: "Every overnight stop from Kathmandu to the Khumbu and back, pinned at its exact location. Tap a marker for the place and where you stay.",
    },
    fixedDepartures: {
      heading: "Fix Departure",
      description: "This trek runs every week on the selected day. Choose custom dates for one-off departures.",
    },
  };
}

const KEYWORDS: Record<Family, string[]> = {
  ebc: ["Everest Base Camp Trek", "EBC trek itinerary", "Kala Patthar", "Everest trek cost", "Lukla flight"],
  "ebc-gokyo": ["Everest Base Camp and Gokyo Lakes Trek", "Gokyo Lakes Trek", "Gokyo Ri", "Everest Base Camp trek", "Gokyo trek cost"],
  "cho-la": ["Cho La Pass Trek", "Everest Base Camp via Cho La", "Gokyo Lakes", "Gokyo Ri", "Everest Base Camp trek"],
  "high-pass": ["Everest High Pass Trek", "Kongma La Pass", "Cho La Pass", "Renjo La Pass", "Everest Base Camp trek"],
  "three-passes": ["Everest Three Passes Trek", "Kongma La", "Cho La", "Renjo La", "Everest Base Camp"],
  "everest-view": ["Everest View Trek", "Everest View Hotel", "Namche Bazaar trek", "short Everest trek", "Khumjung"],
  jiri: ["Jiri to Everest Base Camp Trek", "Everest classic route", "Jiri trek", "Lamjura La", "Everest Base Camp trek"],
  salleri: ["Salleri to Everest Base Camp Trek", "Everest trek without Lukla flight", "Phaplu Salleri trek", "Everest Base Camp trek", "Solu Khumbu trek"],
  road: ["Everest Base Camp trek by road", "Kathmandu to Surke jeep", "Everest trek without flight", "Surke Lukla", "Everest Base Camp trek"],
};

const TAGS: Record<Family, string[]> = {
  ebc: ["Everest Base Camp", "Everest Region", "Kala Patthar", "Namche Bazaar", "Nepal Trekking"],
  "ebc-gokyo": ["Everest Base Camp", "Gokyo Lakes", "Everest Region", "Gokyo Ri", "Nepal Trekking"],
  "cho-la": ["Cho La Pass", "Everest Base Camp", "Gokyo Lakes", "Everest Region", "Nepal Trekking"],
  "high-pass": ["High Passes", "Everest Base Camp", "Everest Region", "Kongma La", "Nepal Trekking"],
  "three-passes": ["Three Passes", "Everest Base Camp", "Everest Region", "Gokyo Lakes", "Nepal Trekking"],
  "everest-view": ["Everest View", "Namche Bazaar", "Everest Region", "Short Trek", "Nepal Trekking"],
  jiri: ["Jiri", "Classic Route", "Everest Base Camp", "Everest Region", "Nepal Trekking"],
  salleri: ["Salleri", "Everest Base Camp", "Everest Region", "No Lukla Flight", "Nepal Trekking"],
  road: ["Everest by Road", "Surke", "Everest Base Camp", "Everest Region", "Nepal Trekking"],
};

export function buildMeta(t: EverestTrek, f: Facts) {
  const title = [`${t.title} – Itinerary, Cost & Permits`, `${t.title} – Itinerary & Cost`, t.title].find((x) => x.length <= 70) ?? t.title;
  const route = `${f.days}-day trek ${routeShort(f)}${wayShort(f)}${f.kathmanduToKathmandu ? ", Kathmandu to Kathmandu" : ""}`;
  const candidates = [
    `${route}. Permits, guide, porters, teahouses and ${transportIncluded(f)} included.`,
    `${route}. Permits, guide, porters and teahouses included.`,
    `${route}. Guide, porters and permits included.`,
  ];
  const plain = t.title.replace(/ \d+ Days$/, "");
  return {
    title,
    description: candidates.find((d) => d.length <= 160) ?? candidates.at(-1)!,
    keywords: [
      t.title,
      `${f.days} day ${plain}`,
      ...(f.kathmanduToKathmandu ? [`${plain} Kathmandu to Kathmandu`] : []),
      ...KEYWORDS[t.family],
      "Sagarmatha National Park",
      "Everest trekking package",
    ].join(", "),
    tags: TAGS[t.family].join(", "),
  };
}

// ---------------------------------------------------------------------------
// Prices
// ---------------------------------------------------------------------------

/**
 * The "from" price (largest group), built from the cost of what the
 * itinerary actually uses and calibrated so the standard 14-day Everest Base
 * Camp trek comes out at its published US$1,450. Review before publishing:
 * these are a starting point, not a quote from the price list.
 */
const COST = {
  fixed: 50, // permits, hotel pickups, duffel, map, gift
  cityServices: 20, // airport transfers and the farewell dinner; not on Kathmandu-to-Kathmandu treks
  flight: 220, // one Lukla flight leg, with the Ramechhap transfer
  helicopter: 1000, // a shared helicopter seat back to Kathmandu
  jeepSurke: 80, // a reserved seat on the Kathmandu–Surke jeep
  driveJiri: 60,
  driveSalleri: 70,
  teahouseNight: 65, // lodge, three meals and the guide and porter share
  highNight: 25, // supplement for each lodge night at 4,000 m or higher
  kathmanduNight: 50, // hotel with breakfast, and the sightseeing tour on that day
  pass: 100, // per high pass: the guide's pass-day supplement and safety kit
};

const round50 = (n: number) => Math.round(n / 50) * 50;

export function basePrice(f: Facts): number {
  const legs =
    (f.flightIn ? COST.flight : 0) +
    (f.flightOut ? COST.flight : 0) +
    (f.exit === "heli" ? COST.helicopter : 0) +
    (f.approach === "surke" ? COST.jeepSurke : 0) +
    (f.exit === "drive" ? COST.jeepSurke : 0) +
    (f.approach === "jiri" ? COST.driveJiri : 0) +
    (f.approach === "salleri" ? COST.driveSalleri : 0);
  return round50(
    COST.fixed +
      (f.kathmanduToKathmandu ? 0 : COST.cityServices) +
      legs +
      COST.teahouseNight * f.teahouseNights +
      COST.highNight * f.highNights +
      COST.kathmanduNight * f.kathmanduNights +
      COST.pass * f.passes.length,
  );
}

/** The same group-size bands and spreads as the existing Everest Base Camp pages. */
export function pricingTiers(f: Facts): [string, number][] {
  const base = basePrice(f);
  return [
    ["1-1", base + 500],
    ["2-5", base + 100],
    ["6-15", base + 50],
    ["16-20", base],
  ];
}

// ---------------------------------------------------------------------------
// Gallery: photos already on the Everest pages, reused with their captions
// ---------------------------------------------------------------------------

const PHOTOS = {
  base: [
    "big-sky-treks/everest-base-camp-trek/1776048759254-everest-base-camp-trek-gallery-2",
    "big-sky-treks/everest-base-camp-trek/1776048766301-everest-base-camp-trek-gallery-3",
    "big-sky-treks/everest-base-camp-trek/1776048781910-everest-base-camp-trek-hero",
    "big-sky-treks/everest-base-camp-trek/1776048754580-everest-base-camp-trek-gallery-1",
  ],
  ebc: [
    "big-sky-treks/everest-base-camp-trek/1776048794241-everest-base-camp-trek-gallery-5",
    "big-sky-treks/everest-base-camp-trek/1776048787313-everest-base-camp-trek-gallery-4",
    "big-sky-treks/ebc-chola-pass-trek/1776482642246-chola-pass-trek-gallery-2",
    "big-sky-treks/ebc-kongma-la-pass-trek/1776313282982-kongma-la-pass-trek-gallery-4",
    "big-sky-treks/ebc-chola-pass-trek/1776482666560-chola-pass-trek-gallery-5",
  ],
  gokyo: [
    "big-sky-treks/gokyo-lake-trek/1776612041442-gokyo-lake-trek-hero",
    "big-sky-treks/gokyo-lake-trek/1776612026204-gokyo-lake-trek-gallery-1",
    "big-sky-treks/gokyo-lake-trek/1776612031282-gokyo-lake-trek-gallery-2",
    "big-sky-treks/gokyo-lake-trek/1776612036084-gokyo-lake-trek-gallery-3",
    "big-sky-treks/gokyo-lake-trek/1776612046372-gokyo-lake-trek-gallery-4",
    "big-sky-treks/gokyo-lake-trek/1776612052017-gokyo-lake-trek-gallery-5",
    "big-sky-treks/ebc-kongma-la-pass-trek/1776313306271-kongma-la-pass-trek-gallery-5",
  ],
  choLa: [
    "big-sky-treks/ebc-chola-pass-trek/1776482638147-chola-pass-trek-gallery-1",
    "big-sky-treks/ebc-chola-pass-trek/1776482652232-chola-pass-trek-gallery-3",
    "big-sky-treks/ebc-chola-pass-trek/1776482658630-chola-pass-trek-hero",
  ],
  kongmaLa: [
    "big-sky-treks/ebc-kongma-la-pass-trek/1776313159246-kongma-la-pass-trek-hero",
    "big-sky-treks/ebc-kongma-la-pass-trek/1776313183317-Kongma-La-pass-gallery-1",
    "big-sky-treks/ebc-kongma-la-pass-trek/1776313214904-kongma-la-pass-gallery-2",
  ],
  renjoLa: [
    "big-sky-treks/renjo-la-pass-trek/1776503896467-renjo-la-pass-trek-gallery-1",
    "big-sky-treks/renjo-la-pass-trek/1776503901586-renjo-la-pass-trek-gallery-2",
    "big-sky-treks/renjo-la-pass-trek/1776503923893-renjo-la-pass-trek-gallery-3",
    "big-sky-treks/renjo-la-pass-trek/1776504191627-Gokyo-Renjo-La-Pass-Trek-1",
  ],
  threePasses: [
    "big-sky-treks/three-pass-trek/1776480310857-three-pass-trek-hero__1_",
    "big-sky-treks/three-pass-trek/1776480464618-three-pass-trek-gallery-1",
    "big-sky-treks/three-pass-trek/1776480611696-three-pass-trek-gallery-3",
    "big-sky-treks/three-pass-trek/1776479776263-three-pass-trek-gallery-4",
    "big-sky-treks/three-pass-trek/1776479803092-three-pass-trek-gallery-5",
    "big-sky-treks/three-pass-trek/1776479721261-three-pass-trek-gallery-2",
  ],
  everestView: [
    "big-sky-treks/everest-view-trek/1776668314400-everest-view-trek-hero",
    "big-sky-treks/everest-view-trek/1776668301027-everest-view-trek-gallery-1",
    "big-sky-treks/everest-view-trek/1776668305065-everest-view-trek-gallery-2",
    "big-sky-treks/everest-view-trek/1776668310331-everest-view-trek-gallery-3",
    "big-sky-treks/everest-view-trek/1776668319949-everest-view-trek-gallery-4",
    "big-sky-treks/everest-view-trek/1776668325808-everest-view-trek-gallery-5",
  ],
};

export const ALL_PHOTO_IDS = [...new Set(Object.values(PHOTOS).flat())];

export function buildGallery(f: Facts): string[] {
  const sets = [
    ...(f.family === "everest-view" ? [PHOTOS.everestView] : []),
    ...(f.passes.length === 3 ? [PHOTOS.threePasses] : []),
    ...(f.passes.some((x) => x.name === "Kongma La") ? [PHOTOS.kongmaLa] : []),
    ...(f.passes.some((x) => x.name === "Cho La") ? [PHOTOS.choLa] : []),
    ...(f.passes.some((x) => x.name === "Renjo La") ? [PHOTOS.renjoLa] : []),
    ...(f.gokyo ? [PHOTOS.gokyo] : []),
    ...(f.ebc ? [PHOTOS.ebc] : []),
    PHOTOS.base,
  ];
  return [...new Set(sets.flat())].slice(0, 24);
}
