// servidor.ts — local HTTP server, 127.0.0.1 only, zero dependencies.
import { createServer } from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { analyze, demoInput, reportJson, PadelError } from "./padel.ts";
import { PAGE } from "./pagina.ts";

export const PORTA_PADRAO = 17250;
export const VERSAO = "1.0.0";

function json(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

async function lerCorpo(req: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    total += (chunk as Buffer).length;
    if (total > 1_000_000) throw new PadelError("request body too large (max 1 MB)");
    chunks.push(chunk as Buffer);
  }
  return Buffer.concat(chunks).toString("utf-8");
}

export function criarServidor(): Server {
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        res.end(PAGE);
      } else if (req.method === "GET" && url.pathname === "/api/health") {
        json(res, 200, { ok: true, agente: "ara1725", porta: PORTA_PADRAO });
      } else if (req.method === "GET" && url.pathname === "/api/demo") {
        json(res, 200, reportJson(analyze(demoInput())));
      } else if (req.method === "POST" && url.pathname === "/api/analyze") {
        let parsed: unknown;
        try { parsed = JSON.parse(await lerCorpo(req)); }
        catch (e) {
          if (e instanceof PadelError) throw e;
          throw new PadelError("request body must be valid JSON");
        }
        json(res, 200, reportJson(analyze(parsed)));
      } else {
        json(res, 404, { ok: false, error: "not found" });
      }
    } catch (e) {
      json(res, e instanceof PadelError ? 400 : 500,
           { ok: false, error: e instanceof Error ? e.message : String(e) });
    }
  });
}

export function servir(porta = PORTA_PADRAO): Server {
  const server = criarServidor();
  server.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 1725 Padel Tactics Board ${VERSAO} at http://127.0.0.1:${porta}/ (local only)`);
  });
  return server;
}
