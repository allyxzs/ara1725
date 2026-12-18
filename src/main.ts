// main.ts — CLI of ARA 1725 Padel Tactics Board.
//   bin/ara1725 demo | analyze exemplo/pontos.json | grafico [out.svg] | serve | --version
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analyze, demoInput, PadelError } from "./padel.ts";
import { graficoSvg } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

function show(lines: string[]): void {
  console.log("ARA 1725 — Padel Tactics Board (demo, 2026-12-18)");
  for (const line of lines) console.log(line);
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "version") {
      console.log(`ara1725 ${VERSAO}`);
    } else if (cmd === "demo" || cmd === undefined) {
      show(analyze(demoInput()).lines);
    } else if (cmd === "analyze") {
      const file = rest.find(a => !a.startsWith("--"));
      if (!file) throw new PadelError("usage: ara1725 analyze exemplo/pontos.json");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new PadelError(`could not read JSON from ${file}: ${(e as Error).message}`); }
      show(analyze(parsed).lines);
    } else if (cmd === "grafico") {
      const file = rest.find(a => !a.startsWith("--"));
      if (file) { writeFileSync(file, graficoSvg()); console.log(`wrote ${file}`); }
      else process.stdout.write(graficoSvg());
    } else if (cmd === "serve") {
      servir(PORTA_PADRAO);
    } else {
      console.error(`unknown command: ${cmd}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
