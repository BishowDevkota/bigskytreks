/**
 * The city a generated tour, hike or activity runs from: where guests are
 * picked up, where drive times are measured from, the season text shared by
 * its hikes, and the box its coordinates must fall in.
 *
 * Every engine defaults to KATHMANDU when a definition sets no base, so the
 * pages built before Pokhara was added generate exactly as they did.
 */
export type BaseCity = {
  /** As in "Your Kathmandu hotel", "Hotel nights in Kathmandu". */
  city: string;
  /** Where drive times are measured from, as in "a 45 minutes' drive from Thamel". */
  hub: string;
  /** Completes "Pick-up from your hotel …". */
  pickupArea: string;
  /** The wider area, for tags and keywords, e.g. "Kathmandu Valley". */
  valley: string;
  /** The paragraph on seasons shared by every hike from this city. */
  season: string;
  /** [minLat, maxLat, minLng, maxLng] for day hikes; overnight hikes use `bboxOvernight`. */
  bbox: [number, number, number, number];
  bboxOvernight: [number, number, number, number];
};

export const KATHMANDU: BaseCity = {
  city: "Kathmandu",
  hub: "Thamel",
  pickupArea: "anywhere inside the Kathmandu Ring Road, including Thamel, Lazimpat, Boudha and Patan",
  valley: "Kathmandu Valley",
  season:
    "Around the Kathmandu Valley, October and November bring the clearest mountain views and settled weather. December to February is dry and sunny but cold at dawn, with haze building on some afternoons. March to May is warm, the rhododendrons flower on the higher hills and haze can hide the peaks by midday. June to September is the monsoon: the forests are at their greenest, but expect rain most afternoons, leeches in the woods and cloud on the mountains.",
  bbox: [27.45, 27.95, 85.05, 85.7],
  bboxOvernight: [27.45, 28.1, 85.05, 85.7],
};

export const POKHARA: BaseCity = {
  city: "Pokhara",
  hub: "Lakeside",
  pickupArea: "anywhere in Lakeside, Damside or central Pokhara",
  valley: "Pokhara Valley",
  season:
    "Around Pokhara, October and November bring the clearest views of the Annapurnas and Machhapuchhre and settled, dry weather. December to February is sunny and dry but cold at dawn on the ridges, with morning mist on the lakes. March to May is warm, the rhododendrons flower on the higher hills and haze often hides the peaks by late morning. June to September is the monsoon, and Pokhara is one of the wettest places in Nepal: the hills are green, but expect heavy rain, slippery trails, leeches in the forest and cloud on the mountains.",
  bbox: [28.05, 28.45, 83.65, 84.2],
  bboxOvernight: [28.05, 28.5, 83.65, 84.2],
};
