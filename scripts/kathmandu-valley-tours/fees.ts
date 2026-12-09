/**
 * Entry tickets for foreign (non-SAARC) visitors, converted at NPR 135 to the
 * US$. Looked up 2026-11-11; no official schedule exists, so these are the
 * figures most sources agree on:
 *
 *   Kathmandu Durbar Square   NPR 1,000 (includes the palace museum)
 *   Swayambhunath             NPR 200
 *   Pashupatinath             NPR 1,000
 *   Boudhanath                NPR 400
 *   Patan Durbar Square       NPR 1,000 (includes the Patan Museum)
 *   Golden Temple, Patan      NPR 100 (outside the square, charged separately)
 *   Bhaktapur Durbar Square   NPR 1,800 (raised from 1,500 in January 2023)
 *   Changu Narayan            NPR 350
 *   Indreshwar Mahadev and the Panauti Museum   about NPR 300
 *
 * Kirtipur, Chobhar, Bungamati, Khokana, Kopan, Budhanilkantha, Pharping,
 * Dakshinkali and Balthali charge no fixed fee. Kirtipur's council voted for a
 * tourist fee in 2014; nothing confirms it was ever collected.
 */
const fee = (item: string, npr: number) => ({ item, usd: Math.round((npr / 135) * 100) / 100 });

export const FEE = {
  kathmanduDurbar: fee("Kathmandu Durbar Square", 1000),
  swayambhu: fee("Swayambhunath", 200),
  pashupati: fee("Pashupatinath", 1000),
  boudha: fee("Boudhanath", 400),
  patan: fee("Patan Durbar Square and the Patan Museum", 1000),
  goldenTemple: fee("the Golden Temple", 100),
  bhaktapur: fee("Bhaktapur Durbar Square", 1800),
  changu: fee("Changu Narayan", 350),
  panauti: fee("the Indreshwar Mahadev temple and Panauti Museum", 300),
};
