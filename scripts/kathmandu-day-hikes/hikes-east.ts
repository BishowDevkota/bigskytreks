import { at } from "../new-treks/types";
import { C, g, P } from "./photos";
import {
  BAJRAYOGINI,
  BALTHALI,
  BHAKTAPUR,
  CHANGU_NARAYAN,
  DANDAGAUN,
  DHULIKHEL,
  KAFLENIGAUN,
  KARTIKE,
  KAVRE_BHANJYANG,
  KHOPASI,
  NAGARKOT,
  NAGARKOT_TOWER,
  NAMOBUDDHA,
  PANAUTI,
  PANORAMIC_VIEWPOINT,
  RAVI_OPI,
  SALINADI,
  SANKHU,
  TELKOT,
} from "./places";
import type { DayHike } from "./types";

/**
 * The eastern rim and beyond: the Nagarkot ridge, Changu Narayan, Sankhu,
 * Bhaktapur, and the hill towns of Kavre — Dhulikhel, Namobuddha, Panauti and
 * Balthali — just outside the valley to the south-east.
 */

const CHANGU_FEE = { item: "the Changu Narayan temple entry ticket", usd: 3 };
const BHAKTAPUR_FEE = { item: "the Bhaktapur Durbar Square entry ticket", usd: 14 };

export const nagarkotChangu: DayHike = {
  title: "Nagarkot Sunrise View and Changu Narayan Day Hike",
  slug: "nagarkot-sunrise-view-and-changu-narayan-day-hike",
  difficulty: "moderate",
  priceClass: "long",
  fees: [CHANGU_FEE],
  departureDay: "monday",
  driveOut: { minutes: 75, note: "before dawn" },
  driveBack: { minutes: 60, note: "through Bhaktapur" },
  stops: [NAGARKOT_TOWER, TELKOT, CHANGU_NARAYAN],
  high: 0,
  walkHours: [4, 5],
  breakfast: "Breakfast at a hotel or café near the Nagarkot View Tower after the sunrise.",
  dayTitle: `Drive to ${at(NAGARKOT_TOWER)} for Sunrise, Hike via ${at(TELKOT)} to ${at(CHANGU_NARAYAN)} and Drive Back to Kathmandu`,
  paras: [
    "An early start: your guide and driver collect you about an hour and a quarter before sunrise for the drive east through Bhaktapur and up the winding road to the Nagarkot ridge. From the <strong>Nagarkot View Tower (2,175 m)</strong> the Himalaya runs along the whole northern horizon — Manaslu and the Ganesh Himal far to the west, Langtang, Dorje Lakpa and the Jugal Himal straight ahead, Gaurishankar to the east and, on the clearest mornings, the dark tip of Everest far beyond — as the first light turns the snow pink and then gold.",
    "After breakfast with the view the walk begins. The trail heads north along the ridge and then west, dropping gently through pine forest, past farmhouses and terraced fields of rice, wheat and mustard, with the mountains at your back. Around two hours on you reach <strong>Telkot (1,525 m)</strong>, a saddle with tea shops where the old village trail meets the road, for a break in the shade.",
    "From Telkot the path follows the forested crest west, rising and falling gently, until the pagoda roofs of <strong>Changu Narayan (1,541 m)</strong> appear among the trees. It is the oldest temple in the Kathmandu Valley and part of its UNESCO World Heritage Site. A stone pillar in the courtyard carries an inscription of King Manadeva dated 464 AD, the oldest dated inscription in Nepal; the two-tiered temple itself was rebuilt in 1702 after a fire. Around it stands an open-air gallery of Licchavi stone sculpture, including Vishnu riding Garuda and Vishnu Vikranta striding across the three worlds, which your guide explains before lunch in the village.",
    "After lunch your vehicle meets you at the village gate for the drive back through Bhaktapur, about an hour, so you are at your hotel by the middle of the afternoon.",
  ],
  schedule: [
    ["4:30 am", "Pick-up from your hotel — about 75 minutes before sunrise, so earlier in summer and later in winter."],
    ["5:45 am", "Climb the Nagarkot View Tower for sunrise over the Himalaya."],
    ["7:00 am", "Breakfast with the view, then set off north along the ridge."],
    ["9:30 am", "Tea break at Telkot."],
    ["11:30 am", "Arrive at Changu Narayan and visit the temple with your guide."],
    ["12:30 pm", "Lunch in Changu village."],
    ["1:30 pm", "Drive back through Bhaktapur."],
    ["2:30 pm", "Back at your hotel."],
  ],
  overview: [
    "The Nagarkot Sunrise View and Changu Narayan Day Hike joins two of the Kathmandu Valley's best-loved sights with a walk through the hill country between them. You watch the sun come up over the Himalaya from the viewing tower on the Nagarkot ridge, have breakfast with the mountains in front of you, then follow the old village trail down through pine forest and farmland to Changu Narayan, the oldest temple in the valley.",
    "Most of the walk is downhill on good paths, so anyone who walks regularly will enjoy it. It finishes at a UNESCO World Heritage temple whose courtyard holds some of the finest stone sculpture in Nepal, some of it 1,500 years old. A private vehicle takes you out before dawn and has you back in Kathmandu by mid-afternoon, with the rest of the day free.",
  ],
  highlights: [
    ["Himalayan Sunrise", "From the Nagarkot View Tower the snow peaks from Manaslu to Gaurishankar turn pink and gold one after another — with Everest itself on the clearest mornings."],
    ["Breakfast With a View", "A hot breakfast on the ridge while the light is still on the mountains."],
    ["Ridge and Village Trail", "A mostly downhill walk through pine forest, terraced fields and farm hamlets, with the mountains behind you."],
    ["Changu Narayan Temple", "The valley's oldest temple, a UNESCO World Heritage monument with Nepal's oldest dated inscription, from 464 AD."],
    ["Licchavi Sculpture", "Vishnu on Garuda, Vishnu Vikranta and other masterpieces of stone carving in the temple courtyard."],
  ],
  trail:
    "A well-used trail: a short stretch along the ridge road at the start, then dirt paths and old stone steps through pine forest, farmland and small settlements, with a few short rises between Telkot and Changu. Most of the height is lost gently, but the descent is long, so walking poles help anyone with sensitive knees. Shade is patchy after mid-morning.",
  season:
    "Sunrise is the point of the day, so October to early December, when the air is clearest, is the best time, and February and March are often very good too. In April and May haze often softens the view at dawn, and from June to September cloud usually hides the peaks — the walk and the temple are still lovely, but do not count on the mountains.",
  faqs: [
    {
      question: "What time is sunrise at Nagarkot?",
      answer: "Between about 5:05 am in June and 6:55 am in January. We set the pick-up about an hour and a quarter before sunrise, so you climb the tower in the half-light and see the whole show.",
    },
    {
      question: "Can I really see Everest from Nagarkot?",
      answer: "On clear mornings, yes — it appears as a small dark summit far to the east, behind nearer peaks that look much bigger. Your guide will point it out; a pair of binoculars helps.",
    },
    {
      question: "Can we add Bhaktapur on the way back?",
      answer: "Yes. Choose the Bhaktapur Durbar Square add-on and your guide spends about two hours with you in Bhaktapur's squares before the drive home, with the entry ticket included.",
    },
  ],
  addons: [
    { title: "Bhaktapur Durbar Square Visit", description: "About two hours in Bhaktapur's squares with your guide on the way home, entry ticket included.", unit: "person", pricePerUnit: 20 },
    { title: "Night in Nagarkot Before the Hike", description: "Drive up the afternoon before and sleep on the ridge instead of the pre-dawn start. A double room in a mid-range hotel with breakfast.", unit: "room", pricePerUnit: 55 },
  ],
  heroImage: P.nagarkotSunrise.id,
  gallery: [
    g(P.nagarkotSunrise, "Sunrise over the hills from Nagarkot, the start of the day."),
    g(P.predawn, C.predawn),
    g(P.nagarkotRidge, "The Nagarkot ridge, with the snow peaks north of the valley behind."),
    g(P.terraces, C.terraces),
    g(P.stoneSteps, C.stoneSteps),
  ],
  similar: ["nagarkot-to-bhaktapur-day-hike", "nagarkot-panoramic-day-hike", "nagarkot-to-dhulikhel-ridge-day-hike", "sankhu-to-nagarkot-day-hike"],
  meta: {
    title: "Nagarkot Sunrise and Changu Narayan Day Hike | Big Sky Treks",
    description: "Watch sunrise over the Himalaya from Nagarkot, then hike the ridge trail to Changu Narayan, the Kathmandu Valley's oldest temple. Guided, with transport.",
    keywords: ["Nagarkot sunrise hike", "Nagarkot to Changu Narayan hike", "Changu Narayan hike", "Nagarkot day hike", "Nagarkot sunrise tour from Kathmandu"],
  },
};

export const nagarkotDhulikhel: DayHike = {
  title: "Nagarkot to Dhulikhel Ridge Day Hike",
  slug: "nagarkot-to-dhulikhel-ridge-day-hike",
  difficulty: "moderate",
  priceClass: "long",
  fees: [],
  departureDay: "thursday",
  driveOut: { minutes: 75 },
  driveBack: { minutes: 75, note: "on the Araniko Highway" },
  stops: [NAGARKOT_TOWER, RAVI_OPI, DHULIKHEL],
  high: 0,
  walkHours: [5, 6],
  dayTitle: `Drive to ${at(NAGARKOT_TOWER)}, Hike the Ridge via ${at(RAVI_OPI)} to ${at(DHULIKHEL)} and Drive Back to Kathmandu`,
  paras: [
    "An early pick-up for the drive east through Bhaktapur and up to the Nagarkot ridge. The walk starts at the <strong>Nagarkot View Tower (2,175 m)</strong> on the ridge's southern summit, where the morning view takes in the Himalaya from the Ganesh Himal and Langtang to the Jugal Himal and Gaurishankar, with the valley spread out to the west.",
    "From the tower the trail drops off the summit and follows the long spine of the ridge south-east, through pine and broadleaf forest and along the edges of terraced fields, past farmhouses where maize hangs drying under the eaves. The hills of Kavre fall away on both sides and the mountains stay in view behind you whenever the trees open. After about three hours you reach <strong>Ravi Opi (1,570 m)</strong>, a farming village of rice and mustard terraces, for lunch.",
    "In the afternoon the path continues gently down and along the ridge through more farmland, past the campus of Kathmandu University on the edge of Dhulikhel, and into the town. <strong>Dhulikhel (1,550 m)</strong> is an old Newar trading town on a hill above the Araniko Highway, the road to Tibet, with a compact old quarter of brick houses, carved wooden windows and small temple squares. If there is time and the sky is clear, your guide takes you to a viewpoint on the edge of town for the afternoon light on the mountains.",
    "Your vehicle meets you in Dhulikhel for the drive back along the Araniko Highway through Banepa and Bhaktapur, about an hour and a quarter, arriving in the early evening.",
  ],
  schedule: [
    ["6:30 am", "Pick-up from your hotel for the drive to Nagarkot."],
    ["7:45 am", "Morning view from the Nagarkot View Tower, then start walking south along the ridge."],
    ["10:00 am", "Tea break in a ridge-top village."],
    ["11:30 am", "Lunch at Ravi Opi."],
    ["12:30 pm", "Continue along the ridge to Dhulikhel."],
    ["2:30 pm", "Arrive in Dhulikhel; walk through the old town."],
    ["3:30 pm", "Drive back to Kathmandu on the Araniko Highway."],
    ["4:45 pm", "Back at your hotel."],
  ],
  overview: [
    "The Nagarkot to Dhulikhel Ridge Day Hike walks the hill crest between two of the classic Himalayan viewpoints east of Kathmandu. It starts at the viewing tower on Nagarkot's southern summit and follows the ridge south-east through pine forest, farm villages and terraced fields to Dhulikhel, an old Newar town on the road to Tibet. It is the last day of the popular Chisapani–Nagarkot–Dhulikhel trek, done here as a single day from Kathmandu.",
    "The trail loses height gently over the day with only short climbs, so it suits most regular walkers. It is a quiet, rural walk on village paths rather than a wilderness trail — a chance to see how the hill farmers of Kavre live, with the Himalaya behind you most of the way when the sky is clear.",
  ],
  highlights: [
    ["Nagarkot View Tower", "The walk begins at the tower on Nagarkot's highest point, with the whole Himalayan skyline from the Ganesh Himal to Gaurishankar."],
    ["A True Ridge Walk", "Nearly the whole day on the crest of the hills, with views falling away on both sides."],
    ["Farm Villages of Kavre", "Terraced rice and mustard fields, maize drying under the eaves and lunch in the village of Ravi Opi."],
    ["Dhulikhel Old Town", "Brick houses, carved windows and temple squares in a Newar trading town on the road to Tibet."],
    ["Downhill All Day", "The route loses height gently from 2,175 m to 1,550 m, so it is easier than its length suggests."],
  ],
  trail:
    "Dirt paths, farm tracks and a few short sections of village road, mostly along or just below the crest of the ridge. The ground is easy to follow with a guide but has several junctions where village paths branch off. There is good shade in the forest stretches near Nagarkot and little in the farmland near Dhulikhel, so carry enough water and sun protection for the afternoon.",
  season:
    "October to March gives the best mountain views from both ends of the walk, and the mild winter days suit a long ridge walk well. In spring the hills are dry and dusty and haze builds by late morning, and in the monsoon the mud on the farm tracks makes the day slower, though the terraces are a brilliant green.",
  faqs: [
    {
      question: "Is this the same route as the Chisapani–Nagarkot–Dhulikhel trek?",
      answer: "It is the last day of that trek, done as a day hike from Kathmandu. If you would like the full three-day version, with nights in Chisapani and Nagarkot, ask us and we will put it together.",
    },
    {
      question: "Can I start with the sunrise at Nagarkot?",
      answer: "Yes. Ask for a sunrise start and we pick you up about 75 minutes before sunrise, so you watch it from the tower and begin walking after breakfast. You will then finish in Dhulikhel earlier in the afternoon.",
    },
  ],
  heroImage: P.nagarkotHillside.id,
  gallery: [
    g(P.nagarkotHillside, "Nagarkot's hillside, facing the Himalaya across the northern horizon."),
    g(P.nagarkotRidge, "The Nagarkot ridge where the walk begins, with the snow peaks behind."),
    g(P.terraces, C.terraces),
    g(P.hillTrail, C.hillTrail),
    g(P.rimTown, "Brick houses on a hillside east of the valley, with a snow peak beyond."),
  ],
  similar: ["dhulikhel-to-namobuddha-day-hike", "nagarkot-panoramic-day-hike", "nagarkot-sunrise-view-and-changu-narayan-day-hike", "namobuddha-to-panauti-village-day-hike"],
  meta: {
    title: "Nagarkot to Dhulikhel Ridge Day Hike from Kathmandu | Big Sky Treks",
    description: "Walk the hill crest from the Nagarkot View Tower to Dhulikhel through pine forest and farm villages, with the Himalaya behind you. A guided day hike.",
    keywords: ["Nagarkot to Dhulikhel hike", "Nagarkot Dhulikhel hiking", "Dhulikhel day hike", "Nagarkot ridge walk", "Nagarkot hike from Kathmandu"],
  },
};

export const dhulikhelNamobuddha: DayHike = {
  title: "Dhulikhel to Namobuddha Day Hike",
  slug: "dhulikhel-to-namobuddha-day-hike",
  difficulty: "moderate",
  priceClass: "long",
  fees: [],
  departureDay: "tuesday",
  driveOut: { minutes: 75, note: "on the Araniko Highway" },
  driveBack: { minutes: 105, note: "through Dhulikhel" },
  stops: [DHULIKHEL, KAVRE_BHANJYANG, NAMOBUDDHA],
  high: 2,
  walkHours: [3.5, 4],
  dayTitle: `Drive to ${at(DHULIKHEL)}, Hike via ${at(KAVRE_BHANJYANG)} to ${at(NAMOBUDDHA)} and Drive Back to Kathmandu`,
  paras: [
    "After breakfast your guide and driver collect you for the drive east out of the valley on the Araniko Highway, through Bhaktapur and Banepa to <strong>Dhulikhel (1,550 m)</strong>, about an hour and a quarter. The town sits on a hill facing a long stretch of the Himalaya, and on a clear morning the snow peaks from Langtang to Gaurishankar line the northern skyline as you set off.",
    "The trail leaves Dhulikhel to the south-east, dropping through pine woods and then following farm paths across terraced fields and past small hamlets, where buffaloes are tethered beside the houses and grain is laid out to dry. It rejoins the road briefly at <strong>Kavre Bhanjyang (1,545 m)</strong>, a village on a saddle with a few tea shops, which makes a good place for a break.",
    "From Kavre Bhanjyang the path climbs steadily through forest and hillside farms, and the last stretch is lined with prayer flags and chortens. <strong>Namobuddha (1,750 m)</strong> is one of the most sacred Buddhist sites in Nepal. The stupa below the hill marks the place where, in the story of an earlier life of the Buddha, Prince Mahasattva gave his own body to feed a starving tigress and her cubs; a stone carving of the scene stands on the hilltop above. Crowning the hill is the Thrangu Tashi Yangtse Monastery, founded by the Tibetan teacher Thrangu Rinpoche, whose painted prayer hall you can visit when there is no ceremony.",
    "Lunch is at a restaurant beside the monastery, looking out over the hills. In the afternoon your vehicle takes you back down through Dhulikhel and along the highway to Kathmandu, about an hour and three quarters.",
  ],
  schedule: [
    ["7:30 am", "Pick-up from your hotel for the drive to Dhulikhel."],
    ["8:45 am", "Start walking from Dhulikhel, with the morning view of the Himalaya."],
    ["10:30 am", "Tea break at Kavre Bhanjyang."],
    ["12:15 pm", "Arrive at Namobuddha; visit the stupa, the tigress carving and the monastery."],
    ["1:15 pm", "Lunch beside the monastery."],
    ["2:15 pm", "Drive back to Kathmandu."],
    ["4:00 pm", "Back at your hotel."],
  ],
  overview: [
    "The Dhulikhel to Namobuddha Day Hike walks from a Newar hill town on the road to Tibet to one of the most sacred Buddhist sites in Nepal. The trail crosses the farmland and forest of Kavre, south-east of the Kathmandu Valley, and climbs to Namobuddha, where an earlier incarnation of the Buddha is said to have given his body to a starving tigress.",
    "It is a half-day on foot on good village trails, with one steady climb at the end, followed by time at the stupa and the large Tibetan monastery on the hilltop. The walk shows a quieter, rural side of Nepal within easy reach of the capital, with views of the Himalaya from Dhulikhel at the start.",
  ],
  highlights: [
    ["Himalayan View from Dhulikhel", "On clear mornings the snow peaks from Langtang to Gaurishankar fill the skyline as you set off."],
    ["Kavre's Farmland", "Terraced fields, small hamlets and pine woods on the old paths between villages."],
    ["The Story of the Tigress", "Namobuddha's stupa and hilltop carving tell how Prince Mahasattva gave his body to a starving tigress."],
    ["Thrangu Tashi Yangtse Monastery", "A large Tibetan monastery on the summit of the hill, with a painted prayer hall and monks at study."],
    ["Prayer-Flag Hilltop", "The last climb is lined with chortens and prayer flags, and lunch looks out over the hills."],
  ],
  trail:
    "A mix of forest paths, farm trails and a few short sections of quiet dirt road. The first half undulates gently; the climb from Kavre Bhanjyang to Namobuddha is steady but never steep for long. The trail is popular with Nepali hikers and pilgrims at weekends and quiet on weekdays.",
  season:
    "Good all year apart from the wettest weeks of July and August. October to March brings the clearest Himalayan views from Dhulikhel and comfortable walking weather. Namobuddha is especially lively around Losar, the Tibetan New Year in February or March, and on full-moon days.",
  faqs: [
    {
      question: "Can we visit inside the monastery?",
      answer: "Visitors are welcome in the courtyard and usually in the prayer hall when there is no ceremony. Take your shoes off at the door, walk clockwise around the stupa and prayer wheels, and ask before photographing monks.",
    },
    {
      question: "Can we stay overnight at Namobuddha?",
      answer: "Yes. There is a guesthouse and a small resort near the monastery, and the morning prayers are a highlight. Ask us to extend the hike into an overnight trip, continuing to Panauti the next day.",
    },
  ],
  heroImage: P.whiteStupa.id,
  gallery: [
    g(P.whiteStupa, C.whiteStupa),
    g(P.flagsHillside, C.flagsHillside),
    g(P.terraces, C.terraces),
    g(P.hillTrail, C.hillTrail),
  ],
  similar: ["namobuddha-to-panauti-village-day-hike", "nagarkot-to-dhulikhel-ridge-day-hike", "panauti-to-balthali-village-day-hike", "kopan-monastery-day-hike"],
  meta: {
    title: "Dhulikhel to Namobuddha Day Hike from Kathmandu | Big Sky Treks",
    description: "Hike from Dhulikhel through Kavre's farmland to Namobuddha, the sacred stupa of the tigress legend, and its hilltop Tibetan monastery. Guided day trip.",
    keywords: ["Dhulikhel to Namobuddha hike", "Namobuddha hike", "Namobuddha day trip", "Dhulikhel Namobuddha hiking", "Namo Buddha monastery hike"],
  },
};

export const namobuddhaPanauti: DayHike = {
  title: "Namobuddha to Panauti Village Day Hike",
  slug: "namobuddha-to-panauti-village-day-hike",
  difficulty: "easy",
  priceClass: "long",
  fees: [],
  departureDay: "friday",
  driveOut: { minutes: 105, note: "via Dhulikhel" },
  driveBack: { minutes: 75, note: "via Banepa" },
  stops: [NAMOBUDDHA, PANAUTI],
  high: 0,
  walkHours: [3, 3.5],
  dayTitle: `Drive to ${at(NAMOBUDDHA)}, Hike Down to ${at(PANAUTI)} and Drive Back to Kathmandu`,
  paras: [
    "An early pick-up for the drive east on the Araniko Highway to Dhulikhel and then up the hill road to <strong>Namobuddha (1,750 m)</strong>, about an hour and three quarters. You arrive while the morning is still quiet, often in time to hear the monks chanting in the Thrangu Tashi Yangtse Monastery that crowns the hill. Your guide tells the story behind the place — how Prince Mahasattva, the Buddha in an earlier life, gave his body to a starving tigress and her cubs — at the stone carving of the scene on the hilltop and at the stupa below, where pilgrims circle the dome and spin the prayer wheels.",
    "The walk to Panauti is almost all downhill. The trail leaves the monastery to the west and follows paths and farm tracks down the ridge through pine forest and terraced fields, past farmhouses and haystacks, with views back to the monastery on its hill.",
    "Lower down the path crosses the fields of the Roshi Khola valley and enters <strong>Panauti (1,450 m)</strong>, a medieval Newar town at the meeting of two rivers, the Roshi Khola and the Punyamati. Its brick lanes have changed little in centuries. At the riverside stands the Indreshwar Mahadev temple, first built in 1294 and one of the oldest pagoda temples in Nepal, its roof struts carved with gods and goddesses. Across the river is the Brahmayani temple and the cremation ghats where the rivers meet.",
    "After lunch in Panauti and a walk through the old town, your vehicle drives you back through Banepa to Kathmandu, about an hour and a quarter.",
  ],
  schedule: [
    ["6:45 am", "Pick-up from your hotel for the drive to Namobuddha."],
    ["8:30 am", "Morning at Namobuddha: the monastery, the tigress carving and the stupa."],
    ["9:30 am", "Start the walk down through forest and farmland."],
    ["12:30 pm", "Arrive in Panauti; lunch in the old town."],
    ["1:30 pm", "Indreshwar Mahadev temple, the river confluence and the old lanes."],
    ["2:45 pm", "Drive back to Kathmandu."],
    ["4:00 pm", "Back at your hotel."],
  ],
  overview: [
    "The Namobuddha to Panauti Village Day Hike links a hilltop Buddhist pilgrimage site with one of the best-preserved medieval towns in Nepal, by way of an easy downhill walk through the farmland of Kavre. You spend the morning at Namobuddha, the stupa and monastery of the tigress legend, then walk down through forest and terraced fields to Panauti, a Newar town of brick lanes and ancient temples at the meeting of two rivers.",
    "With the drive out to the hilltop and nearly all of the walking downhill, this is one of the gentlest full-day hikes around Kathmandu, and a good choice for families and anyone more interested in culture than in climbing.",
  ],
  highlights: [
    ["Namobuddha in the Morning", "Monks chanting in the hilltop monastery and pilgrims circling the stupa of the tigress legend."],
    ["Downhill Village Trail", "An easy walk through pine forest and terraced fields, with views back to the monastery."],
    ["Panauti's Old Town", "Brick lanes, carved windows and courtyards in a Newar town that has changed little in centuries."],
    ["Indreshwar Mahadev", "One of the oldest pagoda temples in Nepal, first built in 1294, with richly carved roof struts."],
    ["Two Rivers", "The sacred confluence of the Roshi Khola and the Punyamati, with temples and ghats on both banks."],
  ],
  trail:
    "Forest paths and farm tracks, descending gently for most of the way with a few short rises, then flat field paths into Panauti. It is easy to walk but rough in places, and muddy after rain. There is shade in the upper forest and very little lower down.",
  season:
    "Good all year apart from the wettest weeks of the monsoon. October to March has the clearest skies and pleasant walking temperatures; in the warm months, the early start keeps you ahead of the heat in the lower valley. Panauti's chariot festival in early summer and the great Makar Mela, held every twelve years, fill the town with pilgrims.",
  faqs: [
    {
      question: "Is this hike suitable for older walkers?",
      answer: "Yes — it is mostly downhill on good paths, and the guide sets an easy pace. The descent is long, so walking poles help anyone with sensitive knees.",
    },
    {
      question: "Can we combine it with the Dhulikhel to Namobuddha hike?",
      answer: "Yes, over two days with a night at Namobuddha, or as one long day of about seven hours on foot for fit walkers. Ask us and we will plan it.",
    },
  ],
  heroImage: P.pagodaArch.id,
  gallery: [
    g(P.pagodaArch, C.pagodaArch),
    g(P.whiteStupa, C.whiteStupa),
    g(P.terraces, C.terraces),
    g(P.brickTemple, C.brickTemple),
    g(P.flagsHillside, C.flagsHillside),
  ],
  similar: ["dhulikhel-to-namobuddha-day-hike", "panauti-to-balthali-village-day-hike", "nagarkot-to-dhulikhel-ridge-day-hike", "nagarkot-to-bhaktapur-day-hike"],
  meta: {
    title: "Namobuddha to Panauti Village Day Hike | Big Sky Treks",
    description: "Morning at the Namobuddha monastery, then an easy downhill hike through Kavre's farmland to Panauti, a medieval Newar town of temples and brick lanes.",
    keywords: ["Namobuddha to Panauti hike", "Panauti hike", "Panauti village tour", "Namobuddha Panauti day trip", "Panauti day hike from Kathmandu"],
  },
};

export const nagarkotPanoramic: DayHike = {
  title: "Nagarkot Panoramic Day Hike",
  slug: "nagarkot-panoramic-day-hike",
  difficulty: "moderate",
  priceClass: "long",
  fees: [],
  departureDay: "wednesday",
  driveOut: { minutes: 75 },
  driveBack: { minutes: 75 },
  stops: [NAGARKOT, KARTIKE, DANDAGAUN, PANORAMIC_VIEWPOINT, KAFLENIGAUN, NAGARKOT],
  high: 0,
  walkHours: [4, 5],
  dayTitle: `Drive to ${at(NAGARKOT)}, Hike the Panoramic Trail Loop via ${at(KARTIKE)} and ${at(DANDAGAUN)}, and Drive Back to Kathmandu`,
  paras: [
    "Your guide and driver collect you after an early breakfast for the drive east through Bhaktapur and up to <strong>Nagarkot (1,950 m)</strong>, about an hour and a quarter. The village sits on the eastern rim of the Kathmandu Valley facing the Himalaya, and the Nagarkot Panoramic Hiking Trail links that view with the villages on the slopes below it.",
    "The trail starts along the forest edge north of the village, then drops through pine woods to <strong>Kartike (1,745 m)</strong>, where the village section begins. The path winds between Tamang farmhouses, kitchen gardens and terraced fields, and on to <strong>Dandagaun (1,675 m)</strong>, a hamlet strung along the crest of a spur, where there is often a chance to stop for tea in a village house.",
    "From Dandagaun the panoramic section climbs back through forest of pine, oak and rhododendron to an open viewpoint where, on a clear day, the Himalaya fills the skyline beyond the deep valleys below — the view that gives the trail its name. Lunch is at a village café or a packed lunch on the trail. The loop then contours south past <strong>Kaflenigaun (1,765 m)</strong> and climbs gently back up to the Nagarkot ridge.",
    "Back in Nagarkot there is time for a last look at the mountains from a hotel terrace before the drive down through Bhaktapur to Kathmandu, arriving in the late afternoon.",
  ],
  schedule: [
    ["7:30 am", "Pick-up from your hotel for the drive to Nagarkot."],
    ["8:45 am", "Start the loop from Nagarkot along the forest edge."],
    ["9:45 am", "Kartike and the Tamang village walk to Dandagaun."],
    ["11:30 am", "The panoramic forest section and the northern viewpoint."],
    ["12:30 pm", "Lunch on the trail."],
    ["1:30 pm", "Back up to Nagarkot via Kaflenigaun."],
    ["2:30 pm", "Tea with the view, then drive back to Kathmandu."],
    ["4:00 pm", "Back at your hotel."],
  ],
  overview: [
    "The Nagarkot Panoramic Day Hike walks the Nagarkot Panoramic Hiking Trail, a loop that drops from the famous viewpoint on the eastern rim of the Kathmandu Valley into the farming villages on its slopes and climbs back through the forest to an open lookout over the Himalaya. Instead of only looking at the view from a hotel terrace, you walk through it — Tamang villages, terraced fields and pine and rhododendron forest, with the snow peaks of Langtang and the Jugal Himal across the valley.",
    "The trail is waymarked in places but easy to lose, which is where a guide earns their keep, and it has a couple of steady climbs on the way back up to the ridge. It suits anyone who walks regularly and wants a full, varied day out of the city without an early-morning start.",
  ],
  highlights: [
    ["The Panoramic Trail", "A marked loop with one of the widest Himalayan views on the valley rim, from Langtang to the Jugal Himal."],
    ["Tamang Village Walk", "Farmhouses, kitchen gardens and terraced fields in Kartike and Dandagaun, with tea in a village house."],
    ["Forest of Pine and Rhododendron", "Shady forest on the climb back to the ridge, red with rhododendron flowers in March and April."],
    ["Nagarkot Ridge", "Start and finish on the classic viewpoint east of Kathmandu, with tea on a hotel terrace at the end."],
    ["No Pre-dawn Start", "A relaxed mid-morning start, unlike the sunrise trips, and still back in the city by late afternoon."],
  ],
  trail:
    "Dirt paths, farm trails and forest tracks, with a long descent at the start and two steady climbs back up to the ridge in the second half. Signs exist but are patchy, and a few junctions are confusing, so the trail is much easier with a guide. The forest stretches are shady; the village section is open and sunny.",
  season:
    "October to December has the clearest views from the panoramic viewpoint, and March and April the rhododendrons in flower on the forest section. The monsoon makes the village paths muddy and the views usually cloudy, but the terraces are at their greenest and the trail is very quiet.",
  faqs: [
    {
      question: "Can I see the sunrise as well?",
      answer: "Yes. Ask for the sunrise version: we pick you up about 75 minutes before sunrise, you watch it from the Nagarkot View Tower, have breakfast and then walk the loop, finishing around midday.",
    },
    {
      question: "Is the Nagarkot Panoramic Hiking Trail well marked?",
      answer: "Only in places. There are signboards at the start of the village and panoramic sections, but many junctions are unmarked, and the paths change with the farming seasons. Your guide knows the current line.",
    },
  ],
  heroImage: P.nagarkotRidge.id,
  gallery: [
    g(P.nagarkotRidge, "The Nagarkot ridge, where the loop starts and finishes, with the snow peaks behind."),
    g(P.nagarkotHillside, "Nagarkot's hillside, facing the Himalaya across the northern horizon."),
    g(P.terraces, C.terraces),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.hillTrail, C.hillTrail),
  ],
  similar: ["nagarkot-sunrise-view-and-changu-narayan-day-hike", "sankhu-to-nagarkot-day-hike", "nagarkot-to-bhaktapur-day-hike", "nagarkot-to-dhulikhel-ridge-day-hike"],
  meta: {
    title: "Nagarkot Panoramic Hiking Trail Day Hike | Big Sky Treks",
    description: "Walk the Nagarkot Panoramic Hiking Trail through Tamang villages and forest to a lookout over Langtang and the Jugal Himal. Guided day hike from Kathmandu.",
    keywords: ["Nagarkot panoramic hiking trail", "Nagarkot panoramic hike", "Nagarkot village walk", "Nagarkot hiking", "Nagarkot nature trail"],
  },
};

export const sankhuNagarkot: DayHike = {
  title: "Sankhu to Nagarkot Day Hike",
  slug: "sankhu-to-nagarkot-day-hike",
  difficulty: "moderate",
  priceClass: "standard",
  fees: [],
  departureDay: "saturday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 75, note: "through Bhaktapur" },
  stops: [SANKHU, NAGARKOT],
  high: 1,
  walkHours: [4, 4.5],
  dayTitle: `Drive to ${at(SANKHU)}, Hike Up to ${at(NAGARKOT)} and Drive Back to Kathmandu`,
  paras: [
    "A short drive north-east across the valley, past Boudhanath and Jorpati, brings you to <strong>Sankhu (1,410 m)</strong>, about 45 minutes. Sankhu is one of the oldest Newar towns in the valley and was once a stop on the trade route to Tibet; its brick houses, carved windows and small squares were badly damaged in the 2015 earthquake and much of the town has since been rebuilt. Your guide leads you through the old town and out past the fields along the Salinadi, the river where thousands of devotees bathe during the Swasthani festival each winter.",
    "Beyond the river the climb begins. The trail rises steadily through farmland and then into pine and broadleaf forest, gaining height in long zig-zags with the whole north-eastern corner of the valley opening up behind you. Halfway up, village tea shops make good resting points, and the view back to the hill of Bajrayogini and the Shivapuri ridge widens with every bend.",
    "The last stretch follows the forest trail past the Buddha Peace Garden onto the Nagarkot ridge. At <strong>Nagarkot (1,950 m)</strong> you have lunch on a hotel terrace facing the Himalaya, with Langtang, Dorje Lakpa and the Jugal Himal on the northern skyline when the sky is clear.",
    "In the afternoon your vehicle drives you back down the winding Nagarkot road and through Bhaktapur to Kathmandu, about an hour and a quarter.",
  ],
  schedule: [
    ["8:00 am", "Pick-up from your hotel for the drive to Sankhu."],
    ["8:45 am", "Walk through Sankhu's old town and along the Salinadi."],
    ["9:30 am", "Start the climb through farmland and forest."],
    ["11:00 am", "Tea break at a village tea shop halfway up."],
    ["1:00 pm", "Arrive in Nagarkot; lunch with the Himalayan view."],
    ["2:15 pm", "Drive back through Bhaktapur."],
    ["3:30 pm", "Back at your hotel."],
  ],
  overview: [
    "The Sankhu to Nagarkot Day Hike climbs from one of the oldest Newar towns in the Kathmandu Valley to the most famous viewpoint on its eastern rim. You start among the brick lanes and temples of Sankhu, once a stop on the trade route to Tibet, and walk up through farmland and forest to Nagarkot, where lunch comes with a view of the Himalaya.",
    "It is a steady climb of three to four hours rather than a hard one, on good trails with tea shops on the way, and the drive home from Nagarkot means there is no descent at the end of the day. It is a good first hike in Nepal for anyone who wants to feel they have earned the view.",
  ],
  highlights: [
    ["Old Sankhu", "A Newar town on the old trade route to Tibet, with brick lanes, carved windows and small temple squares."],
    ["The Salinadi", "The river of the month-long Swasthani festival, when thousands of devotees fast and bathe here each winter."],
    ["A Climb You Can Enjoy", "A steady ascent through farmland and pine forest, with the valley opening up behind you."],
    ["Lunch at Nagarkot", "Lunch on a hotel terrace facing Langtang, Dorje Lakpa and the Jugal Himal."],
    ["No Descent", "The vehicle meets you at the top, so the day ends with the view, not a long walk down."],
  ],
  trail:
    "Village lanes and field paths at the start, then a well-made trail and old stone steps climbing through forest to the ridge, with a few short stretches of dirt road. The gradient is steady rather than steep. The forest gives good shade on the upper half of the climb.",
  season:
    "October to March is the best time for the views at Nagarkot and for comfortable climbing. In January and February, the Swasthani festival brings colour to the Salinadi on the way out of Sankhu. In spring and summer, start early to climb before the heat of the day.",
  faqs: [
    {
      question: "Can we visit the Bajrayogini temple too?",
      answer: "Yes, with an extra hour and a half: we climb to the temple from Sankhu first and then join the trail to Nagarkot. Ask when you book, or see the Sankhu to Bajrayogini Temple Day Hike for a shorter day centred on the temple.",
    },
    {
      question: "Can we walk down from Nagarkot instead of driving?",
      answer: "Yes — the Nagarkot to Bhaktapur or Nagarkot to Changu Narayan trails make a long but rewarding descent. Ask us and we will adjust the day.",
    },
  ],
  heroImage: P.nagarkotRidge.id,
  gallery: [
    g(P.nagarkotRidge, "Nagarkot on its forested ridge, the end of the climb from Sankhu."),
    g(P.pagodaArch, C.pagodaArch),
    g(P.terraces, C.terraces),
    g(P.stoneSteps, C.stoneSteps),
    g(P.nagarkotSunrise, "Morning over the hills from Nagarkot."),
  ],
  similar: ["sankhu-to-bajrayogini-temple-day-hike", "nagarkot-panoramic-day-hike", "nagarkot-to-bhaktapur-day-hike", "nagarkot-sunrise-view-and-changu-narayan-day-hike"],
  meta: {
    title: "Sankhu to Nagarkot Day Hike from Kathmandu | Big Sky Treks",
    description: "Climb from the old Newar town of Sankhu through farmland and pine forest to Nagarkot, with lunch facing the Himalaya. A guided day hike with transport.",
    keywords: ["Sankhu to Nagarkot hike", "Sankhu Nagarkot hiking", "Sankhu hike", "Nagarkot hike", "hike to Nagarkot"],
  },
};

export const nagarkotBhaktapur: DayHike = {
  title: "Nagarkot to Bhaktapur Day Hike",
  slug: "nagarkot-to-bhaktapur-day-hike",
  difficulty: "moderate",
  priceClass: "standard",
  fees: [BHAKTAPUR_FEE],
  departureDay: "saturday",
  driveOut: { minutes: 75 },
  driveBack: { minutes: 45 },
  stops: [NAGARKOT, TELKOT, BHAKTAPUR],
  high: 0,
  walkHours: [4, 5],
  dayTitle: `Drive to ${at(NAGARKOT)}, Hike via ${at(TELKOT)} Down to ${at(BHAKTAPUR)} and Drive Back to Kathmandu`,
  paras: [
    "An early pick-up for the drive through Bhaktapur and up to <strong>Nagarkot (1,950 m)</strong>, about an hour and a quarter, arriving while the morning light is still on the mountains. After a look at the view from the ridge — Langtang, Dorje Lakpa and the Jugal Himal across the northern horizon — you start the long walk down to the valley floor.",
    "The trail follows the ridge north-west through pine forest and farmland to <strong>Telkot (1,525 m)</strong>, a saddle with tea shops, where you stop for a break. From Telkot it turns south-west and drops through terraced fields, bamboo groves and small farming settlements, along old footpaths and the water-supply pipeline track at Kharipati, with the rooftops of Bhaktapur growing larger on the plain below.",
    "You walk into <strong>Bhaktapur (1,400 m)</strong>, the best preserved of the valley's three royal cities, for lunch and an afternoon with your guide in its squares. Durbar Square has the palace of fifty-five windows, the gilded Golden Gate and the stone Vatsala Durga temple; in Taumadhi Square the five-tiered Nyatapola, built in 1702, is the tallest pagoda in Nepal. You finish in Pottery Square, where potters throw pots on hand-spun wheels and set them out to dry in the sun — with time to try juju dhau, Bhaktapur's famous sweet yoghurt.",
    "In the late afternoon your vehicle drives you back to Kathmandu, about 45 minutes.",
  ],
  schedule: [
    ["7:00 am", "Pick-up from your hotel for the drive to Nagarkot."],
    ["8:15 am", "Morning view from the Nagarkot ridge, then start walking."],
    ["10:00 am", "Tea break at Telkot."],
    ["12:30 pm", "Arrive in Bhaktapur; lunch in the old city."],
    ["1:30 pm", "Durbar Square, Taumadhi Square and Pottery Square with your guide."],
    ["3:30 pm", "Drive back to Kathmandu."],
    ["4:15 pm", "Back at your hotel."],
  ],
  overview: [
    "The Nagarkot to Bhaktapur Day Hike begins with the Himalaya and ends in the Middle Ages. You start on the Nagarkot ridge facing the snow peaks and walk down the old footpaths through forest and farmland to Bhaktapur, the best preserved of the Kathmandu Valley's royal cities, where the afternoon is spent among its palaces, pagodas and potters' squares.",
    "Most of the walk is downhill on village trails, so it suits anyone who walks regularly, and it finishes in one of the great sights of Nepal with the entry ticket included. It is a full day, but an unhurried one, and you are back in Kathmandu by late afternoon.",
  ],
  highlights: [
    ["Morning on the Nagarkot Ridge", "Langtang, Dorje Lakpa and the Jugal Himal across the horizon before you set off."],
    ["Down the Old Footpaths", "Pine forest, terraced fields and farming hamlets on the way down to the valley floor."],
    ["Bhaktapur Durbar Square", "The palace of fifty-five windows, the Golden Gate and the stone Vatsala Durga temple."],
    ["Nyatapola", "Nepal's tallest pagoda, five tiers high, built in 1702 in Taumadhi Square."],
    ["Pottery Square and Juju Dhau", "Potters at their wheels, and a clay bowl of Bhaktapur's famous sweet yoghurt."],
  ],
  trail:
    "Ridge paths through forest at the start, then farm trails, old stone steps and a stretch of track beside the water pipeline, losing height steadily all the way to the valley floor. The descent is long, so walking poles help anyone with sensitive knees. The last part is in the open, so carry sun protection.",
  season:
    "October to March has the clearest morning views from Nagarkot and pleasant temperatures in Bhaktapur's squares. In April and May the afternoon in the city can be hot and the mountains hazy. Bhaktapur's festivals — Bisket Jatra at the Nepali New Year in April, and the Gai Jatra procession in August or September — make extraordinary days if your dates match.",
  faqs: [
    {
      question: "Is the Bhaktapur entry fee included?",
      answer: "Yes. The Bhaktapur Durbar Square ticket for foreign visitors is included and your guide buys it on the way in. Keep it with you, as it is checked at several points in the old city.",
    },
    {
      question: "How is this different from the Changu Narayan hike?",
      answer: "Both start on the Nagarkot ridge and pass Telkot. This hike then turns south to finish in Bhaktapur's squares, while the Nagarkot Sunrise View and Changu Narayan Day Hike starts at dawn and continues west to the Changu Narayan temple.",
    },
  ],
  heroImage: P.bhaktapurSquare.id,
  gallery: [
    g(P.bhaktapurSquare, "Bhaktapur Durbar Square, with the stone Vatsala Durga temple and the column of King Bhupatindra Malla."),
    g(P.nyatapola, "The five-tiered Nyatapola in Taumadhi Square, the tallest pagoda in Nepal."),
    g(P.nagarkotRidge, "The Nagarkot ridge, where the walk begins, with the snow peaks behind."),
    g(P.terraces, C.terraces),
    g(P.nagarkotSunrise, "Morning over the hills from Nagarkot."),
  ],
  similar: ["nagarkot-sunrise-view-and-changu-narayan-day-hike", "sankhu-to-nagarkot-day-hike", "nagarkot-panoramic-day-hike", "suryabinayak-to-ranikot-day-hike"],
  meta: {
    title: "Nagarkot to Bhaktapur Day Hike from Kathmandu | Big Sky Treks",
    description: "Walk down from the Nagarkot ridge through forest and farmland to Bhaktapur, and spend the afternoon in its royal squares. Entry ticket and guide included.",
    keywords: ["Nagarkot to Bhaktapur hike", "Nagarkot Bhaktapur hiking", "Bhaktapur hike", "Nagarkot day hike", "Bhaktapur day trip"],
  },
};

export const sankhuBajrayogini: DayHike = {
  title: "Sankhu to Bajrayogini Temple Day Hike",
  slug: "sankhu-to-bajrayogini-temple-day-hike",
  difficulty: "easy",
  priceClass: "short",
  fees: [],
  departureDay: "friday",
  driveOut: { minutes: 45 },
  driveBack: { minutes: 45 },
  stops: [SANKHU, BAJRAYOGINI, SALINADI, SANKHU],
  high: 1,
  walkHours: [3, 3.5],
  dayTitle: `Drive to ${at(SANKHU)}, Hike to ${at(BAJRAYOGINI)} and Back via the Salinadi, and Drive Back to Kathmandu`,
  paras: [
    "A 45-minute drive north-east across the valley, past Boudhanath and Jorpati, brings you to <strong>Sankhu (1,410 m)</strong>, one of the oldest Newar towns in the valley and once a stop on the trade route to Tibet. Your guide walks you through its brick lanes and squares, much of them rebuilt with traditional carved windows after the 2015 earthquake.",
    "From the edge of town a broad stone stairway climbs into the forest on the hill above, past old stone water spouts, to the <strong>Bajrayogini Temple (1,585 m)</strong>. The three-tiered pagoda, built in 1655 under King Pratap Malla, is dedicated to Bajrayogini, a tantric goddess revered by Buddhists and Hindus alike; around it are smaller shrines and a stupa, all shaded by tall trees. The temple courtyard looks out over Sankhu's fields to the hills of the north-eastern valley.",
    "From the temple the trail continues through the forest and drops down to the <strong>Salinadi (1,460 m)</strong>, the small river where the month-long Swasthani festival is held each winter, when devotees fast, bathe and read the Swasthani stories at the riverside temples. You follow the river and the field paths back into Sankhu for a late lunch of Newari food in the town.",
    "After lunch your vehicle drives you back across the valley to your hotel, arriving in the middle of the afternoon.",
  ],
  schedule: [
    ["8:30 am", "Pick-up from your hotel for the drive to Sankhu."],
    ["9:15 am", "Walk through Sankhu's old town."],
    ["10:00 am", "Climb the stone stairway to the Bajrayogini Temple."],
    ["11:00 am", "Time at the temple and its shrines with your guide."],
    ["11:45 am", "Forest trail down to the Salinadi and back to Sankhu."],
    ["1:00 pm", "Newari lunch in Sankhu."],
    ["2:00 pm", "Drive back to Kathmandu."],
    ["2:45 pm", "Back at your hotel."],
  ],
  overview: [
    "The Sankhu to Bajrayogini Temple Day Hike is a short, easy walk to one of the most atmospheric temples in the Kathmandu Valley. From the old Newar town of Sankhu a stone stairway climbs through the forest to the Bajrayogini temple, a seventeenth-century pagoda of a tantric goddess honoured by both Buddhists and Hindus, before a loop down through the woods to the festival river of the Salinadi and back into town.",
    "With only a few hours on foot and one climb of about an hour, it suits families, older walkers and anyone wanting a half-day out of the city that is as much about culture as hiking — and it ends with a Newari lunch in one of the valley's least-visited old towns.",
  ],
  highlights: [
    ["Bajrayogini Temple", "A three-tiered pagoda of 1655 in the forest above Sankhu, sacred to Buddhists and Hindus alike."],
    ["The Forest Stairway", "Old stone steps and water spouts on the pilgrims' path up the hill."],
    ["Old Sankhu", "A Newar town on the old trade route to Tibet, its carved houses rebuilt after the 2015 earthquake."],
    ["The Salinadi", "The river of the Swasthani festival, with its riverside temples and bathing places."],
    ["Newari Lunch", "A meal of the valley's own cuisine in a Sankhu eating house."],
  ],
  trail:
    "A wide stone stairway up to the temple, then a forest path down to the river and flat field paths back to town. The climb is steep in places but short, with plenty of places to stop. The forest gives shade on the hill; the river and field paths are open.",
  season:
    "Good all year, including the monsoon, when the forest is lush and the climb short enough to fit between showers. The Swasthani festival on the Salinadi falls in January and February, and Sankhu's Bajrayogini chariot festival in spring.",
  faqs: [
    {
      question: "Can non-Hindus visit the Bajrayogini temple?",
      answer: "Yes. Visitors are welcome in the temple courtyard and at the surrounding shrines. The inner sanctum is for worshippers, so look in from the doorway, take your shoes off where asked and walk clockwise around the shrines.",
    },
    {
      question: "Can we continue to Nagarkot?",
      answer: "Yes. Fit walkers can continue from Sankhu up to Nagarkot for lunch with the Himalayan view and drive back from there — see the Sankhu to Nagarkot Day Hike, or ask us to combine the two.",
    },
  ],
  heroImage: P.pagodaArch.id,
  gallery: [
    g(P.pagodaArch, C.pagodaArch),
    g(P.brickTemple, C.brickTemple),
    g(P.stoneSteps, C.stoneSteps),
    g(P.cdForest, "A leaf-covered forest trail, like the woods on the hill above Sankhu."),
  ],
  similar: ["sankhu-to-nagarkot-day-hike", "gokarna-to-tarebhir-day-hike", "kopan-monastery-day-hike", "pharping-village-and-dakshinkali-day-hike"],
  meta: {
    title: "Sankhu to Bajrayogini Temple Day Hike | Big Sky Treks",
    description: "An easy half-day hike from the old Newar town of Sankhu up a forest stairway to the Bajrayogini temple, and back via the Salinadi. Guide and transport included.",
    keywords: ["Sankhu Bajrayogini hike", "Bajrayogini temple Sankhu", "Sankhu hike", "Bajrayogini hiking", "Sankhu day trip"],
  },
};

export const panautiBalthali: DayHike = {
  title: "Panauti to Balthali Village Day Hike",
  slug: "panauti-to-balthali-village-day-hike",
  difficulty: "easy",
  priceClass: "long",
  fees: [],
  departureDay: "sunday",
  driveOut: { minutes: 75, note: "via Banepa" },
  driveBack: { minutes: 105, note: "via Panauti and Banepa" },
  stops: [PANAUTI, KHOPASI, BALTHALI],
  high: 2,
  walkHours: [3, 3.5],
  dayTitle: `Drive to ${at(PANAUTI)}, Hike via ${at(KHOPASI)} to ${at(BALTHALI)} and Drive Back to Kathmandu`,
  paras: [
    "After breakfast you drive east out of the valley on the Araniko Highway and turn off at Banepa for <strong>Panauti (1,450 m)</strong>, about an hour and a quarter. Your guide walks you through this medieval Newar town at the meeting of the Roshi Khola and the Punyamati — its brick lanes, carved windows and courtyards, and the Indreshwar Mahadev temple by the river, first built in 1294 and one of the oldest pagoda temples in Nepal.",
    "From Panauti the trail heads south-east up the Roshi Khola valley, on paths between rice and vegetable fields and through small hamlets, to <strong>Khopasi (1,460 m)</strong>, a little bazaar beside a hydropower dam on the river, where the gentle part of the day ends.",
    "The climb to Balthali takes about an hour and a half on a path that winds up terraced hillsides, past farmhouses and haystacks, with the valley opening below you. <strong>Balthali (1,560 m)</strong> is a farming village spread along a ridge, known for its homestays and the long view it gives of the Himalaya on the northern horizon on clear days. Lunch is at a village homestay or the resort on the ridge, with time to wander through the village and meet the families who farm its terraces.",
    "In the afternoon your vehicle takes you down the village road to Khopasi and back through Panauti and Banepa to Kathmandu, about an hour and three quarters.",
  ],
  schedule: [
    ["7:30 am", "Pick-up from your hotel for the drive to Panauti."],
    ["8:45 am", "Walk through Panauti's old town and the Indreshwar Mahadev temple."],
    ["9:45 am", "Start the walk up the Roshi Khola valley to Khopasi."],
    ["11:00 am", "Cross the river at Khopasi and climb to Balthali."],
    ["12:30 pm", "Lunch in Balthali with the mountain view, and a walk through the village."],
    ["2:00 pm", "Drive back to Kathmandu."],
    ["3:45 pm", "Back at your hotel."],
  ],
  overview: [
    "The Panauti to Balthali Village Day Hike starts in one of the best-preserved medieval towns in Nepal and ends in a hill village of terraced farms with a long view of the Himalaya. On the way you walk up the quiet Roshi Khola valley, between rice fields and hamlets, and climb through terraces to Balthali on its ridge, where lunch is at a village homestay.",
    "It is a gentle day: a flat first half, one climb of about an hour and a half, and a drive home from the top. It suits families and anyone who would like to see rural Nepal at an easy pace, within reach of Kathmandu.",
  ],
  highlights: [
    ["Medieval Panauti", "Brick lanes, carved windows and the Indreshwar Mahadev temple, first built in 1294."],
    ["The Roshi Khola Valley", "A flat walk between rice and vegetable fields and through small farming hamlets."],
    ["Terraced Hillsides", "The climb to Balthali winds up terraces with the valley opening below you."],
    ["Balthali Village", "A ridge-top farming village with homestays and a long Himalayan view on clear days."],
    ["Home-cooked Lunch", "Dal bhat and seasonal vegetables from the village fields, eaten with the view."],
  ],
  trail:
    "Flat field paths and village lanes up the river valley, then a steady climb on a well-trodden village path up terraced hillsides. There is little shade on the climb, so the morning start helps in the warmer months. After rain the field paths are muddy.",
  season:
    "October to March is best, with the clearest view from Balthali and cool walking weather. The terraces are golden with ripening rice in October and green with wheat in March; the monsoon brings brilliant green fields but cloudy views.",
  faqs: [
    {
      question: "Can we stay the night in Balthali?",
      answer: "Yes — Balthali is a lovely place to spend a night, with homestays and a resort on the ridge, and the sunrise over the mountains the next morning. Ask us to make this a two-day trip.",
    },
    {
      question: "Is this hike suitable for children?",
      answer: "It is one of the best family hikes around Kathmandu: short, gentle and full of village life. Only the last climb takes some effort, and the vehicle takes you home from the top.",
    },
  ],
  heroImage: P.terraces.id,
  gallery: [
    g(P.terraces, "Terraced farms and houses on the hillside, as on the climb to Balthali."),
    g(P.pagodaArch, C.pagodaArch),
    g(P.hillTrail, C.hillTrail),
    g(P.brickTemple, C.brickTemple),
  ],
  similar: ["namobuddha-to-panauti-village-day-hike", "dhulikhel-to-namobuddha-day-hike", "nagarkot-to-dhulikhel-ridge-day-hike", "ranikot-village-day-hike"],
  meta: {
    title: "Panauti to Balthali Village Day Hike | Big Sky Treks",
    description: "From medieval Panauti up the Roshi Khola valley and terraced hills to Balthali village, with lunch and a Himalayan view. An easy guided day hike.",
    keywords: ["Panauti to Balthali hike", "Balthali village hike", "Balthali day trip", "Panauti hike", "Balthali hiking from Kathmandu"],
  },
};

export const EAST: DayHike[] = [
  nagarkotChangu,
  nagarkotDhulikhel,
  dhulikhelNamobuddha,
  namobuddhaPanauti,
  nagarkotPanoramic,
  panautiBalthali,
  sankhuNagarkot,
  nagarkotBhaktapur,
  sankhuBajrayogini,
];
