// padel.ts — ARA 1725 Padel Tactics Board core.
// Win percentage by formation, shot and zone over logged points, wall-play
// success off the glass, best/leakiest patterns and a tactical call.
// Local only, zero dependencies.

export interface Point {
  formation: string; // both_net|one_up|both_back
  shot: string;      // lob|bandeja|vibora|volley|wall|smash|drop
  zone: string;      // net|mid|back|glass
  won: boolean;
}
export interface Bucket { total: number; won: number; pct: number }
export interface Report {
  total: number; wonPct: number;
  byFormation: Record<string, Bucket>;
  byShot: Record<string, Bucket>;
  byZone: Record<string, Bucket>;
  bestShot: string; leakShot: string;
  recommendation: string; lines: string[];
}

const FORMATIONS = ["both_net", "one_up", "both_back"];
const SHOTS = ["lob", "bandeja", "vibora", "volley", "wall", "smash", "drop"];
const ZONES = ["net", "mid", "back", "glass"];

export class PadelError extends Error {}

function bucketize(points: Point[], key: "formation" | "shot" | "zone"): Record<string, Bucket> {
  const out: Record<string, Bucket> = {};
  for (const p of points) {
    const k = p[key];
    out[k] = out[k] ?? { total: 0, won: 0, pct: 0 };
    out[k].total += 1;
    if (p.won) out[k].won += 1;
  }
  for (const k of Object.keys(out)) out[k].pct = Math.round(out[k].won / out[k].total * 100);
  return out;
}

export function analyze(data: unknown): Report {
  const points = (data as { points?: Point[] })?.points;
  if (!Array.isArray(points) || points.length === 0)
    throw new PadelError('input must be {"points":[...]} with at least one point');
  for (const p of points) {
    if (!FORMATIONS.includes(p.formation)) throw new PadelError(`formation must be ${FORMATIONS.join("|")}`);
    if (!SHOTS.includes(p.shot)) throw new PadelError(`shot must be ${SHOTS.join("|")}`);
    if (!ZONES.includes(p.zone)) throw new PadelError(`zone must be ${ZONES.join("|")}`);
    if (typeof p.won !== "boolean") throw new PadelError("won must be boolean");
  }
  const byFormation = bucketize(points, "formation");
  const byShot = bucketize(points, "shot");
  const byZone = bucketize(points, "zone");
  const wonPct = Math.round(points.filter(p => p.won).length / points.length * 100);
  const shotKeys = Object.keys(byShot).filter(k => byShot[k].total >= 2);
  const pool = shotKeys.length ? shotKeys : Object.keys(byShot);
  const bestShot = pool.reduce((a, b) => byShot[b].pct > byShot[a].pct ? b : a, pool[0]);
  const leakShot = pool.reduce((a, b) => byShot[b].pct < byShot[a].pct ? b : a, pool[0]);
  let recommendation = "balanced";
  if (byShot.lob && byShot.lob.total >= 3 && byShot.lob.pct < 45) recommendation = "lob";
  else if (byShot.wall && byShot.wall.total >= 3 && byShot.wall.pct < 45) recommendation = "wall";
  else if (byFormation.both_net && byFormation.both_net.pct >= 65) recommendation = "net";
  const fmt = (b?: Bucket) => b ? `${b.won}/${b.total} · ${b.pct}%` : "0/0 · 0%";
  const lines = [
    `${points.length} points · won ${wonPct}%`,
    `both at net ${fmt(byFormation.both_net)} · one up ${fmt(byFormation.one_up)} · both back ${fmt(byFormation.both_back)}`,
    `best shot ${bestShot} ${fmt(byShot[bestShot])} · leakiest ${leakShot} ${fmt(byShot[leakShot])}`,
    `lob ${fmt(byShot.lob)} · wall ${fmt(byShot.wall)} · glass zone ${fmt(byZone.glass)}`,
    `tactical call: ${recommendation}`,
  ];
  return { total: points.length, wonPct, byFormation, byShot, byZone,
           bestShot, leakShot, recommendation, lines };
}

export function reportJson(r: Report): unknown {
  const fmt = (b?: Bucket) => b ? `${b.won}/${b.total} · ${b.pct}%` : "0/0 · 0%";
  return {
    metrics: [
      { k: "won", v: `${r.wonPct}%` },
      { k: "net", v: `${r.byFormation.both_net?.pct ?? 0}%` },
      { k: "wall", v: `${r.byShot.wall?.pct ?? 0}%` },
      { k: "points", v: String(r.total) },
    ],
    rows: [
      { k: "both_net", v: fmt(r.byFormation.both_net) },
      { k: "one_up", v: fmt(r.byFormation.one_up) },
      { k: "both_back", v: fmt(r.byFormation.both_back) },
      { k: "best_shot", v: `${r.bestShot} · ${fmt(r.byShot[r.bestShot])}` },
      { k: "leak_shot", v: `${r.leakShot} · ${fmt(r.byShot[r.leakShot])}` },
      { k: "lob", v: fmt(r.byShot.lob) },
      { k: "warning", v: "@rec_" + r.recommendation },
    ],
    hero: {
      values: [r.byFormation.both_net?.pct ?? 0, r.byFormation.one_up?.pct ?? 0,
               r.byFormation.both_back?.pct ?? 0, r.byShot.lob?.pct ?? 0, r.byShot.wall?.pct ?? 0],
      labels: ["both_net", "one_up", "both_back", "lob", "wall"],
    },
  };
}

export function demoInput(): { points: Point[] } {
  const raw: Array<[string, string, string, boolean]> = [
    ["both_net", "volley", "net", true], ["both_net", "bandeja", "mid", true],
    ["one_up", "lob", "back", true], ["both_back", "wall", "glass", false],
    ["both_net", "vibora", "mid", true], ["one_up", "drop", "net", false],
    ["both_net", "smash", "net", true], ["both_back", "lob", "back", true],
    ["one_up", "wall", "glass", true], ["both_net", "volley", "net", false],
    ["both_net", "bandeja", "mid", true], ["both_back", "wall", "glass", true],
    ["one_up", "lob", "back", false], ["both_net", "vibora", "mid", false],
    ["both_net", "smash", "net", true], ["one_up", "volley", "net", true],
  ];
  return { points: raw.map(([formation, shot, zone, won]) => ({ formation, shot, zone, won })) };
}
