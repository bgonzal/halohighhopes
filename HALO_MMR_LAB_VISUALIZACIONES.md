# HALO MMR LAB — Inventario de visualizaciones y guía para mejorarlas

Extraído del HTML actual (`HALO_MMR_LAB_v14_0_MECHANICS_MATH_LAB.html`).
**37 gráficos Plotly** + 2 SVG (radar de roles, silueta Spartan) + varias tablas HTML, repartidos en 9 pestañas con datos.

Archivo compañero: **`halo_viz_code.js`** — el código de las 37 llamadas `Plotly.newPlot(...)` agrupado por pestaña, listo para que copies, edites y pruebes.

---

## 1. Cómo funciona la capa de visualización

- **Librerías:** `Plotly 2.35.2` (todos los charts) + `PapaParse 5.4.1` (parseo CSV). Nada de build: es un solo HTML.
- **Patrón:** cada gráfico es un `<div id="chartX">` vacío en el HTML, y una función `render…()` lo llena con `Plotly.newPlot('chartX', [trazas], layout, config)`.
- **Utilidades compartidas** (cámbialas una vez, afectan a todo):
  - `darkLayout` — layout base oscuro (colores de ejes, márgenes, `hoverlabel`). **Aquí cambias el look global.**
  - `config` — `{responsive:true, displaylogo:false}`.
  - `num()`, `mean()`, `std()`, `lastN()`, `fmt()`, `signed()`, `rollMean()`, `mlOLS()` — helpers de datos/estadística.
- **Cómo editar un gráfico:** busca su `id` en `halo_viz_code.js`, copia la llamada, cámbiale `type`, colores, trazas o `layout`, y pruébala en un sandbox (Observable, JSFiddle) con Plotly 2.35 antes de pegarla de vuelta.

---

## 2. Inventario por pestaña (con recomendación)

### 🏠 Dashboard (4)
| id | Tipo | Qué muestra | Recomendación |
|---|---|---|---|
| `chartMMRPressureRestore` | scatter/lines | CSR vs presión del lobby en el tiempo | Está bien; añade banda sombreada (Onyx 1500) y `hovermode:'x unified'` (ya lo usa). Suaviza con rolling si rebota. |
| `chartCSRWaterfallRestore` | waterfall | Ganancia/pérdida de CSR acumulada | Excelente tipo para esto. Colorea positivos/negativos distinto y añade total final. |
| `chartMatrix` | scatter+text | Matriz de rendimiento por algo | Revisa legibilidad de etiquetas (se enciman). Considera `textposition` dinámico o quitar texto y usar hover. |
| `chartCSRTrend` | line | Tendencia de CSR | Añade media móvil + banda de incertidumbre (±1σ). |

### 🧬 ADN competitivo (2 + 1 SVG)
| id | Tipo | Qué muestra | Recomendación |
|---|---|---|---|
| `adnRoleDist` | bar | Distribución de roles | Ordena barras por frecuencia; colorea por familia de rol. |
| `adnTimeline` | scatter/markers | Rol por partida en el tiempo | Útil; agrupa por color de rol y añade leyenda clara. |
| Radar de roles (SVG propio) | radar | Perfil real vs benchmark | Funciona, pero es SVG a mano. Si quieres interactividad (hover por eje), pásalo a `scatterpolar` de Plotly. |

### 🌓 Trabajo de sombra (1)
| id | Tipo | Recomendación |
|---|---|---|
| `shadowProgressChart` | table | Es una tabla Plotly. Para "progreso" un **slope chart** o línea por bloque comunicaría mejor la trayectoria. |

### 📺 VAR (1)
| id | Tipo | Recomendación |
|---|---|---|
| `varMatrix` | heatmap | Buen uso. Añade `texttemplate` para mostrar el valor en cada celda y una escala de color con punto medio (diverging). |

### 🩺 Diagnóstico (2)
| id | Tipo | Recomendación |
|---|---|---|
| `diagPressureChart` | bar + scatter (doble eje) | **Doble eje confunde** (lo vimos en Damage Economy). Sepáralo en 2 gráficos o normaliza ambos a 0–100. |
| `diagTiltChart` | bar + scatter (doble eje) | Igual: el ΔCSR (barras) + tilt (línea y2) compiten. Suaviza el tilt con rolling y considera quitar el 2º eje. |

### ⚔️ 1:1 Rival (2)
| id | Tipo | Recomendación |
|---|---|---|
| `duelRadar` | scatterpolar | Bien para comparar 2 jugadores. Asegura misma escala y rellena área con opacidad. |
| `duelBars` | bar (group) | Claro. Añade etiquetas de valor y ordena por diferencia. |

### 🎯 Mechanics Lab (15)
| id | Tipo | Recomendación |
|---|---|---|
| `chartMechanicsAccuracy` | scatter | Ya simplificado a 2 series. OK. |
| `chartMechanicsClosing` | line | OK (cierre vs riesgo último tiro). |
| `chartMechanicsScatter` | scatter | Daño/kill vs kills por 1000. Añade línea de tendencia (`mlOLS`). |
| `chartMechanicsVolatility` | rect+scatter | OK (1 línea + banda estable). |
| `chartMechanicsMVP` | bar+scatter | Reenfocado a personal_score_share. OK. |
| `chartMechanicsNetwork` | scatter network | Red de rivales hecha a mano con Plotly. Para grafos de verdad, **vis-network** o **D3-force** dan layout físico real. |
| `chartDamageEconomyTimeline` | line | OK (rolling-10). |
| `chartDamageEconomyAggro` | scatter/lines | OK (rolling-10). |
| `chartDamageEconomyScatter` | scatter+reg | Regresión Daño→Kills. **Tu mejor gráfico nuevo.** Podrías añadir `scattergl` si crecen los datos. |
| `chartMlFunnel` | funnel | Embudo de valor. Bien. |
| `chartMlQuadrant` | scatter+trend | Cuadrante agresión×salida. OK. |
| `chartMlPrevent` | scatter | Muertes prevenibles. OK. |
| `chartMlBandit` | indicator (gauge) | Bandit Center. Bien como KPI visual. |
| `chartMlR2` | bar | Panel R². Muy claro. |
| `chartMlDeathDrivers` | bar | Drivers de muertes. Muy claro. |

### ⏰ Horarios (3)
| id | Tipo | Recomendación |
|---|---|---|
| `chartHorarioDia` | bar | OK. |
| `chartHorarioFranja` | bar | OK. |
| `chartHorarioHeat` | heatmap | Día×franja. Excelente. Podrías hacer un **calendar heatmap** (estilo GitHub) por semana para ver rachas. |

### 📈 Avanzado (7)
| id | Tipo | Recomendación |
|---|---|---|
| `chartPressure` | line | OK. |
| `chartMaps` / `chartModes` (bar dinámico) | bar | Win rate por mapa/modo. Ordena y colorea por umbral. |
| `chartMmrSandbox` (3 modos) | bar / scatter | Sandbox interactivo. Bien; el doble-eje "x unified" puede simplificarse. |
| `chartPnl` | bar+scatter | P&L de CSR. Doble eje: evalúa separar. |
| `chartHist` | histogram | Distribución de ΔCSR. Añade línea de media/mediana y marca el 0. |

### 🪖 SVG inferido
| Elemento | Recomendación |
|---|---|
| Silueta Spartan (`spartanHeat`) | SVG propio (cabeza vs cuerpo). Si quieres más zonas, dibuja más regiones (torso/extremidades) y mapea por sub-tasas. |

---

## 3. Qué puedes mejorar con librerías

**Quedándote en Plotly (cero migración):**
- **Líneas de tendencia / regresión:** Plotly.js no las trae como Plotly Express; ya tienes `mlOLS()` para generarlas — aplícalas a los scatters que aún no la tienen.
- **Bandas de error / confianza:** patrón `fill:'tonexty'` (ya usado en la regresión) → replícalo en CSR trend, accuracy, etc.
- **Hover unificado:** `hovermode:'x unified'` en todas las series temporales.
- **Colorscales diverging** con punto medio para heatmaps (rojo–neutro–verde centrado en 50/0).
- **`scattergl`** en vez de `scatter` si el dataset crece (miles de puntos) — usa WebGL, no se traba.
- **Anotaciones y umbrales** (`shapes` + `annotations`) para marcar los cortes que halló el árbol (ej. línea vertical en damage_exit = 58/69).
- **Animaciones por frame** (`Plotly.animate`) para mostrar evolución temporal.

**Si quieres saltar de librería (más control/estética):**
- **ECharts** — gráficos más vistosos out-of-the-box (radar, heatmap calendario, sankey, gauge), buen rendimiento, fácil de tematizar.
- **Observable Plot** — sintaxis declarativa muy limpia para EDA rápida; ideal para prototipar.
- **D3.js** — control total (grafos de fuerza para la red de rivales, heatmaps espaciales si algún día hay coordenadas). Curva de aprendizaje mayor.
- **Sankey/flujo** (Plotly o ECharts) — perfecto para la **economía del daño**: Tiros → Impactos → Daño → Kill/Assist/Diluido. Cuenta la historia de "a dónde se fue el daño" mejor que el embudo.

**Mis 5 mejoras de mayor impacto, por orden:**
1. **Quitar los dobles ejes** que quedan (Diagnóstico, P&L, sandbox) — es la fuente #1 de confusión.
2. **Sankey de economía del daño** — el flujo es tu narrativa central.
3. **Líneas de tendencia + bandas** en todos los scatters/series que aún no las tienen.
4. **Calendar heatmap** en Horarios (rachas por semana).
5. **Marcar los umbrales del árbol** (damage_exit 58/69) como líneas en los gráficos de salida del daño.

---

## 4. Mapa id → función (para encontrar el código en el HTML)

| Pestaña | Función que la dibuja |
|---|---|
| Dashboard | `renderMMRPressureRestore`, `renderCSRWaterfallRestore`, `renderMatrix`, `renderCSRTrend` |
| ADN | `renderIdentity` (+ `renderRoleRadarSVG`), `renderADNV12` |
| Shadow | `renderShadowWork` |
| VAR | `renderVAR`, `renderVARMatrix` |
| Diagnóstico | `renderDiagnosisV12` |
| 1:1 | `renderDuel`, `renderFighterPortrait` |
| Mechanics | `renderMechanicsLab`, `renderDamageEconomy`, `renderMathLab`, `renderMlStats`, `renderSpartanHeat` |
| Horarios | `renderHorarios` |
| Avanzado | `renderPressure`, `renderBars`, `renderMmrSandbox`, `renderAdvanced` |

> Las utilidades (`darkLayout`, `config`, `num`, `mean`, `mlOLS`, `rollMean`) están en el `<script>` principal, cerca del inicio. Cambiar `darkLayout` reestiliza **todos** los gráficos de una.
