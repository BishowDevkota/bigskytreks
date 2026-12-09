import { HELAMBU, LANGTANG, TAMANG } from "../langtang-treks/photos";
import { MANASLU, TSUM, type GalleryPhoto } from "../manaslu-treks/photos";
import * as X from "./legs";
import { arrival, departure, kathmanduTour, L, M, type Ctx, type Stage } from "./legs";
import { CAMPS } from "./places";

/**
 * The off-the-beaten-track treks: remote routes in the Langtang, Ganesh Himal,
 * Jugal and Manaslu ranges, most with camping or quiet village lodges. Every
 * trek starts with the airport pickup in Kathmandu and ends with the airport
 * drop. The overview, highlights and route-specific FAQs are written for each
 * trek; the rest of the page is derived from the stages in ./content.
 */

export type Faq = { question: string; answer: string };
export type Difficulty = "easy" | "moderate" | "challenging" | "difficult";
/** Which side of the region a trek belongs to: sets the permits, prices and group bands. */
export type Side = "langtang" | "ganesh" | "manaslu" | "tsum";

export type OffbeatTrek = {
  title: string;
  side: Side;
  difficulty: Difficulty;
  heroImage: string;
  /** Permits, as named in the inclusions. */
  permits: string[];
  /** Restricted-area permits need a registered agency, a guide and at least two trekkers. */
  restricted: boolean;
  /** Crampons, rope and glacier travel on the pass. */
  technical: boolean;
  stages: Stage[];
  overview: [string, string];
  highlights: [string, string][];
  /** Two questions about this route, shown after "Where does the trek start and finish?". */
  faqs: [Faq, Faq];
  hardest: Faq;
  /** The hardest part, for the difficulty section. */
  crux: string;
  gallery: GalleryPhoto[];
  /** Existing pages linked as similar treks after the other off-beat routes. */
  related: string[];
};

type Def = Omit<OffbeatTrek, "stages" | "restricted" | "technical"> & {
  start: string;
  brief: string;
  send: string;
  restrictedName?: string;
  technical?: boolean;
};

function trek(d: Def, build: (c: Ctx) => Stage[]): OffbeatTrek {
  const ctx = (camping: boolean): Ctx => ({
    start: d.start,
    crux: d.brief,
    restricted: d.restrictedName,
    camping,
    technical: d.technical,
    send: d.send,
  });
  const camping = build(ctx(false)).some((s) => s.stay && CAMPS.has(s.stay.name));
  const { start: _s, brief: _b, send: _send, restrictedName, technical, ...rest } = d;
  return { ...rest, restricted: !!restrictedName, technical: !!technical, stages: build(ctx(camping)) };
}

const begin = (c: Ctx, tour: boolean) => (tour ? [arrival(c, true), kathmanduTour(c)] : [arrival(c, false)]);

const LNP = ["Langtang National Park entry permit", "TIMS card"];
const MANASLU_PERMITS = ["Manaslu Restricted Area Permit", "Manaslu Conservation Area Permit (MCAP)"];
const MANASLU_CIRCUIT_PERMITS = [...MANASLU_PERMITS, "Annapurna Conservation Area Permit (ACAP)"];

/** Generic photos with captions that suit any Himalayan route. */
const H = HELAMBU;
const RUBY_PHOTOS = [TAMANG[0], TAMANG[1], TAMANG[2], TAMANG[5], H[1], H[0]];
const RUPINA_PHOTOS = [MANASLU.summit, MANASLU.muleBridge, MANASLU.stoneWalls, TSUM.snowPass, TSUM.snowFootprints, TSUM.autumn];
const CIRCUIT_PHOTOS = [MANASLU.larkeLa, MANASLU.summit, MANASLU.birendraLake, MANASLU.muleBridge, MANASLU.stoneWalls, MANASLU.monastery];

/** The walk up the Langtang Valley from Syabru Besi to a day on Kyanjin Ri. */
const UP_TO_KYANJIN = [L.driveToSyabruBesi, L.syabruBesiToLamaHotel, L.lamaHotelToLangtang, L.langtangToKyanjin, L.kyanjinRi];
const DOWN_FROM_KYANJIN = [L.kyanjinToLamaHotel, L.lamaHotelToSyabruBesi, L.driveFromSyabruBesi];
const RUBY_IN = [L.driveToSyabruBesi, L.syabruBesiToGatlang, X.GATLANG_TO_SOMDANG];
const UP_TO_PANCH_POKHARI = [X.DRIVE_TO_BHOTANG, X.BHOTANG_TO_NASIM_PATI, X.NASIM_PATI_TO_PANCH_POKHARI];
const UP_TO_LARKE_FROM_NAMRUNG = [M.namrungToLho, M.lhoToSamagaun, M.samagaunAcclimatisation, M.samagaunToSamdo, M.samdoToDharamsala, M.larkeLa, M.bhimtangToDharapani, M.driveFromDharapani];
const RUPINA_TO_NYAK = [X.DRIVE_TO_BARPAK, X.BARPAK_TO_LAPRAK, X.LAPRAK_TO_NAMBAI, X.NAMBAI_TO_FOREST_CAMP, X.FOREST_CAMP_TO_RUPINA_PHEDI, X.RUPINA_LA_CROSSING, X.NORTH_CAMP_TO_NYAK];

const SEND_RUBY = "This trek has taken you over the Pangsang La into Ruby Valley, through Tamang villages that few foreign visitors ever reach.";
const SEND_TILMAN = "This trek has taken you over one of the least-travelled glaciated passes in Nepal, between the Langtang Valley and the sacred lakes of Panch Pokhari.";

export const OFFBEAT_TREKS: OffbeatTrek[] = [
  // -------------------------------------------------------------------------
  // Ruby Valley, Paldor and the Ganesh Himal
  // -------------------------------------------------------------------------
  trek(
    {
      title: "Ruby Valley Trek",
      side: "ganesh",
      difficulty: "moderate",
      heroImage: TAMANG[2].id,
      permits: LNP,
      start: "Syabru Besi",
      brief: "the crossing of the <strong>Pangsang La (3,842 m)</strong>",
      send: SEND_RUBY,
      crux: "The hardest day is the crossing of the <strong>Pangsang La (3,842 m)</strong> from Somdang: a steady climb followed by a descent of almost 1,800 m to Tipling. The day before, from Gatlang over Khurpu Bhanjyang (3,719 m), is nearly as long.",
      overview: [
        "The <strong>Ruby Valley Trek</strong> crosses the hills between the Langtang range and the <strong>Ganesh Himal</strong> on a route that sees a small fraction of the trekkers on the neighbouring Langtang trails. From Syabru Besi you walk to the Tamang village of Gatlang, over Khurpu Bhanjyang to the high settlement of Somdang beneath Paldor Peak, and across the <strong>Pangsang La (3,842 m)</strong> — one of the finest viewpoints in central Nepal — into Ruby Valley, named for the precious stones once found in its hills.",
        "On the far side the trail winds down through Tipling, Sertung and Chalish, Tamang and Gurung villages of stone houses, terraced fields and gompas, where community lodges and homestays have opened only in recent years. It finishes at Jharlang for the drive back through Dhading. Airport transfers, two hotel nights in Kathmandu, six nights in teahouses and homestays, all meals on the trek, the permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Pangsang La (3,842 m)", "Cross a high ridge with the Ganesh Himal at arm's length and Langtang, Manaslu and Himalchuli along the skyline."],
        ["Somdang", "A night in the quiet high valley beneath Paldor Peak, reached over Khurpu Bhanjyang (3,719 m)."],
        ["Tamang Villages of Ruby Valley", "Tipling, Sertung and Chalish: stone houses, gompas, terraced fields and a welcome few trekkers have received."],
        ["Gatlang", "Begin in one of the largest traditional Tamang villages in Nepal, its slate-roofed houses packed onto a hillside."],
        ["Community Homestays", "Stay with Tamang and Gurung families and share their kitchen, on a trail where tourism is still new."],
      ],
      faqs: [
        {
          question: "Why is it called Ruby Valley?",
          answer: "The name comes from the precious stones — rubies and other gems — once found in the hills below the Ganesh Himal. Mining was never large-scale, and today the valley is better known for its Tamang and Gurung villages, its hot springs and the views from the Pangsang La. The name was adopted for trekking when community lodges opened along the route.",
        },
        {
          question: "What are the lodges like in Ruby Valley?",
          answer: "Simple and family-run. Gatlang, Somdang and Tipling have small lodges; in Sertung, Chalish and Jharlang you may stay in community homestays, sharing the family's kitchen and meals. Rooms are basic, with blankets and shared toilets, and hot showers are often a bucket of hot water. Bring a warm sleeping bag for Somdang.",
        },
      ],
      hardest: {
        question: "How hard is the Ruby Valley Trek?",
        answer: "It is a moderate trek with two big days: Gatlang to Somdang over Khurpu Bhanjyang (3,719 m), and Somdang over the Pangsang La (3,842 m) to Tipling, which ends with a long descent of almost 1,800 m. The rest of the walking is five or six hours a day through villages. If you are fit and used to hill walking, you will enjoy it.",
      },
      gallery: RUBY_PHOTOS,
      related: ["tamang-heritage-trail-trek-10-days", "langtang-valley-trek-10-days"],
    },
    (c) => [...begin(c, false), ...RUBY_IN, X.SOMDANG_TO_TIPLING, X.TIPLING_TO_CHALISH, X.CHALISH_TO_JHARLANG, X.DRIVE_FROM_JHARLANG, departure(c)],
  ),

  trek(
    {
      title: "Ganesh Himal Base Camp Trek",
      side: "ganesh",
      difficulty: "moderate",
      heroImage: TAMANG[1].id,
      permits: ["TIMS card", "Local rural municipality entry fees"],
      start: "Jharlang",
      brief: "the camping days to the base camp at <strong>Nojet Kharka (3,690 m)</strong>",
      send: "This trek has taken you to the foot of the Ganesh Himal, through villages and forests that very few trekkers see.",
      crux: "The hardest days are the climbs from Chalish to Hindung and on through the forest to Thulo Dhunga, gaining some 1,650 m over two days on narrow herders' paths, and the long walk back down to Jharlang.",
      overview: [
        "The <strong>Ganesh Himal Base Camp Trek</strong> takes you to the foot of the Ganesh Himal, the range named for the elephant-headed god, from the quiet hills of Dhading to the west of Kathmandu. From the road at Jharlang you walk north through the Tamang and Gurung villages of Ruby Valley to Chalish and Hindung, then leave the villages to camp in the forest at Thulo Dhunga and on the pasture of <strong>Nojet Kharka (3,690 m)</strong>, the base camp beneath Pabil (Ganesh IV, 7,104 m) and its glaciers.",
        "A full day at base camp gives time to climb the moraine toward the glaciers and the lakes of Kalo Kunda and Seto Kunda before the walk back down to Jharlang. It is a short, genuinely remote trek within a day's drive of the capital. Airport transfers, two hotel nights in Kathmandu, five village nights, three nights camping with a full crew, all meals on the trek, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Ganesh Himal Base Camp", "Camp on the pasture of Nojet Kharka (3,690 m), directly beneath the glaciers of Pabil (Ganesh IV, 7,104 m)."],
        ["Kalo Kunda and Seto Kunda", "Climb the moraine above base camp toward the black and white lakes below the ice."],
        ["The Hindung Forest", "Walk a herders' trail through oak, rhododendron and fir forest, in full flower in spring."],
        ["Ruby Valley Villages", "Chalish, Hindung and Jharlang: Tamang and Gurung villages where tourism has only just begun."],
        ["A Short, Remote Trek", "Reach a Himalayan base camp with no other groups in sight, a day's drive from Kathmandu."],
      ],
      faqs: [
        {
          question: "Is this a camping trek?",
          answer: "Partly. The nights at Jharlang, Chalish and Hindung are in small lodges or village homestays. Above Hindung there are no lodges, so for three nights — at Thulo Dhunga and two at Nojet Kharka — you camp, with a cook, kitchen staff and porters carrying tents, food and fuel. Tents, mattresses and meals are included; bring your own warm sleeping bag.",
        },
        {
          question: "Can we see the Ganesh Himal from the base camp?",
          answer: "Yes. Nojet Kharka faces the south side of the range, with Pabil (Ganesh IV) and its glaciers directly above, and the hike up the moraine on the exploration day brings you closer still. Clouds tend to build by late morning, so the best views are at sunrise and in the early part of the day.",
        },
      ],
      hardest: {
        question: "How hard is the Ganesh Himal Base Camp Trek?",
        answer: "It is a moderate trek with no high pass — base camp is at 3,690 m — but the trails above Chalish are narrow herders' paths, steep in places, and there is a lot of up and down. You should be fit and comfortable walking six or seven hours on consecutive days, and happy with simple camping for three nights.",
      },
      gallery: RUBY_PHOTOS,
      related: ["tamang-heritage-trail-trek-10-days"],
    },
    (c) => [
      ...begin(c, false),
      X.DRIVE_TO_JHARLANG,
      X.JHARLANG_TO_CHALISH,
      X.CHALISH_TO_HINDUNG,
      X.HINDUNG_TO_THULO_DHUNGA,
      X.THULO_DHUNGA_TO_NOJET,
      X.NOJET_EXPLORATION,
      X.NOJET_TO_HINDUNG,
      X.HINDUNG_TO_JHARLANG,
      X.DRIVE_FROM_JHARLANG,
      departure(c),
    ],
  ),

  trek(
    {
      title: "Paldor Peak Base Camp Trek",
      side: "ganesh",
      difficulty: "challenging",
      heroImage: H[1].id,
      permits: LNP,
      start: "Syabru Besi",
      brief: "the camping days at <strong>Paldor Base Camp (4,480 m)</strong>",
      send: "This trek has taken you to the foot of Paldor Peak and over the Pangsang La into Ruby Valley, through some of the quietest country near Kathmandu.",
      crux: "The hardest part is the climb from Somdang to <strong>Paldor Base Camp (4,480 m)</strong>, gaining more than 1,200 m, and the hike above camp to Paldor High Camp (4,750 m) over boulders and scree. The crossing of the Pangsang La to Tipling, with its long descent, follows.",
      overview: [
        "The <strong>Paldor Peak Base Camp Trek</strong> walks into the high country at the eastern end of the Ganesh Himal, where <strong>Paldor Peak (5,896 m)</strong> rises above the high valley of Somdang. From Syabru Besi you walk through the Tamang village of Gatlang and over Khurpu Bhanjyang to Somdang, spend a day acclimatising, and camp for two nights at <strong>Paldor Base Camp (4,480 m)</strong>, with a hike to the climbers' high camp at 4,750 m.",
        "Instead of returning the same way, the route crosses the <strong>Pangsang La (3,842 m)</strong> into Ruby Valley and finishes through the villages of Tipling, Sertung and Chalish to the road at Jharlang. Airport transfers, two hotel nights in Kathmandu, eight teahouse and homestay nights, two nights camping with a full crew, all meals on the trek, the permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Paldor Base Camp (4,480 m)", "Camp in a high, empty valley beneath the glaciers of Paldor Peak (5,896 m)."],
        ["Paldor High Camp (4,750 m)", "Climb to the site climbing teams use before the summit, with the Ganesh Himal and Langtang range all around."],
        ["Pangsang La (3,842 m)", "Cross into Ruby Valley over one of the finest viewpoints in central Nepal."],
        ["Somdang", "Spend two nights in a quiet high valley settlement, with a day to acclimatise on the slopes above."],
        ["Tamang Villages", "Begin in Gatlang and finish through Tipling, Sertung and Chalish, far from the main trekking routes."],
      ],
      faqs: [
        {
          question: "Do we climb Paldor Peak?",
          answer: "No — this is a trek to its base camp and high camp. Paldor Peak (5,896 m) is a climbing peak that needs a climbing permit, technical skills and equipment. If you would like to attempt the summit, we can arrange a climbing itinerary with extra days, a climbing guide and the permit; ask us before booking.",
        },
        {
          question: "Why is there an acclimatisation day at Somdang?",
          answer: "Because the climb from Somdang (3,270 m) to Paldor Base Camp (4,480 m) gains more than 1,200 m in one day. A day at Somdang, with a hike high above the valley, lets your body adjust first, and makes the nights at base camp much more comfortable.",
        },
      ],
      hardest: {
        question: "How hard is the Paldor Peak Base Camp Trek?",
        answer: "It is a challenging trek, mainly because of the altitude and the camping: two nights at 4,480 m and a hike to 4,750 m on rough ground, with no lodges above Somdang. The passes on either side — Khurpu Bhanjyang and the Pangsang La — make for long days. You should be fit and ideally have trekked above 4,000 m before.",
      },
      gallery: RUBY_PHOTOS,
      related: ["tamang-heritage-trail-trek-11-days"],
    },
    (c) => [
      ...begin(c, false),
      ...RUBY_IN,
      X.SOMDANG_ACCLIMATISATION,
      X.SOMDANG_TO_PALDOR_BC,
      X.PALDOR_HIGH_CAMP_DAY,
      X.PALDOR_BC_TO_SOMDANG,
      X.SOMDANG_TO_TIPLING,
      X.TIPLING_TO_CHALISH,
      X.CHALISH_TO_JHARLANG,
      X.DRIVE_FROM_JHARLANG,
      departure(c),
    ],
  ),

  trek(
    {
      title: "Ganesh Himal and Ruby Valley Trek",
      side: "ganesh",
      difficulty: "moderate",
      heroImage: TAMANG[0].id,
      permits: LNP,
      start: "Syabru Besi",
      brief: "the crossing of the <strong>Pangsang La (3,842 m)</strong> and the camping days at the Ganesh Himal base camp",
      send: "This trek has taken you across Ruby Valley and up to the foot of the Ganesh Himal, through villages and forests few trekkers ever see.",
      crux: "The hardest days are the crossing of the <strong>Pangsang La (3,842 m)</strong> from Somdang, with its long descent to Tipling, and the climb from Hindung through the forest to the base camp at <strong>Nojet Kharka (3,690 m)</strong>.",
      overview: [
        "The <strong>Ganesh Himal and Ruby Valley Trek</strong> combines the full Ruby Valley crossing with the base camp of the <strong>Ganesh Himal</strong>. From Syabru Besi you walk through Gatlang and over Khurpu Bhanjyang to Somdang, cross the <strong>Pangsang La (3,842 m)</strong> into Ruby Valley, and walk through Tipling and Sertung to Chalish.",
        "From Chalish the route turns north to Hindung and leaves the villages to camp in the forest at Thulo Dhunga and on the pasture of <strong>Nojet Kharka (3,690 m)</strong>, the base camp beneath Pabil (Ganesh IV, 7,104 m), with a day to climb toward its glaciers and lakes, before the walk out to Jharlang. Airport transfers, two hotel nights in Kathmandu, eight teahouse and homestay nights, three nights camping with a full crew, all meals on the trek, the permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Pangsang La (3,842 m)", "Cross into Ruby Valley with the Ganesh Himal at arm's length and Langtang, Manaslu and Himalchuli on the skyline."],
        ["Ganesh Himal Base Camp", "Camp for two nights at Nojet Kharka (3,690 m), beneath the glaciers of Pabil (Ganesh IV, 7,104 m)."],
        ["Kalo Kunda and Seto Kunda", "Climb the moraine above base camp toward the black and white lakes below the ice."],
        ["Tamang Villages of Ruby Valley", "Gatlang, Tipling, Sertung, Chalish and Hindung: stone houses, gompas and terraced fields."],
        ["Somdang", "A night in the high valley beneath Paldor Peak, reached over Khurpu Bhanjyang (3,719 m)."],
      ],
      faqs: [
        {
          question: "How is this different from the Ganesh Himal Base Camp Trek?",
          answer: "Both go to the base camp at Nojet Kharka. The Ganesh Himal Base Camp Trek drives to Jharlang and walks in and out the same way, in eleven days. This trek walks in from Syabru Besi across the whole of Ruby Valley — Gatlang, Somdang, the Pangsang La, Tipling and Sertung — so you see far more of the region, in fourteen days.",
        },
        {
          question: "What are the lodges and camps like?",
          answer: "Gatlang, Somdang and Tipling have small family lodges; in Sertung, Chalish, Hindung and Jharlang you may stay in community homestays. Above Hindung there are no lodges, so for three nights you camp, with a cook, kitchen staff and porters carrying tents, food and fuel. Bring a warm sleeping bag.",
        },
      ],
      hardest: {
        question: "How hard is the Ganesh Himal and Ruby Valley Trek?",
        answer: "It is a moderate trek, but a long one: eleven walking days with two passes of over 3,700 m and a lot of up and down, and three nights camping. No day goes above 4,000 m, so the challenge is stamina rather than altitude. You should be fit and comfortable walking six or seven hours on consecutive days.",
      },
      gallery: RUBY_PHOTOS,
      related: ["tamang-heritage-trail-trek-13-days"],
    },
    (c) => [
      ...begin(c, false),
      ...RUBY_IN,
      X.SOMDANG_TO_TIPLING,
      X.TIPLING_TO_CHALISH,
      X.CHALISH_TO_HINDUNG,
      X.HINDUNG_TO_THULO_DHUNGA,
      X.THULO_DHUNGA_TO_NOJET,
      X.NOJET_EXPLORATION,
      X.NOJET_TO_HINDUNG,
      X.HINDUNG_TO_JHARLANG,
      X.DRIVE_FROM_JHARLANG,
      departure(c),
    ],
  ),

  // -------------------------------------------------------------------------
  // The Langtang Valley, beyond Kyanjin
  // -------------------------------------------------------------------------
  trek(
    {
      title: "Langtang Hidden Valley Trek",
      side: "langtang",
      difficulty: "moderate",
      heroImage: LANGTANG[2].id,
      permits: LNP,
      start: "Syabru Besi",
      brief: "the nights camping at <strong>Langshisa Kharka (4,160 m)</strong> and the climb of <strong>Tserko Ri (4,984 m)</strong>",
      send: "This trek has taken you beyond the end of the Langtang Valley trail into its hidden upper valley, to the glaciers below the Tibetan border.",
      crux: "The hardest days are the climbs of <strong>Kyanjin Ri (4,773 m)</strong> and <strong>Tserko Ri (4,984 m)</strong>, and the exploration day on the rough, unmarked moraine of the Langtang Glacier above Langshisa Kharka.",
      overview: [
        "Tibetan Buddhist texts describe the Langtang Valley as a <em>beyul</em>, a sacred hidden valley, and the <strong>Langtang Hidden Valley Trek</strong> goes looking for the part of it most trekkers never reach. After the classic walk up the valley through Lama Hotel and Langtang Village to <strong>Kyanjin Gompa (3,870 m)</strong> and a climb of Kyanjin Ri, you leave the lodges behind and camp for two nights at <strong>Langshisa Kharka (4,160 m)</strong>, at the end of the trail beneath Langshisa Ri and the <strong>Langtang Glacier</strong>.",
        "A full day there takes you onto the moraine of the glacier, toward the country H. W. Tilman explored in 1949, before you return to Kyanjin for the climb of <strong>Tserko Ri (4,984 m)</strong>, the highest viewpoint in the valley. Airport transfers, two hotel nights in Kathmandu, nine teahouse nights, two nights camping with a crew, all meals on the trek, the permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Langshisa Kharka (4,160 m)", "Camp at the end of the Langtang Valley trail, beneath Langshisa Ri, where almost nobody stays."],
        ["The Langtang Glacier", "Walk onto the moraine of one of the longest glaciers in Nepal, curving away toward the Tibetan border."],
        ["Tserko Ri (4,984 m)", "Climb the highest viewpoint in the valley, ringed by Langtang Lirung, Yala Peak and Dorje Lakpa."],
        ["Kyanjin Ri (4,773 m)", "Look straight across at Langtang Lirung (7,227 m) and its glaciers from the peak behind Kyanjin Gompa."],
        ["Langtang Village and Kyanjin Gompa", "The rebuilt village of the upper valley, the monastery and the yak-cheese factory at the head of the valley."],
      ],
      faqs: [
        {
          question: "What is the 'hidden valley'?",
          answer: "In Tibetan Buddhist tradition a beyul is a hidden valley set aside as a place of refuge and practice, and old texts describe Langtang as one. This trek takes the name for the upper valley beyond Kyanjin Gompa — the yak pastures of Langshisa Kharka and the Langtang Glacier — which most trekkers never see because there are no lodges there.",
        },
        {
          question: "Do we need to camp?",
          answer: "For two nights only, at Langshisa Kharka. Every other night is in a teahouse. A small camping crew travels with the group for those nights, carrying tents, mattresses, a kitchen and food; tents and meals are included, and you bring your own warm sleeping bag.",
        },
      ],
      hardest: {
        question: "How hard is the Langtang Hidden Valley Trek?",
        answer: "It is a moderate trek on good trails as far as Kyanjin Gompa. Beyond it the walking to Langshisa is gentle, but the exploration day on the glacier moraine is rough and unmarked, and Tserko Ri (4,984 m) is a long, steep day of around eight hours. You should be fit, and ideally have walked above 4,000 m before.",
      },
      gallery: LANGTANG,
      related: ["langtang-valley-trek-11-days", "langtang-ganja-la-pass-trek-16-days"],
    },
    (c) => [
      ...begin(c, false),
      ...UP_TO_KYANJIN,
      X.KYANJIN_TO_LANGSHISA,
      X.LANGSHISA_EXPLORATION,
      X.LANGSHISA_TO_KYANJIN,
      L.tserkoRi,
      ...DOWN_FROM_KYANJIN,
      departure(c),
    ],
  ),

  trek(
    {
      title: "Langtang Valley and Yala Peak Base Camp Trek",
      side: "langtang",
      difficulty: "moderate",
      heroImage: LANGTANG[1].id,
      permits: LNP,
      start: "Syabru Besi",
      brief: "the night camping at <strong>Yala Peak Base Camp (4,760 m)</strong>",
      send: "This trek has taken you up the Langtang Valley and on to a high camp beneath Yala Peak, face to face with Langtang Lirung.",
      crux: "The hardest day is the climb from Kyanjin Gompa to <strong>Yala Peak Base Camp (4,760 m)</strong>, gaining almost 900 m over grass and moraine, followed by a very cold night in tents.",
      overview: [
        "The <strong>Langtang Valley and Yala Peak Base Camp Trek</strong> follows the classic route up the Langtang Valley and then climbs higher than most trekkers go. From Syabru Besi you walk through the forest of the Langtang Khola to Lama Hotel, the rebuilt Langtang Village and <strong>Kyanjin Gompa (3,870 m)</strong>, with a day to climb <strong>Kyanjin Ri (4,773 m)</strong> and acclimatise.",
        "From Kyanjin you leave the lodges for a night at <strong>Yala Peak Base Camp (4,760 m)</strong>, a high meadow below Yala Peak used by climbing teams, with sunset and sunrise over Langtang Lirung and the glaciers of the upper valley, before walking back down to Syabru Besi. Airport transfers, two hotel nights in Kathmandu, eight teahouse nights, a night camping with a crew, all meals on the trek, the permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Yala Peak Base Camp (4,760 m)", "Camp on a high meadow beneath Yala Peak, with Langtang Lirung across the valley at sunset and sunrise."],
        ["Kyanjin Ri (4,773 m)", "Climb the peak behind Kyanjin Gompa for a close-up view of Langtang Lirung (7,227 m) and its glaciers."],
        ["Yala Kharka", "Walk through the summer yak pastures above Kyanjin, where herders bring their animals in summer."],
        ["Langtang Village", "Walk through the rebuilt Tamang village of the upper valley, past the memorial to those lost in the 2015 earthquake."],
        ["Kyanjin Gompa", "Visit the monastery and the yak-cheese factory at the head of the valley."],
      ],
      faqs: [
        {
          question: "Do we climb Yala Peak?",
          answer: "No — this is a trek to its base camp. Yala Peak (5,520 m) is a trekking peak that needs a climbing permit, a climbing guide and equipment such as crampons and a harness. If you would like to try for the summit, we can add a summit day, the permit and the kit; ask us before booking.",
        },
        {
          question: "Is there a lodge at Yala Peak Base Camp?",
          answer: "No, it is a camping night. A small crew carries tents, mattresses, a kitchen and food up from Kyanjin and cooks for the group. Every other night of the trek is in a teahouse. Tents and meals are included; bring a sleeping bag rated to -10°C or colder for base camp.",
        },
      ],
      hardest: {
        question: "How hard is the Yala Peak Base Camp Trek?",
        answer: "It is a moderate trek with one high night. The days up the valley are five to six hours on good trails, and you climb Kyanjin Ri (4,773 m) before going higher. The climb to base camp gains almost 900 m and the night at 4,760 m is very cold, so you should be fit and comfortable at altitude; your guide checks everyone's oxygen saturation every evening.",
      },
      gallery: LANGTANG,
      related: ["langtang-valley-trek-10-days", "langtang-valley-trek-11-days"],
    },
    (c) => [...begin(c, false), ...UP_TO_KYANJIN, X.KYANJIN_TO_YALA_BC, X.YALA_BC_TO_KYANJIN, ...DOWN_FROM_KYANJIN, departure(c)],
  ),

  trek(
    {
      title: "Ganja La Pass Trek",
      side: "langtang",
      difficulty: "challenging",
      heroImage: H[4].id,
      permits: LNP,
      start: "Syabru Besi",
      brief: "the camping days and the crossing of the <strong>Ganja La (5,122 m)</strong>",
      send: "This trek has taken you up the Langtang Valley and over the Ganja La into Helambu, one of the highest and quietest crossings near Kathmandu.",
      crux: "The crux is the <strong>Ganja La (5,122 m)</strong>: a pre-dawn start from the camp at Ngegang, around nine hours over moraine, scree and often snow, with a steep and sometimes icy final section and a steep descent, followed by two more days on an uninhabited ridge.",
      overview: [
        "The <strong>Ganja La Pass Trek</strong> is the most direct way over one of the highest passes near Kathmandu. You walk up the Langtang Valley through Lama Hotel and Langtang Village to <strong>Kyanjin Gompa (3,870 m)</strong>, acclimatise with a climb of <strong>Kyanjin Ri (4,773 m)</strong>, then leave the teahouses and camp for three nights to cross the <strong>Ganja La (5,122 m)</strong>, with Naya Kanga rising beside the pass.",
        "On the far side the route follows a long, uninhabited ridge south past the sacred summit of Ama Yangri to the Hyolmo village of Tarkeghyang in Helambu, for the drive back to Kathmandu. At twelve days it is the shortest of our Ganja La itineraries, for fit, experienced trekkers. Airport transfers, two hotel nights in Kathmandu, six teahouse nights, three nights camping with a full crew, all meals on the trek, the permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Ganja La Pass (5,122 m)", "Cross from the Langtang Valley into Helambu over one of the highest passes near Kathmandu, with Naya Kanga beside you."],
        ["Wild Camping", "Three nights in tents with a full crew on an uninhabited high route, far from the teahouse trails."],
        ["Kyanjin Ri (4,773 m)", "Acclimatise on the peak behind Kyanjin Gompa, face to face with Langtang Lirung (7,227 m)."],
        ["The Dukpu Ridge", "Walk the empty ridge south of the pass, with the Jugal Himal and Dorje Lakpa to the east."],
        ["Tarkeghyang", "Finish in the largest Hyolmo village of Helambu, built around its old monastery."],
      ],
      faqs: [
        {
          question: "How is this different from the Langtang Ganja La Pass Trek?",
          answer: "It crosses the same pass by the same route. This version is the shortest, at twelve days, with one acclimatisation day at Kyanjin Gompa for the climb of Kyanjin Ri. Our 14, 15 and 16-day Langtang Ganja La Pass Treks add a Kathmandu sightseeing day, a second acclimatisation day for Tserko Ri (4,984 m), and options to walk out through Sermathang or visit Langshisa Kharka.",
        },
        {
          question: "Is one acclimatisation day enough?",
          answer: "For fit trekkers who have been above 4,000 m before, usually yes: you sleep at Kyanjin Gompa (3,870 m) for two nights and climb Kyanjin Ri (4,773 m), then camp at Ngegang (4,000 m) before the pass. Your guide checks everyone's oxygen saturation every evening, and if anyone needs it the group takes an extra day. If you would like more margin, choose one of the longer versions.",
        },
      ],
      hardest: {
        question: "How hard is the Ganja La?",
        answer: "It is the hardest pass near Kathmandu. From the camp at Ngegang you climb over moraine, scree and often snow to 5,122 m, and the last section is steep and can be icy; your guide decides on the day whether to fix a rope, and you wear microspikes or crampons in snow. The descent on the far side is steep and loose. Your guide will wait out bad weather rather than cross in it.",
      },
      gallery: [...LANGTANG.slice(0, 4), H[4], H[5]],
      related: ["langtang-ganja-la-pass-trek-14-days", "langtang-ganja-la-pass-trek-16-days"],
    },
    (c) => [...begin(c, false), ...UP_TO_KYANJIN, L.kyanjinToNgegang, L.ganjaLa, L.keldangToDukpu, L.dukpuToTarkeghyang, L.driveFromTarkeghyang, departure(c)],
  ),

  // -------------------------------------------------------------------------
  // Tilman's Pass, Panch Pokhari and the Jugal Himal
  // -------------------------------------------------------------------------
  trek(
    {
      title: "Tilman Pass Trek",
      side: "langtang",
      difficulty: "difficult",
      heroImage: H[5].id,
      permits: LNP,
      technical: true,
      start: "Bhotang",
      brief: "the glacier crossing of <strong>Tilman Pass (5,320 m)</strong>",
      send: SEND_TILMAN,
      crux: "The crux is <strong>Tilman Pass (5,320 m)</strong>: a pre-dawn start from Jugal Himal Base Camp, around nine hours on steep, loose ground, snow and glacier, roped together and wearing crampons, with a fixed rope on the steepest section and a crevassed glacier on the Langtang side.",
      overview: [
        "The <strong>Tilman Pass Trek</strong> crosses one of the least-travelled passes in Nepal, a glaciated saddle at 5,320 m named for <strong>H. W. Tilman</strong>, the British mountaineer who explored the Langtang Valley in 1949. This itinerary approaches from the south: from the road at Bhotang you climb the long ridge to Nasim Pati and the five sacred lakes of <strong>Panch Pokhari (4,100 m)</strong>, spend a day there, and camp below the Jugal Himal, with a day to climb to the frozen lake of Dudh Pokhari (4,970 m) beneath the pass.",
        "The crossing itself is mountaineering-adjacent: crampons, rope and glacier travel, then a descent across the Langshisa Glacier to the head of the Langtang Valley. From there the trail leads down past Kyanjin Gompa and Lama Hotel to Syabru Besi. Airport transfers, two hotel nights in Kathmandu, seven lodge nights, three nights camping with a full crew, technical equipment, all meals on the trek, the permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Tilman Pass (5,320 m)", "Cross the glaciated saddle named for the mountaineer who explored Langtang in 1949, one of the least-travelled passes in Nepal."],
        ["Panch Pokhari (4,100 m)", "Spend two nights by five sacred glacial lakes, a Hindu pilgrimage site below the Jugal Himal."],
        ["The Jugal Himal", "Camp beneath Dorje Lakpa (6,966 m) and climb to the frozen lake of Dudh Pokhari (4,970 m)."],
        ["The Langshisa Glacier", "Descend across the ice into the head of the Langtang Valley, where the trail begins again."],
        ["The Langtang Valley", "Walk out past Kyanjin Gompa and Langtang Village beneath Langtang Lirung (7,227 m)."],
      ],
      faqs: [
        {
          question: "Do I need technical climbing skills?",
          answer: "You need to be comfortable in crampons, on a rope and on a fixed line. The pass is not a climb, but the ground on either side is steep enough that a slip matters, and the glacier on the Langtang side is crevassed. Your guide runs a session on the equipment before the crossing, but previous experience above 5,000 m and on snow is required. Crampons, harness, helmet and rope are supplied.",
        },
        {
          question: "Why cross from Panch Pokhari to Langtang?",
          answer: "This direction gives a good acclimatisation profile — two nights at Panch Pokhari (4,100 m) and two at Jugal Himal Base Camp (4,660 m), with a hike to 4,970 m, before the pass — and finishes on the easy trail down the Langtang Valley. Our Langtang and Tilman Pass Trek crosses the other way, starting with the Langtang Valley and finishing at Panch Pokhari.",
        },
      ],
      hardest: {
        question: "How hard is Tilman Pass?",
        answer: "It is the hardest crossing we offer without a climbing permit. Expect a nine-hour day on steep, loose ground, snow and glacier, roped together in crampons, with a fixed rope on the steepest section. You must be fit, have trekked above 5,000 m before, and accept that your guide may turn the group round if conditions are not safe — that decision is final.",
      },
      gallery: [H[0], H[1], H[4], H[5], LANGTANG[2], LANGTANG[1]],
      related: ["langtang-valley-trek-11-days", "langtang-ganja-la-pass-trek-16-days"],
    },
    (c) => [
      ...begin(c, false),
      ...UP_TO_PANCH_POKHARI,
      X.PANCH_POKHARI_EXPLORATION,
      X.PANCH_POKHARI_TO_JUGAL_BC,
      X.JUGAL_EXPLORATION,
      X.TILMAN_SOUTH_TO_NORTH,
      X.MORAINE_TO_KYANJIN,
      ...DOWN_FROM_KYANJIN,
      departure(c),
    ],
  ),

  trek(
    {
      title: "Langtang and Tilman Pass Trek",
      side: "langtang",
      difficulty: "difficult",
      heroImage: LANGTANG[4].id,
      permits: LNP,
      technical: true,
      start: "Syabru Besi",
      brief: "the glacier crossing of <strong>Tilman Pass (5,320 m)</strong>",
      send: SEND_TILMAN,
      crux: "The crux is <strong>Tilman Pass (5,320 m)</strong>: a pre-dawn start from Moraine Camp, four to five hours up the crevassed Langshisa Glacier roped together in crampons, a fixed rope on the steep final section, and a steep, loose descent to Jugal Himal Base Camp — around nine hours in all.",
      overview: [
        "The <strong>Langtang and Tilman Pass Trek</strong> follows the classic Langtang Valley to its very end and then keeps going. From Syabru Besi you walk through Lama Hotel and Langtang Village to <strong>Kyanjin Gompa (3,870 m)</strong>, acclimatise on <strong>Kyanjin Ri (4,773 m)</strong> and <strong>Tserko Ri (4,984 m)</strong>, and camp at Langshisa Kharka and on the moraine of the Langshisa Glacier before crossing <strong>Tilman Pass (5,320 m)</strong>, the glaciated saddle named for H. W. Tilman, who explored the valley in 1949.",
        "On the far side you descend into the empty country beneath the Jugal Himal and Dorje Lakpa (6,966 m) to the five sacred lakes of <strong>Panch Pokhari (4,100 m)</strong>, then down the long ridge through Nasim Pati to the road at Bhotang. Airport transfers, two hotel nights in Kathmandu, eight lodge nights, three nights camping with a full crew, technical equipment, all meals on the trek, the permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Tilman Pass (5,320 m)", "Cross the glaciated saddle at the head of the Langtang Valley, roped together on the ice."],
        ["Tserko Ri (4,984 m)", "Acclimatise on the highest viewpoint in the Langtang Valley before going higher."],
        ["Langshisa Kharka and the Glacier", "Camp at the end of the trail where the valley turns to moraine and ice."],
        ["Panch Pokhari (4,100 m)", "Descend to five sacred glacial lakes below the Jugal Himal, a pilgrimage site for thousands each August."],
        ["The Langtang Valley", "Walk up through the forest, the rebuilt Langtang Village and Kyanjin Gompa beneath Langtang Lirung (7,227 m)."],
      ],
      faqs: [
        {
          question: "Do I need technical climbing skills?",
          answer: "You need to be comfortable in crampons, on a rope and on a fixed line. The Langshisa Glacier is crevassed and the final section to the pass is steep snow and ice. Your guide runs a session on the equipment at Kyanjin Gompa, but previous experience above 5,000 m and on snow is required. Crampons, harness, helmet and rope are supplied.",
        },
        {
          question: "How is this different from the Tilman Pass Trek?",
          answer: "It crosses the same pass in the opposite direction. This trek starts with the Langtang Valley and two acclimatisation climbs, Kyanjin Ri and Tserko Ri, then crosses from north to south and finishes at Panch Pokhari and Bhotang. The Tilman Pass Trek starts at Panch Pokhari, crosses from south to north and finishes down the Langtang Valley.",
        },
      ],
      hardest: {
        question: "How hard is Tilman Pass?",
        answer: "It is the hardest crossing we offer without a climbing permit. Expect a nine-hour day on glacier, snow and loose ground, roped together in crampons, with a fixed rope on the steepest section. You must be fit, have trekked above 5,000 m before, and accept that your guide may turn the group round if conditions are not safe — that decision is final.",
      },
      gallery: [LANGTANG[0], LANGTANG[1], LANGTANG[2], LANGTANG[4], H[4], H[5]],
      related: ["langtang-valley-trek-11-days", "langtang-ganja-la-pass-trek-14-days"],
    },
    (c) => [
      ...begin(c, false),
      ...UP_TO_KYANJIN,
      L.tserkoRi,
      X.KYANJIN_TO_LANGSHISA,
      X.LANGSHISA_TO_MORAINE,
      X.TILMAN_NORTH_TO_SOUTH,
      X.JUGAL_BC_TO_PANCH_POKHARI,
      X.PANCH_POKHARI_TO_BHOTANG,
      X.DRIVE_FROM_BHOTANG,
      departure(c),
    ],
  ),

  trek(
    {
      title: "Panch Pokhari Trek",
      side: "langtang",
      difficulty: "moderate",
      heroImage: H[0].id,
      permits: LNP,
      start: "Bhotang",
      brief: "the long climb from Bhotang to <strong>Nasim Pati (3,700 m)</strong>",
      send: "This trek has taken you to the five sacred lakes of Panch Pokhari beneath the Jugal Himal, a pilgrimage route that very few foreign trekkers walk.",
      crux: "The hardest day is the climb from Bhotang to <strong>Nasim Pati (3,700 m)</strong>, gaining almost 1,900 m in around eight hours, and the long descent of more than 2,200 m on the way back.",
      overview: [
        "The <strong>Panch Pokhari Trek</strong> climbs to five sacred glacial lakes at <strong>4,100 m</strong> beneath the <strong>Jugal Himal</strong>, on a pilgrim route that thousands of Nepalis walk and almost no foreign trekkers do. From the road at Bhotang in Sindhupalchok you climb a long forested ridge of oak, rhododendron and fir to the pilgrim lodge at <strong>Nasim Pati (3,700 m)</strong>, and on along the crest to the lakes.",
        "<strong>Panch Pokhari</strong> — 'five lakes' — is sacred to Hindus as a dwelling place of Shiva, and for a few days each August it fills with pilgrims for Janai Purnima. For the rest of the year it is quiet, with Dorje Lakpa and the Jugal peaks along the skyline. A full day there gives time to climb the ridge above the lakes before the walk back down to Bhotang. Airport transfers, two hotel nights in Kathmandu, five lodge nights, all meals on the trek, the permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Five Sacred Lakes at 4,100 m", "Spend two nights by the lakes of Panch Pokhari, a Hindu pilgrimage site with a temple of Shiva."],
        ["The Jugal Himal Skyline", "Dorje Lakpa (6,966 m), Madiya and the peaks along the Tibetan border, one of the least-photographed ranges in Nepal."],
        ["Nasim Pati (3,700 m)", "A pilgrim lodge on the open ridge, with the Jugal Himal across the valley at sunset."],
        ["Rhododendron Ridge Forest", "Climb through oak, rhododendron and fir forest, in full flower in spring."],
        ["A Quiet Pilgrim Route", "Walk where Nepali pilgrims walk, a day's drive from Kathmandu, with no restricted-area paperwork."],
      ],
      faqs: [
        {
          question: "What is Janai Purnima, and should I plan around it?",
          answer: "It is the full-moon festival of August, when Hindu men renew the sacred thread and thousands of pilgrims walk to Panch Pokhari to bathe in the lakes. It is a remarkable thing to see, but it falls in the monsoon and the lodges are packed, so most trekkers come in spring or autumn instead. Tell us if you would like to time your trek for the festival.",
        },
        {
          question: "Are there lodges at Panch Pokhari?",
          answer: "Yes. Pilgrim lodges have opened at Nasim Pati and beside the lakes in recent years, so this itinerary needs no camping. They are simple — dormitory or twin rooms, blankets and a shared kitchen — and very cold at night, so bring a sleeping bag rated to -10°C. In the pilgrimage season they fill up quickly.",
        },
      ],
      hardest: {
        question: "How hard is the Panch Pokhari Trek?",
        answer: "It is a moderate trek with two big days: the climb of almost 1,900 m from Bhotang to Nasim Pati, and the descent of more than 2,200 m on the way back. The lakes are at 4,100 m, so walk slowly on the way up and drink plenty; your guide checks everyone's oxygen saturation every evening. Six weeks of hill walking is good preparation.",
      },
      gallery: H,
      related: ["helambu-circuit-trek-9-days", "gosaikunda-lake-trek-8-days"],
    },
    (c) => [...begin(c, false), ...UP_TO_PANCH_POKHARI, X.PANCH_POKHARI_EXPLORATION, X.PANCH_POKHARI_TO_BHOTANG, X.DRIVE_FROM_BHOTANG, departure(c)],
  ),

  trek(
    {
      title: "Jugal Himal Trek",
      side: "langtang",
      difficulty: "challenging",
      heroImage: H[3].id,
      permits: LNP,
      start: "Bhotang",
      brief: "the camping days at <strong>Jugal Himal Base Camp (4,660 m)</strong>",
      send: "This trek has taken you to the sacred lakes of Panch Pokhari and into the empty valley beneath the Jugal Himal, a range very few trekkers ever see up close.",
      crux: "The hardest days are the climb of almost 1,900 m from Bhotang to Nasim Pati, the hike to <strong>Dudh Pokhari (4,970 m)</strong> above Jugal Himal Base Camp over rough, unmarked ground, and the long descent back to Bhotang.",
      overview: [
        "The <strong>Jugal Himal Trek</strong> goes beyond the pilgrim lakes of Panch Pokhari into the high valley beneath the <strong>Jugal Himal</strong>, the range of Dorje Lakpa (6,966 m) between Langtang and the Tibetan border. From the road at Bhotang you climb the long forested ridge to Nasim Pati and the five sacred lakes of <strong>Panch Pokhari (4,100 m)</strong>, then leave the pilgrim trail to camp for two nights at <strong>Jugal Himal Base Camp (4,660 m)</strong>.",
        "From base camp you climb to <strong>Dudh Pokhari (4,970 m)</strong>, a glacial lake below the ice of Tilman's Pass, with the whole range around you, before returning to the lakes and down the ridge to Bhotang. Airport transfers, two hotel nights in Kathmandu, five lodge nights, two nights camping with a crew, all meals on the trek, the permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Jugal Himal Base Camp (4,660 m)", "Camp in the high valley beneath Dorje Lakpa (6,966 m) and the Jugal peaks."],
        ["Dudh Pokhari (4,970 m)", "Climb to a glacial lake below the ice of Tilman's Pass, with the whole range around you."],
        ["Panch Pokhari (4,100 m)", "Two nights by five sacred glacial lakes, a Hindu pilgrimage site with a temple of Shiva."],
        ["Nasim Pati (3,700 m)", "A pilgrim lodge on the open ridge, facing the Jugal Himal across the valley."],
        ["Rhododendron Ridge Forest", "Climb from Bhotang through oak, rhododendron and fir forest, in full flower in spring."],
      ],
      faqs: [
        {
          question: "How is this different from the Panch Pokhari Trek?",
          answer: "The Panch Pokhari Trek goes to the lakes and back, staying in lodges every night. This trek continues beyond the lakes for two nights camping at Jugal Himal Base Camp (4,660 m), with a hike to Dudh Pokhari (4,970 m) beneath Tilman's Pass — a part of the range that pilgrims and almost all trekkers never reach.",
        },
        {
          question: "Is there a trail to the base camp?",
          answer: "Only herders' paths and cairns. Beyond Panch Pokhari your guide picks the line over grass, rock and moraine, and in mist the route-finding is tricky, which is one reason this section is only walked with an experienced guide. A small camping crew carries tents, food and fuel for the two nights.",
        },
      ],
      hardest: {
        question: "How hard is the Jugal Himal Trek?",
        answer: "It is a challenging trek, mainly because of the altitude and remoteness: two nights camping at 4,660 m and a hike to 4,970 m on rough, unmarked ground, after a climb of almost 1,900 m on the second walking day. You should be fit and ideally have trekked above 4,000 m before.",
      },
      gallery: H,
      related: ["helambu-circuit-trek-10-days"],
    },
    (c) => [
      ...begin(c, false),
      ...UP_TO_PANCH_POKHARI,
      X.PANCH_POKHARI_TO_JUGAL_BC,
      X.JUGAL_EXPLORATION,
      X.JUGAL_BC_TO_PANCH_POKHARI,
      X.PANCH_POKHARI_TO_BHOTANG,
      X.DRIVE_FROM_BHOTANG,
      departure(c),
    ],
  ),

  // -------------------------------------------------------------------------
  // Helambu
  // -------------------------------------------------------------------------
  trek(
    {
      title: "Tarke Gyang and Sermathang Trek",
      side: "langtang",
      difficulty: "easy",
      heroImage: H[2].id,
      permits: LNP,
      start: "Timbu",
      brief: "the climb from Timbu to <strong>Tarkeghyang (2,600 m)</strong>",
      send: "This trek has taken you through the Hyolmo villages of Tarkeghyang and Sermathang and down the old trail to the valley, a short walk into the culture of Helambu.",
      crux: "The hardest days are the climb of about 1,000 m from Timbu to Tarkeghyang and the long descent of more than 1,700 m from Sermathang to Melamchi Pul Bazaar on the last day.",
      overview: [
        "The <strong>Tarke Gyang and Sermathang Trek</strong> is a short cultural trek through the two great villages of eastern Helambu, home of the Hyolmo people, whose Tibetan Buddhist culture and language set them apart in the hills north of Kathmandu. After a day of sightseeing in Kathmandu you drive to Timbu on the Melamchi Khola and climb the old stone trail to <strong>Tarkeghyang (2,600 m)</strong>, built closely around its monastery.",
        "From Tarkeghyang an easy day along the forested hillside leads to <strong>Sermathang (2,620 m)</strong>, a ridge village of orchards and gompas facing the Jugal Himal, and on the last day you walk the old traders' trail down to Melamchi Pul Bazaar for the drive back to the city. Airport transfers, three hotel nights in Kathmandu, the sightseeing tour, two teahouse nights, all meals on the trek, the permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Tarkeghyang", "Stay in the largest Hyolmo village of Helambu, its stone houses with carved wooden windows packed around an old monastery."],
        ["Sermathang", "Walk to the ridge village of orchards and gompas at the southern end of Helambu, facing the Jugal Himal."],
        ["Hyolmo Culture", "Meet the Hyolmo people, a Tibetan Buddhist community with their own language and traditions."],
        ["The Old Traders' Trail", "Walk down the ridge from Sermathang to Melamchi Pul Bazaar the way Helambu's people did before the roads."],
        ["Kathmandu's Heritage Sites", "A guided day at Pashupatinath, Boudhanath, Swayambhunath and Kathmandu Durbar Square."],
      ],
      faqs: [
        {
          question: "Who are the Hyolmo people?",
          answer: "The Hyolmo (also written Yolmo) are the people of Helambu, a Tibetan Buddhist community with their own language who have lived in these valleys for centuries. Their villages are built around old gompas, and many families also have homes in Kathmandu. They are sometimes called Helambu Sherpas, though their culture is distinct.",
        },
        {
          question: "Can we climb Ama Yangri from Tarkeghyang?",
          answer: "Not on this itinerary, which keeps the walking short. Ama Yangri (3,771 m), the sacred summit above Tarkeghyang, is a seven-hour round trip from the village. If you would like to include it, we can add a day, or choose our Ama Yangri Trek, which climbs it at first light.",
        },
      ],
      hardest: {
        question: "How hard is the Tarke Gyang and Sermathang Trek?",
        answer: "It is an easy trek with three short walking days and no high altitude — the highest point is about 2,600 m. The climb from Timbu to Tarkeghyang is steady, and the last day down to Melamchi Pul Bazaar is a long descent of more than 1,700 m, so trekking poles help. It suits anyone in reasonable health who enjoys hill walking.",
      },
      gallery: H,
      related: ["ama-yangri-trek-6-days", "helambu-circuit-trek-9-days"],
    },
    (c) => [...begin(c, true), X.TIMBU_TO_TARKEGHYANG_VILLAGE, L.tarkeghyangToSermathang, X.SERMATHANG_TO_MELAMCHI, departure(c)],
  ),

  trek(
    {
      title: "Helambu and Panch Pokhari Trek",
      side: "langtang",
      difficulty: "moderate",
      heroImage: H[1].id,
      permits: ["Langtang National Park entry permit", "Shivapuri-Nagarjun National Park entry permit", "TIMS card"],
      start: "Sundarijal",
      brief: "the long climb from Bhotang to <strong>Nasim Pati (3,700 m)</strong> and the lakes of Panch Pokhari",
      send: "This trek has taken you from the rim of the Kathmandu Valley across Helambu to the sacred lakes of Panch Pokhari, a long walk through the hills north of the capital.",
      crux: "The hardest days are the climb from Kutumsang to Tharepati (3,640 m), the steep descent to Melamchi Gaon, and the climb of almost 1,900 m from Bhotang to Nasim Pati on the way to the lakes.",
      overview: [
        "The <strong>Helambu and Panch Pokhari Trek</strong> walks out of the Kathmandu Valley and keeps going. From Sundarijal you climb through Shivapuri National Park to Chisapani and follow the Helambu ridge through Kutumsang to <strong>Tharepati (3,640 m)</strong>, then drop into the Hyolmo villages of Melamchi Gaon, Tarkeghyang and Sermathang.",
        "From Sermathang the route crosses east to Bhotang and climbs the long forested ridge to Nasim Pati and the five sacred lakes of <strong>Panch Pokhari (4,100 m)</strong> beneath the Jugal Himal, with a full day there before the walk back down to Bhotang. Airport transfers, two hotel nights in Kathmandu, eleven teahouse and lodge nights, all meals on the trek, the permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Panch Pokhari (4,100 m)", "Two nights by five sacred glacial lakes beneath the Jugal Himal, a Hindu pilgrimage site."],
        ["Hyolmo Villages of Helambu", "Melamchi Gaon, Tarkeghyang and Sermathang: stone villages and old gompas of the Hyolmo people."],
        ["Tharepati Ridge (3,640 m)", "Walk the high ridge of Helambu through rhododendron forest, facing the Jugal Himal and Langtang range."],
        ["Chisapani and Shivapuri", "Walk out of the Kathmandu Valley on foot from Sundarijal to sunset and sunrise over the Himalaya at Chisapani."],
        ["Nasim Pati (3,700 m)", "A pilgrim lodge on the open ridge below the lakes, facing Dorje Lakpa and the Jugal peaks."],
      ],
      faqs: [
        {
          question: "Why combine Helambu with Panch Pokhari?",
          answer: "Because they make a natural progression. The Helambu ridge gains height gradually to Tharepati (3,640 m), which prepares you for the higher climb to Panch Pokhari, and the cultural days in the Hyolmo villages balance the wild, empty country around the lakes. The two are linked on foot through Sermathang and Bhotang, with no backtracking until the last day.",
        },
        {
          question: "Do we camp on this trek?",
          answer: "No. Lodges and teahouses run the whole way, including pilgrim lodges at Nasim Pati and Panch Pokhari. Those at the lakes are simple and very cold, so bring a sleeping bag rated to -10°C; in the pilgrimage season in August they fill up quickly.",
        },
      ],
      hardest: {
        question: "How hard is the Helambu and Panch Pokhari Trek?",
        answer: "It is a moderate trek, but a long one: eleven walking days with a lot of up and down, including the climb to Tharepati and the climb of almost 1,900 m from Bhotang to Nasim Pati. The highest point is Panch Pokhari at 4,100 m. You should be fit and comfortable walking six to eight hours on consecutive days.",
      },
      gallery: H,
      related: ["helambu-circuit-trek-9-days", "helambu-circuit-trek-10-days"],
    },
    (c) => [
      ...begin(c, false),
      L.sundarijalToChisapani,
      L.chisapaniToKutumsang,
      L.kutumsangToTharepati,
      L.tharepatiToMelamchiGaon,
      L.melamchiGaonToTarkeghyang,
      X.TARKEGHYANG_TO_SERMATHANG_ON,
      X.SERMATHANG_TO_BHOTANG,
      X.BHOTANG_TO_NASIM_PATI,
      X.NASIM_PATI_TO_PANCH_POKHARI,
      X.PANCH_POKHARI_EXPLORATION,
      X.PANCH_POKHARI_TO_BHOTANG,
      X.DRIVE_FROM_BHOTANG,
      departure(c),
    ],
  ),

  // -------------------------------------------------------------------------
  // Manaslu, Tsum Valley and northern Gorkha
  // -------------------------------------------------------------------------
  trek(
    {
      title: "Manaslu Base Camp Trek",
      side: "manaslu",
      difficulty: "challenging",
      heroImage: MANASLU.summit.id,
      permits: MANASLU_CIRCUIT_PERMITS,
      restrictedName: "Manaslu restricted-area permit",
      start: "Machha Khola",
      brief: "the climb to <strong>Manaslu Base Camp (4,800 m)</strong> and the crossing of the <strong>Larke La (5,106 m)</strong>",
      send: "This trek has taken you to the foot of the world's eighth-highest mountain at Manaslu Base Camp, and all the way around it over the Larke La.",
      crux: "The two hardest days are the climb from Samagaun to <strong>Manaslu Base Camp (4,800 m)</strong>, gaining some 1,300 m over steep moraine, and the <strong>Larke La (5,106 m)</strong>: around 24 km and ten hours from Dharamsala to Bhimtang with a pre-dawn start.",
      overview: [
        "The <strong>Manaslu Base Camp Trek</strong> walks the full Manaslu Circuit and adds the climb most trekkers only look up at: a day to <strong>Manaslu Base Camp (4,800 m)</strong>, on the moraine beneath the summit of <strong>Manaslu (8,163 m)</strong>, the eighth-highest mountain in the world. From Machha Khola you follow the Budhi Gandaki gorge through Jagat and Deng into the Tibetan Buddhist villages of Namrung, Lho and Samagaun.",
        "At Samagaun you spend two extra days — one at Birendra Lake and Pungyen Gompa, one climbing to base camp — before continuing through Samdo and Dharamsala over the <strong>Larke La (5,106 m)</strong> to Bhimtang and Dharapani. Airport transfers, two hotel nights in Kathmandu, twelve teahouse nights, all meals on the trek, the restricted-area and conservation-area permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Manaslu Base Camp (4,800 m)", "Climb to the expedition base camp on the moraine beneath the summit of Manaslu (8,163 m)."],
        ["Larke La Pass (5,106 m)", "Cross one of the longest and highest pass days in Nepal at dawn, with Himlung and Annapurna II on the far side."],
        ["Birendra Lake and Pungyen Gompa", "A day at the glacial lake below Manaslu and the monastery beneath the Pungyen Glacier."],
        ["Samagaun", "Three nights in the largest Tibetan Buddhist village of the upper Budhi Gandaki."],
        ["The Budhi Gandaki Gorge", "Follow a wild river gorge from rice terraces to alpine pasture across long suspension bridges."],
      ],
      faqs: [
        {
          question: "How is this different from the Manaslu Circuit Trek?",
          answer: "It walks the same circuit over the Larke La, with one extra day at Samagaun dedicated to the climb to Manaslu Base Camp (4,800 m), on top of the usual acclimatisation day at Birendra Lake and Pungyen Gompa. That makes it fifteen days rather than fourteen, and gives you the extra altitude before the pass.",
        },
        {
          question: "Do we sleep at Manaslu Base Camp?",
          answer: "No. It is a day hike from Samagaun, around eight hours there and back, and you sleep in a lodge in the village. Expedition teams camp at base camp in spring and autumn; trekkers visit and return. If anyone is struggling with the altitude, your guide turns the group round lower down on the moraine.",
        },
      ],
      hardest: {
        question: "How hard is the Manaslu Base Camp Trek?",
        answer: "It is a challenging trek. The first days through the gorge are long, the climb to Manaslu Base Camp gains around 1,300 m over steep moraine, and the Larke La is a ten-hour day with a pre-dawn start. You should be fit, have trekked above 3,500 m before, and be comfortable walking eight hours or more on consecutive days.",
      },
      gallery: [...CIRCUIT_PHOTOS, TSUM.snowPass],
      related: ["manaslu-circuit-trek-15-days", "manaslu-circuit-trek-16-days"],
    },
    (c) => [
      ...begin(c, false),
      M.driveToMachhaKhola,
      M.machhaKholaToJagat,
      M.jagatToDeng,
      M.dengToNamrung,
      M.namrungToLho,
      M.lhoToSamagaun,
      X.SAMAGAUN_ACCLIMATISATION_MBC,
      X.MANASLU_BASE_CAMP_DAY,
      M.samagaunToSamdo,
      M.samdoToDharamsala,
      M.larkeLa,
      M.bhimtangToDharapani,
      M.driveFromDharapani,
      departure(c),
    ],
  ),

  trek(
    {
      title: "Rupina La Pass Trek",
      side: "manaslu",
      difficulty: "challenging",
      heroImage: TSUM.snowPass.id,
      permits: MANASLU_PERMITS,
      restrictedName: "Manaslu restricted-area permit",
      start: "Barpak",
      brief: "the camping days and the crossing of the <strong>Rupina La (4,720 m)</strong>",
      send: "This trek has taken you from the Gurung villages of Gorkha over the Rupina La to the Budhi Gandaki, on a herders' pass that sees a handful of trekking groups each season.",
      crux: "The crux is the <strong>Rupina La (4,720 m)</strong>: a pre-dawn start from Rupina Phedi, three to four hours of climbing on scree and often snow, and a steep, loose descent to the camp on the north side — around eight hours in all. The long descent of almost 1,700 m to Nyak follows.",
      overview: [
        "The <strong>Rupina La Pass Trek</strong> crosses the ridge between the Daraudi and Budhi Gandaki valleys on an old herders' route that almost no trekkers use. From the Gurung village of <strong>Barpak</strong> — the epicentre of the 2015 earthquake, since rebuilt — you walk to Laprak, then leave the villages to camp for four nights through forest and pasture, with Manaslu, Himalchuli and Ganesh Himal filling the skyline as the trees give out.",
        "The <strong>Rupina La (4,720 m)</strong> is a rock and snow saddle with no lodge and, on most crossings, no other party. Beyond it the route drops steeply north to <strong>Nyak</strong> on the Manaslu trail and walks out through Philim and Jagat to Machha Khola. Airport transfers, two hotel nights in Kathmandu, five village and teahouse nights, four nights camping with a full crew, all meals on the trek, the restricted-area and conservation-area permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Rupina La (4,720 m)", "Cross a herders' pass between two great valleys that sees only a handful of trekking groups each season."],
        ["Barpak and Laprak", "Stay in the Gurung villages at the epicentre of the 2015 earthquake, rebuilt by their own communities."],
        ["A Genuine Camping Trek", "Four nights in tents with a cook crew, on ground where there is no lodge to fall back on."],
        ["Manaslu, Himalchuli and Ganesh Himal", "Three separate massifs on the skyline from the forest camps below the pass."],
        ["Finish on the Manaslu Trail", "Drop into the Budhi Gandaki at Nyak and walk out through Philim and Jagat."],
      ],
      faqs: [
        {
          question: "How many other trekkers will we see?",
          answer: "Very few. The Rupina La sees a handful of organised groups a season and no independent trekkers, because there is nowhere to stay between Laprak and Nyak. You are more likely to meet herders moving their animals to summer pasture than another trekking party.",
        },
        {
          question: "What happens if the pass is closed?",
          answer: "Your guide assesses conditions from Rupina Phedi and will wait a day rather than cross in fresh snow or poor visibility. If the Rupina La stays shut, the group retraces its steps to Barpak, which takes two to three days and ends the trek there, so the crew carries spare food for that possibility.",
        },
      ],
      hardest: {
        question: "How hard is the Rupina La Pass Trek?",
        answer: "It is a challenging trek, less for its altitude than for its self-sufficiency: there are no lodges, shops or phone signal between Laprak and Nyak, and the pass day involves a long climb on scree and snow followed by a steep, loose descent. You should be fit, comfortable on rough, unmaintained trail, happy with camping, and ideally have trekked above 4,000 m before.",
      },
      gallery: RUPINA_PHOTOS,
      related: ["manaslu-circuit-trek-14-days", "tsum-valley-trek-14-days"],
    },
    (c) => [...begin(c, false), ...RUPINA_TO_NYAK, X.NYAK_TO_JAGAT, M.jagatToMachhaKhola, M.driveFromMachhaKhola, departure(c)],
  ),

  trek(
    {
      title: "Manaslu Circuit and Rupina La Trek",
      side: "manaslu",
      difficulty: "challenging",
      heroImage: MANASLU.larkeLa.id,
      permits: MANASLU_CIRCUIT_PERMITS,
      restrictedName: "Manaslu restricted-area permit",
      start: "Barpak",
      brief: "the crossings of the <strong>Rupina La (4,720 m)</strong> and the <strong>Larke La (5,106 m)</strong>",
      send: "This trek has taken you over two passes — the Rupina La and the Larke La — from the Gurung villages of Gorkha all the way around the world's eighth-highest mountain.",
      crux: "There are two passes: the <strong>Rupina La (4,720 m)</strong> on day 7, around eight hours on scree and snow from a camp, and the <strong>Larke La (5,106 m)</strong> on day 16, around 24 km and ten hours from Dharamsala to Bhimtang. Both start before dawn.",
      overview: [
        "The <strong>Manaslu Circuit and Rupina La Trek</strong> reaches the Manaslu Circuit by the back door. Instead of driving up the Budhi Gandaki, you start in the Gurung villages of Barpak and Laprak in Gorkha and camp for four nights through forest and pasture to cross the <strong>Rupina La (4,720 m)</strong>, a herders' pass that sees a handful of groups each season, dropping to Nyak on the Manaslu trail.",
        "From Nyak you turn north and walk the full circuit: Deng, Namrung, Lho and Samagaun beneath <strong>Manaslu (8,163 m)</strong>, an acclimatisation day, then Samdo and Dharamsala over the <strong>Larke La (5,106 m)</strong> to Bhimtang and Dharapani. Airport transfers, two hotel nights in Kathmandu, twelve village and teahouse nights, four nights camping with a full crew, all meals on the trek, the restricted-area and conservation-area permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Two High Passes", "Cross the Rupina La (4,720 m) and the Larke La (5,106 m) on one journey."],
        ["Rupina La Camps", "Four nights camping with a crew through forest and pasture, with no lodges and almost no other trekkers."],
        ["Barpak and Laprak", "Begin in the Gurung villages at the epicentre of the 2015 earthquake, rebuilt by their own communities."],
        ["Manaslu (8,163 m)", "Walk all the way around the world's eighth-highest mountain, with its summit filling the view from Lho and Samagaun."],
        ["Tibetan Buddhist Villages", "Mani walls, chortens and gompas in Lho, Samagaun and Samdo, near the Tibetan border."],
      ],
      faqs: [
        {
          question: "Why start over the Rupina La instead of driving to Machha Khola?",
          answer: "Because it replaces the long first days through the lower gorge with a quiet, high route through Gurung villages and forest camps, and the Rupina La (4,720 m) gives you real acclimatisation before the circuit. By the time you reach Samagaun and the Larke La you have already been above 4,500 m.",
        },
        {
          question: "Is there an acclimatisation day on the circuit?",
          answer: "Yes. Even after the Rupina La, the itinerary keeps a night at Lho and a full acclimatisation day at Samagaun (3,500 m), with the walk to Birendra Lake or Pungyen Gompa, before Samdo, Dharamsala and the Larke La. Your guide checks everyone's oxygen saturation every evening.",
        },
      ],
      hardest: {
        question: "How hard is the Manaslu Circuit and Rupina La Trek?",
        answer: "It is a challenging trek: nineteen days with fourteen of them on foot, four nights camping, and two high passes with pre-dawn starts. The Larke La is the longer and higher day. You should be fit, have trekked above 4,000 m before, and be comfortable walking eight hours or more on consecutive days over rough ground.",
      },
      gallery: [MANASLU.larkeLa, ...RUPINA_PHOTOS.slice(0, 3), MANASLU.monastery, TSUM.snowPass],
      related: ["manaslu-circuit-trek-14-days", "manaslu-circuit-trek-16-days"],
    },
    (c) => [...begin(c, false), ...RUPINA_TO_NYAK, X.NYAK_TO_DENG, M.dengToNamrung, ...UP_TO_LARKE_FROM_NAMRUNG, departure(c)],
  ),

  trek(
    {
      title: "Tsum Valley and Ganesh Himal Trek",
      side: "tsum",
      difficulty: "moderate",
      heroImage: TSUM.village.id,
      permits: ["Tsum Valley Restricted Area Permit", "Manaslu Conservation Area Permit (MCAP)"],
      restrictedName: "Tsum Valley restricted-area permit",
      start: "Machha Khola",
      brief: "the long days through the Budhi Gandaki gorge and the climb to <strong>Ganesh Himal Base Camp (4,200 m)</strong>",
      send: "This trek has taken you into the hidden valley of Tsum, to Mu Gompa near the Tibetan border, and up to the foot of the Ganesh Himal.",
      crux: "The hardest days are the long walks through the Budhi Gandaki gorge from Machha Khola, the steep climb to Gumba Lungdang, and the day hike to <strong>Ganesh Himal Base Camp (4,200 m)</strong>, gaining about 1,000 m and taking around seven hours.",
      overview: [
        "The <strong>Tsum Valley and Ganesh Himal Trek</strong> combines the hidden Tibetan Buddhist valley of Tsum with the north side of the Ganesh Himal. From Machha Khola you walk up the Budhi Gandaki gorge to Jagat and turn east into Tsum, through Chumling and Chhokangparo, past Milarepa's Cave to <strong>Mu Gompa (3,700 m)</strong>, the largest monastery in the valley, a few kilometres from the Tibetan border.",
        "On the way back down you climb to the nunnery of <strong>Gumba Lungdang (3,200 m)</strong>, facing the Ganesh Himal, and spend a day hiking to <strong>Ganesh Himal Base Camp (4,200 m)</strong> beneath Ganesh I (Yangra, 7,422 m), before walking out to Machha Khola. Airport transfers, two hotel nights in Kathmandu, thirteen teahouse and monastery-guesthouse nights, all meals on the trek, the restricted-area and conservation-area permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Ganesh Himal Base Camp (4,200 m)", "Hike to the foot of Ganesh I (Yangra, 7,422 m), the highest peak of the range, from a side valley of Tsum."],
        ["Mu Gompa (3,700 m)", "Sleep beside the largest monastery in the Tsum Valley, at the end of the trail near Tibet."],
        ["Gumba Lungdang", "Two nights at a remote nunnery on a ridge facing the Ganesh Himal, with evening prayers and a fine sunrise."],
        ["Milarepa's Cave and Rachen Gompa", "Visit the cave where the poet-saint Milarepa is said to have meditated, and the great nunnery of Tsum."],
        ["The Hidden Valley of Tsum", "Chhokangparo, Chhule and Nile: barley terraces and stone villages in a valley opened to trekkers only in 2008."],
      ],
      faqs: [
        {
          question: "How is this different from the Tsum Valley Trek?",
          answer: "It follows the same route up the valley to Mu Gompa and back past Rachen Gompa, with a night at Gumba Lungdang. It adds a second night at the nunnery and a full day hiking to Ganesh Himal Base Camp (4,200 m), which most Tsum itineraries leave out.",
        },
        {
          question: "Is there a lodge at Ganesh Himal Base Camp?",
          answer: "No — and you do not need one. The base camp is a day hike from Gumba Lungdang, around seven hours there and back, and you sleep both nights in the nunnery's simple guesthouse. Carry water, snacks and warm layers for the day.",
        },
      ],
      hardest: {
        question: "How hard is the Tsum Valley and Ganesh Himal Trek?",
        answer: "It is a moderate trek with no high pass, but a long one. The days through the gorge from Machha Khola are long, the climbs to Lokpa and Gumba Lungdang are steep, and the hike to Ganesh Himal Base Camp gains about 1,000 m to 4,200 m. If you are fit and used to walking six or seven hours a day, you will enjoy it.",
      },
      gallery: [TSUM.village, TSUM.stupa, TSUM.chorten, TSUM.autumn],
      related: ["tsum-valley-trek-16-days", "manaslu-circuit-and-tsum-valley-trek-22-days"],
    },
    (c) => [
      ...begin(c, false),
      M.driveToMachhaKholaTsum,
      M.machhaKholaToJagat,
      M.jagatToLokpa,
      M.lokpaToChumling,
      M.chumlingToChhokangparo,
      M.chhokangparoToNile,
      M.nileToMuGompa,
      M.muGompaToChhokangparo,
      M.chhokangparoToLungdang,
      X.GANESH_BASE_CAMP_FROM_LUNGDANG,
      M.lungdangToLokpa,
      M.lokpaToJagat,
      M.jagatToMachhaKhola,
      M.driveFromMachhaKhola,
      departure(c),
    ],
  ),

  trek(
    {
      title: "Manaslu Circuit and Hidden Valley Trek",
      side: "manaslu",
      difficulty: "challenging",
      heroImage: MANASLU.monastery.id,
      permits: MANASLU_CIRCUIT_PERMITS,
      restrictedName: "Manaslu restricted-area permit",
      start: "Machha Khola",
      brief: "the side trip to Serang Gompa and the crossing of the <strong>Larke La Pass (5,106 m)</strong>",
      send: "This trek has taken you into the hidden valley of Kyimolung to Serang Gompa, then all the way around the world's eighth-highest mountain over the Larke La.",
      crux: "The crux is the <strong>Larke La (5,106 m)</strong>: around 24 km and ten hours from Dharamsala to Bhimtang with a pre-dawn start. The climb from Bihi to Serang Gompa, gaining about 900 m on a narrow forest trail, is the hardest day of the side trip.",
      overview: [
        "The <strong>Manaslu Circuit and Hidden Valley Trek</strong> adds one of the quietest corners of the Manaslu region to the classic circuit. At Bihi, above the Budhi Gandaki gorge, you leave the main trail for the <strong>Kyimolung valley</strong> — one of the <em>beyul</em>, the hidden valleys said in Tibetan Buddhist tradition to have been blessed by Guru Rinpoche as places of refuge — and climb through forest to the monastery and retreat of <strong>Serang Gompa (3,050 m)</strong>, with a full day there.",
        "Back on the circuit you walk through Namrung, Lho and Samagaun beneath <strong>Manaslu (8,163 m)</strong>, spend a day acclimatising, and cross the <strong>Larke La (5,106 m)</strong> from Dharamsala to Bhimtang and Dharapani. Airport transfers, two hotel nights in Kathmandu, fifteen teahouse and monastery-guesthouse nights, all meals on the trek, the restricted-area and conservation-area permits, a licensed guide, porters and transport are included.",
      ],
      highlights: [
        ["Serang Gompa and the Kyimolung Valley", "Two nights at a monastery and retreat in one of the hidden valleys of Tibetan Buddhist tradition."],
        ["Larke La Pass (5,106 m)", "Cross one of the longest and highest pass days in Nepal at dawn, with Himlung and Annapurna II on the far side."],
        ["Manaslu (8,163 m)", "Walk all the way around the world's eighth-highest mountain, with its summit filling the view from Lho and Samagaun."],
        ["Samagaun and Birendra Lake", "A day in the largest village of the upper valley, with the walk to the glacial lake below Manaslu."],
        ["The Budhi Gandaki Gorge", "Follow a wild river gorge from rice terraces to alpine pasture across long suspension bridges."],
      ],
      faqs: [
        {
          question: "What is the 'hidden valley'?",
          answer: "Kyimolung, the valley above Bihi where Serang Gompa stands, is one of the beyul — hidden valleys that Tibetan Buddhist tradition holds were blessed by Guru Rinpoche as places of refuge and practice. It has long been a place of retreat, and the monastery and its hermitages are still used by meditators today.",
        },
        {
          question: "Do we need a special permit for Serang Gompa?",
          answer: "The Kyimolung valley lies inside the Manaslu restricted area, which your Manaslu Restricted Area Permit covers. Rules for side valleys can change, so we confirm the current requirements with the Department of Immigration when we apply for your permits, and include anything extra in the price.",
        },
      ],
      hardest: {
        question: "How hard is the Manaslu Circuit and Hidden Valley Trek?",
        answer: "It is a challenging trek. The days through the gorge are long, the climb to Serang Gompa is steep, and the Larke La is a ten-hour day with a pre-dawn start. You should be fit, ideally have trekked above 3,500 m before, and be comfortable walking eight hours or more on consecutive days.",
      },
      gallery: [MANASLU.monastery, ...CIRCUIT_PHOTOS.slice(0, 5)],
      related: ["manaslu-circuit-trek-15-days", "manaslu-circuit-and-tsum-valley-trek-20-days"],
    },
    (c) => [
      ...begin(c, false),
      M.driveToMachhaKhola,
      M.machhaKholaToJagat,
      M.jagatToDeng,
      X.DENG_TO_BIHI,
      X.BIHI_TO_SERANG,
      X.SERANG_EXPLORATION,
      X.SERANG_TO_BIHI,
      X.BIHI_TO_NAMRUNG,
      ...UP_TO_LARKE_FROM_NAMRUNG,
      departure(c),
    ],
  ),
];
