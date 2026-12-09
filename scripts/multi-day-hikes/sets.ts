import { POKHARA_TWO_DAY } from "../pokhara/two-day-hikes";
import { FOUR_DAY } from "./four-day";
import { THREE_DAY } from "./three-day";
import { TWO_DAY } from "./two-day";
import type { HikeSet } from "./types";

/** The overnight-hike regions on /hiking, each built by create-multi-day-hikes.mts --set <key>. */
export const SETS: HikeSet[] = [
  {
    key: "two-day",
    region: { name: "One Night Two Days Hike Near Kathmandu", slug: "one-night-two-days-hike-near-kathmandu" },
    hikes: TWO_DAY,
    menuPicks: ["chisapani-nagarkot-2-day-hike", "nagarkot-changu-narayan-2-day-hike", "dhulikhel-namobuddha-panauti-2-day-hike", "chandragiri-chitlang-2-day-hike"],
    titleSuffix: / 2-Day Hike$/,
    keywords: (base) => [
      `${base} hike`,
      `${base} trek`,
      `${base} 2 days`,
      "one night two days hike near Kathmandu",
      "overnight hike Kathmandu",
      "short trek near Kathmandu",
      "2 day hike Kathmandu",
    ],
    tag: "2-Day Hike",
  },
  {
    key: "three-day",
    region: { name: "Two Nights Three Days Hike Near Kathmandu", slug: "two-nights-three-days-hike-near-kathmandu" },
    hikes: THREE_DAY,
    menuPicks: [
      "sundarijal-chisapani-nagarkot-changu-narayan-trek",
      "dhulikhel-namobuddha-balthali-village-trek",
      "chandragiri-chitlang-markhu-kulekhani-trek",
      "godawari-phulchowki-lakuri-bhanjyang-trek",
    ],
    titleSuffix: / Trek$/,
    keywords: (base) => [
      `${base} trek`,
      `${base} hike`,
      `${base} 3 days`,
      "two nights three days hike near Kathmandu",
      "3 day trek near Kathmandu",
      "short trek near Kathmandu",
      "Kathmandu valley rim trek",
    ],
    tag: "3-Day Trek",
  },
  {
    key: "four-day",
    region: { name: "Three Nights Four Days Hike Near Kathmandu", slug: "three-nights-four-days-hike-near-kathmandu" },
    hikes: FOUR_DAY,
    menuPicks: ["kathmandu-valley-rim-trek", "ama-yangri-peak-trek", "helambu-short-trek"],
    titleSuffix: / Trek$/,
    keywords: (base) => [
      `${base} trek`,
      `${base} hike`,
      `${base} 4 days`,
      "three nights four days hike near Kathmandu",
      "4 day trek near Kathmandu",
      "short trek near Kathmandu",
      "4 day trek from Kathmandu",
    ],
    tag: "4-Day Trek",
  },
  {
    key: "pokhara-two-day",
    region: { name: "One Night Two Days Hike Around Pokhara", slug: "one-night-two-days-hike-around-pokhara" },
    hikes: POKHARA_TWO_DAY,
    menuPicks: [
      "australian-camp-dhampus-hike",
      "panchase-bhadaure-hike",
      "ghandruk-village-hike",
      "khumai-danda-short-hike",
      "naudanda-kaskikot-sarangkot-hike",
      "tangting-krapu-danda-hike",
    ],
    titleSuffix: / Hike$/,
    keywords: (base) => [
      `${base} hike`,
      `${base} trek`,
      `${base} 2 days`,
      "one night two days hike around Pokhara",
      "overnight hike Pokhara",
      "short trek from Pokhara",
      "2 day hike Pokhara",
    ],
    tag: "2-Day Hike",
  },
];
