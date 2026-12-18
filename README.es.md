<p align="center"><img src="assets/demo.gif" alt="ARA 1725 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1725 logo" width="120"></p>

# ARA 1725 — Pizarra Táctica de Pádel

**Domina la red, respeta el cristal, globo con intención.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1725/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1725 analiza puntos de pádel registrados por formación (ambos en red, uno arriba, ambos atrás), golpe (globo, bandeja, víbora, volea, pared, remate, dejada) y zona: porcentaje de victoria en todo, patrones mejores y con más fugas, acierto en el juego de cristal y recomendación táctica para el próximo partido.

- Héroe pista-de-cristal con control explorador y barras de victoria por formación
- Análisis de formación, golpe y zona con acierto en el cristal, comprobable
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión

## Interfaz

![ARA 1725](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (Node 22+, TypeScript type stripping, zero dependencies)

```bash
./bin/ara1725 demo
./bin/ara1725 analyze exemplo/pontos.json
./bin/ara1725 grafico assets/grafico.svg
./bin/ara1725 serve   # http://127.0.0.1:17250
make check
```

## Demo determinista

```text
ARA 1725 — Padel Tactics Board (demo, 2026-12-18)
16 points · won 69%
both at net 6/8 · 75% · one up 3/5 · 60% · both back 2/3 · 67%
best shot bandeja 2/2 · 100% · leakiest vibora 1/2 · 50%
lob 2/3 · 67% · wall 2/3 · 67% · glass zone 2/3 · 67%
tactical call: net
```

## Ejemplo de entrada

[`exemplo/pontos.json`](exemplo/pontos.json) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1725","porta":17250}` |
| GET | `/api/demo` | demo determinista |
| POST | `/api/analyze` | analiza tu JSON |

## Pruebas

```bash
make test
make check   # pruebas + diff del gráfico byte a byte + demo + ejemplo
```

## Privacidad

Corre solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Límites honestos: la pizarra razona sobre puntos que registraste de memoria o de vídeo; no rastrea bola, compañero ni rival por sí sola. La táctica nunca pasa por encima de la seguridad: cuidado con el cristal, calienta hombros y gemelos y para ante dolor agudo.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
