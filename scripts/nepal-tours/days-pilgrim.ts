/**
 * Days of the Hindu, Buddhist and Hindu-and-Buddhist pilgrim tours.
 *
 * Facts used, all widely documented: Muktinath's 108 water spouts and the
 * Jwala Mai natural-gas flame, and its Buddhist name Chumig Gyatsa; the
 * Manakamana cable car from Kurintar on the Prithvi Highway (2.8 km, about
 * ten minutes); Dakshinkali's sacrifices on Tuesdays and Saturdays; the
 * Janaki Mandir, built in 1910–11 by Queen Vrisha Bhanu of Tikamgarh; the
 * Ashoka Pillar at Lumbini (249 BC); Tilaurakot as the palace of Kapilvastu
 * and Kudan, Gotihawa and Niglihawa nearby. Jomsom flights run in the early
 * morning, before the wind rises in the Kali Gandaki.
 */
import type { PackageDay, Stop } from "../tour-packages/types";
import { at, STAY } from "./days-city";
import { FARE, FEE, GUIDE_DAY, JANAKPUR, JOMSOM, KATHMANDU, LUMBINI, NAMOBUDDHA, POKHARA, ROOM, SPOT, VEH } from "./places";
import type { Seg } from "./types";

const day = (title: string, ends: Stop, stay: string | null, paras: string[]): PackageDay => ({ title, ends, stay, paras });

const STAY_PILGRIM = {
  jomsom: "Lodge in Jomsom",
  janakpur: "Hotel in Janakpur",
  lumbini: "Hotel in Lumbini",
};

// ── Kathmandu ───────────────────────────────────────────────────────────────

export const hinduKathmandu: Seg = {
  day: day("Kathmandu's Hindu Temples – Pashupatinath, Guhyeshwari, Budhanilkantha and Kal Bhairav", KATHMANDU, STAY.kathmandu, [
    "The day begins early at <strong>Pashupatinath</strong>, Nepal's holiest temple of Shiva as Lord of the Animals, when the morning puja is under way and the ghats along the Bagmati are busy with bathers. Hindu visitors may enter the main temple and its courtyard of shrines; your guide can arrange a priest for a <strong>rudrabhishek</strong> or other puja if you let us know in advance. A short walk upstream through the forest brings you to <strong>Guhyeshwari</strong>, one of the most important Shakti Peeths, where the goddess Sati is worshipped.",
    "Late morning you drive north to the foot of the Shivapuri hills and <strong>Budhanilkantha</strong>, where a five-metre stone figure of Vishnu, carved more than a thousand years ago, reclines on a bed of coiled serpents in a pool of water. Devotees bring flowers and rice to the pool's edge, and priests bathe and garland the image through the day.",
    "In the afternoon you return to the old city for <strong>Kathmandu Durbar Square</strong>: the fierce black figure of <strong>Kal Bhairav</strong>, before whom it was once said no one could lie, the Taleju temple of the royal family's goddess and the Kumari Ghar, home of the living goddess. The evening is free. Overnight in Kathmandu.",
  ]),
  cost: { vehicle: VEH.cityDay, group: GUIDE_DAY, perPerson: FEE.pashupati + 7.41, room: ROOM.kathmandu },
  tags: ["ktm", "hinduTemples"],
};

export const buddhistKathmandu: Seg = {
  day: day("Kathmandu's Buddhist Sites – Swayambhunath, Kopan Monastery and Boudhanath", KATHMANDU, STAY.kathmandu, [
    "After breakfast you begin on the hill west of the city at <strong>Swayambhunath</strong>, one of the oldest Buddhist sites in the valley, whose stupa and painted eyes look out over the whole of Kathmandu. Walk the circuit of the dome with the morning pilgrims, turning the prayer wheels, and visit the monasteries and shrines around it, where both Buddhists and Hindus come to pray.",
    "Late morning you drive across the city and up the hill north of Boudha to <strong>Kopan Monastery</strong>, a Tibetan Buddhist monastery of the Gelug school, known around the world for its courses in meditation and Buddhist philosophy. Its gardens and stupas look out over the valley, and visitors are welcome to sit in the quiet of the gompa.",
    "The afternoon is for <strong>Boudhanath</strong>, the great stupa at the heart of Kathmandu's Tibetan community, and the monasteries in the lanes around it, among them Shechen, one of the main monasteries of the Nyingma school, with its painted assembly hall. Stay for the evening kora as the butter lamps are lit. Overnight in Kathmandu.",
  ]),
  cost: { vehicle: VEH.cityDay, group: GUIDE_DAY, perPerson: FEE.swayambhu + FEE.boudha, room: ROOM.kathmandu },
  tags: ["ktm", "buddhistKtm", "kopan"],
};

const PHARPING =
  "<strong>Pharping</strong>, on a hillside at the southern edge of the valley, is one of the holiest places in the Himalaya for Tibetan Buddhists: Guru Rinpoche, who brought Buddhism to Tibet, is said to have reached enlightenment in its caves. Pilgrims crawl through the narrow <strong>Asura Cave</strong>, now enclosed by a small monastery, and visit the Yangleshö cave below it, while the hill above is wrapped in prayer flags.";

export const pharpingPatan: Seg = {
  day: day("Pharping's Caves of Guru Rinpoche and the Buddhist Monasteries of Patan – Kathmandu Valley", KATHMANDU, STAY.kathmandu, [
    `After breakfast you drive south out of the city, about an hour, past the Chobhar gorge where, the legend says, the bodhisattva Manjushri cut the rock to drain the lake that once filled the valley. ${PHARPING}`,
    "In the afternoon you return to <strong>Patan</strong>, the most Buddhist of the valley's old cities, where the Newar Buddhist community still keeps its monasteries in the courtyards behind the streets. The <strong>Golden Temple</strong>, Hiranya Varna Mahavihar, is a twelfth-century monastery behind a gilded facade, and <strong>Mahabouddha</strong> is a terracotta temple covered with images of the Buddha, hidden among the metalworkers' lanes.",
    "You finish at <strong>Patan Durbar Square</strong> and the Patan Museum, whose bronzes tell the story of the Hindu and Buddhist art of the valley, before driving back to your hotel. Overnight in Kathmandu.",
  ]),
  cost: { vehicle: VEH.cityDay, group: GUIDE_DAY, perPerson: FEE.patan, room: ROOM.kathmandu },
  tags: ["ktm", "pharping", "patan"],
};

export const dakshinkaliPharpingPatan: Seg = {
  day: day("Dakshinkali, the Caves of Pharping and Patan – Hindu and Buddhist Kathmandu Valley", KATHMANDU, STAY.kathmandu, [
    "After breakfast you drive south out of the valley, about an hour, to <strong>Dakshinkali</strong>, a temple of the goddess Kali in a forested gorge, one of the most important in Nepal. On Tuesdays and Saturdays, and above all during the Dashain festival, devotees queue with offerings and animals for sacrifice; on other days it is quieter, and there are fewer people.",
    `A few minutes up the road, Hindu and Buddhist sites stand side by side. ${PHARPING} Below them is the Shesh Narayan temple of Vishnu, beside sacred pools at the foot of a cliff.`,
    "In the afternoon you return to <strong>Patan</strong>, the old city of both faiths: the Buddhist <strong>Golden Temple</strong>, the five-roofed Shiva temple of Kumbheshwar, and the stone Krishna Mandir in Patan Durbar Square, whose carvings tell the stories of the Mahabharata and the Ramayana. Overnight in Kathmandu.",
  ]),
  cost: { vehicle: VEH.cityDay, group: GUIDE_DAY, perPerson: FEE.patan, room: ROOM.kathmandu },
  tags: ["ktm", "pharping", "hinduTemples", "patan"],
};

export const budhanilkanthaKopan: Seg = {
  day: day("Budhanilkantha and Kopan Monastery – A Last Day in Kathmandu", KATHMANDU, STAY.kathmandu, [
    "A gentler last day. After breakfast you drive north to <strong>Budhanilkantha</strong>, at the foot of the Shivapuri hills, where a five-metre stone figure of Vishnu, carved more than a thousand years ago, reclines on a bed of coiled serpents in a pool of water. Devotees bring flowers and rice to the pool's edge, and priests bathe and garland the image through the day; Buddhists revere it too.",
    "Late morning you continue to <strong>Kopan Monastery</strong>, on the hill above Boudha, a Tibetan monastery of the Gelug school known around the world for its courses in meditation. Its gardens, stupas and prayer hall look out over the whole valley, and there is a café in the grounds.",
    "The afternoon is free, to return to a temple or stupa you would like to see again, to buy offerings, malas and singing bowls in the shops around Boudhanath, or simply to rest before the journey home. Overnight in Kathmandu.",
  ]),
  cost: { vehicle: VEH.halfDay, group: GUIDE_DAY, room: ROOM.kathmandu },
  tags: ["ktm", "kopan", "hinduTemples"],
};

// ── Manakamana, Pokhara and Muktinath ───────────────────────────────────────

export const manakamanaToPokhara: Seg = {
  day: day(`Drive from ${at(KATHMANDU)} to ${at(POKHARA)} via the ${at(SPOT.manakamana)} Temple Cable Car`, POKHARA, STAY.pokhara, [
    "An early start west on the <strong>Prithvi Highway</strong>, over the rim of the valley and down along the Trishuli River, about three hours, to <strong>Kurintar</strong>, where the cable car starts. In about ten minutes it lifts you 2.8 km over the forested hillside to the ridge-top temple of <strong>Manakamana</strong>, the goddess who grants wishes, one of the most visited temples in Nepal.",
    "Pilgrims bring flowers, coconuts and red powder, and many come to give thanks for a wish granted. The two-tiered pagoda stands in a square of shops selling offerings, and on a clear day the ridge looks north to Manaslu and Himalchuli. Your guide helps you with the queue and the puja, and you have lunch on the ridge before riding the cable car back down.",
    "The drive continues west through Mugling, Dumre and Damauli to Pokhara, about three hours, where you reach your hotel in Lakeside in the late afternoon. The evening is free by Phewa Lake. Overnight in Pokhara.",
  ]),
  places: [SPOT.manakamana],
  cost: { vehicle: VEH.ktmPokhara, group: GUIDE_DAY, perPerson: FEE.manakamanaCableCar, room: ROOM.pokhara },
  tags: ["manakamana", "pokhara"],
};

export const muktinathByAir: Seg = {
  day: day(`Fly from ${at(POKHARA)} to ${at(JOMSOM)} and Jeep to ${at(SPOT.muktinath)} for Darshan`, JOMSOM, STAY_PILGRIM.jomsom, [
    "An early start for the 20-minute flight to <strong>Jomsom</strong>, one of the most dramatic in Nepal: the small plane threads the gorge of the Kali Gandaki between Dhaulagiri and the Annapurnas. Flights leave only in the early morning, before the strong wind that blows up the valley every day from late morning, and in poor weather they can be held; if they are cancelled, your guide changes the plan or arranges a jeep up the valley road.",
    "From Jomsom a jeep takes you up the valley, past Kagbeni, to Ranipauwa, about an hour and a half, and from there a short, steep walk (or a pony) brings you to <strong>Muktinath</strong> at 3,800 m. It is sacred to Hindus as one of the most important temples of Vishnu, where pilgrims bathe under the <strong>108 water spouts</strong> and in the two holy pools, and to Buddhists as Chumig Gyatsa, the 'hundred springs', where Guru Rinpoche meditated. In the small Jwala Mai temple a natural flame burns above running water.",
    "Take your time at the temple: at this altitude you should walk slowly, drink plenty and tell your guide if you feel unwell. In the afternoon you drive back down to Jomsom, 1,000 m lower, to sleep. Overnight in Jomsom.",
  ]),
  places: [SPOT.muktinath],
  cost: { vehicle: [90, 100, 170, 260], group: GUIDE_DAY + 70, perPerson: FARE.pokharaJomsom + FEE.acap, room: ROOM.jomsom },
  tags: ["muktinath", "jomsomFlight", "acap", "altitude"],
};

export function jomsomToPokhara(also: "hindu" | "both"): Seg {
  return {
    day: day(
      also === "hindu"
        ? `Fly from Jomsom to ${at(POKHARA)} – Bindhyabasini, Tal Barahi and Gupteshwor Mahadev`
        : `Fly from Jomsom to ${at(POKHARA)} – Bindhyabasini, Tal Barahi and the World Peace Pagoda`,
      POKHARA,
      STAY.pokhara,
      [
        "Breakfast is early for the morning flight back down the gorge to Pokhara, 20 minutes past the great walls of Dhaulagiri and Annapurna. Your driver meets you at the airport and takes you to your hotel to rest.",
        "Late morning you visit <strong>Bindhyabasini</strong>, Pokhara's best-loved temple, on a terraced hilltop above the old town, where families bring offerings to the goddess Bhagwati, and in the afternoon take a boat across Phewa Lake to <strong>Tal Barahi</strong>, the island temple of the goddess Barahi.",
        also === "hindu"
          ? "Before dusk you go down into the <strong>Gupteshwor Mahadev Cave</strong>, where a Shiva lingam stands deep in the rock and, at the end of the cave, the water of Davis Falls thunders past. The evening is free in Lakeside. Overnight in Pokhara."
          : "Before dusk you drive up to the white <strong>World Peace Pagoda</strong>, built by Japanese Buddhist monks on the ridge above the lake, for the view over Pokhara to the Annapurnas as the light fades. The evening is free in Lakeside. Overnight in Pokhara.",
      ],
    ),
    cost: { vehicle: [45, 55, 70, 110], group: GUIDE_DAY, perPerson: FARE.pokharaJomsom + 6, room: ROOM.pokhara },
    tags: ["pokhara", "jomsomFlight"],
  };
}

export const pokharaToKathmanduDakshinkali: Seg = {
  day: day(`Fly from ${at(POKHARA)} to ${at(KATHMANDU)} – Dakshinkali and the Shesh Narayan Temple`, KATHMANDU, STAY.kathmandu, [
    "After breakfast you take the morning flight back to Kathmandu, about 25 minutes, with the Himalaya along the left-hand side of the plane. Your guide and driver meet you at the domestic terminal and drive straight on south through the valley, about an hour.",
    "<strong>Dakshinkali</strong>, a temple of the goddess Kali in a forested gorge at the southern edge of the valley, is one of the most important Shakti temples in Nepal. On Tuesdays and Saturdays, and above all during the Dashain festival, devotees queue with offerings and animals for sacrifice; on other days it is quieter. Nearby is the <strong>Shesh Narayan</strong> temple of Vishnu, beside sacred pools at the foot of a cliff, and the hillside of Pharping above it.",
    "You drive back to your hotel in the late afternoon, with the evening free. Tomorrow is an early start for the flight to Janakpur. Overnight in Kathmandu.",
  ]),
  cost: { vehicle: [60, 70, 90, 140], group: GUIDE_DAY, perPerson: FARE.ktmPokhara, room: ROOM.kathmandu },
  tags: ["hinduTemples", "flyPokharaKtm"],
};

// ── Janakpur ────────────────────────────────────────────────────────────────

export const flyToJanakpur: Seg = {
  day: day(`Fly from Kathmandu to ${at(JANAKPUR)} – Janaki Mandir and the Evening Aarti`, JANAKPUR, STAY_PILGRIM.janakpur, [
    "A short morning flight, about 25 minutes, takes you south-east over the hills to <strong>Janakpur</strong> on the plains of the eastern Terai, the city of King Janak and the birthplace of Sita, the wife of Lord Ram. Your guide meets you at the airport and takes you to your hotel.",
    "The heart of the city is the <strong>Janaki Mandir</strong>, a great white temple of domes, towers and marble built in 1910–11 by Queen Vrisha Bhanu of Tikamgarh on the spot where, it is said, Sita's image was found. Beside it stands the <strong>Vivah Mandap</strong>, the pavilion that marks the marriage of Ram and Sita, and a short walk away is the Ram Mandir. The city is ringed by sacred ponds, among them <strong>Dhanush Sagar</strong> and <strong>Ganga Sagar</strong>, where people bathe and wash at dawn and dusk.",
    "In the evening you return to the Janaki Mandir for the <strong>aarti</strong>, when the temple is lit, bells ring and the courtyard fills with devotees singing bhajans. Janakpur is busiest during the Vivah Panchami festival in November or December, which re-enacts the wedding. Overnight in Janakpur.",
  ]),
  cost: { vehicle: [55, 65, 95, 150], group: GUIDE_DAY + 60, perPerson: FARE.ktmJanakpur, room: ROOM.janakpur },
  tags: ["janakpur"],
};

export const janakpurToKathmandu: Seg = {
  day: day(`Morning in Janakpur and Fly to ${at(KATHMANDU)}`, KATHMANDU, STAY.kathmandu, [
    "Rise early to see the sacred ponds at dawn, when people come to bathe and make their morning offerings at Ganga Sagar and Dhanush Sagar, and the shrines along the banks ring with bells. After breakfast you have time to return to the Janaki Mandir, or to visit the Ram Mandir and the smaller temples of the old city.",
    "Janakpur is also the centre of <strong>Mithila painting</strong>, the bright folk art of the region traditionally painted by women on the mud walls of their houses. Your guide can take you to a women's art centre where it is now painted on paper and cloth, and where you can buy directly from the artists.",
    "In the afternoon you fly back to Kathmandu, about 25 minutes. Your driver meets you at the domestic terminal and takes you to your hotel for your last evening in Nepal. Overnight in Kathmandu.",
  ]),
  cost: { vehicle: [55, 65, 95, 150], perPerson: FARE.ktmJanakpur, room: ROOM.kathmandu },
  tags: ["janakpur"],
};

// ── Namobuddha, Lumbini and Kapilvastu ──────────────────────────────────────

export const kathmanduToNamobuddha: Seg = {
  day: day(`Drive to Dhulikhel and ${at(NAMOBUDDHA)} – Evening Prayers at the Monastery`, NAMOBUDDHA, STAY.namobuddha, [
    "After breakfast you drive east out of the valley, about an hour and a half, to <strong>Dhulikhel</strong>, an old Newar trading town on the road to Tibet, with one of the widest mountain views near Kathmandu. Your guide walks you through its brick lanes and carved windows before you continue through farmland and pine forest to Namobuddha.",
    "<strong>Namobuddha</strong> is one of the three great Buddhist pilgrimage sites of Nepal, with Swayambhunath and Boudhanath. The legend tells that a prince, in an earlier life of the Buddha, gave his own body here to a starving tigress who could not feed her cubs; a stupa marks the spot, and a small shrine on the hill above shows the story carved in stone. The large <strong>Thrangu Tashi Yangtse Monastery</strong> crowns the hilltop, home to several hundred monks.",
    "In the late afternoon you can sit quietly at the back of the prayer hall during the <strong>evening puja</strong>, as the monks chant to the sound of horns and drums, and walk the circuit of the hill among the prayer flags as the sun goes down. Overnight at Namobuddha.",
  ]),
  cost: { vehicle: [45, 55, 70, 110], group: GUIDE_DAY, room: ROOM.namobuddha },
  tags: ["namobuddha", "dhulikhel"],
};

export const namobuddhaToLumbini: Seg = {
  day: day(`Morning Puja at Namobuddha and Fly to Bhairahawa for ${at(LUMBINI)}`, LUMBINI, STAY_PILGRIM.lumbini, [
    "Wake to the morning puja at the monastery and walk round the stupa and the hill in the early light, with the Himalaya on the northern skyline on a clear day. After breakfast you drive back towards Kathmandu, about two hours, straight to the domestic terminal.",
    "The flight to <strong>Bhairahawa</strong>, home of Gautam Buddha International Airport, takes about 35 minutes, west along the hills and then south over the plains. Your driver meets you there for the drive of about 25 km to Lumbini, the birthplace of the Buddha, where you check in to your hotel near the sacred garden.",
    "In the late afternoon you walk to the <strong>Eternal Peace Flame</strong> at the head of the long central canal of the Lumbini master plan, designed by the Japanese architect Kenzo Tange, and watch the light fade over the monasteries. Overnight in Lumbini.",
  ]),
  cost: { vehicle: [80, 95, 130, 200], group: GUIDE_DAY + 60, perPerson: FARE.ktmBhairahawa, room: ROOM.lumbini },
  tags: ["lumbini"],
};

export const pokharaToLumbini: Seg = {
  day: day(`Drive from ${at(POKHARA)} to ${at(LUMBINI)} on the Siddhartha Highway (200 km, 7–8 Hours)`, LUMBINI, STAY_PILGRIM.lumbini, [
    "An early start south on the <strong>Siddhartha Highway</strong>, which winds through the hills of Syangja, crosses the Kali Gandaki at Ramdi and passes below the old hill town of <strong>Tansen</strong>, once the capital of the kingdom of Palpa, where we stop for lunch and a walk through its old bazaar if time allows.",
    "At <strong>Butwal</strong> the hills end abruptly against the flat Terai, and the road runs west across the plains to Lumbini, the birthplace of the Buddha, about an hour further on. The drive takes seven to eight hours with stops.",
    "You check in to your hotel near the sacred garden in the late afternoon and walk to the <strong>Eternal Peace Flame</strong> at the head of the central canal of the Lumbini master plan as the sun goes down. Overnight in Lumbini.",
  ]),
  cost: { vehicle: VEH.pokharaLumbini, group: GUIDE_DAY, room: ROOM.lumbini },
  tags: ["lumbini"],
};

export const lumbiniFull: Seg = {
  day: day("Lumbini – Maya Devi Temple, the Ashoka Pillar and the Monastic Zone", LUMBINI, STAY_PILGRIM.lumbini, [
    "The day begins early in the <strong>Sacred Garden</strong>, the UNESCO World Heritage Site at the heart of Lumbini, before the heat and the crowds. The <strong>Maya Devi Temple</strong> stands over the brick ruins of older temples and the marker stone said to show the exact spot where the Buddha was born. Beside it are the pond where Queen Maya Devi is said to have bathed, a Bodhi tree hung with prayer flags, and the <strong>Ashoka Pillar</strong>, raised by the Mauryan emperor in 249 BC with an inscription recording his visit to the birthplace.",
    "After breakfast you explore the <strong>monastic zone</strong> by bicycle or electric rickshaw: some two dozen monasteries built by Buddhist communities from around the world, each in its own tradition, among them the golden Myanmar pagoda, the Chinese, Thai, Korean and Vietnamese monasteries and the great Lotus Stupa built by German Buddhists. Shoes come off at every temple door, and modest dress is expected.",
    "In the late afternoon you visit the white <strong>World Peace Pagoda</strong> at the northern end of the site, built by Japanese Buddhists, and end the day with quiet meditation in the garden or one of the monasteries, many of which welcome visitors to their evening prayers. Overnight in Lumbini.",
  ]),
  cost: { vehicle: VEH.halfDay, group: GUIDE_DAY, perPerson: FEE.lumbini + 5, room: ROOM.lumbini },
  tags: ["lumbini"],
};

export const kapilvastuToKathmandu: Seg = {
  day: day(`Tilaurakot, Kudan and Gotihawa in Kapilvastu and Fly to ${at(KATHMANDU)}`, KATHMANDU, STAY.kathmandu, [
    "After an early breakfast you drive west, about 30 km, to <strong>Tilaurakot</strong>, the excavated ruins of the palace city of <strong>Kapilvastu</strong>, where the young prince Siddhartha lived for twenty-nine years before he left to seek enlightenment. Brick foundations, the eastern gate through which he is said to have left, and ponds shaded by great trees lie within the old walls, with a small museum of pottery, coins and jewellery found on the site.",
    "Nearby are <strong>Kudan</strong>, where the Buddha is said to have met his father again after his enlightenment, and the Ashoka pillars of <strong>Gotihawa</strong> and Niglihawa, which mark the birthplaces of earlier Buddhas. These sites are quiet and rarely visited, and your guide tells their stories in the shade of the trees.",
    "In the afternoon you drive back to Bhairahawa, about an hour and a half, for the flight to Kathmandu, about 35 minutes. Your driver meets you at the domestic terminal and takes you to your hotel. Overnight in Kathmandu.",
  ]),
  cost: { vehicle: [80, 95, 130, 200], group: GUIDE_DAY, perPerson: FARE.ktmBhairahawa + FEE.tilaurakot, room: ROOM.kathmandu },
  tags: ["kapilvastu", "lumbini"],
};
