/**
 * Entry tickets around Pokhara for foreign visitors, converted at NPR 135 to
 * the US$. Looked up 2026-11-11 from travel guides and operators, which
 * disagree; where they do, the higher figure is used so the price covers it:
 *
 *   International Mountain Museum   NPR 500 (some sources 400)
 *   Gurkha Memorial Museum          NPR 200
 *   Davis Falls                     NPR 100 (sources 50–100)
 *   Gupteshwor Mahadev Cave         NPR 200 (sources 100–200)
 *   Mahendra Cave                   NPR 100
 *   Bat Cave                        NPR 100 (approximate)
 *   Sarangkot viewpoint             NPR 100 (sources 50–100)
 *   Ratna Mandir                    NPR 300 — UNVERIFIED: the palace has sold
 *                                   tickets since it opened in May 2023, but no
 *                                   source gives the foreigners' price.
 *
 * Bindhyabasini, the Bhimsen and Bhairab temples, Matepani, Bhadrakali,
 * Tal Barahi, the World Peace Pagoda, the Pumdikot Shiva statue and the
 * Tibetan settlements charge nothing.
 *
 * Boats are not tickets, so they are not listed here: a rowing boat with a
 * boatman costs about NPR 500–800 an hour on Phewa Lake, and BOAT is the
 * per-person share a tour's price allows for.
 */
const fee = (item: string, npr: number) => ({ item, usd: Math.round((npr / 135) * 100) / 100 });

export const FEE = {
  mountainMuseum: fee("the International Mountain Museum", 500),
  gurkhaMuseum: fee("the Gurkha Memorial Museum", 200),
  davisFalls: fee("Davis Falls", 100),
  gupteshwor: fee("the Gupteshwor Mahadev Cave", 200),
  mahendraCave: fee("Mahendra Cave", 100),
  batCave: fee("the Bat Cave", 100),
  sarangkot: fee("the Sarangkot viewpoint", 100),
  ratnaMandir: fee("Ratna Mandir", 300),
};

/** A share of a hired rowing boat with boatman, per person; added to the price, not shown as a ticket. */
export const BOAT = { item: "boat", usd: 4 };
