import { everest, FLY_OUT_LUKLA } from "./common";
import * as K from "./days-khumbu";
import { trek, type RemoteTrek } from "./define";
import * as G from "./photos";

/** Section 6 of the list: the remote trails of the Makalu, Everest and Khumbu region, with Rolwaling and Numbur. */

const MBNP = "Makalu-Barun National Park entry permit";
const KPL = "Khumbu Pasang Lhamu Rural Municipality permit";
const SNP = "Sagarmatha National Park entry permit";
const ROLWALING_RAP = "Gaurishankar and Lamabagar Restricted Area Permit";
const GCAP = "Gaurishankar Conservation Area Permit (GCAP)";
const NOTE = "Photos of high passes, glacial lakes and camps in the Everest region and on similar routes.";

const TO_KHARE = [K.FLY_LUKLA_CHUTANGA, K.CHUTANGA_ACCLIM, K.CHUTANGA_THULI, K.THULI_KOTHE, K.KOTHE_THANGNAK, K.THANGNAK_KHARE, K.KHARE_ACCLIM];
const KHARE_TO_KTM = [K.KHARE_KOTHE, K.KOTHE_THULI, K.THULI_LUKLA, FLY_OUT_LUKLA];
const INTO_HONGU = [K.KHARE_KONGME, K.KONGME_SETO, K.SETO_PANCH];
const KHUMBU_OUT = [everest("chhukung-tengboche"), everest("tengboche-namche"), everest("namche-lukla"), FLY_OUT_LUKLA];
const UP_ROLWALING = [K.KTM_GONGAR, K.GONGAR_SIMIGAON, K.SIMIGAON_DONGANG, K.DONGANG_BEDING, K.BEDING_ACCLIM, K.BEDING_NA, K.TSHO_ROLPA_HIKE];
const OVER_TASHI_LAPCHA = [K.NA_TRAKARDING, K.TRAKARDING_NGOLE, K.NGOLE_HC, K.TASHI_LAPCHA_DAY, K.THENGBO_THAME];

const merraFaq = {
  question: "Do I need to climb Mera Peak on this trek?",
  answer: "No. This trek goes to the Hinku valley and the base of Mera without a summit attempt, so no climbing permit is needed. Mera Peak (6,476 m), the highest trekking peak in Nepal, can be added with a high camp and a summit day, two or three extra days, a climbing permit and some glacier training — ask us about our Mera Peak climb.",
};

export const KHUMBU_TREKS: RemoteTrek[] = [
  trek(
    {
      title: "Hinku Valley Trek",
      difficulty: "challenging",
      heroImage: G.KHUMBU_PHOTOS[3].id,
      permits: [MBNP, KPL],
      permitUsd: 45,
      next: "the flight to Lukla",
      brief: "the climb to <strong>Khare (5,045 m)</strong> and the crossing of the <strong>Zatrwa La (4,610 m)</strong> on the way out",
      send: "This trek has taken you through the wild Hinku valley to the foot of Mera Peak, far from the crowds of the Everest trail.",
      crux: "The hardest days are the climb to <strong>Khare (5,045 m)</strong> below the Mera Glacier and the crossing of the <strong>Zatrwa La (4,610 m)</strong> back to Lukla, with its long, steep descent. The low route in, through Pangkongma and Chhatra Khola, climbs and drops a great deal.",
      overview: [
        "The <strong>Hinku Valley Trek</strong> explores one of the wildest valleys of the Everest region, east of the Khumbu and below <strong>Mera Peak (6,476 m)</strong>. Instead of the usual steep crossing of the Zatrwa La straight from Lukla, you walk in by the low route: south to Paiya, over the Kari La to the Sherpa village of <strong>Pangkongma</strong>, along the ridges to Ramailo Danda and down into the deep forest of the lower Hinku at Chhatra Khola.",
        "The trail then follows the Hinku Drangka up to Kothe, the cave gompa at Lungsumgba and the pastures of Thangnak to <strong>Khare (5,045 m)</strong>, beneath the Mera Glacier, with a day there to acclimatise. You return down the valley and over the <strong>Zatrwa La (4,610 m)</strong> to Lukla — a loop of the Hinku that sees few other trekkers.",
      ],
      highlights: [
        ["The Hinku Valley", "Walk one of the wildest valleys of the Everest region, through forest home to red pandas."],
        ["Khare (5,045 m)", "Reach the highest lodges of the Hinku, beneath the Mera Glacier."],
        ["The Low Route In", "Approach through Pangkongma, Ramailo Danda and the forest of Chhatra Khola, for gentle acclimatisation."],
        ["Zatrwa La (4,610 m)", "Cross the pass back to Lukla with views of Mera, Kangtega and Thamserku."],
        ["Lungsumgba Gompa", "Visit the small gompa under a rock with an ancient painting of Mera Peak."],
      ],
      faqs: [
        merraFaq,
        {
          question: "Why walk in by the low route?",
          answer: "The direct route from Lukla to the Hinku crosses the Zatrwa La (4,610 m) on the second day, which is a big jump in height. Walking in by Paiya, Pangkongma and Chhatra Khola takes four days but stays below 3,300 m until Kothe, so you acclimatise gradually, see the Sherpa and Rai villages of the ridges and walk a forest few trekkers see.",
        },
      ],
      hardest: {
        question: "How hard is the Hinku Valley Trek?",
        answer: "It is challenging. The walking days are three to six hours, but the low route climbs and drops a great deal, Khare is above 5,000 m, and the Zatrwa La day on the way out is steep, with a descent of more than 1,700 m. You should be fit and ideally have trekked above 4,500 m before.",
      },
      gallery: G.KHUMBU_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Lukla, after the flight from Kathmandu",
      walkTo: "Lukla",
      related: ["everest-base-camp-trek", "three-high-passes-treks"],
    },
    (c, begin, end) => [
      ...begin,
      K.FLY_LUKLA_PAIYA,
      K.PAIYA_PANGKONGMA,
      K.PANGKONGMA_RAMAILO,
      K.RAMAILO_CHHATRA,
      K.CHHATRA_KOTHE,
      K.KOTHE_THANGNAK,
      K.THANGNAK_KHARE,
      K.KHARE_ACCLIM,
      ...KHARE_TO_KTM,
      end,
    ],
  ),

  trek(
    {
      title: "Hongu Valley Trek",
      difficulty: "difficult",
      heroImage: G.KHUMBU_PHOTOS[2].id,
      permits: [MBNP, KPL],
      permitUsd: 45,
      next: "the flight to Lukla",
      brief: "the glacier crossing of the <strong>Mera La (5,415 m)</strong> into the Hongu and back",
      technical: true,
      send: "This trek has taken you over the Mera La into the Hongu, one of the most remote basins of the Himalaya, below Baruntse and Chamlang.",
      crux: "The crux is the <strong>Mera La (5,415 m)</strong>, crossed twice on the Mera Glacier, roped together and in crampons, with a steep, rocky descent on the Hongu side. Between the crossings you camp for five nights above 4,800 m, three of them above 5,000 m.",
      overview: [
        "The <strong>Hongu Valley Trek</strong> crosses from the Hinku into the <strong>Hongu</strong>, an empty valley of glaciers and lakes between Mera, Chamlang and Baruntse that very few people ever see. You fly to Lukla, acclimatise at Chutanga, cross the Zatrwa La into the Hinku and walk up to <strong>Khare</strong> beneath the Mera Glacier.",
        "From Khare you climb the glacier, roped together, to the <strong>Mera La (5,415 m)</strong> and descend into the Hongu, camping at Kongme Dingma and Seto Pokhari on the way to the five lakes of <strong>Panch Pokhari (5,400 m)</strong>, ringed by Baruntse, Chamlang and the Amphu Lapcha. After a day in the basin you return over the Mera La to Khare and walk out to Lukla.",
      ],
      highlights: [
        ["The Hongu Basin", "Camp in one of the most remote valleys of the Himalaya, ringed by Baruntse and Chamlang."],
        ["Mera La (5,415 m)", "Cross the broad glacier pass between the Hinku and the Hongu, roped together."],
        ["Panch Pokhari (5,400 m)", "Spend two nights beside the five lakes of the upper Hongu."],
        ["Khare", "Stay in the highest lodges of the Hinku, beneath the Mera Glacier."],
        ["Chamlang's Walls", "Walk beneath the huge walls of Chamlang (7,319 m) in the empty Hongu valley."],
      ],
      faqs: [
        merraFaq,
        {
          question: "Is the Mera La technical?",
          answer: "Not difficult, but it is a glacier crossing. The Mera Glacier is gentle on the Hinku side but has hidden crevasses, so the group walks roped together in crampons, and the descent on the Hongu side is steep and rocky, sometimes with a fixed rope. Crampons, harness and rope are supplied, and your guide shows everyone how to use them at Khare.",
        },
      ],
      hardest: {
        question: "How hard is the Hongu Valley Trek?",
        answer: "It is very demanding. You cross the Mera La glacier twice, spend five nights camping above 4,800 m in a valley with no settlements and walk up to eight hours a day at high altitude. You need very good fitness, experience above 5,000 m and to be comfortable in crampons on a rope.",
      },
      gallery: G.KHUMBU_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Lukla, after the flight from Kathmandu",
      walkTo: "Lukla",
      related: ["three-high-passes-treks", "everest-base-camp-trek"],
    },
    (c, begin, end) => [...begin, ...TO_KHARE, ...INTO_HONGU, K.PANCH_EXPLORE, K.PANCH_KONGME, K.KONGME_KHARE, ...KHARE_TO_KTM, end],
  ),

  trek(
    {
      title: "Mera Peak Base Camp Trek",
      difficulty: "challenging",
      heroImage: G.KHUMBU_PHOTOS[0].id,
      permits: [MBNP, KPL],
      permitUsd: 45,
      next: "the flight to Lukla",
      brief: "the crossing of the <strong>Zatrwa La (4,610 m)</strong> and the hike to <strong>Mera Base Camp (5,350 m)</strong>",
      send: "This trek has taken you over the Zatrwa La and up the Hinku valley to the foot of Mera Peak, the highest trekking peak in Nepal.",
      crux: "The hardest days are the crossing of the <strong>Zatrwa La (4,610 m)</strong> on day four and on the way out, and the hike from Khare to <strong>Mera Base Camp (5,350 m)</strong> and back, on a steep, rocky trail and the edge of the glacier.",
      overview: [
        "The <strong>Mera Peak Base Camp Trek</strong> takes the direct route from Lukla to the foot of <strong>Mera Peak (6,476 m)</strong>, the highest trekking peak in Nepal, without the summit climb. After a rest day at Chutanga you cross the <strong>Zatrwa La (4,610 m)</strong>, with Mera, Kangtega and Thamserku ahead, and descend through the forest into the <strong>Hinku valley</strong>.",
        "You walk up the Hinku past Kothe and the pastures of Thangnak to <strong>Khare (5,045 m)</strong>, spend a day acclimatising, and climb to <strong>Mera Base Camp (5,350 m)</strong> on the edge of the glacier, facing Mera's long snow slopes, with Chamlang, Baruntse and — beyond the ridge — Everest, Lhotse and Makalu. You return the same way to Lukla.",
      ],
      highlights: [
        ["Mera Base Camp (5,350 m)", "Stand at the foot of Mera Peak, with Everest, Lhotse and Makalu beyond the ridge."],
        ["Zatrwa La (4,610 m)", "Cross the pass from Lukla with Mera, Kangtega and Thamserku ahead."],
        ["The Hinku Valley", "Walk one of the wildest valleys of the Everest region."],
        ["Khare (5,045 m)", "Stay in the highest lodges of the Hinku, beneath the Mera Glacier."],
        ["Teahouses All the Way", "A high, remote trek with simple lodges at every stop."],
      ],
      faqs: [
        merraFaq,
        {
          question: "Why is there a rest day at Chutanga?",
          answer: "The Zatrwa La is 4,610 m, more than 1,700 m above Lukla, and crossing it on the second day is a common cause of altitude sickness. A rest day at Chutanga (3,450 m), with a short walk higher, lets your body adjust before the pass and makes the rest of the trek safer and more enjoyable.",
        },
      ],
      hardest: {
        question: "How hard is the Mera Peak Base Camp Trek?",
        answer: "It is challenging. The walking days are three to six hours, but you cross the 4,610 m Zatrwa La twice, sleep three nights at Khare (5,045 m) and reach 5,350 m at base camp. Crampons may be needed at the edge of the glacier. You should be fit and ideally have trekked above 4,500 m before.",
      },
      gallery: G.KHUMBU_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Lukla, after the flight from Kathmandu",
      walkTo: "Lukla",
      related: ["everest-base-camp-trek", "renjo-la-pass-trek"],
    },
    (c, begin, end) => [...begin, ...TO_KHARE, K.MERA_BC_HIKE, ...KHARE_TO_KTM, end],
  ),

  trek(
    {
      title: "Amphu Lapcha Pass Trek",
      difficulty: "difficult",
      heroImage: G.KHUMBU_PHOTOS[1].id,
      permits: [MBNP, SNP, KPL],
      permitUsd: 70,
      next: "the flight to Lukla",
      brief: "the crossing of the <strong>Mera La (5,415 m)</strong> and the <strong>Amphu Lapcha (5,845 m)</strong>",
      technical: true,
      send: "This trek has taken you from the Hinku over the Mera La and the Amphu Lapcha into the Khumbu, one of the great high crossings of the Everest region.",
      crux: "The crux is the <strong>Amphu Lapcha (5,845 m)</strong>: steep ice and snow on fixed ropes, a narrow crest and a very steep descent to the Imja valley, around nine hours. It follows the glacier crossing of the <strong>Mera La (5,415 m)</strong> and three nights camping above 5,000 m in the Hongu.",
      overview: [
        "The <strong>Amphu Lapcha Pass Trek</strong> is a traverse from the Hinku to the Khumbu through the remote Hongu, over two glacier passes. You fly to Lukla, acclimatise at Chutanga, cross the Zatrwa La and walk up the Hinku to <strong>Khare</strong>, then climb the Mera Glacier to the <strong>Mera La (5,415 m)</strong> and descend into the empty <strong>Hongu valley</strong>.",
        "After camps at Kongme Dingma, Seto Pokhari and the five lakes of <strong>Panch Pokhari</strong>, you cross the <strong>Amphu Lapcha (5,845 m)</strong> on fixed ropes to Chhukung in the Imja valley, beneath Lhotse and Island Peak, and walk out through Tengboche and Namche Bazaar to Lukla.",
      ],
      highlights: [
        ["Amphu Lapcha (5,845 m)", "Cross the icy pass between the Hongu and the Khumbu on fixed ropes."],
        ["Mera La (5,415 m)", "Cross the broad glacier pass from the Hinku into the Hongu."],
        ["The Hongu Basin", "Camp beside the lakes of Panch Pokhari, ringed by Baruntse and Chamlang."],
        ["Lhotse and Island Peak", "Come down into the Imja valley beneath Lhotse's south face."],
        ["Tengboche and Namche", "Walk out through the monastery of Tengboche and the Sherpa town of Namche Bazaar."],
      ],
      faqs: [
        {
          question: "What experience do I need for the Amphu Lapcha?",
          answer: "You should have used crampons and walked roped on a glacier before, ideally on a trekking peak, and be comfortable on steep snow and ice at altitude. The Amphu Lapcha is the most technical pass commonly crossed by trekkers in Nepal: fixed ropes on the ascent and a very steep descent, sometimes by lowering. Our guide runs a skills session at Khare.",
        },
        {
          question: "Can we cross the Amphu Lapcha in the other direction?",
          answer: "Yes, but we prefer this direction. Coming from the Hinku and the Hongu you are better acclimatised by the time you reach the pass, and the steep north side is easier to descend on fixed ropes than to climb. Going from Chhukung to the Hongu is possible for well-acclimatised groups coming from Everest Base Camp.",
        },
      ],
      hardest: {
        question: "How hard is the Amphu Lapcha Pass Trek?",
        answer: "It is very demanding. You cross the Mera La glacier and the Amphu Lapcha, camp three nights above 5,000 m in the Hongu and walk up to nine hours on the pass day. You need very good fitness, experience above 5,000 m and basic glacier skills with crampons and a rope.",
      },
      gallery: G.KHUMBU_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Lukla, after the flight from Kathmandu",
      walkTo: "Lukla",
      related: ["three-high-passes-treks", "everest-base-camp-trek"],
    },
    (c, begin, end) => [...begin, ...TO_KHARE, ...INTO_HONGU, K.PANCH_AMPHU_BC, K.AMPHU_LAPCHA_DAY, ...KHUMBU_OUT, end],
  ),

  trek(
    {
      title: "Rolwaling Valley Trek",
      difficulty: "moderate",
      heroImage: G.ROLWALING_PHOTOS[0].id,
      permits: [ROLWALING_RAP, GCAP],
      permitUsd: 50,
      next: "the drive to Gongar",
      brief: "the climb to <strong>Na (4,180 m)</strong> and the walk to <strong>Tsho Rolpa (4,580 m)</strong>",
      restrictedName: ROLWALING_RAP,
      send: "This trek has taken you into Rolwaling, one of the hidden valleys of Buddhist tradition, beneath Gaurishankar and the peaks of the Tibetan border.",
      crux: "The hardest part is the gain in height from Dongang (2,790 m) to Na (4,180 m) in two days, with a rest day at Beding between, and the long walk back down from Na to Dongang in a day.",
      overview: [
        "The <strong>Rolwaling Valley Trek</strong> explores a hidden valley between the Langtang and Everest regions, said in Buddhist tradition to have been carved out by Guru Rinpoche. From the road at Gongar on the Tamakoshi you climb to the Sherpa village of <strong>Simigaon</strong>, facing the sacred <strong>Gaurishankar (7,134 m)</strong>, and follow the Rolwaling Khola up through forest to <strong>Beding</strong>, the main village, with its monastery and cave of Guru Rinpoche.",
        "Above Beding the valley opens into the yak pastures of <strong>Na (4,180 m)</strong>, from where you walk to <strong>Tsho Rolpa (4,580 m)</strong>, one of the largest glacial lakes in Nepal, at the foot of the Trakarding Glacier. The valley is restricted and sees few visitors, and its Sherpas include many well-known climbers.",
      ],
      highlights: [
        ["Tsho Rolpa (4,580 m)", "Walk to one of Nepal's largest glacial lakes, ringed by glaciers and snow peaks."],
        ["Gaurishankar (7,134 m)", "See the sacred mountain of the valley from Simigaon."],
        ["Beding", "Stay in the main Sherpa village of Rolwaling, with its monastery and Guru Rinpoche's cave."],
        ["A Hidden Valley", "Trek in a beyul, a hidden valley of Buddhist tradition, closed to tourists until the 2000s."],
        ["Na", "Spend two nights in the summer yak village at the head of the valley."],
      ],
      faqs: [
        {
          question: "Why is Rolwaling a restricted area?",
          answer: "Rolwaling lies close to the Tibetan border in the Gaurishankar area of Dolakha, which the government lists as a restricted area. The permit costs around US$20 per person per week and is issued only to groups of two or more with a licensed guide. It is included, along with the Gaurishankar Conservation Area Permit.",
        },
        {
          question: "Is Tsho Rolpa dangerous?",
          answer: "Tsho Rolpa is one of the glacial lakes watched most closely in Nepal, because a flood from its moraine dam could reach the Tamakoshi valley. Engineers lowered the lake by about three metres in 2000 and it is monitored with an early warning system. Walking to its shore is safe; your guide keeps the group away from the dam outlet.",
        },
      ],
      hardest: {
        question: "How hard is the Rolwaling Valley Trek?",
        answer: "It is moderate. The walking days are four to seven hours, with no passes, and the highest point is Tsho Rolpa at 4,580 m. The climb from Simigaon is steep, and the gain from Dongang to Na is gradual thanks to the rest day at Beding. If you are fit and used to hill walking, you will enjoy it.",
      },
      gallery: G.ROLWALING_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Gongar on the Tamakoshi",
      walkTo: "Gongar",
      related: ["langtang-valley-trek-10-days", "everest-base-camp-trek"],
    },
    (c, begin, end) => [...begin, ...UP_ROLWALING, K.NA_DONGANG, K.DONGANG_GONGAR, K.GONGAR_KTM, end],
  ),

  trek(
    {
      title: "Tashi Lapcha Pass Trek",
      difficulty: "difficult",
      heroImage: G.ROLWALING_PHOTOS[1].id,
      permits: [ROLWALING_RAP, GCAP, SNP, KPL],
      permitUsd: 95,
      next: "the drive to Gongar",
      brief: "the glacier crossing of the <strong>Tashi Lapcha (5,755 m)</strong>",
      restrictedName: ROLWALING_RAP,
      technical: true,
      send: "This trek has taken you from Rolwaling over the Tashi Lapcha into the Khumbu, one of the great glacier crossings of the Nepal Himalaya.",
      crux: "The crux is the <strong>Tashi Lapcha (5,755 m)</strong>: two days on the Trakarding and Drolambau glaciers, roped together, with a steep rock band and fixed lines, a night on a ledge at 5,150 m and a steep descent on the Khumbu side exposed to rockfall.",
      overview: [
        "The <strong>Tashi Lapcha Pass Trek</strong> links the hidden valley of Rolwaling with the Khumbu over one of the highest and wildest passes trekkers cross in Nepal. You walk up from the Tamakoshi through Simigaon and Beding to <strong>Na</strong>, with a walk to the glacial lake of <strong>Tsho Rolpa</strong>, then leave the lodges behind and follow the lake's shore onto the <strong>Trakarding Glacier</strong>.",
        "Two days on the Trakarding and Drolambau glaciers, roped together, bring you to a high camp below the <strong>Tashi Lapcha (5,755 m)</strong>, crossed on fixed lines with the peaks of the Khumbu ahead. You descend to the yak pastures of Thengbo and the Sherpa village of <strong>Thame</strong>, and walk out by Namche Bazaar to Lukla.",
      ],
      highlights: [
        ["Tashi Lapcha (5,755 m)", "Cross one of the highest and wildest passes in Nepal, from Rolwaling to the Khumbu."],
        ["The Trakarding Glacier", "Spend two days on the glaciers below the pass, roped together."],
        ["Tsho Rolpa", "Walk the shore of one of Nepal's largest glacial lakes."],
        ["Rolwaling", "Begin in a hidden valley of Buddhist tradition, beneath Gaurishankar."],
        ["Thame and Namche", "Finish through the Sherpa village of Thame and the trading town of Namche Bazaar."],
      ],
      faqs: [
        {
          question: "What experience do I need for the Tashi Lapcha?",
          answer: "You should have used crampons and walked roped on a glacier, ideally on a trekking peak, and be comfortable on steep, loose ground at altitude. The crossing includes a rock band with fixed ropes, crevassed glacier and a steep descent where rockfall is a hazard. Our guide and crew fix lines and run a skills session at Na.",
        },
        {
          question: "Why start in Rolwaling rather than the Khumbu?",
          answer: "Starting in Rolwaling means a gradual climb through the valley's villages, with nights at Beding and Na, so you are well acclimatised before the glacier. The descent from the pass into the Khumbu is also easier than the climb would be. And you finish with hot showers and bakeries in Namche rather than a long walk out of Rolwaling.",
        },
      ],
      hardest: {
        question: "How hard is the Tashi Lapcha Pass Trek?",
        answer: "It is very demanding. You camp three nights on or beside the glaciers above 4,800 m, cross a 5,755 m pass on fixed ropes and walk up to eight hours a day on rough, high ground. You need very good fitness, experience above 5,000 m and basic glacier skills.",
      },
      gallery: G.ROLWALING_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Gongar on the Tamakoshi",
      walkTo: "Lukla, for the flight back to Kathmandu",
      related: ["three-high-passes-treks", "renjo-la-pass-trek"],
    },
    (c, begin, end) => [...begin, ...UP_ROLWALING, ...OVER_TASHI_LAPCHA, everest("thame-namche"), everest("namche-lukla"), FLY_OUT_LUKLA, end],
  ),

  trek(
    {
      title: "Rolwaling and Everest Three Passes Trek",
      difficulty: "difficult",
      heroImage: G.ROLWALING_PHOTOS[2].id,
      permits: [ROLWALING_RAP, GCAP, SNP, KPL],
      permitUsd: 95,
      next: "the drive to Gongar",
      brief: "the <strong>Tashi Lapcha (5,755 m)</strong> and the three high passes of the Khumbu",
      restrictedName: ROLWALING_RAP,
      technical: true,
      send: "This trek has taken you from Rolwaling over the Tashi Lapcha and across the three high passes of the Everest region — four passes above 5,300 m in one journey.",
      crux: "The crux is the <strong>Tashi Lapcha (5,755 m)</strong>, a glacier crossing on fixed ropes. After it come the Renjo La (5,360 m), the Cho La (5,420 m), Everest Base Camp and Kala Patthar (5,545 m), and the <strong>Kongma La (5,535 m)</strong> — four weeks with more than a fortnight above 4,300 m.",
      overview: [
        "The <strong>Rolwaling and Everest Three Passes Trek</strong> is one of the great long journeys of the Nepal Himalaya: from the hidden valley of Rolwaling over the <strong>Tashi Lapcha (5,755 m)</strong> into the Khumbu, and then across all three of the Everest region's high passes. You walk up from the Tamakoshi through Simigaon, Beding and Na to Tsho Rolpa, cross the Trakarding glacier and the Tashi Lapcha, and come down to Thame.",
        "From Thame you cross the <strong>Renjo La (5,360 m)</strong> to the Gokyo lakes and climb Gokyo Ri, the <strong>Cho La (5,420 m)</strong> to Dzongla and Lobuche, walk to <strong>Everest Base Camp</strong> and climb <strong>Kala Patthar</strong>, and cross the <strong>Kongma La (5,535 m)</strong> to Chhukung before walking out by Tengboche and Namche Bazaar to Lukla.",
      ],
      highlights: [
        ["Four High Passes", "Cross the Tashi Lapcha, Renjo La, Cho La and Kongma La in one journey."],
        ["Rolwaling", "Begin in the hidden valley beneath Gaurishankar and Tsho Rolpa."],
        ["Gokyo Lakes and Gokyo Ri", "See Everest, Lhotse, Makalu and Cho Oyu above the turquoise lakes."],
        ["Everest Base Camp and Kala Patthar", "Stand at the foot of the Khumbu Icefall and climb the classic Everest viewpoint."],
        ["Thame, Tengboche and Namche", "Pass through the Sherpa heartland of the Khumbu."],
      ],
      faqs: [
        {
          question: "How long is the Rolwaling and Everest Three Passes Trek?",
          answer: "This itinerary is 28 days door to door, with 23 days on foot, including the rest and acclimatisation days. It combines the Tashi Lapcha crossing from Rolwaling with the full Everest Three Passes circuit, so it is one of the longest and highest treks in Nepal. There is a little slack for weather, but a spare day in Kathmandu before your flight home is wise.",
        },
        {
          question: "Do the Everest passes need technical skills too?",
          answer: "Not usually. The Tashi Lapcha is the only glacier crossing that needs fixed ropes. The Renjo La, Cho La and Kongma La are high trekking passes on rock and snow; the Cho La crosses a small glacier where microspikes or crampons can help after snow. By the time you reach them you will be very well acclimatised.",
        },
      ],
      hardest: {
        question: "How hard is the Rolwaling and Everest Three Passes Trek?",
        answer: "It is one of the hardest treks in Nepal. You cross four passes above 5,300 m, one of them a glacier crossing on fixed ropes, spend more than two weeks above 4,300 m and walk up to eight hours a day. You need excellent fitness, experience above 5,000 m and basic glacier skills.",
      },
      gallery: G.ROLWALING_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Gongar on the Tamakoshi",
      walkTo: "Lukla, for the flight back to Kathmandu",
      related: ["three-high-passes-treks", "jiri-to-three-passes-trek"],
    },
    (c, begin, end) => [
      ...begin,
      ...UP_ROLWALING,
      ...OVER_TASHI_LAPCHA,
      everest("thame-lungden"),
      everest("renjo-la-east"),
      everest("gokyo-ri-fifth-lake"),
      everest("gokyo-thagnak"),
      everest("cho-la-east"),
      everest("dzongla-lobuche"),
      everest("lobuche-gorak-shep-ebc"),
      everest("kala-patthar-lobuche"),
      everest("kongma-la-east"),
      ...KHUMBU_OUT,
      end,
    ],
  ),

  trek(
    {
      title: "Numbur Cheese Circuit Trek",
      difficulty: "moderate",
      heroImage: G.NUMBUR_PHOTOS[0].id,
      permits: [GCAP, "TIMS card"],
      permitUsd: 40,
      next: "the drive to Shivalaya",
      brief: "the climb to <strong>Ngeju Kharka (4,325 m)</strong> and the hike to the <strong>Gyajo La (4,880 m)</strong>",
      send: "This trek has taken you around the Numbur Cheese Circuit, through the yak pastures and cheese huts below Numbur Himal.",
      crux: "The hardest days are the climb from Panipakha to Tare Kharka, more than 1,000 m to 4,140 m, and the hike to the <strong>Gyajo La (4,880 m)</strong> and back from Ngeju Kharka.",
      overview: [
        "The <strong>Numbur Cheese Circuit Trek</strong> follows a trail opened in the 2010s through the high pastures of the <strong>Numbur Himal (6,959 m)</strong>, the sacred mountain of the Solu, where Sherpa herders have made yak cheese since a Swiss-supported dairy was set up in the 1950s. From Shivalaya on the old Everest trail you walk up through Sherpa farms to Khahare and the forest camp at Panipakha.",
        "Above the forest the route climbs past the small lakes of <strong>Panch Pokhari</strong> to the pastures of Tare Kharka and <strong>Ngeju Kharka (4,325 m)</strong>, with a day to climb to the <strong>Gyajo La (4,880 m)</strong> for views of Numbur, Karyolung, Gaurishankar and, on a clear day, Everest. You return through the forest to <strong>Thodung</strong>, home of Nepal's first cheese factory.",
      ],
      highlights: [
        ["Yak Cheese Pastures", "Walk through the high kharkas where Sherpa herders make cheese below Numbur."],
        ["Gyajo La (4,880 m)", "Climb to a pass with views of Numbur, Karyolung, Gaurishankar and Everest."],
        ["Thodung Cheese Factory", "Visit the monastery and the cheese factory set up with Swiss help in 1953."],
        ["Numbur Himal (6,959 m)", "Trek beneath the sacred mountain of the Solu, Shorong Yul Lha."],
        ["A New Trail", "Walk a community trail that sees very few foreign trekkers."],
      ],
      faqs: [
        {
          question: "Why is it called the Numbur Cheese Circuit?",
          answer: "In 1953 the Swiss development agency helped set up Nepal's first cheese factory at Thodung, and later others in the high pastures below Numbur, buying milk from Sherpa yak and nak herders. The trail was opened in the 2010s to link the cheese pastures and villages and bring visitors to the area. You can taste and buy the cheese on the way.",
        },
        {
          question: "Are there lodges on the Numbur Cheese Circuit?",
          answer: "Only at the start and end — Shivalaya, Khahare and Thodung have homestays, a lodge and a monastery guesthouse. The high pastures have only herders' huts, so a small camping crew carries tents and food for the five nights at Panipakha, Tare Kharka and Ngeju Kharka.",
        },
      ],
      hardest: {
        question: "How hard is the Numbur Cheese Circuit Trek?",
        answer: "It is moderate. The walking days are three to seven hours, with one big climb of more than 1,000 m to Tare Kharka and a day hike to the Gyajo La at 4,880 m. You sleep no higher than 4,325 m. You should be fit and comfortable with simple camping.",
      },
      gallery: G.NUMBUR_PHOTOS,
      galleryNote: "Photos of high pastures, yaks and forest on similar routes in the Himalaya.",
      walkFrom: "Shivalaya on the old Everest trail",
      walkTo: "Shivalaya",
      related: ["jiri-to-three-passes-trek", "langtang-valley-trek-10-days"],
    },
    (c, begin, end) => [
      ...begin,
      K.KTM_SHIVALAYA,
      K.SHIVALAYA_KHAHARE,
      K.KHAHARE_PANIPAKHA,
      K.PANIPAKHA_TARE,
      K.TARE_NGEJU,
      K.GYAJO_HIKE,
      K.NGEJU_PANIPAKHA,
      K.PANIPAKHA_THODUNG,
      K.THODUNG_SHIVALAYA,
      K.SHIVALAYA_KTM,
      end,
    ],
  ),
];
