/**
 * The tours of "City Tour in Kathmandu Valley", in the order the user listed them.
 */
import { completeTour } from "./complete";
import { pilgrimageTour, unescoTour } from "./kathmandu";
import { bhaktapurTour, patanTour } from "./patan-bhaktapur";
import type { ValleyTour } from "./types";
import { khokanaBungamatiTour, kirtipurTour, panautiTour } from "./villages";

export const TOURS: ValleyTour[] = [
  unescoTour,
  pilgrimageTour,
  bhaktapurTour,
  patanTour,
  khokanaBungamatiTour,
  kirtipurTour,
  panautiTour,
  completeTour,
];
