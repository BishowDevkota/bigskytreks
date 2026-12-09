import { FAREWELL, FAREWELL_POKHARA, FARE, T, type Stage } from "./common";
import * as P from "./places";

/** Days for Karnali (Rara, Jumla, Sinja and Mugu), the far west (Api, Saipal, Khaptad, Bajura) and Humla. */

// ---------------------------------------------------------------------------
// Jumla, Sinja and Rara
// ---------------------------------------------------------------------------

export const NEPALGUNJ_JUMLA: Stage = {
  key: "nepalgunj-jumla",
  title: T.fly(P.NEPALGUNJ, P.JUMLA, 35),
  stay: P.JUMLA,
  walkHours: 0,
  flight: { route: "Nepalgunj–Jumla", usd: FARE.nepalgunjJumla },
  paras: [
    "An early flight of about 35 minutes north over the hills of Karnali to <strong>Jumla (2,370 m)</strong>, the old capital of the region, in a wide valley of terraced fields, apple orchards and red rice.",
    "Jumla was the heart of the Khasa Malla kingdom, which ruled much of western Nepal and western Tibet in the 12th to 14th centuries. Today it is a busy little bazaar town and the trading centre of the upper Karnali.",
    "In the afternoon you visit the <strong>Chandannath temple</strong> and the Bhairab temple in the centre of town, walk through the bazaar and taste the famous Jumla apples and red rice. Overnight in a hotel in Jumla.",
  ],
};

export const NEPALGUNJ_JUMLA_CHERE: Stage = {
  key: "nepalgunj-jumla-chere-chaur",
  title: T.flyTrek(P.NEPALGUNJ, P.JUMLA, P.CHERE_CHAUR, 8, 4),
  stay: P.CHERE_CHAUR,
  walkHours: 4,
  flight: { route: "Nepalgunj–Jumla", usd: FARE.nepalgunjJumla },
  paras: [
    "An early flight of about 35 minutes north over the hills of Karnali to <strong>Jumla (2,370 m)</strong>, the old capital of the region, in a wide valley of terraced fields and apple orchards. You meet the crew and visit the Chandannath temple in the centre of town.",
    "From Jumla the trail climbs north-west out of the valley through pine forest and terraced fields, with the town falling away below.",
    "<strong>Chere Chaur (3,055 m)</strong> is a grassy meadow on the ridge, with views of the Kanjiroba and Patrasi peaks. Around four hours on foot. Overnight in camp at Chere Chaur.",
  ],
};

export const JUMLA_CHERE: Stage = {
  key: "jumla-chere-chaur",
  title: T.trek(P.JUMLA, P.CHERE_CHAUR, 8, 4),
  stay: P.CHERE_CHAUR,
  walkHours: 4,
  paras: [
    "You leave Jumla on foot and climb north-west out of the valley through pine forest, terraced fields and small villages, with the town and its temples falling away below.",
    "The trail climbs steadily to the ridge above the valley, where the forest opens into meadows. From here on the crew carries the camping equipment.",
    "The crew sets up camp on the meadow in the afternoon.",
    "<strong>Chere Chaur (3,055 m)</strong> is a grassy meadow on the ridge, with views of the Kanjiroba and Patrasi peaks. Around four hours. Overnight in camp at Chere Chaur.",
  ],
};

export const CHERE_CHALACHAUR: Stage = {
  key: "chere-chaur-chalachaur",
  title: T.trek(P.CHERE_CHAUR, P.CHALACHAUR, 12, 6),
  stay: P.CHALACHAUR,
  walkHours: 6,
  paras: [
    "A day on the forested ridges between Jumla and the Sinja valley, through pine, spruce and rhododendron, with open meadows and views over the hills of Karnali.",
    "The trail is used by herders and by people walking between the villages, and you may meet flocks of sheep and goats being moved to new pastures.",
    "Water is plentiful from streams along the ridge, and the crew treats it before use. Look out for the Himalayan monal and the kalij pheasant in the forest, and for herds of sheep and goats on the open meadows.",
    "<strong>Chalachaur (2,980 m)</strong> is a meadow in the forest. Around six hours. Overnight in camp at Chalachaur.",
  ],
};

export const CHALACHAUR_SINJA: Stage = {
  key: "chalachaur-sinja",
  title: T.trek(P.CHALACHAUR, P.SINJA, 10, 5),
  stay: P.SINJA,
  walkHours: 5,
  paras: [
    "A gentle descent through the forest and then terraced fields into the <strong>Sinja valley</strong>, the cradle of the Nepali language and the seat of the Khasa Malla kings.",
    "The valley is a wide basin of fields and villages of Thakuri and Chhetri families, with the Sinja Khola running through it and the ruins of the old capital on a promontory above the river.",
    "The Sinja Khola is one of the sources of the Karnali, Nepal's longest river.",
    "<strong>Sinja (2,490 m)</strong> is the village at the heart of the valley. Around five hours. Overnight in a homestay in Sinja.",
  ],
};

export const SINJA_EXPLORE: Stage = {
  key: "sinja-explore",
  title: T.explore(P.SINJA),
  stay: P.SINJA,
  walkHours: 3,
  paras: [
    "A day in the Sinja valley. In the morning you cross the river and climb to <strong>Lamathada</strong>, the promontory where the Khasa Malla kings built their capital in the 12th century. Only ruins of the palace remain, with the old <strong>Kanakasundari temple</strong>.",
    "The Khasa kingdom ruled an empire from Garhwal to Tibet, and the oldest known inscriptions in the Nepali language were found in this valley. Your guide explains the history as you walk.",
    "In the afternoon you walk through the villages and fields of the valley and visit the stone spouts and small temples of Hat Sinja. Overnight in a homestay in Sinja.",
  ],
};

export const SINJA_GHORASAIN: Stage = {
  key: "sinja-ghorasain",
  title: T.trek(P.SINJA, P.GHORASAIN, 9, 5),
  stay: P.GHORASAIN,
  walkHours: 5,
  paras: [
    "You leave the Sinja valley and climb north through terraced fields and then pine forest onto the ridge between Sinja and Rara.",
    "The forest is home to Himalayan black bears, musk deer and many birds, and the views back over the Sinja valley are fine.",
    "The trail climbs steadily through terraced fields of wheat and barley and then pine forest. Water is scarce on the ridge, so fill your bottles in Sinja. The crew sets up camp in a clearing in the forest, and the evening is quiet but for the sound of the wind in the pines.",
    "<strong>Ghorasain (3,050 m)</strong> is a camp in the forest on the ridge. Around five hours. Overnight in camp.",
  ],
};

export const GHORASAIN_RARA: Stage = {
  key: "ghorasain-rara",
  title: T.trek(P.GHORASAIN, P.RARA, 12, 6),
  stay: P.RARA,
  walkHours: 6,
  paras: [
    "A beautiful walk through the pine and juniper forest of <strong>Rara National Park</strong>, past meadows and clearings, to the ridge above the lake.",
    "From the ridge you look down on <strong>Rara Lake</strong>, Nepal's largest lake, a sheet of blue water more than 10 km round, ringed by forest and with the snow peaks of the Kanjiroba and Chankheli ranges beyond.",
    "Look out for red pandas in the forest.",
    "The descent leads to the park headquarters and lodges on the shore of <strong>Rara Lake (2,990 m)</strong>. Around six hours. Overnight in a lodge at Rara.",
  ],
};

export const RARA_EXPLORE: Stage = {
  key: "rara-explore",
  title: T.explore(P.RARA),
  stay: P.RARA,
  walkHours: 5,
  highPoint: P.MURMA_TOP,
  paras: [
    "A full day at the lake. In the morning you climb to <strong>Murma Top (3,700 m)</strong> above the western shore for the sunrise over Rara and the view of the Kanjiroba, Saipal and Chankheli peaks.",
    "In the afternoon you walk part of the trail around the lake — the full circuit is about 13 km — through pine forest and past quiet beaches, or take a boat out onto the water. The park is home to red pandas, musk deer and Himalayan black bears, and to many water birds in autumn and spring.",
    "The evening light on the lake and the forest is something to see. Overnight in a lodge at Rara.",
  ],
};

export const RARA_TALCHA: Stage = {
  key: "rara-talcha",
  title: T.trek(P.RARA, P.TALCHA, 8, 3),
  stay: P.TALCHA,
  walkHours: 3,
  paras: [
    "A short walk from the lake over a ridge and through the pine forest to the airstrip at Talcha, with a last look back at Rara from the top.",
    "The trail is easy and well used, and you arrive by lunchtime, with the afternoon free to rest.",
    "Look out for red pandas and musk deer in the forest on the way.",
    "<strong>Talcha (2,700 m)</strong> has a few lodges beside the airstrip. In the evening there is a farewell party for the crew. Around three hours. Overnight in a lodge in Talcha.",
  ],
};

export const TALCHA_KTM: Stage = {
  key: "talcha-ktm",
  title: T.fly2(P.TALCHA, P.KATHMANDU, P.NEPALGUNJ),
  stay: P.KATHMANDU,
  walkHours: 0,
  flight: { route: "Talcha–Nepalgunj–Kathmandu", usd: FARE.nepalgunjTalcha + FARE.ktmNepalgunj },
  paras: [
    "An early flight of about 40 minutes from Talcha to <strong>Nepalgunj</strong> over the hills of Karnali. Flights from Talcha depend on the weather and do not run every day, and if one is held up your guide stays with you and rebooks the first available seats.",
    "In Nepalgunj you change planes for the hour-long flight to Kathmandu, with time for lunch in between.",
    FAREWELL,
  ],
};

export const NEPALGUNJ_TALCHA_RARA: Stage = {
  key: "nepalgunj-talcha-rara",
  title: T.flyTrek(P.NEPALGUNJ, P.TALCHA, P.RARA, 8, 3),
  stay: P.RARA,
  walkHours: 3,
  flight: { route: "Nepalgunj–Talcha", usd: FARE.nepalgunjTalcha },
  paras: [
    "An early flight of about 40 minutes north over the hills of Karnali to the airstrip at <strong>Talcha (2,700 m)</strong>, in the pine forest of Mugu.",
    "From the airstrip you walk for about three hours through the forest and over a ridge into <strong>Rara National Park</strong>, until the lake appears below you through the trees.",
    "<strong>Rara Lake (2,990 m)</strong> is Nepal's largest lake, ringed by forest and with snow peaks beyond. In the afternoon walk along the shore and watch the light change on the water. Overnight in a lodge at Rara.",
  ],
};

export const TALCHA_NEPALGUNJ: Stage = {
  key: "talcha-nepalgunj",
  title: T.fly(P.TALCHA, P.NEPALGUNJ, 40),
  stay: P.NEPALGUNJ,
  walkHours: 0,
  flight: { route: "Talcha–Nepalgunj", usd: FARE.nepalgunjTalcha },
  paras: [
    "An early flight of about 40 minutes from Talcha to <strong>Nepalgunj</strong>, with the hills of Karnali falling away below and the plains ahead.",
    "Flights from Talcha depend on the weather and do not run every day, so this day may move; your guide stays with you and rebooks the first available seats.",
    "Nepalgunj is hot, so drink plenty of water.",
    "The rest of the day is free in Nepalgunj: a hot shower, lunch and a visit to the Bageshwari temple in the old town. Overnight in a hotel in Nepalgunj.",
  ],
};

export const RARA_PINA: Stage = {
  key: "rara-pina",
  title: T.trek(P.RARA, P.PINA, 12, 5),
  stay: P.PINA,
  walkHours: 5,
  paras: [
    "You leave the lake by its eastern shore and climb over the ridge to the south-east, with a last view of Rara through the pines.",
    "The trail descends through forest and then terraced fields to the villages of the Mugu Karnali side, where families farm wheat, barley and potatoes on steep slopes.",
    "The trail is easy and well used, with views back to the lake from the ridge. The villages below are a mix of Thakuri and Chhetri families, with a few Tibetan-speaking households.",
    "<strong>Pina (2,380 m)</strong> is a village of terraced fields and stone houses. Around five hours. Overnight in a homestay in Pina.",
  ],
};

export const PINA_CHAUTHA: Stage = {
  key: "pina-chautha",
  title: T.trek(P.PINA, P.CHAUTHA, 12, 6, [P.GHURCHI_LAGNA]),
  stay: P.CHAUTHA,
  walkHours: 6,
  highPoint: P.GHURCHI_LAGNA,
  paras: [
    "A long climb from Pina through forest to the <strong>Ghurchi Lagna (3,450 m)</strong>, a pass hung with prayer flags, with views of the Saipal and Kanjiroba ranges and back to the hills around Rara.",
    "The descent on the far side leads through pine forest and pastures into the valley of the Tila Khola.",
    "The ridge is a good place to see the Himalayan monal, Nepal's national bird.",
    "<strong>Chautha (2,770 m)</strong> is a village on the old trail between Jumla and Rara. Around six hours. Overnight in a homestay in Chautha.",
  ],
};

export const CHAUTHA_JUMLA: Stage = {
  key: "chautha-jumla",
  title: T.trek(P.CHAUTHA, P.JUMLA, 22, 8, [P.DANPHE_LAGNA]),
  stay: P.JUMLA,
  walkHours: 8,
  highPoint: P.DANPHE_LAGNA,
  paras: [
    "A long last day. You climb through forest to the <strong>Danphe Lagna (3,650 m)</strong>, named after the danphe, the Himalayan monal and national bird of Nepal, which you may well see on the way.",
    "The long descent leads through forest and then the terraced fields and apple orchards of the Jumla valley, with the town spread across the valley floor below.",
    "Back in <strong>Jumla (2,370 m)</strong> there is a hotel, a hot shower and a farewell party for the crew. Around eight hours. Overnight in a hotel in Jumla.",
  ],
};

export const JUMLA_KTM: Stage = {
  key: "jumla-ktm",
  title: T.fly2(P.JUMLA, P.KATHMANDU, P.NEPALGUNJ),
  stay: P.KATHMANDU,
  walkHours: 0,
  flight: { route: "Jumla–Nepalgunj–Kathmandu", usd: FARE.nepalgunjJumla + FARE.ktmNepalgunj },
  paras: [
    "An early flight of about 35 minutes from Jumla to <strong>Nepalgunj</strong> over the hills of Karnali. If the flight is held up by weather, your guide stays with you and rebooks the first available seats.",
    "In Nepalgunj you change planes for the hour-long flight to Kathmandu, with time for lunch in between.",
    "Look out for the Kanjiroba and Dhaulagiri from the plane.",
    FAREWELL,
  ],
};

export const JUMLA_CHAUTHA: Stage = {
  key: "jumla-chautha",
  title: T.trek(P.JUMLA, P.CHAUTHA, 22, 8, [P.DANPHE_LAGNA]),
  stay: P.CHAUTHA,
  walkHours: 8,
  highPoint: P.DANPHE_LAGNA,
  paras: [
    "A long day north from Jumla through the apple orchards and terraced fields of the valley, then up through forest to the <strong>Danphe Lagna (3,650 m)</strong>, named after the Himalayan monal, the national bird of Nepal.",
    "From the pass there are views of the Kanjiroba and Patrasi peaks, and the descent leads down through pine forest into the valley of the Tila Khola.",
    "Fill your bottles before the climb to the pass.",
    "<strong>Chautha (2,770 m)</strong> is a village on the old trail between Jumla and Rara. Around eight hours. Overnight in a homestay in Chautha.",
  ],
};

export const CHAUTHA_PINA: Stage = {
  key: "chautha-pina",
  title: T.trek(P.CHAUTHA, P.PINA, 12, 6, [P.GHURCHI_LAGNA]),
  stay: P.PINA,
  walkHours: 6,
  highPoint: P.GHURCHI_LAGNA,
  paras: [
    "You climb through pine forest and pastures to the <strong>Ghurchi Lagna (3,450 m)</strong>, a pass hung with prayer flags, with views of the Saipal and Kanjiroba ranges and the hills around Rara.",
    "The descent leads through forest and then terraced fields to the villages of the Mugu side.",
    "Pina's terraced fields grow wheat, barley and potatoes, and the village's flat-roofed houses are built close together on the slope. The homestay families are usually happy to show you around.",
    "<strong>Pina (2,380 m)</strong> is a village of terraced fields and stone houses below the pass. Around six hours. Overnight in a homestay in Pina.",
  ],
};

export const PINA_RARA: Stage = {
  key: "pina-rara",
  title: T.trek(P.PINA, P.RARA, 12, 5),
  stay: P.RARA,
  walkHours: 5,
  paras: [
    "The day you reach the lake. The trail climbs through terraced fields and then pine forest over the ridge into <strong>Rara National Park</strong>.",
    "From the ridge you look down on <strong>Rara Lake</strong>, Nepal's largest lake, ringed by forest and with snow peaks beyond — one of the most beautiful sights in western Nepal.",
    "Look out for red pandas in the forest above the lake.",
    "The descent leads to the park headquarters and lodges on the shore of <strong>Rara Lake (2,990 m)</strong>. Around five hours. Overnight in a lodge at Rara.",
  ],
};

export const JUMLA_GOTHICHAUR: Stage = {
  key: "jumla-gothichaur",
  title: T.drive(P.JUMLA, P.GOTHICHAUR, 25, 2),
  stay: P.GOTHICHAUR,
  walkHours: 0,
  transport: "Jeep from Jumla to Gothichaur",
  paras: [
    "A short drive east from Jumla up the valley of the Tila Khola and onto the high meadows of <strong>Gothichaur</strong>, a wide, rolling grassland ringed by pine forest.",
    "Gothichaur is one of the great summer pastures of Jumla, where shepherds bring their flocks of sheep and goats each year, and a place of pilgrimage for them. In the afternoon you walk the meadows and the forest edge with your guide, and visit the herders' camps and the small temple.",
    "<strong>Gothichaur (2,780 m)</strong> has a simple camp and homestays. Overnight in camp at Gothichaur.",
  ],
};

export const GOTHICHAUR_TALCHA: Stage = {
  key: "gothichaur-talcha",
  title: T.drive(P.GOTHICHAUR, P.TALCHA, 160, 9),
  stay: P.TALCHA,
  walkHours: 0,
  transport: "Jeep from Gothichaur to Talcha via Jumla and Nagma",
  paras: [
    "A long day by jeep across the hills of Karnali: back through Jumla, down the Tila Khola to <strong>Nagma</strong> on the Karnali Highway, and north up the valley of the Mugu Karnali towards Gamgadhi.",
    "The road is rough and slow, but the scenery is wild and grand, with deep gorges, terraced villages and the snow peaks of Mugu ahead. There are stops for tea and lunch in the roadside bazaars.",
    "<strong>Talcha (2,700 m)</strong> is the airstrip village in the pine forest three hours' walk from Rara. Around nine hours. Overnight in a lodge in Talcha.",
  ],
};

export const TALCHA_RARA: Stage = {
  key: "talcha-rara",
  title: T.trek(P.TALCHA, P.RARA, 8, 3),
  stay: P.RARA,
  walkHours: 3,
  paras: [
    "A short walk from Talcha through the pine forest and over a ridge into <strong>Rara National Park</strong>, until the lake appears below you through the trees.",
    "<strong>Rara Lake</strong> is Nepal's largest lake, a sheet of blue water more than 10 km round, ringed by forest and with snow peaks beyond.",
    "Look out for red pandas in the forest.",
    "You reach the lodges on the shore of <strong>Rara Lake (2,990 m)</strong> by lunchtime, with the afternoon to walk along the shore or take a boat out onto the water. Around three hours. Overnight in a lodge at Rara.",
  ],
};

// ---------------------------------------------------------------------------
// Phoksundo to Jumla over the Kagmara La
// ---------------------------------------------------------------------------

export const RINGMO_KAGMARA_EAST: Stage = {
  key: "ringmo-kagmara-east",
  title: T.trek(P.RINGMO, P.KAGMARA_EAST, 14, 7),
  stay: P.KAGMARA_EAST,
  walkHours: 7,
  paras: [
    "You leave Phoksundo Lake to the west, crossing the ridge into the valley of the Pungmo Khola and passing the Bon village of <strong>Pungmo</strong>, with its gompa and fields of barley and buckwheat.",
    "Beyond Pungmo the trail climbs up the valley through birch and juniper and then onto open pastures, with the peaks of the Kanjiroba range above you. From here on the crew carries the camping equipment.",
    "Fill your bottles at the streams.",
    "You camp at <strong>Kagmara East Camp (4,210 m)</strong>, below the eastern side of the pass. Around seven hours. Overnight in camp.",
  ],
};

export const KAGMARA_LA_DAY: Stage = {
  key: "kagmara-la",
  title: T.trek(P.KAGMARA_EAST, P.KAGMARA_PHEDI, 12, 8, [P.KAGMARA_LA]),
  stay: P.KAGMARA_PHEDI,
  walkHours: 8,
  highPoint: P.KAGMARA_LA,
  paras: [
    "The crossing between Dolpo and Jumla. You leave camp early and climb steeply on scree and often snow to the <strong>Kagmara La (5,115 m)</strong>, below the peaks of Kagmara.",
    "From the pass the view stretches west over the hills of Karnali and back east to the Kanjiroba range. The descent is steep and can be icy; your guide may fix a rope where needed.",
    "The day is long and high.",
    "You camp at <strong>Kagmara Phedi (4,000 m)</strong>, in the valley below the western side of the pass. Around eight hours. Overnight in camp.",
  ],
};

export const KAGMARA_PHEDI_KAIGAON: Stage = {
  key: "kagmara-phedi-kaigaon",
  title: T.trek(P.KAGMARA_PHEDI, P.KAIGAON, 12, 6),
  stay: P.KAIGAON,
  walkHours: 6,
  paras: [
    "A long descent through pastures and then forest of birch and pine to the village of <strong>Hurikot</strong>, the first in this valley, and on down the Jagdulla valley.",
    "The villages here are a mix of Thakuri, Chhetri and Tibetan-speaking families, and the change from the high Buddhist culture of Dolpo to the Hindu hill culture of Karnali is clear.",
    "Hurikot has a small gompa, and the fields around both villages grow barley and buckwheat.",
    "<strong>Kaigaon (2,700 m)</strong> is a village in the Jagdulla valley, close to Hurikot. Around six hours. Overnight in a homestay in Kaigaon.",
  ],
};

export const KAIGAON_CHOTRA: Stage = {
  key: "kaigaon-chotra",
  title: T.trek(P.KAIGAON, P.CHOTRA, 23, 8),
  stay: P.CHOTRA,
  walkHours: 8,
  paras: [
    "A long day west across the forested ridges between Dolpo and Jumla, on an old trading trail used by mule trains carrying rice and salt.",
    "The trail climbs over a ridge through pine and spruce forest, with views of the Kanjiroba peaks behind you, and then descends into the next valley.",
    "This is one of the least-visited stretches of the walk, and there are no villages or lodges for most of the day, only herders' shelters. The crew carries water from Kaigaon, and your guide sets an even pace on the long climb to the ridge.",
    "You camp at <strong>Chotra (2,890 m)</strong>, in the forest on the trail to Jumla. Around eight hours. Overnight in camp.",
  ],
};

export const CHOTRA_GOTHICHAUR: Stage = {
  key: "chotra-gothichaur",
  title: T.trek(P.CHOTRA, P.GOTHICHAUR, 8, 5),
  stay: P.GOTHICHAUR,
  walkHours: 5,
  paras: [
    "A pleasant walk through the forest and over a low pass to the wide meadows of <strong>Gothichaur</strong>, one of the great summer pastures of Jumla.",
    "Shepherds bring their flocks of sheep and goats here every summer, and the meadow, ringed by pine forest, is a place of pilgrimage for them.",
    "The meadow is at its best in late summer and early autumn, when it is green and full of wildflowers and the herders' camps are busy. In the afternoon walk around its edge with your guide and visit the small temple used by the shepherds.",
    "You camp at <strong>Gothichaur (2,780 m)</strong>. Around five hours. Overnight in camp.",
  ],
};

export const GOTHICHAUR_JUMLA: Stage = {
  key: "gothichaur-jumla",
  title: T.trek(P.GOTHICHAUR, P.JUMLA, 15, 5),
  stay: P.JUMLA,
  walkHours: 5,
  paras: [
    "An easy walk down the valley of the Tila Khola from Gothichaur to Jumla, through villages, terraced fields of red rice and apple orchards.",
    "You reach the town in time for lunch, with the afternoon to visit the <strong>Chandannath temple</strong> and walk through the bazaar.",
    "Jumla's red rice is grown at a higher altitude than any other rice in the world.",
    "<strong>Jumla (2,370 m)</strong> is the old capital of the Khasa Malla kingdom and the trading centre of the upper Karnali, with a hotel and a hot shower. Around five hours. Overnight in a hotel in Jumla.",
  ],
};

// ---------------------------------------------------------------------------
// Mugu and the Chhayanath valley
// ---------------------------------------------------------------------------

export const RARA_GAMGADHI: Stage = {
  key: "rara-gamgadhi",
  title: T.trek(P.RARA, P.GAMGADHI, 12, 5),
  stay: P.GAMGADHI,
  walkHours: 5,
  paras: [
    "You leave the lake to the north-east and climb over the ridge of the national park, with a last view of Rara through the pines, then descend into the valley of the Mugu Karnali.",
    "The trail passes through villages of terraced fields and the airstrip at Talcha before dropping to the district headquarters.",
    "Gamgadhi is small, with a few shops and lodges.",
    "<strong>Gamgadhi (2,125 m)</strong> is Mugu's small district headquarters on a slope above the Mugu Karnali, where your guide registers the restricted-area permit. Around five hours. Overnight in a lodge in Gamgadhi.",
  ],
};

export const GAMGADHI_MANGRI: Stage = {
  key: "gamgadhi-mangri",
  title: T.trek(P.GAMGADHI, P.MANGRI, 17, 6),
  stay: P.MANGRI,
  walkHours: 6,
  paras: [
    "You follow the <strong>Mugu Karnali</strong> east, upstream, on a trail along the side of the gorge, through villages and terraced fields and patches of pine forest.",
    "This is the old trade route to Tibet through Mugu, and you may meet mule trains and traders carrying rice, salt and goods up and down the valley.",
    "The trail is easy but long, with some ups and downs over the spurs. Carry water and snacks, as there are few tea shops on the way.",
    "<strong>Mangri (2,250 m)</strong> is a village on the Mugu Karnali. Around six hours. Overnight in a homestay in Mangri.",
  ],
};

export const MANGRI_MUGU_CAMP: Stage = {
  key: "mangri-mugu-camp",
  title: T.trek(P.MANGRI, P.MUGU_CAMP, 12, 6),
  stay: P.MUGU_CAMP,
  walkHours: 6,
  paras: [
    "The trail continues up the Mugu Karnali into wilder country, through forest of pine, spruce and birch, with the snow peaks of the Chankheli and the Mugu Himal ahead.",
    "The villages become fewer and smaller, and from here on the crew carries the camping equipment.",
    "The trail climbs and drops along the side of the gorge, and is narrow and exposed in places, so your guide keeps the group together. Look out for the Himalayan monal and the musk deer that live in the forest of the upper valley.",
    "You camp at <strong>Mugu Karnali Camp (2,900 m)</strong>, in the forest of the upper valley. Around six hours. Overnight in camp.",
  ],
};

export const MUGU_CAMP_DOLPHU: Stage = {
  key: "mugu-camp-dolphu",
  title: T.trek(P.MUGU_CAMP, P.DOLPHU, 13, 6),
  stay: P.DOLPHU,
  walkHours: 6,
  paras: [
    "You leave the main valley and climb east into the <strong>Chhayanath valley</strong>, through forest and pastures, towards the peaks of the border between Mugu and Dolpo.",
    "This area was made <strong>Chhayanath National Park</strong>, Nepal's newest, in 2025, to protect its forests, pastures and wildlife, including the snow leopard.",
    "Dolphu has no lodges, so you stay with a family or in camp near the village.",
    "<strong>Dolphu (3,410 m)</strong> is a remote village of the valley, where families herd yaks and farm barley. Around six hours. Overnight in a homestay in Dolphu.",
  ],
};

export const CHHAYANATH_HIKE: Stage = {
  key: "chhayanath-hike",
  title: T.hike(P.CHHAYANATH_VIEWPOINT, P.DOLPHU),
  stay: P.DOLPHU,
  walkHours: 6,
  highPoint: P.CHHAYANATH_VIEWPOINT,
  paras: [
    "A day up the upper Chhayanath valley, through pastures and juniper scrub to a viewpoint at around 4,000 m beneath the peaks of the Mugu–Dolpo border.",
    "The upper valley leads towards the Chhayanath pilgrimage site, high in the mountains, which gives the valley and the new national park their name. The views take in the glaciers of the Kanjiroba range and the peaks around Dolphu.",
    "Carry warm layers and a packed lunch, as there is no shelter on the upper valley.",
    "You return to Dolphu in the afternoon. Around six hours. Overnight in a homestay in Dolphu.",
  ],
};

export const DOLPHU_MUGU_CAMP: Stage = {
  key: "dolphu-mugu-camp",
  title: T.trek(P.DOLPHU, P.MUGU_CAMP, 13, 5),
  stay: P.MUGU_CAMP,
  walkHours: 5,
  paras: [
    "You walk back down the Chhayanath valley to the Mugu Karnali, through pastures and forest, with the peaks behind you.",
    "The descent is easy, with time to stop at the herders' camps and to look for wildlife in the forest.",
    "Look out for blue sheep and Himalayan tahr on the slopes above the trail, and for the tracks of snow leopards in the sand beside the streams. The herders' camps along the valley are used in summer, and you may be offered fresh yak curd. The forest below the pastures is home to musk deer and Himalayan black bears.",
    "You camp again at <strong>Mugu Karnali Camp (2,900 m)</strong>. Around five hours. Overnight in camp.",
  ],
};

export const MUGU_CAMP_MANGRI: Stage = {
  key: "mugu-camp-mangri",
  title: T.trek(P.MUGU_CAMP, P.MANGRI, 12, 5),
  stay: P.MANGRI,
  walkHours: 5,
  paras: [
    "An easy walk down the Mugu Karnali through the forest and the first villages of the lower valley.",
    "The valley grows warmer and more populated as you descend, with terraced fields and stone houses on the slopes.",
    "Look out for the musk deer and the Himalayan monal in the forest, and for the mule trains of traders on the trail. In autumn the fields of the lower valley are golden with buckwheat and millet, and the harvest is threshed on the flat roofs of the houses.",
    "Back in <strong>Mangri (2,250 m)</strong> there is a farewell party for the camping crew. Around five hours. Overnight in a homestay in Mangri.",
  ],
};

export const MANGRI_TALCHA: Stage = {
  key: "mangri-talcha",
  title: T.drive(P.MANGRI, P.TALCHA, 40, 3),
  stay: P.TALCHA,
  walkHours: 0,
  transport: "Jeep from Mangri to Talcha",
  paras: [
    "A short drive by jeep down the Mugu Karnali on the new road through Gamgadhi to the airstrip at Talcha, in the pine forest above the valley.",
    "The road is rough, and if it is closed by a landslide the crew arranges porters to walk the section instead. You arrive in time for lunch.",
    "Talcha is the airstrip for Rara Lake, and its lodges are used to trekkers. In the evening there is a farewell party for the porters and guides.",
    "<strong>Talcha (2,700 m)</strong> has a few lodges beside the airstrip. The afternoon is free to rest. Overnight in a lodge in Talcha.",
  ],
};

// ---------------------------------------------------------------------------
// Rara from Pokhara: overland via Lumbini
// ---------------------------------------------------------------------------

export const POKHARA_LUMBINI: Stage = {
  key: "pokhara-lumbini",
  title: T.drive(P.POKHARA, P.LUMBINI, 190, 7),
  stay: P.LUMBINI,
  walkHours: 0,
  transport: "Private vehicle from Pokhara to Lumbini",
  paras: [
    "You leave Pokhara on the <strong>Siddhartha Highway</strong>, which winds south through the hills past Syangja and Tansen to the plains at Butwal, and on to Lumbini.",
    "<strong>Lumbini</strong> is the birthplace of the Buddha and a UNESCO World Heritage Site. In the late afternoon you visit the <strong>Maya Devi temple</strong>, built over the spot where he was born, the Ashoka pillar of 249 BC and the sacred pond.",
    "In the evening walk through the monastic zone, where countries from around the Buddhist world have built temples. <strong>Lumbini (100 m)</strong> is hot and flat. Around seven hours on the road. Overnight in a hotel in Lumbini.",
  ],
};

export const LUMBINI_NEPALGUNJ: Stage = {
  key: "lumbini-nepalgunj",
  title: T.drive(P.LUMBINI, P.NEPALGUNJ, 310, 7),
  stay: P.NEPALGUNJ,
  walkHours: 0,
  transport: "Private vehicle from Lumbini to Nepalgunj",
  paras: [
    "An early visit to the monasteries of Lumbini before breakfast, and then a long drive west along the <strong>East–West Highway</strong>, the main road across the plains of Nepal.",
    "The road crosses the Terai through fields, forests and towns, past the edge of Bardiya National Park, to Kohalpur and Nepalgunj. There are stops for tea and lunch on the way.",
    "<strong>Nepalgunj (150 m)</strong> is the hub for the small planes into the mountains of the west. Your guide repacks the loads for the weight limit of the plane. Around seven hours. Overnight in a hotel in Nepalgunj.",
  ],
};

export const NEPALGUNJ_POKHARA: Stage = {
  key: "nepalgunj-pokhara",
  title: T.fly2(P.NEPALGUNJ, P.POKHARA, P.KATHMANDU),
  stay: P.POKHARA,
  walkHours: 0,
  flight: { route: "Nepalgunj–Kathmandu–Pokhara", usd: FARE.ktmNepalgunj + FARE.ktmPokhara },
  paras: [
    "A morning flight of about an hour from Nepalgunj to Kathmandu, with the snow peaks along the left-hand windows, and a connecting flight of about 25 minutes on to Pokhara.",
    "If the connection is tight or a flight is held up, your guide stays with you and rebooks the first available seats; the drive from Kathmandu to Pokhara is the fallback.",
    FAREWELL_POKHARA,
  ],
};

// ---------------------------------------------------------------------------
// The far west: Dhangadhi, Darchula and Api
// ---------------------------------------------------------------------------

export const KTM_DHANGADHI: Stage = {
  key: "ktm-dhangadhi",
  title: T.fly(P.KATHMANDU, P.DHANGADHI, 75),
  stay: P.DHANGADHI,
  walkHours: 0,
  flight: { route: "Kathmandu–Dhangadhi", usd: FARE.ktmDhangadhi },
  paras: [
    "A flight of about 75 minutes west along the Himalaya, with the snow peaks on the right of the plane, to <strong>Dhangadhi (180 m)</strong>, the largest town of the far-western plains.",
    "Dhangadhi is close to the Indian border and to the forests of Shuklaphanta National Park, and is the starting point for the roads into the hills of the far west.",
    "Dhangadhi is hot.",
    "The afternoon is free to rest and to walk through the bazaar. Your guide checks the permits and loads for tomorrow's long drive. Overnight in a hotel in Dhangadhi.",
  ],
};

export const DHANGADHI_KTM: Stage = {
  key: "dhangadhi-ktm",
  title: T.fly(P.DHANGADHI, P.KATHMANDU, 75),
  stay: P.KATHMANDU,
  walkHours: 0,
  flight: { route: "Dhangadhi–Kathmandu", usd: FARE.ktmDhangadhi },
  paras: [
    "A short transfer to the airport for the flight of about 75 minutes back to Kathmandu, with the whole of the western Himalaya along the left-hand windows: Api, Saipal, the Kanjiroba, Dhaulagiri and the Annapurnas.",
    "If the flight is delayed, your guide stays with you until you are on the plane.",
    "Look out for Api and Saipal from the plane.",
    FAREWELL,
  ],
};

export const DHANGADHI_DARCHULA: Stage = {
  key: "dhangadhi-darchula",
  title: T.drive(P.DHANGADHI, P.DARCHULA, 330, 11),
  stay: P.DARCHULA,
  walkHours: 0,
  transport: "Private jeep from Dhangadhi to Darchula",
  paras: [
    "A very long day by jeep north from the plains into the hills of the far west, through Attariya and Dadeldhura and over the ridges of Baitadi, then down into the valley of the <strong>Mahakali River</strong>.",
    "The road follows the Mahakali north to Darchula, with India on the far bank of the river. There are stops for tea and lunch, and the drive takes ten to eleven hours.",
    "<strong>Darchula (940 m)</strong> is the district town on the Mahakali, facing the Indian town of Dharchula across a suspension bridge. Overnight in a hotel in Darchula.",
  ],
};

export const DARCHULA_EXPLORE: Stage = {
  key: "darchula-explore",
  title: T.explore(P.DARCHULA),
  stay: P.DARCHULA,
  walkHours: 2,
  paras: [
    "A rest day after the long drive, and a chance to see something of Darchula. In the morning you walk through the bazaar and along the <strong>Mahakali River</strong>, which forms the border with India, and watch the traffic of traders and families over the suspension bridge.",
    "Darchula is the gateway to the Byas valley and the old trade route to Tibet over the Lipulekh, and the town has a mix of Byansi, Chhetri and Brahmin communities. Your guide takes you to the local temples and the viewpoint above the town.",
    "The afternoon is free to rest and repack for the trek. Overnight in a hotel in Darchula.",
  ],
};

export const DARCHULA_MAKARIGAD: Stage = {
  key: "darchula-latinath-makarigad",
  title: T.driveTrek(P.DARCHULA, P.LATINATH, P.MAKARIGAD, 7, 3),
  stay: P.MAKARIGAD,
  walkHours: 3,
  transport: "Jeep from Darchula to Latinath",
  paras: [
    "A rough drive by jeep east from Darchula over the hills to the roadhead at <strong>Latinath</strong>, in the valley that leads towards the Api Himal. It takes three to four hours.",
    "From Latinath you walk into the valley of the Chamelia, through terraced fields and villages of Chhetri and Thakuri families, with the first glimpses of the snow peaks of Api ahead.",
    "Carry snacks for the jeep ride.",
    "<strong>Makarigad (1,630 m)</strong> is a village in the valley, where you stay in a homestay. Around three hours on foot. Overnight in Makarigad.",
  ],
};

export const MAKARIGAD_GHUSA: Stage = {
  key: "makarigad-ghusa",
  title: T.trek(P.MAKARIGAD, P.GHUSA, 9, 5),
  stay: P.GHUSA,
  walkHours: 5,
  paras: [
    "The trail follows the valley north through terraced fields and forest, climbing steadily towards the mountains.",
    "This is one of the least-visited corners of Nepal, and the villages see very few foreigners. Expect curious children and invitations to stop for tea.",
    "The trail follows the river through the Chamelia valley, where families farm wheat, maize and rice on the terraces and keep goats and buffalo. The walking is easy, with time to stop in the villages and talk with the people.",
    "<strong>Ghusa (2,210 m)</strong> is the last village below the Api Himal, with terraced fields and a school. Around five hours. Overnight in a homestay in Ghusa.",
  ],
};

export const GHUSA_DHAULI: Stage = {
  key: "ghusa-dhauli-odar",
  title: T.trek(P.GHUSA, P.DHAULI_ODAR, 10, 6),
  stay: P.DHAULI_ODAR,
  walkHours: 6,
  paras: [
    "You leave the last village and climb through forest of oak, rhododendron and bamboo into the <strong>Api Nampa Conservation Area</strong>. From here on the crew carries the camping equipment.",
    "The forest is home to Himalayan black bears, musk deer and red pandas, and the trail is used mainly by herders taking their animals to the high pastures.",
    "There is little water on the climb, so fill your bottles in Ghusa.",
    "You camp at <strong>Dhauli Odar (3,100 m)</strong>, beneath a great rock overhang in the forest. Around six hours. Overnight in camp.",
  ],
};

export const DHAULI_APIBC: Stage = {
  key: "dhauli-odar-api-bc",
  title: T.trek(P.DHAULI_ODAR, P.API_BC, 10, 5),
  stay: P.API_BC,
  walkHours: 5,
  paras: [
    "The forest thins as you climb, and the trail comes out onto open pastures with the full height of <strong>Api (7,132 m)</strong>, the highest peak of the far west, ahead.",
    "The mountain was first climbed in 1960 and has been attempted only a handful of times since. Its glaciers pour down towards the pastures, and the silence is complete.",
    "Walk slowly and drink plenty: you gain about 750 m today.",
    "<strong>Api Base Camp (3,860 m)</strong> is a pasture with a simple lodge facing the glaciers of Api. Around five hours. Overnight at Api Base Camp.",
  ],
};

export const APIBC_EXPLORE: Stage = {
  key: "api-bc-explore",
  title: T.hike(P.API_VIEWPOINT, P.API_BC),
  stay: P.API_BC,
  walkHours: 5,
  highPoint: P.API_VIEWPOINT,
  paras: [
    "A day at the foot of the mountain. You climb the moraine above base camp towards the glaciers, to a viewpoint at around 4,200 m.",
    "From the viewpoint you look up at the south face of <strong>Api</strong> and the peaks around it — Nampa, Bobaye and the ridge to the Tibetan border — and across the far west to Saipal.",
    "Blue sheep and Himalayan tahr graze on the slopes above the moraine, and lammergeiers ride the air currents along the ridge.",
    "You return to base camp for the afternoon. Around five hours. Overnight at Api Base Camp.",
  ],
};

export const APIBC_EXPLORE2: Stage = {
  key: "api-bc-explore-2",
  title: T.explore(P.API_BC),
  stay: P.API_BC,
  walkHours: 3,
  paras: [
    "A second day at base camp, for those who want more time with the mountain. In the morning walk along the pastures below the glaciers and look for blue sheep and Himalayan tahr on the slopes above.",
    "The light on Api at sunrise and sunset is the highlight of the day; in between there is time to rest, read and talk with the herders who graze their animals here in summer.",
    "The extra day also gives your guide a reserve if the weather was poor on the first day. Overnight at Api Base Camp.",
  ],
};

export const APIBC_GHUSA: Stage = {
  key: "api-bc-ghusa",
  title: T.trek(P.API_BC, P.GHUSA, 20, 8),
  stay: P.GHUSA,
  walkHours: 8,
  paras: [
    "A long descent from base camp back through the pastures and the forest, past Dhauli Odar, to the last village.",
    "The trail is steep in places and can be slippery after rain, so trekking poles help. The air grows warmer and the forest thicker as you descend.",
    "Take a last look back at the glaciers of Api as you leave the pastures. The forest below Dhauli Odar is home to musk deer and Himalayan black bears, and the trail through it is shaded and cool in the afternoon.",
    "You reach <strong>Ghusa (2,210 m)</strong> in the late afternoon. Around eight hours. Overnight in a homestay in Ghusa.",
  ],
};

export const APIBC_DHAULI: Stage = {
  key: "api-bc-dhauli-odar",
  title: T.trek(P.API_BC, P.DHAULI_ODAR, 10, 4),
  stay: P.DHAULI_ODAR,
  walkHours: 4,
  paras: [
    "An easy descent from base camp through the pastures back into the forest, with Api behind you for the first part of the morning.",
    "The short day leaves the afternoon free at the great rock overhang of Dhauli Odar, with time to look for wildlife in the forest around the camp.",
    "Look back from the edge of the pastures for a last view of the glaciers of Api in the morning light. In the forest around Dhauli Odar you may hear the call of the Himalayan monal and see the tracks of musk deer on the trail.",
    "You camp again at <strong>Dhauli Odar (3,100 m)</strong>. Around four hours. Overnight in camp.",
  ],
};

export const DHAULI_GHUSA: Stage = {
  key: "dhauli-odar-ghusa",
  title: T.trek(P.DHAULI_ODAR, P.GHUSA, 10, 4),
  stay: P.GHUSA,
  walkHours: 4,
  paras: [
    "You walk down through the forest of oak and rhododendron to the first fields and the village of Ghusa.",
    "The descent is steady and pleasant, with views back to the snow of Api through the trees.",
    "The forest is rich in birds, and in spring the rhododendrons flower along the trail. The villagers of Ghusa farm barley, wheat and potatoes, and the homestay family usually cooks a meal of local food, often with fresh greens from the garden and buffalo milk.",
    "Back in <strong>Ghusa (2,210 m)</strong> there is a homestay and a warm kitchen. Around four hours. Overnight in a homestay in Ghusa.",
  ],
};

export const GHUSA_MAKARIGAD: Stage = {
  key: "ghusa-makarigad",
  title: T.trek(P.GHUSA, P.MAKARIGAD, 9, 4),
  stay: P.MAKARIGAD,
  walkHours: 4,
  paras: [
    "An easy walk down the valley through terraced fields and villages, with the snow peaks of Api behind you.",
    "There is time on the way to stop in the villages and talk with families, many of whom will have watched you go up.",
    "The villagers of the Chamelia valley are mostly Chhetri and Thakuri families, who farm wheat, maize and rice on the terraces and keep goats and buffalo. In autumn the fields are golden with the harvest and the threshing is done on the flat roofs.",
    "<strong>Makarigad (1,630 m)</strong> is the village where you stayed on the way in. Around four hours. Overnight in a homestay in Makarigad.",
  ],
};

export const MAKARIGAD_DARCHULA: Stage = {
  key: "makarigad-latinath-darchula",
  title: T.trekDrive(P.MAKARIGAD, P.LATINATH, P.DARCHULA, 7, 3),
  stay: P.DARCHULA,
  walkHours: 3,
  transport: "Jeep from Latinath to Darchula",
  paras: [
    "A short walk up out of the valley to the roadhead at <strong>Latinath</strong>, where you say goodbye to the porters and crew.",
    "From Latinath a jeep takes you back over the hills to Darchula, three to four hours on the rough mountain road.",
    "In the evening there is a farewell party for the porters and crew. Many of them come from the villages of the Chamelia valley, and some will have walked this trail to Api with pilgrims and herders many times before.",
    "<strong>Darchula (940 m)</strong> is the district town on the Mahakali River, with a hotel and a hot shower. Overnight in a hotel in Darchula.",
  ],
};

export const DARCHULA_DHANGADHI: Stage = {
  key: "darchula-dhangadhi",
  title: T.drive(P.DARCHULA, P.DHANGADHI, 330, 11),
  stay: P.DHANGADHI,
  walkHours: 0,
  transport: "Private jeep from Darchula to Dhangadhi",
  paras: [
    "A very long day by jeep back to the plains, down the Mahakali valley and over the ridges of Baitadi and Dadeldhura to Attariya and Dhangadhi.",
    "There are stops for tea and lunch on the way, and the drive takes ten to eleven hours.",
    "The road climbs over the ridges of Baitadi and Dadeldhura, with views back to the snow peaks of Api on a clear morning, and drops through the forested Siwalik hills to the plains. Stop at the hilltop temples of Baitadi if there is time.",
    "<strong>Dhangadhi (180 m)</strong> is the largest town of the far-western plains, with the airport for the flight back to Kathmandu. Overnight in a hotel in Dhangadhi.",
  ],
};

// ---------------------------------------------------------------------------
// Saipal
// ---------------------------------------------------------------------------

export const DHANGADHI_CHAINPUR: Stage = {
  key: "dhangadhi-chainpur-bajhang",
  title: T.drive(P.DHANGADHI, P.CHAINPUR_BAJHANG, 280, 10),
  stay: P.CHAINPUR_BAJHANG,
  walkHours: 0,
  transport: "Private jeep from Dhangadhi to Chainpur (Bajhang)",
  paras: [
    "A long day by jeep north from the plains through Attariya and the hills of Doti, past Dipayal on the Seti River, and up the Seti valley into Bajhang.",
    "The road climbs and drops over the ridges of the far west, through villages of terraced fields and stone houses. There are stops for tea and lunch, and the drive takes nine to ten hours.",
    "Carry snacks and water for the long drive.",
    "<strong>Chainpur Bajhang (1,250 m)</strong> is the district headquarters of Bajhang on the Seti River. Overnight in a hotel in Chainpur.",
  ],
};

export const CHAINPUR_DHULI: Stage = {
  key: "chainpur-dhuli",
  title: T.drive(P.CHAINPUR_BAJHANG, P.DHULI, 40, 4),
  stay: P.DHULI,
  walkHours: 0,
  transport: "Jeep from Chainpur to Dhuli",
  paras: [
    "A rough drive by jeep north up the Seti valley from Chainpur, through villages and terraced fields, to the end of the road in the upper valley.",
    "The road is slow and bumpy, with long drops to the river, and can be closed for a while after rain. In the afternoon you walk around the village with your guide.",
    "The families of Dhuli farm barley, wheat and potatoes on the terraces.",
    "<strong>Dhuli (2,310 m)</strong> is a village in the upper Seti valley, the last before Saipal. Around four hours' drive. Overnight in a homestay in Dhuli.",
  ],
};

export const DHULI_SAIPAL_CAMP: Stage = {
  key: "dhuli-saipal-camp",
  title: T.trek(P.DHULI, P.SAIPAL_CAMP, 8, 6),
  stay: P.SAIPAL_CAMP,
  walkHours: 6,
  paras: [
    "You leave the last village and climb steeply through forest of oak, rhododendron and fir towards the Saipal range. From here on the crew carries the camping equipment.",
    "The forest is rich in birds and wildlife, and the views open up as you climb, back over the hills of Bajhang and ahead to the snow peaks of Saipal.",
    "Fill your bottles at the streams.",
    "You camp at <strong>Saipal Camp (3,670 m)</strong>, a pasture in the forest. You gain more than 1,300 m today, so walk slowly. Around six hours. Overnight in camp.",
  ],
};

export const SAIPAL_CAMP_ACCLIM: Stage = {
  key: "saipal-camp-acclim",
  title: T.acclim(P.SAIPAL_CAMP),
  stay: P.SAIPAL_CAMP,
  walkHours: 3,
  paras: [
    "A rest day to acclimatise after the big climb from Dhuli. In the morning you walk up the slopes above camp for two or three hours, gaining a few hundred metres for the view of the Saipal range, and then return to sleep.",
    "The pastures around the camp are used by herders in summer, and blue sheep and Himalayan tahr graze on the cliffs above.",
    "Drink plenty and rest in the afternoon.",
    "The afternoon is free to rest and drink plenty. Your guide checks everyone's oxygen saturation in the evening. Overnight in camp.",
  ],
};

export const SAIPAL_CAMP_BC: Stage = {
  key: "saipal-camp-bc",
  title: T.trek(P.SAIPAL_CAMP, P.SAIPAL_BC, 6, 4),
  stay: P.SAIPAL_BC,
  walkHours: 4,
  paras: [
    "The trail climbs out of the last trees onto open pastures and moraine, with the glaciers of the Saipal range ahead.",
    "<strong>Saipal Himal (7,031 m)</strong> is the second-highest peak of the far west and one of the least-visited 7,000 m peaks in Nepal. Its glaciers and ice walls fill the head of the valley.",
    "Walk slowly: the air is thin above 4,000 m. The crew pitches camp near a stream, and your guide checks everyone's oxygen saturation in the evening.",
    "You camp at <strong>Saipal Base Camp (4,100 m)</strong>, in the high valley below the mountain. Around four hours. Overnight in camp.",
  ],
};

export const SAIPAL_BC_EXPLORE: Stage = {
  key: "saipal-bc-explore",
  title: T.hike(P.SAIPAL_VIEWPOINT, P.SAIPAL_BC),
  stay: P.SAIPAL_BC,
  walkHours: 5,
  highPoint: P.SAIPAL_VIEWPOINT,
  paras: [
    "A day at the foot of the mountain. You climb the moraine above base camp towards the glaciers, to a viewpoint at around 4,500 m.",
    "From the moraine the south face of <strong>Saipal</strong> rises above you, with the peaks of the range around it and, far to the west, the snow of Api.",
    "Blue sheep and Himalayan tahr graze on the slopes above the moraine, and lammergeiers ride the air currents along the ridges. Carry warm layers and a packed lunch, as there is no shelter on the moraine.",
    "You return to camp in the afternoon. Around five hours. Overnight in camp at Saipal Base Camp.",
  ],
};

export const SAIPAL_BC_DHULI: Stage = {
  key: "saipal-bc-dhuli",
  title: T.trek(P.SAIPAL_BC, P.DHULI, 14, 7),
  stay: P.DHULI,
  walkHours: 7,
  paras: [
    "A long descent from base camp through the pastures and forest back to the village of Dhuli, with Saipal behind you.",
    "The descent is steep in places, so trekking poles help. The air grows warmer and the forest thicker as you go down.",
    "Take a last look back at Saipal and its glaciers as you leave the pastures. The forest below is home to Himalayan black bears and musk deer, and the descent through it is shaded and cool in the afternoon, with the river growing louder as you go down.",
    "Back in <strong>Dhuli (2,310 m)</strong> there is a homestay and a farewell party for the camping crew. Around seven hours. Overnight in a homestay in Dhuli.",
  ],
};

export const DHULI_CHAINPUR: Stage = {
  key: "dhuli-chainpur",
  title: T.drive(P.DHULI, P.CHAINPUR_BAJHANG, 40, 4),
  stay: P.CHAINPUR_BAJHANG,
  walkHours: 0,
  transport: "Jeep from Dhuli to Chainpur",
  paras: [
    "A rough drive by jeep back down the Seti valley to Chainpur, through the villages and terraced fields of the upper valley.",
    "The afternoon is free in the district headquarters to rest and walk through the bazaar.",
    "The road follows the Seti River through the terraced villages of the upper valley, where families farm barley, wheat and rice and keep goats and buffalo. If the road is closed by a landslide, porters carry the bags to a jeep on the other side, and the drive may take a little longer than planned.",
    "<strong>Chainpur Bajhang (1,250 m)</strong> has a hotel and a hot shower. Around four hours' drive. Overnight in a hotel in Chainpur.",
  ],
};

export const CHAINPUR_DHANGADHI: Stage = {
  key: "chainpur-bajhang-dhangadhi",
  title: T.drive(P.CHAINPUR_BAJHANG, P.DHANGADHI, 280, 10),
  stay: P.DHANGADHI,
  walkHours: 0,
  transport: "Private jeep from Chainpur (Bajhang) to Dhangadhi",
  paras: [
    "A long day by jeep back to the plains, down the Seti valley through Doti and Dipayal and on to Attariya and Dhangadhi.",
    "There are stops for tea and lunch on the way, and the drive takes nine to ten hours.",
    "The road follows the Seti River for much of the way, through villages of terraced fields and stone houses, and climbs over the ridges of Doti before it drops to the plains. If you have time, stop at the old Doti capital at Dipayal on the way.",
    "<strong>Dhangadhi (180 m)</strong> is the largest town of the far-western plains, with the airport for the flight back to Kathmandu. Overnight in a hotel in Dhangadhi.",
  ],
};

// ---------------------------------------------------------------------------
// Khaptad
// ---------------------------------------------------------------------------

export const DHANGADHI_SILGADHI: Stage = {
  key: "dhangadhi-silgadhi",
  title: T.drive(P.DHANGADHI, P.SILGADHI, 240, 8),
  stay: P.SILGADHI,
  walkHours: 0,
  transport: "Private jeep from Dhangadhi to Silgadhi",
  paras: [
    "A long drive north from the plains through Attariya and up into the hills of Doti, past Budar and down to the Seti River at Dipayal.",
    "From Dipayal the road climbs to the old ridge-top town of Silgadhi, with its temple-lined bazaar. There are stops for tea and lunch, and the drive takes seven to eight hours.",
    "Silgadhi's temples, including the Shaileshwari temple, are worth a short visit in the evening, and the old town's stone-paved bazaar is lively at dusk.",
    "<strong>Silgadhi (1,300 m)</strong> is the old capital of the Doti kingdom, at the foot of the Khaptad plateau. Overnight in a hotel in Silgadhi.",
  ],
};

export const SILGADHI_JHIGRANA: Stage = {
  key: "silgadhi-jhigrana",
  title: T.trek(P.SILGADHI, P.JHIGRANA, 14, 6),
  stay: P.JHIGRANA,
  walkHours: 6,
  paras: [
    "You leave Silgadhi on foot and climb through terraced fields and villages, then through forest of pine and oak, past the settlement of <strong>Bichpani</strong>.",
    "The trail climbs steadily up the long ridge towards the plateau, with views back over the hills of Doti and the Seti valley.",
    "Bichpani has a few tea shops, the last before the plateau, and the trail above it climbs steadily through the forest. Carry water and snacks, as there is little on the upper part of the climb.",
    "<strong>Jhigrana (2,300 m)</strong> is a small settlement on the ridge below the Khaptad plateau. Around six hours. Overnight in a homestay in Jhigrana.",
  ],
};

export const JHIGRANA_KHAPTAD: Stage = {
  key: "jhigrana-khaptad",
  title: T.trek(P.JHIGRANA, P.KHAPTAD, 12, 6),
  stay: P.KHAPTAD,
  walkHours: 6,
  paras: [
    "The trail climbs through dense forest of rhododendron, oak and fir into <strong>Khaptad National Park</strong>, and then comes out onto the rolling grasslands of the plateau.",
    "The plateau is a landscape of open meadows, called patans, separated by forest, with wildflowers in summer and autumn and views of the snow peaks of the far west.",
    "The forest is home to leopards, musk deer and Himalayan black bears, and is full of birds. The park office at the headquarters checks the permits on arrival.",
    "<strong>Khaptad (3,050 m)</strong> is the park headquarters on the patans, with simple lodges. Around six hours. Overnight at Khaptad.",
  ],
};

export const KHAPTAD_EXPLORE: Stage = {
  key: "khaptad-explore",
  title: T.explore(P.KHAPTAD),
  stay: P.KHAPTAD,
  walkHours: 5,
  highPoint: P.SAHASRA_LINGA,
  paras: [
    "A day on the plateau. In the morning you visit the <strong>ashram of Khaptad Baba</strong>, a hermit and teacher who lived here for fifty years until his death in 1996, now a small museum, and the shrine at <strong>Triveni</strong>, where three streams meet.",
    "Then you climb to <strong>Sahasra Linga (3,276 m)</strong>, the highest point of the plateau, for the view of Api, Saipal and the snow peaks of the far west.",
    "The patans are full of wildflowers in late summer and autumn, and the forest is home to musk deer, leopards and many birds. Overnight at Khaptad.",
  ],
};

export const KHAPTAD_DAHA_DAY: Stage = {
  key: "khaptad-daha",
  title: T.explore(P.KHAPTAD),
  stay: P.KHAPTAD,
  walkHours: 5,
  paras: [
    "A second day on the plateau, walking east across the patans to <strong>Khaptad Daha</strong>, a small lake in the forest that is a place of pilgrimage at the full moon of August.",
    "The trail crosses meadow after meadow, with the forest closing in between them, and passes herders' camps and small shrines.",
    "The lake is surrounded by forest and meadows, and its banks are a good place to look for birds and for the deer that graze at the forest edge in the early morning. Carry a packed lunch and plenty of water, as there is no shelter on the way.",
    "You return to the park headquarters in the afternoon. Around five hours. Overnight at Khaptad.",
  ],
};

export const KHAPTAD_SILGADHI: Stage = {
  key: "khaptad-silgadhi",
  title: T.trek(P.KHAPTAD, P.SILGADHI, 26, 8),
  stay: P.SILGADHI,
  walkHours: 8,
  paras: [
    "A long descent of almost 1,800 m from the plateau, through the forest to Jhigrana and on down the ridge through the villages and fields to Silgadhi.",
    "The trail is steep in places, so trekking poles help, and the air grows warm as you drop into the hills of Doti.",
    "In spring the rhododendrons are in flower in the forest below the plateau.",
    "Back in <strong>Silgadhi (1,300 m)</strong> there is a hotel, a hot shower and a farewell party for the crew. Around eight hours. Overnight in a hotel in Silgadhi.",
  ],
};

export const SILGADHI_DHANGADHI: Stage = {
  key: "silgadhi-dhangadhi",
  title: T.drive(P.SILGADHI, P.DHANGADHI, 240, 8),
  stay: P.DHANGADHI,
  walkHours: 0,
  transport: "Private jeep from Silgadhi to Dhangadhi",
  paras: [
    "A long drive back to the plains, down from Silgadhi to the Seti River at Dipayal and through the hills of Doti to Attariya and Dhangadhi.",
    "There are stops for tea and lunch on the way, and the drive takes seven to eight hours.",
    "The road drops from the hills of Doti through the forested Siwalik range to the plains, and the change in the air and the landscape over the day is remarkable. There are good views back to the snow peaks of the far west on a clear morning.",
    "<strong>Dhangadhi (180 m)</strong> is the largest town of the far-western plains, with the airport for the flight back to Kathmandu. Overnight in a hotel in Dhangadhi.",
  ],
};

export const NEPALGUNJ_DHANGADHI: Stage = {
  key: "nepalgunj-dhangadhi",
  title: T.drive(P.NEPALGUNJ, P.DHANGADHI, 220, 6),
  stay: P.DHANGADHI,
  walkHours: 0,
  transport: "Private vehicle from Nepalgunj to Dhangadhi",
  paras: [
    "A drive west across the plains on the <strong>East–West Highway</strong>, through Kohalpur and the forests of the Bardiya area, crossing the great Karnali River on the long bridge at Chisapani.",
    "The road passes through the villages of the Tharu people, whose painted mud houses and fields line the highway. There are stops for tea and lunch.",
    "The Karnali bridge at Chisapani is one of the longest in Nepal, a fine viewpoint over the river.",
    "<strong>Dhangadhi (180 m)</strong> is the largest town of the far-western plains. Around six hours. Overnight in a hotel in Dhangadhi.",
  ],
};

// ---------------------------------------------------------------------------
// Bajura: Badimalika and Budhinanda
// ---------------------------------------------------------------------------

export const NEPALGUNJ_KOLTI_MARTADI: Stage = {
  key: "nepalgunj-kolti-martadi",
  title: T.flyDrive(P.NEPALGUNJ, P.KOLTI, P.MARTADI, 40, 3),
  stay: P.MARTADI,
  walkHours: 0,
  flight: { route: "Nepalgunj–Kolti", usd: FARE.nepalgunjKolti },
  transport: "Jeep from Kolti to Martadi",
  paras: [
    "An early flight of about 40 minutes north over the hills to the airstrip at <strong>Kolti (1,400 m)</strong> in eastern Bajura, one of the most remote districts of Nepal.",
    "From Kolti a jeep takes you west along the valley of the Budhiganga to the district headquarters, a rough drive of about three hours through villages and terraced fields.",
    "Bajura sees very few foreign visitors, and the people are curious and welcoming. The afternoon is free to walk through the bazaar.",
    "<strong>Martadi (1,580 m)</strong> is the small headquarters of Bajura, the starting point for Badimalika and Budhinanda. Overnight in a hotel in Martadi.",
  ],
};

export const MARTADI_RATAPANI: Stage = {
  key: "martadi-ratapani",
  title: T.trek(P.MARTADI, P.RATAPANI, 12, 7),
  stay: P.RATAPANI,
  walkHours: 7,
  paras: [
    "A long climb south from Martadi through terraced fields and villages, then through forest of pine, oak and rhododendron, on the pilgrim trail to Badimalika.",
    "You gain more than 1,300 m today, so walk slowly. The views open up over the hills of Bajura as you climb. From here on the crew carries the camping equipment.",
    "In August thousands of pilgrims walk this trail to the temple for Janai Purnima, and in spring and autumn you may share it with small groups of local pilgrims.",
    "You camp at <strong>Ratapani (2,890 m)</strong>, in the forest on the climb to Badimalika. Around seven hours. Overnight in camp.",
  ],
};

export const RATAPANI_PATAN: Stage = {
  key: "ratapani-badimalika-patan",
  title: T.trek(P.RATAPANI, P.BADIMALIKA_PATAN, 4, 3),
  stay: P.BADIMALIKA_PATAN,
  walkHours: 3,
  paras: [
    "A short but steep climb out of the forest onto the open grasslands below the temple, keeping the day short to help your acclimatisation.",
    "The patan is a rolling meadow of grass and wildflowers on the crest of the ridge, used by pilgrims and herders, with views over the whole of the far west.",
    "Carry warm layers, as the patan is cold in the evening.",
    "You camp at <strong>Badimalika Patan (3,800 m)</strong>, just below the temple. In the afternoon walk around the patan for the sunset over the hills. Around three hours. Overnight in camp.",
  ],
};

export const BADIMALIKA_TEMPLE_DAY: Stage = {
  key: "badimalika-temple",
  title: T.trek(P.BADIMALIKA_PATAN, P.RATAPANI, 6, 5, [P.BADIMALIKA_TEMPLE]),
  stay: P.RATAPANI,
  walkHours: 5,
  highPoint: P.BADIMALIKA_TEMPLE,
  paras: [
    "A pre-dawn climb to the <strong>Badimalika Temple (4,090 m)</strong>, one of the most sacred sites of the far west, dedicated to the goddess Malika, in time for the sunrise.",
    "From the temple the view takes in Api, Saipal and the snow peaks of the far west, and the hills of Bajura, Doti and Kalikot falling away on every side. At the full moon of August (Janai Purnima) thousands of pilgrims come here.",
    "After time at the temple you walk back down across the patan and through the forest to <strong>Ratapani (2,890 m)</strong>. Around five hours. Overnight in camp.",
  ],
};

export const RATAPANI_MARTADI: Stage = {
  key: "ratapani-martadi",
  title: T.trek(P.RATAPANI, P.MARTADI, 12, 5),
  stay: P.MARTADI,
  walkHours: 5,
  paras: [
    "A long descent through the forest and the terraced fields to Martadi, with views over the hills of Bajura.",
    "The trail is steep in places, so trekking poles help, and the air grows warmer as you go down.",
    "The forest of pine, oak and rhododendron is rich in birds, and in spring the rhododendrons are in full flower. In the villages above Martadi families farm wheat and rice on the terraces, and the children often walk part of the way with you.",
    "Back in <strong>Martadi (1,580 m)</strong> there is a hotel, a hot shower and a farewell party for the crew. Around five hours. Overnight in a hotel in Martadi.",
  ],
};

export const MARTADI_NEPALGUNJ: Stage = {
  key: "martadi-kolti-nepalgunj",
  title: T.driveFly(P.MARTADI, P.KOLTI, P.NEPALGUNJ, 40, 3),
  stay: P.NEPALGUNJ,
  walkHours: 0,
  transport: "Jeep from Martadi to Kolti",
  flight: { route: "Kolti–Nepalgunj", usd: FARE.nepalgunjKolti },
  paras: [
    "An early drive by jeep back along the Budhiganga valley to the airstrip at <strong>Kolti</strong>, in time for the flight of about 40 minutes to Nepalgunj.",
    "Flights from Kolti depend on the weather, and if one is held up your guide stays with you and rebooks the first available seats.",
    "The jeep stops for tea on the way.",
    "The rest of the day is free in <strong>Nepalgunj (150 m)</strong>: a hot shower, lunch and a visit to the Bageshwari temple in the old town. Overnight in a hotel in Nepalgunj.",
  ],
};

export const NEPALGUNJ_KTM: Stage = {
  key: "nepalgunj-ktm",
  title: T.fly(P.NEPALGUNJ, P.KATHMANDU, 60),
  stay: P.KATHMANDU,
  walkHours: 0,
  flight: { route: "Nepalgunj–Kathmandu", usd: FARE.ktmNepalgunj },
  paras: [
    "A morning flight of about an hour from Nepalgunj back to Kathmandu, with the snow peaks along the left-hand windows: Dhaulagiri, the Annapurnas, Manaslu and the Ganesh Himal.",
    "If the flight is delayed, your guide stays with you until you are on the plane.",
    "In Kathmandu you are met at the airport and taken to your hotel.",
    FAREWELL,
  ],
};

export const MARTADI_PANDUSAIN: Stage = {
  key: "martadi-pandusain",
  title: T.trek(P.MARTADI, P.PANDUSAIN, 12, 7),
  stay: P.PANDUSAIN,
  walkHours: 7,
  paras: [
    "You leave Martadi to the north, on the pilgrim trail to Budhinanda, climbing through terraced fields and villages and then through pine and oak forest.",
    "The trail climbs more than 1,200 m today, with views back over the Budhiganga valley and ahead to the high ridges of northern Bajura. From here on the crew carries the camping equipment.",
    "There are no shops or lodges beyond Martadi, so the crew carries everything for the trek. Fill your bottles at the streams, and take your time on the long climb.",
    "You camp at <strong>Pandusain (2,790 m)</strong>, on the pilgrim trail. Around seven hours. Overnight in camp.",
  ],
};

export const PANDUSAIN_BUDHI_HC: Stage = {
  key: "pandusain-budhinanda-hc",
  title: T.trek(P.PANDUSAIN, P.BUDHINANDA_HC, 9, 6),
  stay: P.BUDHINANDA_HC,
  walkHours: 6,
  paras: [
    "The trail climbs through forest of rhododendron and birch and then onto high pastures, with no villages or lodges — only herders' shelters used in summer.",
    "The views widen as you climb, to the peaks of Saipal and the Kanjiroba to the north and the hills of the far west falling away to the south.",
    "Walk slowly and drink plenty: you gain about 1,100 m today. The crew pitches camp near a stream on the pastures.",
    "You camp at <strong>Budhinanda High Camp (3,870 m)</strong>, on the pastures below the lake. Around six hours. Overnight in camp.",
  ],
};

export const BUDHI_HC_ACCLIM: Stage = {
  key: "budhinanda-hc-acclim",
  title: T.acclim(P.BUDHINANDA_HC),
  stay: P.BUDHINANDA_HC,
  walkHours: 3,
  paras: [
    "A rest day to acclimatise before the lake, which lies some 700 m higher. In the morning you walk up the slopes above camp for two or three hours, and then return to sleep.",
    "The pastures are full of wildflowers in late summer, and blue sheep and Himalayan tahr graze on the slopes above.",
    "Drink plenty and rest in the afternoon, and keep warm layers to hand: the camp is cold once the sun goes behind the ridge.",
    "The afternoon is for rest and fluids. Your guide checks everyone's oxygen saturation in the evening. Overnight in camp.",
  ],
};

export const BUDHINANDA_HIKE: Stage = {
  key: "budhinanda-lake",
  title: T.hike(P.BUDHINANDA_LAKE, P.BUDHINANDA_HC),
  stay: P.BUDHINANDA_HC,
  walkHours: 7,
  highPoint: P.BUDHINANDA_LAKE,
  paras: [
    "The day of the lake. You leave camp early and climb over pastures and scree to <strong>Budhinanda Lake (4,575 m)</strong>, a sacred lake in a high basin ringed by rock and snow.",
    "Each year at Janai Purnima, the full moon of August, hundreds of people from Bajura make the long pilgrimage here to bathe in its icy water. At other times you are likely to have it to yourselves.",
    "Carry warm layers and plenty of water.",
    "After time at the lake you return to the high camp for the night. Around seven hours. Overnight in camp.",
  ],
};

export const BUDHI_HC_PANDUSAIN: Stage = {
  key: "budhinanda-hc-pandusain",
  title: T.trek(P.BUDHINANDA_HC, P.PANDUSAIN, 9, 5),
  stay: P.PANDUSAIN,
  walkHours: 5,
  paras: [
    "You descend from the high pastures back into the forest of rhododendron and birch, with the peaks behind you.",
    "The descent is steady and pleasant, with time to look for wildlife in the forest and to enjoy the views over the hills of Bajura.",
    "The pastures below the lake are grazed by sheep and goats in summer, brought up from the villages of Bajura, and the herders may share the trail with you. In the forest the rhododendrons give way to pine and oak as you lose height, and the birdsong is loud in the afternoon.",
    "You camp again at <strong>Pandusain (2,790 m)</strong>. Around five hours. Overnight in camp.",
  ],
};

export const PANDUSAIN_MARTADI: Stage = {
  key: "pandusain-martadi",
  title: T.trek(P.PANDUSAIN, P.MARTADI, 12, 6),
  stay: P.MARTADI,
  walkHours: 6,
  paras: [
    "A long descent through the forest and the terraced fields and villages to Martadi, on the pilgrim trail.",
    "The trail is steep in places, so trekking poles help, and the air grows warmer as you go down.",
    "The descent is through the villages of the Budhiganga valley, where families farm rice, wheat and millet on the terraces and keep buffalo and goats. In the late afternoon the children come home from school along the same trail, and the smell of wood smoke drifts up from the houses.",
    "Back in <strong>Martadi (1,580 m)</strong> there is a hotel, a hot shower and a farewell party for the crew. Around six hours. Overnight in a hotel in Martadi.",
  ],
};

// ---------------------------------------------------------------------------
// Humla: Simikot, the Karnali, Hilsa and Limi
// ---------------------------------------------------------------------------

export const NEPALGUNJ_SIMIKOT_DHARAPORI: Stage = {
  key: "nepalgunj-simikot-dharapori",
  title: T.flyTrek(P.NEPALGUNJ, P.SIMIKOT, P.DHARAPORI, 9, 4),
  stay: P.DHARAPORI,
  walkHours: 4,
  flight: { route: "Nepalgunj–Simikot", usd: FARE.nepalgunjSimikot },
  paras: [
    "An early flight of about 45 minutes over the hills of the far west to <strong>Simikot (2,910 m)</strong>, Humla's hilltop headquarters, reached only by air. Your guide registers the restricted-area permit at the police post.",
    "From Simikot the trail climbs over a ridge above the town and then descends steeply through forest and fields into the gorge of the <strong>Karnali</strong>, Nepal's longest river, which rises near Mount Kailash in Tibet.",
    "<strong>Dharapori (2,300 m)</strong> is a village of lodges on the river. Around four hours on foot. Overnight in a lodge in Dharapori.",
  ],
};

export const DHARAPORI_KERMI: Stage = {
  key: "dharapori-kermi",
  title: T.trek(P.DHARAPORI, P.KERMI, 9, 5),
  stay: P.KERMI,
  walkHours: 5,
  paras: [
    "You follow the Karnali upstream through the gorge, past fields of barley and buckwheat and walnut trees, with the river roaring below.",
    "This is the old trade and pilgrim route to Tibet, and you will meet mule trains and goat caravans carrying goods up and down the valley.",
    "The hot springs are a short walk from the village.",
    "<strong>Kermi (2,670 m)</strong> is a village with natural hot springs half an hour away and two old monasteries, Laikyo and Lhundrup Choeling. In the afternoon soak in the springs. Around five hours. Overnight in a lodge in Kermi.",
  ],
};

export const KERMI_YALBANG: Stage = {
  key: "kermi-yalbang",
  title: T.trek(P.KERMI, P.YALBANG, 10, 6),
  stay: P.YALBANG,
  walkHours: 6,
  paras: [
    "The trail climbs over a pass above Kermi and then follows the Karnali through pine forest and past fields, crossing the river on a suspension bridge.",
    "The country becomes drier and more Tibetan as you go, with chortens, mani walls and prayer flags along the trail.",
    "Look out for the carved mani stones along the trail.",
    "<strong>Yalbang (3,020 m)</strong> is a village with the large <strong>Namkha Khyung Dzong</strong> monastery, home to more than a hundred monks; visitors are welcome at the evening prayers. Around six hours. Overnight in a lodge in Yalbang.",
  ],
};

export const YALBANG_TUMKOT: Stage = {
  key: "yalbang-tumkot",
  title: T.trek(P.YALBANG, P.TUMKOT, 12, 6),
  stay: P.TUMKOT,
  walkHours: 6,
  paras: [
    "You continue up the Karnali gorge on a trail cut into the cliffs in places, past the village of <strong>Yangar</strong> and the long climb to Muchu.",
    "The gorge is dramatic, with the river far below and the trail built out from the rock on narrow ledges. A new road is being cut along parts of it, and you may share some sections with it.",
    "<strong>Tumkot (3,380 m)</strong> is a village below the Sakya monastery of <strong>Dhungkar Choezom</strong>, one of the most important in the region. Around six hours. Overnight in camp or a lodge at Tumkot.",
  ],
};

export const TUMKOT_YARI: Stage = {
  key: "tumkot-yari",
  title: T.trek(P.TUMKOT, P.YARI, 10, 6),
  stay: P.YARI,
  walkHours: 6,
  paras: [
    "The trail climbs steadily out of the Karnali gorge onto drier, higher ground, with views of the snow peaks along the Tibetan border.",
    "The landscape now looks like the Tibetan plateau: bare brown hills, juniper scrub and a huge sky, with the villages built of stone and mud in the Tibetan style.",
    "The climb is steady, so walk slowly and drink plenty. Yari has a few simple lodges and a small shop.",
    "<strong>Yari (3,700 m)</strong> is a village of Tibetan-style houses below the Nara La. Around six hours. Overnight in a lodge in Yari.",
  ],
};

export const NARA_LA_DAY: Stage = {
  key: "nara-la",
  title: T.trek(P.YARI, P.HILSA, 14, 7, [P.NARA_LA]),
  stay: P.HILSA,
  walkHours: 7,
  highPoint: P.NARA_LA,
  paras: [
    "The crossing to the border. You climb steadily from Yari to the <strong>Nara La (4,560 m)</strong>, a pass hung with prayer flags, from which, on a clear day, you can see the snow of the peaks of Tibet beyond the Karnali.",
    "The descent on the far side is long and steep, down a dusty trail to the Karnali, with the Tibetan side of the river across the valley.",
    "<strong>Hilsa (3,640 m)</strong> is the border post on the Karnali, facing the Tibetan side of the river, where Kailash pilgrims cross into Tibet. Around seven hours. Overnight in a lodge in Hilsa.",
  ],
};

export const HILSA_SIMIKOT: Stage = {
  key: "hilsa-simikot",
  title: T.drive(P.HILSA, P.SIMIKOT, 95, 8),
  stay: P.SIMIKOT,
  walkHours: 0,
  transport: "Jeep from Hilsa to Simikot",
  paras: [
    "A long, rough day by four-wheel-drive jeep back down the Karnali on the new road that links Hilsa with Simikot, past Yari, Tumkot, Yalbang and Kermi.",
    "The road is slow and dramatic, with long drops to the river, and parts of it may be closed by landslides; if so, your guide arranges porters or horses for the section.",
    "Carry snacks and water for the drive.",
    "<strong>Simikot (2,910 m)</strong> is Humla's hilltop headquarters, with lodges and the airstrip. In the evening there is a farewell party for the crew. Around eight hours. Overnight in a lodge in Simikot.",
  ],
};

export const SIMIKOT_KTM: Stage = {
  key: "simikot-ktm",
  title: T.fly2(P.SIMIKOT, P.KATHMANDU, P.NEPALGUNJ),
  stay: P.KATHMANDU,
  walkHours: 0,
  flight: { route: "Simikot–Nepalgunj–Kathmandu", usd: FARE.nepalgunjSimikot + FARE.ktmNepalgunj },
  paras: [
    "An early flight of about 45 minutes from Simikot to <strong>Nepalgunj</strong> over the hills of the far west. Flights from Simikot depend on the weather, and if one is held up your guide stays with you and rebooks the first available seats.",
    "In Nepalgunj you change planes for the hour-long flight to Kathmandu, with time for lunch in between.",
    FAREWELL,
  ],
};

export const HILSA_MANEPEME: Stage = {
  key: "hilsa-manepeme",
  title: T.trek(P.HILSA, P.MANEPEME, 10, 6),
  stay: P.MANEPEME,
  walkHours: 6,
  paras: [
    "You leave the border and head east into the <strong>Limi valley</strong>, one of the most remote and traditional Tibetan Buddhist areas in Nepal, opened to foreigners only in the early 2000s.",
    "The trail climbs above the Karnali on a path cut into the cliffs, with the river far below and the Tibetan hills across the valley. From here on the crew carries the camping equipment.",
    "Water is scarce on the cliff path.",
    "You camp at <strong>Manepeme (3,960 m)</strong>, below a cliff of carved mani stones and a meditation cave. Around six hours. Overnight in camp.",
  ],
};

export const MANEPEME_TIL: Stage = {
  key: "manepeme-til",
  title: T.trek(P.MANEPEME, P.TIL, 10, 5),
  stay: P.TIL,
  walkHours: 5,
  paras: [
    "The trail continues along the high slopes of the Limi valley, through a dry landscape of juniper and rock, with the snow peaks of the border above.",
    "This is the home of snow leopards, wild yaks and Tibetan wild asses, and the herders of Limi graze their yaks on the high pastures in summer.",
    "Til's houses are built close together for warmth.",
    "<strong>Til (3,940 m)</strong> is the westernmost of the three Limi villages, close to the Tibetan border, with a monastery and flat-roofed houses. Around five hours. Overnight in a homestay in Til.",
  ],
};

export const TIL_HALJI: Stage = {
  key: "til-halji",
  title: T.trek(P.TIL, P.HALJI, 9, 4),
  stay: P.HALJI,
  walkHours: 4,
  paras: [
    "An easy walk east along the Limi valley, past fields of barley and mustard, chortens and mani walls, to the main village of Limi.",
    "<strong>Halji (3,740 m)</strong> is built around the <strong>Rinchenling monastery</strong>, founded in the 11th century and one of the oldest in the Tibetan world, with murals and statues of great age and beauty.",
    "The fields of Limi grow barley, mustard and buckwheat in the short summer.",
    "You arrive by lunchtime, with the afternoon to visit the monastery with your guide. Around four hours. Overnight in a homestay in Halji.",
  ],
};

export const HALJI_EXPLORE: Stage = {
  key: "halji-explore",
  title: T.explore(P.HALJI),
  stay: P.HALJI,
  walkHours: 3,
  paras: [
    "A day in Halji to rest, acclimatise and see the life of the Limi valley. In the morning the monks of Rinchenling may let you watch their prayers, and your guide shows you the old murals and the library.",
    "In the afternoon you walk through the village and the fields, where families farm barley and mustard and spin wool, and climb the hillside above for the view up and down the valley.",
    "Life here follows the old Tibetan pattern, and families move with their yaks to the high pastures in summer. Overnight in a homestay in Halji.",
  ],
};

export const HALJI_JANG: Stage = {
  key: "halji-jang",
  title: T.trek(P.HALJI, P.JANG, 10, 4),
  stay: P.JANG,
  walkHours: 4,
  paras: [
    "You follow the Limi valley east to the highest of its three villages, past chortens, mani walls and fields.",
    "Below <strong>Jang</strong> there are natural hot springs beside the river, which make a fine place to rest in the afternoon.",
    "The hot springs below Jang are rustic, with pools built of stone beside the river, but a soak in them after the walk is one of the pleasures of the Limi valley. In the evening the families of Jang often gather for prayers at the small monastery.",
    "<strong>Jang (4,010 m)</strong> is the highest Limi village, with flat-roofed houses and a small monastery. Around four hours. Overnight in a homestay in Jang.",
  ],
};

export const JANG_TALUNG: Stage = {
  key: "jang-talung",
  title: T.trek(P.JANG, P.TALUNG, 12, 6),
  stay: P.TALUNG,
  walkHours: 6,
  paras: [
    "You leave the last village of Limi and climb up the valley to the east, through yak pastures and past herders' camps, towards the Nyalu La.",
    "The landscape is high and wild, with the snow peaks of the border on one side and the Limi Himal on the other. Watch for wild yaks and blue sheep.",
    "There is no settlement above Jang, so the crew carries everything for the next two nights. Fill your bottles at the streams.",
    "You camp at <strong>Talung (4,260 m)</strong>, a herders' camp in the high valley. Around six hours. Overnight in camp.",
  ],
};

export const NYALU_LA_DAY: Stage = {
  key: "nyalu-la",
  title: T.trek(P.TALUNG, P.SHINJUNGMA, 18, 8, [P.NYALU_LA]),
  stay: P.SHINJUNGMA,
  walkHours: 8,
  highPoint: P.NYALU_LA,
  paras: [
    "The crossing out of Limi. You climb to the <strong>Nyalu La (4,950 m)</strong>, the high pass that cuts Limi off from the rest of Humla for half the year. On a clear day you can see the distant summit of <strong>Mount Kailash</strong> and the peaks of Saipal from the top.",
    "The descent is long, past the small lake of Selima Tso and down through pastures into the forest.",
    "You camp at <strong>Shinjungma (3,650 m)</strong>, in the forest on the south side of the pass. Around eight hours. Overnight in camp.",
  ],
};

export const SHINJUNGMA_KERMI: Stage = {
  key: "shinjungma-kermi",
  title: T.trek(P.SHINJUNGMA, P.KERMI, 12, 6),
  stay: P.KERMI,
  walkHours: 6,
  paras: [
    "A long descent through pine and birch forest to the Karnali valley, where you rejoin the trail you walked on the way in.",
    "The air grows warmer and the forest thicker as you descend, and the fields and walnut trees of the valley are very welcoming after the high country.",
    "The trail follows a stream down through the forest, crossing it several times on stones and logs, before joining the main Karnali trail above Kermi. The hot springs below the village are a fine place to end the walking day.",
    "Back in <strong>Kermi (2,670 m)</strong> there are hot springs for a well-earned soak. Around six hours. Overnight in a lodge in Kermi.",
  ],
};

export const KERMI_SIMIKOT: Stage = {
  key: "kermi-simikot",
  title: T.trek(P.KERMI, P.SIMIKOT, 16, 7),
  stay: P.SIMIKOT,
  walkHours: 7,
  paras: [
    "The last walking day, down the Karnali gorge to Dharapori and then the long climb up the hillside to the ridge above Simikot.",
    "The climb is steep after a week of downhill, but the view from the ridge over the Karnali valley and the snow peaks is fine.",
    "Carry plenty of water for the climb from the river.",
    "<strong>Simikot (2,910 m)</strong> is Humla's hilltop headquarters, with lodges and the airstrip. In the evening there is a farewell party for the crew. Around seven hours. Overnight in a lodge in Simikot.",
  ],
};

export const LAPCHA_HIKE: Stage = {
  key: "lapcha-la-hike",
  title: T.hike(P.LAPCHA_LA, P.TIL),
  stay: P.TIL,
  walkHours: 7,
  highPoint: P.LAPCHA_LA,
  paras: [
    "The day of the Kailash view. You leave Til early and climb north to the <strong>Lapcha La (5,000 m)</strong>, a pass on the ridge of the Tibetan border.",
    "From the pass, on a clear day, you look across the Tibetan plateau to <strong>Mount Kailash (6,638 m)</strong>, the most sacred mountain in Asia, and the waters of <strong>Lake Mansarovar</strong> — a view that pilgrims travel from all over the world to see.",
    "After time on the pass you return the same way to Til for the night. Around seven hours. Overnight in a homestay in Til.",
  ],
};

export const TIL_HILSA: Stage = {
  key: "til-hilsa",
  title: T.trek(P.TIL, P.HILSA, 20, 8),
  stay: P.HILSA,
  walkHours: 8,
  paras: [
    "A long day back along the Limi valley past Manepeme and its mani stones, and down the cliff path to the Karnali and the border post.",
    "The views back up the valley and across to the Tibetan hills are fine, and the trail is mostly downhill.",
    "Look out for blue sheep and Himalayan tahr on the cliffs above the trail, and for the herders bringing their yaks down from the pastures. The cliff path above the Karnali is narrow in places, so your guide keeps the group together on the descent to the border.",
    "You reach <strong>Hilsa (3,640 m)</strong> in the late afternoon. Around eight hours. Overnight in a lodge in Hilsa.",
  ],
};
