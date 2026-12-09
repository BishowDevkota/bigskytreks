/**
 * "One Night Two Days Hike Around Pokhara": twelve one-night hikes, in the
 * order the user listed them, built by create-multi-day-hikes.mts
 * --set pokhara-two-day. Routes are traced by multi-day-hikes/build-routes.mts.
 */
import type { MultiDayHike } from "../multi-day-hikes/types";
import { TWO_DAY_A } from "./two-day-a";
import { TWO_DAY_B } from "./two-day-b";

const all = new Map([...TWO_DAY_A, ...TWO_DAY_B].map((h) => [h.slug, h]));

const ORDER = [
  "australian-camp-dhampus-hike",
  "panchase-bhadaure-hike",
  "astam-hyangjakot-dhampus-hike",
  "dhampus-australian-camp-hike",
  "lwang-ghalel-village-hike",
  "bhumdikot-peace-pagoda-hike",
  "naudanda-kaskikot-sarangkot-hike",
  "ghachok-hile-kharka-hike",
  "ghandruk-village-hike",
  "chapakot-bhumdikot-village-hike",
  "khumai-danda-short-hike",
  "tangting-krapu-danda-hike",
];

const missing = ORDER.filter((s) => !all.has(s));
if (missing.length || all.size !== ORDER.length) throw new Error(`two-day-hikes.ts order mismatch: ${missing.join(", ")}`);

export const POKHARA_TWO_DAY: MultiDayHike[] = ORDER.map((s) => all.get(s)!);
