import { FAREWELL, FARE, T, type Stage } from "./common";
import * as P from "./places";

/** Days for eastern Nepal: Kanchenjunga, Olangchung Gola and the Lumba Sumba, Pathibhara, the Milke ridge, Makalu and the Arun. */

// ---------------------------------------------------------------------------
// In and out through Bhadrapur, Ilam and Taplejung
// ---------------------------------------------------------------------------

export const KTM_BHADRAPUR_ILAM: Stage = {
  key: "ktm-bhadrapur-ilam",
  title: T.flyDrive(P.KATHMANDU, P.BHADRAPUR, P.ILAM, 110, 4),
  stay: P.ILAM,
  walkHours: 0,
  flight: { route: "Kathmandu–Bhadrapur", usd: FARE.ktmBhadrapur },
  transport: "Private jeep from Bhadrapur to Ilam",
  paras: [
    "A morning flight of about 50 minutes east along the Himalaya — sit on the left for Everest, Makalu and Kanchenjunga — to <strong>Bhadrapur (90 m)</strong>, a small town on the hot plains near the Indian border.",
    "From the airport a jeep takes you north into the hills, climbing through the bazaars of Birtamod and the forested foothills to the tea country of Ilam. The road winds through endless rows of tea bushes, with the snow of Kanchenjunga on the skyline on a clear day.",
    "<strong>Ilam (1,200 m)</strong> is a small hill town surrounded by tea gardens. In the evening walk through the estate above the town and taste the local tea. Around four hours' drive. Overnight in a hotel in Ilam.",
  ],
};

export const ILAM_TAPLEJUNG: Stage = {
  key: "ilam-taplejung",
  title: T.drive(P.ILAM, P.TAPLEJUNG, 150, 7),
  stay: P.TAPLEJUNG,
  walkHours: 0,
  transport: "Private jeep from Ilam to Taplejung",
  paras: [
    "A long day on the Mechi Highway, which runs north along the ridges of eastern Nepal through Phidim and the Limbu hill country, with cardamom fields and terraces falling away on either side.",
    "The road climbs and drops over spur after spur, with the snow peaks of the Kanchenjunga range growing ahead. There are stops for tea and lunch in the roadside bazaars.",
    "<strong>Taplejung (1,820 m)</strong>, also called Phungling, is the district headquarters on a ridge above the Tamor, and the last town before the mountains. Around seven hours. Overnight in a hotel in Taplejung.",
  ],
};

export const TAPLEJUNG_BHADRAPUR: Stage = {
  key: "taplejung-bhadrapur",
  title: T.drive(P.TAPLEJUNG, P.BHADRAPUR, 270, 9),
  stay: P.BHADRAPUR,
  walkHours: 0,
  transport: "Private jeep from Taplejung to Bhadrapur",
  paras: [
    "A long day back to the plains by jeep, south along the Mechi Highway through Phidim and the hill country of Panchthar, then down through the tea gardens of Ilam.",
    "The road drops steadily from the cool hills to the heat of the Terai, and the change in the air and the landscape over the day is remarkable.",
    "If flights are running from Suketar, a short flight to Kathmandu can replace this drive.",
    "<strong>Bhadrapur (90 m)</strong> is a small town on the plains with the airport for the flight back to Kathmandu. Around nine hours. Overnight in a hotel in Bhadrapur.",
  ],
};

export const BHADRAPUR_KTM: Stage = {
  key: "bhadrapur-ktm",
  title: T.fly(P.BHADRAPUR, P.KATHMANDU, 50),
  stay: P.KATHMANDU,
  walkHours: 0,
  flight: { route: "Bhadrapur–Kathmandu", usd: FARE.ktmBhadrapur },
  paras: [
    "A short transfer to the airport for the morning flight to Kathmandu, with the whole eastern Himalaya along the right-hand windows: Kanchenjunga, Makalu, Everest and the peaks of Rolwaling.",
    "Flights from Bhadrapur are reliable, but if one is cancelled your guide rebooks you on the next one and stays with you until you are on the plane.",
    FAREWELL,
  ],
};

// ---------------------------------------------------------------------------
// Kanchenjunga north
// ---------------------------------------------------------------------------

export const TAPLEJUNG_SEKATHUM: Stage = {
  key: "taplejung-sekathum",
  title: T.drive(P.TAPLEJUNG, P.SEKATHUM, 65, 6),
  stay: P.SEKATHUM,
  walkHours: 0,
  transport: "Jeep from Taplejung to Sekathum",
  paras: [
    "A rough drive by four-wheel-drive jeep down from Taplejung into the deep valley of the <strong>Tamor</strong>, past Mitlung and Chirwa, through cardamom fields and subtropical forest.",
    "At Tapethok your guide registers the group's permits at the Kanchenjunga Conservation Area office, and the road continues up the gorge to Lelep and the confluence of the Tamor and the Ghunsa Khola.",
    "If the road is blocked, the jeep stops lower down and you walk the rest of the way.",
    "<strong>Sekathum (1,660 m)</strong> is a small village of lodges beside the Ghunsa Khola, where the walking begins. Around six hours. Overnight in a lodge in Sekathum.",
  ],
};

export const SEKATHUM_AMJILOSA: Stage = {
  key: "sekathum-amjilosa",
  title: T.trek(P.SEKATHUM, P.AMJILOSA, 10, 6),
  stay: P.AMJILOSA,
  walkHours: 6,
  paras: [
    "You follow the <strong>Ghunsa Khola</strong> up a narrow gorge, crossing it on suspension bridges and climbing steeply in places on a trail cut into the cliffs, with waterfalls pouring off the walls.",
    "The last section is a long, steep climb up the side of the gorge, gaining several hundred metres to a shelf high above the river. It is a hard first day; walk slowly and drink plenty.",
    "<strong>Amjilosa (2,440 m)</strong> is a handful of lodges on the shelf, with views down the gorge. Around six hours. Overnight in a lodge in Amjilosa.",
  ],
};

export const AMJILOSA_GYABLA: Stage = {
  key: "amjilosa-gyabla",
  title: T.trek(P.AMJILOSA, P.GYABLA, 9, 5),
  stay: P.GYABLA,
  walkHours: 5,
  paras: [
    "A beautiful day through the forest of the upper Ghunsa gorge: bamboo, oak, rhododendron and fir, hung with moss and lichen, with the river far below.",
    "The trail climbs gently with some ups and downs, passing waterfalls and the occasional herders' shelter. Watch for red pandas and Himalayan langurs in the trees, and for the first glimpses of snow peaks ahead.",
    "Lunch is usually at a small tea house beside a waterfall, the only building between the two villages.",
    "<strong>Gyabla (2,730 m)</strong> is a small Sherpa village in the forest, with prayer flags and a few lodges. Around five hours. Overnight in a lodge in Gyabla.",
  ],
};

export const GYABLA_GHUNSA: Stage = {
  key: "gyabla-ghunsa",
  title: T.trek(P.GYABLA, P.GHUNSA, 11, 5),
  stay: P.GHUNSA,
  walkHours: 5,
  paras: [
    "The valley opens as you climb, and the trail passes through the yak pastures and potato fields of <strong>Phole</strong>, a village of Tibetan refugees with a monastery and carpet workshops.",
    "Beyond Phole the trail follows the river through larch and juniper forest, with snow peaks now close on either side, to the main village of the upper valley.",
    "<strong>Ghunsa (3,430 m)</strong> is a Sherpa village of wooden houses, prayer flags and a gompa, the largest settlement on the north side of Kanchenjunga, with a health post and the conservation area office. Around five hours. Overnight in a lodge in Ghunsa.",
  ],
};

export const GHUNSA_ACCLIM: Stage = {
  key: "ghunsa-acclim",
  title: T.acclim(P.GHUNSA),
  stay: P.GHUNSA,
  walkHours: 4,
  paras: [
    "A rest day in Ghunsa to acclimatise before the high valley. In the morning you climb the hillside above the village through the forest for two or three hours, gaining several hundred metres for a view up the valley to the snow peaks, and then return to sleep.",
    "Ghunsa itself is worth a day: visit the monastery, the conservation area office with its information on snow leopards and red pandas, and the small school.",
    "The afternoon is free to rest, do laundry and buy snacks in the village shop. Your guide checks everyone's oxygen saturation in the evening. Overnight in a lodge in Ghunsa.",
  ],
};

export const GHUNSA_KAMBACHEN: Stage = {
  key: "ghunsa-kambachen",
  title: T.trek(P.GHUNSA, P.KAMBACHEN, 11, 6),
  stay: P.KAMBACHEN,
  walkHours: 6,
  paras: [
    "You leave the last trees behind and follow the river north up a widening valley of pastures and moraine. The trail crosses a long landslide area where your guide keeps the group moving and spaced out.",
    "Around a bend in the valley the great north face of <strong>Jannu (7,711 m)</strong>, known locally as Kumbhakarna, appears ahead — one of the most dramatic mountain walls in the Himalaya.",
    "<strong>Kambachen (4,050 m)</strong> is a summer settlement of stone huts and simple lodges in a broad meadow beneath Jannu. Around six hours. Overnight in a lodge in Kambachen.",
  ],
};

export const KAMBACHEN_ACCLIM: Stage = {
  key: "kambachen-acclim",
  title: T.acclim(P.KAMBACHEN),
  stay: P.KAMBACHEN,
  walkHours: 4,
  paras: [
    "A second acclimatisation day before Lhonak and Pangpema. In the morning you walk up the valley towards the Jannu Glacier or climb the slopes above the village, gaining height for the views of Jannu and the peaks around it.",
    "Blue sheep often graze on the slopes around Kambachen, and the valley is one of the best places in Nepal to look for the tracks of snow leopards.",
    "Your guide checks everyone's oxygen saturation in the evening before the climb to Lhonak.",
    "Back at the lodge for lunch, the afternoon is for rest and fluids. Overnight in a lodge in Kambachen.",
  ],
};

export const KAMBACHEN_LHONAK: Stage = {
  key: "kambachen-lhonak",
  title: T.trek(P.KAMBACHEN, P.LHONAK, 10, 5),
  stay: P.LHONAK,
  walkHours: 5,
  paras: [
    "The trail follows the valley north over moraine and boulder fields beside the river, passing the small settlement of <strong>Ramtang</strong> and the snout of the Kanchenjunga Glacier.",
    "The landscape is now high and bare, with glaciers on every side and the peaks of the Tibetan border ahead. Progress is slow on the rocky ground and in the thin air.",
    "Walk slowly and drink plenty.",
    "<strong>Lhonak (4,780 m)</strong> is a few lodges on a wide sandy plain beside the glacier, surrounded by snow peaks. Around five hours. A cold night. Overnight in a lodge in Lhonak.",
  ],
};

export const PANGPEMA_DAY: Stage = {
  key: "pangpema",
  title: T.hike(P.PANGPEMA, P.LHONAK),
  stay: P.LHONAK,
  walkHours: 7,
  highPoint: P.PANGPEMA,
  paras: [
    "The highlight of the trek. You leave Lhonak early and follow the lateral moraine of the <strong>Kanchenjunga Glacier</strong> east, climbing gradually over rough ground towards the mountain.",
    "<strong>Pangpema (5,143 m)</strong>, the north base camp, faces the immense north face of <strong>Kanchenjunga (8,586 m)</strong>, the third-highest mountain on earth, rising more than 3,000 m above the glacier, with the Twins, Tent Peak and the peaks of Sikkim around it.",
    "After time at the base camp you return the same way to Lhonak for the night. Around seven hours in all. Overnight in a lodge in Lhonak.",
  ],
};

export const LHONAK_GHUNSA: Stage = {
  key: "lhonak-ghunsa",
  title: T.trek(P.LHONAK, P.GHUNSA, 21, 8),
  stay: P.GHUNSA,
  walkHours: 8,
  paras: [
    "A long descent back down the valley in a single day, past Ramtang and Kambachen, with Jannu's north face above you for much of the morning.",
    "The thicker air makes the walking easier with every hour, and the first trees appear again above Ghunsa, followed by the prayer flags and wooden houses of the village.",
    "Look out for blue sheep on the slopes above Kambachen, where herds often graze close to the trail in the late afternoon.",
    "Back in <strong>Ghunsa (3,430 m)</strong> there is a hot shower and a celebration of the base camp. Around eight hours. Overnight in a lodge in Ghunsa.",
  ],
};

export const GHUNSA_AMJILOSA: Stage = {
  key: "ghunsa-amjilosa",
  title: T.trek(P.GHUNSA, P.AMJILOSA, 20, 7),
  stay: P.AMJILOSA,
  walkHours: 7,
  paras: [
    "You walk back down the Ghunsa valley through Phole and the larch and fir forest to Gyabla, retracing the trail you climbed.",
    "Below Gyabla the forest becomes thicker and wetter, with bamboo and moss, and the river louder in the gorge. It is a long day but mostly downhill.",
    "Take a last look back at the wooden houses and prayer flags of Ghunsa as you leave the village. Lunch is usually at Gyabla, where the lodges know the group from the way up, and the afternoon descent through the forest is shady and cool.",
    "You reach <strong>Amjilosa (2,440 m)</strong> in the afternoon. Around seven hours. Overnight in a lodge in Amjilosa.",
  ],
};

export const AMJILOSA_TAPLEJUNG: Stage = {
  key: "amjilosa-sekathum-taplejung",
  title: T.trekDrive(P.AMJILOSA, P.SEKATHUM, P.TAPLEJUNG, 10, 4),
  stay: P.TAPLEJUNG,
  walkHours: 4,
  transport: "Jeep from Sekathum to Taplejung",
  paras: [
    "The last walking day: a steep descent from the shelf at Amjilosa into the gorge of the Ghunsa Khola and down along the river to the road.",
    "At <strong>Sekathum</strong> you say goodbye to the porters and meet the jeep for the rough drive back down the Tamor valley, past Tapethok and the cardamom fields of the lower valley, and up to the ridge-top town.",
    "<strong>Taplejung (1,820 m)</strong> has hot showers, cold drinks and a proper bed. Around four hours on foot and four in the jeep. Overnight in a hotel in Taplejung.",
  ],
};

// ---------------------------------------------------------------------------
// Kanchenjunga south and the passes between
// ---------------------------------------------------------------------------

export const TAPLEJUNG_KHEBANG: Stage = {
  key: "taplejung-khebang",
  title: T.drive(P.TAPLEJUNG, P.KHEBANG, 75, 6),
  stay: P.KHEBANG,
  walkHours: 0,
  transport: "Jeep from Taplejung to Khebang",
  paras: [
    "A rough drive by four-wheel-drive jeep east from Taplejung, down into the valley of the Kabeli and through the Limbu villages and cardamom fields of the south side of the range.",
    "The road is slow and bumpy, and it can be closed for a while after rain, but the villages along it — terraced fields, thatched houses and orange trees — are some of the most attractive in eastern Nepal.",
    "Snacks and batteries are cheaper in Taplejung.",
    "<strong>Khebang (1,910 m)</strong> is a Limbu village where the road ends. Around six hours. Overnight in a lodge in Khebang.",
  ],
};

export const KHEBANG_YAMPHUDIN: Stage = {
  key: "khebang-yamphudin",
  title: T.trek(P.KHEBANG, P.YAMPHUDIN, 9, 4),
  stay: P.YAMPHUDIN,
  walkHours: 4,
  paras: [
    "A gentle first walking day through terraced fields, cardamom groves and small villages, on a trail that climbs and drops along the side of the Kabeli valley.",
    "You cross streams on suspension bridges and pass the houses of Limbu, Rai, Gurung and Sherpa families, each with its own style of building and dress.",
    "The Limbu villages here are known for their tongba, a warm millet beer drunk through a bamboo straw, and for their colourful harvest festivals.",
    "<strong>Yamphudin (2,080 m)</strong> is the last village on the way to the south base camp, and has a conservation area checkpost. Around four hours. Overnight in a lodge in Yamphudin.",
  ],
};

export const YAMPHUDIN_DHUPI: Stage = {
  key: "yamphudin-dhupi-bhanjyang",
  title: T.trek(P.YAMPHUDIN, P.DHUPI_BHANJYANG, 8, 5),
  stay: P.DHUPI_BHANJYANG,
  walkHours: 5,
  paras: [
    "You leave the last village and climb steeply through farmland and then forest of oak and rhododendron, with the sound of the Amji Khola below you.",
    "The trail climbs onto a ridge with views back over the hills of the south, and the forest becomes thicker and wetter as you gain height.",
    "The crew carries water from Yamphudin, as there is little on the ridge. Dhupi Bhanjyang is a quiet place in the forest, with the sound of birds and the river far below, and a good night's sleep before the climb to the Lasiya Bhanjyang.",
    "<strong>Dhupi Bhanjyang (2,540 m)</strong> is a saddle in the forest with a simple lodge. Around five hours. Overnight in Dhupi Bhanjyang.",
  ],
};

export const DHUPI_TORONTAN: Stage = {
  key: "dhupi-bhanjyang-torontan",
  title: T.trek(P.DHUPI_BHANJYANG, P.TORONTAN, 12, 7, [P.LASIYA_BHANJYANG]),
  stay: P.TORONTAN,
  walkHours: 7,
  highPoint: P.LASIYA_BHANJYANG,
  paras: [
    "A hard day over the ridge into the Simbuwa valley. The trail climbs through dense rhododendron forest to the <strong>Lasiya Bhanjyang (3,415 m)</strong>, from which there is a view of the snow of Kanchenjunga's southern peaks on a clear morning.",
    "A long, steep descent on a muddy path through the forest brings you down to the <strong>Simbuwa Khola</strong>, a river fed by the Yalung Glacier.",
    "<strong>Torontan (2,990 m)</strong> is a small group of lodges by the river in the rhododendron forest. Around seven hours. Overnight in a lodge in Torontan.",
  ],
};

export const TORONTAN_TSERAM: Stage = {
  key: "torontan-tseram",
  title: T.trek(P.TORONTAN, P.TSERAM, 12, 6),
  stay: P.TSERAM,
  walkHours: 6,
  paras: [
    "You follow the Simbuwa Khola upstream through forest of rhododendron, juniper and pine, passing a small Buddhist cave shrine and the herders' camps of the valley.",
    "The trees thin as you climb, and the first snow peaks appear at the head of the valley, with the Yalung Glacier ahead. The trail is gentle but you gain almost 900 m, so walk slowly.",
    "Your guide checks everyone's oxygen saturation in the evening.",
    "<strong>Tseram (3,870 m)</strong> is a group of lodges in the upper Simbuwa valley, beneath the peaks of Kabru and Rathong. Around six hours. Overnight in a lodge in Tseram.",
  ],
};

export const TSERAM_ACCLIM: Stage = {
  key: "tseram-acclim",
  title: T.acclim(P.TSERAM),
  stay: P.TSERAM,
  walkHours: 3,
  paras: [
    "A rest day in Tseram to acclimatise before the high valley below the south face. In the morning you climb the slopes above the lodges for two or three hours, gaining a few hundred metres for the view up the Yalung Glacier, and then return to sleep.",
    "The upper Simbuwa valley is a good place to see blue sheep and Himalayan monals, the brilliantly coloured national bird of Nepal.",
    "The afternoon is free to rest and drink plenty. Your guide checks everyone's oxygen saturation in the evening. Overnight in a lodge in Tseram.",
  ],
};

export const TSERAM_RAMCHE: Stage = {
  key: "tseram-ramche",
  title: T.trek(P.TSERAM, P.RAMCHE, 8, 4),
  stay: P.RAMCHE,
  walkHours: 4,
  paras: [
    "You follow the moraine of the <strong>Yalung Glacier</strong> up the valley, past a small lake and the pastures of Yalung Bara, with Rathong, Kabru and Koktang above you.",
    "The landscape is high and open, with the glacier beside you and the peaks closing in on every side. Progress is slow in the thin air, but the day is short.",
    "Walk slowly and drink plenty: Ramche is the highest night on the south side.",
    "<strong>Ramche (4,580 m)</strong> is a pasture with a simple lodge beside the glacier, below the south face of Kanchenjunga. Around four hours. A cold night. Overnight in Ramche.",
  ],
};

export const RAMCHE_OKTANG_TSERAM: Stage = {
  key: "ramche-oktang-tseram",
  title: T.trek(P.RAMCHE, P.TSERAM, 14, 7, [P.OKTANG]),
  stay: P.TSERAM,
  walkHours: 7,
  highPoint: P.OKTANG,
  paras: [
    "The day of the south base camp. You leave Ramche early and follow the moraine of the Yalung Glacier to <strong>Oktang (4,730 m)</strong>, a viewpoint marked by a chorten and prayer flags.",
    "From Oktang the south face of <strong>Kanchenjunga (8,586 m)</strong> fills the view, with the peaks of the Kanchenjunga massif and the Yalung Glacier below them — the side of the mountain from which it was first climbed in 1955.",
    "After time at the viewpoint you return to Ramche for lunch and walk on down to <strong>Tseram (3,870 m)</strong>, a big descent that helps you sleep well. Around seven hours. Overnight in a lodge in Tseram.",
  ],
};

export const TSERAM_TORONTAN: Stage = {
  key: "tseram-torontan",
  title: T.trek(P.TSERAM, P.TORONTAN, 12, 5),
  stay: P.TORONTAN,
  walkHours: 5,
  paras: [
    "You walk back down the Simbuwa valley through the juniper and rhododendron, with the snow peaks behind you and the forest closing in as you descend.",
    "The day is mostly downhill and easy after the high valley, with time to stop at the cave shrine and the herders' camps on the way.",
    "Look out for the Himalayan monal in the forest, its feathers flashing green, blue and copper, and for blue sheep on the open slopes above the river. In spring the rhododendron of the lower valley is in full flower.",
    "You reach <strong>Torontan (2,990 m)</strong> in the early afternoon. Around five hours. Overnight in a lodge in Torontan.",
  ],
};

export const TORONTAN_YAMPHUDIN: Stage = {
  key: "torontan-yamphudin",
  title: T.trek(P.TORONTAN, P.YAMPHUDIN, 18, 8, [P.LASIYA_BHANJYANG]),
  stay: P.YAMPHUDIN,
  walkHours: 8,
  highPoint: P.LASIYA_BHANJYANG,
  paras: [
    "A long day back over the ridge. The trail climbs steeply out of the Simbuwa valley through the rhododendron forest to the <strong>Lasiya Bhanjyang (3,415 m)</strong>, with a last look back at the peaks.",
    "The descent is long and steep, down through the forest to Dhupi Bhanjyang and on through the farmland to the first village, where the houses and fields feel very welcoming after the forest.",
    "Trekking poles are a great help on the descent from the ridge.",
    "You reach <strong>Yamphudin (2,080 m)</strong> in the late afternoon. Around eight hours. Overnight in a lodge in Yamphudin.",
  ],
};

export const YAMPHUDIN_TAPLEJUNG: Stage = {
  key: "yamphudin-khebang-taplejung",
  title: T.trekDrive(P.YAMPHUDIN, P.KHEBANG, P.TAPLEJUNG, 9, 4),
  stay: P.TAPLEJUNG,
  walkHours: 4,
  transport: "Jeep from Khebang to Taplejung",
  paras: [
    "The last walking day, through the terraced fields and villages of the Kabeli valley to the road at Khebang.",
    "There you say goodbye to the porters and meet the jeep for the rough drive back to Taplejung, through the Limbu villages and cardamom fields of the south side of the range.",
    "In the evening there is a farewell party for the porters and crew, many of whom come from the villages of the Kabeli valley.",
    "<strong>Taplejung (1,820 m)</strong> has hot showers and a proper bed. Around four hours on foot and five in the jeep. Overnight in a hotel in Taplejung.",
  ],
};

export const TSERAM_SELE_LE: Stage = {
  key: "tseram-sele-le",
  title: T.trek(P.TSERAM, P.SELE_LE, 10, 8, [P.SELE_PASSES]),
  stay: P.SELE_LE,
  walkHours: 8,
  highPoint: P.SELE_PASSES,
  paras: [
    "The crossing between the south and north sides of Kanchenjunga. You climb out of the Simbuwa valley to the <strong>Sinelapche La (4,709 m)</strong>, then traverse a series of ridges over the Mirgin La and the Sele La, each marked with cairns and prayer flags.",
    "On a clear day the views from the passes take in <strong>Jannu</strong>, Makalu and, far to the west, Everest. The route is long and high, and can hold snow; your guide decides on the morning whether it is safe to cross.",
    "The descent leads to <strong>Sele Le (4,290 m)</strong>, a lodge in a high bowl above Ghunsa. Around eight hours. Overnight in a lodge in Sele Le.",
  ],
};

export const SELE_LE_GHUNSA: Stage = {
  key: "sele-le-ghunsa",
  title: T.trek(P.SELE_LE, P.GHUNSA, 6, 3),
  stay: P.GHUNSA,
  walkHours: 3,
  paras: [
    "A short, steep descent through rhododendron and pine forest from Sele Le to the Ghunsa valley, with the village appearing below you through the trees.",
    "You reach Ghunsa by late morning, with the afternoon to rest, visit the monastery and do laundry.",
    "If you did not see it on the way up, visit the monastery above the village and the conservation area office, with its displays on snow leopards and red pandas.",
    "<strong>Ghunsa (3,430 m)</strong> is the largest Sherpa village on the north side of Kanchenjunga, with lodges, a health post and the conservation area office. Around three hours. Overnight in a lodge in Ghunsa.",
  ],
};

export const GHUNSA_SELE_LE: Stage = {
  key: "ghunsa-sele-le",
  title: T.trek(P.GHUNSA, P.SELE_LE, 6, 4),
  stay: P.SELE_LE,
  walkHours: 4,
  paras: [
    "A short but steep climb out of the Ghunsa valley through rhododendron and pine forest to a high bowl below the passes to the south side.",
    "The day is kept short so that you are rested for tomorrow's long crossing. In the afternoon walk a little higher above the lodge for the view of Jannu and the peaks of the north side.",
    "Fill your water bottles in Ghunsa before you start.",
    "<strong>Sele Le (4,290 m)</strong> is a lodge in a high meadow at the foot of the passes. Around four hours. Overnight in a lodge in Sele Le.",
  ],
};

export const SELE_LE_TSERAM: Stage = {
  key: "sele-le-tseram",
  title: T.trek(P.SELE_LE, P.TSERAM, 10, 8, [P.SELE_PASSES]),
  stay: P.TSERAM,
  walkHours: 8,
  highPoint: P.SELE_PASSES,
  paras: [
    "The crossing from the north to the south side of Kanchenjunga. You climb from Sele Le over the Sele La and the Mirgin La and traverse a series of ridges to the <strong>Sinelapche La (4,709 m)</strong>, the highest of the passes.",
    "The views from the ridges take in Jannu, Makalu and, far to the west, Everest. The route is long and high, and can hold snow; your guide decides on the morning whether it is safe to cross.",
    "The descent leads down to <strong>Tseram (3,870 m)</strong> in the Simbuwa valley. Around eight hours. Overnight in a lodge in Tseram.",
  ],
};

// ---------------------------------------------------------------------------
// Olangchung Gola and the Lumba Sumba
// ---------------------------------------------------------------------------

export const TAPLEJUNG_CHIRWA: Stage = {
  key: "taplejung-chirwa",
  title: T.drive(P.TAPLEJUNG, P.CHIRWA, 45, 4),
  stay: P.CHIRWA,
  walkHours: 0,
  transport: "Jeep from Taplejung to Chirwa",
  paras: [
    "A rough drive by jeep down from Taplejung into the valley of the <strong>Tamor</strong>, through terraced fields and the cardamom groves for which this district is famous.",
    "The road follows the river north through the subtropical lower valley, past Mitlung and the hot, humid villages of the gorge.",
    "The road may be closed for a while after heavy rain; if so, the walk starts lower down.",
    "<strong>Chirwa (1,270 m)</strong> is a small riverside village of Limbu and Rai families among cardamom fields, where the walk up the Tamor begins tomorrow. Around four hours. Overnight in a lodge in Chirwa.",
  ],
};

export const CHIRWA_LELEP: Stage = {
  key: "chirwa-lelep",
  title: T.trek(P.CHIRWA, P.LELEP, 8, 5),
  stay: P.LELEP,
  walkHours: 5,
  paras: [
    "You walk north up the Tamor through cardamom fields and forest to <strong>Tapethok</strong>, where your guide registers the permits at the Kanchenjunga Conservation Area office.",
    "Beyond Tapethok the valley narrows, and the trail climbs and drops along its side to the confluence of the Tamor and the Ghunsa Khola.",
    "Cardamom is the main crop of the lower Tamor, and in autumn you may see it being dried over wood fires in small sheds beside the trail.",
    "<strong>Lelep (1,710 m)</strong> is a village at the confluence, where the trail to Olangchung Gola leaves the route to Kanchenjunga. Around five hours. Overnight in a lodge in Lelep.",
  ],
};

export const LELEP_ILLA: Stage = {
  key: "lelep-illa-danda",
  title: T.trek(P.LELEP, P.ILLA_DANDA, 9, 6),
  stay: P.ILLA_DANDA,
  walkHours: 6,
  paras: [
    "You leave the Kanchenjunga trail and follow the Tamor north into a valley that sees very few trekkers. The trail climbs high above the river through forest, with long stretches cut into steep hillsides.",
    "There are no villages on this section, only herders' shelters and the occasional trader with mules carrying goods to Olangchung Gola. From here on the crew carries the camping equipment.",
    "The trail is narrow in places, with long drops to the river, so your guide keeps the group together.",
    "You camp at <strong>Illa Danda (2,050 m)</strong>, on a ridge high above the river. Around six hours. Overnight in camp.",
  ],
};

export const ILLA_SELEP: Stage = {
  key: "illa-danda-selep-kharka",
  title: T.trek(P.ILLA_DANDA, P.SELEP_KHARKA, 8, 6),
  stay: P.SELEP_KHARKA,
  walkHours: 6,
  paras: [
    "A day of forest walking in the upper Tamor, through oak, rhododendron and bamboo, with the river roaring below and waterfalls coming down from the ridges.",
    "The trail climbs and drops a great deal, and in places crosses landslides where your guide keeps the group moving. Watch for langurs and red pandas in the trees.",
    "There are no villages on this stretch, so the crew carries all the food and fuel for the camps above.",
    "You camp at <strong>Selep Kharka (2,525 m)</strong>, a herders' clearing in the forest. Around six hours. Overnight in camp.",
  ],
};

export const SELEP_OG: Stage = {
  key: "selep-kharka-olangchung-gola",
  title: T.trek(P.SELEP_KHARKA, P.OLANGCHUNG_GOLA, 13, 6),
  stay: P.OLANGCHUNG_GOLA,
  walkHours: 6,
  paras: [
    "The forest gives way to pine and juniper as you climb, and the valley opens into the high country close to the Tibetan border.",
    "The trail passes long mani walls and chortens as it nears the village, and then you see the houses of Olangchung Gola on their terrace, with prayer flags above the roofs.",
    "<strong>Olangchung Gola (3,208 m)</strong> is an old trading village of the Walung people, who carried salt, wool and grain between Tibet and the hills of Nepal for centuries. Around six hours. Overnight in a homestay in Olangchung Gola.",
  ],
};

export const OG_EXPLORE: Stage = {
  key: "olangchung-gola-explore",
  title: T.explore(P.OLANGCHUNG_GOLA),
  stay: P.OLANGCHUNG_GOLA,
  walkHours: 3,
  paras: [
    "A day in the village, which helps your acclimatisation and is one of the highlights of the trek. In the morning you visit the <strong>Dingsamba monastery</strong>, around 500 years old, with a golden-lettered scripture and fine statues.",
    "The houses of Olangchung Gola are large wooden buildings with carved windows, built by traders who once grew rich on the Tibet trade. Walk the lanes with your guide and sit with a family over butter tea.",
    "In the afternoon climb the hillside above the village for the view up the valley towards the Tiptala pass and the Tibetan border. Overnight in a homestay in Olangchung Gola.",
  ],
};

export const OG_ILLA: Stage = {
  key: "olangchung-gola-illa-danda",
  title: T.trek(P.OLANGCHUNG_GOLA, P.ILLA_DANDA, 21, 8),
  stay: P.ILLA_DANDA,
  walkHours: 8,
  paras: [
    "A long day back down the upper Tamor, past the mani walls and chortens below the village and through the pine and juniper into the forest.",
    "Going downhill, you cover in a day what took two on the way up, passing Selep Kharka and continuing through the oak and rhododendron of the gorge.",
    "The trail drops through the pine and juniper below the village into the oak and rhododendron of the gorge. In places it is cut into steep hillsides, with long drops to the river, so take your time on the descent and use trekking poles.",
    "You camp again at <strong>Illa Danda (2,050 m)</strong>. Around eight hours. Overnight in camp.",
  ],
};

export const ILLA_LELEP: Stage = {
  key: "illa-danda-lelep",
  title: T.trek(P.ILLA_DANDA, P.LELEP, 9, 5),
  stay: P.LELEP,
  walkHours: 5,
  paras: [
    "The last of the forest walking, down from the ridge to the confluence of the Tamor and the Ghunsa Khola.",
    "The air becomes warmer and the forest thicker as you descend, and the first terraced fields appear near the village.",
    "The gorge of the Tamor is one of the wettest parts of Nepal, and the forest here is thick with ferns, mosses and orchids. Watch for Himalayan langurs in the trees and for the brilliant flash of kingfishers along the river.",
    "Back in <strong>Lelep (1,710 m)</strong> there is a lodge and a hot shower. Around five hours. Overnight in a lodge in Lelep.",
  ],
};

export const LELEP_TAPLEJUNG: Stage = {
  key: "lelep-chirwa-taplejung",
  title: T.trekDrive(P.LELEP, P.CHIRWA, P.TAPLEJUNG, 8, 4),
  stay: P.TAPLEJUNG,
  walkHours: 4,
  transport: "Jeep from Chirwa to Taplejung",
  paras: [
    "You walk down the Tamor past Tapethok and the cardamom fields of the lower valley to Chirwa, where the jeep is waiting.",
    "After saying goodbye to the porters you drive back up out of the valley to the ridge-top town, a rough two to three hours on the mountain road.",
    "On the way the jeep passes Tapethok and the cardamom drying sheds of the lower Tamor, and climbs through Limbu villages of thatched houses and orange trees to the ridge. In the evening there is a farewell party for the porters and crew in Taplejung.",
    "<strong>Taplejung (1,820 m)</strong> has hot showers and a proper bed. Overnight in a hotel in Taplejung.",
  ],
};

export const OG_LANGMALE: Stage = {
  key: "olangchung-gola-upper-langmale",
  title: T.trek(P.OLANGCHUNG_GOLA, P.UPPER_LANGMALE, 9, 6),
  stay: P.UPPER_LANGMALE,
  walkHours: 6,
  paras: [
    "You leave Olangchung Gola to the west and climb up a side valley through juniper and rhododendron scrub towards the Lumba Sumba Himal.",
    "The trail passes summer yak pastures and herders' shelters, and the snow peaks on the ridge ahead grow closer. There are no settlements from here until Thudam.",
    "Water is plentiful in the valley, but there is no wood above Olangchung Gola, so the crew carries kerosene for cooking. Your guide sets an easy pace to help your acclimatisation for the pass two days from now.",
    "You camp at <strong>Upper Langmale (3,890 m)</strong>, a pasture in the high valley. Around six hours. Overnight in camp.",
  ],
};

export const LANGMALE_LS_CAMP: Stage = {
  key: "upper-langmale-lumba-sumba-camp",
  title: T.trek(P.UPPER_LANGMALE, P.LUMBA_SUMBA_CAMP, 5, 5),
  stay: P.LUMBA_SUMBA_CAMP,
  walkHours: 5,
  paras: [
    "A short but steep climb out of the pastures onto the rock and grass below the pass, gaining almost 900 m. Walk slowly and drink plenty.",
    "The views widen as you climb, with the peaks of the Kanchenjunga range to the east and the Lumba Sumba Himal close above you.",
    "The camp is exposed and cold, so have your warm layers ready as soon as you arrive. The crew serves dinner early so that everyone can rest before the pre-dawn start for the pass.",
    "You camp at <strong>Lumba Sumba Pass Camp (4,750 m)</strong>, the highest camp of the trek. Your guide briefs the group on tomorrow's early start. Around five hours. Overnight in camp.",
  ],
};

export const LUMBA_SUMBA_DAY: Stage = {
  key: "lumba-sumba",
  title: T.trek(P.LUMBA_SUMBA_CAMP, P.CHAURI_KHARKA, 10, 8, [P.LUMBA_SUMBA]),
  stay: P.CHAURI_KHARKA,
  walkHours: 8,
  highPoint: P.LUMBA_SUMBA,
  paras: [
    "The crossing between the Kanchenjunga and Makalu regions. You leave camp before dawn and climb on rock and snow to the <strong>Lumba Sumba Pass (5,177 m)</strong>, marked by prayer flags, before the wind picks up.",
    "From the pass the view takes in Kanchenjunga to the east and <strong>Makalu</strong> and the peaks of the Makalu-Barun to the west. The descent on the far side is long and can be icy; your guide may fix a rope where needed.",
    "You camp at <strong>Chauri Kharka (4,390 m)</strong>, a yak pasture on the Sankhuwasabha side. Around eight hours. Overnight in camp.",
  ],
};

export const CHAURI_THUDAM: Stage = {
  key: "chauri-kharka-thudam",
  title: T.trek(P.CHAURI_KHARKA, P.THUDAM, 6, 5),
  stay: P.THUDAM,
  walkHours: 5,
  paras: [
    "You descend through pastures and then into forest of rhododendron and fir, following a stream down a steep valley.",
    "The first sign of people after days in the high country is the smoke from the houses of Thudam, a tiny settlement in a clearing in the forest.",
    "Thudam's few families are Bhotia, of Tibetan origin, and live by herding yaks and trading with Tibet over the passes to the north. The crew pitches camp near the village, and the families are usually happy to welcome visitors into their homes.",
    "<strong>Thudam (3,530 m)</strong> is a Bhotia village of a few wooden houses, one of the most isolated in Nepal. Around five hours. Overnight in camp at Thudam.",
  ],
};

export const THUDAM_CHYAMTANG: Stage = {
  key: "thudam-chyamtang",
  title: T.trek(P.THUDAM, P.CHYAMTANG, 13, 8),
  stay: P.CHYAMTANG,
  walkHours: 8,
  paras: [
    "A long day down through the forest towards the Arun. The trail is steep and rough in places, with river crossings and long descents through bamboo and rhododendron.",
    "This is prime habitat for red pandas and Himalayan black bears, and the forest is full of birds. Your guide keeps an even pace on the slippery sections.",
    "There are a few streams to cross, some of them on logs, and the crew helps where needed.",
    "<strong>Chyamtang (2,230 m)</strong> is a Bhotia village of wooden houses and a gompa on the slopes above the Arun. Around eight hours. Overnight in a homestay in Chyamtang.",
  ],
};

export const CHYAMTANG_HATIYA: Stage = {
  key: "chyamtang-hatiya",
  title: T.trek(P.CHYAMTANG, P.HATIYA, 12, 6),
  stay: P.HATIYA,
  walkHours: 6,
  paras: [
    "You follow the valley down towards the <strong>Arun</strong>, through forest and terraced fields, past villages of Bhotia and Rai families.",
    "The trail joins the new road that is being built up the Arun towards the Tibetan border at Kimathanka, and the valley grows warmer and more populated as you descend.",
    "Hatiya means 'elephant' in Nepali, and the village's name is said to come from a rock shaped like one. The families here are Bhotia and Rai, and the village has a small monastery and a health post.",
    "<strong>Hatiya (1,590 m)</strong> is a village near the Arun and the last stop of the walk. Around six hours. Overnight in a homestay or lodge in Hatiya.",
  ],
};

export const HATIYA_TUMLINGTAR: Stage = {
  key: "hatiya-tumlingtar",
  title: T.drive(P.HATIYA, P.TUMLINGTAR, 130, 9),
  stay: P.TUMLINGTAR,
  walkHours: 0,
  transport: "Jeep from Hatiya to Tumlingtar",
  paras: [
    "A long, rough drive by jeep down the Arun valley on the new Koshi corridor road, through Gola, Hedangna and Num, with the river far below.",
    "The road is slow and bumpy, and parts of it may be closed by landslides after rain; if so, your guide arranges porters to walk the section and a jeep on the other side.",
    "The new road is part of the Koshi corridor, which will eventually link the Arun valley with Tibet.",
    "<strong>Tumlingtar (410 m)</strong> is a warm airstrip town on a flat terrace above the Arun. Around nine hours. Overnight in a lodge in Tumlingtar.",
  ],
};

export const TUMLINGTAR_KTM: Stage = {
  key: "tumlingtar-ktm",
  title: T.fly(P.TUMLINGTAR, P.KATHMANDU, 45),
  stay: P.KATHMANDU,
  walkHours: 0,
  flight: { route: "Tumlingtar–Kathmandu", usd: FARE.ktmTumlingtar },
  paras: [
    "A morning flight of about 45 minutes from Tumlingtar to Kathmandu, with the eastern Himalaya along the windows: Makalu, the peaks of the Barun and, further west, Everest.",
    "Flights from Tumlingtar are generally reliable, but if one is cancelled your guide rebooks you on the next one and stays with you until you are on the plane.",
    FAREWELL,
  ],
};

// ---------------------------------------------------------------------------
// Pathibhara
// ---------------------------------------------------------------------------

export const TAPLEJUNG_LALI: Stage = {
  key: "taplejung-lali-kharka",
  title: T.trek(P.TAPLEJUNG, P.LALI_KHARKA, 10, 5),
  stay: P.LALI_KHARKA,
  walkHours: 5,
  paras: [
    "You leave Taplejung on foot and climb gently along the ridge to <strong>Suketar</strong>, with its old airstrip and views north to the Kanchenjunga range.",
    "From Suketar the trail follows the ridge north-east through farmland and forest, with small villages of Limbu families and the first pilgrims on their way to Pathibhara.",
    "In autumn and spring the ridge is busy with pilgrims, and the lodges along it are simple but friendly.",
    "<strong>Lali Kharka (2,250 m)</strong> is a village on the ridge with a few lodges. Around five hours. Overnight in a lodge in Lali Kharka.",
  ],
};

export const LALI_KAFLEPATI: Stage = {
  key: "lali-kharka-kaflepati",
  title: T.trek(P.LALI_KHARKA, P.KAFLEPATI, 8, 5),
  stay: P.KAFLEPATI,
  walkHours: 5,
  paras: [
    "The pilgrim trail climbs steadily through rhododendron and oak forest, past shrines, rest houses and tea stalls used by the thousands who visit Pathibhara each year.",
    "In spring the forest is red and pink with rhododendron blossom, and the views over the ridges of eastern Nepal become wider as you climb.",
    "Many pilgrims make the climb barefoot, carrying offerings of bells, flowers and coconuts for the goddess.",
    "<strong>Kaflepati (2,930 m)</strong> is a group of pilgrim lodges in the forest below the temple. Go to bed early: tomorrow starts before dawn. Around five hours. Overnight in a lodge in Kaflepati.",
  ],
};

export const PATHIBHARA_DAY: Stage = {
  key: "pathibhara",
  title: T.trek(P.KAFLEPATI, P.SUKETAR, 14, 7, [P.PATHIBHARA]),
  stay: P.SUKETAR,
  walkHours: 7,
  highPoint: P.PATHIBHARA,
  paras: [
    "A pre-dawn climb with the pilgrims, up stone steps through the forest to the <strong>Pathibhara Devi Temple (3,794 m)</strong> on the summit of the ridge, in time for the sunrise.",
    "The temple is one of the most sacred sites in eastern Nepal, visited by Hindus and by the Limbu people, for whom the goddess is Mukkumlung. From the summit the view takes in Kanchenjunga, Jannu and, on a clear morning, Makalu and Everest.",
    "After time at the temple you descend the same way to Kaflepati for breakfast and continue down the ridge to <strong>Suketar (2,400 m)</strong>. Around seven hours. Overnight in a lodge in Suketar.",
  ],
};

export const SUKETAR_BHADRAPUR: Stage = {
  key: "suketar-bhadrapur",
  title: T.drive(P.SUKETAR, P.BHADRAPUR, 275, 9),
  stay: P.BHADRAPUR,
  walkHours: 0,
  transport: "Private jeep from Suketar to Bhadrapur",
  paras: [
    "A long day back to the plains by jeep, through Taplejung and south along the Mechi Highway through Phidim and the hills of Panchthar and Ilam.",
    "The road drops steadily from the cool hills through the tea gardens to the heat of the Terai, with stops for tea and lunch on the way.",
    "If flights are running from Suketar on your dates, the drive can be replaced by the short flight to Kathmandu.",
    "<strong>Bhadrapur (90 m)</strong> is a small town on the plains with the airport for the flight back to Kathmandu. Around nine hours. Overnight in a hotel in Bhadrapur.",
  ],
};

// ---------------------------------------------------------------------------
// The Milke ridge: Tinjure, Gupha Pokhari, Milke Danda and Jaljale
// ---------------------------------------------------------------------------

export const KTM_BIRATNAGAR_BASANTAPUR: Stage = {
  key: "ktm-biratnagar-basantapur",
  title: T.flyDrive(P.KATHMANDU, P.BIRATNAGAR, P.BASANTAPUR, 140, 6),
  stay: P.BASANTAPUR,
  walkHours: 0,
  flight: { route: "Kathmandu–Biratnagar", usd: FARE.ktmBiratnagar },
  transport: "Private jeep from Biratnagar to Basantapur",
  paras: [
    "A short flight east to <strong>Biratnagar (72 m)</strong>, the industrial city of the eastern plains, with the Himalaya along the left-hand windows.",
    "From the airport a jeep takes you north through Dharan, a garrison town of the old Gurkha recruiting centre, and up the winding Koshi Highway over the Mahabharat range to Dhankuta and Hile.",
    "<strong>Basantapur (2,200 m)</strong> is a ridge-top bazaar at the southern end of the Milke ridge, with views north to the snow peaks on a clear evening. Around six hours on the road. Overnight in a lodge in Basantapur.",
  ],
};

export const BASANTAPUR_CHAUKI: Stage = {
  key: "basantapur-chauki",
  title: T.trek(P.BASANTAPUR, P.CHAUKI, 14, 5),
  stay: P.CHAUKI,
  walkHours: 5,
  paras: [
    "You walk north along the ridge from Basantapur onto <strong>Tinjure Danda</strong>, a long ridge of rhododendron forest that has earned Terhathum the name of Nepal's rhododendron capital: more than thirty species grow here.",
    "In spring the forest is a blaze of red, pink and white flowers; in autumn the views are clearer, across the hills of eastern Nepal to Makalu and Kanchenjunga.",
    "The ridge is also known for its cheese and its chhurpi, the hard, smoked yak-milk cheese of the east, sold in the small shops along the way.",
    "<strong>Chauki (2,700 m)</strong> is a village on the ridge with a few lodges. Around five hours. Overnight in a lodge in Chauki.",
  ],
};

export const CHAUKI_GUPHA: Stage = {
  key: "chauki-gupha-pokhari",
  title: T.trek(P.CHAUKI, P.GUPHA_POKHARI, 12, 6),
  stay: P.GUPHA_POKHARI,
  walkHours: 6,
  paras: [
    "You follow the ridge north through rhododendron forest and pastures, past the hamlet of <strong>Mangalbare</strong> and small shrines and tea stalls.",
    "The views widen as you go, with the Arun valley to the west, the Tamor to the east and the whole eastern Himalaya — Makalu, Chamlang, Kanchenjunga and Jannu — along the northern skyline on a clear day.",
    "Gupha Pokhari's small lake is sacred, and its temple draws pilgrims from the villages below.",
    "<strong>Gupha Pokhari (2,890 m)</strong> is a small lake and bazaar on the ridge, with lodges and a temple. Around six hours. Overnight in a lodge in Gupha Pokhari.",
  ],
};

export const GUPHA_MILKE: Stage = {
  key: "gupha-pokhari-milke-danda",
  title: T.trek(P.GUPHA_POKHARI, P.MILKE_DANDA, 12, 6),
  stay: P.MILKE_DANDA,
  walkHours: 6,
  paras: [
    "You leave the bazaar and the last lodges and follow the crest of the <strong>Milke Danda</strong> north through some of the finest rhododendron forest in Nepal. From here on the crew carries the camping equipment.",
    "The trail climbs gradually along the ridge, with herders' shelters and small lakes on the way. Water is scarce on the ridge, so the crew carries enough for the camp.",
    "In April the forest is a blaze of red and pink rhododendron, and in October and November the views are clearest.",
    "You camp at <strong>Milke Danda (3,390 m)</strong>, in a clearing in the forest on the crest of the ridge. Around six hours. Overnight in camp.",
  ],
};

export const MILKE_VIEW_DAY: Stage = {
  key: "milke-danda-viewpoint",
  title: T.hike(P.MILKE_VIEWPOINT, P.MILKE_DANDA),
  stay: P.MILKE_DANDA,
  walkHours: 6,
  highPoint: P.MILKE_VIEWPOINT,
  paras: [
    "A day on the high ridge. You climb north along the crest to the <strong>Milke Danda Viewpoint (3,750 m)</strong>, the highest point of this part of the ridge, through rhododendron and then open grassland.",
    "From the top the eastern Himalaya is laid out from end to end: <strong>Kanchenjunga</strong>, Jannu, <strong>Makalu</strong>, Chamlang and, on a very clear day, Everest and Lhotse far to the west.",
    "Carry a warm layer, as the wind on the open ridge can be cold.",
    "You return to camp along the ridge in the afternoon. Around six hours. Overnight in camp at Milke Danda.",
  ],
};

export const MILKE_CHAINPUR: Stage = {
  key: "milke-danda-chainpur",
  title: T.trek(P.MILKE_DANDA, P.CHAINPUR, 18, 8),
  stay: P.CHAINPUR,
  walkHours: 8,
  paras: [
    "A long descent of more than 2,000 m off the ridge to the west, down through the rhododendron forest and then through farmland and villages towards the Arun valley.",
    "The trail passes through villages of Rai, Limbu and Chhetri families, with terraced fields of millet and maize and the warmth of the lower hills.",
    "Chainpur's main street has some fine old Newar houses with carved wooden windows.",
    "<strong>Chainpur (1,275 m)</strong> is an old Newar bazaar town above the Arun, known for its brass-work and its stone-paved main street. Around eight hours. Overnight in a lodge in Chainpur.",
  ],
};

export const CHAINPUR_KTM: Stage = {
  key: "chainpur-tumlingtar-ktm",
  title: T.driveFly(P.CHAINPUR, P.TUMLINGTAR, P.KATHMANDU, 30, 2),
  stay: P.KATHMANDU,
  walkHours: 0,
  transport: "Private jeep from Chainpur to Tumlingtar",
  flight: { route: "Tumlingtar–Kathmandu", usd: FARE.ktmTumlingtar },
  paras: [
    "A short drive down from Chainpur to the airstrip at <strong>Tumlingtar (410 m)</strong> on its terrace above the Arun, in time for the flight to Kathmandu.",
    "The 45-minute flight passes the eastern Himalaya — Makalu, Chamlang and Everest along the windows on a clear day.",
    "If there is time before the flight, walk the stone-paved main street of Chainpur and look into the workshops where brass and copper pots are still beaten by hand.",
    FAREWELL,
  ],
};

export const BASANTAPUR_TINJURE: Stage = {
  key: "basantapur-tinjure",
  title: T.trek(P.BASANTAPUR, P.TINJURE, 6, 3),
  stay: P.TINJURE,
  walkHours: 3,
  paras: [
    "A short first day onto the <strong>Tinjure Danda</strong>, a long ridge of rhododendron forest that has earned Terhathum the name of Nepal's rhododendron capital: more than thirty species grow here.",
    "In spring the forest is a blaze of red, pink and white flowers; in autumn the views are clearer. In the afternoon walk along the ridge to the viewpoint for the sunset over the eastern Himalaya.",
    "On a clear evening the view stretches from Makalu to Kanchenjunga, with the hills of Terhathum falling away below.",
    "<strong>Tinjure Danda (2,890 m)</strong> has a few homestays on the ridge. Around three hours. Overnight in a homestay at Tinjure.",
  ],
};

export const TINJURE_GUPHA: Stage = {
  key: "tinjure-gupha-pokhari",
  title: T.trek(P.TINJURE, P.GUPHA_POKHARI, 18, 7),
  stay: P.GUPHA_POKHARI,
  walkHours: 7,
  paras: [
    "An early start for the sunrise from the ridge, then a long walk north along the crest past <strong>Chauki</strong> and <strong>Mangalbare</strong>, through rhododendron forest and pastures.",
    "The views widen as you go, with the Arun valley to the west, the Tamor to the east and the eastern Himalaya along the northern skyline on a clear day.",
    "There are tea stops in Chauki and Mangalbare on the way.",
    "<strong>Gupha Pokhari (2,890 m)</strong> is a small lake and bazaar on the ridge, with lodges and a temple. Around seven hours. Overnight in a lodge in Gupha Pokhari.",
  ],
};

export const MILKE_JALJALE: Stage = {
  key: "milke-danda-jaljale",
  title: T.trek(P.MILKE_DANDA, P.JALJALE, 20, 8),
  stay: P.JALJALE,
  walkHours: 8,
  paras: [
    "A long day along the ridge north from Milke Danda towards the <strong>Jaljale Himal</strong>, over the highest part of the Milke ridge and on through pastures and dwarf rhododendron.",
    "This is very remote country, used only by herders in summer, and the views of the Kanchenjunga and Makalu ranges are with you all day.",
    "Water is scarce on the ridge, so the crew carries enough for the camp.",
    "You camp at <strong>Jaljale (3,780 m)</strong>, among the high lakes and pastures of the Jaljale ridge. Around eight hours. Overnight in camp.",
  ],
};

export const JALJALE_EXPLORE: Stage = {
  key: "jaljale-explore",
  title: T.hike(P.JALJALE_RIDGE, P.JALJALE),
  stay: P.JALJALE,
  walkHours: 5,
  highPoint: P.JALJALE_RIDGE,
  paras: [
    "A day to explore the Jaljale ridge, climbing to a high point at around 4,300 m among the lakes and pastures that give the area its name — 'jal' means water.",
    "The ridge is a watershed between the Tamor and the Arun, and from the top you look over both valleys to <strong>Kanchenjunga</strong>, Jannu and <strong>Makalu</strong>. Herders bring their cattle and yaks here in summer, and you may share the ridge with them.",
    "The ridge is a place of pilgrimage for the Limbu and Rai people of the valleys below.",
    "You return to camp in the afternoon. Around five hours. Overnight in camp at Jaljale.",
  ],
};

export const JALJALE_TAPLEJUNG: Stage = {
  key: "jaljale-taplejung",
  title: T.trek(P.JALJALE, P.TAPLEJUNG, 20, 8),
  stay: P.TAPLEJUNG,
  walkHours: 8,
  paras: [
    "A long descent of almost 2,000 m off the Jaljale ridge to the east, through rhododendron and oak forest and then the farmland and villages of the Tamor valley.",
    "The trail passes through Limbu villages of thatched houses and cardamom fields, and the air grows warmer by the hour.",
    "The descent is long and steep, so trekking poles are a great help, and there are tea stops in the villages on the lower part of the trail.",
    "<strong>Taplejung (1,820 m)</strong> is the district headquarters on a ridge above the Tamor, with hot showers and a proper bed. Around eight hours. Overnight in a hotel in Taplejung.",
  ],
};

// ---------------------------------------------------------------------------
// Makalu and the Barun valley
// ---------------------------------------------------------------------------

export const KTM_TUMLINGTAR_NUM: Stage = {
  key: "ktm-tumlingtar-num",
  title: T.flyDrive(P.KATHMANDU, P.TUMLINGTAR, P.NUM, 70, 5),
  stay: P.NUM,
  walkHours: 0,
  flight: { route: "Kathmandu–Tumlingtar", usd: FARE.ktmTumlingtar },
  transport: "Jeep from Tumlingtar to Num",
  paras: [
    "A morning flight of about 45 minutes east to <strong>Tumlingtar (410 m)</strong>, an airstrip on a flat terrace above the Arun, with Makalu, Chamlang and Everest along the windows.",
    "From the airstrip a jeep takes you north through Khandbari, the district headquarters, and along the ridge high above the Arun valley, through villages and terraced fields.",
    "Num has a few simple lodges.",
    "<strong>Num (1,560 m)</strong> is a ridge village at the end of the road, looking down into the deep gorge of the Arun. Around five hours' drive. Overnight in a lodge in Num.",
  ],
};

export const NUM_SEDUWA: Stage = {
  key: "num-seduwa",
  title: T.trek(P.NUM, P.SEDUWA, 8, 5),
  stay: P.SEDUWA,
  walkHours: 5,
  paras: [
    "A steep descent of almost a thousand metres through farmland and forest to the <strong>Arun</strong>, crossed on a long suspension bridge, then an equally steep climb up the far side.",
    "The day is short in distance but hard on the legs, and the lower valley is hot. Start early and drink plenty.",
    "The Arun gorge is one of the deepest valleys in the Himalaya, cut by a river that rises in Tibet and flows through the range.",
    "<strong>Seduwa (1,500 m)</strong> is a Rai village of terraced fields, with the Makalu-Barun National Park checkpost where your guide registers the permits. Around five hours. Overnight in a lodge in Seduwa.",
  ],
};

export const SEDUWA_TASHIGAON: Stage = {
  key: "seduwa-tashigaon",
  title: T.trek(P.SEDUWA, P.TASHIGAON, 9, 5),
  stay: P.TASHIGAON,
  walkHours: 5,
  paras: [
    "The trail climbs gently along the hillside through terraced fields, cardamom groves and small villages of Rai and Sherpa families.",
    "Look back for views across the Arun valley to the ridges of the east, and ahead to the forested ridge you will climb tomorrow.",
    "Tashigaon is the last place to buy snacks and to charge batteries before the high camps. In the afternoon walk around the village, where families grow cardamom, millet and potatoes on the terraced slopes.",
    "<strong>Tashigaon (2,100 m)</strong> is the last village on the way to Makalu, a Sherpa and Rai settlement with a few lodges. Around five hours. Overnight in a lodge in Tashigaon.",
  ],
};

export const TASHIGAON_KHONGMA: Stage = {
  key: "tashigaon-khongma",
  title: T.trek(P.TASHIGAON, P.KHONGMA, 8, 7),
  stay: P.KHONGMA,
  walkHours: 7,
  paras: [
    "A long, steep climb of almost 1,500 m through forest of oak, rhododendron and bamboo, on a trail that is rough and slippery in places.",
    "The trail passes small clearings and herders' shelters, and the views open up as you gain height, back over the Arun valley and the hills of the east. Walk slowly: this is the biggest climb of the trek.",
    "Water is scarce on the ridge, so fill your bottles in Tashigaon.",
    "<strong>Khongma Danda (3,560 m)</strong> is a group of lodges on a ridge-top clearing. Around seven hours. Overnight in a lodge in Khongma Danda.",
  ],
};

export const KHONGMA_ACCLIM: Stage = {
  key: "khongma-acclim",
  title: T.acclim(P.KHONGMA),
  stay: P.KHONGMA,
  walkHours: 3,
  paras: [
    "A rest day at Khongma Danda to acclimatise before the Shipton La. In the morning you climb the ridge above the lodges for two or three hours, gaining a few hundred metres for the view of Makalu, Chamlang and the Barun peaks, and then return to sleep.",
    "The ridge is covered in rhododendron, which in spring flowers in every shade of red and pink.",
    "Sunsets from the ridge can be spectacular.",
    "The afternoon is free to rest and drink plenty. Your guide checks everyone's oxygen saturation in the evening. Overnight in a lodge in Khongma Danda.",
  ],
};

export const KHONGMA_DOBATO: Stage = {
  key: "khongma-dobato",
  title: T.trek(P.KHONGMA, P.DOBATO, 10, 6, [P.SHIPTON_LA]),
  stay: P.DOBATO,
  walkHours: 6,
  highPoint: P.SHIPTON_LA,
  paras: [
    "A high day over two passes. The trail climbs steadily from Khongma to the <strong>Shipton La (4,216 m)</strong>, named after the British explorer Eric Shipton, and then on to the Keke La, passing a series of small lakes.",
    "From the passes there are views of <strong>Makalu</strong>, Chamlang and the peaks of the Barun, and on a clear day Kanchenjunga far to the east. The passes can hold snow in spring.",
    "The descent leads down to <strong>Dobato (3,900 m)</strong>, a lodge in a forest clearing on the far side. Around six hours. Overnight in a lodge in Dobato.",
  ],
};

export const DOBATO_YANGLE: Stage = {
  key: "dobato-yangle-kharka",
  title: T.trek(P.DOBATO, P.YANGLE_KHARKA, 10, 6),
  stay: P.YANGLE_KHARKA,
  walkHours: 6,
  paras: [
    "A long, steep descent through rhododendron and fir forest into the <strong>Barun valley</strong>, one of the wildest and most beautiful valleys in Nepal.",
    "The Barun is a protected area of great biodiversity, home to red pandas, snow leopards and more than 400 species of birds. The valley floor is lined with waterfalls pouring off the cliffs.",
    "The descent is steep and slippery in places, with rough steps and tree roots, so take your time and use trekking poles.",
    "<strong>Yangle Kharka (3,600 m)</strong> is a pasture and lodges on the floor of the valley. Around six hours. Overnight in a lodge in Yangle Kharka.",
  ],
};

export const YANGLE_LANGMALE: Stage = {
  key: "yangle-kharka-langmale",
  title: T.trek(P.YANGLE_KHARKA, P.LANGMALE, 11, 6),
  stay: P.LANGMALE,
  walkHours: 6,
  paras: [
    "You follow the Barun upstream, through the last of the forest and then onto open pastures, with huge rock walls and waterfalls on both sides of the valley.",
    "The trail passes the herders' settlements of Riphuk and Merek, and the valley opens ahead to the snow peaks of the upper Barun — Peak 6 and Peak 7 close above you.",
    "Walk slowly and drink plenty, as you gain more than 800 m today.",
    "<strong>Langmale Kharka (4,410 m)</strong> is a high pasture with lodges in the upper Barun valley. Around six hours. Overnight in a lodge in Langmale Kharka.",
  ],
};

export const LANGMALE_MBC: Stage = {
  key: "langmale-makalu-bc",
  title: T.trek(P.LANGMALE, P.MAKALU_BC, 10, 5),
  stay: P.MAKALU_BC,
  walkHours: 5,
  paras: [
    "The day you reach the mountain. The trail follows the Barun upstream past Shershong, where the valley turns and <strong>Makalu</strong> suddenly fills the view ahead.",
    "The last section crosses moraine beside the Barun Glacier, with the huge south face of the mountain rising more than 3,500 m above you.",
    "<strong>Makalu Base Camp (4,870 m)</strong> sits on the moraine beneath <strong>Makalu (8,485 m)</strong>, the fifth-highest mountain on earth, with Chamlang, Baruntse and the peaks of the upper Barun around it. Around five hours. Overnight in a lodge or camp at Makalu Base Camp.",
  ],
};

export const MBC_EXPLORE: Stage = {
  key: "makalu-bc-explore",
  title: T.hike(P.SWISS_VIEWPOINT, P.MAKALU_BC),
  stay: P.MAKALU_BC,
  walkHours: 5,
  highPoint: P.SWISS_VIEWPOINT,
  paras: [
    "A day at the foot of Makalu. In the morning you climb the moraine above base camp towards <strong>Swiss Base Camp</strong>, to a viewpoint at around 5,150 m on the ridge above the Barun Glacier.",
    "From the top the view takes in the south face and south-east ridge of <strong>Makalu</strong>, and on a clear day <strong>Everest</strong> and <strong>Lhotse</strong> appear to the north-west over the ridge — a rare view of the three from the east.",
    "You return to base camp for lunch and an afternoon of rest. Around five hours. Overnight at Makalu Base Camp.",
  ],
};

export const MBC_BARUN_GLACIER: Stage = {
  key: "makalu-bc-barun-glacier",
  title: T.hike(P.BARUN_GLACIER, P.MAKALU_BC),
  stay: P.MAKALU_BC,
  walkHours: 5,
  highPoint: P.BARUN_GLACIER,
  paras: [
    "A second day in the upper Barun, this time walking up the moraine of the <strong>Barun Glacier</strong> towards the upper basin, between Makalu and the peaks of Chamlang and Baruntse.",
    "The walk leads to a viewpoint at around 5,050 m over the glacier and the lakes of the upper basin, with the east face of Lhotse and the Everest massif visible at its head on a clear day.",
    "You return to base camp in the afternoon. A second night at this height also prepares you well for the long walk out. Around five hours. Overnight at Makalu Base Camp.",
  ],
};

export const MBC_YANGLE: Stage = {
  key: "makalu-bc-yangle-kharka",
  title: T.trek(P.MAKALU_BC, P.YANGLE_KHARKA, 21, 7),
  stay: P.YANGLE_KHARKA,
  walkHours: 7,
  paras: [
    "A long descent of more than 1,200 m back down the Barun valley, past Shershong and Langmale and through the pastures to the forest.",
    "The views are better in this direction, with the waterfalls and rock walls of the valley ahead, and the thicker air makes the walking easy.",
    "Take a last look at Makalu as you leave base camp. Below Langmale the valley is full of waterfalls and the first trees reappear, and the lodges at Yangle Kharka are warm and welcoming after the nights at base camp.",
    "You reach <strong>Yangle Kharka (3,600 m)</strong> in the late afternoon. Around seven hours. Overnight in a lodge in Yangle Kharka.",
  ],
};

export const YANGLE_DOBATO: Stage = {
  key: "yangle-kharka-dobato",
  title: T.trek(P.YANGLE_KHARKA, P.DOBATO, 10, 6),
  stay: P.DOBATO,
  walkHours: 6,
  paras: [
    "A long, steep climb out of the Barun valley through the fir and rhododendron forest back to the clearing at Dobato.",
    "Look back for a last view up the Barun towards the peaks of the upper valley, framed by its rock walls and waterfalls.",
    "The climb gains several hundred metres on a steep, rough trail of roots and stone steps, so take your time. The forest is home to red pandas and Himalayan black bears, and is full of birds in the morning.",
    "<strong>Dobato (3,900 m)</strong> is a lodge in a forest clearing below the passes. Around six hours. Overnight in a lodge in Dobato.",
  ],
};

export const DOBATO_KHONGMA: Stage = {
  key: "dobato-khongma",
  title: T.trek(P.DOBATO, P.KHONGMA, 10, 6, [P.SHIPTON_LA]),
  stay: P.KHONGMA,
  walkHours: 6,
  highPoint: P.SHIPTON_LA,
  paras: [
    "You cross back over the Keke La and the <strong>Shipton La (4,216 m)</strong>, past the small lakes between them, with a last view of Makalu and the Barun peaks behind you.",
    "The descent from the Shipton La to Khongma is steep in places, through rhododendron scrub and then forest.",
    "The lakes between the passes are sacred, and the Rai and Sherpa people of the valley come here on pilgrimage. Walk round them clockwise, as custom requires.",
    "<strong>Khongma Danda (3,560 m)</strong> is the group of lodges on the ridge-top clearing where you acclimatised on the way in. Around six hours. Overnight in a lodge in Khongma Danda.",
  ],
};

export const KHONGMA_SEDUWA: Stage = {
  key: "khongma-seduwa",
  title: T.trek(P.KHONGMA, P.SEDUWA, 17, 7),
  stay: P.SEDUWA,
  walkHours: 7,
  paras: [
    "A long, steep descent of more than 2,000 m off the ridge, through the forest to Tashigaon and on through the terraced fields and cardamom groves to Seduwa.",
    "Trekking poles help a great deal on this descent. The air grows warmer and the villages busier as you go down, and there are tea stops in Tashigaon on the way.",
    "Take a last look back at the forested ridge you crossed as you descend into the valley.",
    "<strong>Seduwa (1,500 m)</strong> is the Rai village with the park checkpost where you registered on the way in. Around seven hours. Overnight in a lodge in Seduwa.",
  ],
};

export const SEDUWA_TUMLINGTAR: Stage = {
  key: "seduwa-num-tumlingtar",
  title: T.trekDrive(P.SEDUWA, P.NUM, P.TUMLINGTAR, 8, 4),
  stay: P.TUMLINGTAR,
  walkHours: 4,
  transport: "Jeep from Num to Tumlingtar",
  paras: [
    "The last walking day: the steep descent to the Arun and the long climb up the far side to Num, the hardest few hours of the walk out.",
    "At Num you say goodbye to the porters and meet the jeep for the drive along the ridge through Khandbari to the airstrip town.",
    "In the evening there is a farewell party for the porters and crew, who head home from Num and Seduwa.",
    "<strong>Tumlingtar (410 m)</strong> is warm, and has hot showers and cold drinks. Around four hours on foot and four in the jeep. Overnight in a lodge in Tumlingtar.",
  ],
};

export const LANGMALE_SHERSHONG: Stage = {
  key: "langmale-shershong",
  title: T.trek(P.LANGMALE, P.SHERSHONG, 5, 3),
  stay: P.SHERSHONG,
  walkHours: 3,
  paras: [
    "A short day up the Barun to the bend in the valley at <strong>Shershong</strong>, where the first full view of Makalu opens up ahead.",
    "Taking an extra night here makes the climb to base camp gentler and gives you an afternoon to explore the upper valley: the moraine lakes, the pastures and the view of Peak 6, Peak 7 and Chamlang.",
    "There is a simple lodge at Shershong as well as space for tents, and the crew uses whichever is better on the day. The evening light on Makalu from here is superb.",
    "You camp at <strong>Shershong (4,615 m)</strong>, facing Makalu. Around three hours. Overnight in camp.",
  ],
};

export const SHERSHONG_MBC: Stage = {
  key: "shershong-makalu-bc",
  title: T.trek(P.SHERSHONG, P.MAKALU_BC, 5, 3),
  stay: P.MAKALU_BC,
  walkHours: 3,
  paras: [
    "A short walk over the moraine beside the Barun Glacier to base camp, with the south face of Makalu rising directly ahead.",
    "You arrive by late morning, with the afternoon free to walk around the camp, look at the memorial cairns and watch the light change on the mountain.",
    "At this height walk slowly and drink plenty, even on a short day, and rest in the afternoon.",
    "<strong>Makalu Base Camp (4,870 m)</strong> sits on the moraine beneath <strong>Makalu (8,485 m)</strong>, the fifth-highest mountain on earth. Around three hours. Overnight at Makalu Base Camp.",
  ],
};

export const MBC_LANGMALE: Stage = {
  key: "makalu-bc-langmale",
  title: T.trek(P.MAKALU_BC, P.LANGMALE, 10, 4),
  stay: P.LANGMALE,
  walkHours: 4,
  paras: [
    "An easy descent from base camp down the Barun, past Shershong, with Makalu behind you for the first part of the morning.",
    "The short day leaves time to enjoy the upper valley: the pastures, the moraine lakes and the peaks of the Barun reflected in them on a still day.",
    "In the afternoon walk a little way up the slopes above Langmale for a last view of Makalu's summit over the ridge, and watch for blue sheep and Himalayan tahr on the cliffs.",
    "<strong>Langmale Kharka (4,410 m)</strong> is a high pasture with lodges. Around four hours. Overnight in a lodge in Langmale Kharka.",
  ],
};

export const LANGMALE_YANGLE: Stage = {
  key: "langmale-yangle-kharka",
  title: T.trek(P.LANGMALE, P.YANGLE_KHARKA, 11, 5),
  stay: P.YANGLE_KHARKA,
  walkHours: 5,
  paras: [
    "You walk down the Barun through the pastures of Merek and Riphuk and back into the forest, with waterfalls pouring off the cliffs on both sides.",
    "This is a good day to look for wildlife: musk deer, blue sheep and, in the forest, the red panda, as well as Himalayan monals and blood pheasants.",
    "The meadows below Langmale are full of wildflowers in summer and autumn, and the waterfalls are at their best after rain.",
    "<strong>Yangle Kharka (3,600 m)</strong> is a pasture and lodges on the floor of the valley. Around five hours. Overnight in a lodge in Yangle Kharka.",
  ],
};

export const SHERSHONG_HIKE: Stage = {
  key: "shershong-hike",
  title: T.hike(P.SHERSHONG_POINT, P.LANGMALE),
  stay: P.LANGMALE,
  walkHours: 5,
  highPoint: P.SHERSHONG_POINT,
  paras: [
    "A day up the valley to <strong>Shershong (4,615 m)</strong>, the bend in the upper Barun where the first full view of Makalu opens up ahead.",
    "From the moraine at Shershong the south face of <strong>Makalu (8,485 m)</strong> fills the head of the valley, with Peak 6, Peak 7 and Chamlang around it. Lunch is a picnic in front of the mountain.",
    "Look out for blue sheep on the slopes above the trail and for the tracks of snow leopards in the sand on the moraine.",
    "You return to Langmale in the afternoon. Around five hours. Overnight in a lodge in Langmale Kharka.",
  ],
};

export const MBC_ACCLIM: Stage = {
  key: "makalu-bc-acclim",
  title: T.acclim(P.MAKALU_BC),
  stay: P.MAKALU_BC,
  walkHours: 4,
  highPoint: P.SWISS_VIEWPOINT,
  paras: [
    "A rest and acclimatisation day at base camp before the glacier. In the morning you climb the moraine towards Swiss Base Camp, to around 5,150 m, and return to sleep.",
    "Your guide uses the day to check everyone's oxygen saturation and the technical kit — crampons, harness, ascender and helmet — and runs a refresher on rope work on the ice near camp.",
    "The crew uses the day to prepare the loads for the glacier: tents, food, fuel and ropes for a week above 5,000 m. Everyone should rest as much as they can.",
    "The afternoon is for rest and fluids. Overnight at Makalu Base Camp.",
  ],
};

export const MBC_SWISS: Stage = {
  key: "makalu-bc-swiss-bc",
  title: T.trek(P.MAKALU_BC, P.SWISS_BC, 6, 5),
  stay: P.SWISS_BC,
  walkHours: 5,
  paras: [
    "You leave the last lodges and follow the moraine of the Barun Glacier west, on a rough trail of boulders and scree, to a camp below the icefall that leads to the Sherpani Col.",
    "From here on the group travels as a small expedition, with the crew carrying tents, food, fuel and rope. The views of Makalu's west face and of Baruntse are superb.",
    "The camp is cold and exposed, so put on warm layers as soon as you arrive.",
    "<strong>Swiss Base Camp (5,150 m)</strong> is a camp on the moraine. Around five hours. Overnight in camp.",
  ],
};

export const SWISS_SHERPANI_BC: Stage = {
  key: "swiss-bc-sherpani-bc",
  title: T.trek(P.SWISS_BC, P.SHERPANI_BC, 5, 5),
  stay: P.SHERPANI_BC,
  walkHours: 5,
  paras: [
    "A slow climb up the glacier and moraine to the foot of the Sherpani Col, roped together where the glacier is crevassed.",
    "The camp is on the ice at more than 5,600 m, surrounded by the peaks of the upper Barun, with the col directly above.",
    "From here on the group moves as a small expedition, with fixed ropes on the steeper ground and everyone roped together on the glacier. The crew pitches camp on the ice and melts snow for water, and your guide checks everyone's oxygen saturation in the evening.",
    "<strong>Sherpani Col Base Camp (5,690 m)</strong> is a high, cold camp. Around five hours. Overnight in camp.",
  ],
};

export const SHERPANI_REST: Stage = {
  key: "sherpani-bc-rest",
  title: T.acclim(P.SHERPANI_BC),
  stay: P.SHERPANI_BC,
  walkHours: 2,
  paras: [
    "A reserve day below the col. If the weather is good the crew uses it to fix ropes on the steep slope to the Sherpani Col; if it is poor the group waits here rather than commit to the crossing.",
    "There is time to practise once more with the jumar and descender on the fixed line, and to rest and drink as much as you can at this height.",
    "Your guide makes the final decision on the crossing in the evening, based on the weather, the snow and the condition of everyone in the group. Overnight in camp at Sherpani Col Base Camp.",
  ],
};

export const SHERPANI_COL_DAY: Stage = {
  key: "sherpani-col",
  title: T.trek(P.SHERPANI_BC, P.BARUNTSE_BC, 10, 10, [P.SHERPANI_COL, P.WEST_COL]),
  stay: P.BARUNTSE_BC,
  walkHours: 10,
  highPoint: P.SHERPANI_COL,
  paras: [
    "The crux of the trek and a genuine mountaineering day. You climb roped to the <strong>Sherpani Col (6,180 m)</strong> on a fixed line, then descend and cross the high glacial plateau of the Barun to the West Col (6,135 m).",
    "From the West Col a long abseil or lowered descent on fixed ropes leads down a steep ice and rock face to the upper Hongu basin. The views across to <strong>Makalu</strong>, Baruntse, Lhotse and the peaks of the Hongu are extraordinary.",
    "You camp at <strong>Baruntse Base Camp (5,450 m)</strong> in the upper Hongu. Around ten hours — a very long and committing day. Overnight in camp.",
  ],
};

export const BARUNTSE_REST: Stage = {
  key: "baruntse-bc-rest",
  title: T.acclim(P.BARUNTSE_BC),
  stay: P.BARUNTSE_BC,
  walkHours: 2,
  paras: [
    "A rest day after the cols, and a reserve day in case the crossing took longer than planned.",
    "The upper Hongu is one of the most remote basins in the Himalaya, ringed by Baruntse, Chamlang and the peaks of the Mera group, with glacial lakes on its floor. A short walk around camp shows you the whole basin.",
    "Use the day to dry sleeping bags and clothing in the sun, change socks and sort the kit for the next crossing. The crew checks the ropes and the route to the Amphu Lapcha.",
    "The afternoon is for rest and fluids, and for drying out kit in the sun. Overnight in camp at Baruntse Base Camp.",
  ],
};

export const BARUNTSE_AMPHU_BC: Stage = {
  key: "baruntse-bc-amphu-bc",
  title: T.trek(P.BARUNTSE_BC, P.AMPHU_BC, 10, 6),
  stay: P.AMPHU_BC,
  walkHours: 6,
  paras: [
    "You cross the upper Hongu basin past the lakes of <strong>Panch Pokhari</strong>, with the peaks of Chamlang, Baruntse and Ama Dablam's southern side around you.",
    "The trail climbs over moraine to the foot of the <strong>Amphu Lapcha</strong>, the pass between the Hongu and the Khumbu, whose icefall hangs above the camp.",
    "The lakes of Panch Pokhari are often frozen at their edges, and the basin is so remote that its glaciers have been mapped only from the air and by a handful of expeditions. The afternoon at camp is for rest and for checking the kit for tomorrow.",
    "<strong>Amphu Lapcha Base Camp (5,650 m)</strong> is a camp on the moraine at the foot of the pass. Around six hours. Overnight in camp.",
  ],
};

// ---------------------------------------------------------------------------
// The Arun valley to Lukla
// ---------------------------------------------------------------------------

export const KTM_TUMLINGTAR_GOTHE: Stage = {
  key: "ktm-tumlingtar-gothe-bazaar",
  title: T.flyTrek(P.KATHMANDU, P.TUMLINGTAR, P.GOTHE_BAZAAR, 16, 5),
  stay: P.GOTHE_BAZAAR,
  walkHours: 5,
  flight: { route: "Kathmandu–Tumlingtar", usd: FARE.ktmTumlingtar },
  paras: [
    "A morning flight of about 45 minutes east to <strong>Tumlingtar (410 m)</strong>, on a flat terrace above the Arun, with Makalu, Chamlang and Everest along the windows.",
    "From the airstrip you walk down to the <strong>Arun</strong>, cross it on a long suspension bridge and follow the warm, lush valley west through rice fields, banana groves and villages of Rai and Chhetri families. This is the old approach to Everest, used before the Lukla airstrip was built.",
    "<strong>Gothe Bazaar (690 m)</strong> is a small bazaar in the lower valley. Around five hours on foot. Overnight in a lodge in Gothe Bazaar.",
  ],
};

export const GOTHE_SALPA_PHEDI: Stage = {
  key: "gothe-bazaar-salpa-phedi",
  title: T.trek(P.GOTHE_BAZAAR, P.SALPA_PHEDI, 14, 6),
  stay: P.SALPA_PHEDI,
  walkHours: 6,
  paras: [
    "The trail follows the valley of the Irkhuwa Khola west through terraced fields and villages, climbing gradually out of the heat of the lower valley.",
    "This is the heartland of the Rai people, and the villages are friendly and lively, with schools, mills and small shops. Few trekkers pass this way now, and visitors are welcomed.",
    "The lower valley is hot, so start early and carry plenty of water.",
    "<strong>Salpa Phedi (1,530 m)</strong> is a Rai village at the foot of the long climb to the Salpa pass. Around six hours. Overnight in a lodge in Salpa Phedi.",
  ],
};

export const SALPA_PHEDI_BHANJYANG: Stage = {
  key: "salpa-phedi-salpa-bhanjyang",
  title: T.trek(P.SALPA_PHEDI, P.SALPA_BHANJYANG, 10, 7),
  stay: P.SALPA_BHANJYANG,
  walkHours: 7,
  paras: [
    "The biggest climb of the trek: more than 1,800 m up through farmland and then forest of oak, rhododendron and bamboo to the pass between the Arun and the Dudh Koshi.",
    "The trail passes the sacred lake of <strong>Salpa Pokhari</strong>, a pilgrimage site of the Rai people, and climbs on through the rhododendron, which flowers in red and pink in spring.",
    "<strong>Salpa Bhanjyang (3,350 m)</strong> is a forested pass with a few lodges and a view of the Everest range to the north-west on a clear evening. Around seven hours. Overnight in a lodge at Salpa Bhanjyang.",
  ],
};

export const SALPA_BUNG: Stage = {
  key: "salpa-bhanjyang-bung",
  title: T.trek(P.SALPA_BHANJYANG, P.BUNG, 15, 7),
  stay: P.BUNG,
  walkHours: 7,
  paras: [
    "A long descent through the forest from the pass, past the Sherpa village of <strong>Sanam</strong> and its monastery, and down through the terraced fields of the Hongu valley.",
    "The views are of the Hongu valley and the snow peaks at its head, with Mera and the peaks of the Hinku visible to the north on a clear day.",
    "The descent is long and steep, so trekking poles are a great help.",
    "<strong>Bung (1,900 m)</strong> is a large Rai village spread across the hillside above the Hongu Khola. Around seven hours. Overnight in a lodge in Bung.",
  ],
};

export const BUNG_NAJING: Stage = {
  key: "bung-najing-dingma",
  title: T.trek(P.BUNG, P.NAJING_DINGMA, 10, 6),
  stay: P.NAJING_DINGMA,
  walkHours: 6,
  paras: [
    "You cross the Hongu Khola and climb steeply up the far side of the valley through terraced fields and then forest, past the village of <strong>Gai Kharka</strong>.",
    "The climb is long and steady, and the views back over the Hongu valley and the villages you have walked through grow wider with every hour.",
    "The Rai villages here are some of the most traditional in eastern Nepal, and you may see the shamans' shrines and the stone memorials beside the trail.",
    "<strong>Najing Dingma (2,650 m)</strong> is a small settlement of lodges in the forest below the Surke La. Around six hours. Overnight in a lodge in Najing Dingma.",
  ],
};

export const NAJING_PANGKONGMA: Stage = {
  key: "najing-dingma-pangkongma",
  title: T.trek(P.NAJING_DINGMA, P.PANGKONGMA, 10, 6, [P.SURKE_LA]),
  stay: P.PANGKONGMA,
  walkHours: 6,
  highPoint: P.SURKE_LA,
  paras: [
    "The trail climbs through the forest to the <strong>Surke La (3,085 m)</strong>, a pass between the Hongu and the Dudh Koshi side valleys, then descends and contours across the ridges to the west.",
    "This is Sherpa country, with chortens, prayer flags and mani stones along the trail, and views of the peaks of the Hinku and Hongu to the north.",
    "The forest is rich in rhododendron, which flowers in April.",
    "<strong>Pangkongma (2,850 m)</strong> is a Sherpa village with a monastery on the ridge east of the Dudh Koshi. Around six hours. Overnight in a lodge in Pangkongma.",
  ],
};

export const PANGKONGMA_PAIYA: Stage = {
  key: "pangkongma-paiya",
  title: T.trek(P.PANGKONGMA, P.PAIYA, 9, 6, [P.KARI_LA]),
  stay: P.PAIYA,
  walkHours: 6,
  highPoint: P.KARI_LA,
  paras: [
    "You climb over the <strong>Kari La (3,145 m)</strong>, a pass on the ridge west of Pangkongma, hung with prayer flags, with the first views of the Dudh Koshi valley and the peaks of the Khumbu.",
    "The descent leads down through rhododendron forest to the main trail from Jiri, which you join for the last section to Paiya.",
    "Paiya has a few comfortable lodges and a small bakery.",
    "<strong>Paiya (2,730 m)</strong> is a small village of lodges on the trail between Jiri and Lukla. Around six hours. Overnight in a lodge in Paiya.",
  ],
};

export const PAIYA_LUKLA: Stage = {
  key: "paiya-lukla",
  title: T.trek(P.PAIYA, P.LUKLA, 12, 5),
  stay: P.LUKLA,
  walkHours: 5,
  paras: [
    "The last walking day, on the old trail from Jiri to the Khumbu. You descend to cross the Surke Khola and climb through forest and villages to the busy airstrip town.",
    "The trail passes Chutok and the small village of Surke, and the last climb up to Lukla, with the airstrip suddenly overhead, always feels harder than it should.",
    "<strong>Lukla (2,860 m)</strong> is the gateway to the Everest region, full of lodges, bakeries and trekkers. Your guide reconfirms tomorrow's flight with the airline. Around five hours. Overnight in a lodge in Lukla.",
  ],
};
