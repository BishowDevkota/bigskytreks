import { A, FAREWELL, FARE, retitle, T, type Stage } from "./common";
import * as P from "./places";

/**
 * Days for the Annapurna, Mustang and Dhaulagiri routes, and for Lapchi in
 * Dolakha. Where an Annapurna-page day already describes the same walk (the
 * Marsyangdi, Manang and the Nar Phu valley) its description is reused word for
 * word under a title in this site's format.
 */

// ---------------------------------------------------------------------------
// Into the Myagdi valley: the Dhaulagiri Circuit and Gurja
// ---------------------------------------------------------------------------

export const POKHARA_DARBANG: Stage = {
  key: "pokhara-darbang",
  title: T.drive(P.POKHARA, P.DARBANG, 110, 5),
  stay: P.DARBANG,
  walkHours: 0,
  transport: "Private jeep from Pokhara to Darbang",
  paras: [
    "You leave Pokhara after breakfast and drive west over the hills to <strong>Beni</strong>, the bazaar town where the Myagdi Khola meets the Kali Gandaki, then turn north up the Myagdi valley on a rough and narrow road.",
    "The valley closes in quickly: terraced rice fields give way to steep forest, Magar villages cling to the slopes, and waterfalls spill onto the road after rain. It takes four to five hours to reach <strong>Darbang (1,180 m)</strong>, a roadside bazaar of tin-roofed shops and lodges on the river.",
    "This is the last place on the route with a road, a phone shop and a proper bazaar, so it is the place to buy any last snacks. Your guide checks the porter loads in the evening. Overnight in a lodge in Darbang.",
  ],
};

export const DARBANG_MURI: Stage = {
  key: "darbang-muri",
  title: T.trek(P.DARBANG, P.MURI, 14, 7),
  stay: P.MURI,
  walkHours: 7,
  paras: [
    "The first walking day follows the Myagdi Khola upstream through working farmland: millet and maize terraces, buffalo tethered under the eaves of slate-roofed houses and children walking to school along the trail.",
    "You cross side streams on suspension bridges and climb back onto the shoulder each time, passing <strong>Sibang</strong> and <strong>Phalai Gaon</strong>, so the day has more up and down than its modest height gain suggests. The forest changes from banana and bamboo to pine as you climb.",
    "<strong>Muri (1,850 m)</strong> is a large Magar village on a shelf above the river, where the snow of <strong>Dhaulagiri</strong> appears for the first time at the head of the valley. Around seven hours. Overnight in a homestay in Muri.",
  ],
};

export const MURI_BOGHARA: Stage = {
  key: "muri-boghara",
  title: T.trek(P.MURI, P.BOGHARA, 13, 7),
  stay: P.BOGHARA,
  walkHours: 7,
  paras: [
    "From Muri the trail drops to the river and crosses to the west bank, then climbs and contours through terraced fields and patches of forest high above the Myagdi Khola.",
    "The valley becomes a gorge as the day goes on, with the trail cut into the hillside in places and long views up to the snow. The last villages of the valley are small and spread out, and the people here see few trekkers in a season.",
    "<strong>Boghara (2,080 m)</strong> is built on a ledge high above the river and is the last sizeable settlement on the route. Around seven hours of steady walking. Overnight in a homestay in Boghara.",
  ],
};

export const BOGHARA_DOBANG: Stage = {
  key: "boghara-dobang",
  title: T.trek(P.BOGHARA, P.DOBANG, 10, 6),
  stay: P.DOBANG,
  walkHours: 6,
  paras: [
    "Beyond Boghara the villages end and the trail enters the forest of the upper Myagdi gorge: oak, maple and rhododendron draped in moss, with the river thundering far below.",
    "The path climbs and drops over spurs and landslide scars, passing the herders' clearing at <strong>Lipshe</strong> and the meadow of <strong>Lapche Kharka</strong>. Your guide keeps the group together on the narrow sections, which can be slippery after rain.",
    "<strong>Dobang (2,520 m)</strong> is a small clearing in the forest with a simple shelter and space for tents — the last place below the glacier with any kind of building. Around six hours. Overnight in Dobang.",
  ],
};

export const DOBANG_SALLAGHARI: Stage = {
  key: "dobang-sallaghari",
  title: T.trek(P.DOBANG, P.SALLAGHARI, 8, 5),
  stay: P.SALLAGHARI,
  walkHours: 5,
  paras: [
    "The trail crosses the Myagdi Khola on a wooden bridge above Dobang and climbs through dense forest along the west bank, with the river now a torrent of glacial meltwater.",
    "As you gain height the fir and rhododendron give way to pine and birch, and the first ice of <strong>Dhaulagiri I (8,167 m)</strong> and the peaks around it appears above the trees. The walking is steep in places but the day is short.",
    "<strong>Sallaghari (3,110 m)</strong> — the name means 'pine forest' — is a camp among the pines, where the crew pitches the tents for the first of the camping nights. Around five hours. Overnight in camp at Sallaghari.",
  ],
};

export const SALLAGHARI_ITALIAN: Stage = {
  key: "sallaghari-italian",
  title: T.trek(P.SALLAGHARI, P.ITALIAN_BC, 5, 4),
  stay: P.ITALIAN_BC,
  walkHours: 4,
  paras: [
    "A short climb out of the trees onto the moraine at the snout of the <strong>Chhonbardan Glacier</strong>, where the valley opens and the scale of the mountains becomes clear.",
    "The trail picks a way through boulders and grass beside the ice, with the west face of <strong>Dhaulagiri I</strong> rising almost 4,500 m above you and <strong>Tukuche Peak</strong> and the Dhaulagiri II–V group closing the head of the valley.",
    "<strong>Italian Base Camp (3,660 m)</strong> is a grassy meadow on the moraine, named after the Italian expedition that camped here in the 1970s. You arrive by lunchtime, with the afternoon to rest and drink plenty. Overnight in camp.",
  ],
};

export const ITALIAN_ACCLIM: Stage = {
  key: "italian-acclim",
  title: T.acclim(P.ITALIAN_BC),
  stay: P.ITALIAN_BC,
  walkHours: 3,
  paras: [
    "A rest day before the glacier, and one of the most important on the trek: everything above here is on the ice or the moraine, with no easy way down.",
    "In the morning you climb the slopes above camp for two or three hours, gaining a few hundred metres for the view up the Chhonbardan Glacier to Dhaulagiri Base Camp, then come back down to sleep. Your guide uses the day to check everyone's oxygen saturation and kit — crampons, gaiters and the warm layers you will need from tomorrow.",
    "The afternoon is for rest, food and fluids, and for washing anything that will dry in the sun. Overnight in camp at Italian Base Camp.",
  ],
};

export const ITALIAN_GLACIER: Stage = {
  key: "italian-glacier",
  title: T.trek(P.ITALIAN_BC, P.GLACIER_CAMP, 6, 6),
  stay: P.GLACIER_CAMP,
  walkHours: 6,
  paras: [
    "The day you go onto the glacier. The trail descends steeply from the moraine to the ice — there is a short section with a fixed rope — and then works up the <strong>Chhonbardan Glacier</strong> itself, on rubble-covered ice and along its lateral moraine.",
    "This is the section where rockfall from the walls above is the main hazard, so your guide sets an even pace and keeps the group moving through the narrow parts early in the day. The huge west face of Dhaulagiri hangs directly overhead.",
    "<strong>Glacier Camp (4,200 m)</strong>, sometimes called Japanese Camp, is a flat patch of moraine in the middle of the ice. Around six hours. Overnight in camp on the glacier.",
  ],
};

export const GLACIER_DBC: Stage = {
  key: "glacier-dbc",
  title: T.trek(P.GLACIER_CAMP, P.DHAULAGIRI_BC, 6, 5),
  stay: P.DHAULAGIRI_BC,
  walkHours: 5,
  paras: [
    "A steady climb up the glacier, weaving between crevasses and ice pinnacles on the route the crew has followed for years. The air thins noticeably and the pace drops.",
    "As the valley turns north you see the great icefall of Dhaulagiri's north-east face pouring down to the glacier, and on clear mornings you hear avalanches breaking off it long before you see them.",
    "<strong>Dhaulagiri Base Camp (4,740 m)</strong> sits on the moraine at the bend of the glacier, facing the icefall and the peaks of the Dhaulagiri range. Around five hours. Expect a cold night — well below freezing. Overnight in camp at Dhaulagiri Base Camp.",
  ],
};

export const DBC_ACCLIM: Stage = {
  key: "dbc-acclim",
  title: T.acclim(P.DHAULAGIRI_BC),
  stay: P.DHAULAGIRI_BC,
  walkHours: 3,
  paras: [
    "A second night at base camp to prepare for the French Pass. The rule is the same as everywhere on this trek: climb high, sleep low.",
    "In the morning you walk up the moraine towards the pass for two or three hours, gaining a few hundred metres with the icefall beside you, and return to camp for lunch. Your guide looks at the condition of the snow on the approach and shows everyone how to fit and walk in crampons, in case they are needed tomorrow.",
    "The afternoon is spent resting, eating and drinking, and packing so that tomorrow's early start is quick. This is also a reserve day: if anyone is struggling with the altitude, the group can wait here another night. Overnight in camp.",
  ],
};

export const FRENCH_PASS_DAY: Stage = {
  key: "french-pass",
  title: T.trek(P.DHAULAGIRI_BC, P.HIDDEN_VALLEY, 9, 7, [P.FRENCH_PASS]),
  stay: P.HIDDEN_VALLEY,
  walkHours: 7,
  highPoint: P.FRENCH_PASS,
  paras: [
    "The big day of the circuit. You leave base camp at first light and climb the moraine and snow slopes north to the pass, gaining more than 600 m in the thin air.",
    "From the <strong>French Pass (5,360 m)</strong>, hung with prayer flags, the view takes in the whole north side of <strong>Dhaulagiri I</strong>, Tukuche Peak, Sita Chuchura and, across the basin ahead, the peaks of the Hidden Valley. It is one of the great viewpoints of the Nepal Himalaya.",
    "The descent is gentle by comparison: an hour or two down into <strong>Hidden Valley (5,050 m)</strong>, a high, empty basin of gravel and snow with no permanent settlement in it. Around seven hours. This is the highest and coldest camp of the trek. Overnight in camp in Hidden Valley.",
  ],
};

export const DHAMPUS_PASS_DAY: Stage = {
  key: "dhampus-pass",
  title: T.trek(P.HIDDEN_VALLEY, P.YAK_KHARKA_DH, 11, 7, [P.DHAMPUS_PASS]),
  stay: P.YAK_KHARKA_DH,
  walkHours: 7,
  highPoint: P.DHAMPUS_PASS,
  paras: [
    "The second pass, and the way out. You cross Hidden Valley and climb gradually to the <strong>Dhampus Pass (5,240 m)</strong>, also called Thapa Pass, where the Kali Gandaki valley and the peaks of Mustang open up to the east.",
    "The long descent traverses steep slopes that can hold snow and ice well into spring, so your guide may fix a rope on the exposed section. Below the snow line the ground turns to grass and juniper, and the views stretch across to <strong>Nilgiri</strong> and the Annapurnas.",
    "You camp at <strong>Yak Kharka (3,680 m)</strong>, a summer pasture high above Marpha — the first night back below the snow in a week. Around seven hours. Overnight in camp at Yak Kharka.",
  ],
};

export const YAK_KHARKA_JOMSOM: Stage = {
  key: "yak-kharka-jomsom",
  title: T.trek(P.YAK_KHARKA_DH, P.JOMSOM, 12, 5, [P.MARPHA]),
  stay: P.JOMSOM,
  walkHours: 5,
  paras: [
    "A steep descent of a thousand metres through juniper and pine to the floor of the <strong>Kali Gandaki</strong>, the deepest gorge on earth, with Nilgiri and Tukuche Peak towering above.",
    "You reach <strong>Marpha (2,670 m)</strong>, the whitewashed Thakali village famous for its apples and apple brandy, in time for lunch — and for the first apple pie in two weeks. The lanes, monastery and stone-paved streets are worth an hour.",
    "In the afternoon you follow the wide riverbed north for an hour and a half to <strong>Jomsom (2,720 m)</strong>, Mustang's district headquarters, with hot showers and a real bed. Around five hours. Overnight in a lodge in Jomsom.",
  ],
};

export const DARBANG_LULANG: Stage = {
  key: "darbang-lulang",
  title: T.trek(P.DARBANG, P.LULANG, 12, 6),
  stay: P.LULANG,
  walkHours: 6,
  paras: [
    "You leave the Dhaulagiri trail at Darbang and head west into the side valley that leads to Gurja. The trail climbs through terraced fields and Magar villages, crossing streams on suspension bridges, with long views back down the Myagdi valley.",
    "This is country that sees very few foreign trekkers. Expect curious children, invitations to stop for tea and buffalo milk, and the slow pace of a valley where the road is new and the old trails are still in daily use.",
    "<strong>Lulang (2,460 m)</strong> is a village of slate-roofed houses on a steep hillside, where families have opened their homes as homestays. Around six hours. Overnight in a homestay in Lulang.",
  ],
};

export const LULANG_GURJA: Stage = {
  key: "lulang-gurja",
  title: T.trek(P.LULANG, P.GURJA_KHANI, 14, 8, [P.GURJA_PASS]),
  stay: P.GURJA_KHANI,
  walkHours: 8,
  highPoint: P.GURJA_PASS,
  paras: [
    "The longest day of the trek. The trail climbs steeply above Lulang through rhododendron and oak forest to the ridge, then on through high pastures to the <strong>Gurja Pass (3,250 m)</strong>.",
    "From the pass the view opens north to the snow of <strong>Gurja Himal (7,193 m)</strong>, <strong>Dhaulagiri</strong> and Churen Himal — an unusual angle on the range, from the south-west. Then comes the long descent through forest to the valley floor.",
    "<strong>Gurja Khani (2,620 m)</strong> is a Chhantyal village of stone and slate houses packed onto a terrace beneath the glaciers. The Chhantyal are a small community with their own language, once known as miners of the copper in these hills. Around eight hours. Overnight in a homestay in Gurja Khani.",
  ],
};

export const GURJA_VIEWPOINT_DAY: Stage = {
  key: "gurja-viewpoint",
  title: T.hike(P.GURJA_VIEWPOINT, P.GURJA_KHANI),
  stay: P.GURJA_KHANI,
  walkHours: 6,
  highPoint: P.GURJA_VIEWPOINT,
  paras: [
    "A day out to the foot of the mountain. You follow the herders' trail north from the village up the valley towards Gurja Himal, through birch and rhododendron and then onto open grazing ground.",
    "The walk ends at a viewpoint on the moraine below the glaciers (around 3,560 m), facing the south face of <strong>Gurja Himal (7,193 m)</strong> and the western peaks of the Dhaulagiri range. Lunch is a picnic in front of the ice before you return the same way.",
    "Back in Gurja Khani there is time to walk through the village, see the old mill and the gompa, and spend the evening by the fire with your host family. Around six hours in all. Overnight in a homestay in Gurja Khani.",
  ],
};

export const GURJA_LULANG: Stage = {
  key: "gurja-lulang",
  title: T.trek(P.GURJA_KHANI, P.LULANG, 14, 7, [P.GURJA_PASS]),
  stay: P.LULANG,
  walkHours: 7,
  highPoint: P.GURJA_PASS,
  paras: [
    "You retrace the route over the pass, which looks completely different with the morning light behind the mountains.",
    "The climb from Gurja Khani to the <strong>Gurja Pass (3,250 m)</strong> is steep but steady, through forest busy with birds, and from the top you have a last long look at Gurja Himal and Dhaulagiri before the trail drops back into the forest on the far side.",
    "The descent to <strong>Lulang (2,460 m)</strong> is long and hard on the knees — trekking poles help. You arrive in the late afternoon for a second night with the same host families. Around seven hours. Overnight in a homestay in Lulang.",
  ],
};

export const LULANG_DARBANG: Stage = {
  key: "lulang-darbang",
  title: T.trek(P.LULANG, P.DARBANG, 12, 5),
  stay: P.DARBANG,
  walkHours: 5,
  paras: [
    "An easy last day, mostly downhill, back through the terraced fields and villages of the valley to the Myagdi Khola.",
    "The morning is a good time to see village life: water being carried, buffalo being taken to graze and the day's grain being pounded. Your guide knows the families along the way, so expect a few stops for tea.",
    "Look out for the water-powered mills beside the streams, where families still grind their maize and millet by hand.",
    "You reach <strong>Darbang (1,180 m)</strong> by early afternoon, with time for a wash and a cold drink in the bazaar. Around five hours. Overnight in a lodge in Darbang.",
  ],
};

export const DARBANG_POKHARA: Stage = {
  key: "darbang-pokhara",
  title: T.drive(P.DARBANG, P.POKHARA, 110, 5),
  stay: P.POKHARA,
  walkHours: 0,
  transport: "Private jeep from Darbang to Pokhara",
  paras: [
    "The jeep leaves Darbang in the morning and follows the rough road down the Myagdi valley to <strong>Beni</strong>, where the river meets the Kali Gandaki, then climbs over the hills back to the lakes.",
    "The drive takes four to five hours, with a tea stop in Beni. The change from the hill villages to Pokhara's busy lakeside is abrupt.",
    "Back in <strong>Pokhara (822 m)</strong> you have the afternoon by Phewa Lake — a hot shower, a lakeside café and perhaps a boat out to the Tal Barahi temple. Overnight in a hotel in Pokhara.",
  ],
};

// ---------------------------------------------------------------------------
// The Marsyangdi, Manang, Tilicho Lake and the Mesokanto La
// ---------------------------------------------------------------------------

export const KTM_BESISAHAR: Stage = {
  key: "ktm-besisahar",
  title: T.drive(P.KATHMANDU, P.BESISAHAR, 175, 6),
  stay: P.BESISAHAR,
  walkHours: 0,
  transport: "Private vehicle from Kathmandu to Besisahar",
  paras: [
    "An early start from your hotel in Kathmandu with your guide and porters, the permits already in hand. The road leaves the valley on the <strong>Prithvi Highway</strong> and follows the Trishuli River west, past rafting beaches and roadside fish stalls, to Mugling and Dumre.",
    "From Dumre it turns north up the <strong>Marsyangdi</strong> valley through rice terraces and banana groves to <strong>Besisahar (760 m)</strong>, the district town of Lamjung and the traditional start of the Annapurna Circuit. The drive takes six to seven hours.",
    "The evening is free to walk through the bazaar and repack for the trail. Overnight in a hotel in Besisahar.",
  ],
};

export const BESISAHAR_CHAME = retitle(A.besChame, "besisahar-chame", T.drive(P.BESISAHAR, P.CHAME, 65, 7));
export const CHAME_PISANG = retitle(A.chamePisang, "chame-pisang", T.trek(P.CHAME, P.UPPER_PISANG, 14, 6));
export const PISANG_MANANG = retitle(A.pisangManang, "pisang-manang", T.trek(P.UPPER_PISANG, P.MANANG, 17, 7, [P.NGAWAL]));
export const MANANG_ACCLIM = retitle(A.manangAcc, "manang-acclim", T.acclim(P.MANANG));
export const MANANG_SHREE_KHARKA = retitle(A.manangShreeKharka, "manang-shree-kharka", T.trek(P.MANANG, P.SHREE_KHARKA, 10, 5));
export const SHREE_KHARKA_TILICHO_BC = retitle(A.shreeKharkaBC, "shree-kharka-tilicho-bc", T.trek(P.SHREE_KHARKA, P.TILICHO_BC, 6, 3));

export const TILICHO_BC_LAKE_CAMP: Stage = {
  key: "tilicho-bc-lake-camp",
  title: T.trek(P.TILICHO_BC, P.TILICHO_LAKE_CAMP, 6, 4),
  stay: P.TILICHO_LAKE_CAMP,
  walkHours: 4,
  paras: [
    "You leave base camp by headlamp and climb the long series of switchbacks up the moraine, gaining almost 800 m in three to four hours in the thin air, with Tilicho Peak's ice cliffs above you.",
    "The trail tops out on the shore of <strong>Tilicho Lake (4,919 m)</strong>, often called the highest lake of its size in the world: a vast sheet of turquoise water held beneath the glaciers of <strong>Tilicho Peak (7,134 m)</strong> and the Grande Barrière ridge. Most visitors turn back here; you stay.",
    "The crew pitches camp on the eastern shore at <strong>Tilicho Lake Camp (4,920 m)</strong>, and in the afternoon you have the lake almost to yourselves, as the day visitors go back down. It is a very cold night — keep water bottles inside the sleeping bag. Overnight in camp.",
  ],
};

export const MESOKANTO_LA_DAY: Stage = {
  key: "mesokanto-la",
  title: T.trek(P.TILICHO_LAKE_CAMP, P.MESOKANTO_PHEDI, 13, 8, [P.MESOKANTO_LA]),
  stay: P.MESOKANTO_PHEDI,
  walkHours: 8,
  highPoint: P.MESOKANTO_LA,
  paras: [
    "The crossing to Mustang. You follow the northern shore of Tilicho Lake on a faint trail over moraine and snow, with the lake on your left and the ice of the Grande Barrière above, then climb to the <strong>Mesokanto La (5,240 m)</strong>.",
    "From the pass you look west down to the Kali Gandaki and across to <strong>Dhaulagiri</strong> and Tukuche Peak, with Nilgiri close at hand. The route is little used and unmarked, and your guide may fix a rope where snow lingers on the descent.",
    "A long, steep descent on scree and then grass brings you down to the pastures of <strong>Mesokanto Phedi (3,780 m)</strong>, high above Thini. Around eight hours — the hardest day of the trek. Overnight in camp.",
  ],
};

export const MESOKANTO_JOMSOM: Stage = {
  key: "mesokanto-jomsom",
  title: T.trek(P.MESOKANTO_PHEDI, P.JOMSOM, 10, 5),
  stay: P.JOMSOM,
  walkHours: 5,
  paras: [
    "A gentle last morning, down through juniper and the barley fields above the Kali Gandaki to <strong>Thini</strong>, the oldest village in the area, with its gompa and narrow lanes. A short detour takes you to <strong>Dhumba Lake</strong>, a small green lake sacred to the local people, below Nilgiri.",
    "From Thini it is half an hour down to the river and across the bridge into <strong>Jomsom (2,720 m)</strong>, Mustang's district headquarters, where the wind blows up the valley every afternoon.",
    "The afternoon is free for a hot shower, a walk to the Mustang Eco Museum and a celebration dinner with the crew. Around five hours. Overnight in a lodge in Jomsom.",
  ],
};

// ---------------------------------------------------------------------------
// The Nar Phu valley and Himlung
// ---------------------------------------------------------------------------

export const BESISAHAR_KOTO = retitle(A.besKoto, "besisahar-koto", T.drive(P.BESISAHAR, P.KOTO, 70, 7));
export const KOTO_META = retitle(A.kotoMeta, "koto-meta", T.trek(P.KOTO, P.META, 16, 7));
export const META_KYANG = retitle(A.metaKyang, "meta-kyang", T.trek(P.META, P.KYANG, 9, 4));
export const KYANG_PHU = retitle(A.kyangPhu, "kyang-phu", T.trek(P.KYANG, P.PHU, 9, 4));
export const PHU_ACCLIM = retitle(A.phuAcc, "phu-acclim", T.acclim(P.PHU));
export const NAR_PHEDI_NAR = retitle(A.narPhediNar, "nar-phedi-nar", T.trek(P.NAR_PHEDI, P.NAR, 6, 3));
export const NAR_ACCLIM = retitle(A.narAcc, "nar-acclim", T.acclim(P.NAR));
export const KANG_LA_DAY = retitle(A.narNgawal, "kang-la", T.trek(P.NAR, P.NGAWAL, 18, 9, [P.KANG_LA]));
export const NGAWAL_MANANG = retitle(A.ngawalManang, "ngawal-manang", T.trek(P.NGAWAL, P.MANANG, 9, 4));
export const MANANG_BESISAHAR = retitle(A.manangBesisahar, "manang-besisahar", T.drive(P.MANANG, P.BESISAHAR, 105, 8));

export const META_NAR_PHEDI: Stage = {
  key: "meta-nar-phedi",
  title: T.trek(P.META, P.NAR_PHEDI, 10, 5),
  stay: P.NAR_PHEDI,
  walkHours: 5,
  paras: [
    "From Meta the trail contours north across dry, open hillside in country that now looks Tibetan: juniper scrub, eroded cliffs and long mani walls, with <strong>Kang Guru (6,981 m)</strong> and the Pisang peaks across the valley.",
    "At <strong>Jhunam</strong> you leave the trail to Phu and take the left fork, dropping steeply to the <strong>Mahendra Pul</strong>, a high suspension bridge over the deep gorge of the Lapche river.",
    "A short climb on the far side brings you to <strong>Nar Phedi (3,490 m)</strong> — not a village but the <strong>Sartek monastery</strong>, whose nuns run a simple guesthouse and cook for trekkers in their kitchen. In the evening you may hear their prayers from the hall next door. Around five hours. Overnight in the monastery guesthouse.",
  ],
};

export const BESISAHAR_KTM: Stage = {
  key: "besisahar-ktm",
  title: T.drive(P.BESISAHAR, P.KATHMANDU, 175, 6),
  stay: P.KATHMANDU,
  walkHours: 0,
  transport: "Private vehicle from Besisahar to Kathmandu",
  paras: [
    "The last drive of the trip, back down the Marsyangdi through rice terraces and banana groves to Dumre, and east along the Trishuli River on the Prithvi Highway.",
    "There are stops for tea and a riverside lunch, and the drive takes six to seven hours, depending on traffic on the climb into the Kathmandu Valley.",
    FAREWELL,
  ],
};

export const PHU_HIMLUNG: Stage = {
  key: "phu-himlung",
  title: T.trek(P.PHU, P.HIMLUNG_BC, 10, 6),
  stay: P.HIMLUNG_BC,
  walkHours: 6,
  paras: [
    "You leave the last village behind and follow the yak trail north-east from Phu up the valley of the Phu Khola, past summer herders' shelters and long walls of carved mani stones.",
    "The trail climbs steadily over moraine and grassy shelves, with the peaks of the Tibetan border ahead and the great snow dome of <strong>Himlung Himal (7,126 m)</strong> growing at the head of the valley. Walk slowly: you gain more than 800 m today.",
    "<strong>Himlung Base Camp (4,920 m)</strong> is the expedition camp on the moraine below the mountain. In autumn you may share it with climbing teams; in spring it is often empty. Around six hours. Overnight in camp.",
  ],
};

export const HIMLUNG_EXPLORE: Stage = {
  key: "himlung-explore",
  title: T.hike(P.HIMLUNG_VIEWPOINT, P.HIMLUNG_BC),
  stay: P.HIMLUNG_BC,
  walkHours: 4,
  highPoint: P.HIMLUNG_VIEWPOINT,
  paras: [
    "A day at the foot of the mountain. In the morning you climb the moraine above camp towards the glacier and the route to the expedition's first camp, to a viewpoint at around 5,250 m.",
    "From there the view takes in the full north-west face of <strong>Himlung Himal</strong>, its icefall and the neighbouring peaks of Nemjung and Gyaji Kang, and across the valley the summits along the Tibetan border. On a clear day you can see the Annapurnas far to the south.",
    "You return to camp for lunch and an afternoon of rest. The climb high and return to sleep lower is good for your acclimatisation before the long walk out. Around four hours. Overnight in camp at Himlung Base Camp.",
  ],
};

export const HIMLUNG_PHU: Stage = {
  key: "himlung-phu",
  title: T.trek(P.HIMLUNG_BC, P.PHU, 10, 5),
  stay: P.PHU,
  walkHours: 5,
  paras: [
    "An easy morning back down the valley, with the air growing kinder by the hour. The views are better on the way down, with the valley opening ahead of you and the eroded cliffs above Phu catching the morning light.",
    "You pass the herders' shelters and mani walls of the upper valley, often with yaks grazing close to the trail, and reach the village by early afternoon.",
    "Back in <strong>Phu (4,080 m)</strong> there is time to visit the <strong>Tashi Lhakhang Gompa</strong> if you missed it on the way up, and to spend the evening in a family kitchen. Around five hours. Overnight in a lodge in Phu.",
  ],
};

export const PHU_META: Stage = {
  key: "phu-meta",
  title: T.trek(P.PHU, P.META, 18, 7),
  stay: P.META,
  walkHours: 7,
  paras: [
    "You leave Phu through its old gateway and descend the canyon of the <strong>Phu Khola</strong>, past the eroded pillars and fins of ochre rock that make this one of the most remarkable stretches of trail in Nepal.",
    "Below the canyon the trail passes <strong>Kyang</strong> and the winter settlements of <strong>Chyakhu</strong> and <strong>Jhunam</strong>, then contours across the open hillside above the river, with Annapurna II and Lamjung Himal ahead.",
    "You reach <strong>Meta (3,560 m)</strong>, a scatter of stone houses on a broad shelf, in the afternoon. Around seven hours, mostly downhill. Overnight in a lodge in Meta.",
  ],
};

export const META_KOTO: Stage = {
  key: "meta-koto",
  title: T.trek(P.META, P.KOTO, 16, 6),
  stay: P.KOTO,
  walkHours: 6,
  paras: [
    "The last day in the Nar Phu valley. A steep descent from Meta takes you off the open hillside and back into the forest of pine, fir and rhododendron in the gorge of the <strong>Nar Khola</strong>.",
    "The trail follows the river down past waterfalls and under overhanging cliffs, crossing on suspension bridges, and the warmer, thicker air is a pleasure after the high villages. Look back for a last view of the snow peaks at the head of the valley.",
    "At the checkpost above the Marsyangdi your permits are checked once more before you cross the bridge into <strong>Koto (2,600 m)</strong>, back on the Annapurna Circuit. Around six hours. Overnight in a teahouse in Koto.",
  ],
};

export const KOTO_KTM: Stage = {
  key: "koto-ktm",
  title: T.drive(P.KOTO, P.KATHMANDU, 245, 10),
  stay: P.KATHMANDU,
  walkHours: 0,
  transport: "Jeep from Koto to Besisahar and private vehicle to Kathmandu",
  paras: [
    "A long day on the road. A four-wheel-drive jeep takes you down the Marsyangdi gorge past Timang, Dharapani, Tal and the cliff village of Jagat to <strong>Besisahar</strong>, three to four hours of rough mountain road.",
    "At Besisahar you change to a private vehicle for the drive along the Marsyangdi and the Trishuli on the Prithvi Highway to Kathmandu, with stops for lunch and tea. In all the journey takes nine to ten hours.",
    FAREWELL,
  ],
};

// ---------------------------------------------------------------------------
// Upper Mustang, Damodar Kunda and the Saribung La
// ---------------------------------------------------------------------------

export const POKHARA_JOMSOM_KAGBENI: Stage = {
  key: "pokhara-jomsom-kagbeni",
  title: T.flyTrek(P.POKHARA, P.JOMSOM, P.KAGBENI, 11, 3),
  stay: P.KAGBENI,
  walkHours: 3,
  flight: { route: "Pokhara–Jomsom", usd: FARE.pokharaJomsom },
  paras: [
    "An early flight from Pokhara, before the daily wind rises in the Kali Gandaki. The twenty-minute hop threads the gorge between <strong>Dhaulagiri</strong> and <strong>Annapurna</strong> and lands on the gravel strip at <strong>Jomsom (2,720 m)</strong>, in a different world of bare brown hills and poplar trees.",
    "After tea you walk north up the wide riverbed of the Kali Gandaki, with the wind at your back and <strong>Nilgiri</strong> behind you, past the village of Eklai Bhatti to the edge of the restricted area.",
    "<strong>Kagbeni (2,810 m)</strong> is a medieval village of mud-brick houses, a red monastery and narrow tunnels between the buildings, at the gateway to Upper Mustang. Your guide registers the permits at the checkpost. Around three hours on foot. Overnight in a lodge in Kagbeni.",
  ],
};

export const KAGBENI_CHELE: Stage = {
  key: "kagbeni-chele",
  title: T.trek(P.KAGBENI, P.CHELE, 12, 5),
  stay: P.CHELE,
  walkHours: 5,
  paras: [
    "You enter the old kingdom of Lo. The trail follows the east bank of the Kali Gandaki north from Kagbeni, through a landscape of wind-carved cliffs pitted with ancient cave dwellings, to the village of <strong>Tangbe</strong>, a maze of white houses and apple orchards.",
    "Beyond <strong>Chhusang</strong> the river disappears into a tunnel of red rock, and the trail climbs away from it to <strong>Chele (3,050 m)</strong>, the first village where the people are Lobas, speaking their own Tibetan dialect.",
    "The change from the Thakali villages of the lower valley is immediate: flat-roofed houses stacked with firewood, prayer flags and yak dung drying on the walls. Around five hours. Overnight in a lodge in Chele.",
  ],
};

export const CHELE_GHAMI: Stage = {
  key: "chele-ghami",
  title: T.trek(P.CHELE, P.GHAMI, 18, 7),
  stay: P.GHAMI,
  walkHours: 7,
  paras: [
    "A long, beautiful day across the open country of Upper Mustang. The trail climbs out of Chele onto a high, windswept plateau and crosses a series of small passes, each marked by a cairn and prayer flags.",
    "You pass <strong>Samar</strong> and <strong>Syangboche</strong>, villages of a few houses where trekkers stop for tea, with views back to the Annapurnas and Nilgiri, and the colours of the hills change from ochre to red and grey as the afternoon goes on.",
    "<strong>Ghami (3,520 m)</strong> is a whitewashed village in a bowl of barley fields, next to the longest mani wall in Nepal. Around seven hours. Overnight in a lodge in Ghami.",
  ],
};

export const GHAMI_CHARANG: Stage = {
  key: "ghami-charang",
  title: T.trek(P.GHAMI, P.CHARANG, 10, 5),
  stay: P.CHARANG,
  walkHours: 5,
  paras: [
    "You walk the length of the great mani wall below Ghami — keep it on your right, as custom requires — and climb past red cliffs to the <strong>Charang La</strong>, a low pass with views over the whole kingdom.",
    "The descent leads to <strong>Charang (3,560 m)</strong>, a large village on the edge of a canyon, dominated by a five-storey white palace and a red monastery that holds a fine collection of statues and thangkas.",
    "You arrive by early afternoon, with time to visit the monastery with your guide and to walk through the village. Around five hours. Overnight in a lodge in Charang.",
  ],
};

export const CHARANG_LO: Stage = {
  key: "charang-lo-manthang",
  title: T.trek(P.CHARANG, P.LO_MANTHANG, 12, 5),
  stay: P.LO_MANTHANG,
  walkHours: 5,
  paras: [
    "The day you reach the capital. The trail climbs gently out of the Charang canyon onto a wide plateau and crosses the <strong>Lo La</strong>, from which you get your first view of the walled city below.",
    "<strong>Lo Manthang (3,840 m)</strong> was founded in the 14th century as the capital of the kingdom of Lo. Its single gate leads into a maze of whitewashed houses around the four-storey palace and three great monasteries — Jampa, Thubchen and Chodey — with murals among the finest in the Himalaya.",
    "You arrive by early afternoon. Walk the lanes at dusk, when herds come in through the gate and the city closes for the night. Around five hours. Overnight in a lodge in Lo Manthang.",
  ],
};

export const LO_EXPLORE: Stage = {
  key: "lo-manthang-explore",
  title: T.explore(P.LO_MANTHANG),
  stay: P.LO_MANTHANG,
  walkHours: 4,
  highPoint: P.CHHOSER,
  paras: [
    "A full day in and around the walled city. In the morning you visit the monasteries with your guide: <strong>Jampa Lhakhang</strong>, with its giant Maitreya Buddha and 15th-century mandala murals, and <strong>Thubchen</strong>, a great red assembly hall restored by Italian and Nepali conservators.",
    "In the afternoon you walk or ride a pony to <strong>Chhoser</strong>, north of the city, to see the <strong>Jhong cave</strong>, a five-storey cave dwelling cut into the cliff, and the Nyiphu monastery built into the rock.",
    "Back in Lo Manthang there is time for the small museum, the Tibetan medicine school and a look at the palace from the square. Overnight in a lodge in Lo Manthang.",
  ],
};

export const LO_YARA: Stage = {
  key: "lo-manthang-yara",
  title: T.trek(P.LO_MANTHANG, P.YARA, 14, 6),
  stay: P.YARA,
  walkHours: 6,
  paras: [
    "You leave the main route and head east, into a part of Mustang very few visitors see. The trail climbs over the <strong>Dhi La</strong> with the walled city behind you, then drops steeply to the village of <strong>Dhi</strong> in the valley of the Kali Gandaki.",
    "After crossing the river you climb to <strong>Yara (3,650 m)</strong>, a village set below towering eroded cliffs pitted with the openings of ancient caves, some of them inhabited thousands of years ago.",
    "From here on there are no lodges: the crew sets up the camping equipment the porters have carried. Around six hours. Overnight in a lodge or camp at Yara.",
  ],
};

export const YARA_LURI: Stage = {
  key: "yara-luri",
  title: T.trek(P.YARA, P.LURI_GOMPA, 7, 4),
  stay: P.LURI_GOMPA,
  walkHours: 4,
  paras: [
    "A short day up the valley of the Puyun Khola, between fluted cliffs of sand and rock, to one of the hidden treasures of Mustang.",
    "<strong>Luri Gompa (3,840 m)</strong> is a cave monastery set high in the cliff above the river, reached by a steep path and ladder. Inside is a painted chorten and murals of the 14th century, among the oldest and finest in the Himalaya.",
    "You arrive for lunch and visit the gompa in the afternoon with the caretaker, then rest in camp below. A short day is good for your acclimatisation before tomorrow's big climb. Around four hours. Overnight in camp at Luri Gompa.",
  ],
};

export const LURI_GHUMA: Stage = {
  key: "luri-ghuma-thanti",
  title: T.trek(P.LURI_GOMPA, P.GHUMA_THANTI, 9, 6),
  stay: P.GHUMA_THANTI,
  walkHours: 6,
  paras: [
    "A hard climb of almost 900 m. The trail zigzags out of the Puyun valley and follows a long ridge of sand and scree, marked only by cairns, to a saddle at around 4,900 m.",
    "There is almost no vegetation here, only scrub and stone, and the views widen with every step: the Damodar Himal ahead, the peaks of the Tibetan border to the north and the long brown hills of Mustang falling away behind you. Walk slowly and drink plenty.",
    "<strong>Ghuma Thanti (4,750 m)</strong> is a flat plateau with a few stone pilgrims' shelters, a stop on the Hindu pilgrimage to Damodar Kunda. Around six hours. A cold night. Overnight in camp.",
  ],
};

export const GHUMA_DAMODAR: Stage = {
  key: "ghuma-thanti-damodar-kunda",
  title: T.trek(P.GHUMA_THANTI, P.DAMODAR_KUNDA, 13, 7),
  stay: P.DAMODAR_KUNDA,
  walkHours: 7,
  paras: [
    "The pilgrims' route to the lakes crosses a high, empty landscape of ridges and gravel basins, with glaciers on the peaks above. The trail climbs over a ridge above 5,000 m and then traverses long slopes to the south-east.",
    "Damodar Kunda is sacred to Hindus as the place where Vishnu appeared as Damodar, and pilgrims come each summer to bathe in its icy water. The lakes lie beneath the glaciers of the <strong>Damodar Himal</strong>, with Saribung and the peaks of the Tibetan border close by.",
    "You camp beside <strong>Damodar Kunda (4,890 m)</strong>. Around seven hours. The camp is very exposed and the night well below freezing. Overnight in camp.",
  ],
};

export const DAMODAR_ACCLIM: Stage = {
  key: "damodar-acclim",
  title: T.acclim(P.DAMODAR_KUNDA),
  stay: P.DAMODAR_KUNDA,
  walkHours: 3,
  paras: [
    "A day at the lakes. In the morning you walk around the chain of small lakes and climb the slopes above them for the view over the Damodar Himal and down into the empty valleys of the far north of Mustang.",
    "Climbing a few hundred metres above camp and returning to sleep helps your acclimatisation, and the light on the lakes is at its best early and late in the day. Watch for blue sheep on the scree and lammergeiers overhead.",
    "The afternoon is for rest in the tents and hot drinks in the dining tent. Your guide checks everyone's oxygen saturation and the state of the snow on the route ahead. Overnight in camp at Damodar Kunda.",
  ],
};

export const DAMODAR_GHUMA: Stage = {
  key: "damodar-kunda-ghuma-thanti",
  title: T.trek(P.DAMODAR_KUNDA, P.GHUMA_THANTI, 13, 6),
  stay: P.GHUMA_THANTI,
  walkHours: 6,
  paras: [
    "You turn for home and retrace the pilgrims' trail across the high basins and over the ridge to Ghuma Thanti, with the Damodar Himal behind you.",
    "The going is easier in this direction, with more downhill than up, and the mountains of Mustang and the Annapurnas are in front of you on the long traverse. Keep an eye out for blue sheep and the tracks of snow leopards in fresh snow.",
    "You reach <strong>Ghuma Thanti (4,750 m)</strong> in the early afternoon, with time to rest at the pilgrims' shelters. Around six hours. Overnight in camp.",
  ],
};

export const GHUMA_YARA: Stage = {
  key: "ghuma-thanti-yara",
  title: T.trek(P.GHUMA_THANTI, P.YARA, 15, 7),
  stay: P.YARA,
  walkHours: 7,
  paras: [
    "A long descent off the plateau. You follow the ridge back down to the saddle and then drop on sand and scree into the valley of the Puyun Khola, past Luri Gompa in its cliff.",
    "The day goes from high desert to the first fields and willow trees around the villages, and the air feels thick and warm by the time you reach the valley floor.",
    "Back in <strong>Yara (3,650 m)</strong> the crew sets up camp below the cave-pitted cliffs, or you stay in the village lodge. Around seven hours. Overnight in Yara.",
  ],
};

export const YARA_LO: Stage = {
  key: "yara-lo-manthang",
  title: T.trek(P.YARA, P.LO_MANTHANG, 14, 6),
  stay: P.LO_MANTHANG,
  walkHours: 6,
  paras: [
    "You walk back west across the Kali Gandaki to <strong>Dhi</strong> and climb the long switchbacks to the <strong>Dhi La</strong>, with the cliffs and caves of the eastern valleys behind you.",
    "From the pass the walled city of Lo Manthang appears below, and the descent across the plateau brings you back through the single gate in the early afternoon.",
    "A second night in <strong>Lo Manthang (3,840 m)</strong> gives you time to see anything you missed on the first visit, and to celebrate the end of the camping section with a proper meal. Around six hours. Overnight in a lodge in Lo Manthang.",
  ],
};

export const LO_JOMSOM: Stage = {
  key: "lo-manthang-jomsom",
  title: T.drive(P.LO_MANTHANG, P.JOMSOM, 130, 8),
  stay: P.JOMSOM,
  walkHours: 0,
  transport: "Jeep from Lo Manthang to Jomsom",
  paras: [
    "A full day by four-wheel-drive jeep down the length of Upper Mustang on the dirt road that now links Lo Manthang with Jomsom. It is rough and dusty, and it shows you in a day the country you walked through in a week.",
    "The road passes Charang, Ghami and Syangboche, crosses the high passes above the Kali Gandaki and drops to Chele and Kagbeni, where your guide clears the group out of the restricted area.",
    "You reach <strong>Jomsom (2,720 m)</strong> in the late afternoon, in time for a hot shower and a farewell to the porters who are heading home. Around eight hours. Overnight in a lodge in Jomsom.",
  ],
};

export const DAMODAR_SARIBUNG: Stage = {
  key: "damodar-saribung-bc",
  title: T.trek(P.DAMODAR_KUNDA, P.SARIBUNG_BC, 6, 5),
  stay: P.SARIBUNG_BC,
  walkHours: 5,
  paras: [
    "You leave the pilgrims' route and head south towards the glaciers. The trail is little more than a line of cairns across moraine and scree, climbing steadily towards the snout of the <strong>Khumjungar Glacier</strong>.",
    "The landscape is high and empty, with Saribung Peak and the ice of the pass ahead and the long basins of Damodar behind you. Progress is slow at this height, and the crew may go ahead to prepare the route.",
    "<strong>Saribung Base Camp (5,250 m)</strong> is a camp on rock and gravel at the foot of the glacier, sometimes called Japanese Base Camp. Around five hours. Overnight in camp.",
  ],
};

export const SARIBUNG_ACCLIM: Stage = {
  key: "saribung-acclim",
  title: T.acclim(P.SARIBUNG_BC),
  stay: P.SARIBUNG_BC,
  walkHours: 3,
  paras: [
    "A rest and training day before the pass, and a reserve day if the weather is poor. Your guide and crew prepare the ropes and check the route up the glacier.",
    "In the morning you practise with your crampons, harness and ascender on the ice near camp: walking roped together, using the fixed line and moving safely on snow. Then you climb a little way up the moraine and return to rest.",
    "The afternoon is for rest, hot drinks and an early dinner. Packing is done tonight so that the pre-dawn start is quick: headlamp, warm layers, goggles and a full water bottle. Overnight in camp at Saribung Base Camp.",
  ],
};

export const SARIBUNG_LA_DAY: Stage = {
  key: "saribung-la",
  title: T.trek(P.SARIBUNG_BC, P.NAGORU, 16, 10, [P.SARIBUNG_LA]),
  stay: P.NAGORU,
  walkHours: 10,
  highPoint: P.SARIBUNG_LA,
  paras: [
    "The great day of the trek. You leave camp at around 3 a.m. and climb the lateral moraine and then the glacier itself, roped together, to the <strong>Saribung La (6,042 m)</strong>, one of the highest trekking passes in Nepal.",
    "From the top there is a view across the ice to the peaks of the Tibetan border and the Nar Phu valley, with Himlung and the Annapurnas far to the south. Your guide sets the pace and fixes ropes on the steeper sections of the descent, which crosses crevassed glacier.",
    "Below the ice a long walk on moraine brings you down to <strong>Nagoru (4,400 m)</strong> in the upper Phu valley. Around ten hours — a very long and demanding day. Overnight in camp at Nagoru.",
  ],
};

export const NAGORU_PHU: Stage = {
  key: "nagoru-phu",
  title: T.trek(P.NAGORU, P.PHU, 10, 5),
  stay: P.PHU,
  walkHours: 5,
  paras: [
    "An easy walk down the valley after the pass, through yak pastures and past herders' shelters, with the snow peaks above you and the ice you crossed yesterday behind.",
    "The first sign of the village is the line of chortens and mani walls along the trail, and then the ruins of the old fort above the houses of Phu, stacked up the hillside.",
    "<strong>Phu (4,080 m)</strong> is a working Tibetan village where families still herd yaks and farm barley much as their grandparents did. You arrive at lunchtime for a lodge bed and a hot meal cooked by someone other than the crew. Around five hours. Overnight in a lodge in Phu.",
  ],
};

// ---------------------------------------------------------------------------
// Lapchi
// ---------------------------------------------------------------------------

export const KTM_LAMABAGAR: Stage = {
  key: "ktm-lamabagar",
  title: T.drive(P.KATHMANDU, P.LAMABAGAR, 190, 9),
  stay: P.LAMABAGAR,
  walkHours: 0,
  transport: "Private jeep from Kathmandu to Lamabagar",
  paras: [
    "A long day by jeep north-east out of the valley on the Araniko Highway, then over the hills past Charikot, the district town of Dolakha, and down into the gorge of the <strong>Tamakoshi</strong>.",
    "The road follows the river north past the hydropower plants at Singati and the narrow gorge above it, getting rougher as it goes. In all the drive takes eight to nine hours.",
    "<strong>Lamabagar (1,980 m)</strong> is a Sherpa and Tamang village on the Tamakoshi, close to the Tibetan border, and the last place with a road. Your guide registers the restricted-area permit at the checkpost. Overnight in a lodge in Lamabagar.",
  ],
};

export const LAMABAGAR_LUMNANG: Stage = {
  key: "lamabagar-lumnang",
  title: T.trek(P.LAMABAGAR, P.LUMNANG, 12, 6),
  stay: P.LUMNANG,
  walkHours: 6,
  paras: [
    "You follow the pilgrims' trail north up the upper Tamakoshi, through forest of oak, rhododendron and bamboo, with the river crashing through the gorge below.",
    "The path is well used by the people of the valley and by pilgrims to Lapchi, and you pass prayer walls, chortens and small shrines on the way. In places a rough track has been cut, and the first part of the day may be on it.",
    "<strong>Lumnang (2,780 m)</strong> is a small settlement in the forest with a basic lodge. Around six hours. Overnight in Lumnang.",
  ],
};

export const LUMNANG_LAPCHI: Stage = {
  key: "lumnang-lapchi",
  title: T.trek(P.LUMNANG, P.LAPCHI, 14, 7),
  stay: P.LAPCHI,
  walkHours: 7,
  paras: [
    "A long climb of more than a thousand metres, out of the forest and into the high valley of Lapchi. Walk slowly: you finish higher than you have been before on this trek.",
    "Lapchi is one of the hidden lands of Tibetan Buddhism, a place where the 11th-century yogi <strong>Milarepa</strong> meditated in caves above the valley. For centuries it has been a pilgrimage site, reached only on foot, and it sits right against the border with Tibet.",
    "The valley opens into meadows below snow peaks, with the monastery of <strong>Chora Gephel</strong> and the pilgrims' guesthouse at <strong>Lapchi (3,860 m)</strong>. Around seven hours. Overnight in the monastery guesthouse.",
  ],
};

export const LAPCHI_EXPLORE: Stage = {
  key: "lapchi-explore",
  title: T.explore(P.LAPCHI),
  stay: P.LAPCHI,
  walkHours: 4,
  paras: [
    "A day to explore the valley with your guide. The main destination is <strong>Dudul Phuk</strong>, the 'cave of subduing demons', where Milarepa is said to have meditated, now a shrine with butter lamps and offerings.",
    "Pilgrims walk the circuit of the valley, past caves, springs and rocks connected with the yogi's life, and the monks and nuns of the Drikung Kagyu monastery welcome visitors to their prayers. Treat the sites with respect and walk clockwise around shrines.",
    "The afternoon is free to sit in the meadows below the peaks or in the warmth of the monastery kitchen. Around four hours of walking. Overnight in the monastery guesthouse at Lapchi.",
  ],
};

export const LAPCHI_LUMNANG: Stage = {
  key: "lapchi-lumnang",
  title: T.trek(P.LAPCHI, P.LUMNANG, 14, 6),
  stay: P.LUMNANG,
  walkHours: 6,
  paras: [
    "You leave the hidden valley and retrace the pilgrims' trail down the Tamakoshi, out of the meadows and back into the forest.",
    "The descent is long and steep in places, but it is a fine walk, with waterfalls pouring off the walls of the gorge and the sound of the river growing louder all day.",
    "Take the steep sections slowly: the stone steps and roots of the pilgrim trail are slippery when wet, and trekking poles save your knees. Pilgrims returning from Lapchi often walk with you, and many will stop to share tea and talk about the valley.",
    "You reach <strong>Lumnang (2,780 m)</strong> in the afternoon. Around six hours, mostly downhill. Overnight in Lumnang.",
  ],
};

export const LUMNANG_LAMABAGAR: Stage = {
  key: "lumnang-lamabagar",
  title: T.trek(P.LUMNANG, P.LAMABAGAR, 12, 5),
  stay: P.LAMABAGAR,
  walkHours: 5,
  paras: [
    "The last walking day, down through the forest of the upper Tamakoshi to the road. The air is warmer and the forest thicker as you lose height.",
    "There is time on the way to stop at the chortens and prayer walls you passed on the way up, and to talk with the porters, many of whom come from the villages of this valley.",
    "If there is time in Lamabagar, walk down to the river to see the old suspension bridge and the prayer flags strung above the Tamakoshi.",
    "Back in <strong>Lamabagar (1,980 m)</strong> there is a hot shower and a celebration with the crew. Around five hours. Overnight in a lodge in Lamabagar.",
  ],
};

export const LAMABAGAR_KTM: Stage = {
  key: "lamabagar-ktm",
  title: T.drive(P.LAMABAGAR, P.KATHMANDU, 190, 9),
  stay: P.KATHMANDU,
  walkHours: 0,
  transport: "Private jeep from Lamabagar to Kathmandu",
  paras: [
    "A long day back to the capital by jeep, down the Tamakoshi gorge past Singati, up to Charikot and west along the Araniko Highway into the Kathmandu Valley.",
    "There are stops for tea and lunch on the way, and the drive takes eight to nine hours, depending on the state of the road in the gorge.",
    FAREWELL,
  ],
};
