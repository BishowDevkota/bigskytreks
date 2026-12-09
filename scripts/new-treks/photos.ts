/**
 * Big Sky Treks' own trail photos from the old bigskytreks.weebly.com site,
 * recovered from the Internet Archive (the Weebly site itself now returns 404).
 *
 * Each one is uploaded to Cloudinary under big-sky-treks/annapurna-archive/ by
 * scripts/upload-archive-photos.mts; `id` is the resulting public id. Alt text
 * and captions were written after looking at each photo.
 */
export type ArchivePhoto = { id: string; source: string; alt: string; caption: string };

const WEEBLY = "https://bigskytreks.weebly.com/uploads/2/0/6/3/20638024/";

function archive(file: string, timestamp: string, alt: string, caption: string): ArchivePhoto {
  const stem = file.replace(/_orig\.jpe?g$/, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  return {
    id: `big-sky-treks/annapurna-archive/${stem}`,
    source: `https://web.archive.org/web/${timestamp}id_/${WEEBLY}${file}`,
    alt,
    caption,
  };
}

export const PHOTO = {
  // Marsyangdi valley, Manang and the Thorong La
  chame: archive("15-chame-village_orig.jpg", "20260916093348", "Main street of Chame with lodges and prayer flags below a forested cliff", "Chame, Manang's district headquarters and the first night in the mountains."),
  pisangView: archive("15-pisang-view_orig.jpg", "20260916093349", "Snow-capped Annapurna II above the forested upper Marsyangdi valley near Pisang", "The upper Marsyangdi valley from Pisang, with Annapurna II on the left."),
  pisangVillage: archive("17-pisang-village_orig.jpg", "20260916093349", "Stone lane through Pisang with wooden lodges, stacked firewood and prayer flags", "Lodges and stacked firewood in Pisang."),
  braga: archive("15-brakha-manang_orig.jpg", "20260916093351", "Braga's terraced stone houses below eroded cliffs in the Manang valley", "Braga, the old monastery village just before Manang."),
  manangVillage: archive("16-manang-village_orig.jpg", "20260916223035", "Flat-roofed houses of Manang below glaciated peaks and a turquoise lake", "Manang village, with Gangapurna's glacier lake behind."),
  gangapurnaLake: archive("16-gangapurna-lake_orig.jpg", "20260916093348", "Stone cairn beside the turquoise Gangapurna Lake below snow peaks", "Gangapurna Lake, the classic acclimatisation walk from Manang."),
  gangapurnaGlacier: archive("16-gangapurna-glaicer_orig.jpg", "20260916093349", "Gangapurna's glacier pouring down from a snow summit", "The Gangapurna glacier above Manang."),
  manangPanorama: archive("16-top-view-from-manang_orig.jpg", "20260916093341", "Panorama of the Manang valley, Gangapurna and the Annapurna range with a glacial lake", "The Manang valley and the Annapurna range from the hillside above the village."),
  manangSunset: archive("16-sunset-from-manang_orig.jpg", "20260916093346", "Evening light on a great snow face of the Annapurna range above Manang", "Sunset on the Annapurnas from Manang."),
  yakKharka: archive("16-yak-kharka_orig.jpg", "20260916093355", "Trekker in a yellow jacket looking across snowy peaks near Yak Kharka", "Above the tree line on the way to Yak Kharka."),
  yakKharkaTrail: archive("16-on-the-way-to-yak-kharka_orig.jpg", "20260916093405", "Open high valley under a bright sun with snow peaks on the trail to Yak Kharka", "The open yak pastures between Manang and Yak Kharka."),
  thorongPhedi: archive("16-throng-phedi_orig.jpg", "20260916093336", "Trekkers climbing stone steps to the lodges at Thorong Phedi below rock walls", "Arriving at Thorong Phedi, the night before the pass."),
  thorongLaGroup: archive("annapurna-circuit-trek-nepal1_orig.jpg", "20260916093306", "Three trekkers celebrating at the Thorong La Pass sign among prayer flags and snow", "Celebrating at the Thorong La (5,416 m)."),
  thorongLaSnow: archive("annapurna-circuit-trek-nepal2_orig.jpg", "20260916163518", "Trekkers crossing a snowfield below rocky peaks on the climb to the Thorong La", "The snowy final climb to the Thorong La."),

  // Muktinath and the Kali Gandaki
  muktinathTemple: archive("14-muktinath-atemple_orig.jpg", "20260916093328", "Muktinath temple courtyard with its two sacred bathing pools", "The Muktinath temple and its sacred pools."),
  muktinathSpouts: archive("14-muktinath-tap_orig.jpg", "20260916093318", "Row of bull-headed water spouts along the stone wall of the Muktinath temple", "The 108 water spouts of Muktinath."),
  muktinathView: archive("14-muktinath_orig.jpg", "20260916114307", "Dhaulagiri range rising beyond the dry hills of the Muktinath valley", "Dhaulagiri from Muktinath, on the Mustang side of the pass."),
  kagbeni: archive("14-kagbeni-village_orig.jpg", "20260916093306", "Kagbeni's mud-brick houses on a cliff above the Kali Gandaki, with Nilgiri behind", "Kagbeni, the gateway to Upper Mustang."),
  kagbeniFields: archive("20-kagbeni-with-nilgiri_orig.jpg", "20260916160341", "Green terraced fields of Kagbeni beside the Kali Gandaki riverbed below Nilgiri", "Kagbeni's barley fields beneath Nilgiri."),
  jomsom: archive("14-jomsom_orig.jpg", "20260916143042", "Jomsom's rooftops and airstrip below Nilgiri", "Jomsom, Mustang's district headquarters, under Nilgiri."),
  marpha: archive("14-marpha_orig.jpg", "20260916093322", "Whitewashed houses of Marpha stacked below a cliff with a chorten", "Marpha, the whitewashed Thakali village of apples."),
  kaliGandakiBed: archive("14-kaligandaki_orig.jpg", "20260916093316", "Braided channels of the Kali Gandaki across a wide gravel riverbed", "The wide, wind-swept bed of the Kali Gandaki."),
  kaliGandakiGorge: archive("13-kaligandaki-george_orig.jpg", "20260916164359", "The Kali Gandaki river running through a deep forested gorge", "The Kali Gandaki gorge, the deepest on earth."),
  kalopani: archive("13-kalopani_orig.jpg", "20260916093313", "Snow-covered ridge rising above pine-forested slopes at Kalopani", "The view from Kalopani, between Dhaulagiri and Annapurna I."),
  annapurnaFromGhasa: archive("13-annapurna-1-from-ghasa_orig.jpg", "20260916093304", "Evening light on the Annapurna massif above dark foothills", "Annapurna I from Ghasa in the Kali Gandaki gorge."),
  tatopani: archive("13-tatopani_orig.jpg", "20260916115720", "Tatopani's houses at the foot of a gorge with a snow peak above", "Tatopani, the hot-spring village on the Kali Gandaki."),

  // Ghorepani, Poon Hill and the foothills
  shikha: archive("20-shika_orig.jpg", "20260916093329", "Shikha village houses among green hillside terraces", "Shikha, halfway up from Tatopani to Ghorepani."),
  ghorepaniNight: archive("03-ghorepani-village-1_orig.jpg", "20260916093338", "Ghorepani's lodges under a starry sky with Dhaulagiri on the skyline", "Ghorepani at night, with Dhaulagiri behind."),
  rhododendrons: archive("03-rhododendron-from-ghorepani_orig.jpg", "20260916093328", "Red rhododendron forest below the snow peaks of the Dhaulagiri range", "Rhododendrons in bloom near Ghorepani."),
  poonHillTower: archive("03-poonhill-tower_orig.jpg", "20260916093334", "Poon Hill viewing tower and sign with snow peaks behind", "The viewing tower on Poon Hill (3,210 m)."),
  poonHillFlags: archive("03-annapurna-region-from-poonhill-jpg-1_orig.jpg", "20260916105723", "Annapurna South and Hiunchuli above prayer flags on Poon Hill", "Annapurna South and Hiunchuli from Poon Hill."),
  annapurnaSouthSunrise: archive("03-annapurna-south-from-poonhill_orig.jpg", "20260916093352", "Sunrise light on the snow face of Annapurna South", "Sunrise on Annapurna South from Poon Hill."),
  tadapaniFishtail: archive("04-tadapani-fishtail_orig.jpg", "20260916093344", "Machhapuchhre glowing gold at sunrise", "Machhapuchhre at sunrise from Tadapani."),
  tadapaniPanorama: archive("04-tadapani-panoraman_orig.jpg", "20260916093344", "Panorama of Annapurna South, Hiunchuli and Machhapuchhre above the forest at Tadapani", "The Annapurna panorama from Tadapani."),
  ghandrukNight: archive("annapurna-base-camp-trek-with-ghandruk-11-days_orig.jpg", "20260916214751", "Annapurna South glowing under a starry night sky", "Annapurna South under the stars from Ghandruk."),
  australianCamp: archive("australian-camp-1_orig.jpg", "20260917151025", "Prayer flags over the meadow at Australian Camp with the Annapurna range and Machhapuchhre", "The view of the Annapurnas from Australian Camp."),
  dhampus: archive("annapurna-base-camp-trek-with-dhampus-11-days_orig.jpg", "20240101055115", "Dhampus farmhouses and fields below the Annapurna range and Machhapuchhre", "Dhampus, a Gurung village in the Annapurna foothills."),

  // Khopra Danda
  khopraSign: archive("best-trekking-route-in-nepal-khopra-1_orig.jpg", "20260917073105", "Trekker beside a signpost to Khopra and Swanta in pine forest", "On the community trail to Khopra Danda."),
  khopraYak: archive("best-trekking-route-in-nepal-khopra-10_orig.jpg", "20260917075009", "Black and white yak standing in mossy rhododendron forest", "A yak in the forest on the Khopra ridge trail."),
  khopraSteps: archive("best-trekking-route-in-nepal-khopra-20_orig.jpg", "20260917080946", "Stone-paved trail climbing a rocky ridge", "Stone steps on the ridge towards Khopra Danda."),
  khopraView: archive("best-trekking-route-in-nepal-khopra-41_orig.jpg", "20260917074720", "Annapurna South rising above forested ridges in morning light", "Annapurna South from the Khopra ridge."),

  // Annapurna Sanctuary
  chhomrong: archive("chhomrong_orig.jpg", "20260916093320", "Group of trekkers outside a Chhomrong guest house with Annapurna South behind", "Trekkers in Chhomrong, below Annapurna South."),
  deurali: archive("07-deurali_orig.jpg", "20260916130406", "Trekker resting above a river valley below steep peaks near Deurali", "Above Deurali on the way into the Annapurna Sanctuary."),
  fishtailDovan: archive("07-fishtail-from-dovan_orig.jpg", "20260916093315", "The steep face of Machhapuchhre against a deep blue sky", "Machhapuchhre from the Modi Khola gorge."),
  mbc: archive("08-mbc_orig.jpg", "20260916093359", "Snow peaks above the lodges at Machhapuchhre Base Camp", "Machhapuchhre Base Camp (3,700 m)."),
  fishtailSunset: archive("08-machhapuchhre-seun-set_orig.jpg", "20260916093318", "Machhapuchhre glowing orange at sunset among clouds", "Sunset on Machhapuchhre from the sanctuary."),
  abcTrail: archive("10-annapurana-base-camp_orig.jpg", "20260916093321", "Trekkers walking a rocky trail towards Annapurna I", "The last stretch of trail to Annapurna Base Camp."),
  sanctuaryPanorama: archive("10-annapurna-pano_orig.jpg", "20260916093345", "Snow-covered Annapurna Sanctuary panorama under a bright sun", "The Annapurna Sanctuary in snow."),
  abcSunrise: archive("12-abc_orig.jpg", "20260916093335", "Golden sunrise light on the south face of Annapurna I", "Sunrise on Annapurna I from base camp."),
  hiunchuli: archive("12-himchuli_orig.jpg", "20260916113647", "Snow-covered Hiunchuli above dark rock", "Hiunchuli from the Annapurna Sanctuary."),
  jhinu: archive("11jhinu-dada_orig.jpg", "20260916093323", "Lodge terrace at Jhinu Danda above the Modi Khola gorge", "Jhinu Danda, above the hot springs on the Modi Khola."),

  // Mardi Himal
  mardiFishtail: archive("2-fishtail-mardi-himal-trek_orig.jpg", "20260916093323", "Machhapuchhre above a brown grassy ridge on the Mardi Himal trail", "Machhapuchhre from the Mardi Himal ridge."),
  mardiSunset: archive("2-mardi-himal-sunset_orig.jpg", "20260916114004", "Machhapuchhre glowing red at sunset", "Sunset on Machhapuchhre from the Mardi Himal ridge."),
  mardiAnnapurnas: archive("2-mardi-himal-trek-annapurna-ii-and-iv_orig.jpg", "20260916093316", "Annapurna II and IV above brown ridges", "Annapurna II and IV from the Mardi Himal trail."),
  mardiSunrise: archive("2-mardi-himal-trek-sunrise_orig.jpg", "20260916163936", "Red rhododendron slopes below Machhapuchhre and Annapurna South at sunrise", "Sunrise over the rhododendrons of the Mardi Himal ridge."),
  mardiTeaHouse: archive("2-tea-house-in-mardi-himal-trek_orig.jpg", "20260916093334", "Simple tea house below Machhapuchhre on the Mardi Himal ridge", "A tea house on the Mardi Himal ridge."),
  mardiClouds: archive("2mardi-himal-trek_orig.jpg", "20260916115705", "Snow peaks above rust-coloured slopes and drifting cloud", "Mardi Himal's neighbours above the clouds."),
} satisfies Record<string, ArchivePhoto>;

export const ARCHIVE_PHOTOS: ArchivePhoto[] = Object.values(PHOTO);

/** Big Sky Treks photos already on Cloudinary from the existing Tilicho and Khopra pages. */
export const SITE_PHOTO = {
  tilichoHero: "big-sky-treks/tilicho-lake-trek/1775202652183-tilicho-lake-trek-hero",
  tilichoFrozen: "big-sky-treks/tilicho-lake-trek/1775202711838-tilicho-lake-trek-hero",
  tilichoCairn: "big-sky-treks/tilicho-lake-trek/1775202694816-tilicho-lake-trek-gallery-5",
  tilichoShore: "big-sky-treks/tilicho-lake-trek/1775202688075-tilicho-lake-trek-gallery-1",
  tilichoGroup: "big-sky-treks/tilicho-lake-trek/1775202705496-tilicho-lake-trek-gallery-3",
  tilichoTrail: "big-sky-treks/tilicho-lake-trek/1775202731600-tilicho-lake-trek-gallery-4",
  khopraHero: "big-sky-treks/khopra-ridge-trek/1775379870736-khopra-ridge-trek-hero-image",
  khayerLake: "big-sky-treks/khopra-ridge-trek/1775379877663-khopra-ridge-trek-gallery-2",
};
