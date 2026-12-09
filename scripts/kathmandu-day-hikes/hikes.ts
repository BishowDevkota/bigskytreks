import { EAST } from "./hikes-east";
import { NORTH } from "./hikes-north";
import { SOUTH } from "./hikes-south";
import { WEST } from "./hikes-west";
import type { DayHike } from "./types";

/**
 * The 29 generated hikes, in the order of the list the region was built from.
 * The thirtieth, the Phulchowki Hill Day Hike, is the existing hand-written
 * page `phulchoki-hill-day-hike`, which the create script moves into the
 * region rather than duplicating.
 */
const ORDER = [
  "nagarkot-sunrise-view-and-changu-narayan-day-hike",
  "shivapuri-peak-day-hike",
  "nagarjun-jamacho-gumba-day-hike",
  "champadevi-hill-day-hike",
  "chandragiri-hill-day-hike",
  "nagarkot-to-dhulikhel-ridge-day-hike",
  "dhulikhel-to-namobuddha-day-hike",
  "namobuddha-to-panauti-village-day-hike",
  "sundarijal-to-chisapani-day-hike",
  "nagarkot-panoramic-day-hike",
  "kakani-to-suryachaur-day-hike",
  "panauti-to-balthali-village-day-hike",
  "sankhu-to-nagarkot-day-hike",
  "sundarijal-to-mulkharka-village-day-hike",
  "ranikot-village-day-hike",
  "nagarkot-to-bhaktapur-day-hike",
  "sundarijal-to-baghdwar-day-hike",
  "nagi-gompa-day-hike",
  "kakani-village-and-himalayan-viewpoint-day-hike",
  "tarebhir-hill-day-hike",
  "sankhu-to-bajrayogini-temple-day-hike",
  "lakuri-bhanjyang-ridge-day-hike",
  "suryabinayak-to-ranikot-day-hike",
  "pharping-village-and-dakshinkali-day-hike",
  "chandragiri-to-chitlang-day-hike",
  "white-gumba-seto-gumba-day-hike",
  "kopan-monastery-day-hike",
  "gokarna-to-tarebhir-day-hike",
  "godawari-botanical-garden-and-phulchowki-forest-day-hike",
];

const all = new Map([...EAST, ...NORTH, ...WEST, ...SOUTH].map((h) => [h.slug, h]));
const missing = ORDER.filter((s) => !all.has(s));
const extra = [...all.keys()].filter((s) => !ORDER.includes(s));
if (missing.length || extra.length) throw new Error(`hikes.ts order mismatch — missing: ${missing.join(", ")}; extra: ${extra.join(", ")}`);

export const HIKES: DayHike[] = ORDER.map((s) => all.get(s)!);

/** The existing page that stands for "Phulchowki Hill Day Hike" in the region. */
export const EXISTING_PHULCHOKI = "phulchoki-hill-day-hike";
