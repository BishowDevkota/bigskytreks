import * as D from "./days-dolpo";
import * as W from "./days-west";
import { trek, type RemoteTrek } from "./define";
import * as G from "./photos";

/** Section 8 of the list: far western Nepal and the hidden Himalayan trails of Humla. */

const HUMLA_RAP = "Humla Restricted Area Permit";
const API = "Api Nampa Conservation Area entry permit";
const NOTE = "Photos of high pastures, forest and camps on similar routes in the hills of western Nepal.";
const NOTE_HUMLA = "Photos of Tibetan Buddhist villages, trails and passes on similar routes in the trans-Himalaya.";
const PILGRIM = "At the full moon of August (Janai Purnima) thousands of pilgrims climb to the shrine — a remarkable sight, but the trail is busy and the weather wet.";

const API_IN = [W.KTM_DHANGADHI, W.DHANGADHI_DARCHULA];
const TO_API_BC = [W.DARCHULA_MAKARIGAD, W.MAKARIGAD_GHUSA, W.GHUSA_DHAULI, W.DHAULI_APIBC, W.APIBC_EXPLORE];
const API_OUT = [W.GHUSA_MAKARIGAD, W.MAKARIGAD_DARCHULA, W.DARCHULA_DHANGADHI, W.DHANGADHI_KTM];
const TO_HILSA = [D.KTM_NEPALGUNJ, W.NEPALGUNJ_SIMIKOT_DHARAPORI, W.DHARAPORI_KERMI, W.KERMI_YALBANG, W.YALBANG_TUMKOT, W.TUMKOT_YARI, W.NARA_LA_DAY];
const INTO_LIMI = [W.HILSA_MANEPEME, W.MANEPEME_TIL];
const BAJURA_IN = [D.KTM_NEPALGUNJ, W.NEPALGUNJ_KOLTI_MARTADI];
const BAJURA_OUT = [W.MARTADI_NEPALGUNJ, W.NEPALGUNJ_KTM];

const humlaFaq = {
  question: "Can I continue from Hilsa to Mount Kailash in Tibet?",
  answer: "Not on this trek. Hilsa is the border crossing used by Kailash pilgrims, but entering Tibet needs a Chinese group visa and a Tibet travel permit arranged through a Tibetan agency, which takes several weeks and depends on Chinese policy at the time. We can tell you about combined Kailash tours if they are running when you want to travel.",
};

const apiFaq = {
  question: "Where is Api Himal?",
  answer: "Api (7,132 m) is the highest peak of the far west of Nepal, in Darchula district, close to the borders with India and Tibet. It is part of the Api Nampa Conservation Area, set up in 2010. The base camp is reached from the Chamelia valley in about five days from Darchula, on a trail that very few foreigners walk.",
};

export const FARWEST_TREKS: RemoteTrek[] = [
  trek(
    {
      title: "Api Himal Base Camp Trek",
      difficulty: "moderate",
      heroImage: G.FARWEST_PHOTOS[5].id,
      permits: [API, "TIMS card"],
      permitUsd: 25,
      next: "the flight to Dhangadhi",
      brief: "the climb through the forest to <strong>Api Base Camp (3,860 m)</strong>",
      send: "This trek has taken you to the foot of Api, the highest peak of the far west, in one of the least-visited corners of Nepal.",
      crux: "There is no high pass. The hardest days are the climb from Ghusa to Dhauli Odar and on to <strong>Api Base Camp (3,860 m)</strong>, and the long descent from base camp to Ghusa in a day. The drives between Dhangadhi and Darchula are very long.",
      overview: [
        "The <strong>Api Himal Base Camp Trek</strong> goes to the foot of <strong>Api (7,132 m)</strong>, the highest peak of the far west, in a corner of Nepal that few trekkers ever reach. You fly to Dhangadhi on the western plains and drive north through the hills of Dadeldhura and Baitadi to <strong>Darchula</strong> on the Mahakali River, the border with India.",
        "From the roadhead at Latinath you walk up the Chamelia valley through the villages of Makarigad and <strong>Ghusa</strong>, the last below the mountains, and through forest to the great rock overhang of Dhauli Odar and the pastures of <strong>Api Base Camp (3,860 m)</strong>, facing the glaciers of Api, with a day to climb towards them.",
      ],
      highlights: [
        ["Api Base Camp (3,860 m)", "Reach the foot of Api (7,132 m), the highest peak of the far west."],
        ["The Chamelia Valley", "Walk through Chhetri and Thakuri villages that see very few visitors."],
        ["Dhauli Odar", "Camp beneath a great rock overhang in the forest of the Api Nampa Conservation Area."],
        ["Darchula", "Stay on the Mahakali River, facing India across the suspension bridge."],
        ["The Far West", "Trek in one of the least-visited corners of Nepal."],
      ],
      faqs: [
        apiFaq,
        {
          question: "Are there lodges on the way to Api Base Camp?",
          answer: "There are simple homestays in Makarigad and Ghusa and a basic lodge at the base camp, but none in the forest between, so a small camping crew travels with the group for the nights at Dhauli Odar. The hotels in Dhangadhi and Darchula are simple but comfortable.",
        },
      ],
      hardest: {
        question: "How hard is the Api Himal Base Camp Trek?",
        answer: "It is moderate. The walking days are three to eight hours on steep, remote trails, with no high pass, and the highest point is around 4,200 m on the hike above base camp. The two drives between Dhangadhi and Darchula are long — ten to eleven hours each. You should be fit and used to hill walking.",
      },
      gallery: G.FARWEST_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Latinath, above Darchula",
      walkTo: "Latinath",
      related: ["mohare-danda-trek"],
    },
    (c, begin, end) => [...begin, ...API_IN, ...TO_API_BC, W.APIBC_GHUSA, ...API_OUT, end],
  ),

  trek(
    {
      title: "Saipal Himal Base Camp Trek",
      difficulty: "moderate",
      heroImage: G.FARWEST_PHOTOS[3].id,
      permits: ["Bajhang (Saipal) Restricted Area Permit", "TIMS card"],
      permitUsd: 100,
      next: "the flight to Dhangadhi",
      brief: "the big climb from Dhuli to the camps below <strong>Saipal Himal (7,031 m)</strong>",
      restrictedName: "Bajhang (Saipal) Restricted Area Permit",
      send: "This trek has taken you to the foot of Saipal Himal, the second-highest peak of the far west, in the hills of Bajhang.",
      crux: "The hardest day is the climb from Dhuli to Saipal Camp, more than 1,300 m in about six hours, and the hike above base camp to around 4,500 m. The drives between Dhangadhi and Chainpur are very long.",
      overview: [
        "The <strong>Saipal Himal Base Camp Trek</strong> goes to the foot of <strong>Saipal (7,031 m)</strong>, the second-highest peak of the far west and one of the least-visited 7,000 m mountains in Nepal. You fly to Dhangadhi and drive through the hills of Doti and up the Seti valley to <strong>Chainpur</strong>, the headquarters of Bajhang, and on to the village of <strong>Dhuli</strong> in the upper valley.",
        "From Dhuli you climb through forest of oak, rhododendron and fir to a pasture camp, acclimatise for a day and continue to <strong>Saipal Base Camp (4,100 m)</strong>, beneath the glaciers of the mountain, with a day to climb the moraine for the view of Saipal's south face and, far to the west, Api.",
      ],
      highlights: [
        ["Saipal Base Camp", "Reach the foot of Saipal (7,031 m), the second-highest peak of the far west."],
        ["Bajhang", "Trek in one of the most remote districts of Nepal, rarely visited by foreigners."],
        ["The Seti Valley", "Drive and walk up the valley of the Seti River to its last villages."],
        ["High Pastures", "Camp on summer pastures below the glaciers, home to blue sheep and Himalayan tahr."],
        ["Api and Saipal", "See both great peaks of the far west from the moraine above base camp."],
      ],
      faqs: [
        {
          question: "Why does Saipal need a restricted-area permit?",
          answer: "The upper Seti valley of Bajhang — the Kanda, Saipal and Dhuli areas — lies close to the Tibetan border and is listed by the government as a restricted area. The permit costs US$90 for the first week and US$15 a day after, and is issued only to groups of two or more with a licensed guide. It is included.",
        },
        {
          question: "Is Saipal Base Camp a fixed place?",
          answer: "Not really. Saipal has been climbed only a few times, and different expeditions have used different camps on the south side. This trek uses a camp in the high valley below the mountain at around 4,100 m, with a day walk onto the moraine above it. Your guide chooses the exact site on the day according to water and weather.",
        },
      ],
      hardest: {
        question: "How hard is the Saipal Himal Base Camp Trek?",
        answer: "It is moderate. The walking days are four to seven hours on remote trails, with no high pass, and the highest point is around 4,500 m on the hike above base camp. The climb from Dhuli is steep, and the drives between Dhangadhi and Chainpur are long. You should be fit and comfortable with camping.",
      },
      gallery: G.FARWEST_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Dhuli in the upper Seti valley",
      walkTo: "Dhuli",
      related: ["mohare-danda-trek"],
    },
    (c, begin, end) => [
      ...begin,
      W.KTM_DHANGADHI,
      W.DHANGADHI_CHAINPUR,
      W.CHAINPUR_DHULI,
      W.DHULI_SAIPAL_CAMP,
      W.SAIPAL_CAMP_ACCLIM,
      W.SAIPAL_CAMP_BC,
      W.SAIPAL_BC_EXPLORE,
      W.SAIPAL_BC_DHULI,
      W.DHULI_CHAINPUR,
      W.CHAINPUR_DHANGADHI,
      W.DHANGADHI_KTM,
      end,
    ],
  ),

  trek(
    {
      title: "Khaptad National Park Trek",
      difficulty: "easy",
      heroImage: G.PILGRIM_PHOTOS[4].id,
      permits: ["Khaptad National Park entry permit", "TIMS card"],
      permitUsd: 20,
      next: "the flight to Dhangadhi",
      brief: "the climb from Silgadhi to the Khaptad plateau",
      festival: "At the full moon of August (Janai Purnima) pilgrims gather at Khaptad Daha and the shrines of the plateau.",
      send: "This trek has taken you to the Khaptad plateau, one of the most peaceful places in Nepal, where the hermit Khaptad Baba lived for fifty years.",
      crux: "There are no passes. The hardest days are the climb from Silgadhi to Jhigrana and the plateau, and the long descent of almost 1,800 m from the plateau to Silgadhi in a day.",
      overview: [
        "The <strong>Khaptad National Park Trek</strong> climbs to a high plateau in the hills of Doti, a rolling landscape of grassland and forest at around 3,000 m that is one of the most peaceful places in Nepal. You fly to Dhangadhi, drive up into the hills to the old capital of the Doti kingdom at <strong>Silgadhi</strong>, and walk up through forest to Jhigrana and the park headquarters on the patans.",
        "Two days on the plateau take you to the ashram of <strong>Khaptad Baba</strong>, the hermit who lived here for fifty years, the shrine at <strong>Triveni</strong>, the summit of <strong>Sahasra Linga (3,276 m)</strong> with its view of Api and Saipal, and the small lake of <strong>Khaptad Daha</strong>, before you walk back down to Silgadhi.",
      ],
      highlights: [
        ["The Khaptad Patans", "Walk the rolling grasslands and forests of a high plateau in the hills of Doti."],
        ["Khaptad Baba's Ashram", "Visit the hermitage of the teacher who lived on the plateau for fifty years."],
        ["Sahasra Linga (3,276 m)", "Climb the plateau's highest point for the view of Api and Saipal."],
        ["Khaptad Daha", "Walk to the small sacred lake in the forest of the eastern plateau."],
        ["Silgadhi", "Stay in the old ridge-top capital of the Doti kingdom."],
      ],
      faqs: [
        {
          question: "When is the best time to visit Khaptad?",
          answer: "October and November give the clearest views of the snow peaks; March to May brings rhododendrons in the forest. In late summer, after the monsoon, the patans are covered in wildflowers — some of the finest displays in Nepal — but the trails are muddy and the views cloudier.",
        },
        {
          question: "Are there lodges on the Khaptad plateau?",
          answer: "There are a few very simple lodges and pilgrim shelters near the park headquarters and at Jhigrana, which we use where they are good, with homestays below. The hotels in Dhangadhi and Silgadhi are simple but comfortable.",
        },
      ],
      hardest: {
        question: "How hard is the Khaptad National Park Trek?",
        answer: "It is easy to moderate. The walking days are five to eight hours on good forest trails, with no passes, and the highest point is Sahasra Linga at 3,276 m. The descent from the plateau is long and steep. The drives between Dhangadhi and Silgadhi take seven to eight hours each way.",
      },
      gallery: G.PILGRIM_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Silgadhi in Doti",
      walkTo: "Silgadhi",
      related: ["ghorepani-poon-hill-trek-4-days"],
    },
    (c, begin, end) => [
      ...begin,
      W.KTM_DHANGADHI,
      W.DHANGADHI_SILGADHI,
      W.SILGADHI_JHIGRANA,
      W.JHIGRANA_KHAPTAD,
      W.KHAPTAD_EXPLORE,
      W.KHAPTAD_DAHA_DAY,
      W.KHAPTAD_SILGADHI,
      W.SILGADHI_DHANGADHI,
      W.DHANGADHI_KTM,
      end,
    ],
  ),

  trek(
    {
      title: "Badimalika Trek",
      difficulty: "moderate",
      heroImage: G.PILGRIM_PHOTOS[1].id,
      permits: ["TIMS card"],
      permitUsd: 10,
      next: "the flight to Nepalgunj",
      brief: "the climb from Martadi to the <strong>Badimalika Temple (4,090 m)</strong>",
      festival: PILGRIM,
      send: "This trek has taken you with the pilgrims to Badimalika, one of the most sacred temples of the far west.",
      crux: "The hardest day is the climb from Martadi to Ratapani, more than 1,300 m in about seven hours, followed by the pre-dawn climb to the <strong>Badimalika Temple (4,090 m)</strong>.",
      overview: [
        "The <strong>Badimalika Trek</strong> follows the pilgrims to <strong>Badimalika</strong>, a temple of the goddess Malika on a high ridge of Bajura, one of the most sacred sites of the far west. You fly from Nepalgunj to the airstrip at Kolti and drive to <strong>Martadi</strong>, the district headquarters, then climb through farmland and forest of pine, oak and rhododendron to Ratapani and the grasslands below the temple.",
        "Before dawn you climb to the <strong>Badimalika Temple (4,090 m)</strong> for the sunrise over Api, Saipal and the hills of Bajura, Doti and Kalikot, before walking back down to Martadi and flying home. It is one of the least-visited treks in Nepal, in one of its most remote districts.",
      ],
      highlights: [
        ["Badimalika Temple (4,090 m)", "Climb to one of the most sacred temples of the far west at dawn."],
        ["Badimalika Patan", "Camp on the high grassland below the temple, with views over the whole far west."],
        ["Api and Saipal", "See the great peaks of the far west from the temple."],
        ["Bajura", "Trek in one of the most remote districts of Nepal, rarely visited by foreigners."],
        ["Pilgrims' Trail", "Walk the route taken by thousands of pilgrims at Janai Purnima."],
      ],
      faqs: [
        {
          question: "When is the Badimalika festival?",
          answer: "The main pilgrimage is at Janai Purnima, the full moon of August, when thousands of people from Bajura and the neighbouring districts climb to the temple. It is a remarkable sight, but the trail is crowded and the weather wet. In October and November and in spring you are likely to meet only small groups of pilgrims.",
        },
        {
          question: "How do we get to Bajura?",
          answer: "By a small plane from Nepalgunj to the airstrip at Kolti, then three hours by jeep to Martadi. Flights to Kolti depend on the weather and do not run every day, so be ready to wait. The alternative is a very long drive from Nepalgunj or Dhangadhi, which we can arrange if flights are not running.",
        },
      ],
      hardest: {
        question: "How hard is the Badimalika Trek?",
        answer: "It is moderate. The climb from Martadi to Ratapani gains more than 1,300 m, and the temple is at 4,090 m, reached before dawn. The rest of the walking is three to five hours a day on pilgrim trails. Some nights are in camp. You should be fit and used to hill walking.",
      },
      gallery: G.PILGRIM_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Martadi, after the flights via Nepalgunj to Kolti",
      walkTo: "Martadi",
      related: ["ghorepani-poon-hill-trek-4-days"],
    },
    (c, begin, end) => [...begin, ...BAJURA_IN, W.MARTADI_RATAPANI, W.RATAPANI_PATAN, W.BADIMALIKA_TEMPLE_DAY, W.RATAPANI_MARTADI, ...BAJURA_OUT, end],
  ),

  trek(
    {
      title: "Budhinanda Lake Trek",
      difficulty: "challenging",
      heroImage: G.PILGRIM_PHOTOS[2].id,
      permits: ["TIMS card"],
      permitUsd: 10,
      next: "the flight to Nepalgunj",
      brief: "the climb to <strong>Budhinanda Lake (4,575 m)</strong>",
      festival: PILGRIM.replace("the shrine", "the lake"),
      send: "This trek has taken you to Budhinanda, a sacred lake in the high pastures of Bajura that very few outsiders have ever seen.",
      crux: "The hardest day is the hike from the high camp to <strong>Budhinanda Lake (4,575 m)</strong> and back, around seven hours, after two days of climbing more than 2,300 m from Martadi. The route is remote, with no lodges.",
      overview: [
        "The <strong>Budhinanda Lake Trek</strong> goes to a sacred lake high in the pastures of Bajura, in the far west of Nepal, on a pilgrim trail that almost no outsiders walk. You fly from Nepalgunj to Kolti and drive to <strong>Martadi</strong>, then climb north through villages, terraced fields and forest to camps at Pandusain and on the high pastures below the lake.",
        "After a day to acclimatise you climb to <strong>Budhinanda Lake (4,575 m)</strong>, in a high basin ringed by rock and snow, where hundreds of people from Bajura come to bathe at Janai Purnima. You return to Martadi by the same trail. It is a true expedition into country with no lodges or tourist infrastructure.",
      ],
      highlights: [
        ["Budhinanda Lake (4,575 m)", "Reach a sacred lake in a high basin that very few outsiders have seen."],
        ["Pilgrims' Trail", "Walk the route taken by the people of Bajura at Janai Purnima."],
        ["High Pastures", "Camp on summer pastures with views of Saipal and the Kanjiroba."],
        ["Bajura", "Trek in one of the most remote districts of Nepal."],
        ["A True Expedition", "A route with no lodges, signs or tourist trail — just the crew and the mountains."],
      ],
      faqs: [
        {
          question: "How high is Budhinanda Lake?",
          answer: "Published figures range from about 4,200 m to 4,600 m; the terrain data puts the basin at around 4,575 m, the figure used here. It is high enough that the itinerary includes a rest day at the high camp before the climb to the lake, and your guide checks everyone's oxygen saturation every evening.",
        },
        {
          question: "Has this route been trekked before?",
          answer: "By pilgrims, yes, for generations. By foreign trekkers, rarely: there is no tourist infrastructure and very little information. That is the appeal and the challenge. We run it as a fully supported camping trek with a crew who know the area, and the exact camps are chosen on the ground.",
        },
      ],
      hardest: {
        question: "How hard is the Budhinanda Lake Trek?",
        answer: "It is challenging. You climb more than 2,300 m from Martadi to the high camp in two days, then to 4,575 m at the lake, and every night on the trail is in camp. The walking days are five to seven hours on rough, unmarked trails. You should be fit, have trekked above 4,000 m before and be happy with simple camp life.",
      },
      gallery: G.PILGRIM_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Martadi, after the flights via Nepalgunj to Kolti",
      walkTo: "Martadi",
      related: ["ghorepani-poon-hill-trek-4-days"],
    },
    (c, begin, end) => [
      ...begin,
      ...BAJURA_IN,
      W.MARTADI_PANDUSAIN,
      W.PANDUSAIN_BUDHI_HC,
      W.BUDHI_HC_ACCLIM,
      W.BUDHINANDA_HIKE,
      W.BUDHI_HC_PANDUSAIN,
      W.PANDUSAIN_MARTADI,
      ...BAJURA_OUT,
      end,
    ],
  ),

  trek(
    {
      title: "Simikot to Hilsa Trek",
      difficulty: "moderate",
      heroImage: G.HUMLA_PHOTOS[0].id,
      permits: [HUMLA_RAP],
      permitUsd: 60,
      next: "the flight to Nepalgunj",
      brief: "the crossing of the <strong>Nara La (4,560 m)</strong> to Hilsa",
      restrictedName: HUMLA_RAP,
      rainShadow: true,
      send: "This trek has taken you up the Karnali on the old pilgrim route to Mount Kailash, through the Tibetan Buddhist villages of Humla to the border at Hilsa.",
      crux: "The hardest day is the crossing of the <strong>Nara La (4,560 m)</strong> from Yari to Hilsa, a steady climb and a long, steep descent to the Karnali, around seven hours. The jeep road back from Hilsa is long and rough.",
      overview: [
        "The <strong>Simikot to Hilsa Trek</strong> follows the Karnali, Nepal's longest river, upstream on the ancient pilgrim and trade route to <strong>Mount Kailash</strong> in Tibet. You fly to <strong>Simikot</strong>, Humla's hilltop headquarters, and walk down into the Karnali gorge and up through Dharapori, Kermi with its hot springs, Yalbang with its great monastery and Tumkot, villages of Tibetan Buddhist culture.",
        "Above Yari you cross the <strong>Nara La (4,560 m)</strong>, with the peaks of Tibet beyond the Karnali, and descend to <strong>Hilsa</strong>, the border post where Kailash pilgrims cross into Tibet. A jeep takes you back down the new road to Simikot for the flight home.",
      ],
      highlights: [
        ["The Kailash Route", "Walk the old pilgrim and trade route up the Karnali towards Mount Kailash."],
        ["Nara La (4,560 m)", "Cross the pass to the border at Hilsa, with the peaks of Tibet ahead."],
        ["Yalbang Monastery", "Visit the great Namkha Khyung Dzong monastery and its evening prayers."],
        ["Kermi Hot Springs", "Soak in the natural hot springs of the Karnali valley."],
        ["Humla", "Trek in one of the most remote districts of Nepal, reached only by air."],
      ],
      faqs: [humlaFaq, {
        question: "Why does Humla need a restricted-area permit?",
        answer: "Upper Humla lies along the Tibetan border and is listed by the government as a restricted area. The permit costs US$50 for the first week and US$10 a day after, and is issued only to groups of two or more with a licensed guide. It is included in the price.",
      }],
      hardest: {
        question: "How hard is the Simikot to Hilsa Trek?",
        answer: "It is moderate. The walking days are four to seven hours on the old trade route, with one high pass, the Nara La at 4,560 m. The trail is rough in places where the new road is being cut. You should be fit and used to hill walking; the flights to Simikot depend on the weather.",
      },
      gallery: G.HUMLA_PHOTOS,
      galleryNote: NOTE_HUMLA,
      walkFrom: "Simikot, after the flights via Nepalgunj",
      walkTo: "Hilsa, where a jeep takes you back to Simikot",
      related: ["jomsom-muktinath-trek"],
    },
    (c, begin, end) => [...begin, ...TO_HILSA, W.HILSA_SIMIKOT, W.SIMIKOT_KTM, end],
  ),

  trek(
    {
      title: "Limi Valley Circuit Trek",
      difficulty: "challenging",
      heroImage: G.HUMLA_PHOTOS[2].id,
      permits: [HUMLA_RAP],
      permitUsd: 130,
      next: "the flight to Nepalgunj",
      brief: "the crossing of the <strong>Nara La (4,560 m)</strong> and the <strong>Nyalu La (4,950 m)</strong>",
      restrictedName: HUMLA_RAP,
      rainShadow: true,
      send: "This trek has taken you around the Limi valley, one of the last places in the world where Tibetan Buddhist life goes on much as it always has.",
      crux: "The hardest day is the crossing of the <strong>Nyalu La (4,950 m)</strong> from Talung to Shinjungma, around eight hours, after more than a week above 3,600 m. The Nara La (4,560 m) comes first, on the way to Hilsa.",
      overview: [
        "The <strong>Limi Valley Circuit Trek</strong> is a loop through the remote north of Humla into the <strong>Limi valley</strong>, a hidden pocket of Tibetan Buddhist culture on the border, cut off by snow for half the year. You fly to Simikot and follow the Karnali up through Kermi, Yalbang and Tumkot, cross the <strong>Nara La (4,560 m)</strong> to Hilsa, and turn east along the cliff paths of the Karnali into Limi.",
        "The three villages of Limi — <strong>Til</strong>, <strong>Halji</strong>, with its 11th-century Rinchenling monastery, and <strong>Jang</strong>, with its hot springs — keep up a way of life little changed in centuries. From Jang you climb past herders' camps and cross the <strong>Nyalu La (4,950 m)</strong>, with Mount Kailash on the horizon on a clear day, back to Kermi and Simikot.",
      ],
      highlights: [
        ["The Limi Valley", "Visit Til, Halji and Jang, villages of a Tibetan Buddhist culture little changed in centuries."],
        ["Rinchenling Monastery", "See one of the oldest monasteries of the Tibetan world, at Halji."],
        ["Nyalu La (4,950 m)", "Cross the pass that cuts Limi off for half the year, with Kailash on the horizon."],
        ["Nara La and Hilsa", "Cross to the border post on the Kailash pilgrim route."],
        ["Wildlife", "Look for wild yaks, blue sheep and Tibetan wild asses in the high valleys."],
      ],
      faqs: [
        {
          question: "When can the Limi valley be visited?",
          answer: "The Nyalu La and the high trails are usually open from late May to October. Humla lies partly in the rain shadow, so the summer months are drier than in central Nepal, though the flights to Simikot can be disrupted by cloud. Spring and autumn give the clearest views; from November the passes close with snow.",
        },
        humlaFaq,
      ],
      hardest: {
        question: "How hard is the Limi Valley Circuit Trek?",
        answer: "It is challenging. You walk on 15 days, cross the Nara La (4,560 m) and the Nyalu La (4,950 m) and spend more than a week above 3,600 m, with several nights in camp. The walking days are four to eight hours on rough, remote trails. You should be fit and ideally have trekked above 4,500 m before.",
      },
      gallery: G.HUMLA_PHOTOS,
      galleryNote: NOTE_HUMLA,
      walkFrom: "Simikot, after the flights via Nepalgunj",
      walkTo: "Simikot",
      related: ["jomsom-muktinath-trek"],
    },
    (c, begin, end) => [
      ...begin,
      ...TO_HILSA,
      ...INTO_LIMI,
      W.TIL_HALJI,
      W.HALJI_EXPLORE,
      W.HALJI_JANG,
      W.JANG_TALUNG,
      W.NYALU_LA_DAY,
      W.SHINJUNGMA_KERMI,
      W.KERMI_SIMIKOT,
      W.SIMIKOT_KTM,
      end,
    ],
  ),

  trek(
    {
      title: "Darchula and Api Himal Trek",
      difficulty: "moderate",
      heroImage: G.FARWEST_PHOTOS[1].id,
      permits: [API, "TIMS card"],
      permitUsd: 25,
      next: "the flight to Dhangadhi",
      brief: "the climb through the forest to <strong>Api Base Camp (3,860 m)</strong>",
      send: "This trek has taken you to Darchula on the Mahakali and to the foot of Api, the highest peak of the far west.",
      crux: "There is no high pass. The hardest days are the climb from Ghusa to Dhauli Odar and on to <strong>Api Base Camp (3,860 m)</strong>. The drives between Dhangadhi and Darchula are very long, which is why this version adds a rest day at Darchula.",
      overview: [
        "The <strong>Darchula and Api Himal Trek</strong> is the slower, fuller version of the Api Himal trek, with time to see Darchula and more time at the mountain. You fly to Dhangadhi and drive north to <strong>Darchula</strong> on the Mahakali River, where a rest day lets you see the bazaar, the river border with India and the temples above the town.",
        "From Latinath you walk up the Chamelia valley through Makarigad and Ghusa and the forest of Dhauli Odar to <strong>Api Base Camp (3,860 m)</strong>, where you spend three nights, with a day climbing towards the glaciers of <strong>Api (7,132 m)</strong> and another on the pastures, before an unhurried walk back with a night at Dhauli Odar.",
      ],
      highlights: [
        ["Three Nights at Api Base Camp", "Spend two full days at the foot of Api (7,132 m)."],
        ["Darchula", "Take a day on the Mahakali River, facing India across the suspension bridge."],
        ["The Chamelia Valley", "Walk through villages that see very few visitors."],
        ["Dhauli Odar", "Camp twice beneath the great rock overhang in the forest."],
        ["The Far West", "Trek in one of the least-visited corners of Nepal."],
      ],
      faqs: [
        apiFaq,
        {
          question: "How is this different from the Api Himal Base Camp Trek?",
          answer: "It follows the same route but adds three days: a rest day at Darchula after the long drive, a second full day at base camp, and a night at Dhauli Odar on the way down instead of one long descent. It is a gentler pace with more time at the mountain and in the far west.",
        },
      ],
      hardest: {
        question: "How hard is the Darchula and Api Himal Trek?",
        answer: "It is moderate. The walking days are three to six hours on steep, remote trails, with no high pass, and the highest point is around 4,200 m on the hike above base camp. The drives between Dhangadhi and Darchula are long — ten to eleven hours each — with a rest day in between.",
      },
      gallery: G.FARWEST_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Latinath, above Darchula",
      walkTo: "Latinath",
      related: ["mohare-danda-trek"],
    },
    (c, begin, end) => [...begin, ...API_IN, W.DARCHULA_EXPLORE, ...TO_API_BC, W.APIBC_EXPLORE2, W.APIBC_DHAULI, W.DHAULI_GHUSA, ...API_OUT, end],
  ),

  trek(
    {
      title: "Kailash Viewpoint Trek in Humla",
      difficulty: "challenging",
      heroImage: G.HUMLA_PHOTOS[5].id,
      permits: [HUMLA_RAP],
      permitUsd: 100,
      next: "the flight to Nepalgunj",
      brief: "the crossing of the <strong>Nara La (4,560 m)</strong> and the climb to the <strong>Lapcha La (5,000 m)</strong>",
      restrictedName: HUMLA_RAP,
      rainShadow: true,
      send: "This trek has taken you through Humla and Limi to the Lapcha La, from where Mount Kailash and Lake Mansarovar can be seen from Nepal.",
      crux: "The hardest day is the climb from Til to the <strong>Lapcha La (5,000 m)</strong> and back, around seven hours, followed by the long walk from Til back to Hilsa. The Nara La (4,560 m) comes on the way in.",
      overview: [
        "The <strong>Kailash Viewpoint Trek in Humla</strong> goes to the <strong>Lapcha La (5,000 m)</strong> on the Tibetan border, from where, on a clear day, you can see <strong>Mount Kailash (6,638 m)</strong>, the most sacred mountain in Asia, and the waters of <strong>Lake Mansarovar</strong> — without entering Tibet. You fly to Simikot and walk up the Karnali on the pilgrim route through Kermi, Yalbang and Tumkot, and cross the <strong>Nara La (4,560 m)</strong> to Hilsa.",
        "From Hilsa you follow the cliff paths east into the <strong>Limi valley</strong> to the village of <strong>Til</strong>, and climb to the Lapcha La for the view across the Tibetan plateau. You return by Hilsa and the new road to Simikot.",
      ],
      highlights: [
        ["Mount Kailash from Nepal", "See the most sacred mountain in Asia and Lake Mansarovar from the Lapcha La."],
        ["Lapcha La (5,000 m)", "Climb to a pass on the Tibetan border above the Limi valley."],
        ["The Kailash Pilgrim Route", "Walk up the Karnali on the ancient route to Tibet."],
        ["Til", "Stay in the westernmost village of the Limi valley, close to the border."],
        ["Nara La and Hilsa", "Cross to the border post where Kailash pilgrims enter Tibet."],
      ],
      faqs: [
        {
          question: "Can you really see Mount Kailash from Nepal?",
          answer: "Yes, on a clear day. From the Lapcha La on the ridge above the Limi valley the view crosses the Tibetan plateau to Mount Kailash, about 40 km away, and the waters of Lake Mansarovar. Clouds can hide it, and the best chance of a clear view is early in the day in spring and autumn, so the climb starts before dawn.",
        },
        humlaFaq,
      ],
      hardest: {
        question: "How hard is the Kailash Viewpoint Trek in Humla?",
        answer: "It is challenging. You cross the Nara La (4,560 m), climb to the Lapcha La at around 5,000 m and spend several nights above 3,600 m, some in camp. The walking days are four to eight hours on rough, remote trails. You should be fit and ideally have trekked above 4,500 m before.",
      },
      gallery: G.HUMLA_PHOTOS,
      galleryNote: NOTE_HUMLA,
      walkFrom: "Simikot, after the flights via Nepalgunj",
      walkTo: "Hilsa, where a jeep takes you back to Simikot",
      related: ["jomsom-muktinath-trek"],
    },
    (c, begin, end) => [...begin, ...TO_HILSA, ...INTO_LIMI, W.LAPCHA_HIKE, W.TIL_HILSA, W.HILSA_SIMIKOT, W.SIMIKOT_KTM, end],
  ),
];
