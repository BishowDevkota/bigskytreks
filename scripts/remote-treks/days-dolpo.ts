import { FAREWELL, FARE, T, type Stage } from "./common";
import * as P from "./places";

/** Days for the Dolpo routes: Phoksundo, the Tarap valley, Shey, Saldang, the traverse to Mustang and the old route from Beni. */

// ---------------------------------------------------------------------------
// Flights in and out
// ---------------------------------------------------------------------------

/** Shared by every route that flies in from Nepalgunj: Dolpo, Rara, Jumla, Bajura and Humla. */
export const KTM_NEPALGUNJ: Stage = {
  key: "ktm-nepalgunj",
  title: T.fly(P.KATHMANDU, P.NEPALGUNJ, 60),
  stay: P.NEPALGUNJ,
  walkHours: 0,
  flight: { route: "Kathmandu–Nepalgunj", usd: FARE.ktmNepalgunj },
  paras: [
    "A morning or afternoon flight of about an hour west along the Himalaya, with the snow peaks on the right of the plane, to <strong>Nepalgunj (150 m)</strong> on the plains close to the Indian border.",
    "Nepalgunj is the hub for the small planes that serve the airstrips of western Nepal, and the change from Kathmandu is complete: flat fields, rickshaws, heat and a busy bazaar. If there is time, your guide takes you to the <strong>Bageshwari temple</strong> in the old town.",
    "The mountain flights leave early in the morning, when the air is calmest, so dinner is early and so is bed. Your guide repacks the porter loads to the strict weight limit of the small planes. Overnight in a hotel in Nepalgunj.",
  ],
};

export const NEPALGUNJ_JUPHAL_DUNAI: Stage = {
  key: "nepalgunj-juphal-dunai",
  title: T.flyTrek(P.NEPALGUNJ, P.JUPHAL, P.DUNAI, 8, 3),
  stay: P.DUNAI,
  walkHours: 3,
  flight: { route: "Nepalgunj–Juphal", usd: FARE.nepalgunjJuphal },
  paras: [
    "An early flight of about 35 minutes over the hills of western Nepal, with the Dhaulagiri and Kanjiroba ranges ahead, to the airstrip at <strong>Juphal (2,475 m)</strong>, cut into a terraced hillside above the Thuli Bheri.",
    "You meet the porters and crew over tea, and walk down through the fields and walnut trees of Juphal and Kalagaunda to the river, then along the Thuli Bheri gorge to the district headquarters.",
    "<strong>Dunai (2,140 m)</strong> is a bazaar of shops, government offices and lodges on both banks of the river, where your guide registers the group's permits. Around three hours on foot. Overnight in a lodge in Dunai.",
  ],
};

export const JUPHAL_KTM: Stage = {
  key: "juphal-ktm",
  title: T.fly2(P.JUPHAL, P.KATHMANDU, P.NEPALGUNJ),
  stay: P.KATHMANDU,
  walkHours: 0,
  flight: { route: "Juphal–Nepalgunj–Kathmandu", usd: FARE.nepalgunjJuphal + FARE.ktmNepalgunj },
  paras: [
    "An early walk to the airstrip for the morning flight to <strong>Nepalgunj</strong>, a short hop over the hills that the trail took days to cross. Flights from Juphal depend on the weather, and if they are held up your guide stays with you and rebooks the first available seats.",
    "In Nepalgunj you change planes for the hour-long flight to Kathmandu, with time for lunch at a hotel near the airport in between.",
    FAREWELL,
  ],
};

// ---------------------------------------------------------------------------
// Phoksundo
// ---------------------------------------------------------------------------

export const DUNAI_CHHEPKA: Stage = {
  key: "dunai-chhepka",
  title: T.trek(P.DUNAI, P.CHHEPKA, 14, 6),
  stay: P.CHHEPKA,
  walkHours: 6,
  paras: [
    "You leave Dunai and the Thuli Bheri and turn north up the valley of the <strong>Suli Gad</strong>, the river that drains Phoksundo Lake, entering <strong>Shey Phoksundo National Park</strong> at the checkpost above Shyanta.",
    "The trail follows the river through walnut and pine forest and past small villages of flat-roofed houses, crossing side streams on wooden bridges. It is a gentle, beautiful day, with the gorge growing steeper as you go.",
    "<strong>Chhepka (2,665 m)</strong> is a cluster of lodges by the river in the forest. Around six hours. Overnight in a lodge in Chhepka.",
  ],
};

export const CHHEPKA_SUMDUWA: Stage = {
  key: "chhepka-sumduwa",
  title: T.trek(P.CHHEPKA, P.SUMDUWA, 13, 6),
  stay: P.SUMDUWA,
  walkHours: 6,
  paras: [
    "The trail climbs and drops along the gorge of the Phoksundo Khola through pine, birch and juniper, passing the hamlets of <strong>Rechi</strong> and <strong>Chunuwar</strong> and the small Amchi hospital, where traditional Tibetan medicine is practised.",
    "The valley is the home of the endangered blue sheep and, in the cliffs above, the elusive snow leopard, and the forest is full of birds. Several log bridges take you back and forth across the river.",
    "<strong>Sumduwa (3,100 m)</strong> is a national park post with a few lodges at the junction of the trails to Phoksundo and the Pungmo valley. Around six hours. Overnight in a lodge in Sumduwa.",
  ],
};

export const SUMDUWA_RINGMO: Stage = {
  key: "sumduwa-ringmo",
  title: T.trek(P.SUMDUWA, P.RINGMO, 9, 5),
  stay: P.RINGMO,
  walkHours: 5,
  paras: [
    "The day you reach the lake. The trail climbs through the forest to a ridge with the first view of the <strong>Phoksundo waterfall</strong>, at around 167 m the highest in Nepal, pouring out of the lake's natural dam of rock.",
    "From the ridge, hung with prayer flags, you look down on <strong>Phoksundo Lake</strong>: an unbelievable turquoise, almost 150 m deep, with the snow peaks of Kanjiroba beyond. The descent through birch forest leads to the village on its southern shore.",
    "<strong>Ringmo (3,640 m)</strong> is a village of stone houses and chortens whose people follow Bon, the old religion of Tibet. Around five hours. Overnight in a lodge in Ringmo.",
  ],
};

export const RINGMO_EXPLORE: Stage = {
  key: "ringmo-explore",
  title: T.explore(P.RINGMO),
  stay: P.RINGMO,
  walkHours: 4,
  paras: [
    "A day at Phoksundo, which helps your acclimatisation and is one of the great rewards of the trek. In the morning you walk along the eastern shore to the <strong>Tshowa monastery</strong>, a Bon gompa more than 900 years old, with prayer flags reflected in the water.",
    "Further on, the trail along the western shore climbs onto the narrow cliff path made famous by Peter Matthiessen's <em>The Snow Leopard</em>, with the lake directly below you — a short way along it gives a fine view down the lake.",
    "The afternoon is free in the village: Ringmo's houses, the school and the herds of yaks and horses that graze around the lake. Overnight in a lodge in Ringmo.",
  ],
};

export const RINGMO_CHHEPKA: Stage = {
  key: "ringmo-chhepka",
  title: T.trek(P.RINGMO, P.CHHEPKA, 22, 7),
  stay: P.CHHEPKA,
  walkHours: 7,
  paras: [
    "A last look at the lake from the ridge above the waterfall, then a long descent back down the Phoksundo Khola through the birch and pine forest.",
    "You pass Sumduwa, the Amchi hospital and the hamlets of the lower valley, retracing the trail you climbed, with the river beside you most of the way. It is a long day but mostly downhill.",
    "Stop for lunch at the Amchi hospital at Sumduwa, where the doctor will often show visitors the herbs used in traditional Tibetan medicine.",
    "You reach <strong>Chhepka (2,665 m)</strong> in the late afternoon. Around seven hours. Overnight in a lodge in Chhepka.",
  ],
};

export const CHHEPKA_JUPHAL: Stage = {
  key: "chhepka-juphal",
  title: T.trek(P.CHHEPKA, P.JUPHAL, 18, 7),
  stay: P.JUPHAL,
  walkHours: 7,
  paras: [
    "The last walking day follows the Suli Gad down to the Thuli Bheri, then climbs out of the valley rather than going into Dunai, up through the fields and walnut trees of Kalagaunda to Juphal.",
    "The final climb is steep after a long downhill, and the airstrip appears quite suddenly on the hillside above the village.",
    "<strong>Juphal (2,475 m)</strong> has a few simple lodges beside the airstrip. In the evening there is a farewell party for the porters and crew, who head home from here. Around seven hours. Overnight in a lodge in Juphal.",
  ],
};

// ---------------------------------------------------------------------------
// The Tarap valley
// ---------------------------------------------------------------------------

export const DUNAI_TARAKOT: Stage = {
  key: "dunai-tarakot",
  title: T.trek(P.DUNAI, P.TARAKOT, 15, 6),
  stay: P.TARAKOT,
  walkHours: 6,
  paras: [
    "You head east from Dunai up the Thuli Bheri, on a trail that follows the river through a gorge of pine forest and terraced fields, with the occasional mule train coming the other way.",
    "The valley widens into the Tichurong area, a region of Magar and Tibetan villages, and the old fortress village of Tarakot appears on its hill above the river, with the <strong>Sandul gompa</strong> on the far bank.",
    "<strong>Tarakot (2,540 m)</strong> was once the seat of a local ruler, and its name means 'star fort'. Around six hours. Overnight in a lodge or camp at Tarakot.",
  ],
};

export const TARAKOT_LAINI: Stage = {
  key: "tarakot-laini",
  title: T.trek(P.TARAKOT, P.LAINI, 12, 6),
  stay: P.LAINI,
  walkHours: 6,
  paras: [
    "Above Tarakot you leave the Thuli Bheri and turn north into the gorge of the <strong>Tarap Khola</strong>, one of the most dramatic river valleys in Dolpo.",
    "The trail climbs high above the river, crosses it on cantilever bridges and in places is built out from the cliff on stone supports. From here on the camping crew carries everything, as there are only herders' shelters until Dho Tarap.",
    "Fill your bottles at the side streams before the gorge.",
    "You camp at <strong>Laini (3,160 m)</strong>, beside a great overhanging rock in the gorge. Around six hours. Overnight in camp.",
  ],
};

export const LAINI_NAWARPANI: Stage = {
  key: "laini-nawarpani",
  title: T.trek(P.LAINI, P.NAWARPANI, 10, 6),
  stay: P.NAWARPANI,
  walkHours: 6,
  paras: [
    "The gorge narrows to a slot, and the trail climbs and drops along its walls, sometimes high above the river and sometimes at its edge. In places it has been rebuilt after rockfall, and your guide keeps the group moving through these sections.",
    "The forest thins to juniper and rose bushes as you climb, and the landscape takes on the dry, open look of the Tibetan plateau.",
    "Fill your bottles at the side streams, as water is sometimes scarce in the narrows.",
    "<strong>Nawarpani (3,545 m)</strong> is a camp in the gorge where the walls open slightly. Around six hours. Overnight in camp.",
  ],
};

export const NAWARPANI_DHO: Stage = {
  key: "nawarpani-dho",
  title: T.trek(P.NAWARPANI, P.DHO_TARAP, 16, 7),
  stay: P.DHO_TARAP,
  walkHours: 7,
  paras: [
    "The gorge finally opens into the wide upper valley of Tarap, a high, treeless plain of barley fields and pastures enclosed by brown hills and snow peaks.",
    "The trail passes chortens and mani walls as it climbs gently to the main village, and you may meet families moving their yaks, sheep and goats along the valley.",
    "<strong>Dho Tarap (4,090 m)</strong> is a village of stone houses with Buddhist and Bon monasteries, home to one of the most traditional communities in Nepal. Around seven hours. Overnight in a guesthouse or camp at Dho Tarap.",
  ],
};

export const DHO_EXPLORE: Stage = {
  key: "dho-explore",
  title: T.explore(P.DHO_TARAP),
  stay: P.DHO_TARAP,
  walkHours: 3,
  paras: [
    "A rest day in the Tarap valley, and an important one for acclimatisation. In the morning you visit the <strong>Ribo Bhumpa gompa</strong> above the village, with its great white chorten, and the Bon monastery on the far side of the valley.",
    "Dho Tarap is also the home of the <strong>Crystal Mountain School</strong>, built with foreign help so that the children of the valley can study close to home, and visitors are usually welcome.",
    "The afternoon is free to walk through the village and the fields and to watch the work of the season — sowing, harvest or threshing on the flat roofs. Overnight at Dho Tarap.",
  ],
};

export const TOKYU_HIKE: Stage = {
  key: "tokyu-hike",
  title: T.hike(P.TOKYU, P.DHO_TARAP),
  stay: P.DHO_TARAP,
  walkHours: 4,
  highPoint: P.TOKYU,
  paras: [
    "A walk up the upper Tarap valley to the village of <strong>Tokyu (4,209 m)</strong>, past barley fields, long mani walls and a string of chortens, with the snow peaks of the Tibetan border at the head of the valley.",
    "Tokyu has an old monastery of the Chiwang lineage, where the caretaker will usually open the prayer hall for you to see its statues and paintings. The village sees few visitors and life goes on much as it always has.",
    "You walk back down the valley in the afternoon. Climbing higher during the day and returning to sleep at Dho is good for your acclimatisation. Around four hours. Overnight at Dho Tarap.",
  ],
};

export const DHO_NAWARPANI: Stage = {
  key: "dho-nawarpani",
  title: T.trek(P.DHO_TARAP, P.NAWARPANI, 16, 6),
  stay: P.NAWARPANI,
  walkHours: 6,
  paras: [
    "You leave the open valley of Tarap and walk back down to the gorge, past the chortens and mani walls and the last fields of the valley.",
    "Below the valley the trail drops into the narrows of the Tarap Khola, and the views back to the brown hills and the snow peaks are the last you have of the upper valley.",
    "Look back from the last bend above the gorge for a final view of the chortens and fields of Dho, and the snow peaks of the Tibetan border behind them.",
    "You camp again at <strong>Nawarpani (3,545 m)</strong>. Around six hours, mostly downhill. Overnight in camp.",
  ],
};

export const NAWARPANI_TARAKOT: Stage = {
  key: "nawarpani-tarakot",
  title: T.trek(P.NAWARPANI, P.TARAKOT, 22, 8),
  stay: P.TARAKOT,
  walkHours: 8,
  paras: [
    "A long day down the length of the Tarap gorge, past the overhanging rock at Laini and along the cliff-hung trail and cantilever bridges you crossed on the way up.",
    "The trail descends more than a thousand metres in all, and the trees return as you go down — juniper, then pine and walnut, and finally the fields of the Tichurong villages.",
    "Take your time on the cliff-hung sections and the cantilever bridges, which are easier going up than down.",
    "You reach <strong>Tarakot (2,540 m)</strong> in the late afternoon, back in a lodge after the camps of the gorge. Around eight hours. Overnight in Tarakot.",
  ],
};

export const TARAKOT_DUNAI: Stage = {
  key: "tarakot-dunai",
  title: T.trek(P.TARAKOT, P.DUNAI, 15, 5),
  stay: P.DUNAI,
  walkHours: 5,
  paras: [
    "An easy day down the Thuli Bheri, through the gorge and the terraced fields of the lower valley to the district headquarters.",
    "There is time on the way to stop at the villages and to visit the <strong>Sandul gompa</strong> across the river from Tarakot, if you did not see it on the way in.",
    "If you arrive early, walk up to the old fort above the bazaar for the view over the Thuli Bheri and the hills of Dolpa.",
    "Back in <strong>Dunai (2,140 m)</strong> there is a bazaar, hot water and a cold drink. Around five hours. Overnight in a lodge in Dunai.",
  ],
};

export const DUNAI_JUPHAL: Stage = {
  key: "dunai-juphal",
  title: T.trek(P.DUNAI, P.JUPHAL, 8, 3),
  stay: P.JUPHAL,
  walkHours: 3,
  paras: [
    "A short last walk along the Thuli Bheri and up through the terraced fields and walnut trees of Kalagaunda to the airstrip on the hillside at Juphal.",
    "The climb is steep but short, and you arrive in time for lunch, with the afternoon free to rest and repack for the flight.",
    "Pack your bags for the flight in the afternoon: the small planes allow about 15 kg per person, and your guide weighs the loads in advance.",
    "<strong>Juphal (2,475 m)</strong> has a few lodges beside the airstrip. In the evening there is a farewell party for the porters and crew, who head home from here. Around three hours. Overnight in a lodge in Juphal.",
  ],
};

// ---------------------------------------------------------------------------
// The Numa La and Baga La
// ---------------------------------------------------------------------------

export const DHO_NUMA_BC: Stage = {
  key: "dho-numa-la-bc",
  title: T.trek(P.DHO_TARAP, P.NUMA_LA_BC, 9, 5),
  stay: P.NUMA_LA_BC,
  walkHours: 5,
  paras: [
    "You leave the Tarap valley to the west, climbing steadily up a side valley through pastures and past herders' camps, with Dho falling away below you.",
    "The country becomes higher and barer as you go, with views back across the Tarap valley to the snow peaks along the Tibetan border.",
    "Herders from Dho bring their yaks up here in summer, and you may share the valley with them. The short day helps your acclimatisation before tomorrow's pass, the highest of the circuit.",
    "You camp at <strong>Numa La Base Camp (4,440 m)</strong>, in a hollow below the pass. Around five hours. Overnight in camp.",
  ],
};

export const NUMA_LA_DAY: Stage = {
  key: "numa-la",
  title: T.trek(P.NUMA_LA_BC, P.PELUNG_TANG, 10, 7, [P.NUMA_LA]),
  stay: P.PELUNG_TANG,
  walkHours: 7,
  highPoint: P.NUMA_LA,
  paras: [
    "An early start for the climb to the <strong>Numa La (5,160 m)</strong>, the higher of the two passes between Tarap and Phoksundo. The trail is steep and loose near the top, and can hold snow early in the season.",
    "From the pass the view is one of the finest in Dolpo: the brown hills of Tarap behind you, and ahead the snow of <strong>Dhaulagiri</strong> far to the south and the Kanjiroba range to the west.",
    "A long descent leads to the high pasture of <strong>Pelung Tang (4,465 m)</strong>, between the two passes. Around seven hours. Overnight in camp.",
  ],
};

export const BAGA_LA_DAY: Stage = {
  key: "baga-la",
  title: T.trek(P.PELUNG_TANG, P.BAGA_LA_PHEDI, 9, 6, [P.BAGA_LA]),
  stay: P.BAGA_LA_PHEDI,
  walkHours: 6,
  highPoint: P.BAGA_LA,
  paras: [
    "The second pass. The trail climbs steadily out of Pelung Tang over grass and scree to the <strong>Baga La (5,169 m)</strong>, with Norbung Kang and the peaks of the Kanjiroba range ahead.",
    "The descent on the far side is steep at first and then gentler, through high pastures where herders from Ringmo bring their yaks and horses in summer.",
    "Herders call this whole area the land of the blue sheep, and on the open slopes either side of the pass you have a good chance of seeing a herd grazing.",
    "You camp at <strong>Baga La Phedi (4,115 m)</strong>, at the foot of the pass on the Phoksundo side. Around six hours. Overnight in camp.",
  ],
};

export const BAGA_PHEDI_RINGMO: Stage = {
  key: "baga-la-phedi-ringmo",
  title: T.trek(P.BAGA_LA_PHEDI, P.RINGMO, 9, 5),
  stay: P.RINGMO,
  walkHours: 5,
  paras: [
    "A gentle descent through juniper and birch, with glimpses of turquoise water through the trees as you come down towards the lake.",
    "The trail joins the valley above Ringmo and passes the <strong>Tshowa monastery</strong> on the eastern shore of <strong>Phoksundo Lake</strong> — a remarkable arrival after the brown hills of Tarap.",
    "Look out for the lammergeiers and Himalayan griffons that circle above the lake, and for the herds of goats and horses that graze the slopes around Ringmo in summer.",
    "<strong>Ringmo (3,640 m)</strong> is a Bon village of stone houses and chortens on the lake's southern shore, and the first lodge beds since Dho. Around five hours. Overnight in a lodge in Ringmo.",
  ],
};

export const RINGMO_BAGA_PHEDI: Stage = {
  key: "ringmo-baga-la-phedi",
  title: T.trek(P.RINGMO, P.BAGA_LA_PHEDI, 9, 5),
  stay: P.BAGA_LA_PHEDI,
  walkHours: 5,
  paras: [
    "You leave the lake by the trail past the <strong>Tshowa monastery</strong> and climb east through birch and juniper into the high valley that leads to the Baga La.",
    "From here on the camping crew carries everything: there are no villages until Dho Tarap. The trail climbs gently through summer pastures, with Kanjiroba's snow peaks behind you.",
    "The camp is beside a stream in a high meadow. In the afternoon walk a little higher up the valley and return to sleep, which helps you acclimatise for tomorrow's climb to the Baga La.",
    "You camp at <strong>Baga La Phedi (4,115 m)</strong>, at the foot of the pass. Around five hours. Overnight in camp.",
  ],
};

export const BAGA_LA_EAST: Stage = {
  key: "baga-la-east",
  title: T.trek(P.BAGA_LA_PHEDI, P.PELUNG_TANG, 9, 6, [P.BAGA_LA]),
  stay: P.PELUNG_TANG,
  walkHours: 6,
  highPoint: P.BAGA_LA,
  paras: [
    "An early start for the steep climb to the <strong>Baga La (5,169 m)</strong>, on grass and then scree, with the Kanjiroba range and the peaks around Phoksundo behind you.",
    "From the pass the view stretches east across the brown hills of Dolpo to the snow peaks of the Tibetan border, and the Numa La is visible on the far side of the valley ahead.",
    "Keep an eye on the scree slopes either side of the pass, where herds of blue sheep often graze in the early morning.",
    "The descent leads to the high pasture of <strong>Pelung Tang (4,465 m)</strong>, between the two passes. Around six hours. Overnight in camp.",
  ],
};

export const NUMA_LA_EAST: Stage = {
  key: "numa-la-east",
  title: T.trek(P.PELUNG_TANG, P.DHO_TARAP, 18, 9, [P.NUMA_LA]),
  stay: P.DHO_TARAP,
  walkHours: 9,
  highPoint: P.NUMA_LA,
  paras: [
    "The longest day of the circuit. You climb from Pelung Tang to the <strong>Numa La (5,160 m)</strong>, the higher of the two passes, with the trail steep and loose near the top.",
    "From the pass you look east over the whole of the Tarap valley, its fields and villages tiny below the brown hills, with Dhaulagiri on the southern skyline.",
    "A long descent through pastures and past herders' camps brings you to <strong>Dho Tarap (4,090 m)</strong>, the main village of the valley. Around nine hours. Overnight in a guesthouse or camp at Dho Tarap.",
  ],
};

// ---------------------------------------------------------------------------
// Upper Dolpo: the Nangdalo La, Shey and Saldang
// ---------------------------------------------------------------------------

export const RINGMO_PHOKSUNDO_KHOLA: Stage = {
  key: "ringmo-phoksundo-khola",
  title: T.trek(P.RINGMO, P.PHOKSUNDO_KHOLA, 14, 6),
  stay: P.PHOKSUNDO_KHOLA,
  walkHours: 6,
  paras: [
    "One of the most famous stretches of trail in Nepal. You leave Ringmo along the western shore of Phoksundo Lake on a narrow path cut into the cliff, with the turquoise water hundreds of metres below.",
    "At the northern end of the lake the trail drops to the flat valley of the <strong>Phoksundo Khola</strong> and follows it north through a wild, empty landscape of gravel and birch woods, crossing the river several times.",
    "From here on there are no villages and no lodges until Shey. You camp at <strong>Phoksundo Khola Camp (3,700 m)</strong>. Around six hours. Overnight in camp.",
  ],
};

export const PK_NANGDALO_HC: Stage = {
  key: "phoksundo-khola-nangdalo-hc",
  title: T.trek(P.PHOKSUNDO_KHOLA, P.NANGDALO_HC, 7, 5),
  stay: P.NANGDALO_HC,
  walkHours: 5,
  paras: [
    "The trail leaves the Phoksundo Khola and climbs steeply up a side valley to the east, out of the trees and onto open grassland, past a cave camp used by herders.",
    "You gain almost a thousand metres today, so the pace is slow. The ridges around you rise to snow peaks, and the views back down the valley are the last of the forest you will have for many days.",
    "You camp at <strong>Nangdalo High Camp (4,640 m)</strong>, below the pass into Upper Dolpo. Around five hours. A cold night. Overnight in camp.",
  ],
};

export const NANGDALO_LA_DAY: Stage = {
  key: "nangdalo-la",
  title: T.trek(P.NANGDALO_HC, P.SHEY_GOMPA, 12, 7, [P.NANGDALO_LA]),
  stay: P.SHEY_GOMPA,
  walkHours: 7,
  highPoint: P.NANGDALO_LA,
  paras: [
    "The crossing into Upper Dolpo. An early start for the steep climb on scree and sometimes snow to the <strong>Nangdalo La (5,360 m)</strong>, also known as the Kang La, hung with prayer flags.",
    "From the pass you look down into a different world: the high, dry valleys of Upper Dolpo, with the sacred <strong>Crystal Mountain</strong> ahead. The descent is long, down a valley to the meeting of two rivers.",
    "<strong>Shey Gompa (4,360 m)</strong>, the 'Crystal Monastery', stands on a spur above the river, with red-painted walls, chortens and a wooden bridge. This is the place Peter Matthiessen wrote about in <em>The Snow Leopard</em>. Around seven hours. Overnight in camp at Shey.",
  ],
};

export const SHEY_EXPLORE: Stage = {
  key: "shey-explore",
  title: T.explore(P.SHEY_GOMPA),
  stay: P.SHEY_GOMPA,
  walkHours: 4,
  highPoint: P.TSAKANG,
  paras: [
    "A day at Shey to rest and acclimatise. In the morning you visit the monastery, founded in the 11th century and belonging to the Kagyu tradition, whose lama is the spiritual head of the area.",
    "Then you climb for an hour and a half to <strong>Tsakang Gompa</strong>, a hermitage built into the cliff above the valley at around 4,650 m, where lamas have meditated for centuries. The view from it over Shey and the Crystal Mountain is superb.",
    "Back in camp the afternoon is free. Watch the slopes above the river for blue sheep, which come down to graze in the evenings. Overnight in camp at Shey.",
  ],
};

export const SHEY_KORA_DAY: Stage = {
  key: "shey-crystal-mountain",
  title: T.explore(P.SHEY_GOMPA),
  stay: P.SHEY_GOMPA,
  walkHours: 6,
  highPoint: P.SHEY_KORA,
  paras: [
    "A day on the pilgrims' path around the <strong>Crystal Mountain</strong> (Shey Ri), the sacred peak that gives Shey its name. Its rocks glitter with veins of quartz and fossils, and walking its circuit is said to cleanse the sins of a lifetime.",
    "The trail climbs above the monastery past cairns, prayer flags and carved stones to a high point at around 4,850 m, with views over the valleys of Upper Dolpo to the snow peaks of the Tibetan border.",
    "You return to Shey by the same valley in the afternoon, with time to sit in the monastery courtyard as the light goes. Around six hours. Overnight in camp at Shey.",
  ],
};

export const SHEY_NAMGUNG: Stage = {
  key: "shey-namgung",
  title: T.trek(P.SHEY_GOMPA, P.NAMGUNG, 11, 6, [P.SHEY_LA]),
  stay: P.NAMGUNG,
  walkHours: 6,
  highPoint: P.SHEY_LA,
  paras: [
    "You leave Shey and climb a juniper-covered valley to the <strong>Shey La (5,160 m)</strong>, a pass on a broad ridge with views of the Crystal Mountain behind and the brown hills of Upper Dolpo ahead.",
    "The descent leads into a long valley of grazing land, with the first villages of the Nam Khong area below.",
    "<strong>Namgung (4,360 m)</strong> is a hamlet with a red monastery built into a cliff above the river. The monks are usually happy to show visitors the prayer hall. Around six hours. Overnight in camp at Namgung.",
  ],
};

export const NAMGUNG_SALDANG: Stage = {
  key: "namgung-saldang",
  title: T.trek(P.NAMGUNG, P.SALDANG, 8, 4),
  stay: P.SALDANG,
  walkHours: 4,
  paras: [
    "A short day over a low ridge and down to the valley of the Nam Khong, with wide views over Upper Dolpo's terraced barley fields.",
    "<strong>Saldang (3,980 m)</strong> is the largest village of Upper Dolpo, its houses spread for more than a kilometre along a terrace above the river. It was the starting point of the yak caravans to Tibet shown in the film <em>Himalaya</em>.",
    "You arrive by lunchtime, with the afternoon free to walk through the village and visit its gompa and chortens. Around four hours. Overnight in camp at Saldang.",
  ],
};

export const SALDANG_JENG_PHEDI: Stage = {
  key: "saldang-jeng-la-phedi",
  title: T.trek(P.SALDANG, P.JENG_LA_PHEDI, 14, 7),
  stay: P.JENG_LA_PHEDI,
  walkHours: 7,
  paras: [
    "You head south down the Nam Khong past the village of <strong>Namdo</strong>, with its two monasteries, and the fields and chortens of <strong>Sibu</strong>.",
    "Beyond the last fields the trail leaves the river and climbs a long side valley to the south, through pastures where herders camp with their yaks in summer.",
    "The two monasteries of Namdo stand on the hillside above the river, and the caretaker will usually open the prayer hall for visitors. The fields of Sibu are among the last before the high country to the south.",
    "You camp at <strong>Jeng La Phedi (4,370 m)</strong>, at the foot of the pass to the Tarap valley. Around seven hours. Overnight in camp.",
  ],
};

export const JENG_LA_DAY: Stage = {
  key: "jeng-la",
  title: T.trek(P.JENG_LA_PHEDI, P.TOKYU, 13, 7, [P.JENG_LA]),
  stay: P.TOKYU,
  walkHours: 7,
  highPoint: P.JENG_LA,
  paras: [
    "An early start for the climb to the <strong>Jeng La (5,120 m)</strong>, on a trail that zigzags up steep slopes of scree. From the top the snow-capped <strong>Dhaulagiri</strong> massif fills the southern horizon.",
    "The descent leads into the upper valley of the Tarap Khola, with its pastures, mani walls and chortens, and the first fields after days in the high country.",
    "The view from the pass is one of the finest in Dolpo, so allow time on top if the wind is not too strong.",
    "<strong>Tokyu (4,209 m)</strong> is a village of the upper Tarap valley with an old monastery and a simple guesthouse. Around seven hours. Overnight in Tokyu.",
  ],
};

export const TOKYU_DHO: Stage = {
  key: "tokyu-dho",
  title: T.trek(P.TOKYU, P.DHO_TARAP, 6, 3),
  stay: P.DHO_TARAP,
  walkHours: 3,
  paras: [
    "A short and easy walk down the Tarap valley, past barley fields, long mani walls and a string of chortens, to the main village.",
    "You arrive in time to visit the <strong>Ribo Bhumpa gompa</strong> above the village, with its great white chorten, and the Bon monastery across the valley.",
    "The village shop sells biscuits and soft drinks, a small luxury after the high camps.",
    "<strong>Dho Tarap (4,090 m)</strong> is also the home of the Crystal Mountain School, which visitors are usually welcome to see. Around three hours, leaving most of the day to rest. Overnight in a guesthouse or camp at Dho Tarap.",
  ],
};

export const SHEY_NANGDALO_HC: Stage = {
  key: "shey-nangdalo-hc",
  title: T.trek(P.SHEY_GOMPA, P.NANGDALO_HC, 12, 7, [P.NANGDALO_LA]),
  stay: P.NANGDALO_HC,
  walkHours: 7,
  highPoint: P.NANGDALO_LA,
  paras: [
    "You leave Shey and climb back up the long valley to the <strong>Nangdalo La (5,360 m)</strong>, a steady ascent of a thousand metres on a trail you know.",
    "From the pass you have a last look over Upper Dolpo and the Crystal Mountain, and then the descent drops steeply on scree towards the Phoksundo Khola.",
    "Take your time on the climb and drink plenty: you have now spent several nights above 4,300 m, so the pass feels easier than it did on the way in, but it is still a hard day.",
    "You camp again at <strong>Nangdalo High Camp (4,640 m)</strong> below the pass. Around seven hours. Overnight in camp.",
  ],
};

export const NANGDALO_HC_RINGMO: Stage = {
  key: "nangdalo-hc-ringmo",
  title: T.trek(P.NANGDALO_HC, P.RINGMO, 21, 8),
  stay: P.RINGMO,
  walkHours: 8,
  paras: [
    "A long descent back to the lake: down the side valley to the Phoksundo Khola, along its gravel flats and birch woods, and onto the cliff path above the western shore.",
    "The view of the lake from the high trail is even better in this direction, with the turquoise water and Ringmo's chortens ahead of you.",
    "On the cliff path the trail is narrow and exposed in places, so your guide keeps the group together and stops on the wider sections for photos.",
    "You arrive in <strong>Ringmo (3,640 m)</strong> in the late afternoon, back in a lodge after a week of camps. Around eight hours. Overnight in a lodge in Ringmo.",
  ],
};

// ---------------------------------------------------------------------------
// Saldang to Mustang: Shimen, Tinje, Chharka and the Sangda La
// ---------------------------------------------------------------------------

export const SALDANG_KHOMA: Stage = {
  key: "saldang-khoma",
  title: T.trek(P.SALDANG, P.KHOMA, 8, 4),
  stay: P.KHOMA,
  walkHours: 4,
  paras: [
    "You leave Saldang to the east and climb over a ridge into the next valley, with views back over the terraced fields of the Nam Khong.",
    "<strong>Khoma (4,060 m)</strong> is a small village of stone houses, barley fields and a gompa, in a quiet side valley that few trekkers visit.",
    "In the afternoon your guide takes you to the gompa, and you may be invited into a family kitchen for butter tea and tsampa, the roasted barley flour that is the staple food of Upper Dolpo.",
    "A short day that leaves the afternoon to rest and to visit the village with your guide. Around four hours. Overnight in camp at Khoma.",
  ],
};

export const KHOMA_SHIMEN: Stage = {
  key: "khoma-shimen",
  title: T.trek(P.KHOMA, P.SHIMEN, 9, 5),
  stay: P.SHIMEN,
  walkHours: 5,
  paras: [
    "The trail climbs out of Khoma over the <strong>Shimen La</strong>, a low pass with views east into the Panzang valley and the snow peaks along the Tibetan border.",
    "On the far side you descend to the valley of the Panzang Khola, where the villages are larger and the fields wider than in the valleys you have crossed.",
    "Look out for the yak caravans on this section, carrying salt and grain between Dolpo and Tibet on the same trails they have used for centuries.",
    "<strong>Shimen (3,935 m)</strong> is a village of fields, chortens and willow trees on the Panzang. Around five hours. Overnight in camp at Shimen.",
  ],
};

export const SHIMEN_TINJE: Stage = {
  key: "shimen-tinje",
  title: T.trek(P.SHIMEN, P.TINJE, 14, 6),
  stay: P.TINJE,
  walkHours: 6,
  paras: [
    "You follow the Panzang Khola upstream past the <strong>Pu gompa</strong> and the hamlets of the valley, on an easy trail along the wide, flat valley floor.",
    "This is the heart of the old trading country between Dolpo and Tibet, and you may see yak caravans carrying salt and grain on the same trails they have used for centuries.",
    "Tinje's monastery belongs to the old Bon tradition, and the caretaker will usually open it for visitors.",
    "<strong>Tinje (4,200 m)</strong> is a village with an airstrip and an old monastery in the wide upper valley. Around six hours. Overnight in camp at Tinje.",
  ],
};

export const TINJE_RAPKA: Stage = {
  key: "tinje-rapka",
  title: T.trek(P.TINJE, P.RAPKA, 19, 7),
  stay: P.RAPKA,
  walkHours: 7,
  paras: [
    "You leave the last village of the Panzang and head south up a long, empty valley of gravel and grass, with no sign of people except the occasional herders' camp.",
    "The landscape is the high Tibetan plateau in miniature: rounded brown hills, a huge sky and snow on the peaks at the head of the valley. Watch for blue sheep and wild yak tracks.",
    "There is no water on the middle part of the day.",
    "You camp at <strong>Rapka (4,560 m)</strong>, a herders' camp at the meeting of two valleys below the Mola La. Around seven hours. Overnight in camp.",
  ],
};

export const RAPKA_CHHARKA: Stage = {
  key: "rapka-chharka",
  title: T.trek(P.RAPKA, P.CHHARKA, 17, 8, [P.MOLA_LA]),
  stay: P.CHHARKA,
  walkHours: 8,
  highPoint: P.MOLA_LA,
  paras: [
    "The crossing to Chharka. The trail climbs steadily from Rapka to the <strong>Mola La (5,030 m)</strong>, a broad pass with views of the Dhaulagiri and Annapurna ranges far to the south.",
    "The descent is long and gentle, down a valley of pastures towards the Chharka Tulsi Khola, with the village appearing below on its terrace.",
    "Wild yaks have been seen in these valleys, and blue sheep are common.",
    "<strong>Chharka Bhot (4,320 m)</strong> is a walled village on the old trade route between Dolpo and Mustang, with stone houses, chortens and a monastery. Around eight hours. Overnight in a guesthouse or camp at Chharka.",
  ],
};

export const CHHARKA_EXPLORE: Stage = {
  key: "chharka-explore",
  title: T.explore(P.CHHARKA),
  stay: P.CHHARKA,
  walkHours: 3,
  paras: [
    "A rest day in Chharka before the high passes to Mustang, and a reserve day if the weather is poor.",
    "The village is worth a day: its houses are packed together inside old walls for protection against the wind, and its people still farm barley, herd yaks and trade with Mustang and Tibet. Your guide takes you to the gompa and the chortens above the village.",
    "In the afternoon walk up the hillside behind the village for the view over the valley and back to the Mola La, then come back down to sleep. Overnight at Chharka.",
  ],
};

export const CHHARKA_NORBULUNG: Stage = {
  key: "chharka-norbulung",
  title: T.trek(P.CHHARKA, P.NORBULUNG, 13, 6),
  stay: P.NORBULUNG,
  walkHours: 6,
  paras: [
    "You leave the last village of Dolpo and head south-east up the valley of the Chharka Tulsi Khola, through a desert landscape of gravel, scrub and wind-carved cliffs.",
    "The trail climbs steadily, crossing the river several times on stones or by wading, and the valley becomes higher and emptier as you go.",
    "Water is scarce on this stretch, so fill your bottles in Chharka. The crew carries extra water for the camp, and your guide sets an easy pace, as tomorrow and the day after are the highest of the traverse.",
    "You camp at <strong>Norbulung (4,755 m)</strong>, in a wide, stony valley below the passes to Mustang. Around six hours. Overnight in camp.",
  ],
};

export const NORBULUNG_SANGDA_HC: Stage = {
  key: "norbulung-sangda-hc",
  title: T.trek(P.NORBULUNG, P.SANGDA_HC, 10, 5),
  stay: P.SANGDA_HC,
  walkHours: 5,
  paras: [
    "A short but high day, climbing out of the Norbulung valley onto the bare slopes below the passes. There is no vegetation here at all, only scree, gravel and snow.",
    "The day is kept short so that you are rested for tomorrow, the longest and highest crossing of the trek. The crew pitches camp early and your guide checks everyone's oxygen saturation.",
    "There is no water at the high camp, so the crew carries it up from below or melts snow. Drink as much as you can in the afternoon and go to bed early.",
    "<strong>Sangda La High Camp (5,000 m)</strong> is the highest camp of the trek, and very cold. Around five hours. Overnight in camp.",
  ],
};

export const SANGDA_LA_DAY: Stage = {
  key: "sangda-la",
  title: T.trek(P.SANGDA_HC, P.GHALDEN, 12, 8, [P.NIWAR_LA, P.SANGDA_LA]),
  stay: P.GHALDEN,
  walkHours: 8,
  highPoint: P.SANGDA_LA,
  paras: [
    "The great crossing between Dolpo and Mustang. You leave camp before dawn and cross the <strong>Niwar La (5,152 m)</strong>, then traverse high slopes to the <strong>Sangda La (5,560 m)</strong>, the highest point of the trek.",
    "From the passes the view takes in the whole of Mustang and the Dhaulagiri and Annapurna ranges. The trail is often covered in snow, and your guide may fix a rope on the steeper sections of the descent.",
    "A steep descent brings you to the camp at <strong>Ghalden Ghuldun (4,245 m)</strong>, in a hollow on the Mustang side. Around eight hours — a very long day. Overnight in camp.",
  ],
};

export const GHALDEN_SANGDA: Stage = {
  key: "ghalden-sangda",
  title: T.trek(P.GHALDEN, P.SANGDA, 7, 3),
  stay: P.SANGDA,
  walkHours: 3,
  paras: [
    "A short, easy morning after the passes, down a deep valley of eroded cliffs to the first village of Mustang.",
    "<strong>Sangda (3,770 m)</strong> is a tiny, remote village of a few families, on the old salt route between Mustang and Dolpo. It is one of the most isolated villages in Nepal, and life here is hard.",
    "The villagers farm barley in tiny walled fields and trade with Kagbeni, and the village gompa holds old statues and paintings. Your guide takes you to visit it in the afternoon.",
    "You arrive by lunchtime, with the afternoon to rest after the long crossing. Around three hours. Overnight in a guesthouse or camp at Sangda.",
  ],
};

export const SANGDA_JOMSOM: Stage = {
  key: "sangda-jomsom",
  title: T.trek(P.SANGDA, P.JOMSOM, 17, 8, [P.BIMA_LOJUN_LA]),
  stay: P.JOMSOM,
  walkHours: 8,
  highPoint: P.BIMA_LOJUN_LA,
  paras: [
    "The last day of the traverse. You climb out of Sangda to the <strong>Bima Lojun La (4,460 m)</strong>, from which the whole of the Kali Gandaki valley appears below, with Nilgiri and the Annapurnas across it.",
    "The long descent leads down to the villages of <strong>Phalyak</strong> and <strong>Dhagarjun</strong>, with their fields and apple orchards, and on to the river.",
    "You cross the Kali Gandaki into <strong>Jomsom (2,720 m)</strong>, Mustang's district headquarters, for hot showers, a real bed and a celebration with the crew. Around eight hours. Overnight in a lodge in Jomsom.",
  ],
};

export const DHO_MOLA_HC: Stage = {
  key: "dho-mola-la-hc",
  title: T.trek(P.DHO_TARAP, P.MOLA_HIGH_CAMP, 12, 6),
  stay: P.MOLA_HIGH_CAMP,
  walkHours: 6,
  paras: [
    "You leave Dho Tarap and walk up the valley past <strong>Tokyu</strong> and its monastery, the last village of the Tarap valley, then turn east up a side valley towards the Mola La.",
    "The trail climbs through pastures where herders camp in summer, and then onto bare, open slopes. From here on there are no settlements until Chharka.",
    "This is the old trade route between the Tarap valley and Chharka, used by yak caravans for centuries. The crew carries water for the camp, as there is little on the upper part of the valley.",
    "You camp at <strong>Mola La High Camp (4,700 m)</strong>, in the high valley below the pass. Around six hours. Overnight in camp.",
  ],
};

export const MOLA_LA_DAY: Stage = {
  key: "mola-la",
  title: T.trek(P.MOLA_HIGH_CAMP, P.CHHARKA, 18, 8, [P.MOLA_LA]),
  stay: P.CHHARKA,
  walkHours: 8,
  highPoint: P.MOLA_LA,
  paras: [
    "A long day across the high country between Tarap and Chharka. The trail climbs to the <strong>Mola La (5,030 m)</strong>, with views back over the Tarap valley and ahead to the Dhaulagiri and Annapurna ranges.",
    "The descent is long and gentle, through a wide valley of pastures where you may meet yak herds from Chharka, with the village appearing below on its terrace at the end of the day.",
    "<strong>Chharka Bhot (4,320 m)</strong> is a walled village on the old trade route between Dolpo and Mustang. Around eight hours. Overnight in a guesthouse or camp at Chharka.",
  ],
};

// ---------------------------------------------------------------------------
// Beni to Dolpo: the Jaljala Pass, Dhorpatan and the Jang La
// ---------------------------------------------------------------------------

export const DARBANG_LAMSUNG: Stage = {
  key: "darbang-lamsung",
  title: T.trek(P.DARBANG, P.LAMSUNG, 12, 6),
  stay: P.LAMSUNG,
  walkHours: 6,
  paras: [
    "You leave the road at Darbang and head west, away from the Dhaulagiri trail, through terraced fields and Magar villages on the old trade route to Dhorpatan and Dolpo.",
    "The trail climbs and drops through the villages of <strong>Takam</strong> and <strong>Sibang</strong>, with the snow peaks of the Dhaulagiri range appearing to the north. This is one of the least-visited parts of central Nepal.",
    "The trail is the old trade route between the Kali Gandaki and Dolpo, and mule trains still carry goods along parts of it.",
    "<strong>Lamsung (2,190 m)</strong> is a hill village with a few homestays. Around six hours. Overnight in a homestay in Lamsung.",
  ],
};

export const LAMSUNG_GURJAGHAT: Stage = {
  key: "lamsung-gurjaghat",
  title: T.trek(P.LAMSUNG, P.GURJAGHAT, 14, 7, [P.JALJALA_PASS]),
  stay: P.GURJAGHAT,
  walkHours: 7,
  highPoint: P.JALJALA_PASS,
  paras: [
    "A long climb through rhododendron and oak forest to the <strong>Jaljala Pass (3,390 m)</strong>, a wide grassy ridge with a superb view of the Dhaulagiri range, Gurja Himal and Churen Himal.",
    "On the far side the trail descends gently across open pastures where herders graze their buffalo and sheep in summer — a very different landscape from the steep valleys behind you.",
    "The pass is one of the best viewpoints in western Nepal on a clear morning.",
    "<strong>Gurjaghat (3,020 m)</strong> is a herders' settlement on the pastures west of the pass. Around seven hours. Overnight in a homestay or camp at Gurjaghat.",
  ],
};

export const GURJAGHAT_DHORPATAN: Stage = {
  key: "gurjaghat-dhorpatan",
  title: T.trek(P.GURJAGHAT, P.DHORPATAN, 10, 4),
  stay: P.DHORPATAN,
  walkHours: 4,
  paras: [
    "An easy walk across the rolling grasslands and pine woods of the <strong>Dhorpatan Hunting Reserve</strong>, Nepal's only hunting reserve, home to blue sheep, Himalayan tahr and musk deer.",
    "The trail descends gently into the wide valley of Dhorpatan, with its airstrip, the Tibetan refugee settlement and a monastery founded by refugees who came here in the 1960s.",
    "The short day leaves an afternoon free in Dhorpatan to walk across the grassland, where herds of horses and cattle graze, and to visit the Tibetan settlement's carpet workshops.",
    "<strong>Dhorpatan (2,860 m)</strong> is a broad, open meadow surrounded by forest and snow peaks. Around four hours. Overnight in a lodge in Dhorpatan.",
  ],
};

export const DHORPATAN_EXPLORE: Stage = {
  key: "dhorpatan-explore",
  title: T.explore(P.DHORPATAN),
  stay: P.DHORPATAN,
  walkHours: 3,
  paras: [
    "A rest day in the Dhorpatan valley, and a chance to see the reserve. In the morning you visit the Tibetan settlement and its monastery, where refugees have kept up their crafts and traditions for more than sixty years.",
    "Then you walk up the hills above the valley for the view of the Dhaulagiri range and Putha Hiunchuli, looking for blue sheep and pheasants on the way.",
    "Dhorpatan is also known for its wild herbs, and the refugee families sell incense and dried herbs from the hills.",
    "The afternoon is free to rest in the lodge before the wilder country to the north. Overnight in a lodge in Dhorpatan.",
  ],
};

export const DHORPATAN_TAKUR: Stage = {
  key: "dhorpatan-takur",
  title: T.trek(P.DHORPATAN, P.TAKUR, 10, 6),
  stay: P.TAKUR,
  walkHours: 6,
  paras: [
    "You leave Dhorpatan to the north-west and climb through pine and rhododendron forest out of the valley. From here on the camping crew carries everything.",
    "The trail is used mainly by herders and traders, and you may meet mule trains carrying goods to the villages of the north. The forest is rich in birds, and the views open out to the peaks of the Dhaulagiri Himal.",
    "Keep an eye out for the brilliant colours of the danphe, the Himalayan monal, which is common in this forest.",
    "You camp at <strong>Takur (3,190 m)</strong>, in a clearing in the forest. Around six hours. Overnight in camp.",
  ],
};

export const TAKUR_PELMA: Stage = {
  key: "takur-pelma",
  title: T.trek(P.TAKUR, P.PELMA, 16, 7),
  stay: P.PELMA,
  walkHours: 7,
  paras: [
    "A long day over the ridges north of Dhorpatan, climbing through high pastures with wide views and then descending steeply through forest into the valley of the Uttar Ganga's tributaries.",
    "This is some of the most remote country in central Nepal, with only scattered farms and herders' shelters. Your guide keeps an even pace on the long descent.",
    "The trail is rough in places, with steep descents on loose ground, so trekking poles are a help.",
    "<strong>Pelma (2,480 m)</strong> is a remote Magar village of terraced fields, where visitors are rare. Around seven hours. Overnight in a homestay or camp at Pelma.",
  ],
};

export const PELMA_JANG_PHEDI: Stage = {
  key: "pelma-jang-la-phedi",
  title: T.trek(P.PELMA, P.JANG_LA_PHEDI, 17, 7),
  stay: P.JANG_LA_PHEDI,
  walkHours: 7,
  paras: [
    "You climb north out of the valley through forest of pine and birch, gaining more than a thousand metres on the way to the pass into Dolpo.",
    "The forest thins as you climb, and the views open south over the ridges you have crossed and north to the peaks around the Jang La.",
    "Pelma's houses are among the last you will see for two days, and the families there grow buckwheat, barley and potatoes on terraces cut into the steep hillside. The crew fills the water containers in the village before the climb.",
    "You camp at <strong>Jang La Phedi (3,800 m)</strong>, on the meadows below the pass. Around seven hours. Overnight in camp.",
  ],
};

export const JANG_LA_DAY: Stage = {
  key: "jang-la",
  title: T.trek(P.JANG_LA_PHEDI, P.TARAKOT, 12, 8, [P.JANG_LA]),
  stay: P.TARAKOT,
  walkHours: 8,
  highPoint: P.JANG_LA,
  paras: [
    "The crossing into Dolpo. An early start for the climb to the <strong>Jang La (4,535 m)</strong>, from which you look north across the Thuli Bheri to the Kanjiroba range and the brown hills of Dolpo.",
    "The descent is long and steep, more than 2,000 m down through pastures and forest to the valley of the Thuli Bheri, past the hamlet of Sahartara.",
    "Trekking poles help a great deal on the descent.",
    "<strong>Tarakot (2,540 m)</strong> is an old fortress village on the Thuli Bheri, the first village of Dolpo. Around eight hours. Overnight in a lodge or camp at Tarakot.",
  ],
};
