# HALO MMR LAB v13.10 — Visual Clarity · Release Notes

Parche **quirúrgico y aditivo** sobre `HALO_MMR_LAB_v13_9_DAMAGE_ECONOMY.html`. No reescribe el HTML, no renombra columnas, no cambia el contrato de datos v13.7/13.8/13.9 ni rompe pestañas existentes.

Archivo entregado: `HALO_MMR_LAB_v13_10_VISUAL_CLARITY.html` (el original v13.9 queda intacto).

---

## Qué mejoré (foco: menos confusión, mejor decisión táctica)

1. **Cada KPI ahora explica, no solo muestra un número.** Las 12 tarjetas (6 de Mechanics + 6 de Damage Economy) ganaron una frase táctica con color semántico debajo del valor: "Pegas pero no cierras: foco en el último tiro", "Agresión costosa: estás pagando demasiado por la presión", etc.
2. **Títulos en forma de pregunta.** Los gráficos de Mechanics Lab y Damage Economy responden directamente: *¿Estoy pegando mejor y se convierte en kill?*, *¿Estoy cerrando el último tiro?*, *¿Mi daño sale del mapa o se diluye?*, *¿Mi agresión es rentable o paga impuesto?*, *¿Gano más CSR cuando tengo más impacto?*
3. **Barra de filtros** en Mechanics Lab: ventana (10/25/50/100/Todas), resultado (Win/Loss), mapa, modo y shadow phase, con botón Reset. Recalcula KPIs, interpretaciones, Win vs Loss, gráficos y tablas. Un contador de ámbito muestra cuántas partidas y cuántos W/L quedan tras el filtro.
4. **Glosario embebido** "¿Qué significa cada métrica?" (botón desplegable) con definiciones tácticas claras de accuracy, closing, last shot risk, damage exit, daño diluido/pendiente/desperdiciado, agresión rentable/costosa, casco sin kill y MVP candidate.
5. **Comparativa Win vs Loss** nueva: barras de accuracy, closing, damage exit, dilución y last shot risk separando victorias de derrotas, con detección automática de la **palanca principal** (la métrica que más separa tus wins de tus losses).
6. **Limpieza de mapas en cirílico** (solo display): `Решетка` → `Lattice`; cualquier otro cirílico se translitera a latino (ej. `Свободный номер` → `Svobodnyy nomer`). No se inventa identidad de mapa ni se renombra como otro mapa real.
7. **Microcopy alineado al contrato:** sin "daño efectivo", sin "MVP confirmado", sin "one-shot confirmado". Se usan "daño convertido / diluido / pendiente de teamshot / desperdiciado / de presión", "cierre inestable", "agresión con impuesto", "proxy, no confirmado".

## Qué NO toqué

Pestañas y módulos intactos: Dashboard general, Identidad/CSR, MMR/ESR/PSR, Roles, Shadow Trajectory, VAR, Diagnóstico, 1:1 Conoce a tu rival, Calculadora Pinto, Deep Analysis, Sandbox MMR, Modelo y Repo. Parseo base de CSR (`cleanRows`), funciones previas de Mechanics Lab y Damage Economy, nombres de columnas y todos los gráficos originales siguen igual. Las mejoras son capas nuevas que se apoyan en lo existente.

## Columnas que usa la nueva capa visual

`accuracy_pct`, `accuracy_rolling_10/25`, `accuracy_volatility_10`, `closing_index`, `last_shot_instability_score`, `damage_conversion_score`, `presence_score`, `mvp_candidate_flag/score/reason`, `csr_reward_explanation`, `damage_exit_score`, `damage_exit_label`, `damage_dilution_score`, `aggression_quality_score/label`, `aggression_tax_score`, `one_shot_pressure_proxy_score`, `unconverted_damage_proxy_score`, `helmet_shot_mismatch_flag/label`, `team_followup_gap_proxy_flag`, `damage_review_priority_score`, `damage_review_label`, `damage_adjustment_recommendation`, `damage_economy_story`, `csr_delta`, `outcome`, `map_clean`, `mode_clean`, `shadow_phase`.

## Robustez

- CSV v13.7 (sin columnas mechanics): Mechanics Lab y Damage Economy muestran mensaje de "métricas no disponibles"; el resto del dashboard funciona normal.
- CSV v13.8: Mechanics funciona; Damage Economy entra en modo espera.
- CSV v13.9: Mechanics + Damage Economy completos.
- Helpers nuevos `hasColumns()` y `safeMean()`, guardas `mechanicsAvailable()`/`damageEconomyAvailable()`, y manejo de valores numéricos como string, nulos y mapas/modos sin dato.

## Validación realizada

- `node --check` del script principal: **sin errores de sintaxis**.
- Render headless (jsdom) contra el CSV v13.9 real (359 filas): corre de punta a punta, **22 gráficos Plotly** renderizados, **0 errores nuevos** respecto al original (el único error capturado — `renderPrediction` — ya existe idéntico en v13.9 y está envuelto en try/catch).
- `mvp_candidate_flag` = **27** partidas. ✓
- `damage_exit_label`: Daño mixto 164 · convertido 69 · desperdiciado 51 · pendiente de teamshot 30 · de presión 26 · diluido 19. ✓
- `map_clean` en cirílico tras limpieza: **0** (vs 27 en el original). ✓
- Filtro Win + Últimas 25 recalcula correctamente. ✓

## Limitaciones

- One-shot, casco sin kill, follow-up gap y MVP candidate son **proxies estadísticos**, no confirmación por duelo. El CSV no trae coordenadas ni estado de escudo/vida por enfrentamiento.
- La ventana "Todas" limita los gráficos a las últimas 100 partidas (comportamiento heredado del resto del dashboard).
- La transliteración del mapa cirílico sin traducción confiable es legibilidad, no identificación del mapa real.

## Próximos pasos recomendados

1. Conectar Theater/VOD o una API por evento para convertir los proxies en evidencia real (one-shot literal, estado de escudo, último tiro).
2. Heatmap real solo cuando el CSV traiga coordenadas (`positioning_*` hoy son stubs).
3. Botón para exportar la VOD review queue a CSV / portapapeles.
4. Confirmar la identidad real del mapa que HaloQuery devuelve como `Свободный номер` para mapearlo correctamente.

---

## Actualización v13.10.1 — Menos ruido + Lectura rápida

- **Mapa corregido:** `Свободный номер` → **Vacancy** (antes transliterado). `Решетка` → Lattice se mantiene.
- **Gráficas más limpias (menos tinta, una idea por gráfico):**
  - *Precisión:* de 4 series con doble eje → 2 (puntos de accuracy + tendencia rolling-10). Se quitó el eje secundario que confundía.
  - *Cierre / último tiro:* de 3 líneas → 2 (cierre en verde sube=bien, riesgo de último tiro en rojo baja=bien).
  - *Volatilidad:* de 4 líneas → 1 (volatilidad de puntería) con banda verde de "zona estable".
- **Panel nuevo "Lectura rápida — ¿qué decide tus partidas?":** calcula en vivo la correlación de cada señal con tu ΔCSR y las ordena. Verde = te suma, rojo = te resta. Incluye un veredicto en una frase.

### Hallazgo principal de tus datos (últimas 100 partidas)

Tu **precisión NO decide tus partidas**: 48.3% en wins vs 48.0% en losses (correlación con CSR ≈ 0.04, prácticamente cero). Lo que separa ganar de perder, ordenado por correlación con ΔCSR:

1. **Damage exit** (que el daño salga como kill/assist/presión): r = **+0.75** · wins 66.7 vs losses 37.6
2. **Agresión rentable**: r = +0.54
3. **Impuesto de agresión** (sobrepelea/deaths): r = −0.52
4. **Cierre / closing**: r = +0.47
5. **Daño diluido**: r = −0.46
6. **Conversión de daño**: r = +0.46

Dato revelador: en tus **derrotas haces MÁS daño** (4911 vs 4561 en victorias) pero convierte menos → daño diluido puro. Y mueres bastante más (17.3 vs 12.5). **Traducción táctica:** ya pegas parejo; el salto de CSR está en cerrar el duelo y no sobrepelear, no en mejorar puntería.

---

## Actualización v13.10.2 — Damage Economy sin espagueti

Las dos gráficas de Damage Economy mostraban el valor **crudo por partida** (rebota 0–100 cada match) con líneas cruzándose y un segundo eje de ΔCSR encima. Reemplazadas por tendencia suavizada:

- *¿Mi daño sale o se diluye?*: de 3 series + doble eje → **2 líneas rolling-10** (daño que sale en verde vs daño diluido en rojo) + línea guía en 50. Sin barras de ΔCSR.
- *¿Mi agresión es rentable o paga impuesto?*: de 3 series → **2 líneas rolling-10** (agresión rentable amarillo vs impuesto rojo). Se quitó la línea de presencia.

Ahora se lee la tendencia de un vistazo: cuando la roja cruza por encima de la verde/amarilla, ahí está el problema.

---

## Actualización v13.10.3 — Arquetipos, Horarios, MVP y restyle

**Arquetipo / radar / confianza (desde el CSV, estables):**
- El radar y el arquetipo ya **no se recalculan con la heurística JS** que hacía bailar Polivalente↔Flex. Ahora se leen de las columnas del modelo: `role_slayer/support/objective/survival/pressure_score` para los ejes, `role_profile_type` para la etiqueta (ej. "Flex Controller"), y `role_confidence` para la confianza.
- "Confianza" renombrada a **"Confianza del modelo"** con tooltip: *qué tan marcado es tu rol primario frente a los demás (0–100); es la certeza del modelo, no tu confianza personal*.
- Fallback: si el CSV no trae roles, vuelve a la heurística anterior.

**MVP → Producción:**
- La gráfica MVP ahora muestra tu **personal_score_share** (% de los puntos del equipo que pusiste tú), con línea de "aporte parejo ~25%" y estrellas de MVP candidate como *proxy de producción, no MVP oficial*. Responde tu pregunta real: ¿el modelo me asigna la mayor parte de los puntos?

**Nuevo módulo ⏰ Horarios (¿cuándo rindes mejor?):**
- Pestaña nueva con WR/ΔCSR por **día** y por **franja horaria**, **mapa de calor día×franja**, y cards de mejor/peor ventana. Usa el timestamp real de `match_date`.
- Hallazgo de tus datos: **mejor ventana madrugada 0–6h (WR ~65%, +3.4 CSR)**; peor tarde/noche; **domingo tu mejor día, jueves el peor — y el jueves es el que más juegas**.

**Diagnóstico + estética:**
- Arreglado el texto cortado y la capitalización rara ("PresióN" → "Presión"; sin cortes a media palabra).
- Botón muerto "Usar demo si existe" **eliminado**.
- Restyle Halo moderno solo-CSS: cards con elevación al pasar el mouse, acento cian-verde en títulos, tabs con glow, título degradado, scrollbar y **tooltips de Plotly unificados** (fondo oscuro, borde cian). Sin tocar estructura ni JS de las pestañas.

**Validación:** 25 gráficos Plotly renderizan, radar estable ("Flex Controller", confianza 68%), módulo Horarios OK, 0 errores nuevos vs original.

---

## Cómo descargar datos de HaloQuery automáticamente (referencia, para después)

HaloQuery es open source pero el dashboard HTML **no puede jalar tus partidas directamente** desde el navegador (bloqueo CORS + necesitas autenticarte con un token de Xbox Live/Spartan). El camino realista es un **pipeline aparte**, en 3 piezas:

1. **Autenticación:** obtener un Spartan token vía el flujo OAuth de Xbox Live (lo resuelven librerías como las de OpenSpartan).
2. **Descarga:** llamar a la API no oficial de Halo Infinite (la misma que usan OpenSpartan, haloapi.dev/GraphQL y GruntAPI) para bajar tu historial de Ranked Arena por match.
3. **Transformación:** un script (Python) que convierta esos matches al **CSV model-ready v13.9** (mismas 165 columnas: calcular accuracy, closing, damage economy, roles, etc.) que el dashboard ya consume.

Referencias: OpenSpartan (`openspartan.com`), haloapi.dev (GraphQL), GruntAPI (CLI), y el anuncio open-source de HaloQuery. Cuando quieras, te armo el script del paso 3 (ya conozco el contrato de columnas) y dejamos el 1–2 como integración.

Sources: [HaloQuery open source](https://haloquery.com/news/open-source) · [Halo Infinite API · Den Delimarsky](https://den.dev/blog/halo-api/) · [haloapi.dev (GraphQL)](https://github.com/TimMikeladze/haloapi.dev) · [OpenSpartan](https://openspartan.com/about/)
