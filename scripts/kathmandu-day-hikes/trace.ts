/**
 * The route tracer behind every hike map: routes a hike's stops with the
 * public OSRM foot profile (routing.openstreetmap.de), samples the line every
 * ~120 m against SRTM 30 m terrain (OpenTopoData), and returns the GeoJSON
 * line with distance, total ascent and descent, and the terrain high and low.
 * Used by ./build-routes.mts and ../multi-day-hikes/build-routes.mts.
 */
import type { DayHike } from "./types";

const UA = { "User-Agent": "BigSkyTreks-ContentScript/1.0" };

export type RouteFile = {
  slug: string;
  /** Kilometres along the traced line. */
  distanceKm: number;
  /** Metres climbed and descended, from the smoothed terrain profile. */
  ascentM: number;
  descentM: number;
  terrainMax: number;
  terrainMin: number;
  /** Simplified line, [lng, lat] pairs, ready for the map; null for an untraced hike. */
  geojson: { type: "Feature"; properties: Record<string, never>; geometry: { type: "LineString"; coordinates: [number, number][] } } | null;
  builtAt: string;
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Anything with stops to trace: a day hike, or one day of a two-day hike (../two-day-hikes). */
export type Traceable = Pick<DayHike, "slug" | "stops" | "nudges" | "untraced">;

function haversine(a: [number, number], b: [number, number]) {
  const R = 6371000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b[1] - a[1]);
  const dLng = toRad(b[0] - a[0]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[1])) * Math.cos(toRad(b[1])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/**
 * Douglas–Peucker in rough metres; keeps the line light enough to store on the
 * trek row. A loop is split at its farthest point first, because the baseline
 * from start to finish has no length.
 */
function simplify(pts: [number, number][], tolerance = 6): [number, number][] {
  if (pts.length < 3) return pts;
  if (haversine(pts[0], pts.at(-1)!) < 50) {
    let far = 1;
    for (let i = 1; i < pts.length; i++) if (haversine(pts[0], pts[i]) > haversine(pts[0], pts[far])) far = i;
    return [...simplifyOpen(pts.slice(0, far + 1), tolerance), ...simplifyOpen(pts.slice(far), tolerance).slice(1)];
  }
  return simplifyOpen(pts, tolerance);
}

function simplifyOpen(pts: [number, number][], tolerance: number): [number, number][] {
  if (pts.length < 3) return pts.map(([lng, lat]) => [Number(lng.toFixed(5)), Number(lat.toFixed(5))]);
  const k = Math.cos((pts[0][1] * Math.PI) / 180);
  const xy = pts.map(([lng, lat]) => [lng * 111320 * k, lat * 110540]);
  const keep = new Array(pts.length).fill(false);
  keep[0] = keep[pts.length - 1] = true;
  const stack: [number, number][] = [[0, pts.length - 1]];
  while (stack.length) {
    const [s, e] = stack.pop()!;
    let max = 0;
    let idx = -1;
    const [x1, y1] = xy[s];
    const [x2, y2] = xy[e];
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    for (let i = s + 1; i < e; i++) {
      const d = Math.abs((y2 - y1) * xy[i][0] - (x2 - x1) * xy[i][1] + x2 * y1 - y2 * x1) / len;
      if (d > max) {
        max = d;
        idx = i;
      }
    }
    if (max > tolerance && idx > 0) {
      keep[idx] = true;
      stack.push([s, idx], [idx, e]);
    }
  }
  return pts.filter((_, i) => keep[i]).map(([lng, lat]) => [Number(lng.toFixed(5)), Number(lat.toFixed(5))]);
}

/** Points every `step` metres along the line. */
function resample(line: [number, number][], step: number): [number, number][] {
  const out: [number, number][] = [line[0]];
  let carry = 0;
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1];
    const b = line[i];
    const seg = haversine(a, b);
    let pos = step - carry;
    while (pos <= seg) {
      const t = pos / seg;
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      pos += step;
    }
    carry = (carry + seg) % step;
  }
  out.push(line.at(-1)!);
  return out;
}

/** OSRM profile on routing.openstreetmap.de: walking trails, or tracks and roads a bike can ride. */
export type Profile = "foot" | "bike";

async function route(h: Traceable, profile: Profile): Promise<[number, number][]> {
  const pts: [number, number][] = [];
  h.stops.forEach((s, i) => {
    pts.push([s.lng, s.lat]);
    for (const n of h.nudges ?? []) if (n.after === i) pts.push([n.lng, n.lat]);
  });
  const url =
    `https://routing.openstreetmap.de/routed-${profile}/route/v1/${profile}/` +
    pts.map(([lng, lat]) => `${lng},${lat}`).join(";") +
    "?overview=full&geometries=geojson&continue_straight=false";
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(url, { headers: UA });
    if (res.ok) {
      const j = (await res.json()) as any;
      if (j.code !== "Ok") throw new Error(`${h.slug}: routing said ${j.code} ${j.message ?? ""}`);
      return j.routes[0].geometry.coordinates;
    }
    await sleep(3000 * (attempt + 1));
  }
  throw new Error(`${h.slug}: routing failed`);
}

async function elevations(pts: [number, number][]): Promise<number[]> {
  const out: number[] = [];
  for (let i = 0; i < pts.length; i += 100) {
    const chunk = pts.slice(i, i + 100);
    const url = "https://api.opentopodata.org/v1/srtm30m?locations=" + chunk.map(([lng, lat]) => `${lat.toFixed(5)},${lng.toFixed(5)}`).join("|");
    let j: any;
    for (let attempt = 0; attempt < 4 && !j; attempt++) {
      const res = await fetch(url, { headers: UA });
      if (res.ok) j = await res.json();
      else await sleep(2000 * (attempt + 1));
    }
    if (!j) throw new Error("elevation lookup failed");
    out.push(...j.results.map((r: any) => r.elevation as number));
    await sleep(1100); // OpenTopoData's public limit is one call a second
  }
  return out;
}

/**
 * Trace and measure one route. Exported for the two-day hikes, which trace each
 * day separately, and for the mountain bike ride in ../kathmandu-activities.
 */
export async function measureRoute(h: Traceable, profile: Profile = "foot"): Promise<RouteFile> {
  if (h.untraced) {
    // Terrain along straight lines between the pins: only the high and low points are used.
    const raw = await elevations(resample(h.stops.map((s) => [s.lng, s.lat] as [number, number]), 120));
    return {
      slug: h.slug,
      distanceKm: h.untraced.km,
      ascentM: h.untraced.ascentM,
      descentM: h.untraced.descentM,
      terrainMax: Math.round(Math.max(...raw)),
      terrainMin: Math.round(Math.min(...raw)),
      geojson: null,
      builtAt: new Date().toISOString(),
    };
  }
  const line = await route(h, profile);
  let distance = 0;
  for (let i = 1; i < line.length; i++) distance += haversine(line[i - 1], line[i]);
  const samples = resample(line, 120);
  const raw = await elevations(samples);
  // A 3-point moving average takes out SRTM noise that would otherwise inflate the ascent.
  const ele = raw.map((_, i) => {
    const w = raw.slice(Math.max(0, i - 1), i + 2);
    return w.reduce((a, b) => a + b, 0) / w.length;
  });
  let up = 0;
  let down = 0;
  for (let i = 1; i < ele.length; i++) {
    const d = ele[i] - ele[i - 1];
    if (d > 0) up += d;
    else down -= d;
  }
  return {
    slug: h.slug,
    distanceKm: Number((distance / 1000).toFixed(1)),
    ascentM: Math.round(up / 10) * 10,
    descentM: Math.round(down / 10) * 10,
    terrainMax: Math.round(Math.max(...raw)),
    terrainMin: Math.round(Math.min(...raw)),
    geojson: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: simplify(line) } },
    builtAt: new Date().toISOString(),
  };
}

