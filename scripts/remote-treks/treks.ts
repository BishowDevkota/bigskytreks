import type { RemoteTrek } from "./define";
import { ANNAPURNA_TREKS } from "./treks-annapurna";
import { DOLPO_TREKS } from "./treks-dolpo";
import { EAST_TREKS } from "./treks-east";
import { FARWEST_TREKS } from "./treks-farwest";
import { KARNALI_TREKS } from "./treks-karnali";
import { KHUMBU_TREKS } from "./treks-khumbu";

export type { RemoteTrek } from "./define";

/**
 * Sections 3–8 of the "Off the Beaten Track" list, in the order the list gives
 * them: Annapurna and Mustang; Dolpo; Kanchenjunga and the east; the Makalu,
 * Everest and Khumbu remote trails; Rara and western Nepal; the far west.
 */
export const REMOTE_TREKS: RemoteTrek[] = [...ANNAPURNA_TREKS, ...DOLPO_TREKS, ...EAST_TREKS, ...KHUMBU_TREKS, ...KARNALI_TREKS, ...FARWEST_TREKS];
