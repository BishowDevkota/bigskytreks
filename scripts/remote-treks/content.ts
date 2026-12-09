import { sectionId } from "../new-treks/content";
import { m, p } from "../new-treks/types";
import { CAMPS, HOMESTAYS, KATHMANDU, MONASTERY_STAYS, POKHARA, TOWN_HOTELS } from "./places";
import type { Faq, RemoteTrek } from "./define";

/**
 * Everything on a remote-trek page apart from the itinerary and the copy
 * written for each trek (overview, highlights, route FAQs), derived from the
 * stages so the sections, inclusions, FAQs and price can never disagree with
 * the day-by-day route. Same structure as ../offbeat-treks/content, extended
 * for domestic flights, town hotels and the restricted areas of the far west
 * and far east.
 */

const WORDS = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
];
const word = (n: number) => WORDS[n] ?? String(n);
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const list = (items: string[]) => (items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);
const round50 = (n: number) => Math.round(n / 50) * 50;
const nights = (n: number) => `${word(n)} ${n === 1 ? "night" : "nights"}`;

export const REGION_NAME = "Off the Beaten Track";

export function analyse(t: RemoteTrek) {
  const city = t.city === "pokhara" ? POKHARA : KATHMANDU;
  const keys = t.stages.map((s) => s.key);
  const stays = t.stages.flatMap((s) => (s.stay ? [s.stay] : []));
  const isCity = (name: string) => name === city.name;
  const trail = stays.filter((s) => !isCity(s.name) && !TOWN_HOTELS.has(s.name));
  const points = [...stays, ...t.stages.flatMap((s) => (s.highPoint ? [s.highPoint] : []))];
  const highest = points.reduce((a, b) => (b.elevation > a.elevation ? b : a));
  const walking = t.stages.filter((s) => s.walkHours > 0);
  const passes = t.stages.flatMap((s, i) =>
    s.highPoint && /\bLa\b|Pass|Col|Bhanjyang|Lapcha|Lagna/.test(s.highPoint.name) ? [{ ...s.highPoint, day: i + 1 }] : [],
  );
  const flights = t.stages.flatMap((s) => (s.flight ? [s.flight] : []));
  return {
    title: t.title,
    keys,
    city,
    days: t.stages.length,
    cityNights: stays.filter((s) => isCity(s.name)).length,
    townNights: stays.filter((s) => !isCity(s.name) && TOWN_HOTELS.has(s.name)).length,
    towns: [...new Set(stays.filter((s) => !isCity(s.name) && TOWN_HOTELS.has(s.name)).map((s) => s.name))],
    campNights: trail.filter((s) => CAMPS.has(s.name)).length,
    lodgeNights: trail.filter((s) => !CAMPS.has(s.name)).length,
    homestayNights: trail.filter((s) => HOMESTAYS.has(s.name)).length,
    monasteryNights: trail.filter((s) => MONASTERY_STAYS.has(s.name)).length,
    overnightStops: [...new Set(trail.map((s) => s.name))],
    walkingDays: walking.length,
    minHours: Math.min(...walking.map((s) => s.walkHours)),
    maxHours: Math.max(...walking.map((s) => s.walkHours)),
    highest,
    highestSleep: trail.reduce((a, b) => (b.elevation > a.elevation ? b : a)),
    highLodgeNights: trail.filter((s) => s.elevation >= 3800 && !CAMPS.has(s.name)).length,
    passes,
    highPass: passes.some((x) => x.elevation >= 4500),
    tourDay: keys.includes("kathmandu-tour"),
    transport: [...new Set(t.stages.flatMap((s) => (s.transport ? [s.transport] : [])))],
    flights,
    /** Flights into small mountain airstrips, which fly only in good visibility. */
    mountainFlights: flights.filter((f) => /Juphal|Jumla|Talcha|Simikot|Kolti|Lukla|Jomsom/.test(f.route)),
    fares: flights.reduce((a, f) => a + f.usd, 0),
    /** Day trips and rest days at one place: the "climb high, sleep low" days. */
    climbHighDays: t.stages.filter((s, i) => i > 0 && s.stay && s.stay === t.stages[i - 1].stay && !isCity(s.stay.name)),
    /** Where the oximeter checks start: the first night at 2,500 m or higher. */
    checksFrom: trail.find((s) => s.elevation >= 2500)?.name ?? trail[0].name,
  };
}

export type Facts = ReturnType<typeof analyse>;

const labelled = (items: [string, string][]) =>
  `<ul>${items.map(([k, v]) => `<li><p><strong>${k}:</strong> ${v}</p></li>`).join("")}</ul><p></p>`;

/** The sentence that closes the overview: what the price covers, counted from the itinerary. */
export function includedSentence(t: RemoteTrek, f: Facts): string {
  const stays = [
    `${nights(f.cityNights)} in a hotel in ${f.city.name}`,
    ...(f.townNights ? [`${nights(f.townNights)} in ${f.townNights === 1 ? "a hotel" : "hotels"} in ${list(f.towns)} on the way`] : []),
    ...(f.lodgeNights ? [`${nights(f.lodgeNights)} in ${f.homestayNights ? "teahouses and homestays" : f.monasteryNights ? "teahouses and monastery guesthouses" : "teahouses"} on the trail`] : []),
    ...(f.campNights ? [`${nights(f.campNights)} camping with a full crew`] : []),
  ];
  const extras = [
    ...(f.flights.length ? ["the domestic flights"] : []),
    "the permits",
    "a licensed guide",
    "porters",
    "ground transport",
  ];
  return `Airport transfers, ${list(stays)}, all meals on the trek, ${list(extras)} are included.`;
}

// ---------------------------------------------------------------------------
// Detail sections
// ---------------------------------------------------------------------------

export function buildSections(t: RemoteTrek, f: Facts): { heading: string; content: string }[] {
  const bestTime = (() => {
    if (t.rainShadow)
      return p(
        `This route lies in the <strong>rain shadow</strong> of the Himalaya, north of the main range, so it is one of the few in Nepal that can be walked from <strong>May to October</strong>, through the summer monsoon that soaks the rest of the country. Spring and autumn give the clearest mountain views; ${f.highPass ? "the high passes are usually free of snow from late May to mid-October" : "summer brings green fields to the villages"}.`,
        `From November to April snow ${f.highPass ? "closes the passes and " : ""}makes the camps bitterly cold, and many families move to lower villages for the winter. Even in summer the ${f.mountainFlights.length ? "flights in and out can be delayed by cloud lower down, so" : "roads can be blocked by landslides lower down, so"} be ready to wait a day.`,
      );
    if (f.highPass || f.campNights)
      return p(
        `<strong>October to mid-November</strong> and <strong>April to May</strong> are the two windows for this route. Autumn brings the clearest skies and the most settled weather${f.passes.length ? " on the passes" : ""}; spring is warmer, with rhododendrons in flower in the forests lower down, but more afternoon cloud.`,
        `From December to March snow lies on the high ground${f.highPass ? " and the passes are not safe for a trekking group" : " and the camps become bitterly cold"}, and the <strong>monsoon</strong> (June to September) brings heavy rain, leeches, landslides on the roads${f.mountainFlights.length ? ", cancelled mountain flights" : ""} and cloud that hides the mountains for weeks. Even in season, be ready to wait a day for weather.${t.festival ? ` ${t.festival}` : ""}`,
      );
    return p(
      "<strong>October and November</strong> are the best months: clear skies, settled weather and the sharpest mountain views of the year. <strong>March to May</strong> is the second season — warmer, with rhododendrons in flower in the forests — but with more afternoon cloud.",
      `${f.highest.elevation < 3900 ? "Because the route stays below 4,000 m it can also be walked in early winter, when skies are clear and the trails empty, though nights are cold and snow can fall on the high ground." : "In winter snow can lie on the high ground and some lodges close."} The <strong>monsoon</strong> (June to August) brings heavy rain, leeches and landslides on the roads and trails.${t.festival ? ` ${t.festival}` : ""}`,
    );
  })();

  const fitness = {
    easy: "No technical skills are needed, and the trek suits anyone in reasonable health who enjoys walking five or six hours a day on hilly trails.",
    moderate: "No technical skills are needed, and the trek suits anyone who is fit and comfortable walking six or seven hours a day on consecutive days. Previous experience of multi-day hiking helps.",
    challenging: `You should be fit, ideally have trekked above 4,000 m before, and be comfortable walking ${f.maxHours >= 8 ? "eight hours or more" : "six or seven hours"} a day over rough ground on consecutive days.${f.campNights ? " Simple camp life — tents, cold mornings and no showers for a few days — is part of the experience." : ""}`,
    difficult: "This is a serious route. You must be very fit, have trekked above 5,000 m before and be comfortable on steep snow and loose ground in crampons and on a rope. Your guide may turn the group round if conditions are not safe, and that decision is final.",
  }[t.difficulty];
  const difficulty = p(
    `This is ${t.difficulty === "easy" ? "an" : "a"} <strong>${t.difficulty}</strong> trek. Over ${f.days} days you walk on ${f.walkingDays} of them, from ${f.minHours} to ${f.maxHours} hours a day, and the highest point is <strong>${f.highest.name} (${m(f.highest.elevation)})</strong>. ${t.crux}`,
    `${fitness} A few weeks of preparation — long hill walks, stairs and a loaded daypack — make the climbs and long descents much more enjoyable, and trekking poles are a great help on the way down.`,
  );

  const permitText = t.restricted
    ? `The route passes through a <strong>restricted area</strong>, and the trek needs the ${list(t.permits.map((x) => `<strong>${x}</strong>`))}, ${t.permits.length === 2 ? "both" : "all"} included. Restricted-area permits are only issued through a registered agency to groups of at least two trekkers walking with a licensed guide, and are checked at checkposts along the way. We need a scan of your passport and visa and a passport photo to arrange them.`
    : `The trek needs the ${list(t.permits.map((x) => `<strong>${x}</strong>`))}, ${t.permits.length === 2 ? "both" : t.permits.length === 1 ? "which is" : "all"} included. Since 2023 foreign trekkers in Nepal's national parks and conservation areas must walk with a licensed guide, and your guide carries the permits and shows them at the checkposts. We need a scan of your passport and a passport photo to arrange them.`;
  const transport = [
    `airport transfers in ${f.city.name} by private vehicle`,
    ...(f.tourDay ? ["a private vehicle for the Kathmandu sightseeing tour"] : []),
    ...f.flights.map((x) => `the ${x.route} flight`),
    ...f.transport.map((x) => x.charAt(0).toLowerCase() + x.slice(1)),
  ];
  const permits = p(
    permitText,
    `Transport is included throughout: ${list(transport)}.${f.mountainFlights.length ? " The small planes into the mountains fly only in good visibility and have a baggage limit of about 15 kg per person including hand luggage, so pack light; if a flight is cancelled, your guide rebooks the first available one." : ""} The roads to remote trailheads are rough, narrow and slow, and can close for a while after heavy rain or landslides.`,
  );

  const packing = p(
    t.technical
      ? "For the high crossing you need <strong>mountaineering boots that take crampons</strong>, gaiters, a heavy <strong>down jacket</strong>, a waterproof and windproof shell jacket and trousers, three or four base layers, a fleece, insulated and liner gloves, a warm hat and sun hat, and a <strong>four-season sleeping bag rated to -20°C</strong> with an insulated mat for the high camps. Crampons, harness, helmet and rope are supplied."
      : f.highest.elevation >= 4500 || f.campNights
        ? `Nights ${f.campNights ? "in the camps" : "at altitude"} are well below freezing, so bring a <strong>down jacket</strong> rated to around -15°C, a waterproof and windproof shell jacket and trousers, a fleece, thermal base layers, trekking trousers, a warm hat and sun hat, liner and insulated gloves, and four or five pairs of wool socks. A <strong>sleeping bag rated to -10°C</strong> or colder is essential${f.campNights ? ", ideally with your own insulated mat" : ""}.`
        : f.highest.elevation >= 3500
          ? "Nights above 3,000 m are cold, so bring a <strong>down jacket</strong> rated to around -10°C, a waterproof shell jacket and trousers, a fleece, thermal base layers, trekking trousers, a warm hat and sun hat, gloves and four or five pairs of wool socks. A <strong>sleeping bag rated to -10°C</strong> is recommended."
          : "Days are mild and nights cool, so bring a light down jacket or warm fleece, a waterproof shell jacket, thermal base layers, trekking trousers, a warm hat and sun hat, light gloves and three or four pairs of wool socks. A <strong>sleeping bag rated to around -5°C</strong> is comfortable in the lodges.",
    `Bring broken-in waterproof boots, camp shoes, trekking poles, a 30–40 litre daypack, a headlamp with spare batteries, glacier or category 3–4 sunglasses, high-SPF sunscreen and lip balm, a water bottle with purification tablets or a filter, a personal first aid kit with blister care, wet wipes, a large power bank — charging is scarce or absent on remote sections — and a quick-dry towel.${f.highPass && !t.technical ? " Microspikes and gaiters are useful on the passes after fresh snow." : ""} Your porter carries 10–12 kg of your kit in the duffel bag we provide, and down jackets and sleeping bags can be hired in Thamel.`,
  );

  const stayBits: string[] = [];
  if (f.townNights) stayBits.push(`On the way in and out you stay in simple town hotels in ${list(f.towns)}.`);
  if (f.homestayNights) stayBits.push("In the smaller villages you stay in community homestays or simple family lodges, sharing the family's kitchen and meals.");
  if (f.monasteryNights) stayBits.push("At the monasteries you sleep in the monastery's own simple guesthouse.");
  if (f.campNights)
    stayBits.push(`Where there are no lodges you camp — ${nights(f.campNights)} on this trek — in two-person tents with foam mattresses, a dining tent and a toilet tent, with hot meals cooked by the crew.`);
  const accommodation = p(
    `You stay in a hotel in ${f.city.name} for ${nights(f.cityNights)} with breakfast${f.lodgeNights ? `, and in <strong>teahouses</strong> — simple family-run lodges — for ${nights(f.lodgeNights)} on the trail. Rooms are basic, with blankets and shared toilets, and evenings are spent around the stove in a shared dining room` : ""}. ${stayBits.join(" ")}`,
    "Breakfast, lunch and dinner are included on the trek: dal bhat, noodles, potatoes, soups, eggs, porridge and Tibetan bread from the lodge menus, and freshly cooked meals from the crew in camp. Menus are short on remote routes. Tap and stream water must be treated — bring purification tablets or a filter, or ask for boiled water — rather than buying plastic bottles. Hot showers, Wi-Fi, charging and snacks, where they exist, are paid for locally.",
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

function acclimatisation(t: RemoteTrek, f: Facts): Faq {
  if (f.highest.elevation < 3800)
    return {
      question: "Is altitude a problem on this trek?",
      answer: `Not for most people. The highest point is ${f.highest.name} at ${m(f.highest.elevation)}, and the nights are spent lower down, so serious altitude sickness is rare. Some people feel a mild headache or breathlessness on the climbs at first; walk slowly, drink plenty and tell your guide if you feel unwell.`,
    };
  const days = f.climbHighDays.map((s) => (s.highPoint ? `${s.highPoint.name} from ${s.stay!.name}` : `a day at ${s.stay!.name}`));
  const fast = t.stages.find((s, i) => {
    const prev = i > 0 ? t.stages[i - 1].stay : null;
    return s.stay && prev && s.stay.elevation - prev.elevation >= 1000 && s.stay.elevation >= 3000;
  });
  return {
    question: "Is there enough time to acclimatise?",
    answer: `Yes, for fit trekkers. You sleep no higher than ${f.highestSleep.name} (${m(f.highestSleep.elevation)})${days.length ? `, and the itinerary includes ${list([...new Set(days)])}, where you rest or climb high and come back down to sleep` : ""}.${fast ? ` The one day to take slowly is the climb to ${fast.stay!.name}, which gains more than 1,000 m.` : ""} Your guide checks everyone's oxygen saturation with a pulse oximeter every evening from ${f.checksFrom} upward, and if anyone needs it, the group takes an extra day or goes down.`,
  };
}

function accommodationFaq(f: Facts): Faq {
  const bits = [
    f.lodgeNights
      ? "Simple. Teahouses on remote routes are small and family-run: twin or dormitory rooms with blankets, shared toilets and a warm kitchen or dining room."
      : "This is a camping trek: apart from the hotels at the start and end, every night on the trail is spent in tents.",
    ...(f.homestayNights ? ["In some villages you stay in community homestays with a local family."] : []),
    ...(f.monasteryNights ? ["At the monasteries you sleep in their own guesthouse."] : []),
    ...(f.campNights && f.lodgeNights ? [`For ${nights(f.campNights)} you camp in two-person tents with a dining tent and a crew cooking for you.`] : []),
    ...(f.townNights ? [`In ${list(f.towns)} you stay in simple town hotels.`] : []),
    "Bring a warm sleeping bag.",
  ];
  return { question: "What is the accommodation like on the trek?", answer: bits.join(" ") };
}

function riskAssessment(t: RemoteTrek, f: Facts): string {
  const risks = [
    ...(f.highest.elevation >= 3800
      ? [`Altitude: your guide watches everyone closely, with daily oxygen checks from ${f.checksFrom} upward, the pace set by the slowest walker, and anyone whose symptoms get worse goes down at once.`]
      : []),
    ...(f.highPass
      ? [`Weather on the ${list(f.passes.filter((x) => x.elevation >= 4500).map((x) => x.name))}: we cross early in the day, and your guide holds the group below the pass rather than cross in snow, mist or high wind.`]
      : []),
    ...(t.technical ? ["Glacier travel: the group is roped together on the glacier, with crampons and fixed lines on the steepest ground, under a guide experienced on this crossing."] : []),
    ...(f.mountainFlights.length ? ["Mountain flights: small planes fly only in good visibility, so the itinerary allows for delays and your guide rebooks any cancelled flight at once."] : []),
    "Landslides and rockfall on the roads and steep trails, mostly during and just after the monsoon: we trek in the main seasons, and the guide keeps the group moving through exposed sections.",
    `Remoteness: much of the route is days from a road, with ${f.campNights ? "uninhabited sections and " : ""}patchy or no mobile coverage, so serious emergencies are handled by helicopter evacuation, weather permitting.`,
  ];
  return `Yes. These are the main risks on this route and how we manage them. ${risks.join(" ")} We are happy to go through this with your group before the trek.`;
}

export function buildFaqs(t: RemoteTrek, f: Facts): Faq[] {
  const access = f.flights.length
    ? `The flights${f.transport.length ? ", drives" : ""} and transfers in between are included`
    : "The drives and transfers in between are included";
  const start: Faq =
    t.city === "pokhara"
      ? {
          question: "Where does the trip start and finish?",
          answer: `In Pokhara. We meet you on day 1 and take you to your lakeside hotel, and on day ${f.days} take you to Pokhara Airport or the tourist bus park. The walking starts at ${t.walkFrom}; it finishes at ${t.walkTo}. ${access}.`,
        }
      : {
          question: "Where does the trek start and finish?",
          answer: `In Kathmandu. We meet you at Tribhuvan International Airport on day 1 and take you to your hotel, and drive you back to the airport on day ${f.days}. The walking starts at ${t.walkFrom}; it finishes at ${t.walkTo}. ${access}.`,
        };
  const flightFaq: Faq | null = f.mountainFlights.length
    ? {
        question: "What happens if a mountain flight is cancelled?",
        answer: `The small planes on the ${list([...new Set(f.mountainFlights.map((x) => x.route))])} ${f.mountainFlights.length === 1 ? "route fly" : "routes fly"} only in good visibility, usually in the early morning. If a flight is cancelled your guide stays with you and rebooks the first available one, and any extra hotel night is arranged on the spot. We recommend leaving a spare day before your international flight home.`,
      }
    : null;
  return [
    start,
    t.faqs[0],
    t.faqs[1],
    {
      question: "Do I need special permits and a guide?",
      answer: t.restricted
        ? `Yes. The route passes through a restricted area, so you need the ${list(t.permits)}. Restricted-area permits are only issued through a registered trekking agency to groups of at least two trekkers walking with a licensed guide. All of them, and the guide, are included in this package.`
        : `Yes. You need the ${list(t.permits)}, and since 2023 foreign trekkers in Nepal's national parks and conservation areas must walk with a licensed guide. All of them, and the guide, are included in this package.`,
    },
    {
      question: "Is the trek cheaper for Nepali citizens?",
      answer: "Yes. If you have Nepali documents, you pay the much lower permit fees and domestic air fares for Nepali citizens, so we take the difference off the prices shown on this page. Let us know when you book and we will confirm the exact price, and carry your Nepali citizenship certificate on the trek.",
    },
    t.restricted
      ? {
          question: "Can I do this trek on my own?",
          answer: "Restricted-area permits are only issued to groups of at least two trekkers, so a solo traveller cannot hold one alone. If you are travelling by yourself, get in touch before booking and we will talk you through the options, including joining another group on your dates.",
        }
      : {
          question: "Can I do this trek on my own?",
          answer: "Yes, with a guide. Foreign trekkers in Nepal's national parks and conservation areas must walk with a licensed guide, so a solo traveller has a guide and porter to themselves — the price for one person is shown in the Pricing section. If you would rather share the trek, get in touch and we will tell you about group departures on your dates.",
        },
    t.hardest,
    acclimatisation(t, f),
    accommodationFaq(f),
    {
      question: "What happens if someone gets altitude sickness?",
      answer: `Your guide watches for symptoms and checks oxygen saturation every evening from ${f.checksFrom} upward. Mild symptoms mean resting or going no higher; anything worse means descending at once, on foot. In an emergency a helicopter can be called, which is why your insurance must cover evacuation.`,
    },
    {
      question: "Is helicopter evacuation possible in an emergency?",
      answer: `Yes. In case of an emergency, helicopter evacuation is possible from each overnight stop along the trekking route — ${list(f.overnightStops)} — depending on weather conditions and accessibility. Helicopters fly only in daylight and in clear enough weather; when one cannot reach you, your guide takes you down on foot to a lower village or the road while the evacuation is arranged.`,
    },
    {
      question: "What medical support is there on the trek?",
      answer: `Our trekking guides carry a basic first-aid kit and common medicines, and check everyone's oxygen saturation with a pulse oximeter every evening from ${f.checksFrom} upward. If you require a dedicated medical professional with relevant qualifications and mountain experience, we can arrange one at an additional cost of US$75 per day for the entire group — you can add this under Add-ons. Emergency procedures and evacuation arrangements can also be discussed and clarified before the trek.`,
    },
    { question: "Do you have a risk assessment for this trek?", answer: riskAssessment(t, f) },
    {
      question: "What travel insurance do I need?",
      answer: `We provide insurance coverage for our trekking staff only. For your personal travel insurance, please arrange a policy that includes emergency helicopter evacuation up to the highest altitude of this trek — ${f.highest.name} at ${m(f.highest.elevation)}${t.technical ? ", including roped glacier travel" : ""} — along with medical expenses, and check the policy coverage carefully before purchasing. Please send us the policy details before the trek; your guide carries a copy on the trail.`,
    },
    flightFaq ?? {
      question: "Is Big Sky Treks a registered company?",
      answer: "Yes. Big Sky Treks and Expedition Pvt. Ltd is a registered company in Nepal, registration no. 155491.",
    },
    {
      question: "Who organises this trek?",
      answer: `Big Sky Treks and Expedition Pvt. Ltd, a trekking company based in Pokhara, Nepal${flightFaq ? ", registered in Nepal under registration no. 155491" : ""}. You can reach us by phone or WhatsApp on +977 9846139572.`,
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
      answer: `Yes. Our guides know the trails, villages and camps on this route and the conditions that affect them, from the overnight stops to ${f.passes.length ? `the crossing of the ${f.passes.at(-1)!.name}` : `the climb to ${f.highest.name}`}. Because these routes see few trekkers, we assign guides who have walked them before, and we will tell you who is leading your group before you travel.`,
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

export function buildInclusions(t: RemoteTrek, f: Facts): string {
  const transport = f.transport.map((x, i) => (i === 0 ? x : x.charAt(0).toLowerCase() + x.slice(1)));
  const stays = [
    `${cap(nights(f.cityNights))} in a ${f.city.name} hotel with breakfast`,
    ...(f.townNights ? [`${nights(f.townNights)} in ${f.townNights === 1 ? "a hotel" : "hotels"} in ${list(f.towns)}`] : []),
    ...(f.lodgeNights ? [`${nights(f.lodgeNights)} in teahouses${f.homestayNights ? ", homestays" : ""}${f.monasteryNights ? " and monastery guesthouses" : ""} on the trek`] : []),
    ...(f.campNights ? [`${nights(f.campNights)} camping`] : []),
  ];
  return labelled([
    [
      "Airport Transfers",
      t.city === "pokhara"
        ? "Pick-up on arrival and drop-off for your departure in Pokhara by private vehicle."
        : "Pick-up on arrival and drop-off for your departure at Tribhuvan International Airport by private vehicle.",
    ],
    ...(f.flights.length
      ? ([["Domestic Flights", `${list([...new Set(f.flights.map((x) => x.route))])}, with airport taxes and the guide's ticket.`]] as [string, string][])
      : []),
    ...(transport.length ? ([["Transport", `${list(transport)}, as per the itinerary.`]] as [string, string][]) : []),
    ...(f.tourDay
      ? ([["Kathmandu Sightseeing", "A guided tour of Pashupatinath, Boudhanath, Swayambhunath and Kathmandu Durbar Square by private vehicle on day 2."]] as [string, string][])
      : []),
    ["Accommodation", `${list(stays)}.`],
    ["Meals", `Breakfast, lunch and dinner on the trek, from lunch on the first day out of ${f.city.name} to lunch on the day you return, plus breakfast at your ${f.city.name} hotel.`],
    ...(f.campNights
      ? ([
          [
            "Camping Crew & Equipment",
            "A cook, kitchen staff and extra porters for the camping nights, with two-person tents, foam mattresses, a dining tent, a toilet tent, kitchen equipment, food and fuel.",
          ],
        ] as [string, string][])
      : []),
    ...(t.technical ? ([["Technical Equipment", "Crampons, harness, helmet and the group ropes for the high crossing, carried by the crew."]] as [string, string][]) : []),
    ["Documents", `${list(t.permits)}, official paperwork, service charges and government taxes.`],
    ["Experienced Guide", "One government-licensed, English-speaking trekking guide for every six trekkers, for the whole trek, with their wages, meals, accommodation, flights and insurance."],
    ["Porters", "One porter for every two trekkers to carry your main luggage, with their wages, meals, accommodation and insurance."],
    ["Duffel Bag", `Big Sky Treks duffel bag for the porter to carry. Leave suitcases and anything you don't need at your ${f.city.name} hotel.`],
    ["Trekking Map", "A detailed route map for the group leader."],
    ["Health & Safety", `First aid kit and pulse oximeter carried by the guide, with daily oxygen checks from ${f.checksFrom} upward.`],
    ["Gift and Souvenir", "A special gift from Big Sky Treks to remember your journey."],
    ["Farewell Dinner", `A farewell dinner of Nepali food in ${f.city.name} at the end of the trek.`],
  ]);
}

export function buildExclusions(t: RemoteTrek, f: Facts): string {
  const insurance = f.highest.elevation > 5000 ? "6,000" : f.highest.elevation > 4000 ? "5,000" : "4,000";
  return labelled([
    ["Flight Ticket", "International flights and airport taxes."],
    ["Nepal Visa", "Obtainable on arrival at Tribhuvan International Airport."],
    ["City Meals", `Lunch and dinner in ${f.city.name}${f.townNights ? ` and in the town hotels` : ""}, apart from the farewell dinner.`],
    f.tourDay
      ? ["Entry Fees", "Entrance fees to the heritage sites on the Kathmandu sightseeing tour."]
      : ["City Tour", `Sightseeing in ${f.city.name}, which is not part of this itinerary.`],
    ["Extra Nights", `Hotel nights in ${f.city.name} if you arrive early, leave late or finish the trek early (available as an add-on), and extra nights caused by flight or road delays.`],
    ...(f.mountainFlights.length ? ([["Excess Baggage", "Charges for baggage over the limit of about 15 kg per person on the small planes."]] as [string, string][]) : []),
    ["Personal Expenses", "Snacks, bottled water, drinks, hot showers, Wi-Fi, battery charging and laundry."],
    ["Sleeping Bag", f.campNights ? "Your own warm sleeping bag, essential for the camps (can be hired in Kathmandu)." : "Your own sleeping bag (can be hired in Kathmandu)."],
    ["Travel Insurance", `Must cover trekking to ${insurance} m${t.technical ? " including roped glacier travel" : ""} and emergency helicopter evacuation.`],
    ["Trekking Equipment", "Personal gear and clothing. Down jackets can be hired in Kathmandu."],
    ["Tips & Gifts", `Gratuities for guides, porters${f.campNights ? ", the camping crew" : ""} and drivers are expected in Nepalese trekking culture.`],
    ["Monastery Donations", "Donations at the gompas and temples you visit, which are customary and always appreciated."],
    ["Unforeseen Costs", `Extra nights or transport caused by ${f.highPass ? "snow on the passes, " : ""}${f.mountainFlights.length ? "cancelled flights, " : ""}landslides on the roads or illness.`],
  ]);
}

export type Addon = { title: string; description: string; unit: string; pricePerUnit: number };

export function buildAddons(f: Facts): Addon[] {
  return [
    { title: `Extra Night in ${f.city.name}`, description: `An extra hotel night in ${f.city.name} with breakfast, before or after the trek.`, unit: "room", pricePerUnit: 100 },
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

export function buildCustomSections(slug: string, t: RemoteTrek, f: Facts) {
  const all = [{ heading: "Trip Highlights", content: labelled(t.highlights) }, ...buildSections(t, f)];
  return all.map((s, i) => ({
    id: sectionId(slug, i),
    type: "custom",
    visible: false,
    label: "Custom Section",
    data: { heading: s.heading, content: s.content },
  }));
}

export function buildSectionOrder(slug: string, t: RemoteTrek, f: Facts): string[] {
  const ids = buildCustomSections(slug, t, f).map((s) => s.id);
  return ["details", "seo", "overview", ids[0], "itinerary", "inEx", "map", "pricing", "addons", ...ids.slice(1), "faqs", "gallery", "fixedDepartures", "similarTreks"];
}

export function buildSectionData(t: RemoteTrek, f: Facts) {
  return {
    itinerary: {
      heading: "Itinerary",
      description: `Day by day from your arrival in ${f.city.name} to departure on day ${f.days}, with the elevation and accommodation of every overnight stop.`,
    },
    inEx: {
      heading: "Inclusions & Exclusions",
      description: `Airport transfers, ${f.city.name} hotel nights, ${f.flights.length ? "domestic flights, " : ""}transport on the route, ${f.campNights ? (f.lodgeNights ? "teahouse and camping accommodation with a crew" : "camping with a full crew") : "teahouse accommodation"}, all trekking meals, the permits, a licensed guide and porters are included. International flights, insurance, city lunches and dinners and personal expenses are not.`,
    },
    pricing: { heading: "Pricing", description: "Per-person pricing by group size for the services listed in the inclusions, with no hidden charges." },
    addons: { heading: "Add-ons", description: "Optional extras you can add to this trek at an additional cost." },
    faqs: { heading: "Frequently Asked Questions", description: `Quick answers to common questions about the ${t.title}.` },
    gallery: { heading: "Gallery", description: t.galleryNote },
    map: {
      heading: "Route Map",
      description: `Every overnight stop from ${f.city.name} and back. Village and lodge stops are pinned at their mapped location; remote camps are placed on the route at the right altitude. Tap a marker for the place and where you stay.`,
    },
    fixedDepartures: { heading: "Fix Departure", description: "This trek runs every week on the selected day. Choose custom dates for one-off departures." },
  };
}

export function buildMeta(t: RemoteTrek, f: Facts) {
  const titles = [`${t.title} – ${f.days} Days`, `${f.days}-Day ${t.title}`, t.title];
  const top = `${f.highest.name} (${m(f.highest.elevation)})`;
  const name = t.title.replace(/ (Trek|tour|Tour)$/, "");
  const kind = /tour$/i.test(t.title) ? "tour" : "trek";
  const extras = [f.campNights ? "camping crew" : "", f.flights.length ? "flights" : "", "guide, porters, permits"].filter(Boolean).join(", ");
  const candidates = [
    `${f.days}-day ${name} ${kind} from ${f.city.name}, up to ${top}. ${cap(extras)} included.`,
    `${f.days}-day ${name} ${kind} from ${f.city.name}, up to ${top}. Guide, porters and permits included.`,
    `${f.days}-day ${kind} from ${f.city.name}, up to ${top}. Guide, porters and permits included.`,
  ];
  const keywords = [
    t.title,
    `${t.title} ${f.days} days`,
    `${t.title} itinerary`,
    "off the beaten track trek Nepal",
    "remote trek Nepal",
    ...(f.campNights ? ["camping trek Nepal"] : []),
    ...(t.restricted ? ["restricted area trek Nepal"] : []),
  ];
  const tags = [REGION_NAME, ...(f.campNights ? ["Camping Trek"] : []), ...(t.restricted ? ["Restricted Area Trek"] : []), ...(t.technical ? ["Glacier Pass"] : []), "Nepal Trekking"];
  return {
    title: titles.find((x) => x.length <= 70) ?? titles.at(-1)!,
    description: candidates.find((d) => d.length <= 160) ?? candidates.at(-1)!,
    keywords: keywords.join(", "),
    tags: tags.join(", "),
  };
}

/**
 * The "from" price (largest group), built from the cost of what the itinerary
 * uses, on the same model as the other Off the Beaten Track pages, plus the
 * domestic fares and the permit fees of each route. A starting point to
 * review, not a quote.
 */
const COST = {
  fixed: 90,
  cityNight: 40,
  tourDay: 40,
  townNight: 50,
  lodgeNight: 70,
  highLodgeNight: 10,
  campNight: 175,
  driveLeg: 40,
  technical: 400, // crampons, ropes, harness and a guide experienced on glacier
};

export function basePrice(t: RemoteTrek, f: Facts): number {
  return round50(
    COST.fixed +
      t.permitUsd +
      f.fares +
      COST.driveLeg * f.transport.length +
      COST.cityNight * f.cityNights +
      (f.tourDay ? COST.tourDay : 0) +
      COST.townNight * f.townNights +
      COST.lodgeNight * f.lodgeNights +
      COST.highLodgeNight * f.highLodgeNights +
      COST.campNight * f.campNights +
      (t.technical ? COST.technical : 0),
  );
}

/**
 * Group-size bands for small groups (max 12). Restricted-area routes need at
 * least two trekkers, so their first band starts at one but is priced for a
 * pair, and a solo enquiry is never quoted the large-group rate.
 */
export function pricingTiers(t: RemoteTrek, f: Facts): [string, number][] {
  const base = basePrice(t, f);
  return t.restricted
    ? [["1-5", round50(base + 20 * f.days)], ["6-9", round50(base + 8 * f.days)], ["10-12", base]]
    : [["1-1", round50(base + 50 * f.days)], ["2-5", round50(base + 20 * f.days)], ["6-9", round50(base + 8 * f.days)], ["10-12", base]];
}

export const MAX_GROUP_SIZE = 12;
