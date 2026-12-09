import { KATHMANDU, TRIBHUVAN_AIRPORT } from "../manaslu-treks/places";
import type { Place } from "../new-treks/types";

/**
 * Every overnight stop, and every summit, pass and viewpoint the Everest
 * itineraries reach, in route order from the roadheads up the Khumbu.
 *
 * Coordinates were looked up in OpenStreetMap (Overpass) on 2026-11-05 and
 * point at the village, lodge cluster or summit itself. Elevations follow the
 * figures already used on the Big Sky Treks Everest pages (Kala Patthar
 * 5,545 m, Cho La 5,420 m, Kongma La 5,535 m, Renjo La 5,360 m), so day
 * titles, the altitude chart and the map all read the same.
 */
const place = (p: Place) => p;

export { KATHMANDU, TRIBHUVAN_AIRPORT };

// --- The Lukla trail ---------------------------------------------------------

export const LUKLA = place({
  name: "Lukla",
  elevation: 2860,
  lat: 27.68897,
  lng: 86.73067,
  placeDescription: "Gateway to the Khumbu, with its famous short, sloping airstrip — the Tenzing-Hillary Airport.",
});

export const PHAKDING = place({
  name: "Phakding",
  elevation: 2610,
  lat: 27.74013,
  lng: 86.71269,
  placeDescription: "Riverside village of lodges on the Dudh Koshi, the first night on the trail from Lukla.",
});

export const NAMCHE = place({
  name: "Namche Bazaar",
  elevation: 3440,
  lat: 27.80417,
  lng: 86.7098,
  placeDescription: "The Sherpa capital of the Khumbu, set in a horseshoe bowl — bakeries, gear shops and a Saturday market.",
});

export const KHUMJUNG = place({
  name: "Khumjung",
  elevation: 3780,
  lat: 27.82362,
  lng: 86.7173,
  placeDescription: "The largest Sherpa village in the Khumbu, home of the Hillary School and the monastery's 'yeti scalp'.",
});

export const TENGBOCHE = place({
  name: "Tengboche",
  elevation: 3860,
  lat: 27.83581,
  lng: 86.76461,
  placeDescription: "Ridge-top village around the Khumbu's best-known monastery, with Ama Dablam framed behind it.",
});

export const DINGBOCHE = place({
  name: "Dingboche",
  elevation: 4410,
  lat: 27.89352,
  lng: 86.83094,
  placeDescription: "Stone-walled fields and lodges in the Imja valley, the classic acclimatisation stop below Island Peak.",
});

export const PHERICHE = place({
  name: "Pheriche",
  elevation: 4371,
  lat: 27.89339,
  lng: 86.81999,
  placeDescription: "Windswept yak-herding settlement with the Himalayan Rescue Association's aid post.",
});

export const LOBUCHE = place({
  name: "Lobuche",
  elevation: 4940,
  lat: 27.94809,
  lng: 86.8101,
  placeDescription: "A handful of lodges beside the Khumbu Glacier's moraine, below the Nuptse wall.",
});

export const GORAK_SHEP = place({
  name: "Gorak Shep",
  elevation: 5164,
  lat: 27.98068,
  lng: 86.82893,
  placeDescription: "The last lodges before base camp, on a sandy dry lake bed below Kala Patthar and Pumori.",
});

export const CHHUKUNG = place({
  name: "Chhukung",
  elevation: 4730,
  lat: 27.90467,
  lng: 86.87137,
  placeDescription: "The highest lodges in the Imja valley, below Lhotse's south face and the start of the Kongma La.",
});

export const DZONGLA = place({
  name: "Dzongla",
  elevation: 4830,
  lat: 27.93976,
  lng: 86.77382,
  placeDescription: "A few lodges on a meadow below Cholatse and Taboche, the eastern foot of the Cho La.",
});

export const THAGNAK = place({
  name: "Thagnak",
  elevation: 4700,
  lat: 27.94075,
  lng: 86.72033,
  placeDescription: "Small lodge cluster on the edge of the Ngozumpa Glacier, at the western foot of the Cho La.",
});

export const GOKYO = place({
  name: "Gokyo",
  elevation: 4790,
  lat: 27.95409,
  lng: 86.69459,
  placeDescription: "Lodges on the shore of the turquoise Gokyo lake, below Gokyo Ri and beside the Ngozumpa Glacier.",
});

export const MACHHERMO = place({
  name: "Machhermo",
  elevation: 4470,
  lat: 27.9034,
  lng: 86.71524,
  placeDescription: "Lodges in a side valley of the Gokyo trail, with a seasonal rescue post and porter shelter.",
});

export const DOLE = place({
  name: "Dole",
  elevation: 4040,
  lat: 27.86733,
  lng: 86.72997,
  placeDescription: "A few lodges among juniper and rhododendron on the climb from Namche to the Gokyo lakes.",
});

export const PHORTSE = place({
  name: "Phortse",
  elevation: 3840,
  lat: 27.84635,
  lng: 86.74933,
  placeDescription: "A quiet Sherpa village of terraced fields on a shelf above the Dudh Koshi, home to many Everest climbers.",
});

export const THAME = place({
  name: "Thame",
  elevation: 3820,
  lat: 27.83189,
  lng: 86.65048,
  placeDescription: "Sherpa village in the Bhote Koshi valley below its cliff-side monastery, on the old trade route to Tibet.",
});

export const LUNGDEN = place({
  name: "Lungden",
  elevation: 4380,
  lat: 27.90556,
  lng: 86.63653,
  placeDescription: "A few lodges in the upper Bhote Koshi valley, the eastern foot of the Renjo La.",
});

// --- The roads in: Jiri, Salleri and Surke -----------------------------------

export const JIRI = place({
  name: "Jiri",
  elevation: 1905,
  lat: 27.63738,
  lng: 86.23107,
  placeDescription: "Market town in the green hills of Dolakha, where the old walking route to Everest begins.",
});

export const BHANDAR = place({
  name: "Bhandar",
  elevation: 2190,
  lat: 27.57081,
  lng: 86.33901,
  placeDescription: "Sherpa village of chortens and terraced fields below the Deurali pass.",
});

export const SETE = place({
  name: "Sete",
  elevation: 2575,
  lat: 27.57735,
  lng: 86.44048,
  placeDescription: "Small hillside village with a monastery, on the long climb toward the Lamjura La.",
});

export const JUNBESI = place({
  name: "Junbesi",
  elevation: 2675,
  lat: 27.5822,
  lng: 86.54686,
  placeDescription: "One of the loveliest Sherpa villages in Solu, with a monastery, a Hillary school and views of Numbur.",
});

export const SALLERI = place({
  name: "Salleri",
  elevation: 2390,
  lat: 27.5034,
  lng: 86.58604,
  placeDescription: "District headquarters of Solukhumbu, beside Phaplu — the end of the paved road from Kathmandu.",
});

export const NUNTHALA = place({
  name: "Nunthala",
  elevation: 2220,
  lat: 27.58822,
  lng: 86.64619,
  placeDescription: "Village of lodges and orchards below the Taksindu La, also called Manidingma.",
});

export const BUPSA = place({
  name: "Bupsa",
  elevation: 2350,
  lat: 27.614,
  lng: 86.71456,
  placeDescription: "Ridge-top Sherpa village with a small monastery above Kharikhola.",
});

export const PAIYA = place({
  name: "Paiya",
  elevation: 2730,
  lat: 27.64347,
  lng: 86.72912,
  placeDescription: "Forest village beyond the Khari La, also called Puiyan, a day's walk below Lukla.",
});

export const SURKE = place({
  name: "Surke",
  elevation: 2290,
  lat: 27.67188,
  lng: 86.7195,
  placeDescription: "Small village in the valley below Lukla where the jeep road from Kathmandu now ends.",
});

// --- Summits, passes and viewpoints: reached on a day, never slept at --------

export const EVEREST_BASE_CAMP = place({
  name: "Everest Base Camp",
  elevation: 5364,
  lat: 27.99966,
  lng: 86.84879,
  placeDescription: "The foot of the Khumbu Icefall, where expeditions camp in spring before climbing Everest.",
});

export const KALA_PATTHAR = place({
  name: "Kala Patthar",
  elevation: 5545,
  lat: 27.9958,
  lng: 86.82844,
  placeDescription: "Dark rocky viewpoint below Pumori with the closest full view of Everest's summit.",
});

export const GOKYO_RI = place({
  name: "Gokyo Ri",
  elevation: 5357,
  lat: 27.96154,
  lng: 86.68313,
  placeDescription: "Viewpoint above Gokyo with four 8,000 m peaks in sight: Everest, Lhotse, Makalu and Cho Oyu.",
});

export const CHO_LA = place({
  name: "Cho La Pass",
  elevation: 5420,
  lat: 27.96172,
  lng: 86.75164,
  placeDescription: "Glaciated pass between the Khumbu and Gokyo valleys.",
});

export const KONGMA_LA = place({
  name: "Kongma La Pass",
  elevation: 5535,
  lat: 27.9297,
  lng: 86.83622,
  placeDescription: "The highest of the Everest region's three passes, between Chhukung and the Khumbu Glacier.",
});

export const RENJO_LA = place({
  name: "Renjo La Pass",
  elevation: 5360,
  lat: 27.94737,
  lng: 86.6585,
  placeDescription: "Pass above Gokyo with a view across the lakes to Everest, Lhotse and Makalu.",
});

export const CHHUKUNG_RI = place({
  name: "Chhukung Ri",
  elevation: 5550,
  lat: 27.92533,
  lng: 86.8792,
  placeDescription: "Rocky summit above Chhukung facing Lhotse, Island Peak and Makalu.",
});

export const NANGKARTSHANG = place({
  name: "Nangkartshang Peak",
  elevation: 5083,
  lat: 27.90548,
  lng: 86.83548,
  placeDescription: "The ridge above Dingboche, climbed for acclimatisation and the view of Makalu.",
});

export const EVEREST_VIEW_HOTEL = place({
  name: "Everest View Hotel",
  elevation: 3880,
  lat: 27.81671,
  lng: 86.72351,
  placeDescription: "Hilltop hotel above Namche whose terrace looks straight up the valley to Everest and Ama Dablam.",
});

export const LAMJURA_LA = place({
  name: "Lamjura La",
  elevation: 3530,
  lat: 27.57838,
  lng: 86.49803,
  placeDescription: "Forested pass between Sete and Junbesi, the highest point of the walk in from Jiri.",
});

export const TAKSINDU_LA = place({
  name: "Taksindu La",
  elevation: 3071,
  lat: 27.59225,
  lng: 86.61735,
  placeDescription: "Pass above Nunthala with a monastery and views of Numbur, Karyolung and the Dudh Koshi gorge.",
});

export const DEURALI = place({
  name: "Deurali Pass",
  elevation: 2705,
  lat: 27.58244,
  lng: 86.33046,
  placeDescription: "Ridge pass of mani walls and prayer flags between Shivalaya and Bhandar.",
});

/** Every named place, for checking the elevations written into the day titles. */
export const ALL_PLACES: Place[] = [
  KATHMANDU,
  TRIBHUVAN_AIRPORT,
  LUKLA,
  PHAKDING,
  NAMCHE,
  KHUMJUNG,
  TENGBOCHE,
  DINGBOCHE,
  PHERICHE,
  LOBUCHE,
  GORAK_SHEP,
  CHHUKUNG,
  DZONGLA,
  THAGNAK,
  GOKYO,
  MACHHERMO,
  DOLE,
  PHORTSE,
  THAME,
  LUNGDEN,
  JIRI,
  BHANDAR,
  SETE,
  JUNBESI,
  SALLERI,
  NUNTHALA,
  BUPSA,
  PAIYA,
  SURKE,
  EVEREST_BASE_CAMP,
  KALA_PATTHAR,
  GOKYO_RI,
  CHO_LA,
  KONGMA_LA,
  RENJO_LA,
  CHHUKUNG_RI,
  NANGKARTSHANG,
  EVEREST_VIEW_HOTEL,
  LAMJURA_LA,
  TAKSINDU_LA,
  DEURALI,
];
