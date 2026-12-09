import { everest, FLY_OUT_LUKLA } from "./common";
import { trek, type RemoteTrek } from "./define";
import * as E from "./days-east";
import { AMPHU_LAPCHA_DAY } from "./days-khumbu";
import * as G from "./photos";

/** Section 5 of the list: Kanchenjunga and eastern Nepal, with Makalu and the Barun. */

const KC_RAP = "Kanchenjunga Restricted Area Permit";
const KCAP = "Kanchenjunga Conservation Area Permit (KCAP)";
const MBNP = "Makalu-Barun National Park entry permit";
const NOTE_EAST = "Photos of high valleys, glaciers and camps on similar routes in the Himalaya.";
const NOTE_HILLS = "Photos of rhododendron forest, ridges and hill villages in the middle hills of Nepal.";
const SEND_KC = "This trek has taken you to the foot of Kanchenjunga, the third-highest mountain on earth, in the far east of Nepal.";
const SEND_MAKALU = "This trek has taken you up the Barun valley to the foot of Makalu, the fifth-highest mountain on earth.";

const IN_TAPLEJUNG = [E.KTM_BHADRAPUR_ILAM, E.ILAM_TAPLEJUNG];
const OUT_TAPLEJUNG = [E.TAPLEJUNG_BHADRAPUR, E.BHADRAPUR_KTM];
const NORTH_IN = [E.TAPLEJUNG_SEKATHUM, E.SEKATHUM_AMJILOSA, E.AMJILOSA_GYABLA, E.GYABLA_GHUNSA, E.GHUNSA_ACCLIM, E.GHUNSA_KAMBACHEN, E.KAMBACHEN_ACCLIM, E.KAMBACHEN_LHONAK, E.PANGPEMA_DAY, E.LHONAK_GHUNSA];
const NORTH_OUT = [E.GHUNSA_AMJILOSA, E.AMJILOSA_TAPLEJUNG];
const SOUTH_IN = [E.TAPLEJUNG_KHEBANG, E.KHEBANG_YAMPHUDIN, E.YAMPHUDIN_DHUPI, E.DHUPI_TORONTAN, E.TORONTAN_TSERAM, E.TSERAM_ACCLIM, E.TSERAM_RAMCHE, E.RAMCHE_OKTANG_TSERAM];
const SOUTH_OUT = [E.TSERAM_TORONTAN, E.TORONTAN_YAMPHUDIN, E.YAMPHUDIN_TAPLEJUNG];
const TO_OLANGCHUNG = [E.TAPLEJUNG_CHIRWA, E.CHIRWA_LELEP, E.LELEP_ILLA, E.ILLA_SELEP, E.SELEP_OG, E.OG_EXPLORE];
const MAKALU_IN = [E.KTM_TUMLINGTAR_NUM, E.NUM_SEDUWA, E.SEDUWA_TASHIGAON, E.TASHIGAON_KHONGMA, E.KHONGMA_ACCLIM, E.KHONGMA_DOBATO, E.DOBATO_YANGLE, E.YANGLE_LANGMALE];
const MAKALU_OUT = [E.YANGLE_DOBATO, E.DOBATO_KHONGMA, E.KHONGMA_SEDUWA, E.SEDUWA_TUMLINGTAR, E.TUMLINGTAR_KTM];

const kanchenjungaFaq = {
  question: "Are there lodges all the way to Kanchenjunga Base Camp?",
  answer: "Yes. Teahouses now line both the north and the south routes, from Sekathum and Khebang to Lhonak and Ramche, so the trek no longer needs a camping crew. They are simpler than in the Everest or Annapurna regions — basic rooms, shared toilets, short menus — and at Ramche and Lhonak they are very small, so we book ahead in the busy months.",
};

export const EAST_TREKS: RemoteTrek[] = [
  trek(
    {
      title: "Kanchenjunga North Base Camp Trek",
      difficulty: "challenging",
      heroImage: G.KANCHENJUNGA_PHOTOS[0].id,
      permits: [KC_RAP, KCAP],
      permitUsd: 85,
      next: "the flight to Bhadrapur",
      brief: "the high valley above Ghunsa and the hike to <strong>Pangpema (5,143 m)</strong>",
      restrictedName: "Kanchenjunga Restricted Area Permit",
      send: SEND_KC,
      crux: "The hardest day is the hike from Lhonak to <strong>Pangpema (5,143 m)</strong> and back, seven hours on rough moraine above 4,800 m. The long day from Lhonak down to Ghunsa follows it, and the first climb out of the Ghunsa gorge to Amjilosa is steep.",
      overview: [
        "The <strong>Kanchenjunga North Base Camp Trek</strong> follows the Ghunsa Khola from the cardamom fields of the Tamor valley to <strong>Pangpema (5,143 m)</strong>, the base camp below the north face of <strong>Kanchenjunga (8,586 m)</strong>, the third-highest mountain on earth. You fly to Bhadrapur, drive through the tea gardens of Ilam to Taplejung and on to Sekathum, and walk up a gorge of waterfalls and forest to the Sherpa village of <strong>Ghunsa</strong>.",
        "Above Ghunsa the valley opens beneath the great north face of <strong>Jannu (7,711 m)</strong> at Kambachen, and leads up beside the Kanchenjunga Glacier to Lhonak, from where you walk to Pangpema and back. Acclimatisation days at Ghunsa and Kambachen make the climb gradual. The area is restricted and sees a few thousand trekkers a year.",
      ],
      highlights: [
        ["Pangpema (5,143 m)", "Stand beneath the north face of Kanchenjunga (8,586 m), the third-highest mountain on earth."],
        ["Jannu's North Face", "See one of the most dramatic mountain walls in the Himalaya from Kambachen."],
        ["Ghunsa", "Stay in the Sherpa village of wooden houses and prayer flags at the heart of the north side."],
        ["The Ghunsa Gorge", "Walk through forest of rhododendron, fir and bamboo, home to red pandas."],
        ["The Tea Gardens of Ilam", "Drive in through the tea country of eastern Nepal, with Kanchenjunga on the skyline."],
      ],
      faqs: [
        kanchenjungaFaq,
        {
          question: "What is the difference between the north and south base camps?",
          answer: "Pangpema, the north base camp at 5,143 m, faces the north face of Kanchenjunga across the Kanchenjunga Glacier and is reached up the Ghunsa valley. Oktang, the south base camp viewpoint at 4,730 m, faces the south-west face above the Yalung Glacier and is reached from Yamphudin. The north is higher and grander; the south is greener and quieter. The circuit treks visit both.",
        },
      ],
      hardest: {
        question: "How hard is the Kanchenjunga North Base Camp Trek?",
        answer: "It is challenging. The walking days are five to eight hours, with steep sections in the Ghunsa gorge, and you spend four nights above 4,000 m and two at Lhonak (4,780 m). Acclimatisation days at Ghunsa and Kambachen help. You should be fit and ideally have trekked above 4,000 m before.",
      },
      gallery: G.KANCHENJUNGA_PHOTOS,
      galleryNote: NOTE_EAST,
      walkFrom: "Sekathum, at the end of the road up the Tamor",
      walkTo: "Sekathum",
      related: ["everest-base-camp-trek", "manaslu-circuit-trek-14-days"],
    },
    (c, begin, end) => [...begin, ...IN_TAPLEJUNG, ...NORTH_IN, ...NORTH_OUT, ...OUT_TAPLEJUNG, end],
  ),

  trek(
    {
      title: "Kanchenjunga South Base Camp Trek",
      difficulty: "challenging",
      heroImage: G.KANCHENJUNGA_PHOTOS[1].id,
      permits: [KC_RAP, KCAP],
      permitUsd: 85,
      next: "the flight to Bhadrapur",
      brief: "the climb to Ramche and the walk to <strong>Oktang (4,730 m)</strong>",
      restrictedName: "Kanchenjunga Restricted Area Permit",
      send: SEND_KC,
      crux: "The hardest days are the crossing of the <strong>Lasiya Bhanjyang (3,415 m)</strong> between Dhupi Bhanjyang and Torontan, steep and muddy on both sides, and the day from Ramche to Oktang (4,730 m) and back down to Tseram.",
      overview: [
        "The <strong>Kanchenjunga South Base Camp Trek</strong> goes to the side of the mountain from which it was first climbed, in 1955. From Taplejung you drive to the Limbu village of Khebang and walk through terraced fields and cardamom groves to Yamphudin, then over the forested <strong>Lasiya Bhanjyang</strong> into the Simbuwa valley, with its rhododendron forest and glacial river.",
        "The trail climbs past Torontan and Tseram to Ramche, beside the <strong>Yalung Glacier</strong>, and on to <strong>Oktang (4,730 m)</strong>, a viewpoint marked by a chorten beneath the south-west face of <strong>Kanchenjunga</strong> and the peaks of Kabru, Rathong and Koktang. It is the greener, quieter of the two base camp routes.",
      ],
      highlights: [
        ["Oktang (4,730 m)", "Stand beneath the south face of Kanchenjunga, the side from which it was first climbed."],
        ["The Yalung Glacier", "Walk beside the glacier from Tseram to Ramche, with Kabru and Rathong above."],
        ["The Simbuwa Valley", "Trek through rhododendron forest beside a glacial river, rich in birds and wildlife."],
        ["Limbu Villages", "Pass through Khebang and Yamphudin, villages of Limbu, Rai, Gurung and Sherpa families."],
        ["A Quiet Route", "One of the least-crowded base camp treks in Nepal."],
      ],
      faqs: [
        kanchenjungaFaq,
        {
          question: "When is the rhododendron season on the south side?",
          answer: "From late March to early May the forests of the Simbuwa valley and the Lasiya Bhanjyang are full of flowering rhododendron, in red, pink and white. It is the best time for colour, though mountain views are clearer in October and November.",
        },
      ],
      hardest: {
        question: "How hard is the Kanchenjunga South Base Camp Trek?",
        answer: "It is challenging. The walking days are four to eight hours, the Lasiya Bhanjyang crossing is steep and often muddy, and you climb from Torontan (2,990 m) to Ramche (4,580 m) in two days, with a rest day at Tseram between. You should be fit and ideally have trekked above 4,000 m before.",
      },
      gallery: G.KANCHENJUNGA_PHOTOS,
      galleryNote: NOTE_EAST,
      walkFrom: "Khebang, at the end of the road",
      walkTo: "Khebang",
      related: ["everest-base-camp-trek"],
    },
    (c, begin, end) => [...begin, ...IN_TAPLEJUNG, ...SOUTH_IN, ...SOUTH_OUT, ...OUT_TAPLEJUNG, end],
  ),

  trek(
    {
      title: "Kanchenjunga Circuit Trek",
      difficulty: "challenging",
      heroImage: G.KANCHENJUNGA_PHOTOS[2].id,
      permits: [KC_RAP, KCAP],
      permitUsd: 100,
      next: "the flight to Bhadrapur",
      brief: "the crossing of the passes between Tseram and Sele Le and the hike to <strong>Pangpema (5,143 m)</strong>",
      restrictedName: "Kanchenjunga Restricted Area Permit",
      send: "This trek has taken you all the way round the south and north sides of Kanchenjunga, the third-highest mountain on earth.",
      crux: "The hardest days are the crossing from Tseram to Sele Le over the <strong>Sinelapche La (4,709 m)</strong>, the Mirgin La and the Sele La, eight hours of high ridges, and the hike from Lhonak to <strong>Pangpema (5,143 m)</strong> and back.",
      overview: [
        "The <strong>Kanchenjunga Circuit Trek</strong> visits both base camps of <strong>Kanchenjunga (8,586 m)</strong> on one of the great journeys of eastern Nepal. You start on the green south side, walking from Khebang and Yamphudin over the Lasiya Bhanjyang into the Simbuwa valley to Tseram and Ramche, and to <strong>Oktang (4,730 m)</strong> below the south-west face.",
        "From Tseram you cross the high ridges of the <strong>Sinelapche La</strong>, the Mirgin La and the Sele La to Sele Le and the Sherpa village of <strong>Ghunsa</strong> on the north side, then walk up beneath Jannu to Kambachen and Lhonak and on to <strong>Pangpema (5,143 m)</strong>, the north base camp, before descending the Ghunsa gorge to Sekathum.",
      ],
      highlights: [
        ["Both Base Camps", "See Kanchenjunga from Oktang on the south side and Pangpema on the north."],
        ["The Sele La Passes", "Cross a chain of high ridges between the two sides, with views of Jannu, Makalu and Everest."],
        ["Jannu's North Face", "Walk beneath one of the most dramatic mountain walls in the Himalaya at Kambachen."],
        ["Ghunsa and Yamphudin", "Stay in Sherpa and Limbu villages on either side of the range."],
        ["Forest and Glacier", "Trek from rhododendron forest and cardamom fields to the Yalung and Kanchenjunga glaciers."],
      ],
      faqs: [
        kanchenjungaFaq,
        {
          question: "Why go south first?",
          answer: "The south side is lower and greener, so the first week builds your acclimatisation gradually, with a rest day at Tseram, before the passes and the high north side. By the time you reach Lhonak and Pangpema you have spent a week above 3,000 m. The Kanchenjunga North and South Base Camp Trek goes the other way.",
        },
      ],
      hardest: {
        question: "How hard is the Kanchenjunga Circuit Trek?",
        answer: "It is challenging. The walking days are four to eight hours, the crossing from Tseram to Sele Le is a long, high day over three passes, and the hike to Pangpema reaches 5,143 m. You should be fit, have trekked above 4,500 m before and be happy with long days in remote country.",
      },
      gallery: G.KANCHENJUNGA_PHOTOS,
      galleryNote: NOTE_EAST,
      walkFrom: "Khebang, at the end of the road",
      walkTo: "Sekathum, at the end of the road up the Tamor",
      related: ["manaslu-circuit-trek-14-days", "annapurna-circuit-trek"],
    },
    (c, begin, end) => [
      ...begin,
      ...IN_TAPLEJUNG,
      ...SOUTH_IN,
      E.TSERAM_SELE_LE,
      E.SELE_LE_GHUNSA,
      E.GHUNSA_KAMBACHEN,
      E.KAMBACHEN_LHONAK,
      E.PANGPEMA_DAY,
      E.LHONAK_GHUNSA,
      ...NORTH_OUT,
      ...OUT_TAPLEJUNG,
      end,
    ],
  ),

  trek(
    {
      title: "Kanchenjunga North and South Base Camp Trek",
      difficulty: "challenging",
      heroImage: G.KANCHENJUNGA_PHOTOS[4].id,
      permits: [KC_RAP, KCAP],
      permitUsd: 100,
      next: "the flight to Bhadrapur",
      brief: "the hike to <strong>Pangpema (5,143 m)</strong> and the passes from Sele Le to Tseram",
      restrictedName: "Kanchenjunga Restricted Area Permit",
      send: "This trek has taken you to both base camps of Kanchenjunga, the third-highest mountain on earth, north and south.",
      crux: "The hardest days are the hike from Lhonak to <strong>Pangpema (5,143 m)</strong> and back, and the crossing from Sele Le to Tseram over the Sele La, the Mirgin La and the <strong>Sinelapche La (4,709 m)</strong>, eight hours of high ridges.",
      overview: [
        "The <strong>Kanchenjunga North and South Base Camp Trek</strong> visits both sides of <strong>Kanchenjunga (8,586 m)</strong>, starting with the higher, grander north. From Sekathum you walk up the Ghunsa gorge to <strong>Ghunsa</strong>, with acclimatisation days there and at Kambachen beneath the north face of Jannu, to Lhonak and <strong>Pangpema (5,143 m)</strong>, the north base camp.",
        "Back at Ghunsa you climb to Sele Le and cross the high ridges of the Sele La, the Mirgin La and the <strong>Sinelapche La</strong> to Tseram on the south side, walk up beside the Yalung Glacier to Ramche and <strong>Oktang (4,730 m)</strong>, and descend through the Simbuwa valley and over the Lasiya Bhanjyang to Yamphudin and Khebang.",
      ],
      highlights: [
        ["Pangpema (5,143 m)", "Start with the north base camp, beneath Kanchenjunga's north face."],
        ["Oktang (4,730 m)", "Finish at the south base camp viewpoint above the Yalung Glacier."],
        ["The Sele La Passes", "Cross the ridges between the two sides with views of Jannu and Makalu."],
        ["Two Acclimatisation Days", "Rest at Ghunsa and Kambachen before the high north side."],
        ["Down the Green South", "Walk out through the rhododendron forest of the Simbuwa valley and the Limbu villages."],
      ],
      faqs: [
        kanchenjungaFaq,
        {
          question: "How is this different from the Kanchenjunga Circuit Trek?",
          answer: "Both visit the north and south base camps and cross the same passes between them. This trek goes north first, with two acclimatisation days at Ghunsa and Kambachen, and walks out through the south side to Khebang. The circuit goes south first and walks out down the Ghunsa gorge. This version is a day longer.",
        },
      ],
      hardest: {
        question: "How hard is the Kanchenjunga North and South Base Camp Trek?",
        answer: "It is challenging. The walking days are four to eight hours, the hike to Pangpema reaches 5,143 m, and the crossing from Sele Le to Tseram is a long, high day over three passes. You should be fit, have trekked above 4,500 m before and be happy with long days in remote country.",
      },
      gallery: G.KANCHENJUNGA_PHOTOS,
      galleryNote: NOTE_EAST,
      walkFrom: "Sekathum, at the end of the road up the Tamor",
      walkTo: "Khebang",
      related: ["manaslu-circuit-trek-14-days", "everest-base-camp-trek"],
    },
    (c, begin, end) => [
      ...begin,
      ...IN_TAPLEJUNG,
      ...NORTH_IN,
      E.GHUNSA_SELE_LE,
      E.SELE_LE_TSERAM,
      E.TSERAM_RAMCHE,
      E.RAMCHE_OKTANG_TSERAM,
      ...SOUTH_OUT,
      ...OUT_TAPLEJUNG,
      end,
    ],
  ),

  trek(
    {
      title: "Lumba Sumba Pass Trek",
      difficulty: "challenging",
      heroImage: G.KANCHENJUNGA_PHOTOS[5].id,
      permits: ["Kanchenjunga and Sankhuwasabha Restricted Area Permits", KCAP, MBNP],
      permitUsd: 110,
      next: "the flight to Bhadrapur",
      brief: "the crossing of the <strong>Lumba Sumba Pass (5,177 m)</strong>",
      restrictedName: "Kanchenjunga and Sankhuwasabha Restricted Area Permits",
      send: "This trek has taken you over the Lumba Sumba, from the Kanchenjunga region to the Makalu region, through some of the most remote villages in Nepal.",
      crux: "The hardest day is the crossing of the <strong>Lumba Sumba Pass (5,177 m)</strong>: a pre-dawn start from the camp at 4,750 m, a climb on rock and snow and a long, sometimes icy descent, around eight hours. The long day down through the forest from Thudam to Chyamtang follows it.",
      overview: [
        "The <strong>Lumba Sumba Pass Trek</strong> is a part of the Great Himalaya Trail that links the Kanchenjunga and Makalu regions over a single high pass. From Taplejung you walk up the Tamor through cardamom fields and forest to the old Walung trading village of <strong>Olangchung Gola (3,208 m)</strong>, near the Tibetan border, with its 500-year-old monastery.",
        "From Olangchung Gola you climb through pastures to a high camp and cross the <strong>Lumba Sumba Pass (5,177 m)</strong>, with Kanchenjunga to the east and Makalu to the west, then descend to the tiny Bhotia village of Thudam and through the forest to Chyamtang and Hatiya on the Arun. A jeep takes you down the new road to Tumlingtar for the flight home.",
      ],
      highlights: [
        ["Lumba Sumba Pass (5,177 m)", "Cross from the Kanchenjunga region to the Makalu region, with both mountains in view."],
        ["Olangchung Gola", "Spend two nights in an old Walung trading village with a 500-year-old monastery."],
        ["Thudam and Chyamtang", "Visit Bhotia villages of wooden houses that see only a handful of visitors a year."],
        ["The Great Himalaya Trail", "Walk one of the wildest sections of the route that runs the length of the Nepal Himalaya."],
        ["Two Conservation Areas", "Trek through the Kanchenjunga Conservation Area and the Makalu-Barun National Park."],
      ],
      faqs: [
        {
          question: "Is the Lumba Sumba a camping trek?",
          answer: "Partly. There are lodges or homestays in the villages — Chirwa, Lelep, Olangchung Gola, Chyamtang and Hatiya — but none on the long sections of forest and high pasture between them, so a camping crew travels with the group for the nights at Illa Danda, Selep Kharka, Upper Langmale, the pass camp, Chauri Kharka and Thudam.",
        },
        {
          question: "Why do I need two restricted-area permits?",
          answer: "The trek passes through two restricted areas: Olangchung Gola in Taplejung district, on the Kanchenjunga side, and the upper Arun villages in Sankhuwasabha district, on the Makalu side. Both permits, the Kanchenjunga Conservation Area Permit and the Makalu-Barun National Park permit are included, and restricted-area permits are issued only to groups of two or more with a licensed guide.",
        },
      ],
      hardest: {
        question: "How hard is the Lumba Sumba Pass Trek?",
        answer: "It is challenging. The walking days are five to eight hours on rough, remote trails, the pass is 5,177 m with a pre-dawn start, and several nights are in camp. A rest day at Olangchung Gola helps your acclimatisation. You should be fit and ideally have trekked above 4,500 m before.",
      },
      gallery: G.KANCHENJUNGA_PHOTOS,
      galleryNote: NOTE_EAST,
      walkFrom: "Chirwa in the Tamor valley",
      walkTo: "Hatiya on the Arun, where a jeep takes you to Tumlingtar",
      related: ["manaslu-circuit-trek-14-days"],
    },
    (c, begin, end) => [
      ...begin,
      ...IN_TAPLEJUNG,
      ...TO_OLANGCHUNG,
      E.OG_LANGMALE,
      E.LANGMALE_LS_CAMP,
      E.LUMBA_SUMBA_DAY,
      E.CHAURI_THUDAM,
      E.THUDAM_CHYAMTANG,
      E.CHYAMTANG_HATIYA,
      E.HATIYA_TUMLINGTAR,
      E.TUMLINGTAR_KTM,
      end,
    ],
  ),

  trek(
    {
      title: "Olangchung Gola Trek",
      difficulty: "moderate",
      heroImage: G.KANCHENJUNGA_PHOTOS[3].id,
      permits: [KC_RAP, KCAP],
      permitUsd: 85,
      next: "the flight to Bhadrapur",
      brief: "the long walk up the Tamor gorge to <strong>Olangchung Gola (3,208 m)</strong>",
      restrictedName: "Kanchenjunga Restricted Area Permit",
      send: "This trek has taken you up the Tamor to Olangchung Gola, an old trading village of the Walung people on the Tibetan border.",
      crux: "There is no pass. The hardest part is the long day back down from Olangchung Gola to Illa Danda, around eight hours, and the climbing and dropping of the trail through the gorge of the upper Tamor.",
      overview: [
        "The <strong>Olangchung Gola Trek</strong> follows the upper Tamor to one of the most remote villages in eastern Nepal. From the cardamom fields of Chirwa you walk past the Kanchenjunga Conservation Area office at Tapethok to Lelep and into a forested gorge that very few trekkers see, camping at Illa Danda and Selep Kharka.",
        "<strong>Olangchung Gola (3,208 m)</strong> is a village of large wooden houses with carved windows, built by Walung traders who grew rich on the salt and wool trade with Tibet. You spend two nights there, with a day to visit the 500-year-old <strong>Dingsamba monastery</strong> and sit with families over butter tea, before walking back down the Tamor.",
      ],
      highlights: [
        ["Olangchung Gola", "Two nights in an old Walung trading village with carved wooden houses near the Tibetan border."],
        ["Dingsamba Monastery", "Visit a monastery around 500 years old, with a golden-lettered scripture."],
        ["The Upper Tamor", "Walk a forested gorge of waterfalls and cliffs that very few trekkers see."],
        ["Walung Culture", "Meet a community that kept up the trans-Himalayan trade with Tibet for centuries."],
        ["No High Pass", "A remote, restricted-area trek that stays below 3,300 m."],
      ],
      faqs: [
        {
          question: "Who are the Walung people?",
          answer: "The Walung are a Tibetan-speaking community of Olangchung Gola and the upper Tamor, who for centuries controlled the trade between Tibet and the hills of eastern Nepal over the Tiptala pass. Their wealth built the large wooden houses and the monastery of the village. Today many families also live in Kathmandu and abroad, returning for festivals.",
        },
        {
          question: "Can this trek continue over the Lumba Sumba Pass?",
          answer: "Yes. From Olangchung Gola the Lumba Sumba Pass (5,177 m) leads west to Thudam and the Arun valley in the Makalu region, a part of the Great Himalaya Trail. That is the Lumba Sumba Pass Trek, which follows this route to Olangchung Gola and then crosses the pass instead of returning.",
        },
      ],
      hardest: {
        question: "How hard is the Olangchung Gola Trek?",
        answer: "It is moderate. There is no high pass and the highest point is Olangchung Gola at 3,208 m, but the walking days are five to eight hours on rough, remote trails that climb and drop a great deal, with two camping nights. If you are fit and used to hill walking, you will enjoy it.",
      },
      gallery: G.KANCHENJUNGA_PHOTOS,
      galleryNote: NOTE_EAST,
      walkFrom: "Chirwa in the Tamor valley",
      walkTo: "Chirwa",
      related: ["tamang-heritage-trail-trek-10-days"],
    },
    (c, begin, end) => [...begin, ...IN_TAPLEJUNG, ...TO_OLANGCHUNG, E.OG_ILLA, E.ILLA_LELEP, E.LELEP_TAPLEJUNG, ...OUT_TAPLEJUNG, end],
  ),

  trek(
    {
      title: "Pathibhara Trek",
      difficulty: "easy",
      heroImage: G.PILGRIM_PHOTOS[0].id,
      permits: ["TIMS card"],
      permitUsd: 10,
      next: "the flight to Bhadrapur",
      brief: "the pre-dawn climb to the <strong>Pathibhara Devi Temple (3,794 m)</strong>",
      send: "This trek has taken you with the pilgrims to Pathibhara Devi, one of the most sacred temples of eastern Nepal, with Kanchenjunga on the horizon.",
      crux: "The hardest part is the pre-dawn climb from Kaflepati to the <strong>Pathibhara Devi Temple (3,794 m)</strong>, almost 900 m up stone steps, followed by the descent to Suketar — around seven hours in all.",
      overview: [
        "The <strong>Pathibhara Trek</strong> follows the pilgrims to <strong>Pathibhara Devi</strong>, a hilltop temple at 3,794 m above Taplejung that is one of the most sacred sites in eastern Nepal, revered by Hindus and by the Limbu people. You fly to Bhadrapur, spend a night among the tea gardens of Ilam and drive to Taplejung, then walk along the ridge through Suketar and Lali Kharka and up through rhododendron forest to the pilgrim lodges at Kaflepati.",
        "Before dawn you climb with the pilgrims to the temple on the summit for the sunrise over <strong>Kanchenjunga</strong>, Jannu and, on a clear morning, Makalu and Everest, then walk back down to Suketar. It is a short, easy trek that gives a taste of eastern Nepal and its people.",
      ],
      highlights: [
        ["Pathibhara Devi Temple", "Climb to one of the most sacred temples of eastern Nepal, at 3,794 m."],
        ["Sunrise over Kanchenjunga", "See the third-highest mountain on earth from the summit at dawn."],
        ["Pilgrims' Trail", "Walk with pilgrims through rhododendron forest, past shrines and rest houses."],
        ["Ilam's Tea Gardens", "Spend a night in the tea country of eastern Nepal."],
        ["A Short Trek", "A taste of the far east of Nepal in a little over a week."],
      ],
      faqs: [
        {
          question: "Is there a cable car to Pathibhara?",
          answer: "A cable car to the temple has been planned and is under construction, and roads now reach close to Kaflepati. This trek follows the old pilgrim trail on foot instead, through the forest along the ridge from Suketar, which is how most local pilgrims still go.",
        },
        {
          question: "When is Pathibhara busiest?",
          answer: "The temple is busiest during the Dashain and Tihar festivals in autumn and at the Nepali New Year in April, when thousands of pilgrims climb to offer prayers. It is a remarkable sight, but the lodges at Kaflepati fill up, so we book ahead or plan around the busiest days.",
        },
      ],
      hardest: {
        question: "How hard is the Pathibhara Trek?",
        answer: "It is easy to moderate. The walking days are five to seven hours, and the climb to the temple is steep, up stone steps before dawn, but the trail is good and the highest point is 3,794 m for a short time. Anyone in reasonable health who enjoys hill walking can do it. The drives are long.",
      },
      gallery: G.PILGRIM_PHOTOS,
      galleryNote: NOTE_HILLS,
      walkFrom: "Taplejung",
      walkTo: "Suketar, above Taplejung",
      related: ["ghorepani-poon-hill-trek-4-days", "mohare-danda-trek"],
    },
    (c, begin, end) => [...begin, ...IN_TAPLEJUNG, E.TAPLEJUNG_LALI, E.LALI_KAFLEPATI, E.PATHIBHARA_DAY, E.SUKETAR_BHADRAPUR, E.BHADRAPUR_KTM, end],
  ),

  trek(
    {
      title: "Milke Danda Trek",
      difficulty: "moderate",
      heroImage: G.EAST_HILLS_PHOTOS[0].id,
      permits: ["TIMS card"],
      permitUsd: 10,
      next: "the flight to Biratnagar",
      brief: "the long descent from <strong>Milke Danda (3,390 m)</strong> to Chainpur",
      send: "This trek has taken you along the Milke ridge, one of the great rhododendron forests of the Himalaya, with Kanchenjunga and Makalu on the horizon.",
      crux: "The hardest day is the descent from the camp on Milke Danda to Chainpur: more than 2,000 m down through forest and farmland, around eight hours. The ridge itself has little water, so the crew carries it to the camp.",
      overview: [
        "The <strong>Milke Danda Trek</strong> follows a long ridge of rhododendron forest in eastern Nepal, between the Arun and Tamor valleys, with the whole eastern Himalaya on its northern skyline. From Basantapur you walk north across the <strong>Tinjure Danda</strong> to Chauki and the lake and bazaar of <strong>Gupha Pokhari</strong>, then on along the crest of the <strong>Milke Danda</strong> to camp in the forest.",
        "A day on the ridge takes you to the Milke Danda viewpoint at 3,750 m, facing <strong>Kanchenjunga</strong>, Jannu, <strong>Makalu</strong> and Chamlang, before a long descent to the old Newar bazaar of <strong>Chainpur</strong> and the flight home from Tumlingtar. In April the forest is one of the great flower shows of the Himalaya.",
      ],
      highlights: [
        ["The Rhododendron Ridge", "Walk through some of the finest rhododendron forest in the Himalaya, in flower in April."],
        ["Kanchenjunga and Makalu", "See the eastern Himalaya from end to end from the Milke Danda viewpoint."],
        ["Gupha Pokhari", "Stay beside the small sacred lake and bazaar on the ridge."],
        ["Tinjure Danda", "Cross the ridge that has made Terhathum Nepal's rhododendron capital."],
        ["Chainpur", "Finish in an old Newar bazaar town famous for its brass-work."],
      ],
      faqs: [
        {
          question: "When do the rhododendrons flower on the Milke Danda?",
          answer: "Usually from late March to late April, starting with the red tree rhododendron on the lower ridge and finishing with the pink and white species higher up. More than thirty species grow in the area. Autumn has fewer flowers but clearer mountain views.",
        },
        {
          question: "Are there lodges on the Milke Danda Trek?",
          answer: "There are simple lodges and homestays in Basantapur, Chauki and Gupha Pokhari, and hotels in Chainpur. The crest of the Milke ridge itself has no lodges and little water, so a small camping crew carries tents, food and water for the two nights at Milke Danda.",
        },
      ],
      hardest: {
        question: "How hard is the Milke Danda Trek?",
        answer: "It is moderate. The walking days are five or six hours along the ridge, and the highest point is 3,750 m. The last day is a long descent of more than 2,000 m to Chainpur, which is hard on the knees — trekking poles help. If you are fit and enjoy hill walking, you will enjoy it.",
      },
      gallery: G.EAST_HILLS_PHOTOS,
      galleryNote: NOTE_HILLS,
      walkFrom: "Basantapur, after the flight to Biratnagar",
      walkTo: "Chainpur, near the Tumlingtar airstrip",
      related: ["mohare-danda-trek", "ghorepani-poon-hill-trek-4-days"],
    },
    (c, begin, end) => [...begin, E.KTM_BIRATNAGAR_BASANTAPUR, E.BASANTAPUR_CHAUKI, E.CHAUKI_GUPHA, E.GUPHA_MILKE, E.MILKE_VIEW_DAY, E.MILKE_CHAINPUR, E.CHAINPUR_KTM, end],
  ),

  trek(
    {
      title: "Tinjure Milke Jaljale Trek",
      difficulty: "moderate",
      heroImage: G.EAST_HILLS_PHOTOS[3].id,
      permits: ["TIMS card"],
      permitUsd: 10,
      next: "the flight to Biratnagar",
      brief: "the long ridge walk from <strong>Milke Danda</strong> to <strong>Jaljale (3,780 m)</strong>",
      send: "This trek has taken you along the Tinjure, Milke and Jaljale ridges, the great rhododendron belt of eastern Nepal.",
      crux: "The hardest days are the long ridge walk from Milke Danda to Jaljale, around eight hours with little water, and the descent of almost 2,000 m from Jaljale to Taplejung.",
      overview: [
        "The <strong>Tinjure Milke Jaljale Trek</strong> — the TMJ — walks the length of the three ridges that make up the rhododendron belt of eastern Nepal, between the Arun and the Tamor. From Basantapur you climb onto <strong>Tinjure Danda</strong>, the heart of Terhathum's rhododendron forest, and follow the crest north past Chauki and Mangalbare to <strong>Gupha Pokhari</strong>.",
        "Beyond Gupha the route follows the <strong>Milke Danda</strong> through forest and then pasture to the high lakes and grasslands of the <strong>Jaljale Himal</strong>, where you spend a day exploring the ridge, with Kanchenjunga and Makalu on either side, before descending to Taplejung. It is one of the least-trekked routes of eastern Nepal.",
      ],
      highlights: [
        ["Three Ridges", "Walk the whole TMJ — Tinjure, Milke and Jaljale — the rhododendron belt of eastern Nepal."],
        ["Jaljale Himal", "Explore high lakes and pastures on the watershed between the Arun and the Tamor."],
        ["Kanchenjunga and Makalu", "See both mountains from the ridges, one on each side."],
        ["Tinjure Danda", "Spend a night on the ridge in Nepal's rhododendron capital."],
        ["Gupha Pokhari", "Stay beside the small sacred lake and bazaar on the Milke ridge."],
      ],
      faqs: [
        {
          question: "What does TMJ stand for?",
          answer: "Tinjure, Milke and Jaljale, the three connected ridges in Terhathum, Sankhuwasabha and Taplejung districts that form one of the largest rhododendron forests in the world. The area has been promoted as the TMJ trekking route since the 2010s, but it still sees very few foreign visitors.",
        },
        {
          question: "Is there water on the ridges?",
          answer: "Not much. The crests of the Milke and Jaljale ridges have few springs, especially in spring before the monsoon, so the crew carries water for the camps and refills at the lakes and springs they know. Carry two litres yourself each day and treat any water you collect.",
        },
      ],
      hardest: {
        question: "How hard is the Tinjure Milke Jaljale Trek?",
        answer: "It is moderate. Most walking days are five to eight hours along the ridges, with two camping nights at Milke Danda and two at Jaljale, and the highest point is around 4,300 m on the Jaljale ridge. The descent to Taplejung is long and steep. You should be fit and comfortable with simple camping.",
      },
      gallery: G.EAST_HILLS_PHOTOS,
      galleryNote: NOTE_HILLS,
      walkFrom: "Basantapur, after the flight to Biratnagar",
      walkTo: "Taplejung",
      related: ["mohare-danda-trek"],
    },
    (c, begin, end) => [
      ...begin,
      E.KTM_BIRATNAGAR_BASANTAPUR,
      E.BASANTAPUR_TINJURE,
      E.TINJURE_GUPHA,
      E.GUPHA_MILKE,
      E.MILKE_JALJALE,
      E.JALJALE_EXPLORE,
      E.JALJALE_TAPLEJUNG,
      ...OUT_TAPLEJUNG,
      end,
    ],
  ),

  trek(
    {
      title: "Makalu Base Camp Trek",
      difficulty: "challenging",
      heroImage: G.MAKALU_PHOTOS[0].id,
      permits: [MBNP, "Makalu Rural Municipality fee", "TIMS card"],
      permitUsd: 45,
      next: "the flight to Tumlingtar",
      brief: "the crossing of the <strong>Shipton La (4,216 m)</strong> and the climb to <strong>Makalu Base Camp (4,870 m)</strong>",
      send: SEND_MAKALU,
      crux: "The hardest days are the big climb from Tashigaon to Khongma Danda (almost 1,500 m), the crossing of the <strong>Shipton La (4,216 m)</strong> and the Keke La in each direction, and the long walk down the Barun from base camp.",
      overview: [
        "The <strong>Makalu Base Camp Trek</strong> follows one of the wildest valleys in the Himalaya to the foot of <strong>Makalu (8,485 m)</strong>, the fifth-highest mountain on earth. From Tumlingtar you drive to Num, cross the deep gorge of the <strong>Arun</strong> to Seduwa and Tashigaon, and climb through forest to Khongma Danda, where you acclimatise before crossing the <strong>Shipton La (4,216 m)</strong> into the Barun valley.",
        "The <strong>Barun</strong> is a protected valley of great biodiversity, with waterfalls pouring off its walls, forests home to red pandas and pastures below snow peaks. It leads past Yangle Kharka and Langmale to <strong>Makalu Base Camp (4,870 m)</strong>, beneath the huge south face of the mountain, with a day to climb towards Swiss Base Camp for a view that includes Everest and Lhotse.",
      ],
      highlights: [
        ["Makalu Base Camp (4,870 m)", "Stand beneath the south face of Makalu (8,485 m), the fifth-highest mountain on earth."],
        ["The Barun Valley", "Walk one of the wildest and most beautiful valleys in Nepal, full of waterfalls and wildlife."],
        ["Shipton La (4,216 m)", "Cross the pass named after Eric Shipton, with views of Makalu, Chamlang and Kanchenjunga."],
        ["Everest from the East", "See Everest and Lhotse from the ridge above base camp, a rare view from the east."],
        ["The Arun Gorge", "Cross one of the deepest valleys in the Himalaya, cut by a river that rises in Tibet."],
      ],
      faqs: [
        {
          question: "Is the Makalu Base Camp trek a teahouse trek?",
          answer: "Yes. Simple teahouses now exist all the way to Makalu Base Camp, at Num, Seduwa, Tashigaon, Khongma Danda, Dobato, Yangle Kharka, Langmale and base camp itself. They are basic — dormitory or twin rooms, shared toilets, short menus — and at the higher stops very small, so we book ahead in the busy months.",
        },
        {
          question: "What wildlife can I see in the Barun valley?",
          answer: "The Makalu-Barun National Park is one of the richest in Nepal: red pandas, musk deer, Himalayan black bears, blue sheep and Himalayan tahr, with snow leopards higher up. Birds include the Himalayan monal, blood pheasants and many species of laughing thrush. You will certainly see langurs and pheasants, and with luck a red panda.",
        },
      ],
      hardest: {
        question: "How hard is the Makalu Base Camp Trek?",
        answer: "It is challenging. The walking days are five to seven hours, the climb from Tashigaon to Khongma Danda gains almost 1,500 m, and you cross the Shipton La and the Keke La, both above 4,100 m, in each direction. You spend nights up to 4,870 m. You should be fit and ideally have trekked above 4,000 m before.",
      },
      gallery: G.MAKALU_PHOTOS,
      galleryNote: NOTE_EAST,
      walkFrom: "Num, after the flight to Tumlingtar",
      walkTo: "Num",
      related: ["everest-base-camp-trek", "manaslu-circuit-trek-14-days"],
    },
    (c, begin, end) => [...begin, ...MAKALU_IN, E.LANGMALE_MBC, E.MBC_EXPLORE, E.MBC_YANGLE, ...MAKALU_OUT, end],
  ),

  trek(
    {
      title: "Makalu and Barun Valley Trek",
      difficulty: "challenging",
      heroImage: G.MAKALU_PHOTOS[2].id,
      permits: [MBNP, "Makalu Rural Municipality fee", "TIMS card"],
      permitUsd: 45,
      next: "the flight to Tumlingtar",
      brief: "the crossing of the <strong>Shipton La (4,216 m)</strong> and two days at <strong>Makalu Base Camp (4,870 m)</strong>",
      send: SEND_MAKALU,
      crux: "The hardest days are the big climb from Tashigaon to Khongma Danda (almost 1,500 m) and the crossing of the <strong>Shipton La (4,216 m)</strong> in each direction. The upper Barun is taken slowly, with a night at Shershong and three at base camp.",
      overview: [
        "The <strong>Makalu and Barun Valley Trek</strong> is the slower, fuller version of the Makalu Base Camp trek, with more time in the wild upper Barun. You follow the classic route from Tumlingtar across the Arun to Seduwa and Tashigaon, acclimatise at Khongma Danda, and cross the <strong>Shipton La (4,216 m)</strong> into the <strong>Barun valley</strong>.",
        "Above Langmale you camp at <strong>Shershong</strong>, at the bend where Makalu first fills the view, before three nights at <strong>Makalu Base Camp (4,870 m)</strong>: one day climbing towards Swiss Base Camp for the view of Everest and Lhotse, and another walking up the Barun Glacier into the upper basin. The walk out is unhurried, with a night at Langmale.",
      ],
      highlights: [
        ["Three Nights at Base Camp", "Spend two full days beneath the south face of Makalu (8,485 m)."],
        ["The Upper Barun Glacier", "Walk up the glacier into the basin between Makalu, Chamlang and Baruntse."],
        ["Shershong", "Camp at the bend of the valley where Makalu first fills the view."],
        ["The Barun Valley", "Take time in one of the wildest valleys in Nepal, home to red pandas and snow leopards."],
        ["Everest and Lhotse", "See Everest and Lhotse from the ridge above base camp."],
      ],
      faqs: [
        {
          question: "How is this different from the Makalu Base Camp Trek?",
          answer: "It follows the same route but adds three days in the upper Barun: a night at Shershong on the way up, an extra day at base camp to walk up the Barun Glacier, and a night at Langmale on the way down. It is better for photographers, for anyone who wants to look for wildlife, and for a gentler acclimatisation.",
        },
        {
          question: "Can we see the Everest massif from Makalu Base Camp?",
          answer: "Not from the camp itself, which is hemmed in by Makalu and its neighbours. But from the ridge above it, on the way towards Swiss Base Camp, and from the upper Barun Glacier, Everest and Lhotse appear to the north-west on a clear day, along with the east face of Lhotse.",
        },
      ],
      hardest: {
        question: "How hard is the Makalu and Barun Valley Trek?",
        answer: "It is challenging. The walking days are three to seven hours, with the big climb to Khongma Danda and the Shipton La crossings in each direction, and you spend four nights above 4,600 m. The extra time in the upper valley makes the altitude easier to manage. You should be fit and ideally have trekked above 4,000 m before.",
      },
      gallery: G.MAKALU_PHOTOS,
      galleryNote: NOTE_EAST,
      walkFrom: "Num, after the flight to Tumlingtar",
      walkTo: "Num",
      related: ["everest-base-camp-trek"],
    },
    (c, begin, end) => [
      ...begin,
      ...MAKALU_IN,
      E.LANGMALE_SHERSHONG,
      E.SHERSHONG_MBC,
      E.MBC_EXPLORE,
      E.MBC_BARUN_GLACIER,
      E.MBC_LANGMALE,
      E.LANGMALE_YANGLE,
      ...MAKALU_OUT,
      end,
    ],
  ),

  trek(
    {
      title: "Arun Valley Trek",
      difficulty: "moderate",
      heroImage: G.EVEREST_ROUTE_PHOTOS[0].id,
      permits: [MBNP, "Khumbu Pasang Lhamu Rural Municipality permit", "TIMS card"],
      permitUsd: 55,
      next: "the flight to Tumlingtar",
      brief: "the long climb from Salpa Phedi to the <strong>Salpa Bhanjyang (3,350 m)</strong>",
      send: "This trek has taken you on the old approach to Everest from the Arun, through the Rai villages of the middle hills to Lukla.",
      crux: "The hardest day is the climb from Salpa Phedi to the <strong>Salpa Bhanjyang (3,350 m)</strong>, more than 1,800 m of ascent in about seven hours. The days through the Hongu and over the Surke La and Kari La are steep but shorter.",
      overview: [
        "The <strong>Arun Valley Trek</strong> follows the old approach to Everest, used by expeditions before the Lukla airstrip was built, from the warm valley of the <strong>Arun</strong> to the Sherpa country below the Khumbu. You fly to Tumlingtar and walk through rice fields and Rai villages to Gothe Bazaar and Salpa Phedi, then climb through rhododendron forest past the sacred lake of Salpa Pokhari to the <strong>Salpa Bhanjyang (3,350 m)</strong>.",
        "From the pass you descend to the Rai village of <strong>Bung</strong> in the Hongu valley, cross the Surke La to the Sherpa monastery village of Pangkongma, and go over the Kari La to Paiya and Lukla, flying back to Kathmandu. It is a journey through the middle hills and their people as much as a mountain trek.",
      ],
      highlights: [
        ["The Old Everest Approach", "Walk the route used by expeditions before Lukla had an airstrip."],
        ["Salpa Bhanjyang (3,350 m)", "Cross the forested pass between the Arun and the Dudh Koshi, past a sacred lake."],
        ["Rai Villages", "Pass through the lively villages of the Rai people in the Arun and Hongu valleys."],
        ["Pangkongma", "Stay in a Sherpa village with a monastery on the ridge east of the Dudh Koshi."],
        ["From Lowland to Lukla", "Climb from rice fields at 400 m to the gateway of the Everest region."],
      ],
      faqs: [
        {
          question: "Can the Arun Valley Trek continue to Everest Base Camp?",
          answer: "Yes. From Lukla the trail continues up the Dudh Koshi to Namche Bazaar and Everest Base Camp, which adds about ten days. Walking in from the Arun means you are already well acclimatised and fit by Lukla. Ask us to combine the two, or see the Everest Base Camp pages for the upper half.",
        },
        {
          question: "Is the Arun valley hot?",
          answer: "The lower valley, at 400–1,500 m, is warm and humid, especially in spring and early autumn, so start each day early and carry plenty of water. From Salpa Bhanjyang onwards the trail stays between 1,900 m and 3,350 m, where the days are pleasant and the nights cool.",
        },
      ],
      hardest: {
        question: "How hard is the Arun Valley Trek?",
        answer: "It is moderate. There are no high passes and the highest point is the Salpa Bhanjyang at 3,350 m, but the trail climbs and drops a great deal, with one very big day of more than 1,800 m of ascent. The walking days are five to seven hours. If you are fit and used to hill walking, you will enjoy it.",
      },
      gallery: G.EVEREST_ROUTE_PHOTOS,
      galleryNote: NOTE_HILLS,
      walkFrom: "Tumlingtar, after the flight from Kathmandu",
      walkTo: "Lukla, for the flight back to Kathmandu",
      related: ["jiri-to-three-passes-trek", "everest-base-camp-trek"],
    },
    (c, begin, end) => [
      ...begin,
      E.KTM_TUMLINGTAR_GOTHE,
      E.GOTHE_SALPA_PHEDI,
      E.SALPA_PHEDI_BHANJYANG,
      E.SALPA_BUNG,
      E.BUNG_NAJING,
      E.NAJING_PANGKONGMA,
      E.PANGKONGMA_PAIYA,
      E.PAIYA_LUKLA,
      FLY_OUT_LUKLA,
      end,
    ],
  ),

  trek(
    {
      title: "Barun Valley Trek",
      difficulty: "moderate",
      heroImage: G.MAKALU_PHOTOS[3].id,
      permits: [MBNP, "Makalu Rural Municipality fee", "TIMS card"],
      permitUsd: 45,
      next: "the flight to Tumlingtar",
      brief: "the crossing of the <strong>Shipton La (4,216 m)</strong>",
      send: "This trek has taken you into the Barun valley, one of the wildest and most beautiful valleys in the Himalaya, below Makalu.",
      crux: "The hardest days are the big climb from Tashigaon to Khongma Danda (almost 1,500 m) and the crossing of the <strong>Shipton La (4,216 m)</strong> and the Keke La in each direction. The highest night is Langmale Kharka (4,410 m).",
      overview: [
        "The <strong>Barun Valley Trek</strong> is for those who want the wilderness of the Makalu-Barun without going to 4,870 m. You follow the route from Tumlingtar across the Arun to Seduwa and Tashigaon, acclimatise at Khongma Danda and cross the <strong>Shipton La (4,216 m)</strong> into the <strong>Barun valley</strong>, a protected valley of waterfalls, forests and high pastures.",
        "You walk up the Barun past Yangle Kharka to <strong>Langmale Kharka (4,410 m)</strong> and spend a day walking up to <strong>Shershong (4,615 m)</strong>, where the south face of Makalu fills the head of the valley, before returning down the Barun and over the passes to Num. It is a quieter, slightly easier alternative to the full base camp trek.",
      ],
      highlights: [
        ["The Barun Valley", "Walk one of the wildest valleys in Nepal, full of waterfalls, forest and wildlife."],
        ["Makalu from Shershong", "See the south face of Makalu (8,485 m) from the bend of the upper valley."],
        ["Shipton La (4,216 m)", "Cross the pass named after Eric Shipton, with views of Makalu and Kanchenjunga."],
        ["Wildlife", "Look for red pandas, musk deer, blue sheep and the Himalayan monal."],
        ["Lower Altitude", "The Makalu-Barun wilderness without the highest nights of the base camp trek."],
      ],
      faqs: [
        {
          question: "Do we see Makalu on the Barun Valley Trek?",
          answer: "Yes. Makalu appears from the Shipton La on clear mornings, and from Shershong, the turning point of the day walk from Langmale, its south face fills the head of the valley. You do not reach the base camp itself, which is a further three hours up the valley.",
        },
        {
          question: "Can we add Makalu Base Camp if we feel strong?",
          answer: "Yes. From Langmale it is one day to Makalu Base Camp, and the itinerary can be extended by two days to include a night there. Your guide can arrange this on the trail if the whole group is well acclimatised and the lodges have space; let us know before the trek if you think you will want it.",
        },
      ],
      hardest: {
        question: "How hard is the Barun Valley Trek?",
        answer: "It is moderate to challenging. The walking days are four to seven hours, the climb from Tashigaon to Khongma Danda gains almost 1,500 m and you cross two passes above 4,100 m in each direction. The highest night is at 4,410 m. You should be fit and comfortable on steep, rough trails.",
      },
      gallery: G.MAKALU_PHOTOS,
      galleryNote: NOTE_EAST,
      walkFrom: "Num, after the flight to Tumlingtar",
      walkTo: "Num",
      related: ["everest-base-camp-trek"],
    },
    (c, begin, end) => [...begin, ...MAKALU_IN, E.SHERSHONG_HIKE, E.LANGMALE_YANGLE, ...MAKALU_OUT, end],
  ),

  trek(
    {
      title: "Makalu Base Camp and Sherpani Col Trek",
      difficulty: "difficult",
      heroImage: G.SHERPANI_PHOTOS[0].id,
      permits: [MBNP, "Sagarmatha National Park entry permit", "Khumbu Pasang Lhamu Rural Municipality permit"],
      permitUsd: 90,
      next: "the flight to Tumlingtar",
      brief: "the crossing of the <strong>Sherpani Col (6,180 m)</strong>, the West Col and the <strong>Amphu Lapcha (5,845 m)</strong>",
      technical: true,
      send: "This trek has taken you from the Barun valley over the Sherpani Col, the West Col and the Amphu Lapcha into the Khumbu — one of the great high traverses of the Himalaya.",
      crux: "The crux is a mountaineering traverse: the <strong>Sherpani Col (6,180 m)</strong> and the West Col (6,135 m) in one day, with fixed ropes, an abseil down the West Col and camps above 5,400 m, followed two days later by the <strong>Amphu Lapcha (5,845 m)</strong>, steep ice on both sides.",
      overview: [
        "The <strong>Makalu Base Camp and Sherpani Col Trek</strong> is one of the great high traverses of the Nepal Himalaya, from the Barun valley to the Khumbu over three passes above 5,800 m. You follow the Makalu route from Tumlingtar over the Shipton La and up the Barun to <strong>Makalu Base Camp (4,870 m)</strong>, then go on as a small expedition, roped together, to Swiss Base Camp and the foot of the <strong>Sherpani Col</strong>.",
        "In a single long day you cross the <strong>Sherpani Col (6,180 m)</strong> and the West Col (6,135 m) into the remote upper Hongu basin, camp below Baruntse and at Panch Pokhari, and cross the <strong>Amphu Lapcha (5,845 m)</strong> to Chhukung in the Khumbu, walking out by Tengboche and Namche Bazaar to Lukla.",
      ],
      highlights: [
        ["Sherpani Col (6,180 m)", "Cross one of the highest and most committing passes in Nepal, roped together on fixed lines."],
        ["The Upper Hongu", "Camp in one of the most remote basins of the Himalaya, below Baruntse and Chamlang."],
        ["Amphu Lapcha (5,845 m)", "Cross the icy pass from the Hongu to the Imja valley and the Khumbu."],
        ["Makalu Base Camp", "Begin beneath the south face of Makalu (8,485 m) after a week in the Barun."],
        ["Barun to Khumbu", "Traverse from the Makalu region to the Everest region across three high passes."],
      ],
      faqs: [
        {
          question: "What climbing experience do I need for the Sherpani Col?",
          answer: "You should have climbed a trekking peak or had glacier training, and be confident with crampons, an ice axe, a harness, a jumar on a fixed line and abseiling. The cols are not technically hard by mountaineering standards, but they are very high, remote and committing. Our climbing guide runs a skills session at Makalu Base Camp and decides whether each person is ready.",
        },
        {
          question: "What if the weather stops the crossing?",
          answer: "The itinerary has reserve days at Sherpani Col Base Camp and Baruntse Base Camp. If the cols are not safe to cross, the group goes back down the Barun to Tumlingtar, and the extra transport and nights are at the group's cost. Weather on the cols is the main reason this crossing is attempted only in the best weeks of spring and autumn.",
        },
      ],
      hardest: {
        question: "How hard is the Makalu Base Camp and Sherpani Col Trek?",
        answer: "It is the hardest trek we offer — a mountaineering traverse rather than a trek. You camp for six nights above 5,000 m, cross two 6,000 m cols on fixed ropes in one long day and then the Amphu Lapcha. You need excellent fitness, high-altitude experience above 6,000 m and basic mountaineering skills.",
      },
      gallery: G.SHERPANI_PHOTOS,
      galleryNote: "Photos of glacier crossings, high passes and camps on similar routes in the Himalaya.",
      walkFrom: "Num, after the flight to Tumlingtar",
      walkTo: "Lukla, for the flight back to Kathmandu",
      related: ["three-high-passes-treks", "everest-base-camp-trek"],
    },
    (c, begin, end) => [
      ...begin,
      ...MAKALU_IN,
      E.LANGMALE_MBC,
      E.MBC_ACCLIM,
      E.MBC_SWISS,
      E.SWISS_SHERPANI_BC,
      E.SHERPANI_REST,
      E.SHERPANI_COL_DAY,
      E.BARUNTSE_REST,
      E.BARUNTSE_AMPHU_BC,
      AMPHU_LAPCHA_DAY,
      everest("chhukung-tengboche"),
      everest("tengboche-namche"),
      everest("namche-lukla"),
      FLY_OUT_LUKLA,
      end,
    ],
  ),
];
