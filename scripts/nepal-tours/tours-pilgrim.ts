/**
 * Pilgrim Tour in Nepal: the Hindu, Buddhist and Hindu-and-Buddhist pilgrim
 * tours, titled exactly as listed. The user gave no lengths; these are
 * 9, 8 and 11 days, set by the sites each tour needs.
 */
import { build, type Region } from "./build";
import { arriveKathmandu, ktmDepart, ktmSights } from "./days-city";
import {
  buddhistKathmandu,
  budhanilkanthaKopan,
  dakshinkaliPharpingPatan,
  flyToJanakpur,
  hinduKathmandu,
  janakpurToKathmandu,
  jomsomToPokhara,
  kapilvastuToKathmandu,
  kathmanduToNamobuddha,
  lumbiniFull,
  manakamanaToPokhara,
  muktinathByAir,
  namobuddhaToLumbini,
  pharpingPatan,
  pokharaToKathmanduDakshinkali,
  pokharaToLumbini,
} from "./days-pilgrim";
import { KATHMANDU } from "./places";

export const PILGRIM_REGION: Region = { name: "Pilgrim Tour in Nepal", slug: "pilgrim-tour-in-nepal" };

const hindu = build({
  title: "Hindu Pilgrim Tour",
  region: PILGRIM_REGION,
  kind: "pilgrim",
  start: KATHMANDU,
  startEnd: "Kathmandu (Tribhuvan International Airport)",
  segs: [
    arriveKathmandu("aarti"),
    hinduKathmandu,
    manakamanaToPokhara,
    muktinathByAir,
    jomsomToPokhara("hindu"),
    pokharaToKathmanduDakshinkali,
    flyToJanakpur,
    janakpurToKathmandu,
    ktmDepart,
  ],
  difficulty: "moderate",
  overview: [
    "The <strong>Hindu Pilgrim Tour</strong> is a nine-day yatra to the holiest Hindu sites of Nepal. It begins at <strong>Pashupatinath</strong>, the great temple of Shiva on the Bagmati, with the evening aarti on your first night and the morning puja the next day, along with Guhyeshwari, the sleeping Vishnu of Budhanilkantha and Kal Bhairav in Kathmandu Durbar Square. Then the cable car carries you up to <strong>Manakamana</strong>, the goddess who grants wishes, on the way to Pokhara.",
    "From Pokhara you fly through the Kali Gandaki gorge to Jomsom for darshan at <strong>Muktinath</strong>, at 3,800 m, bathing under its 108 water spouts, and return for Pokhara's Bindhyabasini, Tal Barahi and Gupteshwor Mahadev and Kathmandu's Dakshinkali. The last stop is <strong>Janakpur</strong>, the birthplace of Sita, for the evening aarti at the Janaki Mandir. A guide who knows the rituals travels with you throughout and can arrange priests and pujas, and vegetarian food is available everywhere.",
  ],
  hero: "riversideGhat",
  gallery: ["riversideGhat", "shrineMan", "muktinathView", "jomsom", "phewaDawn", "pagodaArch", "kaliGandakiGorge", "brickTemple"],
  captions: {
    riversideGhat: "A riverside temple and its white shrines decked in festival flags. Every river confluence in Nepal is a sacred bathing place.",
    jomsom: "Jomsom, where the flight from Pokhara lands on the way to Muktinath.",
  },
  departure: "sunday",
  route: "Kathmandu, Manakamana, Pokhara, Jomsom, Muktinath and Janakpur",
  similar: ["hindu-and-buddhist-pilgrim-tour", "buddhist-pilgrim-tour", "muktinath-jeep-tour-from-pokhara", "kathmandu-buddhist-and-hindu-pilgrimage-tour"],
  meta: {
    description: "Nine-day Hindu pilgrimage in Nepal: Pashupatinath, Manakamana, Muktinath by air via Jomsom, Dakshinkali and Janakpur, with flights, hotels and a guide.",
    keywords: ["Hindu pilgrim tour Nepal", "Pashupatinath Muktinath tour", "Muktinath yatra", "Janakpur tour", "Manakamana darshan", "Nepal pilgrimage package"],
    tags: ["Pilgrimage", "Hindu", "Pashupatinath", "Muktinath", "Janakpur"],
  },
});

const buddhist = build({
  title: "Buddhist Pilgrim Tour",
  region: PILGRIM_REGION,
  kind: "pilgrim",
  start: KATHMANDU,
  startEnd: "Kathmandu (Tribhuvan International Airport)",
  segs: [arriveKathmandu("kora"), buddhistKathmandu, pharpingPatan, kathmanduToNamobuddha, namobuddhaToLumbini, lumbiniFull, kapilvastuToKathmandu, ktmDepart],
  overview: [
    "The <strong>Buddhist Pilgrim Tour</strong> is an eight-day journey to the sacred Buddhist sites of Nepal, from the great stupas of the Kathmandu Valley to the birthplace of the Buddha. In Kathmandu you walk the kora at <strong>Boudhanath</strong> and <strong>Swayambhunath</strong>, visit Kopan and Shechen monasteries, the meditation caves of Guru Rinpoche at <strong>Pharping</strong> and the old Newar monasteries of Patan, and spend a night at <strong>Namobuddha</strong>, where the Buddha in an earlier life gave his body to a starving tigress.",
    "Then you fly to the plains for two nights at <strong>Lumbini</strong>: the Maya Devi Temple and the Ashoka Pillar in the Sacred Garden, the monasteries of the monastic zone and the World Peace Pagoda, and a day at <strong>Kapilvastu</strong>, the palace of Tilaurakot where Prince Siddhartha grew up, before flying back to Kathmandu. There is time for meditation and for the monks' prayers, and your guide knows the stories and the etiquette at every site.",
  ],
  hero: "mayaDevi",
  gallery: ["mayaDevi", "boudhaEvening", "lumbiniPeacePagoda", "boudhaWheel", "burmesePagoda", "whiteStupa", "koreanTemple", "monasteryPond", "boudhaLit"],
  captions: { whiteStupa: "A white stupa and prayer flags beneath the snow peaks, as at Namobuddha on the rim of the Kathmandu Valley." },
  departure: "tuesday",
  route: "Kathmandu, Pharping, Patan, Dhulikhel, Namobuddha, Lumbini and Kapilvastu",
  similar: ["hindu-and-buddhist-pilgrim-tour", "hindu-pilgrim-tour", "lumbini-tour", "kathmandu-buddhist-and-hindu-pilgrimage-tour"],
  meta: {
    description: "Eight-day Buddhist pilgrimage in Nepal: Boudhanath, Swayambhunath, Pharping, Namobuddha, Lumbini and Kapilvastu, with flights, hotels and a guide.",
    keywords: ["Buddhist pilgrim tour Nepal", "Lumbini pilgrimage tour", "Buddhist circuit Nepal", "Namobuddha", "Kapilvastu Tilaurakot", "Nepal pilgrimage package"],
    tags: ["Pilgrimage", "Buddhist", "Lumbini", "Boudhanath", "Namobuddha"],
  },
});

const both = build({
  title: "Hindu and Buddhist Pilgrim Tour",
  region: PILGRIM_REGION,
  kind: "pilgrim",
  start: KATHMANDU,
  startEnd: "Kathmandu (Tribhuvan International Airport)",
  segs: [
    arriveKathmandu("aarti"),
    ktmSights,
    dakshinkaliPharpingPatan,
    manakamanaToPokhara,
    muktinathByAir,
    jomsomToPokhara("both"),
    pokharaToLumbini,
    lumbiniFull,
    kapilvastuToKathmandu,
    budhanilkanthaKopan,
    ktmDepart,
  ],
  difficulty: "moderate",
  overview: [
    "The <strong>Hindu and Buddhist Pilgrim Tour</strong> follows the two faiths that live side by side across Nepal, over eleven days. In the Kathmandu Valley you see them together at <strong>Pashupatinath</strong> and <strong>Boudhanath</strong>, Swayambhunath, the Kali temple of Dakshinkali beside the Buddhist caves of Pharping, and the temples and monasteries of Patan; on the way to Pokhara the cable car carries you up to <strong>Manakamana</strong>.",
    "From Pokhara you fly to Jomsom for <strong>Muktinath</strong>, at 3,800 m, holy to Hindus as a temple of Vishnu and to Buddhists as Chumig Gyatsa, then drive south through the hills to <strong>Lumbini</strong>, the birthplace of the Buddha, and <strong>Kapilvastu</strong>, before flying back to Kathmandu for Budhanilkantha and Kopan Monastery. A guide who knows both traditions travels with you throughout and can arrange pujas, and vegetarian food is available everywhere.",
  ],
  hero: "boudhaSunset",
  gallery: ["boudhaSunset", "riversideGhat", "mayaDevi", "muktinathView", "phewaDawn", "lumbiniPeacePagoda", "pagodaArch", "shrineMan", "burmesePagoda"],
  departure: "friday",
  route: "Kathmandu, Pharping, Patan, Manakamana, Pokhara, Muktinath, Lumbini and Kapilvastu",
  similar: ["hindu-pilgrim-tour", "buddhist-pilgrim-tour", "lumbini-tour", "kathmandu-buddhist-and-hindu-pilgrimage-tour"],
  meta: {
    description: "11-day Hindu and Buddhist pilgrimage in Nepal: Pashupatinath, Boudhanath, Manakamana, Muktinath, Lumbini and Kapilvastu, with flights and a guide.",
    keywords: ["Hindu and Buddhist pilgrim tour Nepal", "Muktinath and Lumbini tour", "Nepal pilgrimage package", "Pashupatinath Boudhanath tour", "Manakamana", "spiritual tour Nepal"],
    tags: ["Pilgrimage", "Hindu", "Buddhist", "Muktinath", "Lumbini"],
  },
});

export const PILGRIM_TOURS = [hindu, buddhist, both];
