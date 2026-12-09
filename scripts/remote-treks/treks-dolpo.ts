import { JOMSOM_POKHARA, KTM_POKHARA, POKHARA_KTM } from "./common";
import { POKHARA_DARBANG } from "./days-annapurna";
import * as D from "./days-dolpo";
import { trek, type RemoteTrek } from "./define";
import * as G from "./photos";

/** Section 4 of the list: Dolpo and Shey Phoksundo. */

const LOWER = "Lower Dolpo Restricted Area Permit";
const UPPER = "Upper Dolpo Restricted Area Permit";
const SPNP = "Shey Phoksundo National Park entry permit";
const ACAP = "Annapurna Conservation Area Permit (ACAP)";
const NOTE = "Photos of Tibetan villages, lakes and high camps on similar routes in the Himalaya.";
const SEND_DOLPO = "This trek has taken you into Dolpo, one of the last strongholds of traditional Tibetan culture in the Himalaya.";

/** Into Dolpo by air: Kathmandu to Nepalgunj, Juphal and Dunai. */
const FLY_IN = [D.KTM_NEPALGUNJ, D.NEPALGUNJ_JUPHAL_DUNAI];
const TO_PHOKSUNDO = [D.DUNAI_CHHEPKA, D.CHHEPKA_SUMDUWA, D.SUMDUWA_RINGMO, D.RINGMO_EXPLORE];
const UP_TARAP = [D.DUNAI_TARAKOT, D.TARAKOT_LAINI, D.LAINI_NAWARPANI, D.NAWARPANI_DHO, D.DHO_EXPLORE];
const DOWN_TARAP = [D.DHO_NAWARPANI, D.NAWARPANI_TARAKOT, D.TARAKOT_DUNAI, D.DUNAI_JUPHAL, D.JUPHAL_KTM];
const OUT_FROM_PHOKSUNDO = [D.RINGMO_CHHEPKA, D.CHHEPKA_JUPHAL, D.JUPHAL_KTM];
const TO_SHEY = [D.RINGMO_PHOKSUNDO_KHOLA, D.PK_NANGDALO_HC, D.NANGDALO_LA_DAY, D.SHEY_EXPLORE];
const CHHARKA_TO_POKHARA = [D.CHHARKA_EXPLORE, D.CHHARKA_NORBULUNG, D.NORBULUNG_SANGDA_HC, D.SANGDA_LA_DAY, D.GHALDEN_SANGDA, D.SANGDA_JOMSOM, JOMSOM_POKHARA, POKHARA_KTM];

export const DOLPO_TREKS: RemoteTrek[] = [
  trek(
    {
      title: "Upper Dolpo Trek",
      difficulty: "challenging",
      heroImage: G.DOLPO_HIGH_PHOTOS[0].id,
      permits: [UPPER, LOWER, SPNP],
      permitUsd: 565,
      next: "the flight to Nepalgunj",
      brief: "the high passes of Upper Dolpo, above all the <strong>Nangdalo La (5,360 m)</strong> and the <strong>Jeng La (5,120 m)</strong>",
      restrictedName: "Upper Dolpo Restricted Area Permit",
      rainShadow: true,
      send: SEND_DOLPO,
      crux: "The hardest days are the passes: the <strong>Nangdalo La (5,360 m)</strong> from Phoksundo to Shey, the Shey La (5,160 m) to Namgung and the <strong>Jeng La (5,120 m)</strong> back to the Tarap valley. Between them you spend a week above 4,000 m, mostly in camp, far from any road.",
      overview: [
        "The <strong>Upper Dolpo Trek</strong> is the classic circuit of the hidden land beyond the Himalaya made famous by Peter Matthiessen's <em>The Snow Leopard</em>. From Juphal you walk up the Suli Gad to the turquoise <strong>Phoksundo Lake</strong> and the Bon village of Ringmo, then along the cliff path of the western shore and over the <strong>Nangdalo La (5,360 m)</strong> to <strong>Shey Gompa</strong>, the Crystal Monastery, beneath the sacred Crystal Mountain.",
        "From Shey the route crosses into the barley valleys of the Nam Khong, to the red cliff monastery of Namgung and the great village of <strong>Saldang</strong>, and then south over the <strong>Jeng La (5,120 m)</strong> to Tokyu and Dho Tarap, returning down the gorge of the Tarap Khola to Dunai and Juphal.",
      ],
      highlights: [
        ["Phoksundo Lake", "Walk the famous cliff path above Nepal's deepest lake, an unbelievable turquoise beneath the Kanjiroba peaks."],
        ["Shey Gompa", "Two nights at the Crystal Monastery, with the hermitage of Tsakang above it."],
        ["Saldang", "Visit the largest village of Upper Dolpo, the home of the yak caravans to Tibet."],
        ["Three High Passes", "Cross the Nangdalo La (5,360 m), the Shey La (5,160 m) and the Jeng La (5,120 m)."],
        ["The Tarap Valley", "Return through Tokyu and Dho Tarap and the dramatic gorge of the Tarap Khola."],
      ],
      faqs: [
        {
          question: "How much is the Upper Dolpo permit?",
          answer: "The Upper Dolpo Restricted Area Permit costs US$500 per person for the first ten days and US$50 a day after that. This trek also needs the Lower Dolpo permit and the Shey Phoksundo National Park entry permit. All of them are included in the price, and restricted-area permits are issued only to groups of two or more with a licensed guide.",
        },
        {
          question: "Is Upper Dolpo a camping trek?",
          answer: "Mostly. There are simple lodges on the way to Phoksundo and in a few villages, but from Ringmo to Tokyu you camp with a full crew — cook, kitchen staff and porters carrying tents, food and fuel. A few villages such as Saldang and Dho Tarap now have small guesthouses, which we use where they are good.",
        },
      ],
      hardest: {
        question: "How hard is the Upper Dolpo Trek?",
        answer: "It is challenging. You walk on 18 days, cross three passes above 5,000 m and spend a week above 4,000 m, mostly in camp, in country days from the nearest road. Most days are five to seven hours. You should be fit, have trekked above 4,500 m before and be happy with simple camp life.",
      },
      gallery: G.DOLPO_HIGH_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Juphal, after the flights via Nepalgunj",
      walkTo: "Juphal",
      related: ["jomsom-muktinath-trek"],
    },
    (c, begin, end) => [
      ...begin,
      ...FLY_IN,
      ...TO_PHOKSUNDO,
      ...TO_SHEY,
      D.SHEY_NAMGUNG,
      D.NAMGUNG_SALDANG,
      D.SALDANG_JENG_PHEDI,
      D.JENG_LA_DAY,
      D.TOKYU_DHO,
      ...DOWN_TARAP,
      end,
    ],
  ),

  trek(
    {
      title: "Lower Dolpo Trek",
      difficulty: "challenging",
      heroImage: G.DOLPO_PHOTOS[3].id,
      permits: [LOWER, SPNP],
      permitUsd: 85,
      next: "the flight to Nepalgunj",
      brief: "the crossing of the <strong>Numa La (5,160 m)</strong> and the <strong>Baga La (5,169 m)</strong>",
      restrictedName: "Lower Dolpo Restricted Area Permit",
      rainShadow: true,
      send: SEND_DOLPO,
      crux: "The crux is the two passes between the Tarap valley and Phoksundo: the <strong>Numa La (5,160 m)</strong> and, the next day, the <strong>Baga La (5,169 m)</strong>, with a camp at Pelung Tang between them. The gorge of the Tarap Khola on the way in is long and exposed in places.",
      overview: [
        "The <strong>Lower Dolpo Trek</strong> is the classic loop of southern Dolpo, linking the high Tarap valley with Phoksundo Lake over two passes above 5,000 m. From Juphal and Dunai you walk up the Thuli Bheri to the old fortress village of Tarakot and into the gorge of the <strong>Tarap Khola</strong>, on cantilever bridges and cliff-hung trails, to <strong>Dho Tarap (4,090 m)</strong>, a Buddhist and Bon community in a wide valley of barley fields.",
        "From Dho you cross the <strong>Numa La (5,160 m)</strong> and the <strong>Baga La (5,169 m)</strong> to the turquoise water of <strong>Phoksundo Lake</strong>, with a full day at Ringmo before walking out down the Suli Gad to Juphal. It sees a fraction of the trekkers of the Annapurna or Everest regions.",
      ],
      highlights: [
        ["Phoksundo Lake", "End at Nepal's deepest lake, an extraordinary turquoise below the Kanjiroba peaks."],
        ["Dho Tarap", "Spend two nights in the high Tarap valley, with its gompas, chortens and the Crystal Mountain School."],
        ["Numa La and Baga La", "Cross two passes above 5,100 m with views from Dhaulagiri to the Kanjiroba range."],
        ["The Tarap Gorge", "Walk one of the most dramatic river gorges in Nepal, on cantilever bridges and cliff paths."],
        ["Ringmo", "Visit the Bon village on the lake shore and its 900-year-old Tshowa monastery."],
      ],
      faqs: [
        {
          question: "What is the difference between the Lower Dolpo Trek and the Lower Dolpo Circuit Trek?",
          answer: "Both walk the same loop over the Numa La and Baga La between Dho Tarap and Phoksundo. This trek goes anticlockwise, up the Tarap gorge first, which gives a gentler climb to the passes. The Lower Dolpo Circuit goes clockwise, starting with Phoksundo, and adds a day at Tokyu and a slower return through the Tarap gorge.",
        },
        {
          question: "Can I see snow leopards in Dolpo?",
          answer: "Dolpo is one of the best snow leopard habitats in the world, but they are very shy and rarely seen by trekkers. You are much more likely to see their prey, the blue sheep, often in large herds on the slopes around the passes, along with lammergeiers, Himalayan griffons and, around Phoksundo, musk deer.",
        },
      ],
      hardest: {
        question: "How hard is the Lower Dolpo Trek?",
        answer: "It is challenging. You walk on 13 days, five to nine hours a day, and cross two passes above 5,100 m on consecutive days. The nights from Laini to the Baga La are in camp. Two nights at Dho Tarap help your acclimatisation before the passes. You should be fit and ideally have trekked above 4,500 m before.",
      },
      gallery: G.DOLPO_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Dunai, after the flights via Nepalgunj to Juphal",
      walkTo: "Juphal",
      related: ["jomsom-muktinath-trek"],
    },
    (c, begin, end) => [
      ...begin,
      ...FLY_IN,
      ...UP_TARAP,
      D.DHO_NUMA_BC,
      D.NUMA_LA_DAY,
      D.BAGA_LA_DAY,
      D.BAGA_PHEDI_RINGMO,
      D.RINGMO_EXPLORE,
      ...OUT_FROM_PHOKSUNDO,
      end,
    ],
  ),

  trek(
    {
      title: "Shey Phoksundo Lake Trek",
      difficulty: "moderate",
      heroImage: G.DOLPO_PHOTOS[3].id,
      permits: [LOWER, SPNP],
      permitUsd: 65,
      next: "the flight to Nepalgunj",
      brief: "the climb to <strong>Phoksundo Lake (3,640 m)</strong>",
      restrictedName: "Lower Dolpo Restricted Area Permit",
      rainShadow: true,
      send: "This trek has taken you to Phoksundo, the turquoise lake at the heart of Dolpo, and the Bon village of Ringmo on its shore.",
      crux: "The hardest day is the climb from Sumduwa to Ringmo, which gains more than 500 m to the ridge above the Phoksundo waterfall before dropping to the lake. Otherwise the walking is five to seven hours a day on good trails.",
      overview: [
        "The <strong>Shey Phoksundo Lake Trek</strong> is the most rewarding short trek in Dolpo. From the airstrip at Juphal you walk up the forested gorge of the Suli Gad, past villages of flat-roofed houses and the Amchi hospital at Sumduwa, to the ridge above the <strong>Phoksundo waterfall</strong>, the highest in Nepal, and the first sight of <strong>Phoksundo Lake</strong>.",
        "The lake is almost 150 m deep and an astonishing turquoise, with the snow peaks of the Kanjiroba range beyond. You spend two nights at the Bon village of <strong>Ringmo (3,640 m)</strong> on its shore, with a day to visit the 900-year-old Tshowa monastery and walk the cliff path of the western shore, before returning to Juphal.",
      ],
      highlights: [
        ["Phoksundo Lake", "Two nights beside Nepal's deepest lake, an unbelievable turquoise in a ring of mountains."],
        ["Phoksundo Waterfall", "See the highest waterfall in Nepal, pouring out of the lake's natural dam."],
        ["Ringmo and Tshowa", "Visit a Bon village and a monastery more than 900 years old on the lake shore."],
        ["The Snow Leopard Trail", "Walk part of the cliff path described in Peter Matthiessen's The Snow Leopard."],
        ["Shey Phoksundo National Park", "Trek through Nepal's largest national park, home to blue sheep, musk deer and snow leopards."],
      ],
      faqs: [
        {
          question: "Are there lodges on the Shey Phoksundo trek?",
          answer: "Yes. The route to Phoksundo now has simple lodges at Dunai, Chhepka, Sumduwa, Ringmo and Juphal, so this trek is a teahouse trek with no camping. Rooms are basic, with blankets and shared toilets, and menus are short, but the lodges are warm and friendly.",
        },
        {
          question: "Can I swim in Phoksundo Lake?",
          answer: "No. The lake is sacred to the Bon and Buddhist people of Ringmo, and swimming and boating are not allowed. It is also very cold. You can walk along the eastern shore to the Tshowa monastery and a short way along the western cliff path for the views down the lake.",
        },
      ],
      hardest: {
        question: "How hard is the Shey Phoksundo Lake Trek?",
        answer: "It is moderate. The walking days are five to seven hours on good trails, and the highest point is the lake at 3,640 m, with two nights there. There are no passes. The flights to Juphal can be delayed by weather, so be ready to wait a day.",
      },
      gallery: G.DOLPO_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Juphal, after the flights via Nepalgunj",
      walkTo: "Juphal",
      related: ["jomsom-muktinath-trek", "langtang-valley-trek-10-days"],
    },
    (c, begin, end) => [...begin, ...FLY_IN, ...TO_PHOKSUNDO, ...OUT_FROM_PHOKSUNDO, end],
  ),

  trek(
    {
      title: "Shey Gompa and Crystal Mountain Trek",
      difficulty: "challenging",
      heroImage: G.DOLPO_HIGH_PHOTOS[1].id,
      permits: [UPPER, LOWER, SPNP],
      permitUsd: 565,
      next: "the flight to Nepalgunj",
      brief: "the crossing of the <strong>Nangdalo La (5,360 m)</strong> twice",
      restrictedName: "Upper Dolpo Restricted Area Permit",
      rainShadow: true,
      send: "This trek has taken you to Shey Gompa, the Crystal Monastery, and around the sacred Crystal Mountain in the heart of Upper Dolpo.",
      crux: "The hardest days are the two crossings of the <strong>Nangdalo La (5,360 m)</strong> between Phoksundo and Shey, each a steep climb of 700 m on scree and sometimes snow, and the long descent from the high camp back to Ringmo.",
      overview: [
        "The <strong>Shey Gompa and Crystal Mountain Trek</strong> goes to the spiritual heart of Upper Dolpo and back. You walk up from Juphal to <strong>Phoksundo Lake</strong> and Ringmo, follow the cliff path of the western shore and the empty valley of the Phoksundo Khola, and cross the <strong>Nangdalo La (5,360 m)</strong> to <strong>Shey Gompa</strong>, the Crystal Monastery, founded in the 11th century.",
        "Three nights at Shey give you a day at the cliff hermitage of <strong>Tsakang</strong> and a day on the pilgrims' circuit of the <strong>Crystal Mountain</strong>, whose rocks glitter with quartz and fossils. You return over the pass to Phoksundo and down to Juphal — a shorter way into Upper Dolpo than the full circuit.",
      ],
      highlights: [
        ["Shey Gompa", "Three nights at the Crystal Monastery, the place Peter Matthiessen wrote about in The Snow Leopard."],
        ["The Crystal Mountain", "Walk the pilgrims' circuit of the sacred peak, its rocks glittering with quartz and fossils."],
        ["Tsakang Gompa", "Climb to the cliff hermitage above Shey where lamas have meditated for centuries."],
        ["Nangdalo La (5,360 m)", "Cross the pass into Upper Dolpo, with views of the high, dry valleys beyond the Himalaya."],
        ["Phoksundo Lake", "Walk the cliff path above the turquoise lake and stay in the Bon village of Ringmo."],
      ],
      faqs: [
        {
          question: "When is the Shey festival?",
          answer: "The great Shey festival is held every twelve years, in the Year of the Dragon of the Tibetan calendar; the last was in 2024. Thousands of people from all over Dolpo gather at Shey to walk the circuit of the Crystal Mountain. Outside the festival you are likely to have the monastery almost to yourselves.",
        },
        {
          question: "Why is it called the Crystal Mountain?",
          answer: "Shey Ri, the mountain behind the monastery, is streaked with veins of quartz and full of fossils from the time when Dolpo lay under the sea. In local legend it was the home of a mountain god subdued by the Buddhist master Drutob Senge Yeshe, who founded the monastery. Walking around it is said to cleanse the sins of a lifetime.",
        },
      ],
      hardest: {
        question: "How hard is the Shey Gompa and Crystal Mountain Trek?",
        answer: "It is challenging. You cross the 5,360 m Nangdalo La twice and spend five nights camping above 4,300 m. The walking days are five to eight hours, and the route beyond Ringmo has no lodges or villages. You should be fit and ideally have trekked above 4,500 m before.",
      },
      gallery: G.DOLPO_HIGH_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Juphal, after the flights via Nepalgunj",
      walkTo: "Juphal",
      related: ["jomsom-muktinath-trek"],
    },
    (c, begin, end) => [
      ...begin,
      ...FLY_IN,
      ...TO_PHOKSUNDO,
      ...TO_SHEY,
      D.SHEY_KORA_DAY,
      D.SHEY_NANGDALO_HC,
      D.NANGDALO_HC_RINGMO,
      ...OUT_FROM_PHOKSUNDO,
      end,
    ],
  ),

  trek(
    {
      title: "Upper Dolpo to Jomsom Trek",
      difficulty: "difficult",
      heroImage: G.DOLPO_HIGH_PHOTOS[3].id,
      permits: [UPPER, LOWER, SPNP, ACAP],
      permitUsd: 790,
      next: "the flight to Nepalgunj",
      brief: "the long traverse from Shey to Mustang, ending with the <strong>Sangda La (5,560 m)</strong>",
      restrictedName: "Upper Dolpo Restricted Area Permit",
      rainShadow: true,
      send: "This trek has taken you right across Upper Dolpo, from Phoksundo Lake to the Kali Gandaki, on the old trade routes between Tibet and Nepal.",
      crux: "The hardest part is the end of the traverse: two nights at 4,750 m and 5,000 m and the crossing of the <strong>Niwar La (5,152 m)</strong> and <strong>Sangda La (5,560 m)</strong> in one long day, often in snow, after more than two weeks of camping. The Nangdalo La (5,360 m) and the Mola La (5,030 m) come earlier.",
      overview: [
        "The <strong>Upper Dolpo to Jomsom Trek</strong> is one of the great Himalayan traverses: four weeks across the hidden land of Dolpo from Phoksundo Lake to the Kali Gandaki in Mustang, on the trade routes of the yak caravans. After Phoksundo and the <strong>Nangdalo La (5,360 m)</strong> you reach <strong>Shey Gompa</strong> and the Crystal Mountain, and cross to the cliff monastery of Namgung and the great village of <strong>Saldang</strong>.",
        "From Saldang you head east through Khoma, Shimen and the wide Panzang valley to <strong>Tinje</strong>, then south over the <strong>Mola La (5,030 m)</strong> to the walled village of <strong>Chharka Bhot</strong>, and over the <strong>Niwar La</strong> and <strong>Sangda La (5,560 m)</strong> to the tiny village of Sangda and down to Jomsom, flying out to Pokhara.",
      ],
      highlights: [
        ["A Traverse of Dolpo", "Cross the whole of Upper Dolpo from Phoksundo Lake to the Kali Gandaki on the old caravan routes."],
        ["Shey and Saldang", "Visit the Crystal Monastery and the largest village of Upper Dolpo."],
        ["The Panzang Valley", "Walk through Shimen and Tinje, villages of barley fields and old monasteries close to Tibet."],
        ["Chharka Bhot", "Stay in the walled village on the trade route between Dolpo and Mustang."],
        ["Sangda La (5,560 m)", "Cross into Mustang on one of the highest passes of the trek, with the Annapurnas ahead."],
      ],
      faqs: [
        {
          question: "How long is the Upper Dolpo to Jomsom Trek?",
          answer: "This itinerary is 28 days door to door, with 22 days of walking. The traverse from Shey to Jomsom has no roads and very few villages, so there is no quick way out once you leave Phoksundo. It includes rest days at Ringmo, Shey and Chharka, and the passes can add a day if the weather turns.",
        },
        {
          question: "Which permits does the traverse need?",
          answer: "The Upper Dolpo Restricted Area Permit (US$500 for ten days and US$50 a day after), the Lower Dolpo permit, the Shey Phoksundo National Park entry permit and, for the Mustang side, the Annapurna Conservation Area Permit. All are included. Restricted-area permits are issued only to groups of two or more with a licensed guide.",
        },
      ],
      hardest: {
        question: "How hard is the Upper Dolpo to Jomsom Trek?",
        answer: "It is one of the hardest treks in Nepal. You walk on 22 days, cross five passes above 5,000 m, the highest the Sangda La at 5,560 m, and camp for almost two weeks in remote, high country. You need excellent fitness, experience above 5,000 m and a liking for long days in empty landscapes.",
      },
      gallery: G.DOLPO_HIGH_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Juphal, after the flights via Nepalgunj",
      walkTo: "Jomsom in Mustang",
      related: ["jomsom-muktinath-trek"],
    },
    (c, begin, end) => [
      ...begin,
      ...FLY_IN,
      ...TO_PHOKSUNDO,
      ...TO_SHEY,
      D.SHEY_NAMGUNG,
      D.NAMGUNG_SALDANG,
      D.SALDANG_KHOMA,
      D.KHOMA_SHIMEN,
      D.SHIMEN_TINJE,
      D.TINJE_RAPKA,
      D.RAPKA_CHHARKA,
      ...CHHARKA_TO_POKHARA,
      end,
    ],
  ),

  trek(
    {
      title: "Lower Dolpo Circuit Trek",
      difficulty: "challenging",
      heroImage: G.DOLPO_PHOTOS[0].id,
      permits: [LOWER, SPNP],
      permitUsd: 85,
      next: "the flight to Nepalgunj",
      brief: "the crossing of the <strong>Baga La (5,169 m)</strong> and the <strong>Numa La (5,160 m)</strong>",
      restrictedName: "Lower Dolpo Restricted Area Permit",
      rainShadow: true,
      send: SEND_DOLPO,
      crux: "The hardest day is the crossing of the <strong>Numa La (5,160 m)</strong> from Pelung Tang to Dho Tarap, around nine hours, the day after the <strong>Baga La (5,169 m)</strong>. Going clockwise you reach the passes sooner, so the two nights at Ringmo matter.",
      overview: [
        "The <strong>Lower Dolpo Circuit Trek</strong> walks the full loop of southern Dolpo clockwise, at an unhurried pace. You start with the turquoise <strong>Phoksundo Lake</strong> and two nights in the Bon village of Ringmo, then cross the <strong>Baga La (5,169 m)</strong> and the <strong>Numa La (5,160 m)</strong> into the high Tarap valley, with its barley fields, gompas and chortens.",
        "At <strong>Dho Tarap (4,090 m)</strong> you spend three nights, with a day to explore the village and a day up the valley to <strong>Tokyu</strong> and its old monastery, before walking out down the gorge of the Tarap Khola, on cantilever bridges and cliff paths, to Tarakot, Dunai and Juphal.",
      ],
      highlights: [
        ["Phoksundo First", "Two nights at the turquoise lake and the Bon village of Ringmo at the start of the circuit."],
        ["Baga La and Numa La", "Cross two passes above 5,100 m from Phoksundo to the Tarap valley."],
        ["Three Nights in Tarap", "Spend time in Dho Tarap and walk up the valley to Tokyu and its monastery."],
        ["The Tarap Gorge", "Walk out down one of the most dramatic gorges in Nepal to the fortress village of Tarakot."],
        ["Shey Phoksundo National Park", "Look for blue sheep, lammergeiers and the tracks of snow leopards on the passes."],
      ],
      faqs: [
        {
          question: "Why walk the circuit clockwise?",
          answer: "Going clockwise you see Phoksundo at the start, cross the passes while you are fresh, and finish with the easier walk down the Tarap gorge. The disadvantage is a quicker climb to the passes, which is why this itinerary spends two nights at Ringmo and three at Dho Tarap. The Lower Dolpo Trek walks the same loop anticlockwise.",
        },
        {
          question: "What is the Crystal Mountain School in Dho Tarap?",
          answer: "It is a school built in the 1990s with help from foreign supporters so that children from the Tarap valley could study close to home, teaching in Nepali, English and Tibetan. Visitors are usually welcome to see it; your guide asks the teachers first. Many trekkers bring school supplies, which we can help you buy in Kathmandu.",
        },
      ],
      hardest: {
        question: "How hard is the Lower Dolpo Circuit Trek?",
        answer: "It is challenging. You walk on 14 days, cross the Baga La and Numa La, both above 5,100 m, on consecutive days, and camp at Baga La Phedi, Pelung Tang and in the Tarap gorge. The Numa La day is around nine hours. You should be fit and ideally have trekked above 4,500 m before.",
      },
      gallery: G.DOLPO_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Dunai, after the flights via Nepalgunj to Juphal",
      walkTo: "Juphal",
      related: ["jomsom-muktinath-trek"],
    },
    (c, begin, end) => [
      ...begin,
      ...FLY_IN,
      ...TO_PHOKSUNDO,
      D.RINGMO_BAGA_PHEDI,
      D.BAGA_LA_EAST,
      D.NUMA_LA_EAST,
      D.DHO_EXPLORE,
      D.TOKYU_HIKE,
      ...DOWN_TARAP,
      end,
    ],
  ),

  trek(
    {
      title: "Dho Tarap Trek",
      difficulty: "moderate",
      heroImage: G.DOLPO_PHOTOS[2].id,
      permits: [LOWER, SPNP],
      permitUsd: 85,
      next: "the flight to Nepalgunj",
      brief: "the walk up the gorge of the <strong>Tarap Khola</strong> to <strong>Dho Tarap (4,090 m)</strong>",
      restrictedName: "Lower Dolpo Restricted Area Permit",
      rainShadow: true,
      send: "This trek has taken you to the Tarap valley, one of the highest and most traditional farming valleys in Nepal.",
      crux: "There are no passes. The hardest part is the gorge of the Tarap Khola, with long days on narrow, cliff-hung trails and cantilever bridges, and the gain in height to Dho Tarap (4,090 m) and Tokyu (4,209 m).",
      overview: [
        "The <strong>Dho Tarap Trek</strong> follows one of the most dramatic river gorges in Nepal to the high, hidden valley of Tarap in Dolpo. From Dunai you walk up the Thuli Bheri to the old fortress village of <strong>Tarakot</strong>, then into the gorge of the <strong>Tarap Khola</strong>, on cliff paths and cantilever bridges, camping beneath overhanging rocks.",
        "The gorge opens into the wide Tarap valley, with barley fields, chortens and the Buddhist and Bon village of <strong>Dho Tarap (4,090 m)</strong>, home to the Ribo Bhumpa gompa and the Crystal Mountain School. You spend three nights there, with a day up the valley to <strong>Tokyu</strong>, before returning the same way to Juphal.",
      ],
      highlights: [
        ["Dho Tarap (4,090 m)", "Three nights in one of the highest and most traditional farming villages in Nepal."],
        ["The Tarap Gorge", "Walk a gorge of cliff paths, cantilever bridges and overhanging rocks."],
        ["Tokyu", "Visit the old monastery of the upper Tarap valley, below the peaks of the Tibetan border."],
        ["Ribo Bhumpa", "See the great white chorten and gompa above Dho, and the Bon monastery across the valley."],
        ["No Passes", "A high-altitude trek into Dolpo without crossing a pass above 5,000 m."],
      ],
      faqs: [
        {
          question: "Can the Dho Tarap Trek be combined with Phoksundo Lake?",
          answer: "Yes, over the Numa La (5,160 m) and Baga La (5,169 m), which makes the Lower Dolpo Trek or the Lower Dolpo Circuit Trek. This trek returns the same way down the Tarap gorge instead, avoiding the passes, for those who want to see Tarap without a crossing above 5,000 m.",
        },
        {
          question: "What do people grow in the Tarap valley?",
          answer: "Barley, buckwheat, potatoes and mustard, in walled fields at over 4,000 m — among the highest farmland in the world. Families also herd yaks, sheep and goats, and trade with Tibet and the lower valleys. In winter many move down to Tarakot and Dunai, and the valley is almost empty.",
        },
      ],
      hardest: {
        question: "How hard is the Dho Tarap Trek?",
        answer: "It is moderate. There are no passes, but the gorge of the Tarap Khola has long days of six to eight hours on narrow, exposed trails, and Dho Tarap is at 4,090 m. Three nights there give you time to acclimatise. You should be fit and comfortable on steep, rough ground.",
      },
      gallery: G.DOLPO_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Dunai, after the flights via Nepalgunj to Juphal",
      walkTo: "Juphal",
      related: ["jomsom-muktinath-trek"],
    },
    (c, begin, end) => [...begin, ...FLY_IN, ...UP_TARAP, D.TOKYU_HIKE, ...DOWN_TARAP, end],
  ),

  trek(
    {
      title: "Beni to Dolpo Trek",
      difficulty: "challenging",
      heroImage: G.GURJA_PHOTOS[0].id,
      permits: ["Dhorpatan Hunting Reserve entry permit", LOWER, SPNP],
      permitUsd: 70,
      next: "the drive to Pokhara",
      brief: "the crossing of the <strong>Jang La (4,535 m)</strong> into Dolpo",
      restrictedName: "Lower Dolpo Restricted Area Permit",
      send: "This trek has taken you on the old trade route from Beni through the Dhorpatan Hunting Reserve and over the Jang La into Dolpo.",
      crux: "The hardest day is the crossing of the <strong>Jang La (4,535 m)</strong> from the camp below it to Tarakot: a climb of more than 700 m and a descent of 2,000 m, around eight hours. The days between Dhorpatan and the pass are long and remote.",
      overview: [
        "The <strong>Beni to Dolpo Trek</strong> follows the old trade route from the Kali Gandaki to Dolpo through some of the least-visited country in Nepal. From the roadhead at Darbang above Beni you walk west through Magar villages and over the <strong>Jaljala Pass (3,390 m)</strong>, with Dhaulagiri and Gurja Himal behind you, to the grasslands of <strong>Dhorpatan</strong>, Nepal's only hunting reserve, with its Tibetan refugee settlement.",
        "From Dhorpatan the route heads north through forest and remote villages to Pelma and the <strong>Jang La (4,535 m)</strong>, the pass into Dolpo, and drops to the fortress village of Tarakot on the Thuli Bheri. You walk on to Dunai and fly out from Juphal.",
      ],
      highlights: [
        ["Into Dolpo on Foot", "Walk the old trade route from the Kali Gandaki into Dolpo instead of flying in."],
        ["Dhorpatan", "Spend two nights on the grasslands of Nepal's only hunting reserve, with its Tibetan settlement."],
        ["Jaljala Pass (3,390 m)", "Cross a grassy ridge with Dhaulagiri, Gurja Himal and Churen Himal on the skyline."],
        ["Jang La (4,535 m)", "Cross the pass into Dolpo with the Kanjiroba range ahead."],
        ["Tarakot", "Arrive at the old fortress village of the Thuli Bheri, the first village of Dolpo."],
      ],
      faqs: [
        {
          question: "What is the Dhorpatan Hunting Reserve?",
          answer: "It is a protected area of forest and grassland in the Dhaulagiri range, set up in 1987 to manage the hunting of blue sheep and Himalayan tahr under licence. For trekkers it is simply a quiet, beautiful reserve with wildlife, birds and the Tibetan refugee settlement at Dhorpatan. The entry permit is included.",
        },
        {
          question: "Why start at Darbang rather than Beni?",
          answer: "Beni is the bazaar town at the mouth of the Myagdi valley, and the old route to Dolpo starts there. Today a road runs up the valley to Darbang, so the walking starts there and the first day is spent in the jeep from Pokhara through Beni. The route beyond Darbang is still on foot all the way to Dolpo.",
        },
      ],
      hardest: {
        question: "How hard is the Beni to Dolpo Trek?",
        answer: "It is challenging. You walk on 10 days, often six to eight hours, through very remote country with few villages and several camping nights. The Jang La day has a climb of more than 700 m to 4,535 m and a descent of 2,000 m. You should be fit and used to long days on rough trails.",
      },
      gallery: G.GURJA_PHOTOS,
      galleryNote: "Photos of villages, forest and ridges in the hills of western Nepal.",
      walkFrom: "Darbang, above Beni in the Myagdi valley",
      walkTo: "Juphal in Dolpo",
      related: ["mohare-danda-trek"],
    },
    (c, begin, end) => [
      ...begin,
      KTM_POKHARA,
      POKHARA_DARBANG,
      D.DARBANG_LAMSUNG,
      D.LAMSUNG_GURJAGHAT,
      D.GURJAGHAT_DHORPATAN,
      D.DHORPATAN_EXPLORE,
      D.DHORPATAN_TAKUR,
      D.TAKUR_PELMA,
      D.PELMA_JANG_PHEDI,
      D.JANG_LA_DAY,
      D.TARAKOT_DUNAI,
      D.DUNAI_JUPHAL,
      D.JUPHAL_KTM,
      end,
    ],
  ),

  trek(
    {
      title: "Dolpo and Mustang Trek",
      difficulty: "difficult",
      heroImage: G.DOLPO_HIGH_PHOTOS[2].id,
      permits: [UPPER, LOWER, SPNP, ACAP],
      permitUsd: 590,
      next: "the flight to Nepalgunj",
      brief: "the crossing from Tarap to Chharka over the <strong>Mola La (5,030 m)</strong> and into Mustang over the <strong>Sangda La (5,560 m)</strong>",
      restrictedName: "Upper Dolpo Restricted Area Permit",
      rainShadow: true,
      send: "This trek has taken you from the Tarap valley of Dolpo across Chharka and the Sangda La into Mustang, on the old salt routes between the two lands.",
      crux: "The hardest part is the end: the high camps at Norbulung (4,755 m) and below the Sangda La (5,000 m), and the crossing of the <strong>Niwar La (5,152 m)</strong> and <strong>Sangda La (5,560 m)</strong> in one long day, often in snow. The Mola La (5,030 m) comes first, between Tarap and Chharka.",
      overview: [
        "The <strong>Dolpo and Mustang Trek</strong> links two of the great trans-Himalayan lands of Nepal on the salt routes between them. From Juphal and Dunai you walk up the gorge of the Tarap Khola to the high valley of <strong>Dho Tarap</strong>, then east past Tokyu and over the <strong>Mola La (5,030 m)</strong> to <strong>Chharka Bhot</strong>, a walled village of Upper Dolpo on the old trade route to Mustang.",
        "From Chharka you cross the empty desert of the Chharka Tulsi Khola to camps at Norbulung and below the passes, and the <strong>Niwar La</strong> and <strong>Sangda La (5,560 m)</strong> into Mustang, descending to the tiny village of Sangda and over the Bima Lojun La to Jomsom, flying out to Pokhara.",
      ],
      highlights: [
        ["Dolpo to Mustang", "Walk from the Tarap valley to the Kali Gandaki on the old salt trade routes."],
        ["Dho Tarap", "Spend two nights in the high Buddhist and Bon village of the Tarap valley."],
        ["Chharka Bhot", "Stay in a walled village of Upper Dolpo on the trade route to Mustang."],
        ["Sangda La (5,560 m)", "Cross into Mustang with the Dhaulagiri and Annapurna ranges ahead."],
        ["Sangda and Jomsom", "Come down through one of the most remote villages in Nepal to the Kali Gandaki."],
      ],
      faqs: [
        {
          question: "How is this different from the Upper Dolpo to Jomsom Trek?",
          answer: "Both end with the same crossing from Chharka over the Sangda La to Jomsom. This trek reaches Chharka from the south, through the Tarap gorge and Dho Tarap, in a shorter 20 days. The Upper Dolpo to Jomsom Trek goes the long way round through Phoksundo, Shey, Saldang and Tinje, in 28 days.",
        },
        {
          question: "Is Chharka part of Upper Dolpo?",
          answer: "Yes. Chharka Bhot lies in the restricted area of Upper Dolpo, so this trek needs the Upper Dolpo permit (US$500 for the first ten days and US$50 a day after) as well as the Lower Dolpo permit, the national park permit and, for the Mustang side, the ACAP permit. All are included.",
        },
      ],
      hardest: {
        question: "How hard is the Dolpo and Mustang Trek?",
        answer: "It is very hard. You walk on 14 days, cross the Mola La (5,030 m), the Niwar La (5,152 m) and the Sangda La (5,560 m), and camp at up to 5,000 m in very remote country. You need excellent fitness, experience above 5,000 m and comfort with long days in high, empty landscapes.",
      },
      gallery: G.DOLPO_HIGH_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Dunai, after the flights via Nepalgunj to Juphal",
      walkTo: "Jomsom in Mustang",
      related: ["jomsom-muktinath-trek"],
    },
    (c, begin, end) => [...begin, ...FLY_IN, ...UP_TARAP, D.DHO_MOLA_HC, D.MOLA_LA_DAY, ...CHHARKA_TO_POKHARA, end],
  ),
];
