/**
 * "One Night Two Days Hike Around Pokhara", part B: Lwang–Ghalel, the
 * Bhumdikot and Chapakot hikes above Phewa Lake, the Naudanda–Sarangkot ridge,
 * Ghachok–Hile Kharka, Ghandruk, Khumai Danda and Tangting–Krapu Danda.
 * See ./two-day-hikes.ts.
 */
import type { MultiDayHike, Stay } from "../multi-day-hikes/types";
import { at } from "../new-treks/types";
import { POKHARA } from "../shared/base-city";
import { ACAP_FEE } from "./day-hikes";
import { C, g, P } from "./photos";
import {
  ANADU,
  BHUMDIKOT,
  BIRETHANTI,
  CHAPAKOT,
  GHACHOK,
  GHANDRUK,
  HILE_KHARKA,
  KASKIKOT,
  KHUMAI_DANDA,
  KIMCHE,
  KRAPU_DANDA,
  LAKESIDE,
  LUMRE,
  LWANG,
  MARDI_BRIDGE,
  NAUDANDA,
  NAYAPUL,
  PAME,
  PEACE_PAGODA,
  PUMDI_BHUMDI,
  PUMDIKOT,
  SARANGKOT,
  TANGTING,
} from "./places";
import { lodge } from "./two-day-a";

const SARANGKOT_FEE = { item: "the Sarangkot viewpoint ticket", usd: 1 };
const PHEWA_BOAT = { item: "the boat across Phewa Lake", usd: 4 };
const homestay = (place: Stay["place"], village: string): Stay =>
  lodge(place, `Homestay in ${village}`, `A night with a family in ${village}, in a simple twin room, with a home-cooked dinner and breakfast.`);

// ── Lwang – Ghalel Village Hike ─────────────────────────────────────────────

const lwangGhalel: MultiDayHike = {
  base: POKHARA,
  title: "Lwang – Ghalel Village Hike",
  slug: "lwang-ghalel-village-hike",
  difficulty: "easy",
  stays: [homestay(LWANG, "Lwang-Ghalel")],
  fees: [ACAP_FEE],
  transportSurcharge: [40, 20, 15, 12],
  departureDay: "monday",
  driveOut: { minutes: 90, note: "via Hemja and the Mardi Khola road" },
  driveBack: { minutes: 90 },
  days: [
    {
      title: `Drive up the Mardi Khola to the ${at(MARDI_BRIDGE)} and Walk up to ${at(LWANG)}`,
      stops: [MARDI_BRIDGE, LWANG],
      high: 1,
      walkHours: [1, 1.5],
      paras: [
        "Pick-up from your hotel at 9 am and a drive of about an hour and a half north of Pokhara, through Hemja and up the valley of the Mardi Khola, the river that rises below Machhapuchhre, to the bridge below Lwang. From the <strong>Mardi Khola bridge (1,095 m)</strong> a village trail climbs for about an hour through terraces and orange groves.",
        "<strong>Lwang (1,460 m)</strong> and its neighbour Ghalel form one of the best-known community homestay villages around Pokhara, a Gurung settlement of stone and timber houses on a slope facing Machhapuchhre and the Mardi Himal ridge. After lunch with your host family you walk up through the village, about half an hour, to the tea garden above it, at about 1,600 m, where the villagers grow and process their own tea, and your guide explains how it is made.",
        "In the evening the village welcomes its guests with a cultural programme of Gurung songs and dances when there are enough visitors, and you eat a home-cooked dinner of dal bhat with your hosts. The night is quiet, with Machhapuchhre a dark shape against the stars.",
      ],
      schedule: [
        ["9:00 am", "Pick-up from your hotel and drive up the Mardi Khola."],
        ["10:30 am", "Walk up from the bridge to Lwang."],
        ["11:45 am", "Arrive in Lwang; lunch with your host family."],
        ["2:00 pm", "Walk up to the tea garden above the village."],
        ["5:30 pm", "Sunset on Machhapuchhre."],
        ["7:00 pm", "Dinner with your hosts, and a cultural programme when there is one."],
      ],
    },
    {
      title: `Sunrise at ${at(LWANG)}, Walk Down through the Villages via ${at(LUMRE)} to the Mardi Khola and Back to Pokhara`,
      stops: [LWANG, LUMRE, MARDI_BRIDGE],
      // OpenStreetMap routes this day over a spur above the village, not the river path the walk follows; figures estimated.
      untraced: { km: 6, ascentM: 100, descentM: 470 },
      high: 0,
      walkHours: [2.5, 3.5],
      paras: [
        "Wake early for sunrise on Machhapuchhre, which rises straight above the village, and the Mardi Himal ridge beside it, catching the first light while the valley is still in shadow. After breakfast with your hosts you walk out through Lwang and Ghalel, past the school, the community hall and the terraced fields, where families are already at work, and your guide explains how the village's homestay programme has kept its young people at home.",
        "The trail drops north-east through farmland and forest to <strong>Lumre (1,195 m)</strong>, a small village on the Mardi Khola on the old trail up the valley, then follows the river back down past rice terraces, mills and swimming holes, about two and a half to three and a half hours in all, to the bridge below Lwang. On warm days the river's clear pools are tempting for a paddle, and kingfishers and wagtails work the rocks along the water.",
        "Your vehicle meets you at the <strong>Mardi Khola bridge (1,095 m)</strong> for the drive back down the valley and through Hemja to Pokhara, about an hour and a half, arriving in the early afternoon.",
      ],
      schedule: [
        ["6:00 am", "Sunrise on Machhapuchhre from the village."],
        ["7:30 am", "Breakfast, then walk out through Lwang and Ghalel."],
        ["9:30 am", "Lumre and the Mardi Khola."],
        ["10:45 am", "Arrive at the bridge and drive back to Pokhara."],
        ["12:15 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Lwang – Ghalel Village Hike spends a night in the Gurung homestay village of Lwang-Ghalel, in the Mardi Khola valley north of Pokhara, directly below Machhapuchhre. You walk up from the river, visit the village tea garden, eat with your host family and wake to sunrise on the Fishtail, then walk down through the villages to the river.",
    "The walking is short and easy, so it is as much a village stay as a hike, and a good choice for families and anyone who wants to see village life up close.",
  ],
  highlights: [
    ["Below Machhapuchhre", "Sunset and sunrise on the Fishtail, straight above the village."],
    ["A Gurung Homestay", "A night with a family in one of the best-known homestay villages near Pokhara."],
    ["The Tea Garden", "The village's own tea, grown and processed above the houses."],
    ["Gurung Culture", "Songs and dances in the evening when the village has enough guests."],
    ["Short, Easy Walking", "One to three hours a day, ideal for families."],
  ],
  trail:
    "A short climb of about 370 m on village paths on day 1, with an optional walk up to the tea garden, and a gentle descent through farmland and along the river on day 2. The drive up the Mardi Khola is partly on rough road.",
  season:
    "October to December gives the clearest views of Machhapuchhre; February to April is also good, and the tea is picked in spring. In the monsoon the road up the valley can be slow and the mountains hidden.",
  faqs: [
    {
      question: "Are Lwang and Ghalel the same place?",
      answer: "They are neighbouring settlements that run their homestays together as Lwang-Ghalel, in the same village area. You walk through both.",
    },
    {
      question: "What is a homestay like?",
      answer: "You stay in a family's home, in a simple twin room, and eat with them. Bathrooms are basic and often shared. The money goes straight to the family and the village.",
    },
  ],
  heroImage: P.mardiFishtail.id,
  gallery: [
    g(P.mardiFishtail, "Machhapuchhre, which rises straight above the Mardi Khola valley and the village of Lwang."),
    g(P.terraces, C.terraces),
    g(P.stoneHouses, C.stoneHouses),
    g(P.fishtailGold, "Machhapuchhre in the first light, the sunrise you wake to in Lwang."),
  ],
  similar: ["ghachok-hile-kharka-hike", "astam-hyangjakot-dhampus-hike", "khumai-danda-short-hike"],
  meta: {
    title: "Lwang – Ghalel Village Hike from Pokhara | Big Sky Treks",
    description: "A night with a Gurung family in Lwang-Ghalel below Machhapuchhre, with the village tea garden, sunrise on the Fishtail and an easy walk out.",
    keywords: ["Lwang Ghalel hike", "Lwang homestay", "Ghalel homestay", "Lwang tea garden", "village hike from Pokhara"],
  },
};

// ── Bhumdikot – Peace Pagoda Hike ───────────────────────────────────────────

const bhumdikotPagoda: MultiDayHike = {
  base: POKHARA,
  title: "Bhumdikot – Peace Pagoda Hike",
  slug: "bhumdikot-peace-pagoda-hike",
  difficulty: "easy",
  stays: [homestay(PUMDI_BHUMDI, "Bhumdi")],
  fees: [PHEWA_BOAT],
  departureDay: "tuesday",
  driveOut: { minutes: 40, to: "Pumdikot" },
  driveBack: { minutes: 10, from: "Lakeside, after the boat across Phewa Lake" },
  transport: "On day 2 a rowing boat with its boatman brings you back across Phewa Lake from Anadu to Lakeside.",
  days: [
    {
      title: `Drive to ${at(PUMDIKOT)}, Walk West to ${at(BHUMDIKOT)} for Sunset and Down to ${at(PUMDI_BHUMDI)}`,
      stops: [PUMDIKOT, BHUMDIKOT, PUMDI_BHUMDI],
      high: 1,
      walkHours: [1.5, 2],
      paras: [
        "Pick-up from your hotel at 1 pm and a forty-minute drive around Phewa Lake and up the hills on its south-west side to <strong>Pumdikot (1,350 m)</strong>, where a great statue of Shiva, 51 feet tall on a white stupa, looks out over the lake and the Annapurna range. After time at the statue you set off west along the ridge.",
        "The trail climbs gently through the terraced farms and hamlets of the Pumdi Bhumdi area, with Phewa Lake below on one side and the Annapurnas and Machhapuchhre across the north, to <strong>Bhumdikot (1,580 m)</strong>, the hilltop temple that is the highest point of the ridge. Few visitors come this far, and the view at sunset, over the lake, the city and the whole range, is one of the finest around Pokhara.",
        "As the light fades you walk down a few minutes to <strong>Bhumdi (1,525 m)</strong>, where you spend the night with a host family in a village homestay. Dinner is home-cooked dal bhat with vegetables from the family's fields, and you may hear the evening prayers drifting up from the temple.",
      ],
      schedule: [
        ["1:00 pm", "Pick-up from your hotel and drive to Pumdikot."],
        ["1:45 pm", "The Shiva statue and its view."],
        ["2:30 pm", "Walk west along the ridge through the villages."],
        ["4:00 pm", "Bhumdikot temple."],
        ["5:30 pm", "Sunset over Phewa Lake and the Annapurnas."],
        ["6:15 pm", "Walk down to your homestay in Bhumdi; dinner with your hosts."],
      ],
    },
    {
      title: `Sunrise at ${at(PUMDI_BHUMDI)}, Walk the Ridge past Pumdikot to the ${at(PEACE_PAGODA)}, Down to Anadu and Back by Boat`,
      stops: [PUMDI_BHUMDI, PUMDIKOT, PEACE_PAGODA, ANADU],
      high: 0,
      walkHours: [2.5, 3],
      paras: [
        "Wake for sunrise over the Annapurna range and Machhapuchhre, with the mist lifting off Phewa Lake below, then breakfast with your hosts before setting off east along the ridge, back past the Shiva statue of Pumdikot, which is quiet at this hour before the day visitors arrive by road.",
        "Beyond Pumdikot the trail runs gently down along the ridge through farms and forest, with the lake below you, to the <strong>World Peace Pagoda (1,100 m)</strong>, the white stupa built by Japanese Buddhists above the south shore. Take your shoes off for the upper terrace and walk the circuit for the view of the lake, Lakeside and the mountains, then stop for tea at a café on the ridge.",
        "From the pagoda a stone path drops steeply through the forest, about forty-five minutes, to <strong>Anadu (822 m)</strong> on the lake shore, where a rowing boat carries you across Phewa Lake to Lakeside, about twenty minutes on calm water, with the island temple of Tal Barahi to one side and the Annapurnas reflected ahead on clear mornings. You are back at your hotel by about midday.",
      ],
      schedule: [
        ["6:00 am", "Sunrise from Bhumdi."],
        ["7:30 am", "Breakfast, then walk east past Pumdikot."],
        ["9:30 am", "The World Peace Pagoda; tea on the ridge."],
        ["10:30 am", "Walk down through the forest to Anadu."],
        ["11:15 am", "Boat across Phewa Lake to Lakeside."],
        ["12:00 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Bhumdikot – Peace Pagoda Hike spends a night on the hills above Phewa Lake, far from the bustle of Lakeside. You walk from the Shiva statue of Pumdikot to the hilltop temple of Bhumdikot for sunset, sleep in a village homestay in Bhumdi, then walk the ridge back east to the World Peace Pagoda and down to the lake for a boat back to Lakeside.",
    "The walking is short and easy, the views of the lake and the Annapurnas are superb at both ends of the day, and you see the village life that most visitors to Pokhara miss.",
  ],
  highlights: [
    ["Sunset at Bhumdikot", "The highest point on the ridge, over Phewa Lake and the Annapurnas."],
    ["A Village Homestay", "A night with a family in Bhumdi, above the lake."],
    ["Pumdikot", "The 51-foot Shiva statue on its hilltop."],
    ["The World Peace Pagoda", "The white stupa above the south shore, in the morning light."],
    ["Back by Boat", "A rowing boat across Phewa Lake to finish."],
  ],
  trail:
    "Gentle ridge paths through villages and farmland on both days, with a short climb to Bhumdikot and a steep descent of about 300 m on stone steps from the pagoda to the lake. Easy for families.",
  season:
    "October to December gives the clearest sunsets and sunrises; February to April is also good. In the monsoon the paths are muddy and the mountains usually hidden, but the lake is at its fullest.",
  faqs: [
    {
      question: "Are Bhumdikot and Pumdikot the same place?",
      answer: "No, though they are on the same ridge and part of the same Pumdi Bhumdi area. Pumdikot has the great Shiva statue; Bhumdikot, about three and a half kilometres west and higher, has an old hilltop temple.",
    },
    {
      question: "Is this suitable for children?",
      answer: "Yes. The walking is short and gentle on both days, and children love the boat at the end.",
    },
  ],
  heroImage: P.peacePagoda.id,
  gallery: [
    g(P.peacePagoda, C.peacePagoda),
    g(P.phewaDawn, C.phewaDawn),
    g(P.phewaBoats, "The rowing boats that carry you back across Phewa Lake to Lakeside."),
    g(P.terraces, "Terraced fields and farmhouses, like the villages of Pumdi Bhumdi on the ridge above Phewa Lake."),
  ],
  similar: ["pumdikot-peace-pagoda-hike", "chapakot-bhumdikot-village-hike", "world-peace-pagoda-hike"],
  meta: {
    title: "Bhumdikot – Peace Pagoda Hike: 2 Days Above Phewa Lake | Big Sky Treks",
    description: "Sunset at Bhumdikot, a homestay night in Bhumdi, then the ridge past Pumdikot to the World Peace Pagoda and a boat across Phewa Lake.",
    keywords: ["Bhumdikot hike", "Bhumdikot Peace Pagoda hike", "Bhumdi homestay", "Pumdikot", "overnight hike Pokhara"],
  },
};

// ── Naudanda – Kaskikot – Sarangkot Hike ────────────────────────────────────

const naudandaSarangkot: MultiDayHike = {
  base: POKHARA,
  title: "Naudanda – Kaskikot – Sarangkot Hike",
  slug: "naudanda-kaskikot-sarangkot-hike",
  difficulty: "moderate",
  stays: [lodge(SARANGKOT, "Lodge at Sarangkot", "A night in a lodge on the Sarangkot ridge, in a twin room with a view of the Annapurna range.")],
  fees: [SARANGKOT_FEE],
  departureDay: "thursday",
  driveOut: { minutes: 45, note: "on the Baglung highway" },
  driveBack: { minutes: 5, from: "Lakeside" },
  days: [
    {
      title: `Drive to ${at(NAUDANDA)}, Walk the Ridge East via ${at(KASKIKOT)} to ${at(SARANGKOT)} for Sunset`,
      stops: [NAUDANDA, KASKIKOT, SARANGKOT],
      high: 1,
      walkHours: [4, 5],
      paras: [
        "Pick-up from your hotel at 9 am and a drive of about forty-five minutes west of Pokhara on the Baglung highway to <strong>Naudanda (1,430 m)</strong>, a ridge-top bazaar with a wide view of the Annapurnas. From here you walk east along the crest of the long ridge that runs above Phewa Lake, on village paths and old stone trail through terraces, farms and patches of forest.",
        "After about two hours you climb to <strong>Kaskikot (1,735 m)</strong>, the hilltop where the kings of Kaski had their fort before Pokhara grew. Little of the fort remains, but its hill is crowned by a temple of the goddess Kalika, and the view over the Pokhara valley, the lake and the range is the widest of the walk. Lunch is in the village below the temple.",
        "In the afternoon the trail continues east along the ridge, gently up and down through Gurung and Brahmin hamlets, to <strong>Sarangkot (1,592 m)</strong>, Pokhara's classic viewpoint, in time for sunset on Dhaulagiri, Annapurna South, Machhapuchhre and the Annapurnas. After the day visitors have gone, you have the ridge almost to yourselves. Dinner and the night are at a lodge on the ridge.",
      ],
      schedule: [
        ["9:00 am", "Pick-up from your hotel and drive to Naudanda."],
        ["9:45 am", "Walk east along the ridge."],
        ["11:45 am", "Kaskikot: the old fort hill and the Kalika temple."],
        ["12:30 pm", "Lunch in Kaskikot."],
        ["1:30 pm", "Continue along the ridge to Sarangkot."],
        ["4:00 pm", "Arrive at your lodge in Sarangkot."],
        ["5:30 pm", "Sunset on the Annapurna range."],
        ["7:00 pm", "Dinner at the lodge."],
      ],
    },
    {
      title: `Sunrise at ${at(SARANGKOT)} and Walk Down the Old Stone Trail to ${at(LAKESIDE)}`,
      stops: [SARANGKOT, LAKESIDE],
      high: 0,
      walkHours: [2, 2.5],
      paras: [
        "A short walk from the lodge to the viewpoint before dawn for the sunrise that made Sarangkot famous: the first light reaches Dhaulagiri in the west, then Annapurna South, Hiunchuli, Machhapuchhre and the Annapurnas, with Manaslu far to the east on the clearest mornings, while Phewa Lake and the valley lie in mist below. The paragliders lay out their wings on the slope below as the day begins.",
        "After breakfast at the lodge you walk down the old stone trail that the villagers use, steep and stepped, through the farming hamlets on the Sarangkot hillside, past houses with maize drying under the eaves and small shrines, with the lake growing closer at every turn. The steps are uneven and steep in places, so take your time; your guide sets an easy pace and there are tea stops in the villages on the way down.",
        "After about two hours the trail reaches the shore of Phewa Lake at the north end of <strong>Lakeside (822 m)</strong>, and a short drive or walk takes you back to your hotel by mid-morning, with the rest of the day free.",
      ],
      schedule: [
        ["5:45 am", "Walk to the Sarangkot viewpoint for sunrise."],
        ["7:00 am", "Breakfast at the lodge."],
        ["8:00 am", "Walk down the old stone trail to Phewa Lake."],
        ["10:15 am", "Arrive in Lakeside."],
        ["10:30 am", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Naudanda – Kaskikot – Sarangkot Hike walks the long ridge above Phewa Lake from west to east, from the bazaar of Naudanda over the old fort hill of Kaskikot to Sarangkot, and spends the night there for sunset and sunrise over the Annapurna range. The next morning you walk down the old stone trail to Lakeside.",
    "It is the ridge walk at its best: mountains on one side, the lake on the other, village life all the way, and Sarangkot's famous views without the day-trip crowds.",
  ],
  highlights: [
    ["Sunset and Sunrise at Sarangkot", "Pokhara's classic viewpoint at both ends of the day, after the crowds have gone."],
    ["The Ridge Above Phewa Lake", "Mountains to the north and the lake to the south, all day."],
    ["Kaskikot", "The hilltop of the old kings of Kaski, with the widest view of the walk."],
    ["Village Trails", "Gurung and Brahmin hamlets, terraces and farms along the crest."],
    ["Walk Down to the Lake", "The old stone trail from Sarangkot to Lakeside on the second morning."],
  ],
  trail:
    "Village paths and old stone trail along the ridge on day 1, with a steady climb to Kaskikot and gentle ups and downs to Sarangkot; on day 2 a steep descent of about 800 m on stone steps to the lake. Walking poles help on the way down.",
  season:
    "October to December gives the clearest sunsets and sunrises; February and March are also good. In April and May the ridge is hot and hazy by midday, and in the monsoon the paths are muddy and the views usually hidden.",
  faqs: [
    {
      question: "How is this different from the Sarangkot–Kaskikot–Naudanda day hike?",
      answer: "The day hike walks the ridge east to west in a single day. This hike walks it west to east and spends the night at Sarangkot, so you see the sunset and the sunrise from the viewpoint.",
    },
    {
      question: "Can I paraglide down instead of walking?",
      answer: "Yes. After sunrise you can fly a tandem paraglider from the launch below Sarangkot to the lake shore instead of walking down; ask us to add it.",
    },
  ],
  addons: [{ title: "Paraglide Down", description: "Swap the walk down on day 2 for a tandem paragliding flight from Sarangkot to the lake shore.", unit: "person", pricePerUnit: 90 }],
  heroImage: P.annapurnaGlow.id,
  gallery: [
    g(P.sarangkotTower, C.sarangkotTower),
    g(P.phewaDawn, C.phewaDawn),
    g(P.terraces, C.terraces),
    g(P.paraglider, "Paragliders launch from the slope below Sarangkot in the morning, as you set off down to the lake."),
  ],
  similar: ["sarangkot-kaskikot-naudanda-hike", "sarangkot-day-hike", "bhumdikot-peace-pagoda-hike"],
  meta: {
    title: "Naudanda – Kaskikot – Sarangkot Hike: 2 Days | Big Sky Treks",
    description: "Walk the ridge above Phewa Lake from Naudanda over Kaskikot to Sarangkot for sunset and sunrise, then down the old stone trail to Lakeside.",
    keywords: ["Naudanda Kaskikot Sarangkot hike", "Sarangkot overnight", "Sarangkot sunset and sunrise hike", "Kaskikot hike", "overnight hike Pokhara"],
  },
};

// ── Ghachok – Hile Kharka Hike ──────────────────────────────────────────────

const ghachokHileKharka: MultiDayHike = {
  base: POKHARA,
  title: "Ghachok – Hile Kharka Hike",
  slug: "ghachok-hile-kharka-hike",
  difficulty: "moderate",
  stays: [lodge(HILE_KHARKA, "Lodge at Hile Kharka", "A night in a simple lodge in the forest clearing of Hile Kharka, in a twin room with blankets and a shared bathroom.")],
  fees: [ACAP_FEE],
  departureDay: "friday",
  driveOut: { minutes: 60 },
  driveBack: { minutes: 60 },
  days: [
    {
      title: `Drive to ${at(GHACHOK)} and Climb through the Forest to ${at(HILE_KHARKA)}`,
      stops: [GHACHOK, HILE_KHARKA],
      high: 1,
      walkHours: [4, 5],
      paras: [
        "Pick-up from your hotel at 8 am and a drive of about an hour north of Pokhara, through Hemja and up the hillside, to <strong>Ghachok (1,220 m)</strong>, a large Gurung village of stone houses, terraces and orchards with a long history: its people were once the priests of the old Gurung kingdoms, and its old monastery is among the oldest in the area. Your guide shows you round the village before the climb.",
        "From Ghachok the trail climbs steadily north through terraces and then into the forest of oak and rhododendron that covers the ridge leading towards Machhapuchhre. It is a long, steady climb of nearly 1,000 m, on dirt and stone path, with occasional clearings that look back over the Pokhara valley and the lakes. Lunch is a packed meal or at a tea stall on the way.",
        "After about four to five hours you reach <strong>Hile Kharka (2,160 m)</strong>, a clearing in the forest with a simple lodge, where herders once grazed their animals. In the evening Machhapuchhre and the Mardi Himal ridge glow in the last light above the trees. Dinner is dal bhat in the lodge kitchen by the fire, and the night is cold, dark and full of stars.",
      ],
      schedule: [
        ["8:00 am", "Pick-up from your hotel and drive to Ghachok."],
        ["9:00 am", "A walk through Ghachok village."],
        ["9:45 am", "Climb through terraces and forest towards Hile Kharka."],
        ["12:00 pm", "Lunch on the way."],
        ["2:30 pm", "Arrive at the lodge at Hile Kharka."],
        ["5:30 pm", "Sunset on Machhapuchhre."],
        ["7:00 pm", "Dinner at the lodge."],
      ],
    },
    {
      title: `Sunrise above ${at(HILE_KHARKA)} and Walk Down through the Forest to ${at(GHACHOK)}`,
      stops: [HILE_KHARKA, GHACHOK],
      high: 0,
      walkHours: [3, 3.5],
      paras: [
        "Wake before dawn and walk a short way up from the clearing for sunrise on Machhapuchhre, close and enormous above the forest, with the Annapurnas and the Mardi Himal ridge beside it and the Pokhara valley still in shadow far below. After breakfast at the lodge you start back down. The morning is the best time for birds and for the clearest views back over the Pokhara valley.",
        "The descent follows the same forest trail down the ridge, through oak and rhododendron, red with flowers in March and April, and full of birds: laughingthrushes, minivets and, if you are lucky, a kalij pheasant crossing the path. The views over the valley and its lakes open out as you come down into the terraces above the village.",
        "After about three hours you are back in <strong>Ghachok (1,220 m)</strong>, where you have lunch in the village, with time to visit its old monastery if you did not see it on the way up, before your vehicle collects you for the drive back to Pokhara, arriving in the middle of the afternoon.",
      ],
      schedule: [
        ["5:45 am", "Walk up above the clearing for sunrise on Machhapuchhre."],
        ["7:30 am", "Breakfast, then walk down through the forest."],
        ["10:45 am", "Arrive in Ghachok; lunch in the village."],
        ["12:00 pm", "Drive back to Pokhara."],
        ["1:00 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Ghachok – Hile Kharka Hike climbs from the old Gurung village of Ghachok, north of Pokhara, through oak and rhododendron forest to Hile Kharka, a clearing with a simple lodge on the ridge that leads up towards Machhapuchhre. You spend the night there, with sunset and sunrise on the Fishtail close above you, and walk back down the next morning.",
    "It is a quiet route on the first part of the trail to Khumai Danda, with real forest and few other walkers, and a good taste of the higher hills without the long days of a full trek.",
  ],
  highlights: [
    ["Machhapuchhre Up Close", "Sunset and sunrise on the Fishtail, close above the forest."],
    ["Ghachok", "An old Gurung village with one of the oldest monasteries in the area."],
    ["Oak and Rhododendron Forest", "A long climb through quiet forest, red with flowers in spring."],
    ["A Night in the Forest", "A simple lodge in the clearing of Hile Kharka, by the fire."],
    ["Few Other Walkers", "A quiet trail on the way to Khumai Danda."],
  ],
  trail:
    "A long, steady climb of nearly 1,000 m on dirt and stone path through forest on day 1, and the same way down on day 2. The trail is shaded, damp in places and slippery after rain. The lodge at Hile Kharka is simple, with shared bathrooms and blankets.",
  season:
    "October to December gives the clearest views of Machhapuchhre; March and April bring the rhododendrons into flower. Winter nights at Hile Kharka are cold, below freezing at times. In the monsoon the forest is full of leeches and the mountains usually hidden.",
  faqs: [
    {
      question: "Can we go on to Khumai Danda?",
      answer: "Yes. Hile Kharka is on the trail to Khumai Danda. Our Khumai Danda Short Hike goes all the way to the top in two long days, or ask us for a three-day version with a night at each.",
    },
    {
      question: "How cold is it at Hile Kharka?",
      answer: "From December to February nights can fall below freezing, and in spring and autumn to about 5°C. The lodge provides blankets; bring a warm jacket, hat and gloves.",
    },
  ],
  heroImage: P.mardiFishtail.id,
  gallery: [
    g(P.mardiSunrise, "Machhapuchhre and Annapurna South above rhododendron slopes at sunrise, as from the ridge above Ghachok."),
    g(P.fishtailGold, "Machhapuchhre in the first light, close above the forest at Hile Kharka."),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.stoneHouses, C.stoneHouses),
  ],
  similar: ["khumai-danda-short-hike", "lwang-ghalel-village-hike", "panchase-bhadaure-hike"],
  meta: {
    title: "Ghachok – Hile Kharka Hike: 2 Days from Pokhara | Big Sky Treks",
    description: "Climb from the Gurung village of Ghachok through rhododendron forest to Hile Kharka for sunset and sunrise on Machhapuchhre close above you.",
    keywords: ["Ghachok Hile Kharka hike", "Hile Kharka", "Ghachok village", "Machhapuchhre view hike", "overnight hike Pokhara"],
  },
};

// ── Ghandruk Village Hike ───────────────────────────────────────────────────

const ghandrukVillage: MultiDayHike = {
  base: POKHARA,
  title: "Ghandruk Village Hike",
  slug: "ghandruk-village-hike",
  difficulty: "moderate",
  stays: [lodge(GHANDRUK, "Lodge in Ghandruk", "A night in a family-run lodge in Ghandruk, in a twin room with a view of Annapurna South and Machhapuchhre.")],
  fees: [ACAP_FEE],
  transportSurcharge: [50, 25, 18, 15],
  departureDay: "saturday",
  driveOut: { minutes: 150, note: "the last part by jeep" },
  driveBack: { minutes: 90, note: "on the Baglung highway" },
  transport: "A jeep for the last stretch of road up to Kimche on day 1.",
  days: [
    {
      title: `Drive and Jeep to ${at(KIMCHE)} and Climb to the Gurung Village of ${at(GHANDRUK)}`,
      stops: [KIMCHE, GHANDRUK],
      high: 1,
      walkHours: [1, 1.5],
      paras: [
        "Pick-up from your hotel at 8 am and a drive west on the Baglung highway to Nayapul, then by jeep up the Modi Khola valley on a rough road to <strong>Kimche (1,640 m)</strong>, the end of the road below Ghandruk, about two and a half hours in all. From Kimche a stone staircase climbs for about an hour through terraced fields to the village.",
        "<strong>Ghandruk (1,940 m)</strong> is one of the largest and most beautiful Gurung villages in Nepal, a maze of stone houses with slate roofs, flagged lanes and terraces spilling down the hillside, facing Annapurna South, Hiunchuli and Machhapuchhre across the valley. After lunch at your lodge, your guide takes you round the village: the Gurung Museum, with its displays of traditional dress, tools and customs, the old houses, the monastery and the village's long connection with the Gurkha regiments.",
        "In the evening you watch the sunset turn Annapurna South and Machhapuchhre pink and gold from the lodge terrace. Dinner is dal bhat in the lodge, and the night is cool and quiet, with the snow peaks shining under the stars.",
      ],
      schedule: [
        ["8:00 am", "Pick-up from your hotel; drive to Nayapul and jeep to Kimche."],
        ["10:30 am", "Climb the stone staircase from Kimche to Ghandruk."],
        ["11:45 am", "Arrive in Ghandruk; lunch at your lodge."],
        ["1:30 pm", "The Gurung Museum and a walk through the village."],
        ["5:30 pm", "Sunset on Annapurna South and Machhapuchhre."],
        ["7:00 pm", "Dinner at the lodge."],
      ],
    },
    {
      title: `Sunrise at ${at(GHANDRUK)}, Walk Down the Old Trail to ${at(BIRETHANTI)} and Out to ${at(NAYAPUL)}`,
      stops: [GHANDRUK, BIRETHANTI, NAYAPUL],
      high: 0,
      walkHours: [4, 5],
      paras: [
        "Wake early for sunrise from the village, when the first light catches the summit of Annapurna South and then Machhapuchhre, while the valley below is still dark. After breakfast you set off down the old trail, the main route into the Annapurna Sanctuary before the road was built, still paved with stone and used by villagers, porters and mule trains.",
        "The stone path drops through the terraces and hamlets below Ghandruk to the Modi Khola, then follows the river downstream past Syauli Bazar and the small villages of the valley, with tea shops, suspension bridges and mule trains along the way. It is a long descent of about 900 m, about four to five hours with stops, and lunch is at a trailside lodge.",
        "In the afternoon you reach <strong>Birethanti (1,035 m)</strong>, the old gateway to the Annapurna treks at the meeting of the Modi Khola and Bhurungdi Khola, and walk a few minutes more to <strong>Nayapul (1,070 m)</strong> on the highway, where your vehicle meets you for the drive back to Pokhara, about an hour and a half, arriving in the late afternoon.",
      ],
      schedule: [
        ["6:00 am", "Sunrise from Ghandruk."],
        ["7:30 am", "Breakfast, then walk down the old trail towards the Modi Khola."],
        ["11:30 am", "Lunch at a trailside lodge."],
        ["12:30 pm", "Continue down the valley to Birethanti."],
        ["2:30 pm", "Nayapul; drive back to Pokhara."],
        ["4:00 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Ghandruk Village Hike spends a night in Ghandruk, the great Gurung village of the Annapurna foothills, facing Annapurna South and Machhapuchhre. A drive and a jeep take you to the road end at Kimche and a short climb brings you to the village, with an afternoon in its lanes and museum. The next day you walk down the old trail along the Modi Khola to Birethanti and Nayapul.",
    "It is the easiest way to see the most famous village of the Annapurna treks, with short walking on day 1 and a long but downhill day 2.",
  ],
  highlights: [
    ["Ghandruk", "A maze of stone houses and flagged lanes facing Annapurna South and Machhapuchhre."],
    ["The Gurung Museum", "Traditional dress, tools and customs of the Gurung people."],
    ["Sunset and Sunrise", "Annapurna South and Machhapuchhre glowing at both ends of the day."],
    ["The Old Trail", "The historic route down the Modi Khola to Birethanti, past tea shops and bridges."],
    ["Gateway to the Annapurnas", "The start of the treks to Annapurna Base Camp and Poon Hill."],
  ],
  trail:
    "A short climb of about 300 m on a stone staircase on day 1; on day 2 a long descent of about 900 m on stone paths and trails along the Modi Khola, with some short climbs. Walking poles help on the way down. The jeep road to Kimche is rough.",
  season:
    "October to December gives the clearest views of Annapurna South and Machhapuchhre; February to April is also good, with rhododendrons in flower above the village in spring. In the monsoon the road can be slow and the views hidden.",
  faqs: [
    {
      question: "Do we need a permit?",
      answer: "Yes. Ghandruk is in the Annapurna Conservation Area, so an entry permit is needed; it is included in the price and your guide arranges it.",
    },
    {
      question: "Is it the same as the Ghandruk Village Loop Trek?",
      answer: "It follows the same route, a night in Ghandruk with the walk out to Nayapul, and is offered here as an overnight hike from Pokhara. Our Annapurna treks add Landruk, Australian Camp or Poon Hill.",
    },
  ],
  heroImage: P.ghandrukNight.id,
  gallery: [
    g(P.ghandrukNight, "Annapurna South under the stars from Ghandruk."),
    g(P.trekkersAnnapurnaSouth, "Annapurna South and Hiunchuli above the villages of the Modi Khola."),
    g(P.stoneHouses, C.stoneHouses),
    g(P.terraces, C.terraces),
  ],
  similar: ["ghandruk-village-loop-trek-2-days", "lumle-chandrakot-day-hike", "australian-camp-dhampus-hike"],
  meta: {
    title: "Ghandruk Village Hike: 2 Days from Pokhara | Big Sky Treks",
    description: "A night in the Gurung village of Ghandruk facing Annapurna South and Machhapuchhre, with its museum and lanes, then the old trail down to Nayapul.",
    keywords: ["Ghandruk village hike", "Ghandruk 2 days", "Ghandruk overnight", "Gurung village Ghandruk", "short trek from Pokhara"],
  },
};

// ── Chapakot – Bhumdikot Village Hike ───────────────────────────────────────

const chapakotBhumdikot: MultiDayHike = {
  base: POKHARA,
  title: "Chapakot – Bhumdikot Village Hike",
  slug: "chapakot-bhumdikot-village-hike",
  difficulty: "easy",
  stays: [homestay(CHAPAKOT, "Chapakot")],
  fees: [],
  departureDay: "sunday",
  driveOut: { minutes: 20, to: "Pame at the head of Phewa Lake" },
  driveBack: { minutes: 40, from: "Pumdikot" },
  days: [
    {
      title: `Drive to ${at(PAME)} and Walk up through the Fields to ${at(CHAPAKOT)}`,
      stops: [PAME, CHAPAKOT],
      high: 1,
      walkHours: [1.5, 2],
      paras: [
        "Pick-up from your hotel at 10 am and a twenty-minute drive around the north shore of Phewa Lake to <strong>Pame (805 m)</strong>, a farming village among the rice fields and reed beds at the quiet head of the lake. From here a village trail climbs the hillside to the south-west, through terraced fields, small farms and patches of forest, with the lake opening out below you.",
        "After about an hour and a half you reach <strong>Chapakot (1,060 m)</strong>, a farming village of scattered houses on the slopes west of the lake, where few visitors ever come. Rice and millet terraces step down the hillside, and buffalo and goats graze around the houses. You spend the afternoon with your host family: helping in the fields or the kitchen, walking through the village with your guide, and watching the light change over the lake and the Annapurna range.",
        "Dinner is home-cooked dal bhat with vegetables from the family's fields, eaten with your hosts in the kitchen by the fire, and the night is quiet, with the lights of Lakeside twinkling far across the lake.",
      ],
      schedule: [
        ["10:00 am", "Pick-up from your hotel and drive to Pame."],
        ["10:30 am", "Walk up through the fields to Chapakot."],
        ["12:15 pm", "Arrive in Chapakot; lunch with your host family."],
        ["2:00 pm", "A walk through the village and an afternoon with your hosts."],
        ["5:30 pm", "Sunset over Phewa Lake."],
        ["7:00 pm", "Home-cooked dinner."],
      ],
    },
    {
      title: `Walk from ${at(CHAPAKOT)} up to ${at(BHUMDIKOT)} and along the Ridge via Bhumdi to ${at(PUMDIKOT)}`,
      stops: [CHAPAKOT, BHUMDIKOT, PUMDI_BHUMDI, PUMDIKOT],
      high: 1,
      walkHours: [2.5, 3.5],
      paras: [
        "Wake to the view over the lake and the Annapurnas, and after breakfast with your hosts set off south up the hill above the village. The trail climbs steadily through terraces and forest, about an hour and a half, to <strong>Bhumdikot (1,580 m)</strong>, the hilltop temple at the highest point of the ridge, with one of the widest views around Pokhara: Phewa Lake and the city below, and the whole range from Dhaulagiri to Machhapuchhre and the Annapurnas.",
        "From Bhumdikot you walk east along the ridge through <strong>Bhumdi (1,525 m)</strong>, a village of homestays and terraces, where you stop for tea, and on through the farms and forest of the Pumdi Bhumdi area, with the lake below you on the left. The ridge path is easy and mostly level here, and your guide stops to point out the villages, the temples and the landmarks of the city far below.",
        "The walk ends at <strong>Pumdikot (1,350 m)</strong>, where a great statue of Shiva, 51 feet tall on a white stupa, looks out over Phewa Lake and the Annapurnas. After time at the statue your vehicle meets you for the forty-minute drive back to your hotel, arriving in the early afternoon.",
      ],
      schedule: [
        ["7:30 am", "Breakfast with your hosts."],
        ["8:30 am", "Climb from Chapakot to Bhumdikot."],
        ["10:00 am", "Bhumdikot temple and the view."],
        ["10:45 am", "Walk east along the ridge through Bhumdi."],
        ["12:00 pm", "Pumdikot and the Shiva statue."],
        ["12:30 pm", "Drive back to Pokhara."],
        ["1:15 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Chapakot – Bhumdikot Village Hike spends a night in Chapakot, a farming village on the slopes west of Phewa Lake that few visitors ever see, then climbs to the hilltop temple of Bhumdikot and walks the ridge through Bhumdi to the Shiva statue of Pumdikot. It is a gentle, rural walk with the lake and the Annapurnas in view almost all the way.",
    "The walking is short on both days, and the night with a host family gives a real taste of village life only a few kilometres from Lakeside.",
  ],
  highlights: [
    ["A Village Few Visitors See", "A homestay night in Chapakot, above the head of Phewa Lake."],
    ["Bhumdikot", "The highest point on the ridge, with a view from Dhaulagiri to the Annapurnas."],
    ["Village Life", "An afternoon in the fields and kitchen with your host family."],
    ["The Ridge Above the Lake", "Bhumdi's terraces and forest, with Phewa Lake below."],
    ["Pumdikot", "The 51-foot Shiva statue at the end of the walk."],
  ],
  trail:
    "Village paths and farm tracks, with a climb of about 250 m on day 1 and about 500 m to Bhumdikot on day 2, then an easy ridge walk to Pumdikot. Easy for families who walk regularly.",
  season:
    "October to December and February to April are best for views and dry paths. In the monsoon the fields are green and the lake full, but the paths are muddy and the mountains hidden.",
  faqs: [
    {
      question: "How is this different from the Bhumdikot – Peace Pagoda Hike?",
      answer: "This hike sleeps in Chapakot, on the slopes north-west of the ridge, and finishes at Pumdikot. The Bhumdikot – Peace Pagoda Hike sleeps in Bhumdi and walks east to the World Peace Pagoda and a boat across the lake.",
    },
  ],
  heroImage: P.terraces.id,
  gallery: [
    g(P.terraces, "Terraced fields and farmhouses, like Chapakot's on the slopes west of Phewa Lake."),
    g(P.phewaMist, C.phewaMist),
    g(P.stoneHouses, C.stoneHouses),
    g(P.phewaDawn, C.phewaDawn),
  ],
  similar: ["bhumdikot-peace-pagoda-hike", "pumdikot-peace-pagoda-hike", "lwang-ghalel-village-hike"],
  meta: {
    title: "Chapakot – Bhumdikot Village Hike: 2 Days | Big Sky Treks",
    description: "A homestay night in Chapakot above Phewa Lake, then up to Bhumdikot and along the ridge through Bhumdi to the Shiva statue of Pumdikot.",
    keywords: ["Chapakot Bhumdikot hike", "Chapakot homestay", "Bhumdikot", "village hike Pokhara", "overnight hike Pokhara"],
  },
};

// ── Khumai Danda Short Hike ─────────────────────────────────────────────────

const khumaiDanda: MultiDayHike = {
  base: POKHARA,
  title: "Khumai Danda Short Hike",
  slug: "khumai-danda-short-hike",
  difficulty: "challenging",
  stays: [lodge(KHUMAI_DANDA, "Lodge at Khumai Danda", "A night in a simple lodge on the ridge at Khumai Danda, in a twin room with blankets and a shared bathroom, directly below Machhapuchhre.")],
  fees: [ACAP_FEE],
  departureDay: "saturday",
  driveOut: { minutes: 60 },
  driveBack: { minutes: 60 },
  days: [
    {
      title: `Drive to ${at(GHACHOK)}, Climb through the Forest past ${at(HILE_KHARKA)} to ${at(KHUMAI_DANDA)}`,
      stops: [GHACHOK, HILE_KHARKA, KHUMAI_DANDA],
      untraced: { km: 13, ascentM: 2050, descentM: 30 },
      high: 2,
      walkHours: [7, 8],
      paras: [
        "An early start: pick-up from your hotel at 6 am and a drive of about an hour north of Pokhara to <strong>Ghachok (1,220 m)</strong>, an old Gurung village of stone houses and terraces. From here the trail climbs steadily north through terraces and then into the forest of oak and rhododendron on the long ridge that leads towards Machhapuchhre.",
        "After about four hours of steady climbing you reach <strong>Hile Kharka (2,160 m)</strong>, a forest clearing with a simple lodge, for lunch. Above it the trail is steeper and quieter, through mossy rhododendron forest where there are no tea shops or water sources, so you fill your bottles at the lodge. It is a long, hard climb of more than 1,000 m more, and your guide sets a steady pace with plenty of rests.",
        "In the late afternoon you come out of the trees onto <strong>Khumai Danda (3,245 m)</strong>, a grassy ridge with a few simple lodges directly below the south face of Machhapuchhre, which towers above you, with the Annapurnas and Mardi Himal beside it and the Pokhara valley far below. Sunset here is unforgettable. Dinner is by the fire in the lodge, and the night is cold and very quiet.",
      ],
      schedule: [
        ["6:00 am", "Pick-up from your hotel and drive to Ghachok."],
        ["7:00 am", "Start the climb through terraces and forest."],
        ["11:00 am", "Lunch at Hile Kharka; fill your water bottles."],
        ["12:00 pm", "The steep climb through the upper forest."],
        ["3:30 pm", "Arrive at Khumai Danda."],
        ["5:45 pm", "Sunset on Machhapuchhre."],
        ["7:00 pm", "Dinner at the lodge."],
      ],
    },
    {
      title: `Sunrise at ${at(KHUMAI_DANDA)} below Machhapuchhre and the Long Walk Down to ${at(GHACHOK)}`,
      stops: [KHUMAI_DANDA, HILE_KHARKA, GHACHOK],
      untraced: { km: 13, ascentM: 30, descentM: 2050 },
      high: 0,
      walkHours: [5, 6],
      paras: [
        "Wake before dawn and step outside the lodge for sunrise on Machhapuchhre, close and enormous above the ridge, as the first light runs down its south face and catches the Annapurnas, Mardi Himal and, far to the east, Lamjung Himal, while the valleys below are filled with cloud. Many people think it is the finest sunrise near Pokhara.",
        "After breakfast you start the long descent through the forest, steep in the upper part and gentler below, to Hile Kharka for an early lunch. Take it slowly: the descent is hard on the knees, and walking poles help a great deal. The forest is at its best in the morning, with laughingthrushes and minivets in the rhododendrons, and in March and April the trail is red with fallen flowers.",
        "From Hile Kharka the trail continues down through oak forest and then terraces to <strong>Ghachok (1,220 m)</strong>, where your vehicle meets you for the drive back to Pokhara, about an hour, arriving in the late afternoon. After two such big days, most people are glad of a hot shower and an early night in Lakeside.",
      ],
      schedule: [
        ["5:45 am", "Sunrise on Machhapuchhre from Khumai Danda."],
        ["7:30 am", "Breakfast, then start the descent."],
        ["10:30 am", "Lunch at Hile Kharka."],
        ["11:30 am", "Continue down through the forest and terraces."],
        ["2:00 pm", "Arrive in Ghachok and drive back to Pokhara."],
        ["3:00 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Khumai Danda Short Hike climbs from the Gurung village of Ghachok, north of Pokhara, through oak and rhododendron forest to Khumai Danda, a grassy ridge at 3,245 m directly below the south face of Machhapuchhre. You spend the night on the ridge for sunset and sunrise on the Fishtail, close and enormous above you, and walk back down the next day.",
    "It is short in days but not in effort: more than 2,000 m of climbing on day 1 and the same in descent on day 2. For fit, experienced walkers it is one of the most spectacular overnight hikes from Pokhara.",
  ],
  highlights: [
    ["Directly Below Machhapuchhre", "Sunset and sunrise on the south face of the Fishtail from 3,245 m."],
    ["A Sea of Cloud", "The valleys often filled with cloud below the ridge at dawn."],
    ["Rhododendron Forest", "Mossy oak and rhododendron forest on the long climb."],
    ["Off the Beaten Track", "Far fewer walkers than the Mardi Himal trail next door."],
    ["A Big Two Days", "More than 2,000 m up and down, for fit, experienced walkers."],
  ],
  trail:
    "A long, hard climb of more than 2,000 m on dirt and stone forest path on day 1, steep in the upper part, with no tea shops or water between Hile Kharka and the ridge; and the same way down on day 2, hard on the knees. Most of the route is not mapped end to end on OpenStreetMap, so the map shows an estimated line. The lodges on the ridge are simple.",
  season:
    "October to December gives the clearest views and the most reliable weather; March and April bring the rhododendrons into flower. Winter brings snow on the ridge and freezing nights, and in the monsoon the trail is slippery, full of leeches and usually in cloud.",
  faqs: [
    {
      question: "Is it really possible in two days?",
      answer: "Yes, for fit walkers used to long days in the hills: about seven to eight hours up on day 1 and five to six hours down on day 2. If you prefer a gentler pace, ask us for a three-day version with a night at Hile Kharka.",
    },
    {
      question: "Is altitude a problem at 3,245 m?",
      answer: "Some people feel the altitude at Khumai Danda, with a mild headache or shortness of breath. Walk slowly, drink plenty of water and tell your guide if you feel unwell; serious altitude sickness at this height is rare for a single night.",
    },
  ],
  addons: [{ title: "Extra Night at Hile Kharka", description: "Break the climb with a night at Hile Kharka, making it a three-day hike.", unit: "person", pricePerUnit: 70 }],
  heroImage: P.mardiSunset.id,
  gallery: [
    g(P.mardiSunset, "Machhapuchhre glowing red at sunset, the view that Khumai Danda faces from close below."),
    g(P.mardiFishtail, C.mardiFishtail),
    g(P.mardiSunrise, "Machhapuchhre above rhododendron slopes at sunrise, like the forest on the climb to Khumai Danda."),
    g(P.cloudSea, "Above a sea of cloud, a common sight from the high ridges below Machhapuchhre."),
  ],
  similar: ["ghachok-hile-kharka-hike", "tangting-krapu-danda-hike", "panchase-bhadaure-hike"],
  meta: {
    title: "Khumai Danda Short Hike: 2 Days Below Machhapuchhre | Big Sky Treks",
    description: "Climb from Ghachok through rhododendron forest to Khumai Danda (3,245 m) for sunset and sunrise directly below Machhapuchhre. A hard, rewarding two days.",
    keywords: ["Khumai Danda hike", "Khumai Danda trek 2 days", "Khumai Dada", "Machhapuchhre view hike", "short trek from Pokhara"],
  },
};

// ── Tangting – Krapu Danda Hike ─────────────────────────────────────────────

const tangtingKrapu: MultiDayHike = {
  base: POKHARA,
  title: "Tangting – Krapu Danda Hike",
  slug: "tangting-krapu-danda-hike",
  difficulty: "challenging",
  stays: [
    {
      place: KRAPU_DANDA,
      name: "Camp or lodge at Krapu Danda",
      description: "A night on the ridge at Krapu Danda, in a simple lodge where one has a room, or otherwise in our tents.",
      class: "camp",
    },
  ],
  fees: [ACAP_FEE],
  transportSurcharge: [70, 35, 25, 20],
  departureDay: "friday",
  driveOut: { minutes: 120, note: "via Kahun Khola and the Madi valley" },
  driveBack: { minutes: 120 },
  days: [
    {
      title: `Drive to ${at(TANGTING)} and Climb to the Ridge of ${at(KRAPU_DANDA)}`,
      stops: [TANGTING, KRAPU_DANDA],
      untraced: { km: 6, ascentM: 1440, descentM: 20 },
      high: 1,
      walkHours: [4, 5],
      paras: [
        "An early start: pick-up from your hotel at 6 am and a drive of about two hours east and north of Pokhara, up the valley of the Madi Khola, to <strong>Tangting (1,650 m)</strong>, a Gurung village of stone houses, slate roofs and terraces below the Lamjung Himal, known for its homestays and its traditional way of life. After tea in the village you start the climb.",
        "The trail climbs steeply east above the village through terraces, then into oak and rhododendron forest and out onto open grassy slopes, about four to five hours and some 1,400 m of climbing. Your guide sets a steady pace, with rests and a packed lunch on the way, and the views grow wider with every hour.",
        "In the afternoon you reach <strong>Krapu Danda (3,085 m)</strong>, a broad, grassy ridge-top facing the Annapurna range at close quarters, with Annapurna II, Lamjung Himal and Manaslu to the north and east and Machhapuchhre to the west. You spend the night on the ridge, in a simple lodge or in our tents, with sunset on the snow peaks, dinner cooked by the crew and a sky crowded with stars.",
      ],
      schedule: [
        ["6:00 am", "Pick-up from your hotel and drive to Tangting."],
        ["8:00 am", "Tea in Tangting, then start the climb."],
        ["11:00 am", "Packed lunch on the way up."],
        ["1:00 pm", "Arrive at Krapu Danda."],
        ["5:30 pm", "Sunset on Annapurna II, Lamjung Himal and Manaslu."],
        ["7:00 pm", "Dinner in camp or at the lodge."],
      ],
    },
    {
      title: `Sunrise at ${at(KRAPU_DANDA)} and Walk Down to ${at(TANGTING)}`,
      stops: [KRAPU_DANDA, TANGTING],
      untraced: { km: 6, ascentM: 20, descentM: 1440 },
      high: 0,
      walkHours: [3, 4],
      paras: [
        "Wake before dawn for sunrise from the ridge, when the first light runs along the whole range from Machhapuchhre and the Annapurnas to Lamjung Himal and Manaslu, and the valleys below lie under a sea of cloud. In winter the ridge may be white with frost or snow. Hot tea from the crew and breakfast on the ridge follow as the sun warms the grass.",
        "After breakfast you walk back down the same way, through the grassland, the rhododendron forest and the terraces, about three to four hours, to <strong>Tangting (1,650 m)</strong>. Take the descent slowly; it is long and steep, and walking poles help. The views of the Madi valley and the terraced villages below open out as you come down out of the forest.",
        "Lunch is at a homestay in Tangting, with time to walk through the village with your guide, before your vehicle collects you for the drive back down the Madi valley to Pokhara, about two hours, arriving in the late afternoon. Tangting's Gurung families have run homestays for years, and the village is known for its traditional houses and its welcome.",
      ],
      schedule: [
        ["5:45 am", "Sunrise from Krapu Danda."],
        ["7:30 am", "Breakfast, then walk down to Tangting."],
        ["11:00 am", "Arrive in Tangting; lunch and a walk through the village."],
        ["12:30 pm", "Drive back to Pokhara."],
        ["2:30 pm", "Back at your hotel."],
      ],
    },
  ],
  overview: [
    "The Tangting – Krapu Danda Hike climbs from the Gurung village of Tangting, in the Madi valley north-east of Pokhara, to Krapu Danda, a grassy ridge-top at about 3,085 m with a close view of Annapurna II, Lamjung Himal and Manaslu. You spend the night on the ridge for sunset and sunrise, and walk back down to Tangting the next morning.",
    "It is a newly popular viewpoint, still little visited by foreigners, with a steep climb of about 1,400 m. It suits fit walkers who want somewhere wilder than the Annapurna trails.",
  ],
  highlights: [
    ["A Close View of Lamjung Himal", "Annapurna II, Lamjung Himal and Manaslu from the ridge at about 3,085 m."],
    ["Sunset and Sunrise on the Ridge", "The whole range glowing above a sea of cloud."],
    ["Tangting", "A traditional Gurung village of stone houses below the Lamjung Himal."],
    ["Off the Beaten Track", "A viewpoint still little visited by foreign walkers."],
    ["A Night Under the Stars", "A simple lodge or our tents on the open ridge."],
  ],
  trail:
    "A steep climb of about 1,400 m on village paths, forest trail and open grassland on day 1, and the same way down on day 2. Krapu Danda is not mapped on OpenStreetMap, so the map shows an estimated line and an approximate pin for the ridge. The drive to Tangting is long and partly on rough road. Facilities on the ridge are basic.",
  season:
    "October to December gives the clearest views and settled weather; March and April bring rhododendrons into flower. In winter the ridge can have snow and the nights are well below freezing. In the monsoon the road is slow and the views usually hidden.",
  faqs: [
    {
      question: "Where do we sleep at Krapu Danda?",
      answer: "In a simple lodge on the ridge where one has a room, or otherwise in our tents, with a camp crew to set up and cook. Facilities are basic; bring a warm sleeping bag or hire one from us.",
    },
    {
      question: "How hard is the climb?",
      answer: "It is steep and sustained: about 1,400 m in four to five hours on day 1, and a long, knee-testing descent on day 2. It suits fit walkers used to hills.",
    },
  ],
  heroImage: P.sunriseClouds.id,
  gallery: [
    g(P.sunriseClouds, C.sunriseClouds),
    g(P.cloudSea, "Above a sea of cloud, a common sight from the high ridges in autumn and winter."),
    g(P.rhododendronForest, C.rhododendronForest),
    g(P.stoneHouses, "Stone houses with slate roofs, typical of Gurung villages like Tangting."),
  ],
  similar: ["khumai-danda-short-hike", "ghachok-hile-kharka-hike", "panchase-bhadaure-hike"],
  meta: {
    title: "Tangting – Krapu Danda Hike: 2 Days from Pokhara | Big Sky Treks",
    description: "Climb from the Gurung village of Tangting to Krapu Danda for sunset and sunrise facing Annapurna II, Lamjung Himal and Manaslu. A steep two days.",
    keywords: ["Tangting Krapu Danda hike", "Krapu Danda", "Karpu Danda trek", "Tangting village", "short trek from Pokhara"],
  },
};

export const TWO_DAY_B: MultiDayHike[] = [
  lwangGhalel,
  bhumdikotPagoda,
  naudandaSarangkot,
  ghachokHileKharka,
  ghandrukVillage,
  chapakotBhumdikot,
  khumaiDanda,
  tangtingKrapu,
];
