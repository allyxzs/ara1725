import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, demoInput, reportJson, PadelError } from "../src/padel.ts";
import { graficoSvg } from "../src/grafico.ts";
import { criarServidor } from "../src/servidor.ts";

test("demo math", () => {
  const r = analyze(demoInput());
  assert.equal(r.total, 16);
  assert.equal(r.wonPct, 69);
  assert.equal(r.byFormation.both_net.total, 8);
  assert.equal(r.byFormation.both_net.pct, 75);
  assert.equal(r.byShot.wall.pct, 67);
  assert.equal(r.recommendation, "net");
});

test("recommendations", () => {
  const leakyLob = { points: [
    { formation: "one_up", shot: "lob", zone: "back", won: false },
    { formation: "one_up", shot: "lob", zone: "back", won: false },
    { formation: "both_back", shot: "lob", zone: "back", won: false },
    { formation: "both_net", shot: "volley", zone: "net", won: true },
  ]};
  assert.equal(analyze(leakyLob).recommendation, "lob");
});

test("errors", () => {
  assert.throws(() => analyze({ points: [] }), PadelError);
  assert.throws(() => analyze({ points: [{ formation: "x", shot: "lob", zone: "back", won: true }] }), PadelError);
  assert.throws(() => analyze(null), PadelError);
});

test("chart deterministic and example file", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.match(graficoSvg(), /both net/);
  const example = JSON.parse(readFileSync(new URL("../exemplo/pontos.json", import.meta.url), "utf-8"));
  assert.equal(analyze(example).total, 16);
  const j = reportJson(analyze(demoInput())) as { metrics: unknown[]; rows: unknown[] };
  assert.equal(j.metrics.length, 4);
  assert.equal(j.rows.length, 7);
});

test("server health and demo", async () => {
  const server = criarServidor();
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  try {
    const addr = server.address() as { port: number };
    const health = await (await fetch(`http://127.0.0.1:${addr.port}/api/health`)).json() as
      { ok: boolean; agente: string; porta: number };
    assert.deepEqual(health, { ok: true, agente: "ara1725", porta: 17250 });
    const demo = await (await fetch(`http://127.0.0.1:${addr.port}/api/demo`)).json() as
      { metrics: Array<{ v: string }> };
    assert.equal(demo.metrics[0].v, "69%");
  } finally {
    server.close();
  }
});
