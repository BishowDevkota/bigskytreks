/**
 * Trace and measure each day of the overnight hikes, using the day-hike route
 * tracer (OSRM foot routing over OpenStreetMap, SRTM terrain). Writes
 * ./routes/<slug>-<day>.json, which the create script reads.
 *
 *   npx tsx scripts/multi-day-hikes/build-routes.mts            # every day without a route file
 *   npx tsx scripts/multi-day-hikes/build-routes.mts --force    # rebuild them all
 *   npx tsx scripts/multi-day-hikes/build-routes.mts <slug> ... # just these hikes (always rebuilt)
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { measureRoute } from "../kathmandu-day-hikes/trace";
import { routePath } from "./content";
import { SETS } from "./sets";

const args = process.argv.slice(2);
const FORCE = args.includes("--force");
const only = new Set(args.filter((a) => !a.startsWith("--")));
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const HIKES = SETS.flatMap((s) => s.hikes);

async function main() {
  const unknown = [...only].filter((s) => !HIKES.some((h) => h.slug === s));
  if (unknown.length) throw new Error(`unknown slug(s): ${unknown.join(", ")}`);
  let built = 0;
  for (const h of HIKES) {
    if (only.size && !only.has(h.slug)) continue;
    for (const [i, leg] of h.days.entries()) {
      const file = routePath(h.slug, i + 1);
      if (!only.size && !FORCE && existsSync(file)) continue;
      mkdirSync(dirname(file), { recursive: true });
      const r = await measureRoute({ slug: `${h.slug}-${i + 1}`, stops: leg.stops, nudges: leg.nudges, untraced: leg.untraced });
      writeFileSync(file, JSON.stringify(r, null, 1) + "\n");
      built++;
      console.log(
        `${`${h.slug} day ${i + 1}`.padEnd(62)} ${String(r.distanceKm).padStart(5)} km  +${r.ascentM} / -${r.descentM} m  ` +
          `terrain ${r.terrainMin}–${r.terrainMax} m  ${r.geojson ? `${r.geojson.geometry.coordinates.length} pts` : "untraced"}  walk ${leg.walkHours.join("–")} h`,
      );
      await sleep(1200);
    }
  }
  if (!built) console.log("Every day already has a route file (use --force to rebuild).");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
