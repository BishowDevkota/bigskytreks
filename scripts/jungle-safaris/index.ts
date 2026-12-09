/**
 * The jungle safaris on /activities, in the order the user listed them:
 * Chitwan from Kathmandu, Chitwan from Pokhara, Bardia from Kathmandu, Bardia
 * from Pokhara. Each park is its own region; built by
 * `scripts/create-tour-packages.mts --set jungle-safari`.
 */
import type { TourPackage } from "../tour-packages/types";
import { BARDIA_REGION, bardiaSafari } from "./bardia";
import { CHITWAN_REGION, chitwanSafari } from "./chitwan";

export { BARDIA_REGION, CHITWAN_REGION };

export const JUNGLE_SAFARIS: TourPackage[] = [
  chitwanSafari("kathmandu", 1),
  chitwanSafari("kathmandu", 2),
  chitwanSafari("kathmandu", 3),
  chitwanSafari("pokhara", 1),
  chitwanSafari("pokhara", 2),
  chitwanSafari("pokhara", 3),
  bardiaSafari("kathmandu", 2),
  bardiaSafari("kathmandu", 3),
  bardiaSafari("kathmandu", 4),
  bardiaSafari("pokhara", 2),
  bardiaSafari("pokhara", 3),
  bardiaSafari("pokhara", 4),
];
