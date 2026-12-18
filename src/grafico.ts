// grafico.ts — deterministic glass-court chart of the demo points.
import { analyze, demoInput } from "./padel.ts";

export function graficoSvg(): string {
  const r = analyze(demoInput());
  const bars: Array<[string, number, string]> = [
    ["both net", r.byFormation.both_net?.pct ?? 0, "#34d399"],
    ["one up", r.byFormation.one_up?.pct ?? 0, "#22d3ee"],
    ["both back", r.byFormation.both_back?.pct ?? 0, "#facc15"],
    ["lob", r.byShot.lob?.pct ?? 0, "#f472b6"],
    ["wall", r.byShot.wall?.pct ?? 0, "#a78bfa"],
  ];
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 460" role="img" aria-label="Padel win percentage by pattern">`;
  s += `<rect width="880" height="460" fill="#04140e"/>`;
  s += `<text x="40" y="46" font-family="sans-serif" font-size="24" font-weight="700" fill="#ecfdf5">ARA 1725 — Win % by pattern</text>`;
  s += `<text x="40" y="76" font-family="sans-serif" font-size="15" fill="#9fd8bb">${r.total} points · won ${r.wonPct}% · best ${r.bestShot} · call ${r.recommendation}</text>`;
  s += `<rect x="70" y="110" width="740" height="250" rx="16" fill="rgba(52,211,153,.10)" stroke="#ecfdf5" stroke-width="3"/>`;
  s += `<rect x="70" y="110" width="150" height="250" fill="rgba(34,211,238,.16)"/><rect x="660" y="110" width="150" height="250" fill="rgba(34,211,238,.16)"/>`;
  s += `<rect x="434" y="100" width="12" height="270" fill="#facc15"/>`;
  bars.forEach(([label, pct, color], i) => {
    const x = 120 + i * 140, h = pct / 100 * 190;
    s += `<rect x="${x}" y="${330 - h}" width="76" height="${h}" rx="12" fill="${color}"/>`;
    s += `<text x="${x + 38}" y="${318 - h}" font-family="sans-serif" font-size="19" font-weight="800" fill="#ecfdf5" text-anchor="middle">${pct}%</text>`;
    s += `<text x="${x + 38}" y="392" font-family="sans-serif" font-size="15" fill="#9fd8bb" text-anchor="middle">${label}</text>`;
  });
  s += `<path d="M120 320 Q440 120 770 310" fill="none" stroke="#facc15" stroke-width="4" stroke-dasharray="9 9" opacity=".7"/>`;
  s += `</svg>\n`;
  return s;
}
