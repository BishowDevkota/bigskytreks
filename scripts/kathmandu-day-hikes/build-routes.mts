/**
 * Trace each day hike on the OpenStreetMap foot network and measure it.
 *
 * For every hike in ./hikes, the stops (and any routing nudges) are routed
 * with the public OSRM foot profile (routing.openstreetmap.de), the line is
 * sampled every ~120 m against SRTM 30 m terrain (OpenTopoData), and the
 * result is written to ./routes/<slug>.json: the GeoJSON line for the map plus
 * distance, total ascent and descent, and the terrain high and low points.
 * The create script reads those files, so it never needs the network.
 *
 *   npx tsx scripts/kathmandu-day-hikes/build-routes.mts            # every hike without a route file
 *   npx tsx scripts/kathmandu-day-hikes/build-routes.mts --force    # rebuild them all
 *   npx tsx scripts/kathmandu-day-hikes/build-routes.mts <slug> ... # just these (always rebuilt)
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { POKHARA_DAY_HIKES } from "../pokhara/day-hikes";
import { HIKES as KATHMANDU_HIKES } from "./hikes";
import { measureRoute } from "./trace";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "routes");
const args = process.argv.slice(2);
const FORCE = args.includes("--force");
const only = new Set(args.filter((a) => !a.startsWith("--")));
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Every day hike, Kathmandu and Pokhara; their route files share ./routes. */
const HIKES = [...KATHMANDU_HIKES, ...POKHARA_DAY_HIKES];

async function main() {
  mkdirSync(OUT, { recursive: true });
  const wanted = HIKES.filter((h) => (only.size ? only.has(h.slug) : FORCE || !existsSync(join(OUT, `${h.slug}.json`))));
  if (only.size && wanted.length !== only.size) throw new Error(`unknown slug(s): ${[...only].filter((s) => !HIKES.some((h) => h.slug === s)).join(", ")}`);
  for (const h of wanted) {
    const r = await measureRoute(h);
    writeFileSync(join(OUT, `${h.slug}.json`), JSON.stringify(r, null, 1) + "\n");
    const pts = r.geojson ? `${r.geojson.geometry.coordinates.length} pts` : "untraced";
    console.log(
      `${h.slug.padEnd(58)} ${String(r.distanceKm).padStart(5)} km  +${r.ascentM} / -${r.descentM} m  ` +
        `terrain ${r.terrainMin}–${r.terrainMax} m  ${pts}  walk ${h.walkHours.join("–")} h`,
    );
    await sleep(1200);
  }
  if (!wanted.length) console.log("Every hike already has a route file (use --force to rebuild).");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
