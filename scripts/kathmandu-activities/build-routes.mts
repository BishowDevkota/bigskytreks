/**
 * Build the map lines for the activities that have one, into ./routes/<slug>.json
 * (the day-hike RouteFile shape, read by scripts/create-kathmandu-activities.mts):
 *
 *   - Mountain biking: the stops traced with the OSRM bike profile over
 *     OpenStreetMap and measured against SRTM terrain (../kathmandu-day-hikes/trace.ts).
 *   - Rafting: the OpenStreetMap river line itself, cut between the put-in and
 *     the take-out. The river is fetched from Overpass, which is often at
 *     capacity, so several public mirrors are tried in turn.
 *
 *   npx tsx scripts/kathmandu-activities/build-routes.mts            # only missing files
 *   npx tsx scripts/kathmandu-activities/build-routes.mts --force    # rebuild both
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { measureRoute, type RouteFile } from "../kathmandu-day-hikes/trace";
import { ACTIVITIES } from "./activities";
import { routePath } from "./content";
import { KHADICHAUR, SUKUTE } from "./places";

const FORCE = process.argv.includes("--force");
const UA = { "User-Agent": "BigSkyTreks-ContentScript/1.0" };
const OVERPASS = [
  "https://overpass-api.de/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
];
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

type LngLat = [number, number];

function haversine(a: LngLat, b: LngLat) {
  const R = 6371000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const h =
    Math.sin(toRad(b[1] - a[1]) / 2) ** 2 + Math.cos(toRad(a[1])) * Math.cos(toRad(b[1])) * Math.sin(toRad(b[0] - a[0]) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

async function overpass(query: string): Promise<any> {
  for (const url of OVERPASS) {
    try {
      const res = await fetch(url, { method: "POST", headers: UA, body: new URLSearchParams({ data: query }) });
      const text = await res.text();
      if (res.ok && text.startsWith("{")) return JSON.parse(text);
      console.log(`  ${new URL(url).host}: ${res.status}, trying the next mirror`);
    } catch (err) {
      console.log(`  ${new URL(url).host}: ${(err as Error).message}, trying the next mirror`);
    }
    await sleep(2000);
  }
  throw new Error("every Overpass mirror failed; try again later");
}

/** The Bhote Koshi / Sun Koshi from the Tibetan border down past Sukute, chained into one downstream line. */
async function riverLine(): Promise<LngLat[]> {
  const j = await overpass(
    `[out:json][timeout:90];way["waterway"="river"]["name:en"~"Bhote Koshi|Sunkoshi"](27.68,85.70,27.95,85.98);out geom;`,
  );
  const ways: LngLat[][] = j.elements.map((e: any) => e.geometry.map((g: any) => [g.lon, g.lat] as LngLat));
  // The most upstream way is the one whose start no other way ends at.
  const head = ways.find((w) => !ways.some((o) => o !== w && haversine(o.at(-1)!, w[0]) < 30));
  if (!head) throw new Error("could not find the head of the river");
  const chain = [...head];
  const used = new Set([head]);
  for (;;) {
    const next = ways.find((w) => !used.has(w) && haversine(w[0], chain.at(-1)!) < 30);
    if (!next) break;
    used.add(next);
    chain.push(...next.slice(1));
  }
  return chain;
}

async function raftingRoute(slug: string): Promise<RouteFile> {
  const chain = await riverLine();
  const nearest = (s: { lat: number; lng: number }) => {
    let best = 0;
    for (let i = 1; i < chain.length; i++) if (haversine(chain[i], [s.lng, s.lat]) < haversine(chain[best], [s.lng, s.lat])) best = i;
    const off = haversine(chain[best], [s.lng, s.lat]);
    if (off > 300) throw new Error(`${slug}: ${JSON.stringify(s)} is ${Math.round(off)} m from the river line`);
    return best;
  };
  const from = nearest(KHADICHAUR);
  const to = nearest(SUKUTE);
  if (to <= from) throw new Error(`${slug}: the take-out is not downstream of the put-in`);
  const line = chain.slice(from, to + 1).map(([lng, lat]) => [Number(lng.toFixed(5)), Number(lat.toFixed(5))] as LngLat);
  let distance = 0;
  for (let i = 1; i < line.length; i++) distance += haversine(line[i - 1], line[i]);
  return {
    slug,
    distanceKm: Number((distance / 1000).toFixed(1)),
    ascentM: 0,
    descentM: KHADICHAUR.elevation - SUKUTE.elevation,
    terrainMax: KHADICHAUR.elevation,
    terrainMin: SUKUTE.elevation,
    geojson: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: line } },
    builtAt: new Date().toISOString(),
  };
}

async function main() {
  for (const a of ACTIVITIES.filter((x) => x.hasRoute)) {
    const file = routePath(a.slug);
    if (!FORCE && existsSync(file)) {
      console.log(`${a.slug.padEnd(40)} kept (use --force to rebuild)`);
      continue;
    }
    mkdirSync(dirname(file), { recursive: true });
    const r = /rafting/.test(a.slug) ? await raftingRoute(a.slug) : await measureRoute({ slug: a.slug, stops: a.stops }, "bike");
    writeFileSync(file, JSON.stringify(r, null, 1) + "\n");
    console.log(
      `${a.slug.padEnd(40)} ${String(r.distanceKm).padStart(5)} km  +${r.ascentM} / -${r.descentM} m  ` +
        `terrain ${r.terrainMin}–${r.terrainMax} m  ${r.geojson?.geometry.coordinates.length ?? 0} pts`,
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
