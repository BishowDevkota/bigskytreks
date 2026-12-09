import * as D from "./days-dolpo";
import * as W from "./days-west";
import { trek, type RemoteTrek } from "./define";
import * as G from "./photos";

/** Section 7 of the list: Rara, Mugu and western Nepal. */

const RARA_NP = "Rara National Park entry permit";
const NOTE = "Photos of lakes, forest and hill villages on similar routes in the hills of western Nepal.";
const SEND_RARA = "This trek has taken you to Rara, Nepal's largest lake, in the remote hills of Karnali.";

const RARA_STAY = [W.RARA_EXPLORE, W.RARA_TALCHA, W.TALCHA_KTM];
const JUMLA_TO_SINJA = [W.JUMLA_CHERE, W.CHERE_CHALACHAUR, W.CHALACHAUR_SINJA];
const SINJA_TO_RARA = [W.SINJA_GHORASAIN, W.GHORASAIN_RARA];

const flightsFaq = {
  question: "How reliable are the flights to Rara?",
  answer: "Talcha and Jumla are small mountain airstrips served from Nepalgunj by Twin Otters and Dornier planes, which fly only in good visibility and not every day. Cancellations are common in the monsoon and after storms. Your guide rebooks the first available flight if one is cancelled, and we recommend a spare day in Kathmandu before your flight home.",
};

const boatFaq = {
  question: "Can I swim or go boating on Rara Lake?",
  answer: "Boating is allowed from the national park's jetty in season, and a short boat trip is a lovely way to see the lake. Swimming is not encouraged: the water is very cold and the lake is protected. The best way to see it is on foot, on the trail round the shore and from Murma Top.",
};

export const KARNALI_TREKS: RemoteTrek[] = [
  trek(
    {
      title: "Rara Lake Trek",
      difficulty: "moderate",
      heroImage: G.RARA_PHOTOS[0].id,
      permits: [RARA_NP, "TIMS card"],
      permitUsd: 35,
      next: "the flight to Nepalgunj",
      brief: "the walk from Jumla to Rara through the Sinja valley",
      send: SEND_RARA,
      crux: "There are no high passes. The longest days are the walks from Chere Chaur to Chalachaur and from Ghorasain to Rara, around six hours on forest trails, and the first climb out of Jumla.",
      overview: [
        "The <strong>Rara Lake Trek</strong> walks to Nepal's largest lake through the hills of Karnali, one of the most remote and least-visited parts of the country. You fly from Nepalgunj to <strong>Jumla</strong>, the old capital of the Khasa Malla kings, and walk north-west over the meadows of Chere Chaur and Chalachaur into the <strong>Sinja valley</strong>, the cradle of the Nepali language.",
        "From Sinja the trail climbs through pine forest to the ridge above <strong>Rara Lake (2,990 m)</strong>, a sheet of blue water more than 10 km round, ringed by pine and juniper forest and snow peaks. You spend two nights there, with a dawn climb to Murma Top, before walking to the airstrip at Talcha for the flight home.",
      ],
      highlights: [
        ["Rara Lake", "Two nights beside Nepal's largest lake, ringed by forest and snow peaks."],
        ["Murma Top (3,700 m)", "Climb above the lake at dawn for the view of the Kanjiroba and Saipal ranges."],
        ["The Sinja Valley", "Walk through the valley of the Khasa Malla kings and the birthplace of the Nepali language."],
        ["Jumla", "Begin in Karnali's old capital, with the Chandannath temple and fields of red rice."],
        ["Rara National Park", "Trek through forest home to red pandas, musk deer and Himalayan black bears."],
      ],
      faqs: [flightsFaq, boatFaq],
      hardest: {
        question: "How hard is the Rara Lake Trek?",
        answer: "It is moderate. The walking days are three to six hours on forest and meadow trails, with no high passes, and the highest point is Murma Top at 3,700 m. Some nights are in camp. Anyone who is fit and enjoys hill walking can do it. The flights are the main uncertainty.",
      },
      gallery: G.RARA_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Jumla, after the flights via Nepalgunj",
      walkTo: "Talcha, the airstrip near Rara",
      related: ["ghorepani-poon-hill-trek-4-days", "langtang-valley-trek-10-days"],
    },
    (c, begin, end) => [...begin, D.KTM_NEPALGUNJ, W.NEPALGUNJ_JUMLA_CHERE, W.CHERE_CHALACHAUR, W.CHALACHAUR_SINJA, ...SINJA_TO_RARA, ...RARA_STAY, end],
  ),

  trek(
    {
      title: "Rara Lake Tour from Kathmandu",
      difficulty: "easy",
      heroImage: G.RARA_PHOTOS[0].id,
      permits: [RARA_NP],
      permitUsd: 25,
      next: "the flight to Nepalgunj",
      brief: "the three-hour walk from Talcha to the lake",
      send: SEND_RARA,
      crux: "This is a short, easy trip. The only walking is the three-hour trail between Talcha and the lake in each direction and the optional climb to Murma Top (3,700 m); the main uncertainty is the weather for the flights.",
      overview: [
        "The <strong>Rara Lake Tour from Kathmandu</strong> is the quickest way to see Nepal's largest lake. You fly from Kathmandu to <strong>Nepalgunj</strong> on the plains, and the next morning on a small plane to the airstrip at <strong>Talcha</strong> in the pine forest of Mugu, from where a three-hour walk over a ridge brings you to the shore of <strong>Rara Lake (2,990 m)</strong>.",
        "You spend two nights at the lake, with a full day to climb to <strong>Murma Top</strong> for the sunrise over the lake and the Kanjiroba and Saipal ranges, walk part of the trail round the shore and take a boat out on the water, before walking back to Talcha. It is a short trip for anyone who wants to see Rara without a long trek.",
      ],
      highlights: [
        ["Rara Lake", "Two nights at Nepal's largest lake, ringed by forest and snow peaks."],
        ["Murma Top (3,700 m)", "See the sunrise over the lake and the peaks of the far west."],
        ["A Short Walk", "Reach the lake on a three-hour forest trail from the Talcha airstrip."],
        ["Mountain Flights", "Fly over the hills of Karnali in a small plane from Nepalgunj."],
        ["Rara National Park", "See red pandas, musk deer and the water birds of the lake."],
      ],
      faqs: [flightsFaq, boatFaq],
      hardest: {
        question: "How hard is the Rara Lake Tour from Kathmandu?",
        answer: "It is easy. The walking is a three-hour trail each way between Talcha and the lake, and the optional climb to Murma Top. The altitude is around 3,000 m, so walk slowly and drink plenty. Anyone in reasonable health can do it; the flights are the main uncertainty.",
      },
      gallery: G.RARA_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Talcha, after the flights via Nepalgunj",
      walkTo: "Talcha",
      related: ["kathmandu-city-tour", "pokhara-city-tour"],
    },
    (c, begin, end) => [...begin, D.KTM_NEPALGUNJ, W.NEPALGUNJ_TALCHA_RARA, ...RARA_STAY, end],
  ),

  trek(
    {
      title: "Rara Lake Tour from Pokhara",
      difficulty: "easy",
      heroImage: G.RARA_PHOTOS[2].id,
      permits: [RARA_NP],
      permitUsd: 25,
      city: "pokhara",
      next: "the drive to Lumbini",
      brief: "the overland journey to Nepalgunj by way of Lumbini, and the flights",
      send: "This trip has taken you from Pokhara by way of Lumbini to Rara, Nepal's largest lake, in the remote hills of Karnali.",
      crux: "This is an easy trip with two long drives. The only walking is the three-hour trail between Talcha and the lake in each direction and the optional climb to Murma Top (3,700 m); the flights depend on the weather.",
      overview: [
        "The <strong>Rara Lake Tour from Pokhara</strong> starts and finishes in Pokhara and travels overland to the west. On the way out you drive south through the hills to <strong>Lumbini</strong>, the birthplace of the Buddha, with time to visit the Maya Devi temple and the monasteries, and then west across the plains to <strong>Nepalgunj</strong>.",
        "From Nepalgunj a small plane takes you to <strong>Talcha</strong> in the pine forest of Mugu and a three-hour walk to <strong>Rara Lake (2,990 m)</strong>, Nepal's largest lake, where you spend two nights, with a dawn climb to Murma Top. On the way back you fly from Talcha to Nepalgunj and on to Pokhara by way of Kathmandu.",
      ],
      highlights: [
        ["Rara Lake", "Two nights at Nepal's largest lake, ringed by forest and snow peaks."],
        ["Lumbini", "Visit the birthplace of the Buddha, a UNESCO World Heritage Site."],
        ["Murma Top (3,700 m)", "See the sunrise over the lake and the peaks of the far west."],
        ["Across the Terai", "Drive the length of the western plains on the East–West Highway."],
        ["From Pokhara and Back", "A trip that starts and ends at the lakeside in Pokhara."],
      ],
      faqs: [
        flightsFaq,
        {
          question: "Can I fly instead of driving from Pokhara?",
          answer: "Yes. If you prefer, we can replace the two days of driving with flights from Pokhara to Nepalgunj by way of Kathmandu, which saves a day but misses Lumbini. Let us know when you book. The return in this itinerary is already by air.",
        },
      ],
      hardest: {
        question: "How hard is the Rara Lake Tour from Pokhara?",
        answer: "It is easy. The walking is a three-hour trail each way between Talcha and the lake, and the optional climb to Murma Top. The two drives on the way out are long — around seven hours each. Anyone in reasonable health can do it; the flights are the main uncertainty.",
      },
      gallery: G.RARA_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Talcha, after the flight from Nepalgunj",
      walkTo: "Talcha",
      related: ["lumbini-tour", "pokhara-city-tour"],
    },
    (c, begin, end) => [...begin, W.POKHARA_LUMBINI, W.LUMBINI_NEPALGUNJ, W.NEPALGUNJ_TALCHA_RARA, W.RARA_EXPLORE, W.RARA_TALCHA, W.TALCHA_NEPALGUNJ, W.NEPALGUNJ_POKHARA, end],
  ),

  trek(
    {
      title: "Rara and Khaptad Trek",
      difficulty: "moderate",
      heroImage: G.RARA_PHOTOS[3].id,
      permits: [RARA_NP, "Khaptad National Park entry permit", "TIMS card"],
      permitUsd: 45,
      next: "the flight to Nepalgunj",
      brief: "the climb to the Khaptad plateau and the long descent back to Silgadhi",
      send: "This trek has taken you to two of the great natural sanctuaries of western Nepal: Rara Lake and the Khaptad plateau.",
      crux: "The hardest day is the long descent from the Khaptad plateau to Silgadhi, almost 1,800 m down in about eight hours. The drives across the far west are long.",
      overview: [
        "The <strong>Rara and Khaptad Trek</strong> combines two of the finest national parks of western Nepal. You fly from Nepalgunj to <strong>Talcha</strong> and walk to <strong>Rara Lake (2,990 m)</strong>, Nepal's largest lake, for two nights, with a dawn climb to Murma Top, then fly back to the plains and drive west to Dhangadhi and up into the hills of Doti.",
        "From the old ridge-top town of <strong>Silgadhi</strong> you climb through forest to the <strong>Khaptad plateau (3,050 m)</strong>, a rolling landscape of grassland and forest, with the ashram of the hermit Khaptad Baba, the shrine at Triveni and the summit of <strong>Sahasra Linga (3,276 m)</strong>, facing the snow peaks of the far west.",
      ],
      highlights: [
        ["Rara Lake", "Two nights at Nepal's largest lake, ringed by forest and snow peaks."],
        ["The Khaptad Plateau", "Walk the rolling grasslands and forests of Khaptad National Park."],
        ["Khaptad Baba's Ashram", "Visit the hermitage of the teacher who lived on the plateau for fifty years."],
        ["Sahasra Linga (3,276 m)", "Climb the plateau's highest point for the view of Api and Saipal."],
        ["Silgadhi", "Stay in the old ridge-top capital of the Doti kingdom."],
      ],
      faqs: [
        flightsFaq,
        {
          question: "Who was Khaptad Baba?",
          answer: "Khaptad Baba was a hermit and teacher, said to have been a doctor before he renounced the world, who lived alone on the Khaptad plateau for about fifty years until his death in 1996. He wrote on spirituality and was visited by kings and pilgrims. His ashram on the plateau is now a small museum, and he campaigned for the area to become a national park.",
        },
      ],
      hardest: {
        question: "How hard is the Rara and Khaptad Trek?",
        answer: "It is moderate. The walking days are three to eight hours on forest trails, with no high passes, and the highest point is Murma Top at 3,700 m. The descent from Khaptad is long and steep. The drives between Nepalgunj, Dhangadhi and Silgadhi are long, and the flights to Talcha depend on the weather.",
      },
      gallery: G.RARA_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Talcha, after the flights via Nepalgunj",
      walkTo: "Silgadhi in Doti",
      related: ["ghorepani-poon-hill-trek-4-days"],
    },
    (c, begin, end) => [
      ...begin,
      D.KTM_NEPALGUNJ,
      W.NEPALGUNJ_TALCHA_RARA,
      W.RARA_EXPLORE,
      W.RARA_TALCHA,
      W.TALCHA_NEPALGUNJ,
      W.NEPALGUNJ_DHANGADHI,
      W.DHANGADHI_SILGADHI,
      W.SILGADHI_JHIGRANA,
      W.JHIGRANA_KHAPTAD,
      W.KHAPTAD_EXPLORE,
      W.KHAPTAD_SILGADHI,
      W.SILGADHI_DHANGADHI,
      W.DHANGADHI_KTM,
      end,
    ],
  ),

  trek(
    {
      title: "Rara Lake and Jumla Trek",
      difficulty: "moderate",
      heroImage: G.RARA_PHOTOS[4].id,
      permits: [RARA_NP, "TIMS card"],
      permitUsd: 35,
      next: "the flight to Nepalgunj",
      brief: "the crossing of the <strong>Danphe Lagna (3,650 m)</strong> on the way back to Jumla",
      send: "This trek has taken you on a full circuit from Jumla to Rara Lake and back, through the Sinja valley and over the passes of Karnali.",
      crux: "The hardest day is the last, from Chautha back to Jumla over the <strong>Danphe Lagna (3,650 m)</strong>, around eight hours. The Ghurchi Lagna (3,450 m) the day before is shorter.",
      overview: [
        "The <strong>Rara Lake and Jumla Trek</strong> is a full circuit from Jumla, the old capital of Karnali, to Nepal's largest lake and back, without the uncertainty of the Talcha flights. After a day in <strong>Jumla</strong> to see the Chandannath temple and the bazaar, you walk out over the meadows of Chere Chaur and Chalachaur into the <strong>Sinja valley</strong> of the Khasa Malla kings and on through pine forest to <strong>Rara Lake (2,990 m)</strong>.",
        "After two nights at the lake you return by the eastern route: over the <strong>Ghurchi Lagna (3,450 m)</strong> to the villages of Pina and Chautha, and the <strong>Danphe Lagna (3,650 m)</strong>, named after Nepal's national bird, back to Jumla for the flight home.",
      ],
      highlights: [
        ["A Full Circuit", "Walk from Jumla to Rara and back by two different routes."],
        ["Rara Lake", "Two nights beside Nepal's largest lake, ringed by forest and snow peaks."],
        ["The Sinja Valley", "Pass through the valley of the Khasa Malla kings."],
        ["Ghurchi and Danphe Lagna", "Cross two passes with views of the Saipal and Kanjiroba ranges."],
        ["Jumla", "Start and finish in Karnali's old capital, with a day to explore it."],
      ],
      faqs: [
        {
          question: "Why fly in and out of Jumla rather than Talcha?",
          answer: "Jumla has more frequent flights from Nepalgunj than Talcha, so a circuit that starts and ends there is less likely to be held up. It also means you walk both routes between Jumla and Rara — the western one through Sinja and the eastern one over the Ghurchi Lagna — instead of retracing your steps.",
        },
        boatFaq,
      ],
      hardest: {
        question: "How hard is the Rara Lake and Jumla Trek?",
        answer: "It is moderate. The walking days are four to eight hours on forest and meadow trails, and you cross two passes of 3,450 m and 3,650 m on the way back. Several nights are in camp or homestays. Anyone who is fit and enjoys hill walking can do it.",
      },
      gallery: G.RARA_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Jumla, after the flights via Nepalgunj",
      walkTo: "Jumla",
      related: ["ghorepani-poon-hill-trek-4-days", "langtang-valley-trek-10-days"],
    },
    (c, begin, end) => [
      ...begin,
      D.KTM_NEPALGUNJ,
      W.NEPALGUNJ_JUMLA,
      ...JUMLA_TO_SINJA,
      ...SINJA_TO_RARA,
      W.RARA_EXPLORE,
      W.RARA_PINA,
      W.PINA_CHAUTHA,
      W.CHAUTHA_JUMLA,
      W.JUMLA_KTM,
      end,
    ],
  ),

  trek(
    {
      title: "Sinja Valley Trek",
      difficulty: "moderate",
      heroImage: G.RARA_PHOTOS[2].id,
      permits: [RARA_NP, "TIMS card"],
      permitUsd: 35,
      next: "the flight to Nepalgunj",
      brief: "the walk through the forest from Sinja to Rara",
      send: "This trek has taken you to the Sinja valley, the cradle of the Nepali language and the seat of the Khasa Malla kings, and on to Rara Lake.",
      crux: "There are no high passes. The longest days are from Chere Chaur to Chalachaur and from Ghorasain to Rara, around six hours on forest trails, and the first climb out of Jumla.",
      overview: [
        "The <strong>Sinja Valley Trek</strong> is a journey into the history of western Nepal. You fly from Nepalgunj to <strong>Jumla</strong> and spend a day there, then walk over the meadows of Chere Chaur and Chalachaur into the <strong>Sinja valley</strong>, where the Khasa Malla kings ruled an empire stretching from Garhwal to western Tibet in the 12th to 14th centuries, and where the oldest inscriptions in the Nepali language were found.",
        "You spend two nights in Sinja, with a day to visit the ruins of the old capital at <strong>Lamathada</strong> and the <strong>Kanakasundari temple</strong>, before walking on through the pine forest to <strong>Rara Lake (2,990 m)</strong> and the airstrip at Talcha.",
      ],
      highlights: [
        ["The Sinja Valley", "Two nights in the valley of the Khasa Malla kings and the cradle of the Nepali language."],
        ["Lamathada and Kanakasundari", "Visit the ruins of the old capital and its ancient temple."],
        ["Jumla", "Spend a day in Karnali's old capital, with the Chandannath temple and red rice fields."],
        ["Rara Lake", "Finish at Nepal's largest lake, ringed by forest and snow peaks."],
        ["Karnali Villages", "Walk through Thakuri and Chhetri villages that see very few visitors."],
      ],
      faqs: [
        {
          question: "Why is Sinja important in Nepali history?",
          answer: "Sinja was the summer capital of the Khasa Malla kingdom, which ruled much of western Nepal and western Tibet from the 12th to the 14th centuries. The Nepali language — once called Khas Kura, the speech of the Khas — is thought to have developed here, and the oldest known inscriptions in it were found in the valley.",
        },
        flightsFaq,
      ],
      hardest: {
        question: "How hard is the Sinja Valley Trek?",
        answer: "It is moderate. The walking days are four to six hours on forest and meadow trails, with no high passes, and the highest point is around 3,050 m. Some nights are in camp or homestays. Anyone who is fit and enjoys hill walking can do it.",
      },
      gallery: G.RARA_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Jumla, after the flights via Nepalgunj",
      walkTo: "Talcha, the airstrip near Rara",
      related: ["ghorepani-poon-hill-trek-4-days"],
    },
    (c, begin, end) => [...begin, D.KTM_NEPALGUNJ, W.NEPALGUNJ_JUMLA, ...JUMLA_TO_SINJA, W.SINJA_EXPLORE, ...SINJA_TO_RARA, W.RARA_TALCHA, W.TALCHA_KTM, end],
  ),

  trek(
    {
      title: "Rara and Guthichaur Tour",
      difficulty: "easy",
      heroImage: G.RARA_PHOTOS[0].id,
      permits: [RARA_NP],
      permitUsd: 25,
      next: "the flight to Nepalgunj",
      brief: "the long drive from Gothichaur to Talcha",
      send: "This trip has taken you to the summer meadows of Guthichaur and to Rara, Nepal's largest lake, in the hills of Karnali.",
      crux: "This is an easy trip with one long drive. The walking is the three-hour trail between Talcha and the lake in each direction, walks on the meadows of Gothichaur and the optional climb to Murma Top (3,700 m).",
      overview: [
        "The <strong>Rara and Guthichaur Tour</strong> combines the wide summer meadows of <strong>Guthichaur</strong> (Gothichaur) near Jumla with Nepal's largest lake. You fly from Nepalgunj to <strong>Jumla</strong>, visit the Chandannath temple and the bazaar, and drive up the Tila valley to the meadows, where shepherds bring their flocks each summer, for a night in camp.",
        "From Gothichaur a jeep takes you across the hills of Karnali by Jumla and Nagma to <strong>Talcha</strong>, and a three-hour walk brings you to <strong>Rara Lake (2,990 m)</strong> for two nights, with a dawn climb to Murma Top and a boat on the lake, before you walk back to Talcha for the flight home.",
      ],
      highlights: [
        ["Guthichaur", "Spend a night on the wide summer meadows where shepherds bring their flocks."],
        ["Rara Lake", "Two nights at Nepal's largest lake, ringed by forest and snow peaks."],
        ["Jumla", "Visit the Chandannath temple and the bazaar of Karnali's old capital."],
        ["Across Karnali", "Drive through the gorges and terraced villages of one of Nepal's most remote regions."],
        ["Murma Top (3,700 m)", "See the sunrise over the lake and the peaks of the far west."],
      ],
      faqs: [
        {
          question: "Is it Guthichaur or Gothichaur?",
          answer: "Both. The meadow is spelled Gothichaur on most maps and Guthichaur in many local signs and news reports; the name comes from 'gothi', a herders' shelter, and 'chaur', a meadow. It is one of the great summer pastures of Jumla district, and in July and August it is busy with shepherds and their flocks.",
        },
        flightsFaq,
      ],
      hardest: {
        question: "How hard is the Rara and Guthichaur Tour?",
        answer: "It is easy. The walking is short — three hours each way between Talcha and the lake, walks on the meadows and the optional climb to Murma Top. The drive from Gothichaur to Talcha is long and rough, around nine hours. Anyone in reasonable health can do it.",
      },
      gallery: G.RARA_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Talcha, after the drive from Gothichaur",
      walkTo: "Talcha",
      related: ["kathmandu-city-tour"],
    },
    (c, begin, end) => [...begin, D.KTM_NEPALGUNJ, W.NEPALGUNJ_JUMLA, W.JUMLA_GOTHICHAUR, W.GOTHICHAUR_TALCHA, W.TALCHA_RARA, ...RARA_STAY, end],
  ),

  trek(
    {
      title: "Rara Lake and Shey Phoksundo Trek",
      difficulty: "challenging",
      heroImage: G.DOLPO_PHOTOS[3].id,
      permits: ["Lower Dolpo Restricted Area Permit", "Shey Phoksundo National Park entry permit", RARA_NP],
      permitUsd: 110,
      next: "the flight to Nepalgunj",
      brief: "the crossing of the <strong>Kagmara La (5,115 m)</strong> from Phoksundo towards Jumla",
      restrictedName: "Lower Dolpo Restricted Area Permit",
      send: "This trek has taken you between Nepal's two great lakes, Phoksundo and Rara, over the Kagmara La and through the hills of Karnali.",
      crux: "The crux is the <strong>Kagmara La (5,115 m)</strong> between Phoksundo and the Jagdulla valley: a steep climb on scree and often snow and a long descent, around eight hours, after only one night above 4,000 m. The days from Kaigaon to Jumla are long and remote.",
      overview: [
        "The <strong>Rara Lake and Shey Phoksundo Trek</strong> links the two great lakes of western Nepal on foot. You fly to Juphal in Dolpo and walk up the Suli Gad to the turquoise <strong>Phoksundo Lake</strong> and the Bon village of Ringmo, then head west through the Pungmo valley and over the <strong>Kagmara La (5,115 m)</strong> to Hurikot and Kaigaon in the Jagdulla valley.",
        "From Kaigaon an old trading trail crosses the forested ridges to the meadows of Gothichaur and <strong>Jumla</strong>, and you continue north over the Danphe Lagna and the Ghurchi Lagna to <strong>Rara Lake (2,990 m)</strong>, Nepal's largest, for two nights before flying out from Talcha.",
      ],
      highlights: [
        ["Two Great Lakes", "Walk from Phoksundo, Nepal's deepest lake, to Rara, its largest."],
        ["Kagmara La (5,115 m)", "Cross the high pass between Dolpo and the hills of Karnali."],
        ["Phoksundo and Ringmo", "Spend two nights by the turquoise lake and the Bon village on its shore."],
        ["Jumla and Gothichaur", "Pass through the summer meadows and the old capital of Karnali."],
        ["Rara Lake", "Finish with two nights at Rara, ringed by forest and snow peaks."],
      ],
      faqs: [
        {
          question: "Is the Kagmara La difficult?",
          answer: "It is a high, steep pass rather than a technical one. The climb from the east camp is on scree and often snow, and the descent can be icy early in the season; your guide may fix a rope where needed. It is crossed only in the main seasons, when the snow is firm or gone, and the crew carries everything for the camps on either side.",
        },
        flightsFaq,
      ],
      hardest: {
        question: "How hard is the Rara Lake and Shey Phoksundo Trek?",
        answer: "It is challenging. You walk on 16 days, cross the 5,115 m Kagmara La and several other passes, and camp in remote country between Phoksundo and Jumla. Some days are eight hours. You should be fit, have trekked above 4,500 m before and be happy with simple camp life.",
      },
      gallery: G.DOLPO_PHOTOS,
      galleryNote: "Photos of lakes, villages and high camps on similar routes in the Himalaya.",
      walkFrom: "Dunai, after the flights via Nepalgunj to Juphal",
      walkTo: "Talcha, the airstrip near Rara",
      related: ["jomsom-muktinath-trek"],
    },
    (c, begin, end) => [
      ...begin,
      D.KTM_NEPALGUNJ,
      D.NEPALGUNJ_JUPHAL_DUNAI,
      D.DUNAI_CHHEPKA,
      D.CHHEPKA_SUMDUWA,
      D.SUMDUWA_RINGMO,
      D.RINGMO_EXPLORE,
      W.RINGMO_KAGMARA_EAST,
      W.KAGMARA_LA_DAY,
      W.KAGMARA_PHEDI_KAIGAON,
      W.KAIGAON_CHOTRA,
      W.CHOTRA_GOTHICHAUR,
      W.GOTHICHAUR_JUMLA,
      W.JUMLA_CHAUTHA,
      W.CHAUTHA_PINA,
      W.PINA_RARA,
      ...RARA_STAY,
      end,
    ],
  ),

  trek(
    {
      title: "Chhayanath Valley Trek",
      difficulty: "moderate",
      heroImage: G.FARWEST_PHOTOS[0].id,
      permits: ["Mugu Restricted Area Permit", RARA_NP],
      permitUsd: 120,
      next: "the flight to Nepalgunj",
      brief: "the walk up the Mugu Karnali to <strong>Dolphu (3,410 m)</strong>",
      restrictedName: "Mugu Restricted Area Permit",
      send: "This trek has taken you from Rara up the Mugu Karnali into the Chhayanath valley, inside Nepal's newest national park.",
      crux: "There is no high pass. The hardest days are the walks up the Mugu Karnali to the camp and on to Dolphu, and the hike up the Chhayanath valley to around 4,000 m.",
      overview: [
        "The <strong>Chhayanath Valley Trek</strong> goes into one of the most remote corners of Nepal, the upper Mugu Karnali, recently protected as <strong>Chhayanath National Park</strong>. You fly to Talcha and walk to <strong>Rara Lake</strong>, then down to Mugu's small headquarters at Gamgadhi and east up the gorge of the <strong>Mugu Karnali</strong>, on the old trade route to Tibet, through Mangri and the forest of the upper valley.",
        "The route turns into the <strong>Chhayanath valley</strong> to the remote village of <strong>Dolphu (3,410 m)</strong>, where families herd yaks and farm barley, and you spend a day walking up the valley towards the pilgrimage site that gives it its name, beneath the peaks of the Mugu–Dolpo border. You return down the valley and drive back to Talcha for the flight out.",
      ],
      highlights: [
        ["Chhayanath National Park", "Trek in Nepal's newest national park, home to snow leopards and musk deer."],
        ["Dolphu", "Stay in a remote village of the upper Mugu that very few outsiders have visited."],
        ["The Mugu Karnali", "Walk the gorge of the old trade route to Tibet."],
        ["Rara Lake", "Begin at Nepal's largest lake, ringed by forest and snow peaks."],
        ["A Restricted Area", "Trek in an area that sees only a handful of foreign visitors a year."],
      ],
      faqs: [
        {
          question: "What is Chhayanath National Park?",
          answer: "The government decided to create Chhayanath National Park in 2025, in the Mugum Karmarong area of upper Mugu around Dolphu, linking Rara with Shey Phoksundo National Park. It is named after a pilgrimage site high in the valley. The park is new, and its rules and fees are still being set up; we include whatever entry fee applies when you travel.",
        },
        {
          question: "Why is upper Mugu restricted?",
          answer: "The upper Mugu Karnali leads to the Tibetan border, and the government lists Mugu village, Dolphu, Pulu and the nearby areas as restricted. The permit costs US$90 for the first week and US$15 a day after, and is issued only to groups of two or more with a licensed guide. It is included.",
        },
      ],
      hardest: {
        question: "How hard is the Chhayanath Valley Trek?",
        answer: "It is moderate. The walking days are five or six hours on remote trails up the gorge, with no high pass, and the highest point is around 4,000 m on the day hike from Dolphu. Some nights are in camp or homestays. You should be fit and comfortable with simple conditions.",
      },
      gallery: G.FARWEST_PHOTOS,
      galleryNote: NOTE,
      walkFrom: "Talcha, after the flights via Nepalgunj",
      walkTo: "Mangri, where a jeep takes you back to Talcha",
      related: ["ghorepani-poon-hill-trek-4-days"],
    },
    (c, begin, end) => [
      ...begin,
      D.KTM_NEPALGUNJ,
      W.NEPALGUNJ_TALCHA_RARA,
      W.RARA_GAMGADHI,
      W.GAMGADHI_MANGRI,
      W.MANGRI_MUGU_CAMP,
      W.MUGU_CAMP_DOLPHU,
      W.CHHAYANATH_HIKE,
      W.DOLPHU_MUGU_CAMP,
      W.MUGU_CAMP_MANGRI,
      W.MANGRI_TALCHA,
      W.TALCHA_KTM,
      end,
    ],
  ),
];
