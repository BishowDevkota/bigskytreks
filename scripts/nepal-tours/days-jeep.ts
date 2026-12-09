/**
 * Days of the jeep tours: Muktinath, Lower and Upper Mustang up the Kali
 * Gandaki, Manang up the Marsyangdi, Rara Lake on the Karnali Highway, and
 * Ghandruk in the Annapurna foothills.
 *
 * Every day is a private 4WD jeep with driver and a guide. Distances are
 * OSRM figures (see places.ts for the Jomsom gap), drive times realistic
 * ones for these roads, which are gravel or dirt for most of their length.
 *
 * Guthichaur (Gothichaur on most maps) is the high summer pasture east of
 * Jumla that the Rara and Guthichaur Tour on /trekking already visits; a
 * jeep road runs up the Tila Khola from Jumla, about an hour. Nepali news
 * (2022–2026) reports roads being built on from Guthichaur towards Maure
 * and the Dolpa border; the pages don't build those in.
 */
import type { PackageDay, Stop } from "../tour-packages/types";
import { at } from "./days-city";
import {
  BESISAHAR,
  BUTWAL,
  CHAME,
  FARE,
  FEE,
  GHANDRUK,
  GUTHICHAUR,
  JEEP_DAY,
  JEEP_GUIDE_DAY,
  JOMSOM,
  JUMLA,
  KAGBENI,
  KATHMANDU,
  LO_MANTHANG,
  MANANG,
  MANMA,
  MARPHA,
  POKHARA,
  RANIPAUWA,
  RARA,
  ROOM,
  SPOT,
  SURKHET,
  TATOPANI,
  VEH,
} from "./places";
import type { Seg, Tag } from "./types";

type Opts = { rate: number; room?: number; perPerson?: number; group?: number; places?: { name: string; elevation: number }[]; tags: Tag[] };

const STAY = {
  pokhara: "Hotel in Lakeside, Pokhara",
  kathmandu: "Hotel in Thamel, Kathmandu",
  tatopani: "Lodge in Tatopani",
  kagbeni: "Lodge in Kagbeni",
  marpha: "Lodge in Marpha",
  jomsom: "Lodge in Jomsom",
  ranipauwa: "Lodge in Ranipauwa, Muktinath",
  loManthang: "Lodge in Lo Manthang",
  chame: "Lodge in Chame",
  manang: "Lodge in Manang",
  besisahar: "Hotel in Besisahar",
  surkhet: "Hotel in Surkhet",
  butwal: "Hotel in Butwal",
  manma: "Simple hotel in Manma",
  rara: "Lodge at Rara Lake",
  jumla: "Hotel in Jumla",
  guthichaur: "Homestay or tented camp at Guthichaur",
  ghandruk: "Lodge or homestay in Ghandruk",
};

function jeep(title: string, ends: Stop, stay: string, paras: string[], o: Opts): Seg {
  return {
    day: { title, ends, stay, paras },
    places: o.places,
    cost: { jeep: { days: 1, rate: o.rate }, group: JEEP_GUIDE_DAY + (o.group ?? 0), room: o.room, perPerson: o.perPerson },
    tags: ["jeep", ...o.tags],
  };
}

/**
 * The same day as the last of a tour: no night, and the closing "Overnight
 * in X." becomes the end of the tour.
 */
export function finalDay(s: Seg): Seg {
  const paras = [...s.day.paras];
  const lastPara = paras.at(-1)!;
  const m = lastPara.match(/Overnight in ([^.]+)\.$/);
  if (!m) throw new Error(`finalDay: "${s.day.title}" does not end with "Overnight in …."`);
  paras[paras.length - 1] = lastPara.replace(/Overnight in [^.]+\.$/, `Your driver drops you at your hotel in ${m[1]}, where the tour ends.`);
  return { ...s, day: { ...s.day, stay: null, paras }, cost: { ...s.cost, room: undefined } };
}

const MUSTANG = JEEP_DAY.mustang;

// ── Kathmandu and Pokhara ───────────────────────────────────────────────────

export const ktmToPokharaJeep = (rate: number): Seg =>
  jeep(`Drive from ${at(KATHMANDU)} to ${at(POKHARA)} on the Prithvi Highway (200 km, 6–7 Hours)`, POKHARA, STAY.pokhara, [
    "Your driver and guide collect you from your hotel in Kathmandu after breakfast for the drive west on the <strong>Prithvi Highway</strong>. It climbs over the valley rim at Nagdhunga, drops into the gorge of the Trishuli River and follows it past rafting beaches and suspension bridges to Mugling, where the Trishuli meets the Marsyangdi. Lunch is at a riverside restaurant on the way.",
    "From Mugling the road follows the Marsyangdi and climbs gently through Dumre and Damauli into the Pokhara valley, with the Annapurnas and Machhapuchhre appearing ahead on a clear afternoon. The drive takes six to seven hours with stops, depending on the traffic.",
    "You check in to your hotel in Lakeside in the late afternoon, with time for a walk along Phewa Lake. Your guide goes through the plan for the mountain roads ahead and checks your permits and gear over dinner. Overnight in Pokhara.",
  ], { rate, room: ROOM.pokhara, tags: ["pokhara"] });

export const pokharaToKtmJeep = (rate: number): Seg =>
  finalDay(
    jeep(`Drive from ${at(POKHARA)} to ${at(KATHMANDU)} (200 km, 6–7 Hours)`, KATHMANDU, STAY.kathmandu, [
      "After breakfast in Lakeside you leave Pokhara on the <strong>Prithvi Highway</strong>, the main road east to the capital, through Damauli and Dumre and along the Marsyangdi and Trishuli rivers, with stops for tea and a riverside lunch on the way.",
      "The drive takes six to seven hours, depending on the traffic on the climb into the Kathmandu Valley over the rim at Nagdhunga. If you would rather fly, the 25-minute flight from Pokhara can replace the drive at extra cost; ask us when you book.",
      "You reach Kathmandu in the late afternoon. If you are flying home the same evening, we take you straight to the airport, but we recommend a night in Kathmandu before an international flight, in case the roads are slow. Overnight in Kathmandu.",
    ], { rate, tags: [] }),
  );

// ── The Kali Gandaki: Tatopani, Marpha, Kagbeni, Jomsom and Muktinath ────────

export const pokharaToTatopani = jeep(
  `Drive from ${at(POKHARA)} to ${at(TATOPANI)} – Hot Springs on the Kali Gandaki (105 km, 4–5 Hours)`,
  TATOPANI,
  STAY.tatopani,
  [
    "Your jeep, driver and guide collect you from your hotel after breakfast. The paved Baglung highway runs west over the ridge at Naudanda and down to Nayapul, the start of the Annapurna treks, then along the Modi and Kali Gandaki rivers past Kusma to <strong>Beni</strong>, the headquarters of Myagdi, where the Myagdi Khola joins the Kali Gandaki, about 80 km and three hours from Pokhara.",
    "At Beni the tarmac ends and the road turns north up the <strong>Kali Gandaki</strong>, the great river that cuts right through the Himalaya between Dhaulagiri and the Annapurnas. Your guide shows the Annapurna Conservation Area permit at the checkpoint, and an hour or so of gravel road along the river brings you to <strong>Tatopani</strong>, a village whose name means 'hot water'.",
    "The afternoon is for the <strong>hot springs</strong> beside the river, where natural pools fed by the springs are kept warm all year; a long soak here is the traditional reward for trekkers coming down from the Annapurna circuit. Tatopani is also known for its oranges and other citrus in the winter months. Overnight in Tatopani.",
  ],
  { rate: MUSTANG, room: ROOM.mountainLodge, perPerson: FEE.acap + 2, tags: ["kaliGandaki", "tatopani", "acap"] },
);

const GORGE =
  "North of Tatopani the road enters the deepest part of the <strong>Kali Gandaki gorge</strong>, between Dhaulagiri (8,167 m) on the west and Annapurna I (8,091 m) on the east, less than 40 km apart. You stop at the <strong>Rupse Chhahara</strong> waterfall, which drops straight down beside the road, and pass the Thakali and Magar villages of Dana and Ghasa, where the forest changes from subtropical to pine.";

const KALOPANI =
  "Beyond Ghasa the valley opens out at <strong>Lete and Kalopani</strong>, where the ice of Dhaulagiri, the Annapurnas and Nilgiri appears all around you, and the road runs up the wide gravel bed of the river past Larjung and <strong>Tukuche</strong>, an old salt-trading town of the Thakali with grand stone houses built on the trade with Tibet.";

export const tatopaniToKagbeni = jeep(
  `Drive from ${at(TATOPANI)} to ${at(KAGBENI)} via Kalopani, Marpha and Jomsom (60 km, 5–6 Hours)`,
  KAGBENI,
  STAY.kagbeni,
  [
    GORGE,
    `${KALOPANI} After lunch in <strong>Marpha</strong>, the whitewashed village of apples, you pass through <strong>Jomsom</strong>, Mustang's district headquarters, where the wind that funnels up the valley every afternoon begins to blow.`,
    "The last stretch follows the river north to <strong>Kagbeni</strong>, a medieval village of mud-brick houses and narrow tunnels at the meeting of the Kali Gandaki and the Jhong Khola, the gateway to the restricted kingdom of Upper Mustang. The red-walled Kag Chode monastery, founded in the fifteenth century, stands at the centre of the village, and the fields around it are green with barley in summer. Overnight in Kagbeni.",
  ],
  { rate: MUSTANG, room: ROOM.mountainLodge, tags: ["kaliGandaki", "kagbeni", "marpha"] },
);

const MUKTINATH_TEMPLE =
  "<strong>Muktinath</strong>, at 3,800 m, is sacred to Hindus as one of the most important temples of Vishnu, where pilgrims bathe under the <strong>108 water spouts</strong> that pour from bulls' heads around the temple and in its two holy pools, and to Buddhists as Chumig Gyatsa, the 'hundred springs', where Guru Rinpoche meditated on his way to Tibet. In the small Jwala Mai temple below it a natural flame burns above running water.";

export const kagbeniMuktinathMarpha = jeep(
  `Darshan at Muktinath (3,800 m) and Drive to ${at(MARPHA)} (40 km, 2–3 Hours)`,
  MARPHA,
  STAY.marpha,
  [
    "After an early breakfast the jeep climbs the side valley east of Kagbeni, about half an hour, to <strong>Ranipauwa</strong>, the village of lodges and pilgrim rest houses below the temple. From there it is a 15-minute walk up a stone path, or a pony ride, to the temple gate. Walk slowly: at this altitude anyone can be short of breath.",
    `${MUKTINATH_TEMPLE} Take as long as you like for your puja and darshan; your guide can arrange a priest. On the way down you pass the old village of Jharkot, with its fort and monastery above the valley.`,
    "In the afternoon you drive back down through Kagbeni and Jomsom to <strong>Marpha</strong>, 1,100 m lower, a village of whitewashed houses and flagstone lanes below a cliff monastery, with its apple orchards and the distillery that makes Mustang's famous apple brandy. Overnight in Marpha.",
  ],
  { rate: MUSTANG, room: ROOM.mountainLodge, places: [SPOT.muktinath], tags: ["muktinath", "marpha", "altitude"] },
);

export const marphaToPokhara = jeep(
  `Drive from ${at(MARPHA)} to ${at(POKHARA)} (145 km, 7–8 Hours)`,
  POKHARA,
  STAY.pokhara,
  [
    "A long day back down the valley, so breakfast is early. The road retraces the way you came, past Tukuche and Kalopani, with a last look at Dhaulagiri and Nilgiri, and down through the gorge past the Rupse waterfall to Tatopani, where there is time for a last soak in the hot springs if you would like one.",
    "Below Tatopani the gravel ends at Beni, and the paved highway carries you along the Kali Gandaki and over the ridge at Naudanda back to Pokhara, with stops for tea and lunch on the way. The drive takes seven to eight hours.",
    "You reach Lakeside in the late afternoon or early evening, in time for a hot shower and a lakeside dinner. Overnight in Pokhara.",
  ],
  { rate: MUSTANG, room: ROOM.pokhara, tags: ["kaliGandaki"] },
);

export const tatopaniToMarpha = jeep(
  `Drive from ${at(TATOPANI)} to ${at(MARPHA)} via Ghasa, Kalopani and Tukuche (40 km, 4–5 Hours)`,
  MARPHA,
  STAY.marpha,
  [
    GORGE,
    `${KALOPANI} You stop in Tukuche to see one of its old merchant houses and the monastery, and for lunch.`,
    "By early afternoon you reach <strong>Marpha</strong>, a village of whitewashed houses and flagstone lanes stacked below a cliff, with a monastery on the rock above. Walk up to the monastery, through the lanes where the houses keep their firewood stacked on the flat roofs against the winter, and out to the apple orchards and the distillery that makes Mustang's famous apple brandy. Overnight in Marpha.",
  ],
  { rate: MUSTANG, room: ROOM.mountainLodge, tags: ["kaliGandaki", "marpha"] },
);

export const marphaToKagbeni = jeep(
  `Jomsom, Thini and ${at(SPOT.dhumba)} and Drive to ${at(KAGBENI)} (20 km, 1 Hour)`,
  KAGBENI,
  STAY.kagbeni,
  [
    "A short morning's drive brings you to <strong>Jomsom</strong>, Mustang's district headquarters, where the Mustang Eco Museum tells the story of the region's people, plants and traditional medicine. Across the river, the old village of <strong>Thini</strong> sits on a terrace above the valley, one of the oldest settlements in Mustang.",
    "A short walk beyond Thini brings you to <strong>Dhumba Lake</strong>, a small, sacred lake of green-blue water beneath the snows of Nilgiri, with a monastery on the hill above it and prayer flags along the shore. It is a peaceful place to sit, out of the wind, before lunch back in Jomsom.",
    "In the afternoon you drive on up the river to <strong>Kagbeni</strong>, a medieval village of mud-brick houses and narrow tunnels at the meeting of the Kali Gandaki and the Jhong Khola. Walk through its lanes to the fifteenth-century Kag Chode monastery and to the northern edge of the village, where the restricted area of Upper Mustang begins. Overnight in Kagbeni.",
  ],
  { rate: MUSTANG, room: ROOM.mountainLodge, places: [SPOT.dhumba], tags: ["kaliGandaki", "kagbeni"] },
);

export const kagbeniMuktinathJomsom = jeep(
  `Darshan at Muktinath (3,800 m), Jharkot and Drive to ${at(JOMSOM)} (30 km, 2–3 Hours)`,
  JOMSOM,
  STAY.jomsom,
  [
    "After an early breakfast the jeep climbs the side valley east of Kagbeni, about half an hour, to <strong>Ranipauwa</strong>, the village of lodges and pilgrim rest houses below the temple, and a 15-minute walk up a stone path, or a pony ride, brings you to the temple gate. Walk slowly at this altitude.",
    `${MUKTINATH_TEMPLE} Take as long as you like at the temple; your guide can arrange a priest for a puja.`,
    "On the way down you stop at <strong>Jharkot</strong>, an old village of mud-brick houses around a ruined fort and a Sakya monastery, with a small centre of traditional Tibetan medicine. Then back down through Kagbeni to <strong>Jomsom</strong> for the night, with the afternoon free to wander its bazaar. Overnight in Jomsom.",
  ],
  { rate: MUSTANG, room: ROOM.jomsom, places: [SPOT.muktinath], tags: ["muktinath", "altitude"] },
);

export const jomsomToPokhara = jeep(
  `Drive from ${at(JOMSOM)} to ${at(POKHARA)} (155 km, 8–9 Hours)`,
  POKHARA,
  STAY.pokhara,
  [
    "A long day back down the valley, so breakfast is early, before the wind gets up. The road runs south past Marpha, Tukuche and Kalopani, with a last look at Dhaulagiri and Nilgiri, and down through the gorge past the Rupse waterfall to Tatopani, where there is time for a soak in the hot springs if you would like one.",
    "Below Tatopani the gravel ends at Beni, and the paved highway carries you along the Kali Gandaki and over the ridge at Naudanda back to Pokhara, with stops for tea and lunch on the way. If you would rather fly, the 20-minute morning flight from Jomsom to Pokhara can replace the drive; see the add-ons.",
    "You reach Lakeside in the late afternoon or early evening, in time for a hot shower and a lakeside dinner. Overnight in Pokhara.",
  ],
  { rate: MUSTANG, room: ROOM.pokhara, tags: ["kaliGandaki"] },
);

// ── Upper Mustang ───────────────────────────────────────────────────────────

const UM_DAY = FEE.upperMustangDay;

export const kagbeniToLoManthang = jeep(
  `Drive from ${at(KAGBENI)} to ${at(LO_MANTHANG)} into Upper Mustang (85 km, 6–7 Hours)`,
  LO_MANTHANG,
  STAY.loManthang,
  [
    "At the northern edge of Kagbeni your guide shows your <strong>Upper Mustang restricted area permits</strong> at the checkpoint, and you enter the old kingdom of Lo, a high, dry land in the rain shadow of the Himalaya that was closed to foreigners until 1992. The road follows the Kali Gandaki north past <strong>Tangbe</strong>, a whitewashed village among apple orchards, and <strong>Chhusang</strong>, where the cliffs across the river are honeycombed with ancient cave dwellings.",
    "Beyond <strong>Chele</strong> the road climbs away from the river over a series of passes, through a landscape of red, ochre and grey cliffs, to Syangboche and <strong>Ghami</strong>, a large village of whitewashed houses beside the longest mani wall in Nepal. You stop for lunch on the way and at the passes, where the chortens and prayer flags look out over the whole valley.",
    "From the last pass you see the walls of <strong>Lo Manthang</strong> on the plain below, the capital of the kingdom, with its palace and fifteenth-century monasteries. You arrive in the afternoon, at 3,840 m: take it easy for the rest of the day, drink plenty and walk slowly. Overnight in Lo Manthang.",
  ],
  { rate: MUSTANG, room: ROOM.loManthang, perPerson: UM_DAY, tags: ["upperMustang", "altitude"] },
);

export const loManthangExplore = jeep(
  "Explore Lo Manthang – Royal Palace, Jampa and Thubchen Monasteries and the Chhoser Caves",
  LO_MANTHANG,
  STAY.loManthang,
  [
    "A full day in and around the walled city. In the morning your guide takes you through its narrow lanes to the <strong>Jampa Lhakhang</strong>, a fifteenth-century temple whose murals of mandalas, among the finest in the Himalaya, have been carefully restored, and the great assembly hall of <strong>Thubchen Gompa</strong>. You pass the four-storey <strong>royal palace</strong>, home of the kings of Lo until the monarchy was abolished in 2008, and the Chhoede monastery, with its school for young monks.",
    "After lunch the jeep takes you north up the valley to <strong>Chhoser</strong>, where the <strong>Jhong cave</strong>, a warren of rooms dug into a cliff on several levels and linked by ladders and tunnels, shows how people once lived in the cliffs of Mustang. Nearby, the monasteries of <strong>Nyiphu and Garphu</strong> cling to the rock face above the river.",
    "Back in Lo Manthang in the late afternoon, walk along the top of the city wall at sunset or visit the small museum of traditional Tibetan medicine. Two nights at this altitude are good for acclimatisation before the drive back. Overnight in Lo Manthang.",
  ],
  { rate: MUSTANG, room: ROOM.loManthang, perPerson: UM_DAY, tags: ["upperMustang"] },
);

export const loManthangToRanipauwa = jeep(
  `Drive from ${at(LO_MANTHANG)} to Muktinath (3,800 m) – Overnight in ${at(RANIPAUWA)} (85 km, 6–7 Hours)`,
  RANIPAUWA,
  STAY.ranipauwa,
  [
    "After breakfast you leave Lo Manthang and drive back south over the passes, past Ghami and Chele, with a last look at the cave-riddled cliffs of the Kali Gandaki, and out of the restricted area. Your guide hands in your permits at the checkpoint on the way out.",
    "From the valley floor the jeep climbs east into the side valley of <strong>Muktinath</strong>, past the old village of Jharkot, to Ranipauwa, the village of lodges and pilgrim rest houses below the temple. After lunch and a rest, you walk up to the temple, about 15 minutes, in the soft light of the late afternoon.",
    `${MUKTINATH_TEMPLE} Overnight in Ranipauwa.`,
  ],
  { rate: MUSTANG, room: ROOM.mountainLodge, perPerson: UM_DAY, places: [SPOT.muktinath], tags: ["upperMustang", "muktinath", "altitude"] },
);

export const ranipauwaToTatopani = jeep(
  `Dawn at Muktinath and Drive to ${at(TATOPANI)} (70 km, 5–6 Hours)`,
  TATOPANI,
  STAY.tatopani,
  [
    "Pilgrims bathe under the water spouts of Muktinath at dawn, and if you would like to return to the temple before breakfast, it is a short walk up from the lodge. Then you drive down through Kagbeni and Jomsom, where the wind does not usually rise until late morning, and on down the wide gravel bed of the Kali Gandaki.",
    "South of Jomsom you pass back through <strong>Marpha</strong> and <strong>Tukuche</strong>, the old salt-trading town of the Thakali, and Larjung, with the icefalls of Dhaulagiri hanging above the valley, to Kalopani and Lete, where you stop for lunch with Annapurna I and Nilgiri across the river.",
    "Below Ghasa the road drops through the deepest part of the gorge, past the Rupse waterfall, to <strong>Tatopani</strong>, and the afternoon ends with a long soak in the hot springs beside the river, 2,500 m below Muktinath. Overnight in Tatopani.",
  ],
  { rate: MUSTANG, room: ROOM.mountainLodge, tags: ["kaliGandaki", "tatopani"] },
);

export const tatopaniToPokhara = jeep(
  `Drive from ${at(TATOPANI)} to ${at(POKHARA)} (105 km, 4–5 Hours)`,
  POKHARA,
  STAY.pokhara,
  [
    "A relaxed morning, with time for an early dip in the hot springs before breakfast. Then the jeep runs down the Kali Gandaki, about an hour on gravel, to <strong>Beni</strong>, where the paved highway begins, and on along the river past Kusma, with its long suspension bridges and the bungee jump over the gorge.",
    "From Nayapul the road climbs over the ridge at Naudanda, with a last view of the Annapurnas and Machhapuchhre on a clear day, and drops into the Pokhara valley. The drive takes four to five hours with a stop for lunch.",
    "You reach Lakeside in the early afternoon, with time to walk by Phewa Lake or take a boat out on the water. Overnight in Pokhara.",
  ],
  { rate: MUSTANG, room: ROOM.pokhara, tags: ["kaliGandaki"] },
);

// ── Manang ──────────────────────────────────────────────────────────────────

const MARSYANGDI =
  "Above <strong>Besisahar</strong> the tarmac ends and the road climbs the gorge of the <strong>Marsyangdi</strong>, the route of the Annapurna Circuit, past Bhulbhule, where your guide shows the Annapurna Conservation Area permit, and the villages of Syange and Jagat, with waterfalls pouring down the cliffs. At <strong>Tal</strong> the gorge opens into a flat valley floor with a great waterfall behind the village, and beyond <strong>Dharapani</strong> the road turns west into Manang district through forests of pine and fir.";

export const pokharaToChame = jeep(
  `Drive from ${at(POKHARA)} to ${at(CHAME)} up the Marsyangdi Valley (145 km, 8–9 Hours)`,
  CHAME,
  STAY.chame,
  [
    "An early start, at about 6:30 am, for a long day. Your jeep, driver and guide take you east on the Prithvi Highway to Dumre and then north up the Marsyangdi valley to Besisahar, Lamjung's district headquarters, about three hours from Pokhara, where you stop for tea.",
    MARSYANGDI,
    "You reach <strong>Chame</strong>, the district headquarters of Manang, in the late afternoon, with Lamjung Himal and Annapurna II rising above the town. There are small hot springs by the river below the village, and the lodges are warm and friendly. Overnight in Chame.",
  ],
  { rate: MUSTANG, room: ROOM.mountainLodge, perPerson: FEE.acap + 2, tags: ["manang", "acap"] },
);

export const ktmToBesisahar = jeep(
  `Drive from ${at(KATHMANDU)} to ${at(BESISAHAR)} (175 km, 6–7 Hours)`,
  BESISAHAR,
  STAY.besisahar,
  [
    "Your driver and guide collect you from your hotel after breakfast for the drive west on the <strong>Prithvi Highway</strong>, over the valley rim at Nagdhunga and down the gorge of the Trishuli River past rafting beaches and suspension bridges to Mugling, where you stop for lunch.",
    "From Mugling the highway follows the Marsyangdi west to <strong>Dumre</strong>, where you turn north up the Marsyangdi valley on the road to Manang, through rice terraces and the villages of Lamjung, with the snows of Lamjung Himal and Manaslu ahead on a clear day.",
    "<strong>Besisahar</strong>, Lamjung's district headquarters, is the traditional start of the Annapurna Circuit and the end of the paved road. You check in to your hotel in the afternoon and walk through its bazaar. Overnight in Besisahar.",
  ],
  { rate: MUSTANG, room: ROOM.karnali, tags: ["manang"] },
);

export const besisaharToChame = jeep(
  `Drive from ${at(BESISAHAR)} to ${at(CHAME)} (60 km, 5–6 Hours)`,
  CHAME,
  STAY.chame,
  [
    MARSYANGDI,
    "The road is narrow and rough in places, cut into the cliffs above the river, and the drive takes five to six hours with stops for tea and lunch on the way; your driver knows every bend. Look out for the long suspension bridges of the trekking trail on the other side of the river.",
    "You reach <strong>Chame</strong>, the district headquarters of Manang, in the afternoon, with Lamjung Himal and Annapurna II rising above the town. There are small hot springs by the river below the village. Overnight in Chame.",
  ],
  { rate: MUSTANG, room: ROOM.mountainLodge, perPerson: FEE.acap + 2, tags: ["manang", "acap"] },
);

export const chameToManang = jeep(
  `Drive from ${at(CHAME)} to ${at(MANANG)} via Pisang and Braga (30 km, 2–3 Hours)`,
  MANANG,
  STAY.manang,
  [
    "A short drive today, which helps you adjust to the altitude. Above Chame the road passes the apple orchards of <strong>Bhratang</strong> and runs beneath <strong>Paungda Danda</strong>, a vast curved slab of rock that rises 1,500 m above the river, before the valley opens out at <strong>Pisang</strong>, with Annapurna II towering to the south.",
    "From here the land changes: the forest thins, and the upper Marsyangdi becomes a wide, dry valley of stone villages, fields of barley and buckwheat and herds of yaks, with the Annapurnas, Gangapurna and Tilicho Peak along its southern wall. You stop at <strong>Braga</strong>, whose old monastery stands on a cliff above the village, before the short last stretch to Manang.",
    "<strong>Manang</strong> is a village of flat-roofed stone houses at 3,540 m, facing the glacier of Gangapurna across the valley. In the afternoon take a gentle walk up the hill behind the village and back, then rest; walk slowly, drink plenty and tell your guide if you feel unwell. Overnight in Manang.",
  ],
  { rate: MUSTANG, room: ROOM.mountainLodge, tags: ["manang", "altitude"] },
);

export const manangExplore = jeep(
  "Explore Manang – Gangapurna Lake, Praken Gompa and the Himalayan Rescue Association Talk",
  MANANG,
  STAY.manang,
  [
    "A day in Manang to enjoy the valley and acclimatise. In the morning walk with your guide to the viewpoint above <strong>Gangapurna Lake</strong>, the turquoise lake at the foot of the Gangapurna glacier, about an hour there and back, with the icefalls of Gangapurna and Annapurna III hanging above you.",
    "Then climb the hillside above the village to <strong>Praken Gompa</strong>, a small monastery in the cliff about 300 m above Manang, where travellers on the circuit traditionally stop for a blessing, and walk back through the old lanes and the prayer wheels of the village. Fitter travellers can instead hike part of the way to Ice Lake (Kicho Tal) with the guide.",
    "In the trekking seasons the <strong>Himalayan Rescue Association</strong> clinic in Manang gives a free afternoon talk on altitude sickness, well worth attending. The evening is free in the lodge, with the last light on the Annapurnas. Overnight in Manang.",
  ],
  { rate: MUSTANG / 2, room: ROOM.mountainLodge, tags: ["manang"] },
);

export const manangToBesisahar = jeep(
  `Drive from ${at(MANANG)} to ${at(BESISAHAR)} (90 km, 6–7 Hours)`,
  BESISAHAR,
  STAY.besisahar,
  [
    "After a last look at the Annapurnas in the morning light you start the long drive down the valley, past Braga, Pisang and the great rock of Paungda Danda, and down through the pine forest to Chame, where you stop for tea.",
    "Below Chame the road drops steadily through Dharapani, Tal and the waterfalls of the Marsyangdi gorge, a descent of almost 3,000 m in a single day, with lunch on the way. Your driver takes it slowly on the narrow sections cut into the cliffs.",
    "You reach <strong>Besisahar</strong>, Lamjung's district headquarters, in the late afternoon, back among rice terraces and banana trees after the high desert of Manang. Overnight in Besisahar.",
  ],
  { rate: MUSTANG, room: ROOM.karnali, tags: ["manang"] },
);

export const besisaharToPokhara = jeep(
  `Drive from ${at(BESISAHAR)} to ${at(POKHARA)} (85 km, 3 Hours)`,
  POKHARA,
  STAY.pokhara,
  [
    "A relaxed morning and an easy drive. The road runs south down the Marsyangdi valley through the farmland of Lamjung to Dumre on the Prithvi Highway, where you turn west through Damauli, at the meeting of the Madi and Seti rivers, into the Pokhara valley.",
    "On a clear day Machhapuchhre and the Annapurnas rise ahead of you as you come into the valley, the other side of the mountains you have just driven round. The drive takes about three hours with a stop for tea.",
    "You reach Lakeside around lunchtime, with the afternoon free for a boat on Phewa Lake or a walk along the shore. Overnight in Pokhara.",
  ],
  { rate: MUSTANG, room: ROOM.pokhara, tags: [] },
);

export const besisaharToKathmandu = jeep(
  `Drive from ${at(BESISAHAR)} to ${at(KATHMANDU)} (175 km, 6–7 Hours)`,
  KATHMANDU,
  STAY.kathmandu,
  [
    "After breakfast you drive south down the Marsyangdi valley through the farmland of Lamjung to Dumre on the Prithvi Highway, where you turn east along the Marsyangdi and Trishuli rivers towards Kathmandu.",
    "Lunch is at a riverside restaurant near Mugling or Kurintar, and the drive continues up the Trishuli gorge and over the rim of the valley at Nagdhunga. It takes six to seven hours, depending on the traffic coming into the city.",
    "You reach Kathmandu in the late afternoon. We recommend a night in Kathmandu before an international flight, as the roads can be slow. Overnight in Kathmandu.",
  ],
  { rate: MUSTANG, room: ROOM.kathmandu, tags: [] },
);

// ── Rara Lake and the Karnali ───────────────────────────────────────────────

const KARNALI = JEEP_DAY.karnali;

export const flyNepalgunjToSurkhet = jeep(
  `Fly from Kathmandu to Nepalgunj and Drive to ${at(SURKHET)} (105 km, 3 Hours)`,
  SURKHET,
  STAY.surkhet,
  [
    "Your driver takes you from your hotel to the domestic terminal for the morning flight west to <strong>Nepalgunj</strong>, about an hour, with the Himalaya on the right-hand side of the plane. Nepalgunj is a hot, busy border town on the plains a few kilometres from India and the hub for Nepal's far west; in December and January, fog on the plains can hold flights for an hour or two.",
    "Your jeep, driver and guide meet you at the airport for the drive north to Surkhet, about three hours: east on the highway to Kohalpur, then north over the forested Churia hills and down into the broad valley of <strong>Surkhet</strong>, whose town, Birendranagar, is the capital of Karnali Province and the start of the Karnali Highway.",
    "In the afternoon you visit <strong>Kakrebihar</strong>, the ruins of a stone temple from the time of the Khasa Malla kings on a forested hill above the town, and Bulbule, the springs and pond in the town centre. Overnight in Surkhet.",
  ],
  { rate: KARNALI, room: ROOM.karnali, perPerson: FARE.ktmNepalgunj, group: 0, tags: ["karnali", "flyNepalgunj"] },
);

export const pokharaToButwal = jeep(
  `Drive from ${at(POKHARA)} to ${at(BUTWAL)} on the Siddhartha Highway (160 km, 5–6 Hours)`,
  BUTWAL,
  STAY.butwal,
  [
    "Your jeep, driver and guide collect you from your hotel after breakfast for the drive south on the <strong>Siddhartha Highway</strong>, which winds through the hills of Syangja, crosses the Kali Gandaki at Ramdi and climbs past the old hill town of <strong>Tansen</strong>, once the capital of the kingdom of Palpa, where you stop for lunch.",
    "Below Tansen the road drops through forest to <strong>Butwal</strong>, where the hills end abruptly against the flat plains of the Terai. It is a short day by the standards of this trip, and the next two are long, so the afternoon is free to rest.",
    "If you would like to, your guide can take you to <strong>Lumbini</strong>, the birthplace of the Buddha, about an hour away, to see the Maya Devi Temple in the late afternoon (entry and the extra driving are an add-on). Overnight in Butwal.",
  ],
  { rate: KARNALI, room: ROOM.karnali, tags: ["karnali"] },
);

export const butwalToSurkhet = jeep(
  `Drive from ${at(BUTWAL)} to ${at(SURKHET)} (325 km, 8–9 Hours)`,
  SURKHET,
  STAY.surkhet,
  [
    "A long day across the western Terai, so you leave early. The <strong>East–West Highway</strong> runs along the foot of the Churia hills through stretches of sal forest and farmland, past Lamahi, the turn-off for the Dang valley, to Kohalpur, where the road to Nepalgunj branches south.",
    "At Kohalpur you turn north over the forested hills into the broad valley of <strong>Surkhet</strong>, whose town, Birendranagar, is the capital of Karnali Province and the start of the Karnali Highway into the mountains. There are stops for tea and lunch on the way.",
    "You reach Surkhet in the late afternoon. Your guide goes through the plan for the mountain roads ahead over dinner and makes sure you have warm clothes to hand, as Rara is cold at night for most of the year. Overnight in Surkhet.",
  ],
  { rate: KARNALI, room: ROOM.karnali, tags: ["karnali"] },
);

const KARNALI_HIGHWAY =
  "The <strong>Karnali Highway</strong> climbs north out of the Surkhet valley over forested ridges and drops to the <strong>Karnali</strong>, Nepal's longest river, which it follows upstream through a deep, wild gorge of terraced villages clinging to the slopes, with stops for tea in the roadside bazaars.";

export const surkhetToManma = jeep(
  `Drive from ${at(SURKHET)} to ${at(MANMA)} on the Karnali Highway (145 km, 6–7 Hours)`,
  MANMA,
  STAY.manma,
  [
    `After breakfast you set off into the hills of Karnali, one of the most remote parts of Nepal. ${KARNALI_HIGHWAY}`,
    "The road is paved in parts and rough in others, and landslides are common after rain, so the drive can take longer than planned; your driver and guide know the road and keep an eye on its condition. Lunch is in a roadside bazaar on the way.",
    "<strong>Manma</strong>, the small headquarters of Kalikot district, sits on a ridge above the Karnali gorge. Hotels here are simple, with shared or basic private bathrooms, but the food is hearty and the welcome warm. Overnight in Manma.",
  ],
  { rate: KARNALI, room: ROOM.karnali, tags: ["karnali"] },
);

const TO_RARA =
  "At <strong>Nagma</strong>, where the road to Jumla branches east, you turn north and climb through pine forest over the <strong>Ghurchi Lagna</strong> pass, hung with prayer flags, with views of the snow peaks of Mugu and Humla on a clear day, then drop to Gamgadhi, the small headquarters of Mugu district, and on into <strong>Rara National Park</strong>.";

const RARA_ARRIVAL =
  "<strong>Rara Lake</strong>, at 2,990 m, is the largest lake in Nepal, a sheet of deep blue water more than 10 km round, ringed by forests of pine, spruce and juniper and backed by snow peaks. Your guide pays the park entry fee at the gate, and the road ends near the lodges on the shore. Watch the evening light on the water and dress warmly: nights here are cold for most of the year. Overnight at Rara Lake.";

export const manmaToRara = jeep(
  `Drive from ${at(MANMA)} to ${at(RARA)} via Nagma and Gamgadhi (140 km, 7–8 Hours)`,
  RARA,
  STAY.rara,
  [
    "An early start for the last and highest stretch of road. From Manma the highway follows the Karnali upstream and then the Tila river up to Nagma, about an hour and a half, through some of the wildest country on the route.",
    TO_RARA,
    RARA_ARRIVAL,
  ],
  { rate: KARNALI, room: ROOM.karnali, perPerson: FEE.rara, tags: ["rara", "karnali"] },
);

export const raraExplore = jeep(
  `Explore Rara Lake – Sunrise from ${at(SPOT.murmaTop)} and a Boat on the Lake`,
  RARA,
  STAY.rara,
  [
    "Before dawn you set off with your guide for <strong>Murma Top</strong>, a ridge above the north-western shore of the lake, going part of the way by jeep when the track allows and climbing the rest on foot through the forest, to watch the sun rise over the lake and light up the snow peaks of Kanjiroba, Saipal and the ranges of Mugu and Humla. It is one of the great viewpoints of western Nepal. Walk slowly, as you are close to 3,700 m.",
    "After breakfast back at the lodge, walk part of the trail around the lakeshore through the pine forest with your guide, look out for the water birds that stop here on their migrations in spring and autumn, and keep an eye on the forest for red pandas, musk deer and Himalayan black bears, which live in the park but are rarely seen. In the afternoon you can take a <strong>boat out on the lake</strong>.",
    "The evening is quiet: Rara is one of the least visited parks in Nepal, and on most days you share the lake with a handful of Nepali visitors and park staff. Overnight at Rara Lake.",
  ],
  { rate: KARNALI / 2, room: ROOM.karnali, perPerson: 8, places: [SPOT.murmaTop], tags: ["rara"] },
);

export const raraToJumla = jeep(
  `Drive from ${at(RARA)} to ${at(JUMLA)} (125 km, 6–7 Hours)`,
  JUMLA,
  STAY.jumla,
  [
    "After a last look at the lake you drive back out of the national park, through Gamgadhi and over the Ghurchi Lagna pass, and down through the pine forest to Nagma, where you stop for lunch.",
    "From Nagma the road runs east up the valley of the Tila river, among villages, terraced fields and apple orchards, to <strong>Jumla</strong>, the old capital of the Khasa Malla kingdom, which ruled much of western Nepal and western Tibet in the twelfth to fourteenth centuries.",
    "In the late afternoon your guide takes you to the <strong>Chandannath temple</strong> and the Bhairab temple in the centre of town and through the bazaar, where you can taste Jumla's apples and its famous red rice, grown at a higher altitude than almost any other rice in the world. Overnight in Jumla.",
  ],
  { rate: KARNALI, room: ROOM.karnali, tags: ["jumla", "karnali"] },
);

export const jumlaToSurkhet = jeep(
  `Drive from ${at(JUMLA)} to ${at(SURKHET)} on the Karnali Highway (225 km, 9–10 Hours)`,
  SURKHET,
  STAY.surkhet,
  [
    "The longest day of the trip, so you leave Jumla at first light with a packed breakfast. The road runs back down the Tila river to Nagma and on down the Karnali Highway through Manma and the deep gorge of the Karnali river.",
    "There are stops for tea and lunch in the roadside bazaars, and your driver takes it slowly on the rough sections; if a landslide blocks the road, your guide changes the plan and the night's stop. The road climbs out of the gorge over the last forested ridges and drops into the Surkhet valley in the evening.",
    "Back in the warmth of the valley, at 710 m, you check in to your hotel for a hot shower and dinner. Overnight in Surkhet.",
  ],
  { rate: KARNALI, room: ROOM.karnali, tags: ["karnali"] },
);

export const surkhetToKathmandu = finalDay(
  jeep(`Drive from Surkhet to Nepalgunj and Fly to ${at(KATHMANDU)}`, KATHMANDU, STAY.kathmandu, [
    "After breakfast you drive south over the Churia hills to Kohalpur and on to <strong>Nepalgunj</strong>, about three hours, where you say goodbye to your driver at the airport. If there is time before the flight, your guide can take you to the Bageshwari temple in the old town.",
    "The flight to Kathmandu takes about an hour; sit on the left-hand side for the Himalaya. Domestic flights from the plains are often delayed by winter fog or monsoon cloud, so we recommend a night in Kathmandu before your international flight home.",
    "Your driver meets you at the domestic terminal in Kathmandu. Overnight in Kathmandu.",
  ], { rate: KARNALI, perPerson: FARE.ktmNepalgunj, tags: ["flyNepalgunj"] }),
);

export const surkhetToButwal = jeep(
  `Drive from ${at(SURKHET)} to ${at(BUTWAL)} (325 km, 8–9 Hours)`,
  BUTWAL,
  STAY.butwal,
  [
    "After breakfast you drive south over the forested Churia hills to Kohalpur on the East–West Highway and turn east along the foot of the hills, through the farmland and forests of Banke and Dang, past Lamahi, with stops for tea and lunch on the way.",
    "It is a long but easy day on good roads after the mountains, and the change from the cold of Rara to the warm plains is complete; take a light layer to hand for the evening.",
    "You reach <strong>Butwal</strong>, where the Siddhartha Highway climbs back into the hills, in the late afternoon. Overnight in Butwal.",
  ],
  { rate: KARNALI, room: ROOM.karnali, tags: ["karnali"] },
);

export const butwalToPokhara = finalDay(
  jeep(`Drive from ${at(BUTWAL)} to ${at(POKHARA)} (160 km, 5–6 Hours)`, POKHARA, STAY.pokhara, [
    "A relaxed morning before the drive back north on the <strong>Siddhartha Highway</strong>, which climbs from the plains through forest to Tansen and on through the hills of Syangja, with the Annapurnas appearing ahead on a clear day.",
    "You stop for lunch in Tansen or on the road, and the drive takes five to six hours with stops.",
    "You reach Pokhara in the afternoon, with time for a walk along Phewa Lake after more than a week on the roads of the far west. Overnight in Pokhara.",
  ], { rate: KARNALI, tags: [] }),
);

export const surkhetToJumla = jeep(
  `Drive from ${at(SURKHET)} to ${at(JUMLA)} on the Karnali Highway (225 km, 9–10 Hours)`,
  JUMLA,
  STAY.jumla,
  [
    `The longest day of the trip, so you leave at first light with a packed breakfast. ${KARNALI_HIGHWAY}`,
    "Beyond Manma the road leaves the Karnali at Nagma and runs east up the valley of the Tila river, among terraced fields and apple orchards. The road is rough in places and landslides are common after rain; your driver and guide keep an eye on its condition and change the plan if they need to.",
    "You reach <strong>Jumla</strong>, the old capital of the Khasa Malla kingdom, at 2,370 m, in the evening. Dress warmly: after the heat of the plains, Jumla is cool at night for most of the year. Overnight in Jumla.",
  ],
  { rate: KARNALI, room: ROOM.karnali, tags: ["jumla", "karnali"] },
);

export const jumlaToGuthichaur = jeep(
  `Chandannath Temple in Jumla and Drive to ${at(GUTHICHAUR)} (20 km, 1 Hour)`,
  GUTHICHAUR,
  STAY.guthichaur,
  [
    "A slow morning in <strong>Jumla</strong>. Your guide takes you to the <strong>Chandannath temple</strong> and the Bhairab temple in the centre of town, and through the bazaar, where you can taste Jumla's apples and its famous red rice, grown higher than almost any other rice in the world.",
    "After lunch a short drive east up the valley of the Tila Khola brings you onto the high meadows of <strong>Guthichaur</strong>, spelled Gothichaur on most maps, a wide, rolling grassland ringed by pine forest. It is one of the great summer pastures of Jumla, where shepherds bring their flocks of sheep and goats each year, and in July and August it is busy with their camps.",
    "In the afternoon you walk the meadows and the forest edge with your guide and visit the herders' camps and the small temple. Accommodation is simple: a village homestay or a tented camp, depending on the season. Overnight at Guthichaur.",
  ],
  { rate: KARNALI / 2, room: ROOM.karnali, tags: ["guthichaur", "jumla"] },
);

export const guthichaurToRara = jeep(
  `Drive from ${at(GUTHICHAUR)} to ${at(RARA)} via Jumla and Nagma (140 km, 7–8 Hours)`,
  RARA,
  STAY.rara,
  [
    "After breakfast on the meadow you drive back down the Tila Khola through Jumla and on down the valley of the Tila river to Nagma, about two and a half hours, where you stop for tea.",
    TO_RARA,
    RARA_ARRIVAL,
  ],
  { rate: KARNALI, room: ROOM.karnali, perPerson: FEE.rara, tags: ["rara", "karnali"] },
);

export const raraToManma = jeep(
  `Drive from ${at(RARA)} to ${at(MANMA)} (140 km, 7–8 Hours)`,
  MANMA,
  STAY.manma,
  [
    "After a last look at the lake in the morning light you drive back out of the national park, through Gamgadhi and over the Ghurchi Lagna pass, and down through the pine forest to Nagma, where you stop for lunch.",
    "From Nagma the Karnali Highway runs south down the Tila river and the deep gorge of the Karnali, among terraced villages clinging to the slopes. The road is rough in places, and your driver takes it slowly.",
    "You reach <strong>Manma</strong>, the small headquarters of Kalikot district, on its ridge above the gorge, in the late afternoon. Overnight in Manma.",
  ],
  { rate: KARNALI, room: ROOM.karnali, tags: ["karnali"] },
);

export const manmaToSurkhet = jeep(
  `Drive from ${at(MANMA)} to ${at(SURKHET)} (145 km, 6–7 Hours)`,
  SURKHET,
  STAY.surkhet,
  [
    "After breakfast you continue down the Karnali Highway along the gorge of the Karnali, Nepal's longest river, with stops for tea in the roadside bazaars and lunch on the way.",
    "The road leaves the river and climbs over the last forested ridges before dropping into the broad, warm valley of <strong>Surkhet</strong>, the capital of Karnali Province.",
    "You reach Surkhet in the afternoon, back in the warmth of the valley at 710 m, with time for a hot shower and a walk to Bulbule, the springs and pond in the town centre, where families come in the evening. Your guide checks the plan for the journey home over dinner. Overnight in Surkhet.",
  ],
  { rate: KARNALI, room: ROOM.karnali, tags: ["karnali"] },
);

// ── Ghandruk ────────────────────────────────────────────────────────────────

const GHANDRUK_RATE = JEEP_DAY.ghandruk;

export const pokharaToGhandruk = jeep(
  `Drive from ${at(POKHARA)} to ${at(GHANDRUK)} via Nayapul (60 km, 2–3 Hours)`,
  GHANDRUK,
  STAY.ghandruk,
  [
    "Your jeep, driver and guide collect you from your hotel after breakfast. The Baglung highway runs west over the ridge at Naudanda, with views of the Annapurnas, and down to <strong>Nayapul</strong>, the start of the Annapurna treks, about an hour and a half from Pokhara.",
    "From Nayapul a mountain road climbs the valley of the <strong>Modi Khola</strong>, past Birethanti, where your guide shows the Annapurna Conservation Area permit, and up the hillside through terraces and forest to <strong>Ghandruk</strong>, one of the largest Gurung villages in Nepal, a cluster of stone houses with slate roofs stacked on a slope facing Annapurna South and Machhapuchhre.",
    "In the afternoon your guide walks you through the stone-paved lanes to the <strong>Gurung Museum</strong>, with its tools, clothes and stories of Gurung life, and on through the village, where many families have sons in the Gurkha regiments. As the sun sets, the snows of Annapurna South, Hiunchuli and Machhapuchhre glow above the valley. Overnight in Ghandruk.",
  ],
  { rate: GHANDRUK_RATE, room: ROOM.ghandruk, perPerson: FEE.acap + 2, tags: ["ghandruk", "acap"] },
);

export const ghandrukToPokhara = jeep(
  `Sunrise at Ghandruk and Drive to ${at(POKHARA)} (60 km, 2–3 Hours)`,
  POKHARA,
  STAY.pokhara,
  [
    "Wake early for the <strong>sunrise</strong> from the village or the viewpoint above it, when the first light catches Annapurna South, Hiunchuli and the sharp summit of Machhapuchhre, with Gangapurna and Annapurna III to the east. It is one of the finest mountain views you can reach by road in Nepal.",
    "After breakfast there is time for a last walk through the village and its terraced fields, or down the old stone trail towards Kimche, where your jeep meets you. The road winds back down the Modi Khola valley to Nayapul and over the ridge at Naudanda to Pokhara, about two and a half hours.",
    "You reach Lakeside around lunchtime, with the afternoon free for a boat on Phewa Lake or a walk along the shore. Overnight in Pokhara.",
  ],
  { rate: GHANDRUK_RATE, room: ROOM.pokhara, tags: ["ghandruk"] },
);

// ── Fares for the add-ons ───────────────────────────────────────────────────

export const JOMSOM_FARE = FARE.pokharaJomsom;
export const KTM_POKHARA_FARE = FARE.ktmPokhara;
export const CAR_KTM_POKHARA = VEH.ktmPokhara;
