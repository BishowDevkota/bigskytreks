/**
 * Turns a trek-and-tour spec into a TourPackage for
 * scripts/create-tour-packages.mts --set trek-tours.
 *
 * The days come from ./days.ts, the prices from the Nepal tours' cost model
 * (scripts/nepal-tours/build.ts `pricing`), and the rest is written here for
 * a trip that is part trek, part tour: teahouses as well as hotels, a
 * trekking guide and porters, trekking permits and the altitude, alongside
 * Chitwan, Pokhara and Kathmandu. A spec supplies its own overview,
 * highlights, photos and meta copy.
 */
import { PLACES, pricing, slugify, type Weekday } from "../nepal-tours/build";
import { STAY } from "../nepal-tours/days-city";
import type { Seg } from "../nepal-tours/types";
import type { GalleryPhoto, Stop, TourPackage } from "../tour-packages/types";
import type { Area } from "./costs";
import { AREA_OF, type Trek } from "./days";

export type Faq = { question: string; answer: string };

export type TrekTourSpec = {
  title: string;
  region: { name: string; slug: string };
  trek: Trek;
  start: Stop;
  segs: Seg[];
  /** The tour parts, which pick the inclusions, FAQs, add-ons and sections. */
  chitwan: boolean;
  /** A sightseeing day in Pokhara. */
  pokharaTour: boolean;
  rafting?: boolean;
  /** Drives from Kathmandu to Pokhara (the flight can replace it). */
  drivesToPokhara?: boolean;
  overview: [string, string];
  highlights: [string, string][];
  /** The hero first. */
  gallery: GalleryPhoto[];
  departure: Weekday;
  difficulty: TourPackage["difficulty"];
  route: string;
  /** Placed before the generated FAQs. */
  faqs?: Faq[];
  similar: string[];
  meta: { description: string; keywords: string[]; tags: string[]; title?: string };
};

const words = (list: string[]) => (list.length > 1 ? `${list.slice(0, -1).join(", ")} and ${list.at(-1)}` : list[0] ?? "");
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const m = (n: number) => `${n.toLocaleString("en-US")} m`;

// ── The treks ───────────────────────────────────────────────────────────────

type TrekInfo = {
  /** "the Ghorepani Poon Hill trek" */
  name: string;
  /** Standalone page with the same trek days. */
  standalone: string;
  highest: { name: string; elevation: number };
  highestNight: { name: string; elevation: number };
  /** Ground transport into and out of the trek, for the inclusions. */
  transport: string;
  /** Two paragraphs for "About the Trek". */
  about: [string, string];
  fitness: string;
  altitude: string;
  /** Whether a sleeping bag and down jacket are needed (and the hire add-on offered). */
  cold: boolean;
  season: string;
};

const TREKS: Record<Trek, TrekInfo> = {
  poonHill: {
    name: "the Ghorepani Poon Hill trek",
    standalone: "ghorepani-poon-hill-trek-4-days",
    highest: { name: "Poon Hill", elevation: 3210 },
    highestNight: { name: "Ghorepani", elevation: 2860 },
    transport: "the drive from Pokhara to Nayapul and the jeep from Ghandruk back to Pokhara",
    about: [
      "The <strong>Ghorepani Poon Hill trek</strong> is the classic short trek of the Annapurna foothills, a four-day loop from Pokhara through the Annapurna Conservation Area. From the road at Nayapul you follow the Bhurungdi Khola to Tikhedhunga, climb the famous stone staircase through the Magar village of Ulleri, and walk up through forests of oak, magnolia and rhododendron to <strong>Ghorepani (2,860 m)</strong> on the ridge.",
      "Before dawn you climb to the viewing tower on <strong>Poon Hill (3,210 m)</strong> for the sunrise over more than twenty peaks, from Dhaulagiri and Annapurna I to Machhapuchhre, then cross the ridge to Tadapani and come down through the Gurung village of <strong>Ghandruk</strong>, where a jeep meets you for the drive back to Pokhara. The days are short, the lodges comfortable and the altitude modest, which makes it the easiest way to stand in front of the Himalaya on foot.",
    ],
    fitness:
      "If you can walk for five or six hours with breaks, you can do this trek; no previous trekking experience is needed. The hardest part is the second day, when the trail climbs more than three thousand stone steps from Tikhedhunga to Ulleri and on to Ghorepani, about 1,300 m of ascent in all. A few weeks of walking, stair climbing or cycling before you come make it much more enjoyable. The tour days in Kathmandu and Chitwan are easy.",
    altitude:
      "Rarely. The highest night is at Ghorepani (2,860 m) and the highest point Poon Hill (3,210 m), climbed at dawn and left within the hour, which is below the height where altitude sickness usually becomes a problem. A few people feel a mild headache or breathlessness at Ghorepani; walk slowly, drink plenty of water and tell your guide if you feel unwell.",
    cold: false,
    season:
      "<strong>October and November</strong> bring the clearest skies on Poon Hill after the monsoon, and <strong>March and April</strong> the rhododendrons in flower around Ghorepani, with more haze over the mountains. From December to February the trek is still very good, with clear, cold mornings and sometimes snow at Ghorepani. From late June to September the monsoon brings rain, leeches and cloud over the peaks.",
  },
  mardi: {
    name: "the Mardi Himal trek",
    standalone: "mardi-himal-base-camp-trek-5-days",
    highest: { name: "Mardi Himal Base Camp", elevation: 4500 },
    highestNight: { name: "High Camp", elevation: 3580 },
    transport: "the drive from Pokhara to Kande and the jeep from Siding back to Pokhara",
    about: [
      "The <strong>Mardi Himal trek</strong> follows a narrow ridge north from the foothills above Pokhara straight towards <strong>Machhapuchhre (6,993 m)</strong>, the Fishtail, one of the newer trails in the Annapurna region and still far quieter than the Annapurna Base Camp route. From Kande you walk over Australian Camp to Pitam Deurali, through moss-hung rhododendron forest to Forest Camp, and out above the trees to <strong>High Camp (3,580 m)</strong>, face to face with the mountain.",
      "From High Camp a long day climbs past the Upper Viewpoint and along the moraine to <strong>Mardi Himal Base Camp (4,500 m)</strong>, a bare shelf beneath the ice of Mardi Himal and Machhapuchhre's south-west face, and back for a second night at High Camp. The last day drops through the forest to the Gurung village of Siding and a jeep back to Pokhara. It is five days on foot, with simple teahouses and the closest view of Machhapuchhre you can reach without climbing.",
    ],
    fitness:
      "You need to be fit and used to walking: the days are five to seven hours, mostly steep, and the base camp day is long, about eight to nine hours there and back from High Camp, with the last of it on rough moraine. The descent to Siding, more than 1,800 m in a day, is hard on the knees, so bring poles. No technical skills are needed, and previous trekking experience helps but is not essential. The tour days are easy.",
    altitude:
      "It can be, because the trail gains height quickly. You sleep at High Camp (3,580 m) for two nights and climb to Mardi Himal Base Camp (4,500 m) as a day hike, coming back down to sleep, which is the safest way to go high. Some people feel a headache or breathlessness above 3,500 m; walk slowly, drink plenty and tell your guide at once if you feel unwell. If anyone is struggling, the Upper Viewpoint (4,200 m) is a fine place to turn round.",
    cold: true,
    season:
      "<strong>October and November</strong> bring the clearest views of Machhapuchhre, and <strong>March to May</strong> the rhododendron forests in flower below High Camp. From December to February the ridge is cold and often snowy above High Camp, and the base camp may be out of reach. From late June to September the monsoon brings rain, leeches and cloud.",
  },
  abc: {
    name: "the Annapurna Base Camp trek",
    standalone: "annapurna-base-camp-trek-via-ghandruk-7-days",
    highest: { name: "Annapurna Base Camp", elevation: 4130 },
    highestNight: { name: "Annapurna Base Camp", elevation: 4130 },
    transport: "the jeep from Pokhara to Kimche and the jeep from Siwai back to Pokhara",
    about: [
      "The <strong>Annapurna Base Camp trek</strong> walks into the Annapurna Sanctuary, a high glacial basin ringed by some of the great peaks of the Himalaya: <strong>Annapurna I (8,091 m)</strong>, Annapurna South, Hiunchuli, Gangapurna and Machhapuchhre. From Pokhara a jeep takes you to Kimche below the Gurung village of <strong>Ghandruk</strong>, and the trail goes on over Komrong Danda to <strong>Chhomrong (2,170 m)</strong>, the last permanent village, and up the forested gorge of the Modi Khola through Bamboo and Deurali.",
      "Above Deurali the gorge opens out past Machhapuchhre Base Camp to <strong>Annapurna Base Camp (4,130 m)</strong>, where you spend the night with the south face of Annapurna I above you and watch the sunrise light the whole ring of peaks. The way down returns through Bamboo to <strong>Jhinu Danda</strong>, with time for its riverside hot springs, and a jeep back to Pokhara. It is seven days on foot at a steady pace.",
    ],
    fitness:
      "You need to be reasonably fit: most days are five to seven hours on foot, and the trail is famous for its stone steps, up and down across side valleys, especially around Chhomrong. No technical skills or previous trekking are needed, but regular walking, hill or stair training for a month or two before you come makes a big difference. The tour days in Kathmandu and Chitwan are easy.",
    altitude:
      "It can be. You sleep at Annapurna Base Camp (4,130 m) after climbing from Deurali (3,230 m), and some people feel a headache, breathlessness or poor sleep up there. Altitude sickness depends on how fast you climb, not on fitness, and your guide watches for the signs; walk slowly, drink plenty, avoid alcohol and tell your guide if you feel unwell. If anyone struggles, the group sleeps at Machhapuchhre Base Camp instead and walks up at dawn.",
    cold: true,
    season:
      "<strong>October and November</strong> are the best months, with clear skies and settled weather in the sanctuary, and <strong>March to May</strong> the next best, with rhododendrons in the forest below and more cloud in the afternoons. From December to February it is cold and snowy at base camp, and after heavy snow the trail between Deurali and Machhapuchhre Base Camp is closed for avalanche risk until it is safe. From late June to September the monsoon brings rain, leeches and cloud.",
  },
  everestView: {
    name: "the Everest View trek",
    standalone: "everest-view-trek-7-days",
    highest: { name: "Everest View Hotel", elevation: 3880 },
    highestNight: { name: "Namche Bazaar", elevation: 3440 },
    transport: "the transfers to and from Ramechhap airport when the Lukla flights leave from there",
    about: [
      "The <strong>Everest View trek</strong> is the shortest way to see Mount Everest with your own eyes. After the flight to <strong>Lukla (2,860 m)</strong> you follow the Dudh Koshi into Sagarmatha National Park, cross the high Hillary Bridge and climb to <strong>Namche Bazaar (3,440 m)</strong>, the Sherpa capital of the Khumbu, with its bakeries, monasteries and Saturday market.",
      "The next day you climb to the terrace of the <strong>Everest View Hotel (3,880 m)</strong>, which looks straight up the valley to Everest, Lhotse and Ama Dablam, and come back through <strong>Khumjung</strong>, the largest Sherpa village of the Khumbu, with the school founded by Sir Edmund Hillary. Then you walk back down to Lukla and fly to Kathmandu. It is five days in the mountains, with comfortable lodges and the great view of the Khumbu without the long climb to base camp.",
    ],
    fitness:
      "Moderate. You walk for three to six hours a day, and the climb to Namche Bazaar, about 600 m of switchbacks after the Hillary Bridge, and the steep hike to the Everest View Hotel are the hardest parts. If you walk regularly and can manage a day in the hills, you can do it; no previous trekking experience is needed. The tour days are easy.",
    altitude:
      "Possibly. You sleep two nights at Namche Bazaar (3,440 m) and climb to the Everest View Hotel (3,880 m) on the day in between, coming back down to sleep, which is the classic way to acclimatise. Many people feel short of breath on the stairs in Namche and some get a mild headache. Walk slowly, drink plenty of water, avoid alcohol and tell your guide if you feel unwell.",
    cold: true,
    season:
      "<strong>October and November</strong> are the clearest months in the Khumbu, and <strong>March to May</strong> the next best, with rhododendrons in flower and more haze. From December to February the skies are often clear and the trails quiet, but the nights are very cold. From late June to September the monsoon brings rain, cloud and frequent cancellations of the Lukla flights.",
  },
  ebc: {
    name: "the Everest Base Camp trek",
    standalone: "everest-base-camp-trek-14-days",
    highest: { name: "Kala Patthar", elevation: 5545 },
    highestNight: { name: "Gorak Shep", elevation: 5164 },
    transport: "the transfers to and from Ramechhap airport when the Lukla flights leave from there",
    about: [
      "The <strong>Everest Base Camp trek</strong> is the classic walk to the foot of the world's highest mountain. From the airstrip at <strong>Lukla (2,860 m)</strong> you follow the Dudh Koshi to <strong>Namche Bazaar (3,440 m)</strong>, then climb past the monastery of <strong>Tengboche</strong>, with Ama Dablam behind it, to Dingboche, with acclimatisation days at Namche and Dingboche on the way up.",
      "From Lobuche the trail follows the Khumbu Glacier to <strong>Gorak Shep (5,164 m)</strong> and <strong>Everest Base Camp (5,364 m)</strong> at the foot of the Khumbu Icefall, and at dawn the next day you climb <strong>Kala Patthar (5,545 m)</strong> for the classic view of Everest from top to bottom. The walk back down passes Pheriche and Namche to Lukla and the flight to Kathmandu. It is twelve days in the mountains, the same days as our 14-day Everest Base Camp trek.",
    ],
    fitness:
      "You need to be fit and in good health. Most days are five to eight hours on foot, and the days to Gorak Shep, base camp and Kala Patthar are long and hard at over 5,000 m, where every step takes effort. No technical skills are needed, but you should train for two or three months beforehand with long hill walks, stair climbing or cycling, ideally with a loaded day pack. The days in Chitwan and Pokhara afterwards are easy, and a welcome rest.",
    altitude:
      "It is the main challenge of the trek. You sleep at Gorak Shep (5,164 m), and anyone can be affected by altitude sickness above about 3,000 m, however fit. The itinerary climbs gradually with acclimatisation days at Namche and Dingboche, and your guide checks everyone's oxygen level and pulse each evening. Walk slowly, drink plenty, avoid alcohol and tell your guide at once about a headache, nausea or dizziness, as the cure is to go down. If you have a heart or lung condition, ask your doctor before booking.",
    cold: true,
    season:
      "<strong>October and November</strong> are the best months, with clear skies and stable weather, and <strong>March to May</strong> the next best, when base camp fills with expedition tents and the rhododendrons flower lower down. From December to February the skies are often clear, but it is bitterly cold at Gorak Shep and some high lodges close. From late June to September the monsoon brings rain, cloud and frequent cancellations of the Lukla flights.",
  },
  langtang: {
    name: "the Langtang Valley trek",
    standalone: "langtang-valley-trek-10-days",
    highest: { name: "Kyanjin Ri", elevation: 4773 },
    highestNight: { name: "Kyanjin Gompa", elevation: 3870 },
    transport: "a private jeep from Kathmandu to Syabru Besi and back",
    about: [
      "The <strong>Langtang Valley trek</strong> is the closest major trek to Kathmandu, a day's drive north to <strong>Syabru Besi (1,460 m)</strong> on the Bhote Koshi. From there the trail follows the Langtang Khola up through forest of oak, rhododendron and bamboo, where red pandas and langur monkeys live, to Lama Hotel and out into the open upper valley at <strong>Langtang Village (3,430 m)</strong>, rebuilt after the 2015 earthquake.",
      "At the head of the valley, <strong>Kyanjin Gompa (3,870 m)</strong> is ringed by snow peaks, with its small monastery and yak-cheese factory. A day there is spent climbing <strong>Kyanjin Ri (4,773 m)</strong> for the view of Langtang Lirung and its glaciers, before the walk back down to Syabru Besi and the drive to Kathmandu. It is eight days from Kathmandu and back, through Tamang villages that see far fewer trekkers than the Everest and Annapurna trails.",
    ],
    fitness:
      "Moderate. The walking days are four to six hours, with steady climbs through the forest on the way up, and Kyanjin Ri is a steep climb of about three hours from the village. If you walk regularly and are in good health, you can do it; no previous trekking experience is needed. The two long drives between Kathmandu and Syabru Besi, about seven hours each on a winding mountain road, are as tiring as some walking days.",
    altitude:
      "It can be. You sleep at Kyanjin Gompa (3,870 m) for two nights and climb Kyanjin Ri (4,773 m) on the day in between, coming back down to sleep. Some people feel a headache or breathlessness above 3,500 m. Walk slowly, drink plenty of water, avoid alcohol and tell your guide if you feel unwell; there is no need to climb all the way to the summit if you would rather stop at the lower top.",
    cold: true,
    season:
      "<strong>October and November</strong> bring the clearest skies, and <strong>March to May</strong> the rhododendrons in the lower forest. From December to February the upper valley is cold and sometimes snowy, but the trek usually stays open. From late June to September the monsoon brings rain, leeches and landslides on the road to Syabru Besi.",
  },
  gosaikunda: {
    name: "the Gosaikunda Lake trek",
    standalone: "gosaikunda-lake-trek-8-days",
    highest: { name: "Gosaikunda", elevation: 4380 },
    highestNight: { name: "Gosaikunda", elevation: 4380 },
    transport: "a private jeep from Kathmandu to Dhunche and back",
    about: [
      "The <strong>Gosaikunda Lake trek</strong> climbs to a chain of sacred lakes high above the Trishuli valley in Langtang National Park. From <strong>Dhunche (1,960 m)</strong>, a day's drive north of Kathmandu, the trail climbs through forest of oak, fir and rhododendron to <strong>Chandanbari (3,330 m)</strong> and its small gompa and cheese factory, then on to <strong>Laurebina (3,920 m)</strong>, a ridge with one of the widest mountain views in the region, from Langtang and Ganesh Himal to Manaslu and the Annapurnas on clear mornings.",
      "Above Laurebina the path passes the smaller lakes to <strong>Gosaikunda (4,380 m)</strong>, the lake that Hindus believe Shiva made with his trident, and where thousands of pilgrims come to bathe at the full moon of Janai Purnima in August. You spend the night beside the lake, then walk back down to Dhunche and drive to Kathmandu. It is six days from Kathmandu and back, with a night at Laurebina to make the climb to the lake easier.",
    ],
    fitness:
      "Moderate. The climb from Dhunche to Chandanbari and on to Laurebina is steep and sustained, and the last day down from the lake to Dhunche is long, losing almost 2,500 m, so poles help. If you walk regularly and are in good health, you can do it; no previous trekking experience is needed. The drives to and from Dhunche take about six hours each way.",
    altitude:
      "It can be. You sleep at Gosaikunda (4,380 m) after a night at Laurebina (3,920 m), which spreads the climb from Chandanbari over two days. Some people feel a headache, breathlessness or poor sleep at the lake. Walk slowly, drink plenty of water, avoid alcohol and tell your guide if you feel unwell; if anyone struggles, the group turns back and sleeps lower.",
    cold: true,
    season:
      "<strong>October and November</strong> bring the clearest skies and the best views from Laurebina, and <strong>March to May</strong> the rhododendrons below Chandanbari. From December to February the lakes freeze and snow often covers the trail above Laurebina, so we run the trek in winter only with flexible dates. From late June to September the monsoon brings rain and cloud, but August's Janai Purnima festival brings the pilgrims.",
  },
};

const AREA: Record<Area, { permits: string; permitsShort: string; teahouses: string; luggage: string }> = {
  annapurna: {
    permits: "the Annapurna Conservation Area Permit (ACAP) and the TIMS card",
    permitsShort: "ACAP and TIMS card",
    teahouses:
      "On the trek you stay in <strong>teahouses</strong>, family-run trekking lodges with twin rooms, mattresses and blankets and a warm dining room where everyone gathers in the evening. Lower down many have attached bathrooms and hot showers; higher up they are simpler, with shared toilets. Meals are from the lodge menu: dal bhat, noodles, pasta, soups, eggs and porridge.",
    luggage:
      "You trek with a day pack, and your porter carries the rest in the duffel bag we provide, one porter for every two trekkers, about 10 kg each. Everything you don't need on the trail, including your clothes for the rest of the trip, stays in the hotel's storage room in Pokhara or Kathmandu until you are back.",
  },
  everest: {
    permits: "the Sagarmatha National Park entry permit and the Khumbu Pasang Lhamu Rural Municipality permit",
    permitsShort: "Sagarmatha National Park and Khumbu municipality permits",
    teahouses:
      "On the trek you stay in <strong>teahouses</strong>, family-run Sherpa lodges with twin rooms, mattresses and blankets and a warm dining room around the yak-dung stove. The lodges at Lukla, Phakding and Namche are comfortable, many with attached bathrooms; higher up they become simpler, with shared toilets and few hot showers. Meals are from the lodge menu: dal bhat, noodles, pasta, potatoes, soups, eggs and Tibetan bread.",
    luggage:
      "Lukla flights allow only about 15 kg per person, including hand luggage. You trek with a day pack, and your porter carries the rest in the duffel bag we provide, one porter for every two trekkers, about 10 to 12 kg each. Everything you don't need on the trek, including your clothes for Chitwan and Pokhara, stays in the hotel's storage room in Kathmandu.",
  },
  langtang: {
    permits: "the Langtang National Park entry permit and the TIMS card",
    permitsShort: "Langtang National Park permit and TIMS card",
    teahouses:
      "On the trek you stay in <strong>teahouses</strong>, family-run lodges with twin rooms, mattresses and blankets and a warm dining room. Most are simple, with shared toilets and solar or gas hot showers that may cost a little extra. Meals are from the lodge menu: dal bhat, noodles, soups, Tibetan bread and the local yak cheese.",
    luggage:
      "You trek with a day pack, and your porter carries the rest in the duffel bag we provide, one porter for every two trekkers, about 10 kg each. Everything you don't need on the trek, including your clothes for Chitwan and Pokhara, stays in the hotel's storage room in Kathmandu until you are back.",
  },
};

// ── Nights, meals and flights ───────────────────────────────────────────────

const isTeahouse = (s: Seg) => !!s.day.stay?.startsWith("Teahouse");
const KINDS: [string, (s: Seg) => boolean, string][] = [
  ["Kathmandu", (s) => s.day.stay === STAY.kathmandu, "Hotel in Thamel, Kathmandu"],
  ["teahouses on the trek", isTeahouse, "teahouse lodges on the trek"],
  ["Chitwan", (s) => s.day.stay === STAY.chitwan, "jungle resort in Sauraha, Chitwan"],
  ["Pokhara", (s) => s.day.stay === STAY.pokhara, "hotel in Lakeside, Pokhara"],
];

/** Kinds of night in the order they first appear: [label, count, accommodation]. */
function nightKinds(segs: Seg[]) {
  const first = (test: (s: Seg) => boolean) => segs.findIndex(test);
  return KINDS.map(([label, test, stay]) => ({ label, stay, n: segs.filter(test).length, at: first(test) }))
    .filter((k) => k.n > 0)
    .sort((a, b) => a.at - b.at);
}

/** "3 nights in Kathmandu, 4 in teahouses on the trek, 2 in Chitwan and 2 in Pokhara" */
function nightsLine(segs: Seg[]) {
  const ks = nightKinds(segs);
  return words(ks.map((k, i) => (i === 0 ? `${k.n} night${k.n > 1 ? "s" : ""} in ${k.label}` : `${k.n} in ${k.label}`)));
}

function accommodationLine(segs: Seg[]) {
  return nightKinds(segs)
    .map((k, i) => `${i ? k.stay : cap(k.stay)} (${k.n} night${k.n > 1 ? "s" : ""})`)
    .join("; ");
}

function mealsLine(spec: TrekTourSpec) {
  const parts = ["Breakfast every day", "a welcome dinner on the first evening", spec.chitwan ? "all meals on the trek and in Chitwan" : "all meals on the trek"];
  if (spec.rafting) parts.push("lunch on the rafting day");
  return words(parts);
}

/** The teahouse paragraph; the Everest View trek never goes above Namche, so it has no "higher up". */
function teahouses(spec: TrekTourSpec) {
  return spec.trek === "everestView"
    ? AREA.everest.teahouses.replace(/; higher up they become simpler, with shared toilets and few hot showers\./, ", and hot showers.")
    : AREA[AREA_OF[spec.trek]].teahouses;
}

const NUMBER = ["no", "one", "two", "three", "four"];

function flightsOf(segs: Seg[]) {
  const legs: string[] = [];
  for (const s of segs) {
    if (/Fly from Kathmandu .*to Lukla/.test(s.day.title)) legs.push("Kathmandu–Lukla");
    if (/Fly from Lukla .*to Kathmandu/.test(s.day.title)) legs.push("Lukla–Kathmandu");
    if (/Fly from Pokhara .*to Kathmandu/.test(s.day.title)) legs.push("Pokhara–Kathmandu");
  }
  return legs;
}

// ── Inclusions and exclusions ───────────────────────────────────────────────

function inclusions(spec: TrekTourSpec): [string, string][] {
  const t = TREKS[spec.trek];
  const area = AREA_OF[spec.trek];
  const flights = flightsOf(spec.segs);
  const out: [string, string][] = [
    ["Airport Transfers", "Pick-up on arrival at Kathmandu airport and drop-off for your departure, in a private vehicle."],
    ["Accommodation", `${accommodationLine(spec.segs)}, twin sharing. City hotels are 3-star with private bathrooms.`],
    ["Meals", `${mealsLine(spec)}.`],
    [
      "Transport",
      `A private vehicle with driver for every transfer and sightseeing day, sized to your group, and ${t.transport}.`,
    ],
  ];
  if (flights.length) {
    const lukla = flights.filter((f) => f.includes("Lukla"));
    const other = flights.filter((f) => !f.includes("Lukla"));
    const parts = [
      ...(lukla.length ? [`the ${words(lukla)} flights for you and your guide (from and to Ramechhap in the main seasons, with the private transfer)`] : []),
      ...(other.length ? [`the ${words(other)} flight`] : []),
    ];
    out.push(["Domestic Flights", `${cap(words(parts))}, with the airport taxes and transfers.`]);
  }
  out.push(["Trekking Guide", `A government-licensed, English-speaking trekking guide for the whole trek, with their wages, meals, accommodation${area === "everest" ? ", flights" : ""} and insurance.`]);
  out.push(["Porters", "One porter for every two trekkers to carry your main luggage on the trek, with their wages, meals, accommodation and insurance."]);
  out.push([
    "Tour Guide",
    `A licensed, English-speaking tour guide on the sightseeing days in Kathmandu${spec.pokharaTour ? " and Pokhara" : ""}${spec.chitwan ? ", and naturalist guides for every activity in Chitwan" : ""}.`,
  ]);
  out.push(["Trekking Permits", `${cap(AREA[area].permits)}.`]);
  out.push(["Entry Fees", "Entry tickets for every heritage site, temple and museum on the itinerary."]);
  if (spec.chitwan)
    out.push(["Jungle Activities and Park Fees", "Chitwan National Park permits, the canoe ride, jungle walk, jeep safari, visit to the Elephant Breeding Centre and the Tharu cultural show."]);
  if (spec.rafting)
    out.push(["Seti River Rafting", "The half-day Upper Seti raft trip with a licensed river guide in every raft, a safety kayaker, life jackets, helmets, paddles, transfers and lunch."]);
  out.push(["Trekking Extras", "A Big Sky Treks duffel bag for the porter to carry, a route map, and a first-aid kit and pulse oximeter carried by your guide."]);
  out.push(["Taxes", "Government taxes, VAT and service charges."]);
  return out;
}

function exclusions(spec: TrekTourSpec): [string, string][] {
  const t = TREKS[spec.trek];
  const area = AREA_OF[spec.trek];
  const out: [string, string][] = [
    ["International Flights", "Your flights to and from Nepal."],
    ["Nepal Visa", "The visa fee, paid on arrival (Indian citizens need no visa)."],
    ["Other Meals", "Lunches and dinners in Kathmandu and Pokhara not listed in the inclusions; allow US$10 to 20 per meal."],
    ["Travel Insurance", `Required, covering trekking to ${m(t.highest.elevation)}, medical treatment, evacuation by helicopter, and trip cancellation or delay.`],
    ["Personal Trekking Gear", t.cold ? "Boots, clothing, a sleeping bag and a down jacket; the last two can be hired in Kathmandu or Pokhara." : "Boots, clothing and a warm layer for the mornings; a sleeping bag is not needed."],
    ["Drinks and Extras on the Trek", "Bottled or boiled water, soft drinks, alcohol, and the hot showers, battery charging and Wi-Fi that some teahouses charge for."],
    ["Optional Activities", "Paragliding, the other add-ons below and anything not on the itinerary."],
    ["Single Rooms", "A single supplement applies in the cities; on the trek, single rooms are not always available."],
    ["Tips", "Tips for your guides, porters and drivers. They are not compulsory, but they are customary and appreciated."],
    [
      "Unforeseen Costs",
      `Extra nights, transport or flights caused by ${area === "everest" ? "Lukla flight delays, " : ""}weather, landslides, road closures, strikes, illness or other events beyond our control, including a helicopter rescue.`,
    ],
  ];
  if (area === "everest") out.splice(6, 0, ["Excess Baggage", "Charges for baggage over the Lukla flight allowance of about 15 kg per person."]);
  return out;
}

// ── Add-ons ─────────────────────────────────────────────────────────────────

function addons(spec: TrekTourSpec): TourPackage["addons"] {
  const t = TREKS[spec.trek];
  const area = AREA_OF[spec.trek];
  const when = spec.rafting
    ? "on the free afternoon after the rafting"
    : spec.pokharaTour
      ? "into your sightseeing day in Pokhara"
      : "into your time in Pokhara, the afternoon you arrive or the morning after the trek";
  const out: TourPackage["addons"] = [
    {
      title: "Tandem Paragliding from Sarangkot",
      description: `A 20 to 30-minute tandem flight with a licensed pilot from the Sarangkot ridge over Phewa Lake, with the Annapurnas and Machhapuchhre ahead, including transfers. We fit it ${when}; photos and video are extra.`,
      unit: "person",
      pricePerUnit: 95,
    },
  ];
  if (spec.drivesToPokhara)
    out.push({ title: "Fly to Pokhara", description: "Replace the drive from Kathmandu to Pokhara with the 25-minute flight, including airport transfers at both ends.", unit: "person", pricePerUnit: 130 });
  if (t.cold)
    out.push({ title: "Sleeping Bag and Down Jacket", description: "A four-season sleeping bag and a down jacket for the trek, ready at your hotel before you set off and collected afterwards.", unit: "person", pricePerUnit: 35 });
  if (spec.chitwan)
    out.push({ title: "Luxury Lodge in Chitwan", description: "Stay at one of Chitwan's luxury lodges instead of the standard resort, with all meals, per person per night, twin sharing.", unit: "night", pricePerUnit: 80 });
  if (area !== "everest")
    out.push({ title: "Everest Mountain Flight", description: "An hour-long early-morning sightseeing flight from Kathmandu along the Himalaya to Everest and back, with a window seat for everyone. Includes airport transfers.", unit: "person", pricePerUnit: 250 });
  out.push({ title: "Extra Night in Pokhara", description: "An extra night at your Lakeside hotel with breakfast, for a rest day after the trek or time to go paragliding.", unit: "night", pricePerUnit: 50 });
  return out.slice(0, 6);
}

// ── FAQs ────────────────────────────────────────────────────────────────────

function faqs(spec: TrekTourSpec): Faq[] {
  const t = TREKS[spec.trek];
  const area = AREA_OF[spec.trek];
  const out: Faq[] = [...(spec.faqs ?? [])];
  const add = (question: string, answer: string) => out.push({ question, answer });

  add("How fit do I need to be for this trip?", t.fitness);
  add("Will the altitude be a problem?", t.altitude);
  add(
    "Which permits do I need, and are they included?",
    `The trek needs ${AREA[area].permits}${spec.chitwan ? ", and Chitwan needs its national park permit" : ""}. All of them are included, and we arrange them from a scan of your passport${area === "everest" ? "; they are checked at Lukla and at the national park entrance at Monjo" : ""}. Nepal requires trekkers in the national parks and conservation areas to walk with a licensed guide, which this trip includes.`,
  );
  add(
    "Can I add paragliding in Pokhara?",
    `Yes. A tandem flight from Sarangkot over Phewa Lake, 20 to 30 minutes with a licensed pilot and no experience needed, can be added to this trip under Add-ons, and we fit it ${spec.rafting ? "into the free afternoon after the rafting" : spec.pokharaTour ? "into the sightseeing day in Pokhara" : "into the afternoon you arrive in Pokhara or the morning after the trek"}. Flights depend on the weather, so your guide picks the best slot; if you would like a day to spare, add an extra night in Pokhara as well. The season runs all year, with the steadiest flying from October to May.`,
  );
  add("What happens to my luggage during the trek?", AREA[area].luggage);
  add("What are the teahouses like?", teahouses(spec).replace(/<\/?strong>/g, ""));
  if (area === "everest")
    add(
      "What happens if the Lukla flight is delayed?",
      "Lukla flights only operate in clear weather, and cloud or wind can hold them up for hours or, occasionally, days. If that happens your guide stays with you, rebooks the first available flight and keeps you informed, and the Chitwan and Pokhara days after the trek are rearranged or shortened, so that you still make your flight home from Kathmandu. When fixed-wing flights are grounded for several days, a helicopter seat is usually possible at extra cost, which travel insurance with flight-delay cover may reimburse.",
    );
  if (area === "langtang")
    add(
      "What is the road to the trek like?",
      `The drive from Kathmandu to ${spec.trek === "langtang" ? "Syabru Besi takes about seven hours" : "Dhunche takes about six hours"}, the last part on a narrow, winding mountain road above the Trishuli, which can be slow after rain or landslides. You travel in a private jeep with an experienced driver, stopping for tea and lunch on the way. Bring a travel-sickness tablet if winding roads bother you.`,
    );
  if (spec.rafting) {
    add("Do I need to be able to swim for the rafting?", "You do not need to be a strong swimmer, but you should be comfortable in water. Everyone wears a life jacket and helmet, a licensed river guide steers each raft, and a safety kayaker comes down with the group. The guides teach you the strokes and what to do if you fall in before the first rapid.");
    add("Can we raft in the monsoon?", "No. From June to September the Upper Seti is too high and powerful for commercial trips, so we run this trip from October to May. The rafting is graded III with some IV: lively, splashy rapids that need everyone paddling, but no experience.");
  }
  if (spec.chitwan) {
    add("Are we likely to see a rhino or a tiger in Chitwan?", "A rhino, very likely: Chitwan holds most of Nepal's rhinos, and they are seen on most jeep safaris and sometimes from the riverbank at Sauraha. Tigers are another matter. The 2026 census counted 145 in Chitwan, but they are shy and mostly active at night, and only a small share of visitors see one. Crocodiles, deer, monkeys and a wide variety of birds are almost guaranteed.");
    add("Do you include elephant rides?", "No. Private owners in Sauraha still offer elephant-back rides in the community forests, but a 2026 Supreme Court order asked for them to be reconsidered on animal-welfare grounds, and we don't include them. You'll see elephants at the Elephant Breeding Centre, and often in the evening as their mahouts take them down to the river.");
  }
  add(
    "Can we do the trek on its own, or change the itinerary?",
    `Yes. The trek days are the same as on our standalone ${t.name.replace(/^the /, "")} page, if you would rather book the trek alone, and because this trip is private we can add a rest day, swap ${spec.chitwan ? "Chitwan" : "the rafting"} for something else, ${spec.pokharaTour ? "skip the Pokhara sightseeing" : "add a day of sightseeing in Pokhara"} or fly instead of driving. Tell us what you have in mind and we send a revised plan and price.`,
  );
  add(
    "Is this a private trip, and can we choose our dates?",
    "Yes. Your guides, porters and vehicles are reserved for your party, and you never share them with strangers. As well as the weekly fixed departure, the trip can start on any date you choose; select custom dates when you book.",
  );
  add(
    "Is travel insurance needed?",
    `Yes, it is required. Your policy must cover trekking to ${m(t.highest.elevation)}, medical treatment and evacuation by helicopter, and ideally trip cancellation and delay. Flights and mountain roads in Nepal are at the mercy of the weather, and insurance covers the cost of any extra nights or changes this causes.`,
  );
  return out.slice(0, 14);
}

// ── Sections ────────────────────────────────────────────────────────────────

function sections(spec: TrekTourSpec) {
  const t = TREKS[spec.trek];
  const area = AREA_OF[spec.trek];
  const place = (tag: string) => PLACES.find(([x]) => x === tag)![1];
  const places = [place("ktm"), ...(spec.chitwan ? [place("chitwan")] : []), place("pokhara")];
  if (spec.rafting)
    places.push(
      "The <strong>Seti Gandaki</strong> rises on the slopes of the Annapurnas and Machhapuchhre and carries so much fine limestone silt that it runs white, which is what seti means. Above Pokhara it drops steeply through a narrow valley, and the Upper Seti day run, about 8 km of continuous grade III rapids with a few grade IV moves, is one of the most continuous short runs in Nepal.",
    );
  const flights = flightsOf(spec.segs);
  return [
    { heading: "About the Trek", paras: t.about },
    { heading: "The Places You Visit", paras: places },
    {
      heading: "Teahouses, Hotels and Meals",
      paras: [
        `You spend ${nightsLine(spec.segs)}. ${teahouses(spec)}`,
        `In Kathmandu and Pokhara you stay in comfortable 3-star hotels with private bathrooms and breakfast${spec.chitwan ? ", and in Chitwan at a jungle resort in Sauraha with all meals, within walking distance of the park" : ""}. The price includes ${mealsLine(spec).replace(/^./, (c) => c.toLowerCase())}. Single rooms and upgrades are available in the cities at a supplement. You travel in a private vehicle reserved for your party${flights.length ? `, with ${NUMBER[flights.length]} domestic flight${flights.length > 1 ? "s" : ""} (${words(flights)})` : ""}.`,
      ],
    },
    {
      heading: "Fitness and Altitude",
      paras: [
        t.fitness,
        `${t.altitude} Travel insurance covering trekking to ${m(t.highest.elevation)} and helicopter evacuation is required.`,
      ],
    },
    {
      heading: "Best Time to Go",
      paras: [
        t.season,
        spec.rafting
          ? "The Upper Seti is rafted only from <strong>October to May</strong>; from June to September it is too high for commercial trips. That makes October, November, March and April the best months for this trip."
          : "For Chitwan, <strong>October to May</strong> is the season, and February to May the best time for wildlife, when the grass has been cut and the animals gather at the rivers. In the monsoon Chitwan moves its activities to the buffer-zone forests, so October to November and March to May are the best months for the whole trip.",
      ],
    },
    {
      heading: "Before You Travel",
      paras: [
        `Most nationalities get a Nepal tourist visa on arrival at Kathmandu airport; bring US dollars in cash for the fee and a passport valid for at least six months, and send us a scan of the passport when you book so we can arrange ${AREA[area].permits}. There are ATMs in Kathmandu${area === "everest" ? ", Pokhara and Namche Bazaar" : " and Pokhara"}, but carry enough Nepali rupees in cash for drinks, showers and snacks on the trek, where cards are rarely accepted.`,
        `For the trek, bring broken-in walking boots, a day pack, a waterproof jacket, warm layers${t.cold ? ", a down jacket and a sleeping bag (both can be hired)" : " and a fleece for the cold mornings"}, a sun hat, sunglasses and sunscreen, a water bottle with purification tablets and a head torch. For the rest of the trip, light clothes${spec.chitwan ? ", in neutral colours for the jungle," : ""} with shoulders and knees covered at temples${spec.rafting ? ", and sandals that strap on and a change of clothes for the rafting" : ""}.`,
      ],
    },
  ];
}

// ── Facts ───────────────────────────────────────────────────────────────────

function facts(spec: TrekTourSpec) {
  const t = TREKS[spec.trek];
  const area = AREA_OF[spec.trek];
  const n = spec.segs.length;
  const trekDays = spec.segs.filter(isTeahouse).length + 1;
  const flights = flightsOf(spec.segs);
  const fees = [AREA[area].permitsShort, ...(spec.chitwan ? ["Chitwan National Park"] : [])];
  return {
    heading: "Trip Facts",
    rows: [
      ["Duration", `${n} days, ${n - 1} nights`],
      ["Trek", `${cap(t.name.replace(/^the /, ""))}, ${trekDays} days`],
      ["Route", spec.route],
      ["Start and End", "Kathmandu (Tribhuvan International Airport)"],
      ["Nights", nightsLine(spec.segs)],
      ["Highest Point", `${t.highest.name} (${m(t.highest.elevation)}); highest night at ${t.highestNight.name} (${m(t.highestNight.elevation)})`],
      ["Transport", `Private vehicle${flights.length ? ` and domestic flights (${words(flights)})` : ""}`],
      ["Meals", mealsLine(spec)],
      ["Permits and Park Fees", `${words(fees)}, included`],
      ["Group Size", "Private trip, up to 16 people"],
      ["Best Season", spec.rafting ? "October to November and March to May; the Seti is rafted October to May" : "October to November and March to May"],
    ] as [string, string][],
  };
}

// ── Assembly ────────────────────────────────────────────────────────────────

export function buildTrekTour(spec: TrekTourSpec): TourPackage {
  const slug = slugify(spec.title);
  const n = spec.segs.length;
  const titlePlaces = [
    { name: spec.start.name, elevation: spec.start.elevation },
    ...spec.segs.flatMap((s) => [{ name: s.day.ends.name, elevation: s.day.ends.elevation }, ...(s.places ?? [])]),
  ].filter((p, i, all) => all.findIndex((q) => q.name === p.name) === i);
  const gallery = spec.gallery.filter((g, i, all) => all.findIndex((x) => x.id === g.id) === i);

  return {
    title: spec.title,
    slug,
    region: spec.region,
    difficulty: spec.difficulty,
    bestTime: spec.rafting ? "Oct-Nov, Mar-May" : "Mar-May, Oct-Nov",
    fixedDepartureDay: spec.departure,
    maxGroupSize: 16,
    heroImage: gallery[0].id,
    start: spec.start,
    titlePlaces,
    pricing: pricing(spec.segs, false),
    days: spec.segs.map((s) => s.day),
    overview: spec.overview,
    highlights: spec.highlights,
    facts: facts(spec),
    sections: sections(spec),
    inclusions: inclusions(spec),
    exclusions: exclusions(spec),
    addons: addons(spec),
    faqs: faqs(spec),
    gallery,
    similar: [TREKS[spec.trek].standalone, ...spec.similar].filter((s) => s !== slug),
    sectionText: {
      itinerary: `${n} days, ${n - 1} nights: ${spec.route}, day by day, with where you stay each night.`,
      inEx: "The trek with guide, porters, teahouses, meals and permits, the tour with private transport, hotels, guides and entry fees, and the flights listed are included. International flights, the visa fee, other meals in the cities, drinks, tips and insurance are not.",
      gallery: `Photos from the trek and the places on the ${spec.title}.`,
      map: `The route of the ${spec.title}, with a marker for each night's stop. Tap a marker for the place and where you stay.`,
    },
    meta: {
      title: spec.meta.title ?? spec.title,
      description: spec.meta.description,
      keywords: spec.meta.keywords.join(", "),
      tags: spec.meta.tags.join(", "),
    },
  };
}
