/**
 * The tours the user listed on 2026-11-12, in their order, for /tour:
 * eight groups of multi-city tours, the pilgrim tours, the jeep tours, the
 * complete holiday packages, the educational tour and the family tour. Each
 * group is its own region. Built by
 * `scripts/create-tour-packages.mts --set nepal-tours`.
 */
import type { TourPackage } from "../tour-packages/types";
import { COMBO_TOURS } from "./tours-combos";
import { EDUCATION_TOURS, FAMILY_TOURS, HOLIDAY_TOURS } from "./tours-holiday";
import { JEEP_TOURS } from "./tours-jeep";
import { PILGRIM_TOURS } from "./tours-pilgrim";

export const NEPAL_TOURS: TourPackage[] = [...COMBO_TOURS, ...PILGRIM_TOURS, ...JEEP_TOURS, ...HOLIDAY_TOURS, ...EDUCATION_TOURS, ...FAMILY_TOURS];
