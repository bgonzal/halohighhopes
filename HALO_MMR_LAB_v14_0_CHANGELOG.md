# HALO MMR LAB v14.0 — Mechanics Math Lab + Profe Pinto · Changelog

Construido sobre `HALO_MMR_LAB_v13_10_VISUAL_CLARITY.html`. **Aditivo, sin pestañas nuevas**: todo vive en un bloque colapsable **🔬 Math Lab v14.0** dentro de Mechanics Lab. El original v13.10 queda intacto.

Entregables:
- `HALO_MMR_LAB_v14_0_MECHANICS_MATH_LAB.html`
- `iAndy_SZ_ranked_arena_model_ready_v14_0_mechanics_math.csv` (165 columnas originales intactas + 22 nuevas al final)

---

## Lo que hace el Math Lab (dentro de Mechanics Lab, respeta tus filtros)

1. **Veredicto del Profe Pinto** (auto-generado de tus datos): audita tu hipótesis sin darte la razón ni culparte.
2. **Resumen mecánico** — 8 tarjetas con valor + traducción de cancha + "qué revisar": daño/min, daño por vida, muertes/min, daño por impacto, ratio de intercambio, impuesto de agresión, muerte prevenible (señal), Bandit Center (inferencia).
3. **Fórmula madre del daño** — `daño/min = tiros/min × precisión × daño por hit`, mostrada con tus números reales.
4. **Embudo de valor** — Tiros → Impactos → Kills+Assists → Kills (dónde se pierde el valor).
5. **Agresión vs salida** — cuadrante impuesto de agresión × daño que sale, color win/loss.
6. **Muertes prevenibles vs salida** — matriz de riesgo, color = ΔCSR.
7. **Bandit Center** — diana/gauge de inferencia, con disclaimer de que no son impactos reales.
8. **Mapa de calor táctico por mapa** — dónde mueres más caro o diluyes más daño.
9. **Tabla de revisión Theater** — priorizada, con razón y lectura Pinto por partida.
10. **Nota colapsable** — clasificación de fórmulas + "qué es señal indirecta" + propuesta de consolidación de pestañas (no ejecutada).

---

## Clasificación de las fórmulas (rigor)

**Dato real (observado — se calcula directo del CSV):**

| Fórmula | Definición |
|---|---|
| `damage_per_min` | damage / duración (duración = damage / damage_per_min, **identidad exacta**) |
| `shots_per_min`, `hits_per_min`, `deaths_per_min`, `kills_per_min`, `assists_per_min` | x / duración |
| `damage_per_hit_observed` | damage / shots_hit |
| `damage_per_shot_observed` | damage / shots_fired |
| `damage_per_death`, `shots_per_death`, `hits_per_death`, `kills_per_death` | x / deaths |
| `damage_per_kill_assist` | damage / (kills + assists·0.5) |
| `damage_trade_ratio` | damage / damage_taken |
| `accuracy_std_10/25`, `closing_std_10`, `damage_conversion_std_10` | desviación estándar rolling |
| **Fórmula madre** | damage_per_min = shots_per_min × accuracy × damage_per_hit (**error ≈ 0.04 ⇒ identidad exacta**) |

**Señal indirecta (aproximación razonable, no dato exacto):**
- `preventable_death_score` + `preventable_death_label` — combina deaths, impuesto, last-shot, dilución, conversión y cierre normalizados. No confirma que la muerte fue evitable; marca dónde revisar.
- `offensive_uptime_proxy` — cuando no se quiere depender de duración.
- Recibimiento de daño cuando no hay `damage_taken` (en tu caso **sí existe**, así que el ratio de intercambio es dato real).

**Inferencia (modelo candidato, no verdad):**
- `bandit_center_score` — 0.30·accuracy + 0.25·closing + 0.20·conversión + 0.15·headshot + 0.10·perfect − 0.15·volatilidad. Es un score candidato de "pegar al centro de la jugada", no la fórmula oficial.
- Diana estadística del Bandit, MVP candidate.

**No disponible (el juego no lo entrega en el CSV):**
- Coordenadas de tiro / impactos bala por bala.
- Estado de escudo/vida por duelo.
- Scoreboard completo del lobby, breakdown por arma.

---

## Hallazgos (lo importante, no decoración)

Sobre tus últimas 100 partidas:

1. **Tu daño NO es bajo.** daño/min: **426 ganando vs 412 perdiendo** (casi idéntico), disparas igual (19.9 tiros/min) con la misma precisión (48%) y mismo daño por impacto (45). El volumen no es el problema — tu hipótesis de "daño bajo" **no se sostiene en términos de ritmo**.
2. **El problema es la vida útil y el cierre.** daño **por vida**: 412 (win) vs **289** (loss). deaths/min: 1.11 vs **1.47**. Mueres más rápido y produces menos antes de morir.
3. **Pierdes el intercambio en derrotas.** damage_trade_ratio: 1.08 (win) vs **0.87** (loss) — recibes más daño del que das.
4. **Lo que decide sigue siendo la salida del daño** (`damage_exit_score`, r=+0.75 con CSR), no el daño bruto (r≈0).
5. **Veredicto:** no necesitas más daño bruto; necesitas que el daño **tenga consecuencia** — cerrar la jugada y no sobrepelear. *Primero cierra, después la siguiente pelea.*

---

## Robustez y validación

- Funciona con CSV v13.7 (muestra "no disponible"), v13.8, v13.9 (cómputo en vivo) y v14.0.
- Render headless: **29 gráficos Plotly** (4 nuevos del Math Lab), Math Lab puebla en ambos CSV, **0 errores nuevos** vs el original (el único capturado — `renderPrediction` — es preexistente de v13.x y va en try/catch).
- `node --check`: sintaxis JS sin errores.
- Pestañas anteriores intactas; columnas existentes sin renombrar ni mover.

## Limitaciones

- "Muerte prevenible" y "Bandit Center" son señal/inferencia, no sentencia: marcan partidas para Theater.
- La duración es **derivada** (damage/damage_per_min), no un campo crudo de duración. Es exacta en consistencia interna, pero un campo de duración oficial la blindaría.
- Sin coordenadas no hay heatmap espacial real; el "mapa de calor táctico" es agregado por mapa, no por posición.

## Próximos datos que mejorarían el modelo

Duración real de partida · scoreboard completo del lobby · breakdown por arma · `damage_taken` por duelo · VOD/Theater · coordenadas/eventos por API.

## Propuesta de consolidación de pestañas (NO ejecutada)

Hoy: 14 pestañas. Posible reducción a ~9 sin perder análisis: **Avanzado + Modelo + Sandbox MMR** → "Laboratorio"; **Diagnóstico + VAR** → "Diagnóstico/VAR"; **Deep Analysis** como bloque dentro de Dashboard. Se quedan separados: Mechanics Lab, ADN competitivo, 1:1, Horarios. Dímelo y armo el plan de fusión paso a paso.

## 🎙️ Lectura final del Profe Pinto

"Muchacho, la data no vino a humillarlo, vino a entrenarlo. Usted pega parejo y entra con ganas — eso no está en discusión. Lo que le está costando puntos no es el daño: es que entrega la vida antes de que ese daño cambie la jugada. Cierre el duelo, gane el intercambio, y después busca la siguiente pelea. El marcador deja de castigarlo cuando su daño empieza a tener consecuencia."

---

## v14.0.1 — Modelo estadístico: "casco sin kill" hecho riguroso

Reemplazos y añadidos dentro de Mechanics Lab (sin pestañas nuevas):

- **Fuera el scatter confuso de one-shot.** En su lugar: **regresión Daño → Kills** con línea de kills esperados y banda ±1σ. Cada punto es una partida; **rojo bajo la banda = "le tiré el casco pero no salió"** (pegaste más de lo normal y faltaron kills). Verde = sobre-convertiste. Muestra R² y la pendiente (cada 1000 daño ≈ X kills). Tu dicho, hecho estadística.
- **KPI "Casco sin kill" → "Conversión vs esperada":** ahora cuenta las partidas bajo la línea de regresión (1σ). En tus últimas 100: **13 partidas**.
- **Panel "¿Qué predice qué?" (R²):** el daño explica **79% de tus kills**, **52% de tus muertes**, y **0.2% de tu CSR**. Negro sobre blanco: el daño no es el botón del CSR — por eso se sentía como incertidumbre.
- **Panel "¿Qué dispara tus muertes?":** ranking de correlación. Lo que más te mata: daño recibido (0.96), impuesto de agresión (0.86), daño diluido (0.76). Confirma que mueres por sobrepelea/recibir, no por falta de daño.
- **Trend lines** añadidas a los scatters de agresión×salida y muertes prevenibles.

**Modelo:** regresión OLS por mínimos cuadrados, calculada en vivo sobre las partidas filtradas (clasificación: **observada**). R² y residuos son dato real; el umbral de 1σ para "casco sin kill" es una convención estadística estándar.

**Validación:** 31 gráficos Plotly, el conteo en vivo (13) coincide con el análisis offline, 0 errores nuevos, JS sin errores de sintaxis.
