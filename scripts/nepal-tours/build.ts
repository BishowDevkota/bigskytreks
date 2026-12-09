/**
 * Turns a tour spec (a title, a region and a list of day segments) into a
 * TourPackage for scripts/create-tour-packages.mts.
 *
 * The segments decide almost everything: the itinerary and map, the price
 * (from the cost model below), the facts table, the inclusions and meals, and
 * through their tags the highlights, FAQs, add-ons and the "about the places"
 * paragraphs. A spec supplies only what is particular to the tour: its two
 * overview paragraphs, photos, meta copy and related tours.
 */
import type { GalleryPhoto, Stop, TourPackage } from "../tour-packages/types";
import { PH, photo, type PhotoKey, type V4 } from "./places";
import type { Seg, Tag } from "./types";

export type Weekday = "sunday" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday";
export type Region = { name: string; slug: string };
export type Kind = "city" | "pilgrim" | "jeep";

export type Spec = {
  title: string;
  /** Defaults to the title, slugified. */
  slug?: string;
  region: Region;
  kind: Kind;
  start: Stop;
  segs: Seg[];
  overview: [string, string];
  hero: PhotoKey;
  /** Gallery after the hero; at least three more. */
  gallery: PhotoKey[];
  /** Captions to use instead of the defaults, for photos that need a page-specific one. */
  captions?: Partial<Record<PhotoKey, string>>;
  departure: Weekday;
  difficulty?: TourPackage["difficulty"];
  bestTime?: string;
  maxGroupSize?: number;
  /** Replace the generated highlights. */
  highlights?: [string, string][];
  /** Placed before the generated sections. */
  sections?: { heading: string; paras: string[] }[];
  /** Placed before the generated FAQs. */
  faqs?: { question: string; answer: string }[];
  /** Extra add-ons, placed first. */
  addons?: TourPackage["addons"];
  /** One line for the facts table, e.g. "Kathmandu, Nagarkot and Bhaktapur". */
  route: string;
  /** Where it starts and ends, for the facts table. */
  startEnd: string;
  similar: string[];
  meta: { description: string; keywords: string[]; tags: string[]; title?: string };
};

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[–—]/g, " ")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// ── Prices ──────────────────────────────────────────────────────────────────

/**
 * Placeholder cost model, so the prices hang together across the set; review
 * the inputs in places.ts before relying on them. Each band is priced for the
 * fewest travellers in it. The city tours use a car for one to three people,
 * a jeep or van for four to six, a minibus up to twelve and a coach beyond.
 * The jeep tours need a jeep for every six travellers; seven to twelve is
 * priced for eight, so the band still comes out cheaper than four to six.
 * A solo traveller pays 1.7 times the twin-share room. Margin 25%.
 */
const BANDS = ["1-1", "2-3", "4-6", "7-12", "13-100"];
const FEWEST = [1, 2, 4, 7, 13];
const FEWEST_JEEP = [1, 2, 4, 8, 13];
const VEHICLE_FOR_BAND = [0, 0, 1, 2, 3];
const JEEPS = [1, 1, 1, 2, 3];
const SOLO = 1.7;
const MARGIN = 1.25;

export function pricing(segs: Seg[], jeepTour: boolean): [string, number][] {
  const vehicle: V4 = [0, 0, 0, 0];
  let jeep = 0;
  let perPerson = 0;
  let room = 0;
  let group = 0;
  for (const { cost } of segs) {
    cost.vehicle?.forEach((v, i) => (vehicle[i] += v));
    if (cost.jeep) jeep += cost.jeep.days * cost.jeep.rate;
    perPerson += cost.perPerson ?? 0;
    room += cost.room ?? 0;
    group += cost.group ?? 0;
  }
  const fewest = jeepTour ? FEWEST_JEEP : FEWEST;
  return BANDS.map((band, i) => {
    const shared = vehicle[VEHICLE_FOR_BAND[i]] + jeep * JEEPS[i] + group;
    const cost = shared / fewest[i] + perPerson + room * (i === 0 ? SOLO : 1);
    return [band, Math.round((cost * MARGIN) / 5) * 5];
  });
}

// ── Highlights ──────────────────────────────────────────────────────────────

type H = [Tag, string, string];

/** One per place, in the order they should lead; then the second tier fills up to five. */
const HIGHLIGHTS_1: H[] = [
  ["family", "Made for Families", "An easy pace, short drives, kid-friendly activities and hotels with space to relax."],
  ["education", "Learning on the Road", "Heritage, craft, conservation and mountain geography, each explained on site by your guide."],
  ["pia", "In and Out of Pokhara", "Start and finish at Pokhara International Airport, without passing through Kathmandu."],
  ["upperMustang", "Lo Manthang", "Two nights in the walled capital of the old kingdom of Lo, with its 15th-century monasteries."],
  ["manang", "Manang", "Two nights in the high, dry valley behind the Annapurnas, facing Gangapurna's glacier."],
  ["rara", "Rara Lake", "Nepal's largest lake, ringed by pine forest and snow peaks, in one of its least visited parks."],
  ["ghandruk", "Ghandruk", "A night in a Gurung village of stone houses, facing Annapurna South and Machhapuchhre."],
  ["muktinath", "Muktinath", "Bathe under the 108 water spouts of the temple sacred to Hindus and Buddhists, at 3,800 m."],
  ["janakpur", "Janakpur and the Janaki Mandir", "The birthplace of Sita and its great white temple, with the evening aarti."],
  ["lumbini", "Lumbini", "The birthplace of the Buddha: the Maya Devi Temple, the Ashoka Pillar and the monastic zone."],
  ["pashupatiAarti", "Pashupatinath Aarti", "The evening fire ceremony on the banks of the Bagmati, on your first night."],
  ["ktmSights", "Kathmandu's World Heritage Sites", "Swayambhunath, Kathmandu Durbar Square, Pashupatinath and Boudhanath in a single guided day."],
  ["hinduTemples", "Hindu Temples of the Valley", "Pashupatinath, the sleeping Vishnu of Budhanilkantha and the Kali temple of Dakshinkali."],
  ["buddhistKtm", "Swayambhunath and Boudhanath", "The valley's two great stupas, with the evening kora among Tibetan pilgrims."],
  ["nagarkot", "Sunrise at Nagarkot", "A night on the rim of the valley, with the snow peaks lighting up one by one at dawn."],
  ["bhaktapur", "Bhaktapur", "The best preserved of the valley's royal cities, with the five-tiered Nyatapola and Pottery Square."],
  ["namobuddha", "Namobuddha Monastery", "A night beside one of Nepal's three great Buddhist pilgrimage sites, with the monks' prayers."],
  ["pokharaSights", "Sunrise at Sarangkot", "The Annapurnas, Dhaulagiri and Machhapuchhre at dawn from the ridge above Pokhara."],
  ["hike2", "A Night at Australian Camp", "Sunset and sunrise on the Annapurnas from a meadow lodge, then the walk down through Dhampus."],
  ["hike1", "Day Hike to Australian Camp", "Through rhododendron forest to a meadow facing Annapurna South and Machhapuchhre, then on to Dhampus."],
  ["chitwan", "Jeep Safari in Chitwan", "Rhinos, deer and crocodiles in Nepal's first national park, a UNESCO World Heritage Site."],
  ["bardiya", "Tiger Country in Bardiya", "Nepal's wildest lowland park, where the 2026 census counted 112 Bengal tigers."],
  ["kaliGandaki", "The Kali Gandaki Gorge", "The deepest gorge on earth, between Dhaulagiri and Annapurna I."],
  ["guthichaur", "Guthichaur Meadows", "A night on the high summer pastures east of Jumla, among the herders' camps."],
  ["manakamana", "Manakamana Cable Car", "Ride up to the wish-granting goddess on her ridge above the Trishuli."],
  ["kapilvastu", "Kapilvastu", "The palace ruins of Tilaurakot, where Prince Siddhartha grew up, and the quiet sites around it."],
  ["pharping", "Caves of Guru Rinpoche", "The meditation caves of Pharping, among the holiest places in the Himalaya for Tibetan Buddhists."],
];

const HIGHLIGHTS_2: H[] = [
  ["bardiyaWalk", "Walking Safari", "A day on foot in Bardiya with two guides, reading pugmarks and waiting by the river."],
  ["bardiyaRaft", "Karnali River Float", "A gentle raft trip past gharials and crocodiles, with a chance of the rare Gangetic dolphin."],
  ["chitwanFullJeep", "A Full Day in Chitwan", "Deep into the park by jeep to Kasara and the gharial breeding centre."],
  ["changuHike", "Walk to Changu Narayan", "A downhill village walk from Nagarkot to the oldest temple in the valley."],
  ["patan", "Patan", "The valley's most complete Durbar Square, the Patan Museum and the Golden Temple."],
  ["dhulikhel", "Dhulikhel", "An old Newar town on the rim of the valley, with one of the widest mountain views near Kathmandu."],
  ["upperMustang", "Cave Dwellings of Chhoser", "The Jhong cave and the cliff monasteries north of Lo Manthang."],
  ["upperMustang", "Ghami's Mani Wall", "The longest mani wall in Nepal, and passes hung with prayer flags on the road north."],
  ["tatopani", "Tatopani Hot Springs", "A soak in the natural hot pools beside the Kali Gandaki."],
  ["kagbeni", "Kagbeni", "The medieval mud-brick village at the gateway to Upper Mustang."],
  ["marpha", "Marpha", "The whitewashed Thakali village of apple orchards and flagstone lanes."],
  ["manang", "Paungda Danda and Pisang", "The great curved rock face and Annapurna II on the drive up the Marsyangdi."],
  ["manang", "Gangapurna Lake", "The turquoise glacier lake below Gangapurna, a short walk from Manang."],
  ["rara", "Murma Top", "Sunrise over the lake and the snow peaks of Kanjiroba and Saipal."],
  ["jumla", "Jumla", "The old Khasa Malla capital, with the Chandannath temple and fields of red rice."],
  ["karnali", "The Karnali Highway", "A road journey through the wild gorges of Nepal's longest river."],
  ["ghandruk", "Gurung Museum", "The tools, clothes and stories of the Gurung people, in their own village."],
  ["ghandruk", "Sunrise over Annapurna South", "Dawn from one of the finest mountain views you can reach by road."],
  ["jomsomFlight", "Flight to Jomsom", "Twenty minutes through the gorge between Dhaulagiri and the Annapurnas."],
  ["kopan", "Kopan Monastery", "The hilltop monastery above Boudha, known worldwide for its meditation courses."],
  ["lumbini", "Monastic Zone by Bicycle", "Monasteries built by Buddhist communities from around the world, each in its own tradition."],
  ["janakpur", "Mithila Painting", "The bright folk art of the region, bought directly from the women who paint it."],
  ["ktmSights", "Pashupatinath", "The cremation ghats and shrines of Nepal's holiest Hindu temple on the Bagmati."],
  ["ktmSights", "Boudhanath at Dusk", "The evening circuit of the great stupa among Tibetan pilgrims and butter lamps."],
  ["pokharaSights", "Phewa Lake and Tal Barahi", "A boat across the lake to the island temple, with the mountains reflected in the water."],
  ["pokharaValley", "Pokhara's Caves and Museums", "The International Mountain Museum, Mahendra and Bat caves and quiet Begnas Lake."],
  ["chitwan", "Canoe on the Rapti", "A dugout canoe at first light past basking crocodiles, then a jungle walk with a naturalist."],
  ["chitwan", "Tharu Villages", "A walk through the mud-walled villages, sunset on the river and the stick dance after dinner."],
  ["bardiya", "Wild Elephants and Rhinos", "One of the few places in Nepal with a resident herd of wild elephants."],
  ["flyPokharaKtm", "Mountain Flight to Kathmandu", "Twenty-five minutes along the Himalaya from Pokhara to the capital."],
  ["manang", "Braga Monastery", "The centuries-old monastery on a cliff above the village of Braga, just before Manang."],
  ["jeep", "Private 4WD Jeep", "A jeep, driver and guide for your party alone, stopping wherever you like."],
  ["acap", "Annapurna Conservation Area", "Nepal's largest protected area, home to the Gurung, Thakali and Manangi peoples."],
  ["welcomeDinner", "Welcome Dinner", "Nepali food and a programme of folk music and dance on your first evening."],
  ["pokharaSights", "World Peace Pagoda and Davis Falls", "Pokhara's best viewpoint and the waterfall that vanishes underground."],
];

function highlightsFor(tags: Set<Tag>): [string, string][] {
  const out: [string, string][] = [];
  for (const [tag, h, text] of [...HIGHLIGHTS_1, ...HIGHLIGHTS_2]) {
    if (out.length === 5) break;
    if (tags.has(tag) && !out.some(([x]) => x === h)) out.push([h, text]);
  }
  return out;
}

// ── Nights, stays and meals ─────────────────────────────────────────────────

/** "3 nights in Kathmandu, 2 in Pokhara and 1 in Nagarkot", in order of first night. */
export function nightsLine(segs: Seg[]) {
  const counts = new Map<string, number>();
  for (const s of segs) if (s.day.stay) counts.set(s.day.ends.name, (counts.get(s.day.ends.name) ?? 0) + 1);
  const prep = (place: string) => (["Australian Camp", "Rara Lake", "Namobuddha", "Guthichaur"].includes(place) ? "at" : "in");
  const parts = [...counts].map(([place, n], i) => (i === 0 ? `${n} night${n > 1 ? "s" : ""} ${prep(place)} ${place}` : `${n} ${prep(place)} ${place}`));
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0];
}

const words = (list: string[]) => (list.length > 1 ? `${list.slice(0, -1).join(", ")} and ${list.at(-1)}` : list[0] ?? "");

/** "Hotel in Thamel, Kathmandu (3 nights); jungle resort in Sauraha, Chitwan (2 nights)" */
function accommodationLine(segs: Seg[]) {
  const kinds = new Map<string, number>();
  for (const s of segs) if (s.day.stay) kinds.set(s.day.stay, (kinds.get(s.day.stay) ?? 0) + 1);
  return [...kinds].map(([stay, n], i) => `${i ? stay.charAt(0).toLowerCase() + stay.slice(1) : stay} (${n} night${n > 1 ? "s" : ""})`).join("; ");
}

const cityHotelNights = (segs: Seg[]) => segs.some((s) => s.day.stay === "Hotel in Lakeside, Pokhara" || s.day.stay === "Hotel in Thamel, Kathmandu");

function mealsLine(segs: Seg[], kind: Kind, tags: Set<Tag>) {
  if (kind === "jeep")
    return `Breakfast, lunch and dinner on the road and in the mountain lodges${cityHotelNights(segs) ? "; breakfast only at the hotels in Pokhara and Kathmandu" : ""}.`;
  const parts = ["Breakfast every day"];
  if (tags.has("welcomeDinner")) parts.push("a welcome dinner on the first evening");
  if (tags.has("chitwan")) parts.push("all meals in Chitwan");
  if (tags.has("bardiya")) parts.push("all meals in Bardiya");
  if (tags.has("hike2")) parts.push("lunch, dinner and breakfast on the overnight hike");
  else if (tags.has("hike1")) parts.push("lunch on the hike");
  if (segs.some((s) => s.day.stay?.includes("Namobuddha"))) parts.push("dinner at Namobuddha");
  return words(parts) + ".";
}

// ── FAQs ────────────────────────────────────────────────────────────────────

type Faq = { question: string; answer: string };
type PoolFaq = Faq & { tags?: Tag[]; kinds?: Kind[]; unless?: Tag[] };

const FAQ_POOL: PoolFaq[] = [
  {
    tags: ["pia"],
    question: "Which flights land at Pokhara International Airport?",
    answer:
      "Since 23 September 2026 flydubai has flown daily between Dubai and Pokhara, the airport's first scheduled international service, and through Dubai it connects with flights from around the world, including Emirates. You can also fly into Kathmandu and take the 25-minute domestic flight to Pokhara; we meet you at either gate. Himalaya Airlines' weekly Lhasa service was suspended in 2026, and other airlines have shown interest but have not announced schedules.",
  },
  {
    tags: ["pia"],
    question: "Do I need a visa if I arrive at Pokhara?",
    answer:
      "Yes, unless you are an Indian citizen. Most nationalities can get a Nepal tourist visa on arrival, but check the arrangements for Pokhara with your airline or Nepal's Department of Immigration before you travel, as the international service there is new. Carry US dollars in cash for the fee and a passport valid for at least six months. We send you the latest guidance when you book.",
  },
  {
    tags: ["upperMustang"],
    question: "How much is the Upper Mustang permit, and is it included?",
    answer:
      "It is included. In November 2025 Nepal's Cabinet replaced the old fee of US$500 for the first ten days with a flat US$50 a day for each day you spend in Upper Mustang; this tour spends three days inside the restricted area. Some agencies still quote the old rule, so we confirm the current fee when you book. The permit is issued only through a registered agency, you must travel with a licensed guide, and the Annapurna Conservation Area permit is needed as well.",
  },
  {
    tags: ["upperMustang"],
    question: "Can I travel to Upper Mustang alone?",
    answer:
      "Not independently: restricted-area permits are issued only through a registered agency, and you must be accompanied by a licensed guide, which this tour includes. The rules on the minimum group size have been applied differently since the 2025 fee change, so if you are travelling alone, tell us when you enquire and we confirm what applies to your dates.",
  },
  {
    tags: ["altitude"],
    question: "Will the altitude be a problem?",
    answer:
      "It can be. Altitude sickness depends on how fast you climb, not on fitness, and anyone can feel it above about 3,000 m. The tour sleeps at lower altitudes wherever it can and climbs gradually, and your guide watches for the signs: headache, nausea, dizziness and breathlessness at rest. Walk slowly, drink plenty of water, avoid alcohol for the first nights up high and tell your guide at once if you feel unwell, as the cure is to go down. If you have a heart or lung condition, ask your doctor before booking.",
  },
  {
    tags: ["jeep"],
    question: "What kind of jeep do you use, and how rough are the roads?",
    answer:
      "A private 4WD jeep, usually a Mahindra Scorpio or similar, with an experienced local driver, reserved for your party; it carries up to six travellers with the guide in front, and larger groups get a second or third jeep. Beyond the highways the mountain roads are mostly gravel and dirt, narrow in places and bumpy for hours at a time, so a comfortable seat matters more than speed. Bring a travel-sickness tablet if winding roads bother you, and a scarf or mask for the dust.",
  },
  {
    tags: ["jeep"],
    question: "Is a jeep tour possible in the monsoon?",
    answer:
      "June to September brings rain to most of Nepal, and landslides can close the mountain roads for hours or days. Mustang lies in the rain shadow of the Himalaya and stays mostly dry, but the road up the Kali Gandaki gorge below it still suffers, as do the roads to Manang and Rara. We run these tours in the monsoon only with flexible dates and a buffer day, and your guide changes the plan if a road is blocked. Spring and autumn are the best seasons.",
  },
  {
    tags: ["muktinath"],
    question: "Is Muktinath sacred to both Hindus and Buddhists?",
    answer:
      "Yes. For Hindus it is Muktikshetra, the place of liberation, one of the most important temples of Vishnu, where pilgrims bathe under the 108 water spouts and in the two holy pools. For Buddhists it is Chumig Gyatsa, the 'hundred springs', where Guru Rinpoche meditated, and a nun from the nearby gompa looks after the temple. In the Jwala Mai temple below, a natural flame burns above running water, which both faiths revere.",
  },
  {
    tags: ["jomsomFlight"],
    question: "What happens if the Jomsom flight is cancelled?",
    answer:
      "Flights between Pokhara and Jomsom run only in the early morning, before the wind rises in the Kali Gandaki, and they are sometimes held or cancelled by wind or cloud. If that happens, your guide moves the plan by a day or switches to a jeep up the valley road, about eight to nine hours each way. That is why the tour keeps a night in Kathmandu before your flight home; any extra costs from a cancellation are covered by travel insurance, not by the tour price.",
  },
  {
    tags: ["rara"],
    question: "How remote is Rara, and what are the lodges like?",
    answer:
      "Very remote: Rara is one of the least visited national parks in Nepal, several days by road from Kathmandu, and that is much of its charm. The lodges at the lake and the hotels in Manma, Jumla and Surkhet are simple, with twin rooms, blankets and basic bathrooms, hot water some of the time and electricity that may be solar. Bring a warm sleeping bag liner, a head torch and cash, as there are few ATMs beyond Surkhet and card payments are rare.",
  },
  {
    tags: ["rara"],
    question: "Can we fly to Rara instead of driving?",
    answer:
      "Partly. Small planes fly from Nepalgunj to Talcha, about three hours' walk from the lake, and to Jumla, but the flights are weather-dependent and infrequent. Many travellers drive one way and fly the other; ask us to re-plan the trip with a flight out of Talcha, which saves two days of driving.",
  },
  {
    tags: ["guthichaur"],
    question: "Is it Guthichaur or Gothichaur?",
    answer:
      "Both. The meadow is spelled Gothichaur on most maps and Guthichaur on many local signs and in the news; the name comes from 'gothi', a herders' shelter, and 'chaur', a meadow. It is one of the great summer pastures of Jumla, and in July and August it is busy with shepherds and their flocks. Nights there are in a village homestay or a tented camp, which is simpler than the lodges elsewhere on the trip.",
  },
  {
    tags: ["manang"],
    question: "Can we go on to Tilicho Lake or over the Thorong La?",
    answer:
      "Not by jeep: the road ends beyond Manang, and both Tilicho Lake and the Thorong La pass are reached on foot, at well over 4,900 m. If you would like to add them, we can turn this trip into a short trek from Manang with a few extra days for acclimatisation. Ask us when you book.",
  },
  {
    tags: ["ghandruk"],
    question: "Can we walk to Ghandruk instead of driving?",
    answer:
      "Yes. The classic way up is the old stone trail from Nayapul or Kimche, two to four hours on foot through terraces and Gurung villages, and the jeep can drop you at the start and carry your bags. Tell your guide on the day if you would like to walk one way.",
  },
  {
    tags: ["bardiya"],
    question: "Why Bardiya and not just Chitwan?",
    answer:
      "Bardiya is bigger, wilder and much quieter than Chitwan, with a fraction of its visitors, and it is one of the best places in Asia to look for tigers: the 2026 census counted 112 there. It is also known for its walking safaris and its resident herd of wild elephants. The price is the distance: it is a flight or a long day's drive from the rest of the tour.",
  },
  {
    tags: ["bardiya"],
    question: "Will we see a tiger in Bardiya?",
    answer:
      "Perhaps. The 2026 census counted 112 tigers in Bardiya, down from 125 in 2022, and it is one of the best places in Asia to see one in the wild, especially from March to June, when the grass has been cut and the tigers come down to the river channels to drink. Still, no sighting is guaranteed, and many visitors see fresh pugmarks rather than the tiger itself. Wild elephants, rhinos, crocodiles, deer and a great variety of birds are likelier.",
  },
  {
    tags: ["longDriveWest"],
    question: "Is the drive to Bardiya very long?",
    answer:
      "Yes: 435 to 460 km and ten to twelve hours, depending on where you start, mostly on the good, flat East–West Highway across the Terai, with stops every couple of hours. If you would rather break it, we can add a night at Lumbini, the birthplace of the Buddha, which is close to the route; or you can fly to Nepalgunj by way of Kathmandu. Ask us to re-price the tour.",
  },
  {
    tags: ["flyNepalgunj"],
    unless: ["rara"],
    question: "How do we get to Bardiya from Kathmandu?",
    answer:
      "By air and road: the flight from Kathmandu to Nepalgunj takes about an hour, and the drive from Nepalgunj to the lodges at Thakurdwara about two to two and a half hours. In December and January morning fog on the plains can hold the flights for an hour or two, which is why the tour keeps a night in Kathmandu after the flight back.",
  },
  {
    tags: ["chitwan"],
    question: "Are we likely to see a rhino or a tiger in Chitwan?",
    answer:
      "A rhino, very likely: Chitwan holds most of Nepal's rhinos, and they are seen on most jeep safaris and sometimes from the riverbank at Sauraha. Tigers are another matter. The 2026 census counted 145 in Chitwan, but they are shy and mostly active at night, and only a small share of visitors see one. Crocodiles, deer, monkeys and a wide variety of birds are almost guaranteed.",
  },
  {
    tags: ["chitwan"],
    question: "Do you include elephant rides?",
    answer:
      "No. Private owners in Sauraha still offer elephant-back rides in the community forests, but a 2026 Supreme Court order asked for them to be reconsidered on animal-welfare grounds, and we don't include them. You'll see elephants at the Elephant Breeding Centre, and often in the evening as their mahouts take them down to the river.",
  },
  {
    tags: ["chitwan"],
    question: "Does the monsoon affect the safari?",
    answer:
      "Yes, from mid-June to September. In 2026 Chitwan suspended jungle walks and other activities inside the park from 15 June and jeep safaris from 1 July, reopening the jeep tracks in early October. In those months the activities run in the community forests of the buffer zone instead; wildlife is harder to see in the tall wet grass. We tell you at booking which version your dates will get.",
  },
  {
    tags: ["hike1", "hike2"],
    question: "How hard is the hike from Pokhara?",
    answer:
      "Easy to moderate. The climb from Kande to Australian Camp is about an hour on stone steps, and the walk along the ridge to Dhampus and down the old staircase to Phedi takes three to four hours, mostly downhill. There is no altitude problem at around 2,000 m. You need comfortable walking shoes with grip, a light day pack, a rain jacket and a warm layer for the morning; the guide sets an easy pace.",
  },
  {
    tags: ["nagarkot"],
    question: "Will we see Everest from Nagarkot?",
    answer:
      "Possibly, but don't count on it. On a clear morning Nagarkot looks along a great stretch of the Himalaya, from Ganesh Himal and Langtang to the Jugal range and Gaurishankar, and on the clearest days a small, distant Everest can be picked out to the east. October to December gives the clearest mornings; in spring there is often haze, and in the monsoon the peaks are usually in cloud.",
  },
  {
    tags: ["flyPokharaKtm"],
    question: "Why do you fly back from Pokhara instead of driving?",
    answer:
      "It saves six to seven hours on the road and gives you a last view of the Himalaya from the air. Flights are sometimes held by cloud or haze; if the airport closes, we drive you back to Kathmandu instead, which is why the tour keeps a buffer before your flight home whenever it can. If you would rather drive both ways, tell us and we take the flight off the price.",
  },
  {
    tags: ["driveKtmPokhara"],
    question: "Can we fly to Pokhara instead of driving?",
    answer:
      "Yes. Several airlines fly between Kathmandu and Pokhara every day, about 25 minutes, which saves most of a day on the road; the drive, though, is a good way to see the hills and river valleys of central Nepal. See the add-ons for the flight.",
  },
  {
    tags: ["janakpur"],
    question: "When is the best time to visit Janakpur?",
    answer:
      "October to March, when the plains are warm rather than hot. The great festival is Vivah Panchami, in November or December, when the wedding of Ram and Sita is re-enacted and the city fills with pilgrims, and Ram Navami in spring is busy too. April to June is very hot on the plains, and the monsoon brings heavy rain from late June.",
  },
  {
    kinds: ["pilgrim"],
    question: "Can you arrange pujas and priests at the temples?",
    answer:
      "Yes. Tell us which pujas you would like, at Pashupatinath, Muktinath, Manakamana or Janakpur, and your guide arranges a priest and the offerings, and makes sure you have time for them in the day. Priests' dakshina and the cost of offerings are paid directly and are not in the tour price.",
  },
  {
    kinds: ["pilgrim"],
    question: "Is vegetarian food available?",
    answer:
      "Always. Nepali food is built around dal bhat, rice with lentils and vegetables, and every hotel and restaurant on the route serves vegetarian meals; ask your guide if you need sattvic or Jain food, or meals without onion and garlic, and we tell the hotels in advance.",
  },
  {
    tags: ["lumbini"],
    question: "What should we wear in Lumbini and at the temples?",
    answer:
      "Modest clothes that cover your shoulders and knees, in the Sacred Garden and in every monastery. Shoes come off at the Maya Devi Temple and at monastery doors, so footwear that slips off easily saves a lot of bending, and photography is not allowed inside the Maya Devi Temple. Bring a hat, sunscreen and water: the site is large, flat and hot for most of the year.",
  },
  {
    tags: ["family"],
    question: "What ages is this tour suitable for?",
    answer:
      "All ages from about five upwards, and younger children with a parent's help. There is no altitude, the walking is short and easy, and the days include boats, animals and plenty of free time. Hotels have family rooms or connecting rooms on request, and we can provide child seats in the vehicle if you tell us the ages when you book.",
  },
  {
    tags: ["education"],
    question: "Can the programme be tailored to our school or university course?",
    answer:
      "Yes. The itinerary is a framework: we can add workshops, longer museum visits, talks or a day with a local organisation, and shift the emphasis towards heritage, environment, geography or development studies. Tell us your learning goals and group size and we send a revised plan and price.",
  },
  {
    kinds: ["city", "pilgrim"],
    unless: ["pia"],
    question: "Do I need a visa for Nepal?",
    answer:
      "Yes, unless you are an Indian citizen. Most nationalities get a tourist visa on arrival at Kathmandu airport, paid in cash; filling in the online arrival form before you fly saves time in the queue. Your passport must be valid for at least six months. Indian citizens need only a passport or voter ID card, which they should also carry for domestic flights.",
  },
  {
    kinds: ["city", "pilgrim"],
    question: "What kind of hotels are included?",
    answer:
      "Comfortable 3-star hotels in Kathmandu and Pokhara, in twin-sharing rooms with private bathrooms and breakfast, and the best simple local options elsewhere on the route. Single rooms and upgrades to 4- and 5-star hotels are available at a supplement; tell us when you book.",
  },
  {
    kinds: ["jeep"],
    question: "Do I need any special gear?",
    answer:
      "No trekking gear, but warm clothes: a down jacket, a fleece, a hat and gloves for the cold mornings and evenings in the mountains, comfortable shoes for the short walks, sunglasses and sunscreen for the strong mountain sun, and a scarf or mask for the dust on the road. Bring cash in Nepali rupees, as there are few ATMs beyond the towns.",
  },
  {
    kinds: ["city"],
    question: "Is the tour suitable for children and older travellers?",
    answer:
      "Yes. The pace is easy, the hotels are comfortable and the vehicle is yours, so you can stop whenever you need to. Walking is limited to temple squares and short paths, apart from any hike on the itinerary, which can be shortened or skipped. Tell us about any mobility needs or the ages of children when you book, and we plan around them.",
  },
  {
    question: "Is this a private tour, and can we choose our dates?",
    answer:
      "Yes. The vehicle, driver and guide are reserved for your party, and you never share them with strangers. As well as the weekly fixed departure, the tour can start on any date you choose; select custom dates when you book.",
  },
  {
    question: "Can we change the itinerary?",
    answer:
      "Of course. Because the tour is private, we can add a night, swap a sight, slow the pace or combine it with a trek, a safari or a few days somewhere else. Tell us what you have in mind and we send a revised plan and price.",
  },
  {
    question: "Is travel insurance needed?",
    answer:
      "Yes, we strongly recommend it, covering medical treatment, evacuation and trip cancellation or delay. Flights and roads in Nepal are at the mercy of the weather, and insurance covers the cost of any extra nights or changes this causes.",
  },
  {
    question: "Should we tip the guide and driver?",
    answer:
      "Tips are not compulsory, but they are customary in Nepal and appreciated. As a guide, many travellers give their guide around US$10 to 15 a day and the driver US$5 to 8 a day, per group, at the end of the tour, more if you were especially pleased.",
  },
];

function faqsFor(tags: Set<Tag>, kind: Kind, extra: Faq[] = []): Faq[] {
  const out = [...extra];
  for (const f of FAQ_POOL) {
    if (out.length >= 10) break;
    if (f.tags && !f.tags.some((t) => tags.has(t))) continue;
    if (f.kinds && !f.kinds.includes(kind)) continue;
    if (f.unless && f.unless.some((t) => tags.has(t))) continue;
    if (out.some((x) => x.question === f.question)) continue;
    out.push({ question: f.question, answer: f.answer });
  }
  return out;
}

// ── About the places ────────────────────────────────────────────────────────

export const PLACES: [Tag, string][] = [
  ["ktm", "The <strong>Kathmandu Valley</strong> is the cultural heart of Nepal. Seven groups of its monuments are listed together as a UNESCO World Heritage Site: the royal squares of Kathmandu, Patan and Bhaktapur, the stupas of Swayambhunath and Boudhanath, and the temples of Pashupatinath and Changu Narayan. Hindu and Buddhist traditions are woven together here, and the old Newar towns still live by a calendar of festivals, chariot processions and daily worship."],
  ["nagarkot", "<strong>Nagarkot</strong>, on the eastern rim of the valley at 1,950 m, is the classic place near Kathmandu to watch the sun rise over the Himalaya. Its hotels are strung along a forested ridge facing north and east, and on a clear morning the view runs from Ganesh Himal and Langtang to the Jugal range and Gaurishankar."],
  ["namobuddha", "<strong>Namobuddha</strong>, south-east of Dhulikhel, is one of the three great Buddhist pilgrimage sites of Nepal, with Swayambhunath and Boudhanath, where the Buddha in an earlier life is said to have given his body to a starving tigress. The Thrangu Tashi Yangtse Monastery on the hilltop is home to several hundred monks."],
  ["pokhara", "<strong>Pokhara</strong>, Nepal's second city, lies on the shore of Phewa Lake at 822 m, with the Annapurna range and the sharp peak of Machhapuchhre rising above it less than 30 km away. It is the starting point for the Annapurna treks and the country's centre for paragliding, and its Lakeside district is the most relaxed place in Nepal to spend a few days."],
  ["hike1", "<strong>Australian Camp</strong> is a grassy meadow at 2,060 m on the ridge north-west of Pokhara, inside the Annapurna Conservation Area, with one of the finest close views in the foothills: Annapurna South, Hiunchuli and Machhapuchhre straight ahead. The trail continues along the ridge to <strong>Dhampus</strong>, a Gurung village of stone houses and terraced fields."],
  ["hike2", "<strong>Australian Camp</strong> is a grassy meadow at 2,060 m on the ridge north-west of Pokhara, inside the Annapurna Conservation Area, with one of the finest close views in the foothills: Annapurna South, Hiunchuli and Machhapuchhre straight ahead. A night there gives you both the sunset and the sunrise, and the walk down passes through <strong>Dhampus</strong>, a Gurung village of stone houses and terraced fields."],
  ["chitwan", "<strong>Chitwan National Park</strong>, set up in 1973 as Nepal's first national park and a UNESCO World Heritage Site since 1984, protects about 950 square kilometres of sal forest and tall grassland in the inner Terai. The last rhino count, in 2021, found 694 of Nepal's 752 rhinos in and around it, and the 2026 census counted 145 tigers, the most of any park in the country."],
  ["bardiya", "<strong>Bardiya National Park</strong>, the largest park in Nepal's lowlands, lies in the far west between the Karnali River and the Churia hills: sal forest, riverside grassland and the braided channels of the Geruwa. The 2026 census counted 112 tigers there, and it is one of the few places in Nepal with a resident herd of wild elephants, but it receives only a fraction of Chitwan's visitors."],
  ["lumbini", "<strong>Lumbini</strong>, on the plains near the Indian border, is the birthplace of Siddhartha Gautama, the Buddha, and a UNESCO World Heritage Site. The Maya Devi Temple and the Ashoka Pillar of 249 BC stand in the Sacred Garden, surrounded by a monastic zone where Buddhist communities from around the world have built monasteries in their own traditions."],
  ["janakpur", "<strong>Janakpur</strong>, in the eastern Terai, is the ancient capital of the Mithila kingdom of King Janak and the birthplace of Sita. Its white Janaki Mandir, built in 1910–11, is one of the most important Hindu temples in Nepal, and the city is ringed by sacred ponds."],
  ["muktinath", "<strong>Muktinath</strong>, at 3,800 m at the head of a valley in Mustang, below the Thorong La, is one of the most sacred places in the Himalaya, holy to Hindus as a temple of Vishnu and to Buddhists as Chumig Gyatsa. Pilgrims have walked here for centuries; today a road and the flights to Jomsom bring it within reach of anyone in reasonable health."],
  ["manakamana", "<strong>Manakamana</strong> is the temple of the goddess who grants wishes, on a ridge above the Trishuli valley in Gorkha. Since 1998 a cable car from Kurintar on the Prithvi Highway has carried pilgrims up in about ten minutes, replacing a steep climb of several hours."],
];

// ── Add-ons ─────────────────────────────────────────────────────────────────

type Addon = TourPackage["addons"][number] & { tags?: Tag[]; unless?: Tag[]; kinds?: Kind[] };

const ADDONS: Addon[] = [
  { tags: ["driveKtmPokhara"], title: "Fly to Pokhara", description: "Replace the drive from Kathmandu to Pokhara with the 25-minute flight, including airport transfers at both ends.", unit: "person", pricePerUnit: 130 },
  { tags: ["pokharaSights", "pia", "ghandruk"], title: "Tandem Paragliding from Sarangkot", description: "A 20 to 30-minute tandem flight with a licensed pilot from the Sarangkot ridge down to Phewa Lake, with transfers. Photos and videos are extra.", unit: "person", pricePerUnit: 95 },
  { tags: ["ktmSights", "hinduTemples", "buddhistKtm"], unless: ["pia"], title: "Everest Mountain Flight", description: "An hour-long early-morning sightseeing flight from Kathmandu along the Himalaya to Everest and back, with a window seat for everyone. Includes airport transfers.", unit: "person", pricePerUnit: 250 },
  { tags: ["chitwan"], title: "Luxury Lodge in Chitwan", description: "Stay at one of Chitwan's luxury lodges instead of the standard resort, with all meals, per person per night, twin sharing.", unit: "night", pricePerUnit: 80 },
  { tags: ["chitwan"], unless: ["chitwanFullJeep"], title: "Full-Day Jeep Safari in Chitwan", description: "Add a night in Chitwan and a full day deep in the park by jeep, west to Kasara and the Gharial Breeding Centre, with a packed lunch.", unit: "person", pricePerUnit: 145 },
  { tags: ["bardiya"], unless: ["bardiyaRaft"], title: "Karnali River Float", description: "Add a night in Bardiya and a gentle raft trip down the Karnali from Chisapani, with a picnic lunch on a sandbank.", unit: "person", pricePerUnit: 125 },
  { tags: ["nagarkot"], unless: ["changuHike"], title: "Walk Down to Changu Narayan", description: "Walk from Nagarkot down the ridge to the temple of Changu Narayan, about three hours, with your guide; the vehicle meets you there.", unit: "group", pricePerUnit: 30 },
  { tags: ["hike1", "hike2"], title: "Porter for the Hike", description: "A porter to carry your bags on the hike, for up to two travellers' luggage (20 kg).", unit: "day", pricePerUnit: 25 },
  { tags: ["kaliGandaki"], unless: ["upperMustang"], title: "Fly Back from Jomsom", description: "Fly from Jomsom to Pokhara on the morning flight instead of driving the last leg, including the transfer at Pokhara airport. Subject to the weather.", unit: "person", pricePerUnit: 140 },
  { tags: ["upperMustang"], title: "Extra Day in Lo Manthang", description: "A third night in Lo Manthang, with a jeep trip to the Ghar Gompa or the villages east of the river; includes the extra day's permit.", unit: "person", pricePerUnit: 130 },
  { tags: ["manang"], title: "Extra Day in Manang", description: "Another night in Manang, with a guided hike towards Ice Lake (Kicho Tal) for a view of the Annapurnas from above the valley.", unit: "person", pricePerUnit: 80 },
  { tags: ["rara"], title: "Extra Night at Rara Lake", description: "A second full day at the lake, to walk the whole shoreline trail, about 13 km, or simply to rest.", unit: "person", pricePerUnit: 70 },
  { tags: ["ghandruk"], title: "Walk Up to Ghandruk", description: "Walk the old stone trail from Kimche or Nayapul up to Ghandruk with your guide, while the jeep carries your bags.", unit: "group", pricePerUnit: 20 },
  { tags: ["lumbini"], title: "Ramagrama Stupa", description: "A half-day trip east of Lumbini to Ramagrama, the only original relic stupa of the Buddha said never to have been opened.", unit: "group", pricePerUnit: 60 },
  { kinds: ["city"], tags: ["pia"], title: "Extra Night in Pokhara", description: "An extra night at your Lakeside hotel with breakfast, before or after the tour.", unit: "night", pricePerUnit: 50 },
  { kinds: ["city", "pilgrim"], unless: ["pia"], title: "Extra Night in Kathmandu", description: "An extra night at your Kathmandu hotel with breakfast, before or after the tour.", unit: "night", pricePerUnit: 55 },
  { kinds: ["jeep"], title: "Single Room", description: "A room to yourself every night where the lodges have one; in the remotest places a single room may not be available.", unit: "night", pricePerUnit: 15 },
];

function addonsFor(tags: Set<Tag>, kind: Kind, extra: TourPackage["addons"] = []): TourPackage["addons"] {
  const out = [...extra];
  for (const a of ADDONS) {
    if (out.length >= 5) break;
    if (a.tags && !a.tags.some((t) => tags.has(t))) continue;
    if (a.unless && a.unless.some((t) => tags.has(t))) continue;
    if (a.kinds && !a.kinds.includes(kind)) continue;
    if (out.some((x) => x.title === a.title)) continue;
    out.push({ title: a.title, description: a.description, unit: a.unit, pricePerUnit: a.pricePerUnit });
  }
  return out;
}

// ── Inclusions and exclusions ───────────────────────────────────────────────

function flightsOf(segs: Seg[]) {
  const legs: string[] = [];
  for (const s of segs) {
    const t = s.day.title;
    if (/Fly from Pokhara .*to Kathmandu/.test(t)) legs.push("Pokhara–Kathmandu");
    if (/Fly from Pokhara .*to Jomsom/.test(t)) legs.push("Pokhara–Jomsom");
    if (/Fly from Jomsom/.test(t)) legs.push("Jomsom–Pokhara");
    if (/Fly from Kathmandu .*to Nepalgunj|Fly from Kathmandu to Nepalgunj/.test(t)) legs.push("Kathmandu–Nepalgunj");
    if (/Fly to .*Kathmandu/.test(t) && /Nepalgunj/.test(t)) legs.push("Nepalgunj–Kathmandu");
    if (/Fly from Kathmandu to Janakpur/.test(t)) legs.push("Kathmandu–Janakpur");
    if (/Janakpur and Fly/.test(t)) legs.push("Janakpur–Kathmandu");
    if (/Fly to Bhairahawa/.test(t)) legs.push("Kathmandu–Bhairahawa");
    if (/Kapilvastu and Fly/.test(t)) legs.push("Bhairahawa–Kathmandu");
  }
  return legs;
}

function inclusions(spec: Spec, tags: Set<Tag>): [string, string][] {
  const { segs, kind } = spec;
  const flights = flightsOf(segs);
  const out: [string, string][] = [];
  const arrives = segs[0].tags.includes("ktm") || segs[0].tags.includes("pia");
  if (arrives && kind !== "jeep")
    out.push(["Airport Transfers", `Pick-up on arrival at ${tags.has("pia") ? "Pokhara International Airport" : "Kathmandu airport"} and drop-off for your departure, in a private vehicle.`]);
  else out.push(["Hotel Pick-up and Drop", `Pick-up from your hotel in ${spec.start.name} on day 1 and drop-off at your hotel at the end of the tour.`]);
  out.push(["Accommodation", `${accommodationLine(segs)}, twin sharing.`]);
  out.push(["Meals", mealsLine(segs, kind, tags)]);
  out.push([
    "Transport",
    kind === "jeep"
      ? "A private 4WD jeep with an experienced driver for the whole tour, fuel and the driver's food and lodging included; one jeep for every six travellers."
      : "A private vehicle with driver for every transfer and sightseeing day: a car for up to three people, a jeep or van for four to six, a minibus up to twelve and a coach beyond.",
  ]);
  if (flights.length)
    out.push(["Domestic Flights", `${words(flights.map((f) => `${f}`))} flight${flights.length > 1 ? "s" : ""}, with the airport taxes and transfers.`]);
  out.push([
    "Guide",
    kind === "jeep"
      ? "A licensed, English-speaking guide for the whole tour, with the guide's food, lodging and insurance."
      : `A licensed, English-speaking tour guide on every sightseeing day${tags.has("chitwan") || tags.has("bardiya") ? ", and naturalist guides for every activity in the national parks" : ""}${tags.has("hike1") || tags.has("hike2") ? ", and a hiking guide for the hike from Pokhara" : ""}.`,
  ]);
  if (kind !== "jeep") out.push(["Entry Fees", "Entry tickets for every heritage site, temple and museum on the itinerary."]);
  if (tags.has("chitwan") || tags.has("bardiya"))
    out.push([
      "Jungle Activities and Park Fees",
      `${tags.has("chitwan") ? "Chitwan National Park permits, the canoe ride, jungle walk, jeep safari and Tharu cultural show" : ""}${tags.has("chitwan") && tags.has("bardiya") ? "; " : ""}${tags.has("bardiya") ? `Bardiya National Park permits, the jeep safari${tags.has("bardiyaWalk") ? ", walking safari" : ""}${tags.has("bardiyaRaft") ? " and Karnali river float" : ""}` : ""}.`,
    ]);
  const permits: string[] = [];
  if (tags.has("acap")) permits.push("the Annapurna Conservation Area permit");
  if (tags.has("upperMustang")) permits.push("the Upper Mustang restricted area permit (US$50 a day)");
  if (tags.has("rara")) permits.push("the Rara National Park entry permit");
  if (permits.length) out.push(["Permits", `${words(permits).replace(/^./, (c) => c.toUpperCase())}.`]);
  if (tags.has("manakamana")) out.push(["Manakamana Cable Car", "The return cable car ticket from Kurintar to the Manakamana temple."]);
  out.push(["Taxes", "Government taxes, VAT and service charges."]);
  return out;
}

function exclusions(spec: Spec, tags: Set<Tag>): [string, string][] {
  const out: [string, string][] = [];
  if (spec.kind !== "jeep") {
    out.push(["International Flights", "Your flights to and from Nepal."]);
    out.push(["Nepal Visa", "The visa fee, paid on arrival (Indian citizens need no visa)."]);
    out.push(["Other Meals", "Lunches and dinners not listed in the inclusions; allow US$10 to 20 per meal in the cities."]);
  } else {
    out.push(["Nights Before and After", `Hotel nights in ${spec.start.name} before and after the tour, and any flights to and from ${spec.start.name}.`]);
  }
  if (spec.kind === "pilgrim") out.push(["Puja Costs", "Priests' dakshina, offerings and donations at the temples."]);
  out.push(["Travel Insurance", spec.kind === "jeep" ? "Required, covering medical treatment, evacuation by helicopter and trip delay." : "Recommended, covering medical treatment and trip cancellation or delay."]);
  out.push(["Drinks and Personal Expenses", "Soft drinks, bottled water, alcohol, laundry, hot showers where they are charged, and souvenirs."]);
  out.push(["Optional Activities", "The add-ons below and anything not on the itinerary."]);
  out.push(["Single Rooms", "A single supplement applies if you would like a room to yourself."]);
  out.push(["Tips", "Tips for your guide and driver. They are not compulsory, but they are customary and appreciated."]);
  out.push(["Unforeseen Costs", "Extra nights, transport or flights caused by weather, landslides, road closures, strikes or other events beyond our control."]);
  if (tags.has("muktinath") && spec.kind === "pilgrim") out.push(["Ponies at Muktinath", "Pony hire for the walk up from Ranipauwa to the temple, if you would like one."]);
  return out;
}

// ── Sections ────────────────────────────────────────────────────────────────

function sectionsFor(spec: Spec, tags: Set<Tag>) {
  const out = [...(spec.sections ?? [])];
  if (spec.kind !== "jeep") {
    const paras = PLACES.filter(([t]) => tags.has(t)).map(([, p]) => p);
    // One paragraph for the hike, whichever kind it is.
    const deduped = paras.filter((p, i) => !(p.includes("Australian Camp") && paras.findIndex((x) => x.includes("Australian Camp")) !== i));
    out.push({ heading: "The Places You Visit", paras: deduped.slice(0, 6) });
  }

  const flights = flightsOf(spec.segs);
  const roadLegs = spec.segs.filter((s) => /\(\d+ km/.test(s.day.title)).length;
  out.push({
    heading: spec.kind === "jeep" ? "Lodges, Meals and the Jeep" : "Hotels, Meals and Getting Around",
    paras:
      spec.kind === "jeep"
        ? [
            `You spend ${nightsLine(spec.segs)}. In the mountains the lodges are simple and friendly, with twin rooms, blankets and shared or basic private bathrooms; hot showers are usually solar or gas and may cost a little extra. All meals on the road are included, from the lodge menu: dal bhat, noodles, soups, Tibetan bread and, in Mustang, apple pie and buckwheat pancakes.`,
            "The jeep is a private 4WD with an experienced local driver, reserved for your party, and stops wherever you like for photos, tea or a walk. Drive times on these roads depend on the weather and on roadworks and landslides, so the times on the itinerary are a guide: your driver and guide decide the pace on the day, and safety always comes first.",
          ]
        : [
            `You spend ${nightsLine(spec.segs)}. The price includes ${mealsLine(spec.segs, spec.kind, tags).replace(/^./, (c) => c.toLowerCase())} City hotels are comfortable 3-star properties in twin-sharing rooms with private bathrooms${tags.has("chitwan") || tags.has("bardiya") ? ", and in the national parks you stay at a jungle resort or lodge within walking distance of the park, with all meals" : ""}. Single rooms and upgrades are available at a supplement.`,
            `You travel in a private vehicle with driver, reserved for your party, with ${roadLegs ? `${roadLegs} longer road journe${roadLegs > 1 ? "ys" : "y"}` : "short drives"}${flights.length ? ` and ${flights.length === 1 ? "one domestic flight" : `${flights.length} domestic flights`} (${words(flights)})` : ""}. A licensed guide leads every sightseeing day and explains the history and customs of each place; on transfer days your driver looks after you, and we are on the phone around the clock.`,
          ],
  });

  const season: string[] = [];
  if (spec.kind === "jeep") {
    if (tags.has("upperMustang") || tags.has("kaliGandaki"))
      season.push("Mustang lies in the rain shadow of the Himalaya, so it is dry for most of the year: <strong>March to November</strong> is the season, and Lo Manthang's Tiji festival falls in May. From December to February it is bitterly cold and many lodges in the upper valley close; the road through the gorge below Jomsom is at its most fragile in the monsoon, from late June to September.");
    if (tags.has("manang"))
      season.push("<strong>March to May and late September to November</strong> are the best months for Manang: clear skies and mild days, with cold nights. Winter brings snow and freezing temperatures, and the monsoon, from late June to September, brings landslides to the Marsyangdi gorge below Chame.");
    if (tags.has("rara"))
      season.push("<strong>April to June and late September to November</strong> are the best months for Rara: in spring the rhododendrons flower and the forest is green, and autumn brings the clearest skies and the reflections the lake is famous for. Snow can close the high road over the Ghurchi Lagna in winter, and the monsoon brings landslides to the Karnali Highway.");
    if (tags.has("ghandruk"))
      season.push("Ghandruk can be visited all year. <strong>October to December</strong> brings the clearest mountain views, and March and April the rhododendrons; in the monsoon, from late June to September, the peaks are often in cloud and the road can be muddy.");
  } else {
    season.push(
      "The tour runs all year. <strong>October and November</strong> bring clear skies and the best mountain views after the monsoon; December to February is cool and dry, with crisp mornings and occasional fog; March to May is warm, with rhododendrons in flower and more haze over the mountains. From late June to September the monsoon brings afternoon rain and hides the peaks, but the hills are green and the sights quieter.",
    );
    if (tags.has("chitwan") || tags.has("bardiya"))
      season.push("For the national parks, <strong>October to May</strong> is the season, and February to May the best time for wildlife, when the grass has been cut and the animals gather at the rivers. In the monsoon Chitwan moves its activities to the buffer-zone forests.");
    if (tags.has("janakpur") || tags.has("lumbini"))
      season.push("On the plains of the Terai, April to June is very hot; the cooler months from October to March are the most comfortable time for Lumbini and Janakpur.");
  }
  out.push({ heading: "Best Time to Go", paras: season });

  out.push({
    heading: "Before You Travel",
    paras:
      spec.kind === "jeep"
        ? [
            "Bring a copy of your passport and two passport photos for the permits, which we arrange before you set off. Carry enough Nepali rupees in cash for drinks, showers and souvenirs: there are ATMs in Pokhara, Kathmandu and the district headquarters, but they are unreliable in the mountains and cards are rarely accepted.",
            "Pack warm layers, a down jacket, a hat and gloves for the cold mornings and evenings, sunglasses and sunscreen, a scarf or mask for the dust, a head torch and any medicines you need, including something for travel sickness. Travel insurance covering helicopter evacuation is required.",
          ]
        : [
            `${tags.has("pia") ? "Check the visa arrangements for arriving at Pokhara before you travel." : "Most nationalities get a Nepal tourist visa on arrival at Kathmandu airport."} Bring US dollars in cash for the visa fee and a passport valid for at least six months. There are ATMs in Kathmandu and Pokhara, and cards are accepted at hotels and larger shops, but carry some Nepali rupees for small purchases and offerings.`,
            "At temples and monasteries, dress modestly with shoulders and knees covered, take your shoes off where asked, walk clockwise around stupas and ask before photographing people or rituals; photography is not allowed inside some shrines. Domestic flights and mountain roads depend on the weather, so keep your plans for the last day flexible.",
          ],
  });
  return out;
}

// ── Facts ───────────────────────────────────────────────────────────────────

function seasonLine(kind: Kind, tags: Set<Tag>) {
  if (tags.has("upperMustang") || tags.has("kaliGandaki")) return "March to November; Mustang stays mostly dry in the monsoon";
  if (tags.has("manang")) return "March to May and late September to November";
  if (tags.has("rara")) return "April to June and late September to November";
  if (tags.has("ghandruk")) return "All year; October to December for the clearest views";
  if (kind === "pilgrim") return "October to April";
  return tags.has("chitwan") || tags.has("bardiya") ? "October to May; the cities all year" : "All year; October to May is best";
}

function factsFor(spec: Spec, tags: Set<Tag>) {
  const n = spec.segs.length;
  const rows: [string, string][] = [
    ["Duration", `${n} days, ${n - 1} nights`],
    ["Route", spec.route],
    ["Start and End", spec.startEnd],
    ["Nights", nightsLine(spec.segs)],
    ["Transport", spec.kind === "jeep" ? "Private 4WD jeep with driver" + (flightsOf(spec.segs).length ? `, with flights ${words(flightsOf(spec.segs))}` : "") : `Private vehicle${flightsOf(spec.segs).length ? ` and domestic flights (${words(flightsOf(spec.segs))})` : ""}`],
    ["Meals", spec.kind === "jeep" ? "All meals on the road and in the mountain lodges" : mealsLine(spec.segs, spec.kind, tags).replace(/\.$/, "")],
  ];
  const high = Math.max(...spec.segs.flatMap((s) => [s.day.ends.elevation, ...(s.places ?? []).map((p) => p.elevation)]));
  if (high >= 2500) rows.push(["Highest Point", `${high.toLocaleString("en-US")} m`]);
  const permits: string[] = [];
  if (tags.has("acap")) permits.push("Annapurna Conservation Area");
  if (tags.has("upperMustang")) permits.push("Upper Mustang restricted area (US$50 a day)");
  if (tags.has("rara")) permits.push("Rara National Park");
  if (tags.has("chitwan")) permits.push("Chitwan National Park");
  if (tags.has("bardiya")) permits.push("Bardiya National Park");
  if (permits.length) rows.push(["Permits and Park Fees", `${words(permits)}, included`]);
  rows.push(["Group Size", `Private tour, up to ${spec.maxGroupSize ?? 20} people`]);
  rows.push(["Best Season", seasonLine(spec.kind, tags)]);
  return { heading: "Tour Facts", rows };
}

// ── Assembly ────────────────────────────────────────────────────────────────

/** Meta titles must fit in 70 characters. */
function metaTitle(title: string) {
  if (title.length <= 70) return title;
  const shorter = title.replace(" from Pokhara", "").replace(/with (\d) Day Hike/, "with $1-Day Hike");
  if (shorter.length <= 70) return shorter;
  return shorter.replace(/ with (\d)-Day Hike/, " + $1-Day Hike").slice(0, 70);
}

const BEST_TIME: Record<Kind, string> = { city: "Oct-May", pilgrim: "Oct-Apr", jeep: "Mar-Nov" };

export function build(spec: Spec): TourPackage {
  const slug = spec.slug ?? slugify(spec.title);
  const tags = new Set(spec.segs.flatMap((s) => s.tags));
  const n = spec.segs.length;
  const titlePlaces = [
    { name: spec.start.name, elevation: spec.start.elevation },
    ...spec.segs.flatMap((s) => [{ name: s.day.ends.name, elevation: s.day.ends.elevation }, ...(s.places ?? [])]),
  ].filter((p, i, all) => all.findIndex((q) => q.name === p.name) === i);

  const gallery: GalleryPhoto[] = [spec.hero, ...spec.gallery.filter((k) => k !== spec.hero)]
    .filter((k, i, all) => all.indexOf(k) === i)
    .map((k) => photo(k, spec.captions?.[k]));

  return {
    title: spec.title,
    slug,
    region: spec.region,
    difficulty: spec.difficulty ?? "easy",
    bestTime: spec.bestTime ?? BEST_TIME[spec.kind],
    fixedDepartureDay: spec.departure,
    maxGroupSize: spec.maxGroupSize ?? 20,
    heroImage: PH[spec.hero].id,
    start: spec.start,
    titlePlaces,
    pricing: pricing(spec.segs, spec.kind === "jeep"),
    days: spec.segs.map((s) => s.day),
    overview: spec.overview,
    highlights: spec.highlights ?? highlightsFor(tags),
    facts: factsFor(spec, tags),
    sections: sectionsFor(spec, tags),
    inclusions: inclusions(spec, tags),
    exclusions: exclusions(spec, tags),
    addons: addonsFor(tags, spec.kind, spec.addons),
    faqs: faqsFor(tags, spec.kind, spec.faqs),
    gallery,
    similar: spec.similar.filter((s) => s !== slug),
    sectionText: {
      itinerary: `${n} days, ${n - 1} nights: ${spec.route}, day by day, with where you stay each night.`,
      inEx:
        spec.kind === "jeep"
          ? "The private jeep and driver, a guide, lodges with all meals and the permits are included. Hotels before and after the tour, drinks, tips and insurance are not."
          : "Private transport, hotels, the meals listed, a licensed guide and the entry fees are included. International flights, the visa fee, other meals, drinks, tips and insurance are not.",
      gallery: `Photos from the places on the ${spec.title}.`,
      map: `The route of the ${spec.title}, with a marker for each night's stop. Tap a marker for the place and where you stay.`,
    },
    meta: {
      title: spec.meta.title ?? metaTitle(spec.title),
      description: spec.meta.description,
      keywords: spec.meta.keywords.join(", "),
      tags: spec.meta.tags.join(", "),
    },
  };
}
