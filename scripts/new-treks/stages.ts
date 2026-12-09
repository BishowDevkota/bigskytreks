import {
  ABC,
  ASTAM,
  AUSTRALIAN_CAMP,
  BAMBOO,
  BAYELI_KHARKA,
  BESISAHAR,
  CHAME,
  CHHOMRONG,
  CHISTIBUNG,
  DEURALI,
  DHAMPUS,
  DHARAPANI,
  DOVAN,
  FOREST_CAMP,
  GHANDRUK,
  GHOREPANI,
  HIGH_CAMP,
  HIMALAYA,
  JHINU,
  JOMSOM,
  KAGBENI,
  KALOPANI,
  KANG_LA,
  KHOPRA,
  KOTO,
  KYANG,
  LANDRUK,
  LOW_CAMP,
  MANANG,
  MARPHA,
  MBC,
  META,
  MUKTINATH,
  NAR,
  NAR_PHEDI,
  NGAWAL,
  PHU,
  PITAM_DEURALI,
  POKHARA_END,
  POKHARA_REST,
  SHIKHA,
  SHREE_KHARKA,
  SINUWA,
  SWANTA,
  TADAPANI,
  TATOPANI,
  THORONG_PHEDI,
  TIKHEDHUNGA,
  TILICHO_BC,
  ULLERI,
  UPPER_PISANG,
  YAK_KHARKA,
} from "./places";
import { at, m, type Place, type Stage } from "./types";

const PH = { name: "Poon Hill", elevation: 3210 };
const POKHARA = POKHARA_END; // name + elevation only, for titles
const KTM = "Kathmandu (1,400 m)";

const trek = (from: Place, to: Place, via?: string) =>
  `Trek from ${at(from)} to ${at(to)}${via ? ` via ${via}` : ""}`;

/** Last paragraph of any day that arrives in Pokhara. */
function pokharaClose(end: boolean): string {
  return end
    ? "This is where the trek ends. Your guide sees you to Lakeside — the night in Pokhara is not part of the trekking package, but we are glad to book a hotel for you and a tourist bus or 25-minute flight back to Kathmandu."
    : "Overnight in a Lakeside hotel, included with breakfast. The afternoon is free for a hot shower, laundry and a walk along Phewa Lake before the next section of the trek starts tomorrow morning.";
}

/** Same leg whether the trek finishes in Pokhara or only rests there. */
function toPokhara(key: string, base: Omit<Stage, "key" | "stay">, end: boolean): Stage {
  return {
    ...base,
    key: `${key}${end ? "" : "-rest"}`,
    stay: end ? POKHARA_END : POKHARA_REST,
    paras: [...base.paras, pokharaClose(end)],
    tags: end ? base.tags : [...base.tags, "pokhara-night"],
  };
}

// ---------------------------------------------------------------------------
// Annapurna Circuit — Marsyangdi valley to Muktinath
// ---------------------------------------------------------------------------

export const ktmBes: Stage = {
  key: "ktm-bes",
  title: `Drive from ${KTM} to ${at(BESISAHAR)}`,
  stay: BESISAHAR,
  walkHours: 0,
  transport: "Bus from Kathmandu to Besisahar",
  tags: ["circuit", "lower-marsyangdi"],
  paras: [
    "The trek begins at your Kathmandu hotel early in the morning, where your guide meets you with the permits already in hand. There is no arrival or briefing day in this package — today you head straight for the mountains.",
    "The road follows the <strong>Prithvi Highway</strong> west along the Trishuli River, past rafting beaches and roadside fish stalls, to Mugling and Dumre. From Dumre it turns north up the <strong>Marsyangdi</strong> valley through rice terraces and banana groves.",
    "After six to seven hours you reach <strong>Besisahar (760 m)</strong>, the district town of Lamjung and the traditional start of the Annapurna Circuit, where the ACAP permit is checked for the first time.",
    "The evening is free to walk through the bazaar and repack for the trail. Overnight in a hotel in Besisahar.",
  ],
};

export const besChame: Stage = {
  key: "bes-chame",
  title: `Drive from ${at(BESISAHAR)} to ${at(CHAME)}`,
  stay: CHAME,
  walkHours: 0,
  transport: "Shared jeep from Besisahar to Chame",
  tags: ["circuit", "lower-marsyangdi"],
  paras: [
    "A long day by four-wheel-drive jeep up the Marsyangdi gorge, on a mountain road that replaced the first week of the old walking circuit. It is rough and dusty in places, and the scenery makes up for it.",
    "The road climbs past <strong>Bhulbhule</strong>, <strong>Syange</strong> and the cliff-hung village of <strong>Jagat</strong>, then crosses into Manang district at <strong>Tal</strong>, where the valley opens beside a long waterfall. Beyond <strong>Dharapani</strong> it swings west through pine forest past Bagarchhap and Timang, where <strong>Manaslu (8,163 m)</strong> appears behind you.",
    "After seven to eight hours you arrive in <strong>Chame (2,670 m)</strong>, the district headquarters, with Annapurna II and Lamjung Himal above the rooftops and a small hot spring beside the river.",
    "Overnight in a teahouse in Chame — the first night in the mountains proper.",
  ],
};

export const besDharapani: Stage = {
  key: "bes-dharapani",
  title: `Drive from ${at(BESISAHAR)} to ${at(DHARAPANI)}`,
  stay: DHARAPANI,
  walkHours: 0,
  transport: "Shared jeep from Besisahar to Dharapani",
  tags: ["circuit", "lower-marsyangdi"],
  paras: [
    "A shorter jeep ride than most circuit itineraries take, stopping at Dharapani so that tomorrow you walk the forested middle section of the valley instead of driving it.",
    "The road follows the Marsyangdi north through subtropical country of rice terraces and waterfalls — <strong>Bhulbhule</strong>, <strong>Syange</strong>, and <strong>Jagat</strong>, a stone village built on a ledge above the gorge — then climbs to <strong>Tal</strong>, where the valley suddenly flattens into a wide gravel plain with a waterfall at its head.",
    "Five to six hours after leaving Besisahar you reach <strong>Dharapani (1,860 m)</strong>, where the Dudh Khola comes in from the Manaslu side and the two great circuits of central Nepal meet.",
    "The afternoon is free to walk up to the chortens above the village and get used to the trail. Overnight in a teahouse in Dharapani.",
  ],
};

export const dharapaniChame: Stage = {
  key: "dharapani-chame",
  title: trek(DHARAPANI, CHAME),
  stay: CHAME,
  walkHours: 6,
  tags: ["circuit", "lower-marsyangdi"],
  paras: [
    "The first full walking day, through some of the most beautiful forest on the circuit. The trail follows the Marsyangdi west on the old path, which keeps mostly to the opposite bank from the road.",
    "You pass the Tibetan-style villages of <strong>Bagarchhap (2,160 m)</strong> and <strong>Danaque (2,210 m)</strong>, then climb steeply through pine and fir to <strong>Timang (2,750 m)</strong>, where the trees part and <strong>Manaslu (8,163 m)</strong> stands at the end of the valley behind you — the best view of it on the whole trek.",
    "From Timang the path contours through quiet forest past Thanchowk and <strong>Koto</strong>, with Annapurna II growing above the ridge, and drops gently into <strong>Chame (2,670 m)</strong>.",
    "Around six hours on foot. Overnight in a teahouse in Chame, the district headquarters of Manang.",
  ],
};

export const chamePisang: Stage = {
  key: "chame-pisang",
  title: trek(CHAME, UPPER_PISANG),
  stay: UPPER_PISANG,
  walkHours: 6,
  tags: ["circuit"],
  paras: [
    "You leave Chame through apple orchards and pine forest, crossing the Marsyangdi to <strong>Bhratang</strong>, an old Khampa settlement with an orchard and a café that serves fresh apple pie.",
    "Beyond Bhratang the valley turns a corner and the <strong>Paungda Danda</strong> rock face comes into view — a single curved slab of granite rising 1,500 m from the river, said locally to be the gateway to heaven. The path climbs steadily through forest beneath it to <strong>Dhukur Pokhari</strong>, a small lake with prayer flags.",
    "The last climb takes you up to <strong>Upper Pisang (3,300 m)</strong>, a village of flat-roofed stone houses stacked below its monastery, with <strong>Annapurna II (7,937 m)</strong> filling the view across the valley.",
    "Around five to six hours. Climb to the gompa before sunset if you have energy left. Overnight in a teahouse in Upper Pisang.",
  ],
};

export const pisangManang: Stage = {
  key: "pisang-manang",
  title: trek(UPPER_PISANG, MANANG, "Ghyaru and Ngawal"),
  stay: MANANG,
  walkHours: 7,
  highPoint: { name: "Ghyaru", elevation: 3670 },
  tags: ["circuit"],
  paras: [
    "The finest day of the lower circuit, on the high northern trail rather than the road along the valley floor — and the extra height is the best acclimatisation the route offers before Manang.",
    "A steep climb of an hour and a half brings you to <strong>Ghyaru (3,670 m)</strong>, a fortified village on a spur with the entire Annapurna wall directly across the valley: <strong>Annapurna II, III and IV</strong>, <strong>Gangapurna</strong> and <strong>Tilicho Peak</strong>. The path then contours west on an old trading trail past chortens and mani walls to <strong>Ngawal (3,660 m)</strong> for lunch.",
    "In the afternoon you descend gently through juniper to the valley floor at <strong>Braga</strong>, whose 500-year-old monastery sits above the village, and walk on to <strong>Manang (3,540 m)</strong>.",
    "Around six to seven hours. Overnight in a teahouse in Manang.",
  ],
};

export const manangAcc: Stage = {
  key: "manang-acc",
  title: `Acclimatisation Day in ${at(MANANG)}`,
  stay: MANANG,
  walkHours: 4,
  highPoint: { name: "Gangapurna Lake viewpoint", elevation: 3900 },
  tags: ["circuit", "acclimatisation"],
  paras: [
    "A day to let your body catch up with the altitude before the climb to the pass. The rule is to climb high and sleep low, so the morning is spent walking uphill rather than resting in the lodge.",
    "The usual hike climbs above the village to the viewpoint over <strong>Gangapurna Lake</strong> and its glacier, gaining around 400 m in two hours. Stronger walkers can head for the <strong>Ice Lake (Kicho Tal, 4,600 m)</strong>, a long day with views over the whole Manang valley; others visit the cliff-side <strong>Praken Gompa</strong> above the village.",
    "In the afternoon the <strong>Himalayan Rescue Association</strong> clinic in Manang gives a free talk on altitude sickness during the trekking seasons, and it is worth an hour of anyone's time.",
    "The rest of the day is for bakeries, the yak-dung-heated cinema and stocking up on snacks. Overnight in a teahouse in Manang.",
  ],
};

export const manangYak: Stage = {
  key: "manang-yak",
  title: trek(MANANG, YAK_KHARKA),
  stay: YAK_KHARKA,
  walkHours: 4,
  tags: ["circuit"],
  paras: [
    "A short day by design — 500 m of height gained slowly is the safest way to sleep above 4,000 m for the first time.",
    "The trail climbs out of Manang to the village of <strong>Tengi</strong>, then leaves the Marsyangdi and turns north-west up the Jarsang Khola valley. The trees end almost at once, and you walk through open juniper scrub and yak pasture past the stone houses of <strong>Gunsang (3,960 m)</strong>.",
    "Blue sheep often graze the slopes above the trail, and the view back takes in Gangapurna, Annapurna III and the snow ridge of Chulu West.",
    "You arrive at <strong>Yak Kharka (4,050 m)</strong> by lunchtime after three to four hours. Spend the afternoon resting, drinking plenty and taking a short walk uphill to help acclimatise. Overnight in a teahouse in Yak Kharka.",
  ],
};

export const yakPhedi: Stage = {
  key: "yak-phedi",
  title: trek(YAK_KHARKA, THORONG_PHEDI),
  stay: THORONG_PHEDI,
  walkHours: 4,
  tags: ["circuit"],
  paras: [
    "Another short climb, this time to the foot of the pass. The trail rises gently to <strong>Ledar (4,200 m)</strong>, then crosses the Jarsang Khola on a wooden bridge and climbs the far bank.",
    "The last hour traverses a steep scree slope known for rockfall. Your guide will keep the group moving across it without stopping, and in windy weather it is crossed early.",
    "You reach <strong>Thorong Phedi (4,450 m)</strong> — literally 'the foot of the Thorong' — in three to four hours. In the afternoon most groups climb the steep path towards <strong>High Camp (4,880 m)</strong> for an hour to acclimatise, then return to sleep lower.",
    "Dinner is early, packs are ready by eight o'clock, and the alarm is set for around four. Overnight in a teahouse in Thorong Phedi.",
  ],
};

export const thorongLa: Stage = {
  key: "thorong-la",
  title: `Trek from ${at(THORONG_PHEDI)} to ${at(MUKTINATH)} via Thorong La Pass (5,416 m)`,
  stay: MUKTINATH,
  walkHours: 9,
  highPoint: { name: "Thorong La", elevation: 5416 },
  tags: ["circuit", "thorong-la", "muktinath"],
  paras: [
    "The big day. You set off by headlamp at around 4:30 a.m. and climb steeply for an hour to <strong>High Camp (4,880 m)</strong>, then on up a long series of switchbacks and false summits in the thin morning air.",
    "After four to five hours you reach the <strong>Thorong La (5,416 m)</strong>, one of the highest trekking passes in the world: a broad saddle of prayer flags and a chorten, with Thorong Peak and Khatung Kang above you and a small tea shop that is open in season.",
    "The descent on the far side is long and hard on the knees — 1,600 m down into Mustang, with <strong>Dhaulagiri (8,167 m)</strong> rising beyond the Kali Gandaki ahead of you.",
    "Eight to ten hours after leaving Phedi you reach <strong>Muktinath (3,800 m)</strong>, a pilgrimage site sacred to both Hindus and Buddhists. Overnight in a teahouse in Ranipauwa, the lodge village below the temple.",
  ],
};

// ---------------------------------------------------------------------------
// Muktinath and the Kali Gandaki
// ---------------------------------------------------------------------------

export const mukPokhara = (end: boolean): Stage =>
  toPokhara(
    "muk-pokhara",
    {
      title: `Visit Muktinath Temple and Drive from ${at(MUKTINATH)} to ${at(POKHARA)}`,
      walkHours: 1,
      transport: "Jeep from Muktinath to Pokhara via Jomsom and Beni",
      tags: ["muktinath", "kali-gandaki"],
      paras: [
        "Start the morning at the <strong>Muktinath temple</strong>, a short walk above the lodges. Hindu pilgrims bathe under its <strong>108 bull-headed water spouts</strong>, and the Buddhist gompa nearby shelters a natural gas flame burning over a spring — earth, fire and water together, which is why the site is sacred to both faiths.",
        "After breakfast a jeep takes you down past Jharkot and Kagbeni to Jomsom, then south through the <strong>Kali Gandaki gorge</strong>, the deepest in the world, between Dhaulagiri and Annapurna I. The road passes Marpha, Tukuche, Ghasa and Tatopani before leaving the mountains at Beni.",
        "From Beni a sealed highway brings you to <strong>Pokhara (822 m)</strong> after nine to ten hours in total — a long day, with the scenery changing from desert to jungle on the way.",
      ],
    },
    end,
  );

export const mukKagbeni: Stage = {
  key: "muk-kagbeni",
  title: trek(MUKTINATH, KAGBENI, "Jharkot"),
  stay: KAGBENI,
  walkHours: 3,
  tags: ["muktinath", "kagbeni"],
  paras: [
    "Begin with an early visit to the <strong>Muktinath temple</strong>, with its 108 water spouts and the eternal flame in the Buddhist gompa beside it, before the pilgrim jeeps arrive.",
    "The trail then descends through the dry, wind-carved landscape of lower Mustang to <strong>Jharkot (3,550 m)</strong>, a village built around a crumbling fortress and a Sakya monastery with a small Tibetan medicine centre.",
    "Below Khingar the path drops to the Kali Gandaki and <strong>Kagbeni (2,810 m)</strong>, a medieval mud-brick village at the gateway to the restricted kingdom of Upper Mustang. Its red <strong>Kag Chode monastery</strong> dates from the 15th century, and clay guardian figures still watch the entrances to the village.",
    "Around three hours on foot, leaving the afternoon to explore the lanes before the valley wind picks up. Overnight in a teahouse in Kagbeni.",
  ],
};

export const kagPokhara = (end: boolean): Stage =>
  toPokhara(
    "kag-pokhara",
    {
      title: `Drive from ${at(KAGBENI)} to ${at(POKHARA)}`,
      walkHours: 0,
      transport: "Jeep from Kagbeni to Pokhara via Jomsom and Beni",
      tags: ["kali-gandaki"],
      paras: [
        "An early start for the long drive out of the mountains. The jeep runs down the wide gravel bed of the Kali Gandaki to <strong>Jomsom</strong>, then south past Marpha's whitewashed houses and the old salt-trading town of Tukuche.",
        "Below Kalopani the valley narrows into the <strong>Kali Gandaki gorge</strong>, the deepest on earth, with Dhaulagiri on one side and Annapurna I on the other, seven kilometres above the river. The road drops past the Rupse waterfall and Tatopani into green, subtropical country.",
        "At <strong>Beni</strong> you join the sealed highway, reaching <strong>Pokhara (822 m)</strong> after eight to nine hours on the road.",
      ],
    },
    end,
  );

export const mukJomsom: Stage = {
  key: "muk-jomsom",
  title: trek(MUKTINATH, JOMSOM, "Kagbeni"),
  stay: JOMSOM,
  walkHours: 6,
  tags: ["muktinath", "kagbeni", "jomsom"],
  paras: [
    "An early visit to the <strong>Muktinath temple</strong> — its 108 water spouts and eternal flame — then a long descent through the bare, wind-sculpted hills of lower Mustang.",
    "The trail passes the fortress village of <strong>Jharkot</strong> and drops to <strong>Kagbeni (2,810 m)</strong>, the gateway to Upper Mustang, where you stop for lunch below its red 15th-century monastery.",
    "From Kagbeni you follow the broad stony bed of the <strong>Kali Gandaki</strong> south to Eklebhatti and on to <strong>Jomsom (2,720 m)</strong>, with Nilgiri towering over the valley. Look out for black <strong>saligram</strong> fossils in the riverbed — ammonites revered by Hindus. Start early: a strong wind funnels up the valley from late morning.",
    "Around six hours on foot. Overnight in a teahouse in Jomsom, Mustang's district headquarters.",
  ],
};

export const kagJomsom: Stage = {
  key: "kag-jomsom",
  title: trek(KAGBENI, JOMSOM),
  stay: JOMSOM,
  walkHours: 4,
  tags: ["kagbeni", "jomsom"],
  paras: [
    "A short morning walk down the Kali Gandaki, leaving time to explore Jomsom and its surroundings properly.",
    "The trail follows the wide stony riverbed south from Kagbeni to <strong>Eklebhatti</strong>, with the walls of the valley banded in red and grey and <strong>Nilgiri (7,061 m)</strong> ahead. It takes around three hours to reach <strong>Jomsom (2,720 m)</strong>, the district headquarters of Mustang, before the afternoon wind arrives.",
    "After lunch, cross the river to <strong>Thini</strong>, one of the oldest villages in the valley, and climb to <strong>Dhumba Lake</strong>, a small sacred lake under Nilgiri. The <strong>Mustang Eco Museum</strong> in Jomsom explains the Thakali and Loba cultures you have been walking through.",
    "Overnight in a teahouse in Jomsom.",
  ],
};

export const jomPokhara = (end: boolean): Stage =>
  toPokhara(
    "jom-pokhara",
    {
      title: `Drive from ${at(JOMSOM)} to ${at(POKHARA)}`,
      walkHours: 0,
      transport: "Jeep from Jomsom to Pokhara via Beni",
      jomsomFlight: true,
      tags: ["kali-gandaki"],
      paras: [
        "A day on the road down one of the great valleys of the Himalaya. The jeep leaves Jomsom early, passing <strong>Marpha</strong>, <strong>Tukuche</strong> and <strong>Kalopani</strong> under the white walls of Dhaulagiri and Nilgiri.",
        "Below Ghasa the road enters the <strong>Kali Gandaki gorge</strong> — the deepest in the world — and descends through pine forest, past the <strong>Rupse waterfall</strong> and Tatopani's hot springs, into rice terraces and banana groves.",
        "At <strong>Beni</strong> you reach the sealed highway, arriving in <strong>Pokhara (822 m)</strong> after eight to nine hours. If you would rather skip the drive, the 20-minute morning flight from Jomsom is available as an add-on.",
      ],
    },
    end,
  );

export const kagMarpha: Stage = {
  key: "kag-marpha",
  title: trek(KAGBENI, MARPHA, "Jomsom"),
  stay: MARPHA,
  walkHours: 6,
  tags: ["kagbeni", "jomsom", "marpha"],
  paras: [
    "A walk down the Kali Gandaki from the edge of Upper Mustang into Thakali country. Set off early to make the most of the calm morning before the valley wind rises.",
    "The trail follows the broad riverbed past <strong>Eklebhatti</strong> to <strong>Jomsom (2,720 m)</strong>, with <strong>Nilgiri</strong> high above, where you stop for lunch. Keep an eye out for black saligram fossils among the river stones.",
    "In the afternoon you continue on the quieter east-bank trail past <strong>Syang</strong> to <strong>Marpha (2,670 m)</strong>, a whitewashed Thakali village of stone-flagged lanes and flat roofs stacked with firewood, below a monastery on the cliff. Its orchards supply the famous Marpha apples, apple pie and apple brandy.",
    "Around five to six hours. Overnight in a teahouse in Marpha.",
  ],
};

export const marPokhara = (end: boolean): Stage =>
  toPokhara(
    "mar-pokhara",
    {
      title: `Drive from ${at(MARPHA)} to ${at(POKHARA)}`,
      walkHours: 0,
      transport: "Jeep from Marpha to Pokhara via Beni",
      tags: ["kali-gandaki"],
      paras: [
        "Take an early walk through Marpha's quiet lanes and up to the monastery before breakfast, then load the jeep for the drive out.",
        "The road follows the Kali Gandaki south past the old salt-trading town of <strong>Tukuche</strong> and the villages of Larjung and Kalopani, with Dhaulagiri's icefall and the Nilgiri peaks above you. Below Ghasa it plunges into the <strong>Kali Gandaki gorge</strong>, the deepest in the world, and on past the Rupse waterfall and Tatopani.",
        "From <strong>Beni</strong> a sealed highway runs on to <strong>Pokhara (822 m)</strong>, which you reach after seven to eight hours.",
      ],
    },
    end,
  );

export const jomKalopani: Stage = {
  key: "jom-kalopani",
  title: trek(JOMSOM, KALOPANI, "Marpha and Tukuche"),
  stay: KALOPANI,
  walkHours: 7,
  tags: ["jomsom", "marpha", "kali-gandaki"],
  paras: [
    "A long, gently descending day down the Kali Gandaki, mostly on the east-bank walking trail that keeps you away from the road.",
    "Two hours from Jomsom you reach <strong>Marpha (2,670 m)</strong>, a whitewashed Thakali village famous for its apples — stop for apple pie. Beyond, the valley widens past <strong>Tukuche (2,590 m)</strong>, once the great trading post of the salt route to Tibet, whose tall merchant houses and old distillery still line the main street.",
    "The trail continues through pine forest to <strong>Larjung</strong> and Kokhethanti, with the icefalls of <strong>Dhaulagiri (8,167 m)</strong> hanging above the west bank, and reaches <strong>Kalopani (2,530 m)</strong>, where <strong>Annapurna I (8,091 m)</strong> appears to the east.",
    "Around seven hours on foot. Overnight in a teahouse in Kalopani, between two of the world's 8,000-metre peaks.",
  ],
};

export const marKalopani: Stage = {
  key: "mar-kalopani",
  title: trek(MARPHA, KALOPANI, "Tukuche"),
  stay: KALOPANI,
  walkHours: 5,
  tags: ["marpha", "kali-gandaki"],
  paras: [
    "A relaxed walk down the Kali Gandaki as the landscape slowly changes from Mustang desert to pine forest.",
    "You leave Marpha past the apple orchards of the horticulture farm and follow the river to <strong>Tukuche (2,590 m)</strong>, the old capital of the Thakali salt trade, where wealthy merchant families built tall houses around inner courtyards. Several are now lodges and one still distils brandy.",
    "Below Tukuche the trail crosses to the east bank and runs through pine and juniper to <strong>Larjung</strong> and <strong>Kokhethanti</strong>, with the icefalls of <strong>Dhaulagiri (8,167 m)</strong> above the opposite bank.",
    "You reach <strong>Kalopani (2,530 m)</strong> after five to six hours, in time to watch the evening light on Annapurna I and Nilgiri. Overnight in a teahouse in Kalopani.",
  ],
};

export const kaloTatopani: Stage = {
  key: "kalo-tatopani",
  title: trek(KALOPANI, TATOPANI, "Ghasa"),
  stay: TATOPANI,
  walkHours: 7,
  tags: ["kali-gandaki", "tatopani"],
  paras: [
    "The day you walk through the deepest gorge on earth, dropping 1,300 m from alpine pine forest into subtropical country.",
    "The trail passes <strong>Lete</strong> and descends to <strong>Ghasa (2,010 m)</strong>, the last Thakali village, where birdwatchers gather in autumn for the raptor migration down the valley. Below it the gorge closes in, with Dhaulagiri and Annapurna I almost seven kilometres above the river.",
    "You pass the spray of the <strong>Rupse Chhahara</strong> waterfall and walk on through Dana, where the air turns warm and the terraces are full of millet, bananas and oranges.",
    "After six to seven hours you arrive in <strong>Tatopani (1,190 m)</strong> — the name means 'hot water' — and the natural hot springs on the riverbank are the perfect cure for tired legs. Overnight in a teahouse in Tatopani.",
  ],
};

export const tatPokhara = (end: boolean): Stage =>
  toPokhara(
    "tat-pokhara",
    {
      title: `Drive from ${at(TATOPANI)} to ${at(POKHARA)}`,
      walkHours: 0,
      transport: "Jeep from Tatopani to Pokhara via Beni",
      tags: ["tatopani"],
      paras: [
        "A last soak in the hot springs if you want one, then a short drive by mountain standards. The road follows the Kali Gandaki south through a narrowing green valley, past suspension bridges and terraced villages.",
        "At <strong>Beni</strong>, where the Myagdi Khola joins the Kali Gandaki, you reach the sealed highway, which climbs over the hills through Baglung and Kusma to <strong>Nayapul</strong> and then descends to <strong>Pokhara (822 m)</strong>.",
        "The drive takes five to six hours with a lunch stop on the way. On a clear day Machhapuchhre and the Annapurnas line the horizon as you come down into the Pokhara valley.",
      ],
    },
    end,
  );

export const mukTatopani: Stage = {
  key: "muk-tatopani",
  title: `Drive from ${at(MUKTINATH)} to ${at(TATOPANI)}`,
  stay: TATOPANI,
  walkHours: 1,
  transport: "Jeep from Muktinath to Tatopani via Jomsom",
  tags: ["muktinath", "kali-gandaki", "tatopani"],
  paras: [
    "Visit the <strong>Muktinath temple</strong> in the early morning, when pilgrims bathe under its 108 water spouts and the flame burns in the Buddhist gompa beside them.",
    "After breakfast a jeep carries you down the Kali Gandaki — past Kagbeni, Jomsom, Marpha and Tukuche — saving three days of road walking. Below Ghasa the road enters the <strong>Kali Gandaki gorge</strong>, the deepest in the world, between Dhaulagiri and Annapurna I.",
    "After five to six hours you descend into subtropical country of bananas and oranges at <strong>Tatopani (1,190 m)</strong>, 2,600 m below where you woke up.",
    "Spend the afternoon in the natural <strong>hot springs</strong> beside the river, the best possible treatment for legs that crossed the Thorong La two days ago. Overnight in a teahouse in Tatopani.",
  ],
};

export const jomTatopani: Stage = {
  key: "jom-tatopani",
  title: `Drive from ${at(JOMSOM)} to ${at(TATOPANI)}`,
  stay: TATOPANI,
  walkHours: 0,
  transport: "Jeep from Jomsom to Tatopani",
  tags: ["kali-gandaki", "tatopani"],
  paras: [
    "A short drive replaces the dusty road section of the lower Kali Gandaki, leaving the afternoon free for the hot springs.",
    "The jeep leaves Jomsom after breakfast and follows the river south past <strong>Marpha</strong>'s orchards and the merchant houses of <strong>Tukuche</strong>, then through pine forest at Larjung and Kalopani with Dhaulagiri's icefall overhead.",
    "Below Ghasa the road drops into the <strong>Kali Gandaki gorge</strong> and passes the Rupse waterfall before arriving at <strong>Tatopani (1,190 m)</strong> after four to five hours, in warm, green, subtropical country.",
    "The afternoon is for the natural <strong>hot springs</strong> on the riverbank, a cold drink and an early night before the long climb towards Ghorepani. Overnight in a teahouse in Tatopani.",
  ],
};

export const marTatopani: Stage = {
  key: "mar-tatopani",
  title: `Drive from ${at(MARPHA)} to ${at(TATOPANI)}`,
  stay: TATOPANI,
  walkHours: 0,
  transport: "Jeep from Marpha to Tatopani",
  tags: ["kali-gandaki", "tatopani"],
  paras: [
    "An easy morning after the long days in the high country. Walk up to Marpha's monastery for the view over the village before breakfast, then take a jeep down the valley.",
    "The road passes <strong>Tukuche</strong>, once the hub of the salt trade with Tibet, and runs through pine forest at Larjung and Kalopani beneath Dhaulagiri and Annapurna I. Below Ghasa it enters the <strong>Kali Gandaki gorge</strong>, the deepest in the world, and passes the Rupse waterfall.",
    "Around four hours after leaving Marpha you reach <strong>Tatopani (1,190 m)</strong>, a subtropical village of bananas and orange trees.",
    "Spend the afternoon soaking in the natural <strong>hot springs</strong> beside the river. Overnight in a teahouse in Tatopani.",
  ],
};

// ---------------------------------------------------------------------------
// Ghorepani, Poon Hill, Ghandruk, Landruk and Australian Camp
// ---------------------------------------------------------------------------

export const tatShikha: Stage = {
  key: "tat-shikha",
  title: trek(TATOPANI, SHIKHA, "Ghara"),
  stay: SHIKHA,
  walkHours: 5,
  tags: ["poon-hill"],
  paras: [
    "The climb to Ghorepani is the steepest of the trek after the Thorong La, and splitting it in two makes it a pleasure rather than an ordeal.",
    "You cross the Kali Gandaki on a suspension bridge below Tatopani and climb steeply past the Ghar Khola into the terraced hills of the Magar people. The path is mostly stone steps through millet fields and small villages, with <strong>Dhaulagiri</strong> and <strong>Annapurna South</strong> appearing behind you as you gain height.",
    "After passing <strong>Ghara (1,700 m)</strong> you reach <strong>Shikha (1,935 m)</strong>, a large village spread across the hillside, where few trekkers stop overnight.",
    "Around four to five hours with 750 m of ascent. Overnight in a teahouse in Shikha.",
  ],
};

export const shikhaGhorepani: Stage = {
  key: "shikha-ghorepani",
  title: trek(SHIKHA, GHOREPANI, "Chitre"),
  stay: GHOREPANI,
  walkHours: 4,
  tags: ["poon-hill"],
  paras: [
    "A shorter climb through the forest to the ridge. Above Shikha the trail passes Phalate and <strong>Chitre (2,390 m)</strong>, then enters dense forest of oak, magnolia and <strong>rhododendron</strong> — Nepal's national flower, which turns the hillsides red, pink and white in March and April.",
    "You emerge on the ridge at <strong>Ghorepani (2,860 m)</strong>, whose name means 'horse water' from the days when mule trains stopped here on the trade route. Today it is one of the best-loved lodge villages in Nepal.",
    "You arrive after three to four hours with the afternoon free. Climb the ridge behind the village for sunset over <strong>Dhaulagiri</strong> and the Annapurnas, and go to bed early for the dawn start.",
    "Overnight in a teahouse in Ghorepani.",
  ],
};

export const tatGhorepani: Stage = {
  key: "tat-ghorepani",
  title: trek(TATOPANI, GHOREPANI, "Shikha"),
  stay: GHOREPANI,
  walkHours: 8,
  tags: ["poon-hill"],
  paras: [
    "A long, demanding climb of almost 1,700 m from the Kali Gandaki to the Ghorepani ridge. You are fit and well acclimatised after the circuit, but this day still asks a lot — start early and take it steadily.",
    "The trail crosses the river below Tatopani and climbs stone steps through the terraced Magar villages of <strong>Ghara</strong> and <strong>Shikha (1,935 m)</strong>, where you stop for lunch, with <strong>Dhaulagiri</strong> rising behind you.",
    "In the afternoon you climb through Phalate and <strong>Chitre</strong> into forests of oak, magnolia and rhododendron, which bloom in red and pink sheets in spring.",
    "After seven to eight hours you reach <strong>Ghorepani (2,860 m)</strong>, the 'horse water' village on the ridge below Poon Hill. Overnight in a teahouse in Ghorepani.",
  ],
};

const poonHillDawn =
  "You climb by headlamp at around 5 a.m. — 45 minutes to an hour of stone steps through the forest — to the viewing tower on <strong>Poon Hill (3,210 m)</strong>. As the sun comes up, more than twenty peaks light up in turn: <strong>Dhaulagiri (8,167 m)</strong>, Tukuche Peak, Nilgiri, <strong>Annapurna I (8,091 m)</strong>, Annapurna South, Hiunchuli, Machhapuchhre and Lamjung Himal.";

export const phTikPokhara = (end: boolean): Stage =>
  toPokhara(
    "ph-tik-pokhara",
    {
      title: `Hike to ${PH.name} (${m(PH.elevation)}), Trek to ${at(TIKHEDHUNGA)} and Drive to ${at(POKHARA)}`,
      walkHours: 5,
      highPoint: PH,
      transport: "Jeep from Tikhedhunga to Pokhara",
      tags: ["poon-hill"],
      paras: [
        poonHillDawn,
        "Back in Ghorepani for breakfast, you descend the long staircase to <strong>Ulleri (2,070 m)</strong> — over three thousand stone steps through Magar villages and terraced fields — and on to <strong>Tikhedhunga (1,540 m)</strong> beside the Bhurungdi Khola, around three to four hours from Ghorepani.",
        "A jeep meets you at the road head for the two-to-three-hour drive via Birethanti and Nayapul to <strong>Pokhara (822 m)</strong>.",
      ],
    },
    end,
  );

export const phTik: Stage = {
  key: "ph-tik",
  title: `Hike to ${PH.name} (${m(PH.elevation)}) and Trek to ${at(TIKHEDHUNGA)}`,
  stay: TIKHEDHUNGA,
  walkHours: 5,
  highPoint: PH,
  tags: ["poon-hill"],
  paras: [
    poonHillDawn,
    "After breakfast back in Ghorepani you start the descent, unhurried now that there is no jeep to catch. The trail passes through rhododendron forest to Banthanti and then down the famous <strong>Ulleri staircase</strong> — more than three thousand stone steps through Magar villages and terraces.",
    "Below <strong>Ulleri (2,070 m)</strong> the path reaches the river at <strong>Tikhedhunga (1,540 m)</strong>, around four hours from Ghorepani, where the lodges have gardens and the evening is warm.",
    "Overnight in a teahouse in Tikhedhunga.",
  ],
};

export const tikNayPokhara: Stage = toPokhara(
  "tik-nay-pokhara",
  {
    title: `Trek from ${at(TIKHEDHUNGA)} to Nayapul (1,070 m) and Drive to ${at(POKHARA)}`,
    walkHours: 3,
    transport: "Drive from Nayapul to Pokhara",
    tags: ["nayapul"],
    paras: [
      "A gentle final morning on foot, walking out of the hills the way generations of trekkers have.",
      "The trail follows the <strong>Bhurungdi Khola</strong> downstream through Hile and Sudame, past rice terraces, water-powered mills and village tea shops, to <strong>Birethanti (1,025 m)</strong>, where the river meets the Modi Khola and you check out of the Annapurna Conservation Area.",
      "A short walk on brings you to <strong>Nayapul (1,070 m)</strong> on the Pokhara–Baglung highway after two to three hours on foot. A vehicle is waiting for the hour-and-a-half drive to <strong>Pokhara (822 m)</strong>, with Machhapuchhre on the skyline as you arrive.",
    ],
  },
  true,
);

export const phTadapani: Stage = {
  key: "ph-tadapani",
  title: `Hike to ${PH.name} (${m(PH.elevation)}) and Trek to ${at(TADAPANI)}`,
  stay: TADAPANI,
  walkHours: 6,
  highPoint: PH,
  tags: ["poon-hill"],
  paras: [
    poonHillDawn,
    "After breakfast in Ghorepani the trail heads east along the ridge to <strong>Deurali (3,090 m)</strong>, a prayer-flag pass with a second, closer view of the Annapurnas, then descends through a long stretch of mossy rhododendron forest past waterfalls to <strong>Banthanti</strong>.",
    "A final climb brings you to <strong>Tadapani (2,630 m)</strong>, a clearing on the ridge with <strong>Machhapuchhre</strong> and <strong>Annapurna South</strong> directly ahead.",
    "Around five to six hours after Poon Hill. Overnight in a teahouse in Tadapani — set your alarm for sunrise on the fishtail peak.",
  ],
};

export const tadGhandruk: Stage = {
  key: "tad-ghandruk",
  title: trek(TADAPANI, GHANDRUK),
  stay: GHANDRUK,
  walkHours: 3,
  tags: ["ghandruk"],
  paras: [
    "Watch the sunrise on <strong>Machhapuchhre</strong> from Tadapani, then take a short, downhill walk through rhododendron and oak forest, with langur monkeys sometimes crashing through the canopy.",
    "The forest gives way to terraced fields, and <strong>Ghandruk (1,940 m)</strong> appears across the hillside — one of the largest <strong>Gurung</strong> villages in Nepal, a maze of slate-roofed stone houses and flagstone lanes facing Annapurna South, Hiunchuli and Machhapuchhre.",
    "You arrive by late morning after two to three hours, with the afternoon to explore. Visit the <strong>Gurung Museum</strong> with its traditional tools and costumes, the monastery above the village and the viewpoint at the top of the lanes. Ghandruk is where the Annapurna Conservation Area Project began in 1986.",
    "Overnight in a teahouse in Ghandruk.",
  ],
};

export const ghanPokhara: Stage = toPokhara(
  "ghan-pokhara",
  {
    title: `Explore Ghandruk (1,940 m) and Drive to ${at(POKHARA)}`,
    walkHours: 1,
    transport: "Jeep from Ghandruk to Pokhara",
    tags: ["ghandruk"],
    paras: [
      "Wake early for the view of <strong>Annapurna South</strong>, <strong>Hiunchuli</strong> and <strong>Machhapuchhre</strong> from your lodge terrace as the first light reaches the summits.",
      "After breakfast, walk through Ghandruk's upper lanes with your guide — past stone houses with carved wooden windows, water-driven prayer wheels and the courtyards where women weave and dry millet. The village is still home to many families of retired <strong>Gurkha</strong> soldiers, and your guide can explain the tradition.",
      "Before lunch a jeep takes you down the hill road through Kimche and Syauli Bazaar to Nayapul and on to <strong>Pokhara (822 m)</strong> — about three hours in all.",
    ],
  },
  true,
);

export const ghanNayPokhara: Stage = toPokhara(
  "ghan-nay-pokhara",
  {
    title: `Trek from ${at(GHANDRUK)} to Nayapul (1,070 m) and Drive to ${at(POKHARA)}`,
    walkHours: 5,
    transport: "Drive from Nayapul to Pokhara",
    tags: ["ghandruk", "nayapul"],
    paras: [
      "The last walking day, on the old trail out of the hills rather than the jeep road. After a final look at Annapurna South from Ghandruk you descend the stone steps through the terraced fields of the village.",
      "The trail drops through <strong>Kimche</strong> and follows the Modi Khola down past rice paddies, water mills and village tea shops to <strong>Syauli Bazaar</strong> and <strong>Birethanti (1,025 m)</strong>, where you check out of the Annapurna Conservation Area.",
      "A short walk brings you to <strong>Nayapul (1,070 m)</strong> on the highway, four to five hours after leaving Ghandruk. Your vehicle is waiting for the hour-and-a-half drive to <strong>Pokhara (822 m)</strong>.",
    ],
  },
  true,
);

export const ghanLandruk: Stage = {
  key: "ghan-landruk",
  title: trek(GHANDRUK, LANDRUK),
  stay: LANDRUK,
  walkHours: 3,
  tags: ["ghandruk", "landruk"],
  paras: [
    "A short walk across the Modi Khola valley from one great Gurung village to its quieter neighbour.",
    "Spend the early morning in Ghandruk — the sunrise on <strong>Annapurna South</strong> and <strong>Machhapuchhre</strong>, then the <strong>Gurung Museum</strong> and the village lanes. After an early lunch the trail descends steeply through terraces to a suspension bridge over the <strong>Modi Khola</strong>, the river that drains the Annapurna Sanctuary.",
    "On the far side you climb through fields to <strong>Landruk (1,565 m)</strong>, a long village strung along the hillside, looking straight across at Ghandruk and up the valley to <strong>Annapurna South</strong> and <strong>Hiunchuli</strong>.",
    "Around two to three hours on foot. Overnight in a teahouse in Landruk.",
  ],
};

export const tadLandruk: Stage = {
  key: "tad-landruk",
  title: trek(TADAPANI, LANDRUK, "Ghandruk"),
  stay: LANDRUK,
  walkHours: 6,
  tags: ["ghandruk", "landruk"],
  paras: [
    "Sunrise on Machhapuchhre from Tadapani, then a long descent through rhododendron forest to the terraced fields above <strong>Ghandruk (1,940 m)</strong>, one of Nepal's largest Gurung villages.",
    "Stop for lunch in Ghandruk and walk its stone lanes — slate roofs, carved windows and water-driven prayer wheels, with Annapurna South and Hiunchuli above. The village <strong>Gurung Museum</strong> is worth half an hour.",
    "In the afternoon the trail drops steeply to a suspension bridge over the <strong>Modi Khola</strong> and climbs the far side to <strong>Landruk (1,565 m)</strong>, a quieter Gurung village facing Ghandruk across the valley.",
    "Around five to six hours on foot. Overnight in a teahouse in Landruk.",
  ],
};

export const landrukAus: Stage = {
  key: "landruk-aus",
  title: trek(LANDRUK, AUSTRALIAN_CAMP, "Tolka and Pothana"),
  stay: AUSTRALIAN_CAMP,
  walkHours: 5,
  tags: ["australian-camp"],
  paras: [
    "A pleasant ridge walk south along the east side of the Modi Khola valley through some of the prettiest forest near Pokhara.",
    "The trail contours out of Landruk to <strong>Tolka (1,700 m)</strong>, then climbs through oak and rhododendron forest to the saddle at <strong>Deurali (2,100 m)</strong>. From here it runs along the ridge past the Gurung settlement of <strong>Pothana (1,990 m)</strong>, with Annapurna South and Machhapuchhre behind you.",
    "Half an hour on you reach <strong>Australian Camp (2,060 m)</strong>, a broad grassy meadow on the ridge, named after the Australian trekking groups who camped here in the 1970s.",
    "Around four to five hours. The view at sunset — Annapurna South, Hiunchuli, Machhapuchhre, Annapurna II and Lamjung Himal in a single sweep — is one of the best near Pokhara. Overnight in a lodge at Australian Camp.",
  ],
};

export const ausPokhara: Stage = toPokhara(
  "aus-pokhara",
  {
    title: `Trek from ${at(AUSTRALIAN_CAMP)} to Phedi (1,130 m) and Drive to ${at(POKHARA)}`,
    walkHours: 2,
    transport: "Drive from Phedi to Pokhara",
    tags: ["australian-camp"],
    paras: [
      "Wake for sunrise across the meadow — the whole Annapurna range from <strong>Annapurna South</strong> to <strong>Lamjung Himal</strong> turns pink, with Machhapuchhre's fishtail in the middle. Take breakfast on the lawn; it is the last mountain view of the trek.",
      "The trail descends through forest to the village of <strong>Dhampus (1,650 m)</strong>, then down a long flight of stone steps through terraced farmland to <strong>Phedi (1,130 m)</strong> on the Baglung road, around two hours from the camp.",
      "A vehicle takes you on to <strong>Pokhara (822 m)</strong> in under an hour.",
    ],
  },
  true,
);

// ---------------------------------------------------------------------------
// Mardi Himal
// ---------------------------------------------------------------------------

export const pokPitam: Stage = {
  key: "pok-pitam",
  title: `Drive from ${at(POKHARA_REST)} to Kande (1,770 m) and Trek to ${at(PITAM_DEURALI)}`,
  stay: PITAM_DEURALI,
  walkHours: 4,
  transport: "Drive from Pokhara to Kande",
  tags: ["mardi"],
  paras: [
    "After breakfast a vehicle takes you north-west out of Pokhara along the Baglung road for about an hour to <strong>Kande (1,770 m)</strong>, where the Mardi Himal trail begins.",
    "The path climbs steeply through forest and farmland to <strong>Australian Camp (2,060 m)</strong>, a grassy ridge with a sudden view of Annapurna South, Machhapuchhre and the Lamjung range, then continues along the ridge to <strong>Pothana (1,990 m)</strong>, where your permits are checked.",
    "A short climb brings you to <strong>Pitam Deurali (2,100 m)</strong>, the saddle where the Mardi trail leaves the main path and turns north into the forest.",
    "Around three to four hours on foot. Overnight in a teahouse in Pitam Deurali.",
  ],
};

export const pitamForest: Stage = {
  key: "pitam-forest",
  title: trek(PITAM_DEURALI, FOREST_CAMP),
  stay: FOREST_CAMP,
  walkHours: 4,
  tags: ["mardi"],
  paras: [
    "The Mardi Himal trail leaves the busy lodges behind and follows a narrow ridge north into deep, quiet forest.",
    "You climb steadily through oak, maple and <strong>rhododendron</strong>, the trunks hung with moss and orchids, on a path that is often the only sign of people. In spring the forest is in flower; in autumn it is full of birds, and the Himalayan monal, Nepal's national bird, is often seen here.",
    "The trees open now and then to show Machhapuchhre's summit through the branches.",
    "After three to four hours you reach <strong>Forest Camp (2,550 m)</strong>, also called Kokar, a clearing with a few simple lodges deep in the woods. Overnight in a teahouse at Forest Camp.",
  ],
};

export const forestLow: Stage = {
  key: "forest-low",
  title: trek(FOREST_CAMP, LOW_CAMP),
  stay: LOW_CAMP,
  walkHours: 4,
  tags: ["mardi"],
  paras: [
    "The trail keeps climbing along the crest of the ridge through ever more magical forest — gnarled rhododendrons draped in moss, with the light filtering green through the canopy.",
    "You pass the lodges at <strong>Rest Camp</strong>, and as you gain height the trees become shorter and more twisted.",
    "Then, almost without warning, <strong>Machhapuchhre (6,993 m)</strong> appears directly in front of you, close enough to make out the ice on its fishtail summit — one of the most striking views of the mountain anywhere.",
    "You reach <strong>Low Camp (2,970 m)</strong> after three to four hours, a small group of lodges at the top of the forest. Spend the afternoon watching the clouds stream off the peak. Overnight in a teahouse at Low Camp.",
  ],
};

export const lowHigh: Stage = {
  key: "low-high",
  title: trek(LOW_CAMP, HIGH_CAMP, "Badal Danda"),
  stay: HIGH_CAMP,
  walkHours: 4,
  tags: ["mardi"],
  paras: [
    "Above Low Camp the last trees fall away and the trail climbs onto an open grassy ridge, with views in every direction.",
    "You reach <strong>Badal Danda (3,210 m)</strong> — 'cloud ridge' — where on most mornings a sea of cloud fills the valleys far below you. The path follows the narrowing crest north through dwarf rhododendron and juniper, with Machhapuchhre ahead and <strong>Annapurna South</strong> and <strong>Hiunchuli</strong> appearing to the west.",
    "Danphe, the iridescent Himalayan monal, often feed on the open slopes beside the trail.",
    "After three to four hours you reach <strong>High Camp (3,580 m)</strong>, the highest lodges on the ridge, face to face with the mountains. It is cold once the sun goes down — wear every layer you have for the sunset. Overnight in a teahouse at High Camp.",
  ],
};

export const highVpLow: Stage = {
  key: "high-vp-low",
  title: `Hike to Mardi Himal Upper Viewpoint (4,200 m) and Trek to ${at(LOW_CAMP)}`,
  stay: LOW_CAMP,
  walkHours: 7,
  highPoint: { name: "Mardi Himal Upper Viewpoint", elevation: 4200 },
  tags: ["mardi"],
  paras: [
    "The summit day of the Mardi Himal section. You leave High Camp by headlamp at around 5 a.m. and climb the steep grassy ridge for two to three hours to the <strong>Upper Viewpoint (4,200 m)</strong>.",
    "The panorama at dawn is extraordinary: <strong>Machhapuchhre (6,993 m)</strong> close enough to feel, <strong>Mardi Himal (5,587 m)</strong> on its shoulder, and <strong>Annapurna South</strong>, <strong>Hiunchuli</strong> and the Annapurna massif to the west, with the clouds far below.",
    "You return to High Camp for a late breakfast, then descend the ridge past Badal Danda to <strong>Low Camp (2,970 m)</strong>, a welcome drop in altitude after the early start.",
    "Around seven hours in total. Overnight in a teahouse at Low Camp.",
  ],
};

export const highBcHigh: Stage = {
  key: "high-bc-high",
  title: `Hike to Mardi Himal Base Camp (4,500 m) and Return to ${at(HIGH_CAMP)}`,
  stay: HIGH_CAMP,
  walkHours: 8,
  highPoint: { name: "Mardi Himal Base Camp", elevation: 4500 },
  tags: ["mardi", "mardi-base-camp"],
  paras: [
    "The longest day on the Mardi ridge, going beyond the viewpoint where most groups turn round. You start by headlamp at around 5 a.m. and climb the steep grass ridge to the <strong>Upper Viewpoint (4,200 m)</strong> for sunrise on Machhapuchhre, Annapurna South and Hiunchuli.",
    "From the viewpoint the trail continues along the moraine, rockier and fainter, to <strong>Mardi Himal Base Camp (4,500 m)</strong>, a bare shelf directly below the ice of Mardi Himal and Machhapuchhre's south-west face. Few trekkers make it this far, and the silence is complete.",
    "You return the same way to <strong>High Camp (3,580 m)</strong> by mid-afternoon, eight to nine hours after leaving.",
    "Rest, eat well, and enjoy a second sunset from the ridge. Overnight in a teahouse at High Camp.",
  ],
};

export const highBcLow: Stage = {
  key: "high-bc-low",
  title: `Hike to Mardi Himal Base Camp (4,500 m) and Descend to ${at(LOW_CAMP)}`,
  stay: LOW_CAMP,
  walkHours: 9,
  highPoint: { name: "Mardi Himal Base Camp", elevation: 4500 },
  tags: ["mardi", "mardi-base-camp"],
  paras: [
    "A long and rewarding day, possible because your legs and lungs are already conditioned by the circuit. You leave High Camp at around 5 a.m. and climb the ridge to the <strong>Upper Viewpoint (4,200 m)</strong> as the sun lights Machhapuchhre and Annapurna South.",
    "The trail continues along the rocky moraine to <strong>Mardi Himal Base Camp (4,500 m)</strong>, directly beneath the ice of Mardi Himal and the south-west face of Machhapuchhre — a wild, quiet place that few trekkers reach.",
    "You return to High Camp for a late lunch, then descend the ridge past Badal Danda to <strong>Low Camp (2,970 m)</strong>, a drop of 1,500 m from the base camp that makes for a comfortable night.",
    "Around nine hours in total. Overnight in a teahouse at Low Camp.",
  ],
};

export const lowSidPokhara: Stage = toPokhara(
  "low-sid-pokhara",
  {
    title: `Trek from ${at(LOW_CAMP)} to Siding (1,750 m) and Drive to ${at(POKHARA)}`,
    walkHours: 4,
    transport: "Jeep from Siding to Pokhara",
    tags: ["mardi"],
    paras: [
      "A last look at Machhapuchhre from Low Camp, then a steep descent on a different trail from the one you came up — east off the ridge into the valley of the Mardi Khola.",
      "The path drops through rhododendron and oak forest, then through bamboo and terraced fields, to <strong>Siding (1,750 m)</strong>, a Gurung village of stone houses and millet terraces that sees few trekkers. Expect three to four hours of knee-testing downhill.",
      "After lunch in Siding a jeep takes you along the rough road down the Mardi Khola valley, through Lwang and its tea gardens, to <strong>Pokhara (822 m)</strong> in around two and a half to three hours.",
    ],
  },
  true,
);

export const highSidPokhara: Stage = toPokhara(
  "high-sid-pokhara",
  {
    title: `Trek from ${at(HIGH_CAMP)} to Siding (1,750 m) and Drive to ${at(POKHARA)}`,
    walkHours: 6,
    transport: "Jeep from Siding to Pokhara",
    tags: ["mardi"],
    paras: [
      "A final sunrise from High Camp, then a long descent of more than 1,800 m, so make sure your knees and poles are ready.",
      "You walk back down the open ridge past <strong>Badal Danda</strong> to <strong>Low Camp (2,970 m)</strong>, then leave the main trail and drop east through rhododendron and oak forest into the Mardi Khola valley.",
      "The forest gives way to bamboo and terraces at <strong>Siding (1,750 m)</strong>, a quiet Gurung village, after five to six hours on foot.",
      "From Siding a jeep follows the rough valley road through Lwang to <strong>Pokhara (822 m)</strong>, taking two and a half to three hours.",
    ],
  },
  true,
);

export const landrukForest: Stage = {
  key: "landruk-forest",
  title: trek(LANDRUK, FOREST_CAMP, "Pitam Deurali"),
  stay: FOREST_CAMP,
  walkHours: 7,
  tags: ["landruk", "mardi"],
  paras: [
    "A long climb from the Modi Khola valley onto the Mardi Himal ridge, joining the Mardi trail at its start rather than driving round from Pokhara.",
    "The trail leaves Landruk southward to <strong>Tolka (1,700 m)</strong>, then climbs through farmland and forest to <strong>Pitam Deurali (2,100 m)</strong>, the saddle where the Mardi trail turns north. Stop here for lunch with views back to Annapurna South.",
    "In the afternoon you follow the narrow ridge north into deep forest of oak and <strong>rhododendron</strong>, hung with moss and orchids, on a path that suddenly feels remote.",
    "After six to seven hours you reach <strong>Forest Camp (2,550 m)</strong>, a few lodges in a clearing in the woods. Overnight in a teahouse at Forest Camp.",
  ],
};

export const ghanPitam: Stage = {
  key: "ghan-pitam",
  title: trek(GHANDRUK, PITAM_DEURALI, "Landruk"),
  stay: PITAM_DEURALI,
  walkHours: 6,
  tags: ["ghandruk", "landruk", "mardi"],
  paras: [
    "A day that links the Ghandruk side of the Modi Khola to the Mardi Himal ridge on foot, through some of the most beautiful village country in the region.",
    "After the sunrise from Ghandruk the trail drops steeply through terraces to a suspension bridge over the <strong>Modi Khola</strong>, then climbs the far side to <strong>Landruk (1,565 m)</strong>, a long Gurung village with Annapurna South at the head of the valley. Stop here for lunch.",
    "In the afternoon you continue south past <strong>Tolka</strong> and climb through oak and rhododendron forest to <strong>Pitam Deurali (2,100 m)</strong>, the saddle where the Mardi Himal trail begins.",
    "Around six hours on foot. Overnight in a teahouse in Pitam Deurali.",
  ],
};

export const ausForest: Stage = {
  key: "aus-forest",
  title: trek(AUSTRALIAN_CAMP, FOREST_CAMP, "Pitam Deurali"),
  stay: FOREST_CAMP,
  walkHours: 5,
  tags: ["australian-camp", "mardi"],
  paras: [
    "Sunrise from Australian Camp — Annapurna South, Machhapuchhre and Lamjung Himal glowing across the meadow — then a short walk along the ridge to the start of the Mardi trail.",
    "You pass the permit checkpost at <strong>Pothana (1,990 m)</strong> and climb to <strong>Pitam Deurali (2,100 m)</strong>, where the Mardi Himal trail turns north off the busy path into the forest.",
    "From here the trail climbs steadily along a narrow ridge through oak, maple and <strong>rhododendron</strong>, the trunks thick with moss, and the noise of the lower villages fades away.",
    "After four to five hours you reach <strong>Forest Camp (2,550 m)</strong>, a clearing deep in the woods. Overnight in a teahouse at Forest Camp.",
  ],
};

export const pitamLow: Stage = {
  key: "pitam-low",
  title: trek(PITAM_DEURALI, LOW_CAMP, "Forest Camp"),
  stay: LOW_CAMP,
  walkHours: 6,
  tags: ["mardi"],
  paras: [
    "A long day through the Mardi Himal forest, combining two short stages because the circuit has already done your acclimatisation for you.",
    "The trail leaves Pitam Deurali and climbs steadily along the ridge through dense oak and <strong>rhododendron</strong> forest, hung with moss and orchids, to <strong>Forest Camp (2,550 m)</strong> for lunch. The Himalayan monal and other pheasants are often seen in the undergrowth.",
    "In the afternoon the trees become shorter and more twisted past <strong>Rest Camp</strong> until, near the top of the forest, <strong>Machhapuchhre (6,993 m)</strong> suddenly fills the view ahead.",
    "You reach <strong>Low Camp (2,970 m)</strong> after six to seven hours. Overnight in a teahouse at Low Camp.",
  ],
};

export const lowLandruk: Stage = {
  key: "low-landruk",
  title: trek(LOW_CAMP, LANDRUK, "Forest Camp"),
  stay: LANDRUK,
  walkHours: 6,
  tags: ["mardi", "landruk"],
  paras: [
    "You leave the Mardi ridge the way you came, with a last look at Machhapuchhre from Low Camp, and descend through the forest to Forest Camp.",
    "Below <strong>Forest Camp (2,550 m)</strong> a side trail branches west and drops steeply through rhododendron, oak and bamboo towards the Modi Khola valley — a quiet path where you are more likely to meet herders than trekkers.",
    "The forest opens onto terraced fields above <strong>Landruk (1,565 m)</strong>, a long Gurung village with Annapurna South and Hiunchuli at the head of the valley and the houses of Ghandruk across the river.",
    "Around five to six hours, almost all downhill — 1,400 m of descent. Overnight in a teahouse in Landruk.",
  ],
};

// ---------------------------------------------------------------------------
// Annapurna Base Camp (the Sanctuary)
// ---------------------------------------------------------------------------

export const pokChhomrong: Stage = {
  key: "pok-chhomrong",
  title: `Drive from ${at(POKHARA_REST)} to Siwai and Trek to ${at(CHHOMRONG)}`,
  stay: CHHOMRONG,
  walkHours: 5,
  transport: "Jeep from Pokhara to Siwai",
  tags: ["abc", "jhinu"],
  paras: [
    "A morning drive into the Modi Khola valley: west from Pokhara to Nayapul, then up the river road past Birethanti and Syauli Bazaar to the road head at <strong>Siwai</strong>, about three hours in all.",
    "From Siwai you walk up the valley to <strong>New Bridge (1,340 m)</strong> and climb steeply to <strong>Jhinu Danda (1,780 m)</strong>, a village above the river with natural hot springs — you will stop at them on the way back down.",
    "The last section is a long stone staircase up to <strong>Chhomrong (2,170 m)</strong>, the last permanent village before the Annapurna Sanctuary, terraced down the hillside beneath <strong>Annapurna South</strong> and <strong>Hiunchuli</strong>, with Machhapuchhre across the valley.",
    "Around four to five hours on foot. Overnight in a teahouse in Chhomrong.",
  ],
};

export const pokGhandruk: Stage = {
  key: "pok-ghandruk",
  title: `Drive from ${at(POKHARA_REST)} to ${at(GHANDRUK)}`,
  stay: GHANDRUK,
  walkHours: 1,
  transport: "Jeep from Pokhara to Ghandruk",
  tags: ["ghandruk"],
  paras: [
    "A short drive after breakfast takes you back into the hills. The road heads west from Pokhara to <strong>Nayapul</strong>, then climbs the side of the Modi Khola valley through Kimche on a winding mountain road.",
    "You reach <strong>Ghandruk (1,940 m)</strong> around midday, three to four hours after leaving Pokhara — one of the largest <strong>Gurung</strong> villages in Nepal, a hillside of slate-roofed stone houses facing <strong>Annapurna South</strong>, <strong>Hiunchuli</strong> and <strong>Machhapuchhre</strong>.",
    "Spend the afternoon on foot exploring the village: the <strong>Gurung Museum</strong> with its traditional costumes and tools, the monastery above the lanes, and the viewpoint at the top of the village for sunset.",
    "Ghandruk is where the Annapurna Conservation Area Project began in 1986. Overnight in a teahouse in Ghandruk.",
  ],
};

export const tadChhomrong: Stage = {
  key: "tad-chhomrong",
  title: trek(TADAPANI, CHHOMRONG),
  stay: CHHOMRONG,
  walkHours: 5,
  tags: ["abc"],
  paras: [
    "Catch the sunrise on Machhapuchhre from Tadapani, then turn north towards the Annapurna Sanctuary.",
    "The trail drops steeply through rhododendron forest to the Kimrong Khola, passing the small settlements of <strong>Chhuile</strong> and <strong>Gurjung</strong> among terraced fields, with Annapurna South and Hiunchuli growing larger ahead.",
    "A final climb along the hillside brings you to <strong>Chhomrong (2,170 m)</strong>, a large Gurung village stepped down a steep slope, with the best bakery on the trail and a view straight up the Modi Khola gorge towards the sanctuary.",
    "Around four to five hours. The sanctuary checkpost is here, and your guide registers the group. Overnight in a teahouse in Chhomrong.",
  ],
};

export const ghanChhomrong: Stage = {
  key: "ghan-chhomrong",
  title: trek(GHANDRUK, CHHOMRONG, "Komrong Danda"),
  stay: CHHOMRONG,
  walkHours: 6,
  tags: ["ghandruk", "abc"],
  paras: [
    "A beautiful, little-used route between Ghandruk and the sanctuary trail. After sunrise from the village, you climb north through forest and pasture to the ridge at <strong>Komrong Danda (2,654 m)</strong>, with Annapurna South, Hiunchuli and Machhapuchhre ahead.",
    "The trail descends steeply on the far side through rhododendron forest to the <strong>Kimrong Khola</strong>, where there are tea shops by the bridge, then climbs through the terraced fields of Kimrong village.",
    "A final traverse brings you round the hillside to <strong>Chhomrong (2,170 m)</strong>, the last permanent village before the Annapurna Sanctuary, terraced down the slope beneath Annapurna South.",
    "Around six hours on foot. Overnight in a teahouse in Chhomrong.",
  ],
};

export const landrukChhomrong: Stage = {
  key: "landruk-chhomrong",
  title: trek(LANDRUK, CHHOMRONG, "Jhinu Danda"),
  stay: CHHOMRONG,
  walkHours: 6,
  tags: ["landruk", "abc", "jhinu"],
  paras: [
    "The trail leaves Landruk and contours north along the east side of the Modi Khola through terraced fields and forest to <strong>New Bridge (1,340 m)</strong>, where it crosses the river.",
    "A steep climb on the far side brings you to <strong>Jhinu Danda (1,780 m)</strong>, a hillside village with natural hot springs at the river below — save them for the way back. Stop for lunch with Annapurna South above.",
    "In the afternoon you tackle the long stone staircase up to <strong>Chhomrong (2,170 m)</strong>, the last permanent village before the Annapurna Sanctuary, where the sanctuary checkpost is.",
    "Around five to six hours. The view up the gorge to Machhapuchhre at sunset is worth the climb. Overnight in a teahouse in Chhomrong.",
  ],
};

export const chhBamboo: Stage = {
  key: "chh-bamboo",
  title: trek(CHHOMRONG, BAMBOO, "Sinuwa"),
  stay: BAMBOO,
  walkHours: 5,
  tags: ["abc"],
  paras: [
    "The day you enter the gorge that leads to the Annapurna Sanctuary. From Chhomrong you descend some two thousand stone steps to the suspension bridge over the <strong>Chhomrong Khola</strong>, then climb just as steeply up the far side to <strong>Sinuwa (2,340 m)</strong>.",
    "From Sinuwa the trail contours into the <strong>Modi Khola gorge</strong> through dense forest of oak, rhododendron and bamboo, with Machhapuchhre's ridges towering overhead and the river roaring far below.",
    "You reach <strong>Bamboo (2,310 m)</strong> after four to five hours, a small cluster of lodges in the forest.",
    "Above Chhomrong, meat is not sold on the sanctuary trail out of respect for local beliefs, so dinners are vegetarian from here. Overnight in a teahouse at Bamboo.",
  ],
};

export const chhDovan: Stage = {
  key: "chh-dovan",
  title: trek(CHHOMRONG, DOVAN, "Sinuwa and Bamboo"),
  stay: DOVAN,
  walkHours: 6,
  tags: ["abc"],
  paras: [
    "Descend the long stone staircase from Chhomrong to the <strong>Chhomrong Khola</strong> and climb the steps on the far side to <strong>Sinuwa (2,340 m)</strong>, where the trail turns into the Modi Khola gorge.",
    "The path runs through dense forest of oak, rhododendron and bamboo, with the river loud far below and Machhapuchhre's walls rising sheer above. You stop for lunch at <strong>Bamboo (2,310 m)</strong>.",
    "In the afternoon a steady climb through the forest brings you to <strong>Dovan (2,600 m)</strong>, a few lodges in a clearing, after five to six hours in total.",
    "From Chhomrong onwards meat is not served on the sanctuary trail out of respect for local beliefs, so expect vegetarian dinners. Overnight in a teahouse at Dovan.",
  ],
};

export const bamDeurali: Stage = {
  key: "bam-deurali",
  title: trek(BAMBOO, DEURALI, "Dovan and Himalaya"),
  stay: DEURALI,
  walkHours: 5,
  tags: ["abc"],
  paras: [
    "The trail climbs steadily up the Modi Khola gorge through bamboo and rhododendron forest to <strong>Dovan (2,600 m)</strong> and on to <strong>Himalaya (2,920 m)</strong>, where the forest starts to thin.",
    "Above Himalaya you pass <strong>Hinku Cave (3,170 m)</strong>, a huge overhanging boulder once used as a shelter by trekkers and herders, and climb out of the trees into a narrow, rock-walled valley with waterfalls pouring off the cliffs.",
    "You reach <strong>Deurali (3,230 m)</strong> after five to six hours, the last lodges below the sanctuary.",
    "In late winter and spring the section above Deurali can carry avalanche risk; your guide checks conditions with the lodges each morning. Overnight in a teahouse at Deurali.",
  ],
};

export const bamHimalaya: Stage = {
  key: "bam-himalaya",
  title: trek(BAMBOO, HIMALAYA, "Dovan"),
  stay: HIMALAYA,
  walkHours: 4,
  tags: ["abc"],
  paras: [
    "A deliberately short day on the slower 'complete' version of the sanctuary trek, which gives you three nights between the gorge and base camp instead of two.",
    "The trail climbs gently through bamboo, rhododendron and oak forest up the Modi Khola gorge to <strong>Dovan (2,600 m)</strong>, where there is a small shrine to the goddess of the sanctuary.",
    "Beyond Dovan the forest becomes wetter and mossier, with waterfalls on the far side of the gorge and langur monkeys in the trees.",
    "You reach <strong>Himalaya (2,920 m)</strong> after three to four hours, a small lodge stop where the gorge begins to open. Spend the afternoon resting and reading, or walk a little further up the trail to help acclimatise. Overnight in a teahouse at Himalaya.",
  ],
};

export const himMBC: Stage = {
  key: "him-mbc",
  title: trek(HIMALAYA, MBC, "Deurali"),
  stay: MBC,
  walkHours: 5,
  tags: ["abc", "mbc-night"],
  paras: [
    "The day you enter the Annapurna Sanctuary itself. From Himalaya the trail climbs past <strong>Hinku Cave (3,170 m)</strong>, a giant overhanging boulder, and out of the forest to <strong>Deurali (3,230 m)</strong>.",
    "Above Deurali the valley narrows between rock walls streaked with waterfalls. This is the section where avalanche debris can lie on the trail in spring, and your guide checks conditions with the lodges before you set off.",
    "Then the walls open and you walk into the great amphitheatre of the sanctuary to <strong>Machhapuchhre Base Camp (3,700 m)</strong>, directly beneath the fishtail peak.",
    "Around four to five hours. Spending a night here, rather than walking straight through to ABC, gives you sunset and sunrise on Machhapuchhre and an easy morning tomorrow. Overnight in a teahouse at Machhapuchhre Base Camp.",
  ],
};

export const mbcABC: Stage = {
  key: "mbc-abc",
  title: trek(MBC, ABC),
  stay: ABC,
  walkHours: 3,
  tags: ["abc", "mbc-night"],
  paras: [
    "Sunrise on <strong>Machhapuchhre</strong> from its own base camp, then a short, gentle climb across the floor of the sanctuary to Annapurna Base Camp.",
    "The trail follows the grassy ablation valley beside the moraine for about two hours, with the peaks closing in around you, to <strong>Annapurna Base Camp (4,130 m)</strong>, a cluster of lodges on the lip of the South Annapurna Glacier.",
    "With the whole afternoon free, walk up the moraine for the view down onto the glacier and up to the south face of <strong>Annapurna I (8,091 m)</strong>. The memorial chortens nearby include one to the mountaineer Anatoli Boukreev, who died on Annapurna in 1997.",
    "Stay out for sunset as the last light leaves the summits. Overnight in a teahouse at Annapurna Base Camp.",
  ],
};

export const deuABC: Stage = {
  key: "deu-abc",
  title: trek(DEURALI, ABC, "Machhapuchhre Base Camp (3,700 m)"),
  stay: ABC,
  walkHours: 5,
  tags: ["abc"],
  paras: [
    "The day you walk into the Annapurna Sanctuary. Leave Deurali early, while the snow above is still frozen, and follow the narrow valley between rock walls and waterfalls.",
    "After two to three hours the valley opens and you reach <strong>Machhapuchhre Base Camp (3,700 m)</strong>, directly below the fishtail peak. Above it the trail climbs gently across grassy moraine with the mountains closing in on all sides.",
    "You arrive at <strong>Annapurna Base Camp (4,130 m)</strong> around midday, in a vast amphitheatre ringed by <strong>Annapurna I (8,091 m)</strong>, Annapurna South, Hiunchuli, Gangapurna, Annapurna III and Machhapuchhre.",
    "Around four to five hours. Spend the afternoon on the moraine above the South Annapurna Glacier and stay out for sunset. Overnight in a teahouse at Annapurna Base Camp.",
  ],
};

export const dovanABC: Stage = {
  key: "dovan-abc",
  title: trek(DOVAN, ABC, "Machhapuchhre Base Camp (3,700 m)"),
  stay: ABC,
  walkHours: 7,
  tags: ["abc"],
  paras: [
    "A big day into the Annapurna Sanctuary, made possible by the acclimatisation you built on the circuit. Leave Dovan early and climb through forest to <strong>Himalaya (2,920 m)</strong> and past the overhanging boulder of <strong>Hinku Cave</strong>.",
    "Above <strong>Deurali (3,230 m)</strong> the trees end and the trail follows a narrow, rock-walled valley streaked with waterfalls. In spring your guide checks the avalanche conditions here before the group sets off.",
    "The walls open at <strong>Machhapuchhre Base Camp (3,700 m)</strong>, and a final gentle climb across the moraine brings you to <strong>Annapurna Base Camp (4,130 m)</strong>, ringed by Annapurna I, Annapurna South, Hiunchuli and Machhapuchhre.",
    "Around seven hours. Stay out for sunset on Annapurna I. Overnight in a teahouse at Annapurna Base Camp.",
  ],
};

export const abcBamboo: Stage = {
  key: "abc-bamboo",
  title: trek(ABC, BAMBOO),
  stay: BAMBOO,
  walkHours: 6,
  tags: ["abc"],
  paras: [
    "Be outside before dawn for the sunrise you have walked all this way for: the first light hits the summit of <strong>Annapurna I (8,091 m)</strong>, then spreads to Annapurna South, Hiunchuli and the fishtail of Machhapuchhre, while the sanctuary floor stays in deep blue shadow.",
    "After breakfast you retrace your steps across the sanctuary to Machhapuchhre Base Camp and down the narrow valley past Deurali and Hinku Cave.",
    "The descent continues through the forest of the Modi Khola gorge past <strong>Himalaya</strong> and <strong>Dovan</strong> to <strong>Bamboo (2,310 m)</strong>.",
    "Around six to seven hours, nearly all downhill — 1,800 m of descent. Overnight in a teahouse at Bamboo.",
  ],
};

export const bamJhinu: Stage = {
  key: "bam-jhinu",
  title: trek(BAMBOO, JHINU, "Chhomrong"),
  stay: JHINU,
  walkHours: 5,
  tags: ["abc", "jhinu"],
  paras: [
    "You walk out of the Modi Khola gorge through bamboo and rhododendron forest to <strong>Sinuwa</strong>, then down and up the stone steps across the Chhomrong Khola to <strong>Chhomrong (2,170 m)</strong> for lunch — the last big climb of this section.",
    "From Chhomrong a steep staircase descends through the terraces to <strong>Jhinu Danda (1,780 m)</strong>.",
    "Leave your bags at the lodge and walk 20 minutes down to the <strong>natural hot springs</strong> beside the Modi Khola, where pools of warm water sit right on the riverbank — the reward everyone has been waiting for since base camp.",
    "Around five hours. Overnight in a teahouse in Jhinu Danda.",
  ],
};

export const jhinuPokhara: Stage = toPokhara(
  "jhinu-pokhara",
  {
    title: `Trek from ${at(JHINU)} to Siwai and Drive to ${at(POKHARA)}`,
    walkHours: 2,
    transport: "Jeep from Siwai to Pokhara",
    tags: ["jhinu"],
    paras: [
      "A last early dip in the hot springs if you want one, then an easy walk out of the hills. The trail descends from Jhinu Danda to <strong>New Bridge (1,340 m)</strong> and follows the Modi Khola downstream through terraced fields and small villages.",
      "After an hour and a half to two hours on foot you reach the road head at <strong>Siwai</strong>, where your jeep is waiting.",
      "The drive runs down the Modi Khola valley past Syauli Bazaar and Birethanti to Nayapul, then along the highway to <strong>Pokhara (822 m)</strong>, about three hours in all.",
    ],
  },
  true,
);

export const bamJhinuPokhara: Stage = toPokhara(
  "bam-jhinu-pokhara",
  {
    title: `Trek from ${at(BAMBOO)} to ${at(JHINU)} and Drive to ${at(POKHARA)}`,
    walkHours: 6,
    transport: "Jeep from Siwai to Pokhara",
    tags: ["abc", "jhinu"],
    paras: [
      "The final day combines the walk out of the gorge with the drive back to Pokhara, so start early.",
      "From Bamboo the trail runs out of the forest to <strong>Sinuwa</strong>, then crosses the Chhomrong Khola and climbs the steps to <strong>Chhomrong (2,170 m)</strong> before dropping steeply to <strong>Jhinu Danda (1,780 m)</strong>, around four to five hours from Bamboo.",
      "If time allows, take a quick soak in the <strong>hot springs</strong> by the river below Jhinu, then walk on down the valley to the road head at Siwai.",
      "Your jeep follows the Modi Khola valley to Nayapul and on to <strong>Pokhara (822 m)</strong>, about three hours by road.",
    ],
  },
  true,
);

export const jhinuRest: Stage = {
  key: "jhinu-rest",
  title: `Rest Day at the Hot Springs in ${at(JHINU)}`,
  stay: JHINU,
  walkHours: 1,
  tags: ["jhinu"],
  paras: [
    "A deliberate day off after the sanctuary — on a trek of this length, a full rest day in the warm air at 1,780 m does more for your legs than any number of short days.",
    "The <strong>hot springs</strong> are a 20-minute walk below the village: pools of naturally heated water on the bank of the Modi Khola, best enjoyed in the morning before the day trekkers arrive, and again at dusk.",
    "Use the rest of the day for laundry, charging, reading on the lodge terrace and eating well. If you would rather keep moving, your guide can take you up to <strong>Chhomrong</strong> for the view up the gorge, or to the terraced fields around the village.",
    "Overnight in a teahouse in Jhinu Danda.",
  ],
};

export const jhinuLandruk: Stage = {
  key: "jhinu-landruk",
  title: trek(JHINU, LANDRUK, "New Bridge"),
  stay: LANDRUK,
  walkHours: 4,
  tags: ["jhinu", "landruk"],
  paras: [
    "Take an early soak in the hot springs below Jhinu, then cross to the other side of the Modi Khola valley.",
    "The trail descends to <strong>New Bridge (1,340 m)</strong>, crosses the river, and follows the east bank south through terraced fields, small hamlets and patches of forest, with Annapurna South at the head of the valley behind you.",
    "A final climb brings you to <strong>Landruk (1,565 m)</strong>, a long Gurung village looking across the valley at Ghandruk.",
    "Around three to four hours on foot, leaving a relaxed afternoon in one of the quieter villages of the region before the climb onto the Mardi Himal ridge. Overnight in a teahouse in Landruk.",
  ],
};

// ---------------------------------------------------------------------------
// Tilicho Lake, Ice Lake and rest days
// ---------------------------------------------------------------------------

const TILICHO_LAKE = { name: "Tilicho Lake", elevation: 4919 };

export const manangTilichoBC: Stage = {
  key: "manang-tilicho-bc",
  title: trek(MANANG, TILICHO_BC, "Khangsar and Shree Kharka"),
  stay: TILICHO_BC,
  walkHours: 7,
  tags: ["circuit", "tilicho"],
  paras: [
    "The day you leave the main circuit and head west towards Tilicho Lake. The trail crosses the Marsyangdi below Manang and climbs gently to <strong>Khangsar (3,734 m)</strong>, the last village in the valley, a cluster of stone houses with a small gompa.",
    "Above Khangsar the path climbs past an old monastery to the pastures of <strong>Shree Kharka (4,060 m)</strong>, where you stop for lunch with Gangapurna and the Grande Barrière ridge across the valley.",
    "The afternoon traverses a long scree slope high above the Khangsar Khola — the trail is narrow and exposed to rockfall in places, so your guide keeps the group moving and spaced out — to reach <strong>Tilicho Base Camp (4,150 m)</strong> beneath the walls of Tilicho Peak.",
    "Around seven hours. Early dinner and an early night before the lake. Overnight in a lodge at Tilicho Base Camp.",
  ],
};

export const manangShreeKharka: Stage = {
  key: "manang-shree-kharka",
  title: trek(MANANG, SHREE_KHARKA, "Khangsar"),
  stay: SHREE_KHARKA,
  walkHours: 5,
  tags: ["circuit", "tilicho"],
  paras: [
    "The slower, safer way to Tilicho: two short days to base camp instead of one long one, which lets your body adjust before the climb to the lake.",
    "You cross the Marsyangdi below Manang and follow the valley west to <strong>Khangsar (3,734 m)</strong>, the last permanent village, where stone houses are stacked against the hillside and yaks graze the barley fields in autumn.",
    "Above the village the trail passes an old gompa and climbs steadily onto open pasture to <strong>Shree Kharka (4,060 m)</strong>, a small group of lodges with Gangapurna, Annapurna III and the Grande Barrière ridge filling the view.",
    "Around four to five hours, with the afternoon free to rest and take a short walk uphill. Overnight in a lodge at Shree Kharka.",
  ],
};

export const shreeKharkaBC: Stage = {
  key: "shree-kharka-bc",
  title: trek(SHREE_KHARKA, TILICHO_BC),
  stay: TILICHO_BC,
  walkHours: 3,
  tags: ["tilicho"],
  paras: [
    "A short day, but one with a famous stretch of trail. Beyond Shree Kharka the path drops to the Khangsar Khola and then traverses a long, steep scree slope where landslides are common.",
    "The trail is narrow and loose in places, with eroded rock pinnacles above and the river far below. Your guide keeps the group moving across it in the calm of the morning, spaced out and without stopping, before any wind or sun loosens the stones.",
    "You reach <strong>Tilicho Base Camp (4,150 m)</strong> by late morning after three to four hours, a cluster of lodges in a bowl beneath the ice of Tilicho Peak.",
    "Spend the afternoon resting, drinking plenty and walking a little way up the trail towards the lake to acclimatise. Overnight in a lodge at Tilicho Base Camp.",
  ],
};

export const tilichoLake: Stage = {
  key: "tilicho-lake",
  title: `Hike to ${TILICHO_LAKE.name} (${m(TILICHO_LAKE.elevation)}) and Trek to ${at(SHREE_KHARKA)}`,
  stay: SHREE_KHARKA,
  walkHours: 8,
  highPoint: TILICHO_LAKE,
  tags: ["tilicho"],
  paras: [
    "The highlight of the detour. You start by headlamp at around 5 a.m. and climb a long series of switchbacks up the moraine, gaining almost 800 m in three to four hours in the thin air.",
    "The trail tops out on the shore of <strong>Tilicho Lake (4,919 m)</strong>, often called the highest lake of its size in the world: a vast sheet of turquoise water (frozen solid from December to April) held beneath the glaciers of <strong>Tilicho Peak (7,134 m)</strong>, with the Grande Barrière ridge running along its far shore.",
    "After time at the lake you descend the same way to base camp for lunch, then retrace the scree traverse back to <strong>Shree Kharka (4,060 m)</strong>.",
    "Around eight hours in all — a long, high day that also does your acclimatisation for the Thorong La. Overnight in a lodge at Shree Kharka.",
  ],
};

export const shreeKharkaYak: Stage = {
  key: "shree-kharka-yak",
  title: trek(SHREE_KHARKA, YAK_KHARKA),
  stay: YAK_KHARKA,
  walkHours: 6,
  tags: ["tilicho"],
  paras: [
    "You rejoin the Annapurna Circuit without dropping back to Manang, on a high trail that crosses the ridge between the Khangsar and Jarsang valleys.",
    "From Shree Kharka the path descends towards <strong>Old Khangsar</strong>, then climbs north through juniper and open pasture onto the ridge, with Gangapurna, Annapurna III and Chulu West all in view and blue sheep often grazing the slopes.",
    "On the far side the trail drops gently through yak pastures to <strong>Yak Kharka (4,050 m)</strong>, where you are back on the main route to the Thorong La.",
    "Around five to six hours. You arrive with your body already used to sleeping at 4,000 m after the Tilicho nights, which makes the next two days much easier. Overnight in a lodge at Yak Kharka.",
  ],
};

export const manangIceLake: Stage = {
  key: "manang-ice-lake",
  title: `Hike to Ice Lake (4,600 m) and Return to ${at(MANANG)}`,
  stay: MANANG,
  walkHours: 7,
  highPoint: { name: "Ice Lake", elevation: 4600 },
  tags: ["circuit", "acclimatisation"],
  paras: [
    "A second acclimatisation day in Manang, spent on the hardest and finest day hike in the valley.",
    "The trail climbs steeply from the village of <strong>Braga</strong> up the hillside north of the Marsyangdi, gaining more than 1,000 m on grassy slopes and through a few herders' shelters. The view grows with every step — the whole Annapurna wall from Annapurna II to Gangapurna, with Tilicho Peak to the west.",
    "After three to four hours you reach the <strong>Ice Lake (Kicho Tal, 4,600 m)</strong>, a small, often frozen lake in a high bowl, and the highest point you will have reached so far.",
    "You descend the same way to Manang for the afternoon. Around six to seven hours — tiring, but the best possible preparation for Tilicho Lake and the Thorong La. Overnight in a lodge in Manang.",
  ],
};

export const tatRest: Stage = {
  key: "tat-rest",
  title: `Rest Day at the Hot Springs in ${at(TATOPANI)}`,
  stay: TATOPANI,
  walkHours: 1,
  tags: ["tatopani"],
  paras: [
    "A full day off in the warmth of the Kali Gandaki valley, after the cold and altitude of Tilicho and the Thorong La. On a trek of this length, a proper rest here pays off for the rest of the journey.",
    "The <strong>hot springs</strong> are a few minutes from the lodges on the riverbank — best early in the morning and again at dusk, when the pools are quiet.",
    "Use the rest of the day for laundry, charging, reading in the lodge garden and eating well: Tatopani's lodges are known for their fresh oranges, bananas and apple pie.",
    "If you want a short walk, your guide can take you along the river to the suspension bridge or up to the terraces above the village. Overnight in a lodge in Tatopani.",
  ],
};

export const jomMarpha: Stage = {
  key: "jom-marpha",
  title: trek(JOMSOM, MARPHA, "Thini and Dhumba Lake"),
  stay: MARPHA,
  walkHours: 4,
  tags: ["jomsom", "marpha"],
  paras: [
    "A short, unhurried day on the quiet east bank of the Kali Gandaki rather than the road.",
    "From Jomsom you cross the river to <strong>Thini</strong>, one of the oldest villages in the valley, and climb to <strong>Dhumba Lake</strong>, a small sacred lake below Nilgiri with a monastery on the hill above it.",
    "The trail then contours south through juniper and apple orchards and crosses back over the river to <strong>Marpha (2,670 m)</strong>, a whitewashed Thakali village of flagstone lanes and flat roofs stacked with firewood.",
    "Around three to four hours, leaving the afternoon to climb to the monastery above the village and try the local apple pie and apple brandy. Overnight in a lodge in Marpha.",
  ],
};

// ---------------------------------------------------------------------------
// Khopra Danda (as on our Khopra Ridge Trek)
// ---------------------------------------------------------------------------

export const tadBayeli: Stage = {
  key: "tad-bayeli",
  title: trek(TADAPANI, BAYELI_KHARKA, "Isharu and Dobato"),
  stay: BAYELI_KHARKA,
  walkHours: 6,
  tags: ["khopra"],
  paras: [
    "The day you leave the busy Poon Hill trail for the quiet community route to Khopra. From Tadapani the path climbs north-west through dense rhododendron and oak forest to <strong>Isharu (3,200 m)</strong>.",
    "Above Isharu you reach the ridge at <strong>Dobato (3,450 m)</strong>, where a short climb to the Mulde viewpoint gives a sweeping view of Dhaulagiri, the Annapurnas and Machhapuchhre.",
    "The trail then follows the ridge through moss-hung forest to <strong>Bayeli Kharka (3,420 m)</strong>, a high pasture used by herders in summer, with only a handful of lodges.",
    "Around five to six hours. Expect few other trekkers from here to Swanta. Overnight in a lodge at Bayeli Kharka.",
  ],
};

export const bayeliChistibung: Stage = {
  key: "bayeli-chistibung",
  title: trek(BAYELI_KHARKA, CHISTIBUNG),
  stay: CHISTIBUNG,
  walkHours: 4,
  tags: ["khopra"],
  paras: [
    "A short, beautiful forest day along the ridge towards Khopra.",
    "The trail descends gently through rhododendron, oak and fir forest, crossing streams and small clearings where yaks and buffalo graze, with occasional glimpses of Annapurna South through the trees.",
    "You reach <strong>Chistibung (3,000 m)</strong> after three to four hours — a community-run lodge in a clearing, part of the network that the villages of the area built to bring trekkers onto this route.",
    "Spend the afternoon resting, walking in the forest, or watching the light change on the peaks above the clearing. Overnight in the community lodge at Chistibung.",
  ],
};

export const chistibungKhopra: Stage = {
  key: "chistibung-khopra",
  title: trek(CHISTIBUNG, KHOPRA),
  stay: KHOPRA,
  walkHours: 4,
  tags: ["khopra"],
  paras: [
    "A steady climb out of the forest onto the open ridge of Khopra Danda.",
    "The trail climbs through the last of the rhododendrons and then onto grassy slopes above the tree line. As you gain height the view opens dramatically to the west, where <strong>Dhaulagiri (8,167 m)</strong> stands across the deep cleft of the Kali Gandaki.",
    "You reach <strong>Khopra Danda (3,660 m)</strong> after three to four hours, a community lodge on the crest of the ridge with one of the great Himalayan panoramas: Dhaulagiri, Tukuche Peak, Nilgiri, <strong>Annapurna South</strong> and Hiunchuli, with Annapurna I glimpsed behind.",
    "Stay out for the sunset, which turns the whole Dhaulagiri massif pink. Overnight in the community lodge at Khopra Danda.",
  ],
};

export const khopraKhayer: Stage = {
  key: "khopra-khayer",
  title: `Hike to Khayer Lake (4,660 m) and Return to ${at(KHOPRA)}`,
  stay: KHOPRA,
  walkHours: 8,
  highPoint: { name: "Khayer Lake", elevation: 4660 },
  tags: ["khopra"],
  paras: [
    "A long, high day hike to a sacred lake beneath Annapurna South. You leave Khopra early and follow the ridge north, climbing steadily over open slopes towards the glaciers.",
    "After four to five hours you reach <strong>Khayer Lake (4,660 m)</strong>, a glacial lake in a high, bare bowl directly below <strong>Annapurna South</strong> and Fang. Hindu pilgrims walk here for the full-moon festival of Janai Purnima in August, and prayer flags and tridents mark the shore.",
    "The return is by the same route, with Dhaulagiri in front of you the whole way down to Khopra.",
    "Around eight hours in total. This is optional: if the weather is poor or you would rather rest, the day can be spent on the ridge at Khopra. Overnight in the community lodge at Khopra Danda.",
  ],
};

export const khopraSwanta: Stage = {
  key: "khopra-swanta",
  title: trek(KHOPRA, SWANTA),
  stay: SWANTA,
  walkHours: 5,
  tags: ["khopra"],
  paras: [
    "A last sunrise over Dhaulagiri from Khopra, then a long descent off the south-west side of the ridge.",
    "The trail drops steeply through rhododendron and oak forest, losing nearly 1,500 m, past summer pastures and the occasional herders' hut, with views across the Kali Gandaki to the Dhaulagiri range.",
    "The forest gives way to terraced fields at <strong>Swanta (2,200 m)</strong>, a Magar village that sees few trekkers, where most families farm millet, maize and potatoes.",
    "Around five hours, mostly downhill — trekking poles help. Overnight in a lodge in Swanta.",
  ],
};

export const swantaUlleri: Stage = {
  key: "swanta-ulleri",
  title: trek(SWANTA, ULLERI, "Ghorepani"),
  stay: ULLERI,
  walkHours: 6,
  tags: ["khopra"],
  paras: [
    "The trail climbs out of Swanta through terraces and forest to <strong>Chitre</strong>, rejoining the main Poon Hill trail, and continues through rhododendron forest to <strong>Ghorepani (2,860 m)</strong> for lunch.",
    "In the afternoon you descend east through the forest to <strong>Banthanti</strong> and then down the top of the famous stone staircase to <strong>Ulleri (2,070 m)</strong>, a Magar village spread across the hillside with Annapurna South and Hiunchuli above.",
    "Around six hours, with a good climb in the morning and a long descent after lunch.",
    "Ulleri is a pleasant, quiet place to spend the last night of this section, with lodges that look straight across the valley. Overnight in a lodge in Ulleri.",
  ],
};

export const ulleriPokhara = (end: boolean): Stage =>
  toPokhara(
    "ulleri-pokhara",
    {
      title: `Trek from ${at(ULLERI)} to Nayapul (1,070 m) and Drive to ${at(POKHARA)}`,
      walkHours: 4,
      transport: "Drive from Nayapul to Pokhara",
      tags: ["nayapul"],
      paras: [
        "The last stretch of the stone staircase, down from Ulleri through terraced fields to <strong>Tikhedhunga (1,540 m)</strong> on the Bhurungdi Khola.",
        "The trail follows the river through Hile and Sudame, past water mills and village tea shops, to <strong>Birethanti (1,025 m)</strong>, where you check out of the Annapurna Conservation Area, and on to <strong>Nayapul (1,070 m)</strong> on the highway.",
        "Around three to four hours on foot. Your vehicle is waiting at Nayapul for the hour-and-a-half drive to <strong>Pokhara (822 m)</strong>.",
      ],
    },
    end,
  );

// ---------------------------------------------------------------------------
// Foothill links for the longer combinations
// ---------------------------------------------------------------------------

export const landrukGhandruk: Stage = {
  key: "landruk-ghandruk",
  title: trek(LANDRUK, GHANDRUK),
  stay: GHANDRUK,
  walkHours: 3,
  tags: ["landruk", "ghandruk"],
  paras: [
    "A short walk across the Modi Khola valley from Landruk to its larger neighbour.",
    "The trail descends through terraced fields to a suspension bridge over the <strong>Modi Khola</strong>, then climbs steeply up the far side through millet terraces and small hamlets.",
    "You reach <strong>Ghandruk (1,940 m)</strong> after two to three hours — one of the largest <strong>Gurung</strong> villages in Nepal, its slate-roofed houses facing Annapurna South, Hiunchuli and Machhapuchhre.",
    "Spend the afternoon in the village: the <strong>Gurung Museum</strong>, the monastery above the lanes, and the viewpoint at the top of the village for sunset. Overnight in a lodge in Ghandruk.",
  ],
};

export const highForest: Stage = {
  key: "high-forest",
  title: trek(HIGH_CAMP, FOREST_CAMP, "Low Camp"),
  stay: FOREST_CAMP,
  walkHours: 5,
  tags: ["mardi"],
  paras: [
    "A last sunrise on Machhapuchhre from High Camp, then a long descent back down the Mardi Himal ridge.",
    "The trail follows the open crest past <strong>Badal Danda</strong> to <strong>Low Camp (2,970 m)</strong>, where you stop for tea with the fishtail peak behind you for the last time.",
    "Below Low Camp you re-enter the forest of gnarled, moss-hung rhododendrons, descending past Rest Camp to <strong>Forest Camp (2,550 m)</strong>.",
    "Around five hours, nearly all downhill. The afternoon is quiet and green after the high ridge. Overnight in a lodge at Forest Camp.",
  ],
};

export const forestAus: Stage = {
  key: "forest-aus",
  title: trek(FOREST_CAMP, AUSTRALIAN_CAMP, "Pitam Deurali"),
  stay: AUSTRALIAN_CAMP,
  walkHours: 4,
  tags: ["mardi", "australian-camp"],
  paras: [
    "The trail leaves the Mardi Himal forest along the narrow ridge, descending through oak and rhododendron to the saddle at <strong>Pitam Deurali (2,100 m)</strong>.",
    "From here you join the main trail south past the permit checkpost at <strong>Pothana (1,990 m)</strong>, a Gurung settlement with views back to Annapurna South and Machhapuchhre.",
    "Half an hour on you reach <strong>Australian Camp (2,060 m)</strong>, a broad grassy meadow on the ridge with one of the widest Annapurna panoramas near Pokhara.",
    "Around three to four hours, leaving a relaxed afternoon on the lawn and a sunset over the whole range. Overnight in a lodge at Australian Camp.",
  ],
};

export const ausDhampus: Stage = {
  key: "aus-dhampus",
  title: trek(AUSTRALIAN_CAMP, DHAMPUS),
  stay: DHAMPUS,
  walkHours: 2,
  tags: ["australian-camp", "dhampus"],
  paras: [
    "An easy foothill day to wind down at the end of a long journey. Watch the sunrise from Australian Camp — Annapurna South, Machhapuchhre, Annapurna II and Lamjung Himal turning pink across the meadow — and take a slow breakfast on the lawn.",
    "The trail then descends gently through forest and fields to <strong>Dhampus (1,650 m)</strong>, a large Gurung village spread along a ridge, in around two hours.",
    "Spend the afternoon walking through the village and its terraced fields, past stone houses and small farms, with the Annapurna range above the rooftops.",
    "Dhampus has some of the best sunset and sunrise views in the Pokhara foothills, and it makes a peaceful last night in the hills. Overnight in a lodge in Dhampus.",
  ],
};

export const dhampusPokhara: Stage = toPokhara(
  "dhampus-pokhara",
  {
    title: `Trek from ${at(DHAMPUS)} to Phedi (1,130 m) and Drive to ${at(POKHARA)}`,
    walkHours: 2,
    transport: "Drive from Phedi to Pokhara",
    tags: ["dhampus"],
    paras: [
      "A final sunrise over the Annapurnas from Dhampus, then the last walk of the trek: a long flight of stone steps down through terraced farmland and small hamlets to <strong>Phedi (1,130 m)</strong> on the Baglung road.",
      "The descent takes around an hour and a half, through fields of rice and millet and past village houses where the trail is still the main road.",
      "At Phedi your vehicle is waiting for the short drive along the Yamdi Khola into <strong>Pokhara (822 m)</strong>, around 40 minutes.",
    ],
  },
  true,
);

// ---------------------------------------------------------------------------
// Annapurna Base Camp treks from Pokhara: trailheads, faster sanctuary stages
// and the links between the sanctuary, Poon Hill, Khopra and Mardi Himal.
// Day 1 of these treks also gets the Pokhara pickup paragraph from buildDays.
// ---------------------------------------------------------------------------

export const pokSinuwa: Stage = {
  key: "pok-sinuwa",
  title: `Drive from ${at(POKHARA)} to Siwai and Trek to ${at(SINUWA)} via Chhomrong`,
  stay: SINUWA,
  walkHours: 6,
  transport: "Jeep from Pokhara to Siwai",
  tags: ["abc", "jhinu"],
  paras: [
    "A long first day that takes you to the mouth of the gorge. The jeep heads west from Pokhara to Nayapul, then up the Modi Khola road past Birethanti and Syauli Bazaar to the road head at <strong>Siwai</strong>, about three hours in all.",
    "From Siwai you walk up the valley to <strong>New Bridge (1,340 m)</strong> and climb to <strong>Jhinu Danda (1,780 m)</strong>, whose hot springs by the river wait for the way back. A long stone staircase then brings you up to <strong>Chhomrong (2,170 m)</strong>, the last Gurung village before the sanctuary, for a late lunch below Annapurna South and Hiunchuli.",
    "After lunch the trail drops down some two thousand steps to the suspension bridge over the <strong>Chhomrong Khola</strong> and climbs just as steeply up the far side to <strong>Sinuwa (2,340 m)</strong>.",
    "Around six hours on foot, with the hardest staircase saved for the end. From Chhomrong onwards meat is not served on the sanctuary trail, so dinners are vegetarian. Overnight in a teahouse in Sinuwa.",
  ],
};

export const sinMBC: Stage = {
  key: "sin-mbc",
  title: trek(SINUWA, MBC, "Bamboo and Deurali"),
  stay: MBC,
  walkHours: 8,
  tags: ["abc", "mbc-night"],
  paras: [
    "The big climb of the short itinerary: almost 1,400 m of ascent from the mouth of the gorge to the entrance of the Annapurna Sanctuary, so you set off at first light.",
    "The trail contours into the <strong>Modi Khola gorge</strong> through oak, rhododendron and bamboo forest to <strong>Bamboo (2,310 m)</strong> and climbs on past <strong>Dovan (2,600 m)</strong> to <strong>Himalaya (2,920 m)</strong>, where you stop for lunch.",
    "Above Himalaya you pass the overhanging boulder of <strong>Hinku Cave (3,170 m)</strong> and leave the trees behind at <strong>Deurali (3,230 m)</strong>. The last two hours follow a narrow valley between rock walls and waterfalls — the section where your guide checks avalanche conditions in late winter and spring — before it opens into the sanctuary.",
    "Seven to eight hours after leaving Sinuwa you reach <strong>Machhapuchhre Base Camp (3,700 m)</strong>, directly beneath the fishtail peak. Take the rest of the day slowly and drink plenty. Overnight in a teahouse at Machhapuchhre Base Camp.",
  ],
};

export const mbcAbcBamboo: Stage = {
  key: "mbc-abc-bamboo",
  title: `Trek from ${at(MBC)} to ${at(ABC)} for Sunrise and Descend to ${at(BAMBOO)}`,
  stay: BAMBOO,
  walkHours: 8,
  highPoint: { name: ABC.name, elevation: ABC.elevation },
  tags: ["abc", "mbc-night"],
  paras: [
    "The day the whole trek is built around. You leave Machhapuchhre Base Camp by headlamp at around 4:30 a.m. and walk for about two hours across the frozen floor of the sanctuary, beside the moraine, to <strong>Annapurna Base Camp (4,130 m)</strong>.",
    "Sunrise is the reward: the first light strikes the south face of <strong>Annapurna I (8,091 m)</strong>, then Annapurna South, Hiunchuli, Gangapurna and the fishtail of <strong>Machhapuchhre</strong>, while the glacier below stays in blue shadow. There is time to visit the memorial chortens and the viewpoint over the South Annapurna Glacier.",
    "After breakfast you walk back down past Machhapuchhre Base Camp, through the narrow valley to Deurali and Hinku Cave, and into the forest of the Modi Khola gorge past Himalaya and Dovan.",
    "You reach <strong>Bamboo (2,310 m)</strong> after seven to eight hours in all, almost 1,900 m below base camp. Overnight in a teahouse at Bamboo.",
  ],
};

export const sinDeurali: Stage = {
  key: "sin-deurali",
  title: trek(SINUWA, DEURALI, "Bamboo and Himalaya"),
  stay: DEURALI,
  walkHours: 6,
  tags: ["abc"],
  paras: [
    "From Sinuwa the trail turns into the <strong>Modi Khola gorge</strong>, contouring through dense forest of oak, rhododendron and bamboo with the river roaring far below and the ridges of Machhapuchhre towering overhead.",
    "You pass <strong>Bamboo (2,310 m)</strong> and climb steadily to <strong>Dovan (2,600 m)</strong>, with its small shrine to the goddess of the sanctuary, and on to <strong>Himalaya (2,920 m)</strong> for lunch. Langur monkeys are often seen in the trees.",
    "Above Himalaya the forest thins. You pass <strong>Hinku Cave (3,170 m)</strong>, a giant overhanging boulder once used as a shelter, and climb out of the trees into a rock-walled valley streaked with waterfalls.",
    "Around six hours after leaving Sinuwa you reach <strong>Deurali (3,230 m)</strong>, the last lodges below the sanctuary. In late winter and spring your guide checks avalanche conditions above here with the lodges each morning. Overnight in a teahouse at Deurali.",
  ],
};

export const pokKimcheGhandruk: Stage = {
  key: "pok-kimche-ghandruk",
  title: `Drive from ${at(POKHARA)} to Kimche (1,640 m) and Trek to ${at(GHANDRUK)}`,
  stay: GHANDRUK,
  walkHours: 2,
  transport: "Jeep from Pokhara to Kimche",
  tags: ["ghandruk"],
  paras: [
    "The jeep heads west from Pokhara along the Baglung highway to <strong>Nayapul</strong>, then turns up the Modi Khola valley through Birethanti and Syauli Bazaar and climbs the hillside road to <strong>Kimche (1,640 m)</strong>, about two and a half hours in all.",
    "From Kimche a stone trail climbs through terraced millet and rice fields for an hour to an hour and a half to <strong>Ghandruk (1,940 m)</strong>, one of the largest <strong>Gurung</strong> villages in Nepal, its slate-roofed houses facing <strong>Annapurna South</strong>, <strong>Hiunchuli</strong> and <strong>Machhapuchhre</strong>.",
    "Spend the afternoon in the village: the <strong>Gurung Museum</strong> with its traditional costumes and tools, the monastery above the lanes, and the viewpoint at the top of the village for sunset. Many families here have served in the Gurkha regiments, and Ghandruk is where the Annapurna Conservation Area Project began in 1986.",
    "Overnight in a teahouse in Ghandruk.",
  ],
};

export const chhHimalaya: Stage = {
  key: "chh-himalaya",
  title: trek(CHHOMRONG, HIMALAYA, "Sinuwa, Bamboo and Dovan"),
  stay: HIMALAYA,
  walkHours: 7,
  tags: ["abc"],
  paras: [
    "A long day up the gorge that saves a night on the way to base camp. From Chhomrong you descend the long stone staircase to the <strong>Chhomrong Khola</strong> and climb the steps on the far side to <strong>Sinuwa (2,340 m)</strong>.",
    "The trail then contours into the <strong>Modi Khola gorge</strong> through oak, rhododendron and bamboo forest to <strong>Bamboo (2,310 m)</strong> for lunch, with Machhapuchhre's walls rising above the canopy and the river loud far below.",
    "In the afternoon you climb steadily past <strong>Dovan (2,600 m)</strong> through wetter, mossier forest, with waterfalls on the far side of the gorge, to <strong>Himalaya (2,920 m)</strong>, a small lodge stop where the gorge begins to open.",
    "Around six to seven hours. Meat is not served above Chhomrong out of respect for local beliefs, so dinners from here are vegetarian. Overnight in a teahouse at Himalaya.",
  ],
};

export const himABC: Stage = {
  key: "him-abc",
  title: trek(HIMALAYA, ABC, "Deurali and Machhapuchhre Base Camp"),
  stay: ABC,
  walkHours: 6,
  tags: ["abc"],
  paras: [
    "The day you walk into the Annapurna Sanctuary. Leave Himalaya early and climb past <strong>Hinku Cave (3,170 m)</strong> and out of the forest to <strong>Deurali (3,230 m)</strong>.",
    "Above Deurali the valley narrows between rock walls streaked with waterfalls; in late winter and spring your guide checks avalanche conditions with the lodges before the group sets off. Then the walls open and you reach <strong>Machhapuchhre Base Camp (3,700 m)</strong>, beneath the fishtail peak, for lunch.",
    "A final gentle climb across the grassy moraine brings you to <strong>Annapurna Base Camp (4,130 m)</strong>, in a vast amphitheatre ringed by <strong>Annapurna I (8,091 m)</strong>, Annapurna South, Hiunchuli, Gangapurna and Machhapuchhre.",
    "Around six hours with 1,200 m of ascent, so walk slowly and drink plenty. Stay out for sunset as the last light leaves Annapurna I. Overnight in a teahouse at Annapurna Base Camp.",
  ],
};

export const pokLandruk: Stage = {
  key: "pok-landruk",
  title: `Drive from ${at(POKHARA)} to Kande (1,770 m) and Trek to ${at(LANDRUK)}`,
  stay: LANDRUK,
  walkHours: 5,
  transport: "Drive from Pokhara to Kande",
  tags: ["landruk"],
  paras: [
    "A vehicle takes you north-west out of Pokhara along the Baglung road for about an hour to <strong>Kande (1,770 m)</strong>, where the trail leaves the road and climbs into the hills.",
    "An hour and a half of steep steps through forest and farmland brings you to <strong>Australian Camp (2,060 m)</strong>, a grassy ridge with a sudden view of Annapurna South, Machhapuchhre and the Lamjung range. The path continues along the ridge to <strong>Pothana (1,990 m)</strong>, where your permits are checked, and the saddle at <strong>Deurali (2,100 m)</strong>.",
    "From Deurali you descend through oak and rhododendron forest to the village of <strong>Tolka (1,700 m)</strong> and contour round the hillside to <strong>Landruk (1,565 m)</strong>, a long Gurung village looking across the Modi Khola at Ghandruk, with Annapurna South at the head of the valley.",
    "Around five hours on foot. Overnight in a teahouse in Landruk.",
  ],
};

export const pokAus: Stage = {
  key: "pok-aus",
  title: `Drive from ${at(POKHARA)} to Kande (1,770 m) and Trek to ${at(AUSTRALIAN_CAMP)}`,
  stay: AUSTRALIAN_CAMP,
  walkHours: 2,
  transport: "Drive from Pokhara to Kande",
  tags: ["australian-camp"],
  paras: [
    "An easy first day that puts you on a ridge with one of the best views near Pokhara by lunchtime. A vehicle takes you north-west along the Baglung road for about an hour to <strong>Kande (1,770 m)</strong>.",
    "From Kande the trail climbs stone steps through forest and terraced farmland, gaining about 300 m in an hour and a half, to <strong>Australian Camp (2,060 m)</strong> — a broad grassy meadow on the ridge, named after the Australian trekking groups who camped here in the 1970s.",
    "The afternoon is free to rest on the lawn or walk along the ridge to the Gurung settlement of <strong>Pothana</strong>. As the light goes, <strong>Annapurna South</strong>, <strong>Hiunchuli</strong>, <strong>Machhapuchhre</strong>, Annapurna II and Lamjung Himal line up across the northern skyline.",
    "Overnight in a lodge at Australian Camp — be up early for the sunrise.",
  ],
};

export const ausLandruk: Stage = {
  key: "aus-landruk",
  title: trek(AUSTRALIAN_CAMP, LANDRUK, "Pothana and Tolka"),
  stay: LANDRUK,
  walkHours: 4,
  tags: ["landruk"],
  paras: [
    "Sunrise from Australian Camp — the whole range from <strong>Annapurna South</strong> to <strong>Lamjung Himal</strong> turning pink across the meadow, with Machhapuchhre's fishtail in the middle — then breakfast on the lawn.",
    "The trail follows the ridge to <strong>Pothana (1,990 m)</strong>, where your permits are checked, and climbs gently to the saddle at <strong>Deurali (2,100 m)</strong>. From here it descends through oak and rhododendron forest, alive with birds, to the village of <strong>Tolka (1,700 m)</strong>.",
    "Beyond Tolka the path contours through terraced fields and across small streams to <strong>Landruk (1,565 m)</strong>, a long Gurung village strung along the hillside, facing Ghandruk across the Modi Khola with Annapurna South at the head of the valley.",
    "Around four hours on foot, with the afternoon to wander the village. Overnight in a teahouse in Landruk.",
  ],
};

export const pokGhorepani: Stage = {
  key: "pok-ghorepani",
  title: `Drive from ${at(POKHARA)} to ${at(ULLERI)} and Trek to ${at(GHOREPANI)}`,
  stay: GHOREPANI,
  walkHours: 4,
  transport: "Jeep from Pokhara to Ulleri",
  tags: ["poon-hill"],
  paras: [
    "The jeep heads west from Pokhara along the Baglung highway to <strong>Nayapul</strong>, then follows the Bhurungdi Khola up through Birethanti and Tikhedhunga and climbs a rough mountain road to <strong>Ulleri (2,070 m)</strong>, a Magar village at the top of the famous stone staircase — around three to four hours in all.",
    "From Ulleri the trail climbs gently through terraces and then into forest of oak, magnolia and <strong>rhododendron</strong>, Nepal's national flower, which turns the hillsides red and pink in March and April. You pass the lodges at <strong>Banthanti</strong> and Nangethanti, with Annapurna South and Hiunchuli appearing through the trees.",
    "After three to four hours you reach <strong>Ghorepani (2,860 m)</strong>, the 'horse water' village on the ridge, named from the days when mule trains stopped here on the trade route.",
    "Go to bed early for tomorrow's dawn start. Overnight in a teahouse in Ghorepani.",
  ],
};

export const pokTikhedhunga: Stage = {
  key: "pok-tikhedhunga",
  title: `Drive from ${at(POKHARA)} to Nayapul (1,070 m) and Trek to ${at(TIKHEDHUNGA)}`,
  stay: TIKHEDHUNGA,
  walkHours: 3,
  transport: "Drive from Pokhara to Nayapul",
  tags: ["poon-hill", "nayapul"],
  paras: [
    "The classic start to the Poon Hill trail, on foot from the highway rather than by jeep. A vehicle takes you west from Pokhara along the Baglung road for about an hour and a half to <strong>Nayapul (1,070 m)</strong>.",
    "A short walk brings you to <strong>Birethanti (1,025 m)</strong>, where the Bhurungdi Khola meets the Modi Khola and you enter the Annapurna Conservation Area. The trail then follows the Bhurungdi Khola upstream through Hile and Sudame, past rice terraces, water mills and village tea shops.",
    "After three to four hours you reach <strong>Tikhedhunga (1,540 m)</strong>, a riverside village with gardens and waterfalls at the foot of the Ulleri staircase.",
    "A gentle first day in warm, green country — a good way to find your trail legs before the climb to Ghorepani. Overnight in a teahouse in Tikhedhunga.",
  ],
};

export const tikGhorepani: Stage = {
  key: "tik-ghorepani",
  title: trek(TIKHEDHUNGA, GHOREPANI, "Ulleri"),
  stay: GHOREPANI,
  walkHours: 6,
  tags: ["poon-hill"],
  paras: [
    "The day of the famous staircase. From Tikhedhunga you cross the Bhurungdi Khola and climb more than three thousand stone steps, steeply and without a break, to the Magar village of <strong>Ulleri (2,070 m)</strong>, with Annapurna South and Hiunchuli appearing above the ridge.",
    "Above Ulleri the gradient eases. The trail climbs through terraced fields and into forest of oak, magnolia and <strong>rhododendron</strong> to <strong>Banthanti (2,250 m)</strong> and Nangethanti, crossing streams on small wooden bridges.",
    "A final climb through the forest brings you to <strong>Ghorepani (2,860 m)</strong>, the lodge village on the ridge below Poon Hill, with Dhaulagiri visible to the west.",
    "Around six hours with 1,300 m of ascent. Climb the ridge behind the village for sunset if you have energy left, and go to bed early for the dawn start. Overnight in a teahouse in Ghorepani.",
  ],
};

/** As jhinuLandruk, for treks that walk out from Landruk to Pokhara the next day. */
export const jhinuLandrukEnd: Stage = {
  key: "jhinu-landruk-end",
  title: trek(JHINU, LANDRUK, "New Bridge"),
  stay: LANDRUK,
  walkHours: 4,
  tags: ["jhinu", "landruk"],
  paras: [
    "Take an early soak in the hot springs below Jhinu, then leave the sanctuary trail and cross to the quieter side of the Modi Khola valley.",
    "The trail descends to <strong>New Bridge (1,340 m)</strong>, crosses the river and follows the east bank south through terraced fields, small hamlets and patches of forest, with Annapurna South at the head of the valley behind you.",
    "A final climb brings you to <strong>Landruk (1,565 m)</strong>, a long Gurung village looking across the valley at Ghandruk, where far fewer trekkers stay than on the main trail.",
    "Around three to four hours on foot, leaving a relaxed afternoon for the village lanes and terraces and a last evening view up the valley to the peaks you have just walked among. Overnight in a teahouse in Landruk.",
  ],
};

export const landrukPokhara: Stage = toPokhara(
  "landruk-pokhara",
  {
    title: `Trek from ${at(LANDRUK)} to Kande (1,770 m) and Drive to ${at(POKHARA)}`,
    walkHours: 5,
    transport: "Drive from Kande to Pokhara",
    tags: ["landruk"],
    paras: [
      "The last walking day leads out of the Modi Khola valley along the forest ridge that most visitors only ever see from Pokhara.",
      "From Landruk the trail contours south to <strong>Tolka (1,700 m)</strong>, then climbs through oak and rhododendron forest to the saddle at <strong>Deurali (2,100 m)</strong> and follows the ridge past <strong>Pothana (1,990 m)</strong> to <strong>Australian Camp (2,060 m)</strong>, where you stop for a last look at Annapurna South and Machhapuchhre.",
      "From Australian Camp stone steps drop through forest and farmland to <strong>Kande (1,770 m)</strong> on the Baglung road, around five hours after leaving Landruk. A vehicle takes you on to <strong>Pokhara (822 m)</strong> in about an hour.",
    ],
  },
  true,
);

export const forestHigh: Stage = {
  key: "forest-high",
  title: trek(FOREST_CAMP, HIGH_CAMP, "Low Camp"),
  stay: HIGH_CAMP,
  walkHours: 6,
  tags: ["mardi"],
  paras: [
    "A long climb that takes you from the forest to the open ridge in a single day. The trail follows the crest through gnarled, moss-hung rhododendrons past <strong>Rest Camp</strong>, and near the top of the forest <strong>Machhapuchhre (6,993 m)</strong> suddenly fills the view ahead.",
    "You stop for lunch at <strong>Low Camp (2,970 m)</strong>, then climb onto the open grassy ridge at <strong>Badal Danda (3,210 m)</strong> — 'cloud ridge' — where a sea of cloud often fills the valleys below. Danphe, the iridescent Himalayan monal, feed on the slopes beside the trail.",
    "The path follows the narrowing crest north through dwarf rhododendron and juniper, with <strong>Annapurna South</strong> and <strong>Hiunchuli</strong> appearing to the west, to <strong>High Camp (3,580 m)</strong>.",
    "Around six hours with 1,000 m of ascent. It is cold once the sun goes down — wear every layer you have for the sunset. Overnight in a teahouse at High Camp.",
  ],
};



export const pokForest: Stage = {
  key: "pok-forest",
  title: `Drive from ${at(POKHARA)} to Kande (1,770 m) and Trek to ${at(FOREST_CAMP)}`,
  stay: FOREST_CAMP,
  walkHours: 6,
  transport: "Drive from Pokhara to Kande",
  tags: ["mardi"],
  paras: [
    "A vehicle takes you north-west out of Pokhara along the Baglung road for about an hour to <strong>Kande (1,770 m)</strong>, where the Mardi Himal trail begins.",
    "The path climbs steeply through forest and farmland to <strong>Australian Camp (2,060 m)</strong>, with a sudden view of Annapurna South, Machhapuchhre and the Lamjung range, then follows the ridge to <strong>Pothana (1,990 m)</strong>, where your permits are checked, and the saddle at <strong>Pitam Deurali (2,100 m)</strong> for lunch.",
    "From Pitam Deurali the Mardi trail leaves the main path and turns north along a narrow ridge into deep, quiet forest of oak, maple and <strong>rhododendron</strong>, the trunks hung with moss and orchids. The Himalayan monal, Nepal's national bird, is often seen here.",
    "After six to seven hours on foot you reach <strong>Forest Camp (2,550 m)</strong>, also called Kokar, a clearing with a few simple lodges deep in the woods. Overnight in a teahouse at Forest Camp.",
  ],
};

export const forestLandruk: Stage = {
  key: "forest-landruk",
  title: trek(FOREST_CAMP, LANDRUK),
  stay: LANDRUK,
  walkHours: 4,
  tags: ["mardi", "landruk"],
  paras: [
    "The last descent off the Mardi Himal ridge, on a quiet side trail that drops west from Forest Camp into the Modi Khola valley.",
    "The path falls steeply through rhododendron, oak and then bamboo forest — a thousand metres of descent, so take it slowly and use your poles. You are more likely to meet herders and their buffalo than other trekkers.",
    "The forest opens onto terraced fields above <strong>Landruk (1,565 m)</strong>, a long Gurung village with Annapurna South and Hiunchuli at the head of the valley and the houses of Ghandruk across the river.",
    "Around three to four hours, leaving a warm, lazy afternoon in the village after the cold nights on the ridge. Overnight in a teahouse in Landruk.",
  ],
};

export const jhinuForest: Stage = {
  key: "jhinu-forest",
  title: trek(JHINU, FOREST_CAMP, "Landruk"),
  stay: FOREST_CAMP,
  walkHours: 7,
  tags: ["jhinu", "landruk", "mardi"],
  paras: [
    "A long day that takes you from the hot springs straight onto the Mardi Himal ridge. Take an early soak below Jhinu, then descend to <strong>New Bridge (1,340 m)</strong> and cross the Modi Khola.",
    "The trail follows the east bank south through terraced fields and small hamlets to <strong>Landruk (1,565 m)</strong>, a long Gurung village facing Ghandruk across the valley, where you stop for lunch.",
    "In the afternoon you climb a steep side trail east out of the village, through terraces and then bamboo, oak and rhododendron forest, gaining a thousand metres to the crest of the Mardi Himal ridge.",
    "Six to seven hours after leaving Jhinu you reach <strong>Forest Camp (2,550 m)</strong>, a clearing with a few simple lodges in the woods. Overnight in a teahouse at Forest Camp.",
  ],
};

export const swantaGhorepani: Stage = {
  key: "swanta-ghorepani",
  title: trek(SWANTA, GHOREPANI, "Chitre"),
  stay: GHOREPANI,
  walkHours: 4,
  tags: ["khopra"],
  paras: [
    "A shorter climb back to the main trail after the quiet days on the Khopra ridge. The path leaves Swanta through millet and potato terraces and climbs through forest to <strong>Chitre (2,390 m)</strong>, where you rejoin the main trail from Tatopani.",
    "Above Chitre you climb through dense forest of oak, magnolia and <strong>rhododendron</strong> — red, pink and white in March and April — with the snow peaks of the Dhaulagiri range appearing behind you.",
    "After three to four hours you reach <strong>Ghorepani (2,860 m)</strong>, the 'horse water' village on the ridge, busy and cheerful after the community lodges of Khopra.",
    "The afternoon is free. Climb the ridge behind the village for sunset over Dhaulagiri and the Annapurnas, and go to bed early for the dawn start. Overnight in a teahouse in Ghorepani.",
  ],
};

export const jhinuTadapani: Stage = {
  key: "jhinu-tadapani",
  title: trek(JHINU, TADAPANI, "Chhomrong"),
  stay: TADAPANI,
  walkHours: 6,
  tags: [],
  paras: [
    "A last soak in the hot springs at first light, then a day that leaves the sanctuary trail and heads west across the hills towards the Ghorepani ridge.",
    "You climb the long stone staircase back up to <strong>Chhomrong (2,170 m)</strong> for a morning coffee at one of its bakeries, then contour west through terraced fields to <strong>Gurjung (2,050 m)</strong>.",
    "Below Gurjung the trail drops to a suspension bridge over the <strong>Kimrong Khola</strong>, then climbs steeply past the small settlement of <strong>Chhuile</strong> into dense forest of rhododendron and oak, where langur monkeys are often seen.",
    "Around six hours after leaving Jhinu you reach <strong>Tadapani (2,630 m)</strong>, a clearing on the ridge facing Machhapuchhre and Annapurna South. Overnight in a teahouse in Tadapani.",
  ],
};

export const tadGhorepani: Stage = {
  key: "tad-ghorepani",
  title: trek(TADAPANI, GHOREPANI, "Deurali"),
  stay: GHOREPANI,
  walkHours: 5,
  tags: ["poon-hill"],
  paras: [
    "Catch the sunrise on <strong>Machhapuchhre</strong> from Tadapani, then head west towards Ghorepani on one of the most beautiful forest trails in the region.",
    "The path drops from Tadapani through rhododendron forest to the lodges at <strong>Banthanti</strong>, then climbs a long stretch of mossy forest, past waterfalls and small streams, to <strong>Deurali (3,090 m)</strong> — a prayer-flag pass with a sweeping view of Dhaulagiri, Annapurna South and the peaks you have just walked among.",
    "From Deurali the trail follows the ridge west and drops gently through the forest to <strong>Ghorepani (2,860 m)</strong>, the 'horse water' village below Poon Hill.",
    "Around five to six hours. Spend the evening in the busy lodges and go to bed early for the dawn climb. Overnight in a teahouse in Ghorepani.",
  ],
};

// ---------------------------------------------------------------------------
// Poon Hill, Mardi Himal and foothill treks from Pokhara
// ---------------------------------------------------------------------------

export const tadGhandrukPokhara: Stage = toPokhara(
  "tad-ghandruk-pokhara",
  {
    title: `Trek from ${at(TADAPANI)} to ${at(GHANDRUK)} and Drive to ${at(POKHARA)}`,
    walkHours: 3,
    transport: "Jeep from Ghandruk to Pokhara",
    tags: ["ghandruk"],
    paras: [
      "Watch the sunrise on <strong>Machhapuchhre</strong> and <strong>Annapurna South</strong> from Tadapani, then take the downhill trail through rhododendron and oak forest, where langur monkeys sometimes crash through the canopy.",
      "The forest gives way to terraced fields above <strong>Ghandruk (1,940 m)</strong>, one of the largest <strong>Gurung</strong> villages in Nepal, which you reach in two to three hours. There is time for lunch and a walk through its flagstone lanes and slate-roofed houses, or a visit to the small <strong>Gurung Museum</strong>.",
      "In the early afternoon a jeep takes you down the hill road through Kimche and Syauli Bazaar to Nayapul and on to <strong>Pokhara (822 m)</strong>, about three hours in all.",
    ],
  },
  true,
);

export const lowDhampus: Stage = {
  key: "low-dhampus",
  title: trek(LOW_CAMP, DHAMPUS, "Forest Camp and Pothana"),
  stay: DHAMPUS,
  walkHours: 6,
  tags: ["mardi", "dhampus"],
  paras: [
    "A last look at Machhapuchhre from Low Camp, then a long descent back along the Mardi Himal ridge through moss-hung rhododendron forest, past Rest Camp, to <strong>Forest Camp (2,550 m)</strong>.",
    "Below Forest Camp the trail follows the narrow ridge south through oak and rhododendron to the saddle at <strong>Pitam Deurali (2,100 m)</strong>, where you rejoin the main path, and on past the permit checkpost at <strong>Pothana (1,990 m)</strong>.",
    "From Pothana you leave the ridge and descend through forest and terraced fields to <strong>Dhampus (1,650 m)</strong>, a large Gurung village spread along a ridge with the whole Annapurna range above the rooftops.",
    "Around six hours, almost all downhill. Dhampus has some of the best sunset views in the Pokhara foothills. Overnight in a lodge in Dhampus.",
  ],
};

/** The steep side trail from Landruk to the Mardi ridge, not the long way round by Pitam Deurali. */
export const landrukForestDirect: Stage = {
  key: "landruk-forest-direct",
  title: trek(LANDRUK, FOREST_CAMP),
  stay: FOREST_CAMP,
  walkHours: 5,
  tags: ["landruk", "mardi"],
  paras: [
    "The day you climb from the Modi Khola valley straight onto the Mardi Himal ridge, on a quiet side trail rather than the main path round by Pitam Deurali.",
    "The path leaves the top of Landruk and climbs steeply east through terraced fields and then into bamboo, oak and <strong>rhododendron</strong> forest, gaining a thousand metres. You are more likely to meet herders and their buffalo than other trekkers, and the forest is full of birds.",
    "Near the top you join the crest of the ridge and the main Mardi Himal trail, with Machhapuchhre's summit glimpsed now and then through the trees.",
    "After four to five hours you reach <strong>Forest Camp (2,550 m)</strong>, also called Kokar, a clearing with a few simple lodges deep in the woods. Overnight in a teahouse at Forest Camp.",
  ],
};

export const landrukDhampus: Stage = {
  key: "landruk-dhampus",
  title: trek(LANDRUK, DHAMPUS, "Tolka and Pothana"),
  stay: DHAMPUS,
  walkHours: 5,
  tags: ["landruk", "dhampus"],
  paras: [
    "A pleasant walk out of the Modi Khola valley along the forested ridge towards Pokhara. The trail contours out of Landruk to the village of <strong>Tolka (1,700 m)</strong>, past terraced fields and small streams.",
    "From Tolka you climb through oak and rhododendron forest, alive with birds, to the saddle at <strong>Deurali (2,100 m)</strong>, then follow the ridge to <strong>Pothana (1,990 m)</strong>, with Annapurna South and Machhapuchhre behind you.",
    "Below Pothana the trail descends gently through forest and farmland to <strong>Dhampus (1,650 m)</strong>, a large Gurung village spread along a ridge, its stone houses and fields looking straight up at the Annapurna range.",
    "Around five hours on foot. Spend the evening on the lodge terrace for sunset over Annapurna South, Machhapuchhre and Lamjung Himal. Overnight in a lodge in Dhampus.",
  ],
};

/** As ausDhampus, for short treks rather than the last night of a long one. */
export const ausDhampusVillage: Stage = {
  key: "aus-dhampus-village",
  title: trek(AUSTRALIAN_CAMP, DHAMPUS),
  stay: DHAMPUS,
  walkHours: 2,
  tags: ["australian-camp", "dhampus"],
  paras: [
    "Be out on the meadow for sunrise — <strong>Annapurna South</strong>, <strong>Hiunchuli</strong>, <strong>Machhapuchhre</strong>, Annapurna II and Lamjung Himal turning pink one after another — then take a slow breakfast on the lawn.",
    "The trail descends gently through oak and rhododendron forest and terraced fields to <strong>Dhampus (1,650 m)</strong>, a large Gurung village spread along a ridge, in around two hours.",
    "Spend the afternoon walking through the village with your guide, past stone houses, small farms and the village school, and learn about Gurung farming life in the foothills.",
    "Dhampus faces the same panorama as Australian Camp, and the sunset over the Annapurnas from the lodge terraces is a fine end to the day. Overnight in a lodge in Dhampus.",
  ],
};

// ---------------------------------------------------------------------------
// Ghandruk loop and Astam: the ridge east of Dhampus to the eco-village of
// Astam, which walks out to Hemja on the Baglung road (or drives out on the
// village road), and the one-day Australian Camp and Dhampus hike.
// ---------------------------------------------------------------------------

export const dhampusAstam: Stage = {
  key: "dhampus-astam",
  title: trek(DHAMPUS, ASTAM),
  stay: ASTAM,
  walkHours: 3,
  tags: ["dhampus", "astam"],
  paras: [
    "Be up for sunrise in Dhampus — <strong>Annapurna South</strong>, <strong>Hiunchuli</strong>, <strong>Machhapuchhre</strong> and Lamjung Himal lighting up one after another above the rooftops — then take an unhurried breakfast before a short walk east along the ridge.",
    "Here you leave the main trekking trail behind. The path follows the ridge through terraced millet and rice fields, scattered farmhouses and patches of oak and chestnut forest, past the farms of <strong>Dhital</strong>. There are a few short climbs, but most of the way is gentle, and you are unlikely to meet many other trekkers.",
    "You reach <strong>Astam (1,568 m)</strong> around lunchtime, two and a half to three hours after leaving Dhampus — a small farming village on the ridge above Hemja, with stone houses, a handful of family-run lodges and guesthouses, and an open view north to Machhapuchhre and the Annapurna range.",
    "Spend the afternoon walking the village lanes with your guide, past slate-roofed houses, kitchen gardens and the village school. Astam is often called an eco-village for the alternative technologies its households have taken up. Watch the sunset on Machhapuchhre from the top of the village. Overnight in a lodge in Astam.",
  ],
};

export const astamPokhara: Stage = toPokhara(
  "astam-pokhara",
  {
    title: `Trek from ${at(ASTAM)} to Hemja (1,100 m) and Drive to ${at(POKHARA)}`,
    walkHours: 2,
    transport: "Drive from Hemja to Pokhara",
    tags: ["astam"],
    paras: [
      "A last sunrise in the hills. From Astam the first light reaches <strong>Machhapuchhre</strong> and <strong>Annapurna South</strong>, then spreads along the range to Annapurna II and Lamjung Himal while the Pokhara valley is still in shadow below.",
      "After breakfast the trail drops off the south side of the ridge on stone steps and farm paths, through terraced fields, bamboo groves and small hamlets, to <strong>Hemja (1,100 m)</strong> on the Baglung road. It is downhill all the way and takes an hour and a half to two hours.",
      "Hemja is home to <strong>Tashi Palkhiel</strong>, one of the Tibetan settlements of Pokhara, and if there is time your guide can stop at its monastery and handicraft centre on the way. From Hemja the drive into <strong>Pokhara (822 m)</strong> takes around 40 minutes.",
    ],
  },
  true,
);

export const ausAstam: Stage = {
  key: "aus-astam",
  title: trek(AUSTRALIAN_CAMP, ASTAM, "Pothana and Dhampus"),
  stay: ASTAM,
  walkHours: 5,
  tags: ["australian-camp", "dhampus", "astam"],
  paras: [
    "Sunrise from Australian Camp — the whole range from <strong>Annapurna South</strong> to <strong>Lamjung Himal</strong> turning pink across the meadow, with Machhapuchhre's fishtail in the middle — then breakfast on the lawn before the longest and most varied walk of the trek.",
    "The trail first follows the ridge north for half an hour to <strong>Pothana (1,990 m)</strong>, a small Gurung settlement in the forest where your permits are checked. From here it turns south-east and descends through oak and rhododendron forest and terraced fields to <strong>Dhampus (1,650 m)</strong>, a large Gurung village spread along a ridge, in time for lunch.",
    "After lunch you leave the main trekking trail and walk east along the ridge through farmland, small hamlets and patches of forest, past the farms of <strong>Dhital</strong>, to <strong>Astam (1,568 m)</strong> — a small eco-village with a handful of family-run lodges and an open view of Machhapuchhre and the Annapurnas.",
    "Around five hours on foot. Few trekkers come this far east, and the evening in Astam is quiet — watch the sunset on Machhapuchhre from the top of the village. Overnight in a lodge in Astam.",
  ],
};

export const ausAstamPokhara: Stage = toPokhara(
  "aus-astam-pokhara",
  {
    title: `Trek from ${at(AUSTRALIAN_CAMP)} to ${at(ASTAM)} via Dhampus and Drive to ${at(POKHARA)}`,
    walkHours: 5,
    transport: "Jeep from Astam to Pokhara",
    tags: ["australian-camp", "dhampus", "astam"],
    paras: [
      "Sunrise from Australian Camp — <strong>Annapurna South</strong>, <strong>Hiunchuli</strong>, <strong>Machhapuchhre</strong>, Annapurna II and Lamjung Himal turning pink one after another across the meadow — then breakfast on the lawn before the walk east along the foothill ridges.",
      "The trail descends gently through oak and rhododendron forest and terraced fields to <strong>Dhampus (1,650 m)</strong>, a large Gurung village spread along a ridge, in around an hour and a half. Stop for tea on a lodge terrace with the Annapurnas above the rooftops.",
      "From Dhampus you leave the main trekking trail and follow the ridge east through farmland, scattered hamlets and patches of forest, past the farms of <strong>Dhital</strong>, to <strong>Astam (1,568 m)</strong>, a small eco-village that few trekkers reach. You arrive for lunch, four to five hours after leaving Australian Camp, with a last view of Machhapuchhre from the village.",
      "In the afternoon a jeep takes you down the village road to Hemja and on to <strong>Pokhara (822 m)</strong>, around an hour.",
    ],
  },
  true,
);

/** The whole trek in one day: Kande up to Australian Camp, down through Dhampus to Phedi. */
export const pokAusDhampusPokhara: Stage = toPokhara(
  "pok-aus-dhampus-pokhara",
  {
    title: `Drive from ${at(POKHARA)} to Kande, Hike via ${at(AUSTRALIAN_CAMP)} and ${at(DHAMPUS)}, and Drive Back to Pokhara`,
    walkHours: 4,
    transport: "Drive from Pokhara to Kande and from Phedi back to Pokhara",
    highPoint: AUSTRALIAN_CAMP,
    via: [AUSTRALIAN_CAMP, DHAMPUS],
    tags: ["australian-camp", "dhampus"],
    paras: [
      "A full day in the Annapurna foothills without a night away from Pokhara. The drive heads north-west out of the city along the Baglung road and climbs for about an hour to <strong>Kande (1,770 m)</strong>, where the trail leaves the road.",
      "From Kande stone steps climb through forest and terraced farmland, gaining about 300 m in an hour to an hour and a half, to <strong>Australian Camp (2,060 m)</strong> — a broad grassy meadow on the ridge with one of the widest Himalayan views near Pokhara: <strong>Annapurna South</strong>, <strong>Hiunchuli</strong>, <strong>Machhapuchhre</strong>, Annapurna II and Lamjung Himal in a single sweep. Stop for tea on the lawn while the morning is still clear.",
      "The trail then descends gently through oak and rhododendron forest to <strong>Dhampus (1,650 m)</strong>, a large Gurung village spread along a ridge, for lunch at a lodge facing the same panorama. After lunch a long flight of stone steps leads down through terraced fields and hamlets to <strong>Phedi (1,130 m)</strong> on the Baglung road, about an hour and a half.",
      "Around four hours on foot in all. Your vehicle is waiting at Phedi for the 40-minute drive back to <strong>Pokhara (822 m)</strong>, where you arrive in the late afternoon.",
    ],
  },
  true,
);

// ---------------------------------------------------------------------------
// Mardi Himal short treks from Pokhara: up the quiet east side of the ridge
// from Siding, and down the main trail past Australian Camp to Kande.
// ---------------------------------------------------------------------------

/** The quick way onto the ridge: a jeep to Siding and the forest trail up to Low Camp. */
export const pokSidLow: Stage = {
  key: "pok-sid-low",
  title: `Drive from ${at(POKHARA)} to Siding (1,750 m) and Trek to ${at(LOW_CAMP)}`,
  stay: LOW_CAMP,
  walkHours: 5,
  transport: "Jeep from Pokhara to Siding",
  tags: ["mardi"],
  paras: [
    "This is the quickest way onto the Mardi Himal ridge, from its quiet eastern side. A jeep takes you north out of Pokhara and up the valley of the Mardi Khola on a rough, winding road through <strong>Lwang</strong> and its tea gardens to <strong>Siding (1,750 m)</strong>, a Gurung village of stone houses and millet terraces, in around two and a half to three hours.",
    "From Siding the trail climbs steeply west out of the terraced fields, through bamboo and into forest of oak and <strong>rhododendron</strong> hung with moss. Few trekkers use this side of the ridge — you are more likely to meet herders and their buffalo — and lunch, packed in Siding, is eaten on the way. The climb gains more than 1,200 m with little let-up, so your guide keeps the pace slow and steady.",
    "Near the top the forest thins and the trail joins the crest of the ridge at <strong>Low Camp (2,970 m)</strong>, where <strong>Machhapuchhre (6,993 m)</strong> suddenly fills the view ahead, close enough to make out the ice on its fishtail summit.",
    "Around five to six hours on foot. If the afternoon cloud lifts, sunset on Machhapuchhre from the lodge terrace is the reward for the climb. Overnight in a teahouse at Low Camp.",
  ],
};

/** Sunrise above Low Camp, then the whole main trail down to the road at Kande in one day. */
export const lowBadalKandePokhara: Stage = toPokhara(
  "low-badal-kande-pokhara",
  {
    title: `Sunrise Hike to Badal Danda (3,210 m), Trek from ${at(LOW_CAMP)} to Kande (1,770 m) and Drive to ${at(POKHARA)}`,
    walkHours: 7,
    transport: "Drive from Kande to Pokhara",
    highPoint: { name: "Badal Danda", elevation: 3210 },
    tags: ["mardi"],
    paras: [
      "Up before dawn for the climb above Low Camp to <strong>Badal Danda (3,210 m)</strong> — 'cloud ridge' — around 45 minutes to an hour by headlamp, up through the last of the trees onto an open grassy slope. On a clear morning the first light reaches <strong>Machhapuchhre</strong>, then <strong>Annapurna South</strong> and <strong>Hiunchuli</strong> to the west, while a sea of cloud still fills the valleys far below. If your legs are tired, the sunrise from Low Camp itself is almost as good.",
      "Back at Low Camp for breakfast, you leave the ridge by the main trail, the way most trekkers walk up. It drops through gnarled, moss-hung rhododendron forest past <strong>Rest Camp</strong> to <strong>Forest Camp (2,550 m)</strong>, then follows the narrow wooded ridge south to the saddle at <strong>Pitam Deurali (2,100 m)</strong>, where the Mardi trail meets the main foothill path.",
      "From there it is an easy walk past the permit checkpost at <strong>Pothana (1,990 m)</strong> to the meadow at <strong>Australian Camp (2,060 m)</strong>, for a last look back at Annapurna South and Machhapuchhre, before stone steps lead down through forest and farmland to <strong>Kande (1,770 m)</strong> on the Baglung road.",
      "Around seven hours on foot including the sunrise climb, most of it downhill — more than 1,400 m of descent from Badal Danda, so trekking poles are worth having. A vehicle takes you from Kande to <strong>Pokhara (822 m)</strong> in about an hour.",
    ],
  },
  true,
);

// ---------------------------------------------------------------------------
// Nar Phu valley: north from Koto into the restricted valley, two nights at
// Phu, the Sartek monastery at Nar Phedi, Nar, and over the Kang La to Ngawal
// on the circuit's high trail. Then Manang, and for the trek that ends there,
// the jeep back down the Marsyangdi.
// ---------------------------------------------------------------------------

export const besKoto: Stage = {
  key: "bes-koto",
  title: `Drive from ${at(BESISAHAR)} to ${at(KOTO)}`,
  stay: KOTO,
  walkHours: 0,
  transport: "Shared jeep from Besisahar to Koto",
  tags: ["nar-phu", "lower-marsyangdi"],
  paras: [
    "A long day by four-wheel-drive jeep up the Marsyangdi gorge, on the mountain road that replaced the first week of the old walking circuit. It is rough and dusty in places, and the scenery makes up for it.",
    "The road climbs past <strong>Bhulbhule</strong>, <strong>Syange</strong> and the cliff-hung village of <strong>Jagat</strong>, crosses into Manang district at <strong>Tal</strong>, and beyond <strong>Dharapani</strong> swings west through pine forest past Bagarchhap and Timang, where <strong>Manaslu (8,163 m)</strong> appears behind you.",
    "After seven to eight hours you reach <strong>Koto (2,600 m)</strong>, a short way below Chame, where a suspension bridge leads off the circuit into the <strong>Nar Phu valley</strong>. The restricted area begins here, and your guide registers the group's special permit at the police checkpost in the evening.",
    "Overnight in a teahouse in Koto — the last night on the busy circuit for several days.",
  ],
};

/** The walking version of the approach, through the middle Marsyangdi forest. */
export const dharapaniKoto: Stage = {
  key: "dharapani-koto",
  title: trek(DHARAPANI, KOTO, "Timang"),
  stay: KOTO,
  walkHours: 5,
  tags: ["nar-phu", "lower-marsyangdi"],
  paras: [
    "The first walking day, through the forested middle section of the Marsyangdi valley on the old trail, which keeps mostly to the opposite bank from the road.",
    "You pass the Tibetan-style villages of <strong>Bagarchhap (2,160 m)</strong> and <strong>Danaque (2,210 m)</strong>, then climb steeply through pine and fir to <strong>Timang (2,750 m)</strong>, where the trees part and <strong>Manaslu (8,163 m)</strong> stands at the end of the valley behind you — the best view of it on the whole trek.",
    "From Timang the path contours through quiet forest past Thanchowk, with Annapurna II growing above the ridge, to <strong>Koto (2,600 m)</strong>, where a suspension bridge leads off the circuit into the restricted <strong>Nar Phu valley</strong>.",
    "Around five to six hours on foot. Your guide registers the group's special permit at the police checkpost in the evening. Overnight in a teahouse in Koto.",
  ],
};

export const kotoMeta: Stage = {
  key: "koto-meta",
  title: trek(KOTO, META),
  stay: META,
  walkHours: 7,
  tags: ["nar-phu"],
  paras: [
    "The day the trek changes character. You cross the Marsyangdi on the suspension bridge at Koto, show your permits at the checkpost, and turn north into the <strong>Nar Phu valley</strong>, leaving the circuit and the road behind.",
    "The trail follows the <strong>Nar Khola</strong> up a narrow gorge of pine, fir and rhododendron, crossing the river on suspension bridges, passing under overhanging cliffs and beside waterfalls that pour off the walls. For hours the sky is a strip above you, and you may meet no one but herders and their mule trains.",
    "After lunch at a small shelter beside the river, the last section climbs steeply out of the forest onto open hillside, and the trees stop almost at once.",
    "You arrive at <strong>Meta (3,560 m)</strong>, a scatter of stone houses on a broad shelf, with Annapurna II and Lamjung Himal behind you to the south. Around seven to eight hours with nearly 1,000 m of ascent — walk slowly and drink plenty. Overnight in a lodge in Meta.",
  ],
};

export const metaKyang: Stage = {
  key: "meta-kyang",
  title: trek(META, KYANG, "Chyakhu"),
  stay: KYANG,
  walkHours: 4,
  tags: ["nar-phu"],
  paras: [
    "A deliberately short day, to let your body adjust to the height before Phu.",
    "The trail contours north across dry, open hillside high above the Phu Khola, in country that now looks and feels Tibetan: juniper scrub, eroded cliffs, long mani walls and a chorten on every rise, with <strong>Kang Guru (6,981 m)</strong> and the Pisang peaks on your left.",
    "You pass <strong>Jhunam</strong> and <strong>Chyakhu (3,800 m)</strong>, settlements of stone houses where families from the upper villages bring their herds in winter, and walk on to <strong>Kyang (3,820 m)</strong> on a bare shelf above the river.",
    "Around four hours, arriving by lunchtime. In the afternoon walk a little higher above the village and come back down to sleep — the best way to acclimatise. Overnight in a lodge in Kyang.",
  ],
};

export const kyangPhu: Stage = {
  key: "kyang-phu",
  title: trek(KYANG, PHU),
  stay: PHU,
  walkHours: 4,
  tags: ["nar-phu"],
  paras: [
    "A short day to the village the trek is built around.",
    "The trail drops to the <strong>Phu Khola</strong> and follows it upstream through a canyon of extraordinary eroded rock — pillars, fins and hoodoos in ochre and grey — crossing the river on small bridges and climbing in places on a narrow, rocky path.",
    "Above the canyon you pass through the old gateway that guards the valley, and the village appears: stone houses stacked up the hillside beneath the ruins of an old fort, with prayer flags, yak pens and barley drying on the flat roofs.",
    "<strong>Phu (4,080 m)</strong> is a working Tibetan village where families still herd yaks and farm barley much as their grandparents did. Around three to four hours, leaving the afternoon to settle in and walk the lanes. Overnight in a lodge in Phu.",
  ],
};

export const phuAcc: Stage = {
  key: "phu-acc",
  title: `Acclimatisation Day in ${at(PHU)}`,
  stay: PHU,
  walkHours: 4,
  tags: ["nar-phu", "acclimatisation"],
  paras: [
    "A rest day that is not spent resting: the rule is to climb high and sleep low, and Phu has plenty to climb to.",
    "Start at the <strong>Tashi Lhakhang Gompa</strong> on the hill above the village, then walk out to the ruins of the old fort for the view over the rooftops and up the valley.",
    "Stronger walkers can follow the yak trail up the valley towards the base camp of <strong>Himlung Himal (7,126 m)</strong>, gaining several hundred metres with the mountain filling the head of the valley. You don't need to reach the base camp for the day to do its job.",
    "The afternoon is for the village itself: yaks being milked, wool being spun, barley winnowed in the wind on the rooftops. Overnight in a lodge in Phu.",
  ],
};

export const phuNarPhedi: Stage = {
  key: "phu-nar-phedi",
  title: trek(PHU, NAR_PHEDI, "Mahendra Pul"),
  stay: NAR_PHEDI,
  walkHours: 5,
  tags: ["nar-phu"],
  paras: [
    "You retrace the canyon south, which is no hardship: the rock pillars look completely different with the morning light behind them.",
    "The trail descends past <strong>Kyang</strong> and <strong>Chyakhu</strong> to <strong>Jhunam</strong>, where it forks. Instead of returning to Meta you take the right-hand trail and drop to the <strong>Mahendra Pul</strong>, a high suspension bridge over the deep gorge of the Lapche river.",
    "A short climb on the far side brings you to <strong>Nar Phedi (3,490 m)</strong> — not a village but the <strong>Sartek monastery</strong>, whose nuns run a simple guesthouse and cook for trekkers in their kitchen. In the evening you may hear their prayers from the hall next door.",
    "Around five to six hours, mostly downhill. The rooms are basic and the toilet is outside, and for many people it is the most memorable night of the trek. Overnight in the monastery guesthouse at Nar Phedi.",
  ],
};

export const narPhediNar: Stage = {
  key: "nar-phedi-nar",
  title: trek(NAR_PHEDI, NAR),
  stay: NAR,
  walkHours: 3,
  tags: ["nar-phu"],
  paras: [
    "A short but steep day: about 600 m of climbing in three hours, and nothing else to do but enjoy the arrival.",
    "The trail zigzags up the hillside above the monastery and passes a line of large, brightly painted <strong>chortens</strong> that mark the approach to the village, with the gorge falling away below you.",
    "<strong>Nar (4,110 m)</strong> sits on a high shelf above terraced fields of barley and buckwheat, facing <strong>Pisang Peak (6,091 m)</strong> and <strong>Kang Guru (6,981 m)</strong>. It is larger than Phu, with stone houses built around courtyards, several gompas and herds of yaks that come home through the lanes at dusk.",
    "You arrive by late morning, with the afternoon to walk around the village and its gompas and to rest before the pass. Overnight in a lodge in Nar.",
  ],
};

export const narAcc: Stage = {
  key: "nar-acc",
  title: `Acclimatisation Day in ${at(NAR)}`,
  stay: NAR,
  walkHours: 4,
  tags: ["nar-phu", "acclimatisation"],
  paras: [
    "A second night at Nar makes the Kang La safer and more enjoyable, and gives you a full day in the finest village of the valley.",
    "The usual walk climbs west from the village on the trail towards the <strong>Kang La</strong> for two or three hours, through yak pastures with Pisang Peak across the valley. It helps your acclimatisation, and it lets your guide see the state of the trail and any snow on the approach before the group commits to it in the dark.",
    "Back in Nar there is time to visit the gompas, sit in a family kitchen over butter tea and watch the herds come in.",
    "The afternoon is for rest, food and fluids, and for packing so that tomorrow's pre-dawn start is quick: headlamp, gloves, warm hat and a full water bottle at the top of the daypack. Overnight in a lodge in Nar.",
  ],
};

export const narNgawal: Stage = {
  key: "nar-ngawal",
  title: `Trek from ${at(NAR)} to ${at(NGAWAL)} via Kang La Pass (${m(KANG_LA.elevation)})`,
  stay: NGAWAL,
  walkHours: 9,
  highPoint: KANG_LA,
  tags: ["nar-phu"],
  paras: [
    "The big day of the valley. You set off by headlamp at around 4 a.m., to be over the pass before the wind picks up, and climb steadily west out of Nar on a good yak trail.",
    "The path zigzags up open slopes past herders' pastures, and the last hour is steeper, on scree and sometimes snow, with progress slow in the thin air. After four to five hours and around 1,200 m of ascent you reach the <strong>Kang La (5,320 m)</strong>, a broad saddle hung with prayer flags.",
    "The view from the top is the reward for the whole valley: <strong>Annapurna II (7,937 m)</strong>, <strong>Annapurna III</strong> and <strong>IV</strong>, <strong>Gangapurna</strong> and <strong>Tilicho Peak</strong> in a single wall across the Manang valley, far below.",
    "The descent is long and hard on the knees — more than 1,600 m down a steep, loose slope, then on through juniper to <strong>Ngawal (3,660 m)</strong>, an old village of flat-roofed stone houses on the circuit's high trail. Around eight to nine hours in all. Overnight in a teahouse in Ngawal.",
  ],
};

export const ngawalManang: Stage = {
  key: "ngawal-manang",
  title: trek(NGAWAL, MANANG, "Braga"),
  stay: MANANG,
  walkHours: 4,
  tags: ["circuit"],
  paras: [
    "An easy morning after the pass, back on the Annapurna Circuit — where you will see more trekkers today than in the whole of the past week.",
    "The trail descends gently from Ngawal through juniper and barley fields, with the whole Annapurna wall across the valley, to the valley floor at <strong>Braga (3,470 m)</strong>, whose 500-year-old monastery sits above the village.",
    "Half an hour on you reach <strong>Manang (3,540 m)</strong>, the main village of the upper Marsyangdi, with bakeries, a small cinema and well-stocked lodges — a fine place to recover after the Kang La.",
    "Around three to four hours, leaving the afternoon for a hot shower, laundry and the free talk on altitude sickness at the <strong>Himalayan Rescue Association</strong> clinic, given during the trekking seasons. Overnight in a teahouse in Manang.",
  ],
};

/** A day in Manang after the Kang La, when acclimatisation is already done. */
export const manangIceLakeNP: Stage = {
  key: "manang-ice-lake-np",
  title: `Hike to Ice Lake (4,600 m) and Return to ${at(MANANG)}`,
  stay: MANANG,
  walkHours: 7,
  highPoint: { name: "Ice Lake", elevation: 4600 },
  tags: ["circuit"],
  paras: [
    "A day in Manang that is yours to use. After two nights at Phu, the climb to Nar and the Kang La, your body is already well adjusted to the altitude, so today is about the views rather than acclimatisation.",
    "The best of them is the <strong>Ice Lake (Kicho Tal, 4,600 m)</strong>: a steep climb from <strong>Braga</strong> up the hillside north of the Marsyangdi, gaining more than 1,000 m on grassy slopes past a few herders' shelters, with the whole Annapurna wall from Annapurna II to Gangapurna growing across the valley.",
    "After time at the small, often frozen lake you descend the same way to Manang for the afternoon — around six to seven hours in all.",
    "If you would rather rest, the lighter options are the walk to the <strong>Gangapurna Lake</strong> viewpoint above the village or the cliff-side <strong>Praken Gompa</strong>, followed by an afternoon in the bakeries. Overnight in a teahouse in Manang.",
  ],
};

export const manangBesisahar: Stage = {
  key: "manang-besisahar",
  title: `Drive from ${at(MANANG)} to ${at(BESISAHAR)}`,
  stay: BESISAHAR,
  walkHours: 0,
  transport: "Jeep from Manang to Besisahar",
  tags: ["circuit"],
  paras: [
    "The day you leave the mountains, by four-wheel-drive jeep down the whole of the Marsyangdi valley you came up at the start.",
    "The road runs down past <strong>Pisang</strong> and the great curved rock face of <strong>Paungda Danda</strong>, through the apple orchards of Bhratang to <strong>Chame</strong> and <strong>Koto</strong>, where you look back up the gorge into Nar Phu, then on through Timang, Dharapani and Tal.",
    "Below Tal the valley narrows into the gorge at <strong>Jagat</strong> and Syange, and the air turns warm as you drop into rice terraces and banana groves at <strong>Besisahar (760 m)</strong> after seven to eight hours — almost 2,800 m below where you woke up.",
    "Overnight in a hotel in Besisahar, with a hot shower and the first proper bed since the start of the trek.",
  ],
};

export const besPokhara: Stage = toPokhara(
  "bes-pokhara",
  {
    title: `Drive from ${at(BESISAHAR)} to ${at(POKHARA)}`,
    walkHours: 0,
    transport: "Drive from Besisahar to Pokhara",
    tags: [],
    paras: [
      "A short, easy drive to finish. The road follows the Marsyangdi south from Besisahar through rice terraces and riverside villages to <strong>Dumre</strong> on the Prithvi Highway.",
      "From Dumre the highway runs west through the hills below the old Newar hill town of <strong>Bandipur</strong>, perched on its ridge, and on through Damauli to the Pokhara valley.",
      "You arrive in <strong>Pokhara (822 m)</strong> around lunchtime after four to five hours, with Machhapuchhre and the Annapurnas on the skyline on a clear day — the same peaks you looked across at from the Kang La, now seen from the south.",
    ],
  },
  true,
);
