<p align="center"><img src="assets/demo.gif" alt="ARA 1725 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1725 logo" width="120"></p>

# ARA 1725 — Quadro Tático de Padel

**Domine a rede, respeite o vidro, lob com intenção.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1725/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1725 analisa pontos de padel registrados por formação (ambos na rede, um na frente, ambos atrás), golpe (lob, bandeja, víbora, voleio, parede, smash, curta) e zona: percentual de vitória em tudo, padrões melhores e mais vazantes, acerto no jogo de vidro e recomendação tática para o próximo jogo.

- Herói quadra-de-vidro com controle explorador e barras de vitória por formação
- Análise de formação, golpe e zona com acerto no vidro, totalmente testável
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística

## Interface

![ARA 1725](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (Node 22+, TypeScript type stripping, zero dependencies)

```bash
./bin/ara1725 demo
./bin/ara1725 analyze exemplo/pontos.json
./bin/ara1725 grafico assets/grafico.svg
./bin/ara1725 serve   # http://127.0.0.1:17250
make check
```

## Demo determinística

```text
ARA 1725 — Padel Tactics Board (demo, 2026-12-18)
16 points · won 69%
both at net 6/8 · 75% · one up 3/5 · 60% · both back 2/3 · 67%
best shot bandeja 2/2 · 100% · leakiest vibora 1/2 · 50%
lob 2/3 · 67% · wall 2/3 · 67% · glass zone 2/3 · 67%
tactical call: net
```

## Exemplo de entrada

[`exemplo/pontos.json`](exemplo/pontos.json) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1725","porta":17250}` |
| GET | `/api/demo` | demo determinística |
| POST | `/api/analyze` | analisa seu JSON |

## Testes

```bash
make test
make check   # testes + diff do gráfico byte a byte + demo + exemplo
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Limites honestos: o quadro raciocina sobre pontos que você registrou de memória ou de vídeo — não rastreia bola, parceiro nem adversário sozinho. Tática nunca passa por cima da segurança: cuidado com o vidro, aqueça ombros e panturrilhas e pare diante de dor aguda.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
