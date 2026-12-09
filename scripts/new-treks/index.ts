import {
  ABC_KHOPRA_TREKS,
  ABC_MARDI_TREKS,
  ABC_POKHARA_TREKS,
  ABC_POON_HILL_MARDI_TREKS,
  ABC_POON_HILL_TREKS,
} from "./annapurna-base-camp";
import { ABC_TREKS, EXIT_POINT_TREKS, MARDI_ABC_TREKS, MARDI_TREKS } from "./annapurna-circuit";
import { GHANDRUK_ASTAM_TREKS } from "./ghandruk-astam";
import { MARDI_HIMAL_TREKS } from "./mardi-himal";
import { NAR_PHU_TREKS } from "./nar-phu";
import { FOOTHILL_TREKS, POON_HILL_MARDI_TREKS, POON_HILL_TREKS } from "./poon-hill";
import { TILICHO_ABC_MARDI_TREKS, TILICHO_ABC_TREKS, TILICHO_EXIT_TREKS, TILICHO_MARDI_TREKS } from "./tilicho";
import type { TrekDef } from "./types";

/**
 * Every trek defined here is created by scripts/create-new-treks.mts. A slug
 * that already exists in the database is skipped, so the list can be re-run
 * safely and new treks appended to it over time.
 */
export const ALL_NEW_TREKS: TrekDef[] = [
  ...EXIT_POINT_TREKS,
  ...MARDI_TREKS,
  ...ABC_TREKS,
  ...MARDI_ABC_TREKS,
  ...TILICHO_EXIT_TREKS,
  ...TILICHO_MARDI_TREKS,
  ...TILICHO_ABC_TREKS,
  ...TILICHO_ABC_MARDI_TREKS,
  ...ABC_POKHARA_TREKS,
  ...ABC_POON_HILL_TREKS,
  ...ABC_MARDI_TREKS,
  ...ABC_POON_HILL_MARDI_TREKS,
  ...ABC_KHOPRA_TREKS,
  ...POON_HILL_TREKS,
  ...POON_HILL_MARDI_TREKS,
  ...FOOTHILL_TREKS,
  ...GHANDRUK_ASTAM_TREKS,
  ...MARDI_HIMAL_TREKS,
  ...NAR_PHU_TREKS,
];
