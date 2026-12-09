import { FAREWELL, FARE, T, type Stage } from "./common";
import * as P from "./places";

/** Days for the Khumbu's remote side valleys (Mera, the Hinku and Hongu), Rolwaling and the Numbur Cheese Circuit. */

// ---------------------------------------------------------------------------
// Lukla, the Zatrwa La and the Hinku valley
// ---------------------------------------------------------------------------

export const FLY_LUKLA_CHUTANGA: Stage = {
  key: "fly-lukla-chutanga",
  title: T.flyTrek(P.KATHMANDU, P.LUKLA, P.CHUTANGA, 6, 4),
  stay: P.CHUTANGA,
  walkHours: 4,
  flight: { route: "Kathmandu–Lukla", usd: FARE.ktmLukla },
  paras: [
    "A very early start for the flight into the Khumbu. In spring and autumn most flights leave from <strong>Manthali airport in Ramechhap</strong>, a four- to five-hour drive east of Kathmandu, so the transfer collects you at around 1–2 a.m.; in the quieter months the flight goes straight from Kathmandu.",
    "At <strong>Lukla (2,860 m)</strong> you meet the porters over tea and turn east, away from the Everest trail, climbing through pine and rhododendron forest above the town. Within an hour you leave the crowds behind.",
    "<strong>Chutanga (3,450 m)</strong> is a group of lodges in a forest clearing below the Zatrwa La. You gain almost 600 m today, so take it slowly and drink plenty. Around four hours. Overnight in a lodge in Chutanga.",
  ],
};

export const CHUTANGA_ACCLIM: Stage = {
  key: "chutanga-acclim",
  title: T.acclim(P.CHUTANGA),
  stay: P.CHUTANGA,
  walkHours: 3,
  paras: [
    "A rest day before the Zatrwa La, which climbs to more than 4,600 m tomorrow — too big a jump straight from Lukla.",
    "In the morning you walk part of the way up the trail towards the pass, gaining a few hundred metres through rhododendron and onto open slopes with views back over the Dudh Koshi valley and the peaks around Lukla, and then return to sleep.",
    "Drink plenty and rest well.",
    "The afternoon is free to rest and drink plenty. Your guide checks everyone's oxygen saturation in the evening. Overnight in a lodge in Chutanga.",
  ],
};

export const CHUTANGA_THULI: Stage = {
  key: "chutanga-thuli-kharka",
  title: T.trek(P.CHUTANGA, P.THULI_KHARKA, 6, 6, [P.ZATRWA_LA]),
  stay: P.THULI_KHARKA,
  walkHours: 6,
  highPoint: P.ZATRWA_LA,
  paras: [
    "A steep climb out of the forest onto open slopes and up a rocky gully to the <strong>Zatrwa La (4,610 m)</strong>, a broad pass hung with prayer flags. The final section can be icy early in the season.",
    "From the pass the view opens east across the Hinku valley to <strong>Mera Peak</strong>, Kangtega, Thamserku and the peaks of the Hinku, with Numbur and the Rolwaling peaks to the west.",
    "A short descent on the far side brings you to <strong>Thuli Kharka (4,300 m)</strong>, a pasture with a few lodges. Around six hours. Overnight in a lodge in Thuli Kharka.",
  ],
};

export const THULI_KOTHE: Stage = {
  key: "thuli-kharka-kothe",
  title: T.trek(P.THULI_KHARKA, P.KOTHE, 10, 6),
  stay: P.KOTHE,
  walkHours: 6,
  paras: [
    "A long descent into the Hinku valley, first across open hillside with views of Mera Peak and then down through dense forest of rhododendron, fir and bamboo.",
    "The trail is steep and rough in places, with tree roots and loose rock, and can be muddy after rain. The forest is home to red pandas and musk deer, and full of birds.",
    "Walk carefully on the steep sections.",
    "<strong>Kothe (3,600 m)</strong> is a small group of lodges on the floor of the Hinku valley, beside the river. Around six hours. Overnight in a lodge in Kothe.",
  ],
};

export const KOTHE_THANGNAK: Stage = {
  key: "kothe-thangnak",
  title: T.trek(P.KOTHE, P.THANGNAK, 8, 5),
  stay: P.THANGNAK,
  walkHours: 5,
  paras: [
    "You follow the Hinku Drangka upstream along its moraine, out of the forest and into a wide valley of pastures beneath the walls of Mera and the Charpate Himal.",
    "On the way you pass the small <strong>Lungsumgba gompa</strong>, built under a great rock, with an ancient painting of Mera Peak on the rock face — a good place to stop for a few minutes.",
    "Walk slowly: you gain about 750 m today.",
    "<strong>Thangnak (4,350 m)</strong> is a summer pasture with lodges, below the peaks of the upper Hinku. Around five hours. Overnight in a lodge in Thangnak.",
  ],
};

export const THANGNAK_KHARE: Stage = {
  key: "thangnak-khare",
  title: T.trek(P.THANGNAK, P.KHARE, 5, 3),
  stay: P.KHARE,
  walkHours: 3,
  paras: [
    "A short, high day up the moraine of the Dig Glacier, past the glacial lake of Charpate and the snouts of the glaciers coming off Mera and Kyashar.",
    "The trail is steep near the end, climbing onto a shelf beneath the <strong>Mera Glacier</strong>, with the north face of Mera Peak directly above.",
    "Walk slowly and drink plenty: Khare is above 5,000 m.",
    "<strong>Khare (5,045 m)</strong> is the highest group of lodges in the Hinku, with a view of the route to Mera's summit. Around three hours, arriving by lunchtime. Overnight in a lodge in Khare.",
  ],
};

export const KHARE_ACCLIM: Stage = {
  key: "khare-acclim",
  title: T.acclim(P.KHARE),
  stay: P.KHARE,
  walkHours: 3,
  paras: [
    "A rest day at Khare to acclimatise before going higher. In the morning you climb the slopes above the lodges for two or three hours, gaining a few hundred metres for the view of Mera, Kyashar and the peaks of the upper Hinku, and then return to sleep.",
    "Your guide uses the day to check everyone's oxygen saturation and the kit for the glacier — boots, crampons and gaiters — and to show everyone how to walk in crampons on the ice near the lodges.",
    "The afternoon is for rest and fluids. Overnight in a lodge in Khare.",
  ],
};

export const MERA_BC_HIKE: Stage = {
  key: "mera-bc-hike",
  title: T.hike(P.MERA_BC, P.KHARE),
  stay: P.KHARE,
  walkHours: 5,
  highPoint: P.MERA_BC,
  paras: [
    "The day you reach Mera Base Camp. You climb a steep, rocky trail above Khare to the edge of the <strong>Mera Glacier</strong>, and then onto the glacier itself to the base camp below the Mera La.",
    "<strong>Mera Base Camp (5,350 m)</strong> looks up the long snow slopes of Mera Peak (6,476 m), the highest trekking peak in Nepal, and across to Chamlang, Baruntse and, beyond the ridge, Everest, Lhotse and Makalu.",
    "After time at the base camp you return to Khare for the night. Crampons may be needed on the glacier, and your guide decides on the morning how far it is safe to go. Around five hours. Overnight in a lodge in Khare.",
  ],
};

export const KHARE_KOTHE: Stage = {
  key: "khare-kothe",
  title: T.trek(P.KHARE, P.KOTHE, 13, 6),
  stay: P.KOTHE,
  walkHours: 6,
  paras: [
    "A long, easy descent back down the Hinku valley, past Thangnak, the Charpate lake and the gompa under the rock, with the peaks behind you.",
    "The thicker air makes the walking easy, and the first trees and the warm forest of the lower valley feel very welcoming after the days at Khare.",
    "Stop at the Lungsumgba gompa under its great rock on the way down if you passed it quickly on the way up. The afternoon at Kothe is free to rest, wash and dry clothes in the sun, with the river beside the lodges.",
    "You reach <strong>Kothe (3,600 m)</strong> in the afternoon. Around six hours. Overnight in a lodge in Kothe.",
  ],
};

export const KOTHE_THULI: Stage = {
  key: "kothe-thuli-kharka",
  title: T.trek(P.KOTHE, P.THULI_KHARKA, 10, 6),
  stay: P.THULI_KHARKA,
  walkHours: 6,
  paras: [
    "A long, steep climb out of the Hinku valley through the rhododendron and fir forest back to the open slopes below the Zatrwa La.",
    "Take your time on the steep, rooty sections of the trail, and stop to look back for the last views up the Hinku to Mera Peak.",
    "The lodges at Thuli Kharka are simple but warm, and the evening view back to Mera Peak is fine. Have an early night, as tomorrow starts with the climb to the Zatrwa La.",
    "<strong>Thuli Kharka (4,300 m)</strong> is the pasture with a few lodges below the pass. Around six hours. Overnight in a lodge in Thuli Kharka.",
  ],
};

export const THULI_LUKLA: Stage = {
  key: "thuli-kharka-lukla",
  title: T.trek(P.THULI_KHARKA, P.LUKLA, 12, 6, [P.ZATRWA_LA]),
  stay: P.LUKLA,
  walkHours: 6,
  highPoint: P.ZATRWA_LA,
  paras: [
    "A short climb back to the <strong>Zatrwa La (4,610 m)</strong> for a last view over the Hinku and the peaks of the Khumbu, then the long, steep descent past Chutanga and through the forest to Lukla.",
    "The descent drops more than 1,700 m, so trekking poles help a great deal. The rocky gully below the pass can be icy in the morning.",
    "<strong>Lukla (2,860 m)</strong> is full of lodges, bakeries and trekkers. Your guide reconfirms tomorrow's flight, and in the evening there is a farewell party for the porters. Around six hours. Overnight in a lodge in Lukla.",
  ],
};

export const FLY_LUKLA_PAIYA: Stage = {
  key: "fly-lukla-paiya",
  title: T.flyTrek(P.KATHMANDU, P.LUKLA, P.PAIYA, 12, 5),
  stay: P.PAIYA,
  walkHours: 5,
  flight: { route: "Kathmandu–Lukla", usd: FARE.ktmLukla },
  paras: [
    "A very early start for the flight into the Khumbu — in spring and autumn usually from <strong>Manthali airport in Ramechhap</strong>, four to five hours' drive east of Kathmandu, with a pickup at around 1–2 a.m.",
    "From <strong>Lukla (2,860 m)</strong> you head south, away from the Everest trail, on the old route towards Jiri: down through the village of Surke and the forest of the Surke Khola, then up to Chutok.",
    "<strong>Paiya (2,730 m)</strong> is a small village of lodges on the trail, a gentle first stop that is lower than Lukla. Around five hours. Overnight in a lodge in Paiya.",
  ],
};

export const PAIYA_PANGKONGMA: Stage = {
  key: "paiya-pangkongma",
  title: T.trek(P.PAIYA, P.PANGKONGMA, 9, 6, [P.KARI_LA]),
  stay: P.PANGKONGMA,
  walkHours: 6,
  highPoint: P.KARI_LA,
  paras: [
    "You leave the Jiri trail and climb east to the <strong>Kari La (3,145 m)</strong>, a pass hung with prayer flags, with views back over the Dudh Koshi and ahead to the ridges of the Hinku.",
    "The descent leads through rhododendron and bamboo forest, past chortens and mani stones, to the Sherpa villages of the ridge east of the Dudh Koshi.",
    "Pangkongma's monastery is worth a visit in the afternoon.",
    "<strong>Pangkongma (2,850 m)</strong> is a Sherpa village with a monastery and potato fields on the ridge. Around six hours. Overnight in a lodge in Pangkongma.",
  ],
};

export const PANGKONGMA_RAMAILO: Stage = {
  key: "pangkongma-ramailo-danda",
  title: T.trek(P.PANGKONGMA, P.RAMAILO_DANDA, 9, 6),
  stay: P.RAMAILO_DANDA,
  walkHours: 6,
  paras: [
    "The trail climbs over the Pangkongma La, a low pass in the forest, and then traverses the ridges between the Dudh Koshi and the Hinku, through rhododendron and oak.",
    "This is very quiet country, with only a few Sherpa and Rai settlements, and the trail is used mainly by local people carrying goods between the valleys.",
    "<strong>Ramailo Danda (3,276 m)</strong> is a lodge on a ridge with a fine view of Mera Peak and the Hinku valley — its name means 'pleasant ridge'. Around six hours. Overnight in a lodge at Ramailo Danda.",
  ],
};

export const RAMAILO_CHHATRA: Stage = {
  key: "ramailo-danda-chhatra-khola",
  title: T.trek(P.RAMAILO_DANDA, P.CHHATRA_KHOLA, 8, 6),
  stay: P.CHHATRA_KHOLA,
  walkHours: 6,
  paras: [
    "You descend steeply into the forest of the lower Hinku, through bamboo, rhododendron and oak, crossing streams and climbing over spurs.",
    "This is one of the least-visited stretches of forest in the Everest region, rich in wildlife: red pandas, musk deer, Himalayan black bears and many birds. The trail is rough and can be slippery.",
    "Water is plentiful from the streams, and the crew treats it before use.",
    "<strong>Chhatra Khola (2,800 m)</strong> is a lodge in the forest beside the river, far from any village. Around six hours. Overnight in a lodge at Chhatra Khola.",
  ],
};

export const CHHATRA_KOTHE: Stage = {
  key: "chhatra-khola-kothe",
  title: T.trek(P.CHHATRA_KHOLA, P.KOTHE, 10, 6),
  stay: P.KOTHE,
  walkHours: 6,
  paras: [
    "You follow the Hinku Drangka upstream through the forest, gaining height steadily, with glimpses of the snow peaks of the upper valley through the trees.",
    "The valley narrows and the river grows louder as you climb, and the forest changes from bamboo and oak to fir and rhododendron.",
    "There are few other trekkers on this route, and the lodges at Kothe are often quiet until the groups coming over the Zatrwa La arrive.",
    "<strong>Kothe (3,600 m)</strong> is a small group of lodges on the floor of the Hinku valley, where the route from the Zatrwa La comes in. Around six hours. Overnight in a lodge in Kothe.",
  ],
};

// ---------------------------------------------------------------------------
// Over the Mera La into the Hongu, and the Amphu Lapcha
// ---------------------------------------------------------------------------

export const KHARE_KONGME: Stage = {
  key: "khare-kongme-dingma",
  title: T.trek(P.KHARE, P.KONGME_DINGMA, 9, 8, [P.MERA_LA]),
  stay: P.KONGME_DINGMA,
  walkHours: 8,
  highPoint: P.MERA_LA,
  paras: [
    "The crossing into the Hongu. You climb to the Mera Glacier and walk up it, roped together and in crampons, to the <strong>Mera La (5,415 m)</strong>, the broad snow pass between the Hinku and the Hongu.",
    "From the pass the view opens east into the wild upper Hongu, with <strong>Chamlang</strong>, Baruntse and Makalu ahead. The descent on the far side is steep and rocky, off the glacier and down to the valley floor.",
    "You camp at <strong>Kongme Dingma (4,850 m)</strong>, in the Hongu valley below the pass. There are no lodges from here on. Around eight hours. Overnight in camp.",
  ],
};

export const KONGME_SETO: Stage = {
  key: "kongme-dingma-seto-pokhari",
  title: T.trek(P.KONGME_DINGMA, P.SETO_POKHARI, 8, 5),
  stay: P.SETO_POKHARI,
  walkHours: 5,
  paras: [
    "You follow the Hongu north up its wide, empty valley, over moraine and grassy flats, with Chamlang's huge walls rising on the right and the peaks of the Mera group on the left.",
    "This is one of the most remote valleys in the Everest region, with no settlements at all, and you may see no one but your own crew all day.",
    "Water comes from the glacial streams and is treated by the crew.",
    "You camp at <strong>Seto Pokhari (5,035 m)</strong>, beside a pale glacial lake. Around five hours. Overnight in camp.",
  ],
};

export const SETO_PANCH: Stage = {
  key: "seto-pokhari-panch-pokhari",
  title: T.trek(P.SETO_POKHARI, P.PANCH_POKHARI_HONGU, 6, 5),
  stay: P.PANCH_POKHARI_HONGU,
  walkHours: 5,
  paras: [
    "The trail climbs gently over moraine into the upper Hongu basin, past glacial lakes and the snouts of the glaciers that pour off Chamlang and Baruntse.",
    "The basin opens into a great amphitheatre of ice and rock, with <strong>Baruntse (7,129 m)</strong>, Chamlang and the southern side of Ama Dablam around it.",
    "Walk slowly: the camp is above 5,000 m, and the air is very thin. Your guide checks everyone's oxygen saturation in the evening.",
    "You camp at <strong>Panch Pokhari (5,400 m)</strong>, beside the five lakes of the upper basin. Around five hours. Overnight in camp.",
  ],
};

export const PANCH_EXPLORE: Stage = {
  key: "panch-pokhari-explore",
  title: T.explore(P.PANCH_POKHARI_HONGU),
  stay: P.PANCH_POKHARI_HONGU,
  walkHours: 4,
  paras: [
    "A day in the upper Hongu basin, one of the most remote and spectacular places in the Himalaya. You walk around the five lakes and up the moraine towards the base camp of Baruntse.",
    "From the moraine the view takes in <strong>Baruntse</strong>, Chamlang, the Amphu Lapcha and the south face of Lhotse beyond the ridge. Few people ever see this basin, and the silence is complete.",
    "Carry a warm layer, as the wind in the basin can be cold.",
    "You return to camp in the early afternoon for rest and hot drinks. Overnight in camp at Panch Pokhari.",
  ],
};

export const PANCH_KONGME: Stage = {
  key: "panch-pokhari-kongme-dingma",
  title: T.trek(P.PANCH_POKHARI_HONGU, P.KONGME_DINGMA, 14, 6),
  stay: P.KONGME_DINGMA,
  walkHours: 6,
  paras: [
    "You turn back down the Hongu, past Seto Pokhari and over the moraine and grassy flats of the valley floor, with Chamlang on your left.",
    "The descent is easy and the views of the peaks are even better in this direction, with the Mera La and the Mera group ahead.",
    "At this height the thicker air on the descent makes a real difference, and most people sleep much better at Kongme Dingma than at the lakes. The crew uses the afternoon to dry the tents and prepare for the crossing of the Mera La.",
    "You camp again at <strong>Kongme Dingma (4,850 m)</strong>, below the Mera La. Around six hours. Overnight in camp.",
  ],
};

export const KONGME_KHARE: Stage = {
  key: "kongme-dingma-khare",
  title: T.trek(P.KONGME_DINGMA, P.KHARE, 9, 8, [P.MERA_LA]),
  stay: P.KHARE,
  walkHours: 8,
  highPoint: P.MERA_LA,
  paras: [
    "The crossing back to the Hinku. A steep, rocky climb from Kongme Dingma brings you onto the glacier and up to the <strong>Mera La (5,415 m)</strong>, roped together and in crampons.",
    "From the pass you look back over the Hongu to Chamlang and Makalu, and ahead over the Hinku. The descent down the Mera Glacier is gentle, with the lodges of Khare below.",
    "<strong>Khare (5,045 m)</strong> is the highest group of lodges in the Hinku, and a hot meal and a bed after the camps of the Hongu. Around eight hours. Overnight in a lodge in Khare.",
  ],
};

export const PANCH_AMPHU_BC: Stage = {
  key: "panch-pokhari-amphu-bc",
  title: T.trek(P.PANCH_POKHARI_HONGU, P.AMPHU_BC, 4, 4),
  stay: P.AMPHU_BC,
  walkHours: 4,
  paras: [
    "A short day across the moraine to the foot of the <strong>Amphu Lapcha</strong>, the pass between the Hongu and the Khumbu, whose icefall hangs above the camp.",
    "The afternoon is spent preparing for tomorrow: your guide and the crew check the route and fix ropes on the lower part of the climb, and everyone checks crampons, harness and helmet.",
    "The camp is cold and high, so rest as much as you can and drink plenty.",
    "<strong>Amphu Lapcha Base Camp (5,650 m)</strong> is a camp on the moraine at the foot of the pass. Around four hours. Overnight in camp.",
  ],
};

export const AMPHU_LAPCHA_DAY: Stage = {
  key: "amphu-lapcha",
  title: T.trek(P.AMPHU_BC, P.CHHUKUNG, 11, 9, [P.AMPHU_LAPCHA]),
  stay: P.CHHUKUNG,
  walkHours: 9,
  highPoint: P.AMPHU_LAPCHA,
  paras: [
    "The crux of the trek. You leave camp before dawn and climb the steep ice and snow of the <strong>Amphu Lapcha (5,845 m)</strong> on fixed ropes, roped together and in crampons, weaving between ice towers and crevasses.",
    "From the narrow crest the view opens north over the Imja valley to <strong>Lhotse</strong>, Island Peak and Ama Dablam, and back over the Hongu basin. The descent on the north side is very steep, and is made on fixed ropes or by lowering.",
    "Below the ice a long walk down the moraine of the Imja valley brings you to <strong>Chhukung (4,730 m)</strong> and its lodges. Around nine hours — a long and demanding day. Overnight in a lodge in Chhukung.",
  ],
};

// ---------------------------------------------------------------------------
// Rolwaling and the Tashi Lapcha
// ---------------------------------------------------------------------------

export const KTM_GONGAR: Stage = {
  key: "ktm-gongar",
  title: T.drive(P.KATHMANDU, P.GONGAR, 180, 8),
  stay: P.GONGAR,
  walkHours: 0,
  transport: "Private jeep from Kathmandu to Gongar",
  paras: [
    "A long day by jeep north-east out of the valley on the Araniko Highway, then over the hills past Charikot, the district town of Dolakha, and down into the gorge of the <strong>Tamakoshi</strong>.",
    "The road follows the river north past Singati and the hydropower works of the gorge, getting rougher as it goes. In all the drive takes seven to eight hours.",
    "Pack snacks for the drive.",
    "<strong>Gongar (1,440 m)</strong> is a roadside village where the Rolwaling Khola meets the Tamakoshi, at the start of the walk. Overnight in a lodge in Gongar.",
  ],
};

export const GONGAR_SIMIGAON: Stage = {
  key: "gongar-simigaon",
  title: T.trek(P.GONGAR, P.SIMIGAON, 7, 4),
  stay: P.SIMIGAON,
  walkHours: 4,
  paras: [
    "You cross the Tamakoshi and climb into the <strong>Rolwaling valley</strong>, one of the hidden valleys of Buddhist tradition, said to have been created by Guru Rinpoche.",
    "The trail climbs steeply up stone steps through terraced fields and forest to a shelf above the gorge, with the first view of the snow of <strong>Gaurishankar (7,134 m)</strong>, the sacred mountain of the valley.",
    "Simigaon's monastery is worth a short visit in the afternoon.",
    "<strong>Simigaon (2,000 m)</strong> is a Sherpa and Tamang village with a small monastery, facing Gaurishankar. Around four hours. Overnight in a lodge in Simigaon.",
  ],
};

export const SIMIGAON_DONGANG: Stage = {
  key: "simigaon-dongang",
  title: T.trek(P.SIMIGAON, P.DONGANG, 12, 6),
  stay: P.DONGANG,
  walkHours: 6,
  paras: [
    "You follow the Rolwaling Khola upstream through forest of rhododendron, oak and bamboo, climbing and dropping along the side of the gorge.",
    "There are no villages on this section, only a few herders' shelters and clearings in the forest. The forest is home to red pandas and Himalayan langurs, and the river is a torrent below.",
    "There are no shops on this section, so carry snacks and water from Simigaon.",
    "<strong>Dongang (2,790 m)</strong> is a clearing with a few simple lodges in the forest of the valley. Around six hours. Overnight in a lodge in Dongang.",
  ],
};

export const DONGANG_BEDING: Stage = {
  key: "dongang-beding",
  title: T.trek(P.DONGANG, P.BEDING, 10, 5),
  stay: P.BEDING,
  walkHours: 5,
  paras: [
    "The forest thins as you climb, and the valley opens into a wide glacial trough of pastures and boulders, with snow peaks on both sides.",
    "The trail passes mani walls and chortens as it nears the main village of the valley, and the views of the peaks of Rolwaling grow with every bend.",
    "Look for the Himalayan tahr on the cliffs above the trail.",
    "<strong>Beding (3,690 m)</strong> is the main Sherpa village of Rolwaling, with a monastery and a cave where Guru Rinpoche is said to have meditated. Around five hours. Overnight in a lodge in Beding.",
  ],
};

export const BEDING_ACCLIM: Stage = {
  key: "beding-acclim",
  title: T.acclim(P.BEDING),
  stay: P.BEDING,
  walkHours: 3,
  paras: [
    "A rest day in Beding to acclimatise. In the morning you climb to the cave of <strong>Guru Rinpoche</strong> on the hillside above the village, gaining a few hundred metres for the view up and down the valley, and then return to sleep.",
    "The monastery in Beding is worth a visit, and many of the village's men have worked as climbing Sherpas on Everest and the other high peaks — some will have stories to tell.",
    "The afternoon is free to rest and drink plenty. Your guide checks everyone's oxygen saturation in the evening. Overnight in a lodge in Beding.",
  ],
};

export const BEDING_NA: Stage = {
  key: "beding-na",
  title: T.trek(P.BEDING, P.NA, 7, 4),
  stay: P.NA,
  walkHours: 4,
  paras: [
    "A short day up the wide valley through yak pastures and past mani walls, with the peaks of Rolwaling — Chobutse, Kang Nachugo and the peaks of the Tibetan border — closing in around you.",
    "The valley opens into a broad meadow at its head, where the families of Beding bring their yaks in summer and grow potatoes in walled fields.",
    "Walk slowly and drink plenty: you gain about 500 m today.",
    "<strong>Na (4,180 m)</strong> is a summer yak village below Tsho Rolpa, with a few lodges. Around four hours. Overnight in a lodge in Na.",
  ],
};

export const TSHO_ROLPA_HIKE: Stage = {
  key: "tsho-rolpa-hike",
  title: T.hike(P.TSHO_ROLPA, P.NA),
  stay: P.NA,
  walkHours: 5,
  highPoint: P.TSHO_ROLPA,
  paras: [
    "A day to the glacial lake at the head of the valley. The trail climbs the moraine above Na to <strong>Tsho Rolpa (4,580 m)</strong>, one of the largest glacial lakes in Nepal, held behind a moraine dam at the snout of the Trakarding Glacier.",
    "The lake is a vivid grey-blue, ringed by glaciers and snow peaks, and its dam has been lowered by engineers to reduce the risk of a flood. The view up the Trakarding Glacier leads to the Tashi Lapcha.",
    "After time at the lake you return to Na for the night. Around five hours. Overnight in a lodge in Na.",
  ],
};

export const NA_DONGANG: Stage = {
  key: "na-dongang",
  title: T.trek(P.NA, P.DONGANG, 17, 7),
  stay: P.DONGANG,
  walkHours: 7,
  paras: [
    "A long descent down the Rolwaling valley, through the pastures to Beding and on into the forest, with the peaks behind you.",
    "The thicker air makes the walking easy, and there is time for a last tea in Beding and a look at the monastery on the way.",
    "Beding is a good place for a lunch stop and a last look at the monastery and the cave of Guru Rinpoche. Below the village the forest closes in again, and the walking is easy on the well-made trail along the river.",
    "You reach <strong>Dongang (2,790 m)</strong> in the afternoon. Around seven hours. Overnight in a lodge in Dongang.",
  ],
};

export const DONGANG_GONGAR: Stage = {
  key: "dongang-gongar",
  title: T.trek(P.DONGANG, P.GONGAR, 19, 7),
  stay: P.GONGAR,
  walkHours: 7,
  paras: [
    "You walk down the gorge of the Rolwaling Khola through the forest to Simigaon, for a last view of Gaurishankar, and then down the steep stone steps to the Tamakoshi.",
    "The descent is long and hard on the knees, and the air grows warm and humid as you drop into the terraced fields of the lower valley.",
    "Trekking poles are a great help on the steps below Simigaon.",
    "Back in <strong>Gongar (1,440 m)</strong> there is a farewell party for the porters and crew. Around seven hours. Overnight in a lodge in Gongar.",
  ],
};

export const GONGAR_KTM: Stage = {
  key: "gongar-ktm",
  title: T.drive(P.GONGAR, P.KATHMANDU, 180, 8),
  stay: P.KATHMANDU,
  walkHours: 0,
  transport: "Private jeep from Gongar to Kathmandu",
  paras: [
    "A long day back to the capital by jeep, down the Tamakoshi gorge past Singati, up to Charikot and west along the Araniko Highway into the Kathmandu Valley.",
    "There are stops for tea and lunch on the way, and the drive takes seven to eight hours, depending on the state of the road in the gorge.",
    FAREWELL,
  ],
};

export const NA_TRAKARDING: Stage = {
  key: "na-trakarding-camp",
  title: T.trek(P.NA, P.TRAKARDING_CAMP, 8, 6),
  stay: P.TRAKARDING_CAMP,
  walkHours: 6,
  paras: [
    "You climb the moraine above Na to <strong>Tsho Rolpa (4,580 m)</strong> and follow its northern shore on a rough trail of boulders, with the glaciers and snow peaks of the head of the valley ahead.",
    "Beyond the lake the lodges end and the crew carries everything: tents, food, fuel and ropes. The trail continues over the moraine at the foot of the Trakarding Glacier.",
    "Take your time on the boulders along the shore.",
    "You camp at <strong>Trakarding Glacier Camp (4,800 m)</strong>, on the moraine at the head of the lake. Around six hours. Overnight in camp.",
  ],
};

export const TRAKARDING_NGOLE: Stage = {
  key: "trakarding-ngole",
  title: T.trek(P.TRAKARDING_CAMP, P.NGOLE, 8, 6),
  stay: P.NGOLE,
  walkHours: 6,
  paras: [
    "A hard day on the glacier. The route follows the <strong>Trakarding Glacier</strong> and then climbs a steep rock band to the Drolambau Glacier above it, on loose ground where the crew may fix a rope.",
    "The glacier is crevassed in places, and your guide picks the route and keeps the group roped where needed. The scenery is wild and grand, with icefalls pouring off the peaks on both sides.",
    "Take your time on the loose ground.",
    "You camp at <strong>Ngole (4,940 m)</strong>, on rock and ice on the Drolambau Glacier. Around six hours. Overnight in camp.",
  ],
};

export const NGOLE_HC: Stage = {
  key: "ngole-tashi-lapcha-hc",
  title: T.trek(P.NGOLE, P.TASHI_LAPCHA_HC, 3, 4),
  stay: P.TASHI_LAPCHA_HC,
  walkHours: 4,
  paras: [
    "A short but steep climb across the upper Drolambau Glacier to the high camp below the pass, roped together and in crampons.",
    "The day is kept short so that you are rested for the crossing. In the afternoon your guide checks the route and the kit, and briefs the group on the descent into the Khumbu.",
    "The camp is cold and exposed, so have warm layers ready.",
    "<strong>Tashi Lapcha High Camp (5,150 m)</strong> is a camp on a rock ledge above the glacier, with views of the peaks of the Rolwaling. Around four hours. Overnight in camp.",
  ],
};

export const TASHI_LAPCHA_DAY: Stage = {
  key: "tashi-lapcha",
  title: T.trek(P.TASHI_LAPCHA_HC, P.THENGBO, 8, 8, [P.TASHI_LAPCHA]),
  stay: P.THENGBO,
  walkHours: 8,
  highPoint: P.TASHI_LAPCHA,
  paras: [
    "The crossing into the Khumbu. You leave camp at dawn and climb the glacier to the <strong>Tashi Lapcha (5,755 m)</strong>, roped together, with a short steep section near the top where the crew fixes a line.",
    "From the pass the view opens east into the Khumbu, with the peaks of the Thame valley below and Everest's neighbours on the skyline. The descent on the far side is steep and exposed to rockfall, and is made on fixed ropes in places.",
    "Below the pass the trail drops to the yak pastures of <strong>Thengbo (4,340 m)</strong>, with a lodge. Around eight hours. Overnight in a lodge in Thengbo.",
  ],
};

export const THENGBO_THAME: Stage = {
  key: "thengbo-thame",
  title: T.trek(P.THENGBO, P.THAME, 7, 4),
  stay: P.THAME,
  walkHours: 4,
  paras: [
    "An easy walk down the valley of the Thame Khola through yak pastures, with Kongde Ri and the peaks of the Thame valley above you.",
    "You reach the first Sherpa villages of the Khumbu, with their stone houses, potato fields and prayer flags — a gentle return to the world after the glaciers.",
    "In the afternoon visit the old monastery above the village, built into the cliff.",
    "<strong>Thame (3,820 m)</strong> is a Sherpa village with an old monastery built into the hillside, and the home village of many famous climbers. Around four hours. Overnight in a lodge in Thame.",
  ],
};

// ---------------------------------------------------------------------------
// The Numbur Cheese Circuit
// ---------------------------------------------------------------------------

export const KTM_SHIVALAYA: Stage = {
  key: "ktm-shivalaya",
  title: T.drive(P.KATHMANDU, P.SHIVALAYA, 190, 8),
  stay: P.SHIVALAYA,
  walkHours: 0,
  transport: "Private jeep from Kathmandu to Shivalaya",
  paras: [
    "A long day by jeep east out of the Kathmandu Valley on the Araniko Highway, then over the hills past Charikot and Jiri, the old starting point for Everest expeditions.",
    "Beyond Jiri the road drops into the valley of the <strong>Khimti Khola</strong>. In all the drive takes seven to eight hours.",
    "The jeep stops for tea and lunch on the way.",
    "<strong>Shivalaya (1,790 m)</strong> is a village on the Khimti Khola, on the old trail from Jiri to the Everest region, with a few lodges. Overnight in a lodge in Shivalaya.",
  ],
};

export const SHIVALAYA_KHAHARE: Stage = {
  key: "shivalaya-khahare",
  title: T.trek(P.SHIVALAYA, P.KHAHARE, 9, 4),
  stay: P.KHAHARE,
  walkHours: 4,
  paras: [
    "You leave the old Everest trail and head north up the valley of the Khimti Khola, through terraced fields and small Sherpa and Tamang villages.",
    "This is the start of the Numbur Cheese Circuit, a trail opened in the 2010s to link the yak-cheese pastures of the Numbur Himal with the villages below. Few trekkers walk it.",
    "The homestay family usually cooks a meal of local food, often with yak cheese from the pastures above.",
    "<strong>Khahare (2,160 m)</strong> is a Sherpa farming hamlet at the foot of the Numbur valley, with a community homestay. Around four hours. Overnight in a homestay in Khahare.",
  ],
};

export const KHAHARE_PANIPAKHA: Stage = {
  key: "khahare-panipakha",
  title: T.trek(P.KHAHARE, P.PANIPAKHA, 8, 6),
  stay: P.PANIPAKHA,
  walkHours: 6,
  paras: [
    "A steep climb of almost a thousand metres through forest of oak, rhododendron and fir, with the valley falling away below and the first views of the snow peaks of Numbur ahead.",
    "The forest is rich in birds, and in spring the rhododendron flowers in every shade of red and pink. From here on there are only herders' shelters, and the crew carries the camping equipment.",
    "Fill your bottles at the last stream before the clearing.",
    "You camp at <strong>Panipakha (3,105 m)</strong>, a herders' clearing in the forest. Around six hours. Overnight in camp.",
  ],
};

export const PANIPAKHA_TARE: Stage = {
  key: "panipakha-tare-kharka",
  title: T.trek(P.PANIPAKHA, P.TARE_KHARKA, 12, 6),
  stay: P.TARE_KHARKA,
  walkHours: 6,
  paras: [
    "A long climb out of the forest onto the open pastures of the Numbur, past the small sacred lakes of <strong>Panch Pokhari</strong> and herders' huts where yak cheese is made in summer.",
    "The views open up as you climb, to <strong>Numbur Himal (6,959 m)</strong> — known locally as Shorong Yul Lha, the god of the Solu — Karyolung and the peaks of Rolwaling.",
    "You camp at <strong>Tare Kharka (4,140 m)</strong>, a summer pasture below the glaciers of Numbur. You gain more than a thousand metres today, so walk slowly. Around six hours. Overnight in camp.",
  ],
};

export const TARE_NGEJU: Stage = {
  key: "tare-kharka-ngeju-kharka",
  title: T.trek(P.TARE_KHARKA, P.NGEJU_KHARKA, 5, 4),
  stay: P.NGEJU_KHARKA,
  walkHours: 4,
  paras: [
    "A short day across the high pastures to the highest of the Numbur kharkas, keeping the gain small to help your acclimatisation.",
    "In summer and early autumn the herders are still here with their yaks and naks, and your guide may arrange a visit to a cheese hut to see the yak cheese being made — a tradition started with Swiss help in the 1950s.",
    "Drink plenty and rest.",
    "You camp at <strong>Ngeju Kharka (4,325 m)</strong>, beneath the Gyajo La and the peaks of Numbur and Karyolung. Around four hours. Overnight in camp.",
  ],
};

export const GYAJO_HIKE: Stage = {
  key: "gyajo-la-hike",
  title: T.hike(P.GYAJO_LA, P.NGEJU_KHARKA),
  stay: P.NGEJU_KHARKA,
  walkHours: 6,
  highPoint: P.GYAJO_LA,
  paras: [
    "The high point of the circuit. You climb from Ngeju Kharka over grass and scree to the <strong>Gyajo La (4,880 m)</strong>, a pass on the ridge of the Numbur range.",
    "From the pass the view takes in Numbur, Karyolung, the peaks of Rolwaling — Gaurishankar and Melungtse — and, on a clear day, Everest and the peaks of the Khumbu to the east.",
    "Carry a warm layer and plenty of water, as the pass is exposed and there are no streams on the upper part of the climb.",
    "You return to camp the same way in the afternoon. Around six hours. Overnight in camp at Ngeju Kharka.",
  ],
};

export const NGEJU_PANIPAKHA: Stage = {
  key: "ngeju-kharka-panipakha",
  title: T.trek(P.NGEJU_KHARKA, P.PANIPAKHA, 16, 7),
  stay: P.PANIPAKHA,
  walkHours: 7,
  paras: [
    "A long descent off the high pastures, past Tare Kharka and the lakes of Panch Pokhari and down into the forest.",
    "The views of Numbur and the peaks of Rolwaling stay with you for most of the morning, and the forest is full of birdsong in the afternoon.",
    "If the herders are still at Tare Kharka, you may be able to buy some of their yak cheese on the way. The descent through the forest is long, so take your time and use trekking poles on the steep sections below the pastures.",
    "You camp again at <strong>Panipakha (3,105 m)</strong>. Around seven hours. Overnight in camp.",
  ],
};

export const PANIPAKHA_THODUNG: Stage = {
  key: "panipakha-thodung",
  title: T.trek(P.PANIPAKHA, P.THODUNG, 11, 6),
  stay: P.THODUNG,
  walkHours: 6,
  paras: [
    "A day along the forested ridges south of the Numbur valley, through rhododendron and oak, to the ridge of Thodung above the Khimti Khola.",
    "<strong>Thodung (3,090 m)</strong> is home to a monastery and to Nepal's first cheese factory, set up with Swiss help in 1953, which still makes yak cheese today.",
    "The forest is rich in birds, and in spring the rhododendron flowers along the ridge.",
    "In the late afternoon there is time to visit the factory and the monastery, and to look across to the peaks of Numbur. Around six hours. Overnight in the guesthouse at Thodung.",
  ],
};

export const THODUNG_SHIVALAYA: Stage = {
  key: "thodung-shivalaya",
  title: T.trek(P.THODUNG, P.SHIVALAYA, 6, 3),
  stay: P.SHIVALAYA,
  walkHours: 3,
  paras: [
    "A steep descent of more than 1,300 m through forest and terraced fields to the Khimti Khola, with views back up to the ridges you have walked.",
    "The trail passes through small Sherpa villages, and the air grows warm as you drop into the valley.",
    "The trail drops through oak and rhododendron forest and then terraced fields of millet and maize, past small farms where families grow potatoes and keep a few cows. Trekking poles help a great deal on the steep descent into the Khimti valley.",
    "Back in <strong>Shivalaya (1,790 m)</strong> there is a farewell party for the porters and crew. Around three hours. Overnight in a lodge in Shivalaya.",
  ],
};

export const SHIVALAYA_KTM: Stage = {
  key: "shivalaya-ktm",
  title: T.drive(P.SHIVALAYA, P.KATHMANDU, 190, 8),
  stay: P.KATHMANDU,
  walkHours: 0,
  transport: "Private jeep from Shivalaya to Kathmandu",
  paras: [
    "A long day back to the capital by jeep, up from the Khimti Khola past Jiri and Charikot, and west along the Araniko Highway into the Kathmandu Valley.",
    "There are stops for tea and lunch on the way, and the drive takes seven to eight hours.",
    "Look out for the old trail from Jiri as the jeep climbs the ridge.",
    FAREWELL,
  ],
};
