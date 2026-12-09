/** The tours of "Pokhara City Tour", in the order the user listed them. */
import type { ValleyTour } from "../kathmandu-valley-tours/types";
import { completeTour, fullDayTour, halfDayTour, heritageTour } from "./city-tours-a";
import { lakeTour, monasteriesTour, natureTour, templeTour, templesMonasteriesTour } from "./city-tours-b";

export const POKHARA_TOURS: ValleyTour[] = [
  halfDayTour,
  fullDayTour,
  heritageTour,
  completeTour,
  natureTour,
  templesMonasteriesTour,
  lakeTour,
  monasteriesTour,
  templeTour,
];
