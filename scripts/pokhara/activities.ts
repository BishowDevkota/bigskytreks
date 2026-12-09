/** The activities of "Outdoor Activities in Pokhara", in the order the user listed them. */
import type { Activity } from "../kathmandu-activities/types";
import { AIR_ACTIVITIES } from "./activities-air";
import { GROUND_ACTIVITIES } from "./activities-ground";

const all = new Map([...AIR_ACTIVITIES, ...GROUND_ACTIVITIES].map((a) => [a.slug, a]));

const ORDER = [
  "tandem-paragliding-in-pokhara",
  "cross-country-paragliding-in-pokhara",
  "seti-river-rafting",
  "ultralight-flight-in-pokhara",
  "hot-air-balloon-in-pokhara",
  "zipflyer-in-pokhara",
  "bungee-jumping-with-go-bungee-nepal",
  "the-cliff-kushma-bungee-jump",
  "hemja-bungee-jump",
  "helicopter-mountain-flight-from-pokhara",
  "atv-adventure-in-pokhara",
  "boating-and-kayaking-on-phewa-lake",
  "boating-and-kayaking-on-begnas-lake",
  "cycling-and-mountain-biking-in-pokhara",
  "horse-riding-in-pokhara",
  "birdwatching-in-pokhara",
];

const missing = ORDER.filter((s) => !all.has(s));
if (missing.length || all.size !== ORDER.length) throw new Error(`activities.ts order mismatch: ${missing.join(", ")}`);

export const POKHARA_ACTIVITIES: Activity[] = ORDER.map((s) => all.get(s)!);
