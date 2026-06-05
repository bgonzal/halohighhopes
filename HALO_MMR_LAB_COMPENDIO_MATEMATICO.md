# HALO MMR LAB — Compendio Matemático

Referencia única de todas las fórmulas, scores y modelos usados en el dashboard (v13.7 base · v13.8 Mechanics · v13.9 Damage Economy · v14.0 Math Lab). Para cada una se indica su **clasificación de rigor**, la **traducción de cancha** y la **limitación**.

> Regla de honestidad del proyecto: nada se presenta como "fórmula oficial de Halo". Lo que el juego no entrega, se aproxima y se etiqueta como tal.

---

## 0. Convenciones

### Clasificación de rigor

| Etiqueta | Significado |
|---|---|
| **Observada** | Se calcula directo del CSV. Es aritmética exacta sobre datos reales. |
| **Señal indirecta** | Aproximación razonable a algo que el juego no entrega exacto. No acusa: señala dónde revisar. |
| **Inferencia** | Modelo candidato / score compuesto. Útil pero no es verdad absoluta. |
| **No disponible** | No hay datos suficientes; no se inventa. |

### Notación

- `damage`, `kills`, `deaths`, `assists`, `shots_fired`, `shots_hit`, `damage_taken` = columnas crudas por partida.
- `accuracy_pct` en porcentaje (0–100). Cuando se multiplica se usa `accuracy = accuracy_pct / 100`.
- `lastN(100)` = ventana de las últimas 100 partidas (la mayoría de scores se leen sobre esta ventana).
- `mean`, `std` = media y desviación estándar muestral.

### Normalización min-max (usada en los scores compuestos)

```
norm(x) = (x − min(x)) / (max(x) − min(x))      ∈ [0, 1]
```
Se calcula sobre el conjunto de partidas en pantalla. Si max = min, se devuelve 0.5.

### Z-score (estandarización, referencia)

```
z(x) = (x − mean(x)) / std(x)
```

---

## 1. Stats base por partida — v13.7 *(Observada)*

```
kd_ratio = kills / deaths          (si deaths = 0 → fallback = kills)
```

---

## 2. Producción de daño — v13.8 / v14.0

### 2.1 Duración de partida *(Observada — derivada)*

El CSV no trae un campo crudo de duración, pero los `*_per_min` permiten recuperarla:

```
duration_min = damage / damage_per_min
```

**Verificación:** `damage / damage_per_min == damage_taken / damage_taken_per_min` en 359/359 partidas (consistencia interna exacta). Mediana ≈ 10.9 min.
`duration_source = "derivada (damage / damage_per_min)"`.

### 2.2 Métricas por minuto *(Observada)*

```
shots_per_min   = shots_fired / duration_min
hits_per_min    = shots_hit   / duration_min
kills_per_min   = kills       / duration_min
assists_per_min = assists     / duration_min
deaths_per_min  = deaths      / duration_min
```

### 2.3 Valor por impacto y por tiro *(Observada)*

```
damage_per_hit_observed  = damage / shots_hit
damage_per_shot_observed = damage / shots_fired
```

### 2.4 Fórmula madre del daño *(Observada — identidad exacta)*

```
damage_per_min = shots_per_min × accuracy × damage_per_hit_observed
```

**Demostración (es una identidad, no una correlación):**
```
shots_per_min × accuracy × damage_per_hit
 = (shots_fired/dur) × (shots_hit/shots_fired) × (damage/shots_hit)
 = damage / dur
 = damage_per_min        ∎
```
Error empírico medio ≈ 0.04 (≈ 0). **Traducción de cancha:** tu daño no sale de la nada — sale de tiempo vivo, volumen de tiros, precisión y valor por impacto. Si tu daño es bajo, viene de uno de esos cuatro, no de un misterio.
**Limitación:** la duración es derivada; un campo de duración oficial lo blindaría.

---

## 3. Daño por vida — v14.0 *(Observada)*

```
damage_per_death = damage      / deaths
shots_per_death  = shots_fired / deaths
hits_per_death   = shots_hit   / deaths
kills_per_death  = kills       / deaths
```
**Traducción de cancha:** ¿cuánto produjiste antes de entregar una vida? No basta entrar al duelo; hay que producir antes de morir.
**Hallazgo:** `damage_per_death` = 412 (wins) vs 289 (losses). Correlación con ΔCSR ≈ **+0.47**.

---

## 4. Conversión de daño — v13.8 / v14.0 *(Observada)*

```
kills_per_1000_damage       = kills / damage × 1000
assist_per_1000_damage      = assists / damage × 1000
kill_assist_per_1000_damage = (kills + assists × 0.5) / damage × 1000
damage_per_kill             = damage / kills
damage_per_kill_assist      = damage / (kills + assists × 0.5)
```
**Traducción de cancha:** ¿el daño salió del mapa? El daño convertido es el que termina en kill, assist, presión real, objetivo o ventaja.

### 4.1 `damage_conversion_score` — v13.8 *(Inferencia — score compuesto)*

Combina `damage_per_kill`, `kills_per_1000_damage` y tendencia. Score 0–100; mayor = mejor conversión. Acompaña `damage_conversion_label` y `damage_conversion_rolling_10/25`.

---

## 5. Economía del daño — v13.9 *(Inferencia / Señal indirecta)*

```
damage_exit_score      = conversión + cierre + presencia + eficiencia kill/assist
                         + soporte + bajo last-shot risk + contexto CSR/outcome
damage_dilution_score  = volumen de daño + baja conversión + bajo cierre
                         + last-shot risk + deaths + baja eficiencia + contexto derrota
```
`damage_exit_label ∈ {Daño convertido, Daño de presión, Daño pendiente de teamshot, Daño diluido, Daño desperdiciado, Daño mixto}`.

**Daño diluido (señal indirecta):**
```
damage_dilution_proxy ↑  ⟸  damage_per_kill_assist alto
                          + kill_assist_per_1000_damage bajo
                          + closing_index bajo
                          + damage_dilution_score alto
```
**Traducción de cancha:** daño que existió pero no dejó consecuencia (escudo regenerado, poke sin follow-up, sobrepelea).
**Hallazgo clave:** `damage_exit_score` es lo que más correlaciona con ΔCSR (**r ≈ +0.75**), mientras que el `damage` bruto correlaciona ≈ 0.

---

## 6. Agresión e impuesto — v13.9 / v14.0

### 6.1 Calidad de agresión *(Inferencia)*
```
aggression_quality_score = presencia + presión + conversión + cierre + survival
                           + eficiencia kill/assist − impuesto por deaths
```

### 6.2 Impuesto de agresión *(Inferencia — score compuesto normalizado)*
```
aggression_tax_score = norm(deaths_per_min)
                     + norm(last_shot_instability_score)
                     + norm(damage_dilution_score)
                     − norm(damage_exit_score)
                     − norm(closing_index)
```
(Reescalado a 0–100.) **Traducción de cancha:** si entras mucho pero mueres antes de convertir, estás pagando impuesto.
**Hallazgo:** 42 (wins) vs 60 (losses); correlación con ΔCSR ≈ **−0.52**.

---

## 7. Muertes prevenibles — v14.0 *(Señal indirecta)*

```
s = norm(deaths) + norm(aggression_tax_score) + norm(last_shot_instability_score)
    + norm(damage_dilution_score) − norm(damage_conversion_score) − norm(closing_index)

preventable_death_score = clamp( (s + 2) / 6 × 100 , 0 , 100 )
```

**Etiquetas (`preventable_death_label`):**
| Condición | Etiqueta |
|---|---|
| score ≥ 70 ∧ tax ≥ 60 ∧ dilución ≥ 58 | Sobrepelea probable |
| score ≥ 70 ∧ closing < 45 | Entrada sin salida |
| score ≥ 65 ∧ conversión < 45 | Muere antes de convertir |
| score ≥ 72 | Revisión urgente |
| score ≤ 40 | Muerte contextual |
| resto | No concluyente |

**Traducción de cancha:** no todas las muertes son iguales; algunas eran el precio correcto, otras cortaron la jugada antes de tiempo.
**Limitación:** es señal indirecta — marca partidas para Theater, no confirma que la muerte fue evitable.

---

## 8. Recibimiento de daño e intercambio — v13.8 / v14.0 *(Observada — en este dataset)*

```
damage_taken_per_min   = damage_taken / duration_min
damage_taken_per_death = damage_taken / deaths
damage_trade_ratio     = damage / damage_taken          ( >1 = ganas el cambio )
```
**Hallazgo:** trade ratio = 1.08 (wins) vs 0.87 (losses); correlación con ΔCSR ≈ **+0.33**. `damage_taken` correlaciona con deaths ≈ **+0.96**.

**Si `damage_taken` no existiera (señal indirecta de respaldo):**
```
damage_received_pressure_signal = percentil(deaths) + bajo damage_per_death
                                + bajo closing_index + contexto derrota + lobby_pressure_score
```

---

## 9. Precisión, volatilidad y estabilidad — v13.8 / v14.0 *(Observada)*

```
accuracy_pct          = shots_hit / shots_fired × 100
accuracy_rolling_10   = media móvil de accuracy_pct (ventana 10)
accuracy_rolling_25   = media móvil de accuracy_pct (ventana 25)
accuracy_volatility_10 = std de accuracy_pct en ventana 10
accuracy_std_10 / _25  = desviación estándar de accuracy_pct (ventanas 10 / 25)
closing_std_10         = std de closing_index (ventana 10)
damage_conversion_std_10 = std de damage_conversion_score (ventana 10)
```
Desviación estándar muestral:
```
std = sqrt( Σ(xᵢ − x̄)² / (n − 1) )
```
**Traducción de cancha:** dos jugadores con 50% de accuracy no son iguales — el estable repite bajo presión, el volátil aparece y desaparece.
**Hallazgo:** accuracy ≈ 48% en wins y losses; correlación con ΔCSR ≈ **+0.04** (≈ 0). La precisión, sola, no decide tus partidas.

---

## 10. Cierre / último tiro — v13.8 *(Inferencia — proxies)*

```
closing_index ≈ kills_per_1000_damage + perfect_kill_rate + headshot_kill_rate + kd + survival
last_shot_instability_score ≈ damage_per_kill_malo + pocos kills_por_daño
                              + bajo perfect + bajo headshot + deaths_malo
```
**Traducción de cancha:** si hay accuracy/daño razonables pero baja conversión/cierre, el patrón es "pego, pero no termino". **No** ve el último tiro literal; detecta un patrón estadístico compatible con problemas de cierre.
**Hallazgo:** `closing_index` correlaciona con ΔCSR ≈ **+0.47**.

---

## 11. Bandit Center — v14.0 *(Inferencia — modelo candidato)*

```
bandit_center_score = 0.30 · norm(accuracy_pct)
                    + 0.25 · (closing_index / 100)
                    + 0.20 · (damage_conversion_score / 100)
                    + 0.15 · norm(headshot_kill_rate)
                    + 0.10 · norm(perfect_kill_rate)
                    − 0.15 · norm(accuracy_volatility_10)
                    → reescalado a 0–100
```
**Traducción de cancha:** ¿tus tiros terminan en el centro de la jugada (cierre + conversión)? El centro no es solo pegar; es pegar y cerrar.
**Limitación:** inferencia, no impactos reales bala por bala. Los pesos son una convención, no una fórmula oficial.

---

## 12. Modelos estadísticos — v14.0 *(Observada)*

### 12.1 Regresión lineal simple (OLS, mínimos cuadrados)
Para `y ≈ a + b·x`:
```
b = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)²
a = ȳ − b·x̄
```

### 12.2 Coeficiente de determinación R²
```
R² = [ Σ(xᵢ − x̄)(yᵢ − ȳ) ]² / [ Σ(xᵢ − x̄)² · Σ(yᵢ − ȳ)² ]
```
R² ∈ [0,1]: fracción de la varianza de `y` explicada por `x`. 0 = no explica nada, 1 = explica todo.

### 12.3 Correlación de Pearson
```
r = Σ(xᵢ − x̄)(yᵢ − ȳ) / sqrt( Σ(xᵢ − x̄)² · Σ(yᵢ − ȳ)² )       ∈ [−1, 1]
```

### 12.4 Residuo y banda de incertidumbre
```
residuoᵢ = yᵢ − (a + b·xᵢ)
σ_resid  = sqrt( Σ residuoᵢ² / (n − 2) )
```

### 12.5 Modelo Daño → Kills (aplicado a tus últimas 100)
```
kills ≈ −1.15 + 0.00343 · damage          ( cada 1000 daño ≈ 3.4 kills )
R²(damage→kills)  = 0.79
R²(damage→deaths) = 0.52
R²(damage→ΔCSR)   = 0.002        ← el daño NO predice tu CSR
```

**"Casco sin kill" formalizado (Observada):** una partida es "casco sin kill" si
```
residuo = kills − (a + b·damage) < −σ_resid
```
es decir, pegaste más de lo normal y los kills quedaron por debajo de lo esperado. En tus últimas 100: **13 partidas**. Este es el reemplazo riguroso del antiguo proxy confuso.

---

## 13. Presencia, roles, MVP

### 13.1 Presencia — v13.8 *(Inferencia)*
`presence_score`, `pressure_presence_score`, `objective_presence_score`, etc. Scores 0–100 de huella competitiva agregada.

### 13.2 Roles — v13.7 *(Observada en CSV)*
`role_slayer_score`, `role_support_score`, `role_objective_score`, `role_survival_score`, `role_pressure_score` (0–100 por partida). `role_primary`, `role_profile_type`, `role_confidence`. El radar v13.10 promedia estos sobre las últimas 100.

### 13.3 MVP / Producción — v13.8 *(Señal indirecta / Inferencia)*
```
personal_score_share = personal_score / team_personal_score × 100
```
**Observada.** En 4v4, "aporte parejo" ≈ 25%. `mvp_candidate_score` e `impact_score` son inferencia; `mvp_basis = "proxy: personal_score_share + impact_score; no confirmado por scoreboard completo"`. **No es MVP oficial.**

---

## 14. CSR / MMR / presión de lobby — v13.7 *(Mezcla)*

```
esr_minus_csr = esr_expected_combined − csr_pre
psr_minus_esr = psr_performance_kills − esr_expected_combined
lobby_mmr_avg = (team_mmr + enemy_mmr) / 2
lobby_pressure ≈ enemy_expected_max − csr_pre      (cuando no hay score directo)
```
`csr_delta`, `csr_pre`, `csr_post` son **observadas** (CSR visible). ESR/PSR son señales/expected ratings de la comunidad — **no** son el MMR oficial de Halo. El Sandbox MMR es explícitamente un modelo experimental de sensibilidad, no la fórmula privada de matchmaking.

### 14.1 Sandbox MMR experimental *(Inferencia)*
```
proxy_ajustado = CSR + Σ ( pesoᵢ × señal_normalizadaᵢ )
señales: ESR−CSR, presión rival, PSR−ESR, penalización por deaths
```

---

## 15. Análisis temporal — v13.10 *(Observada)*

Sobre `match_date` (timestamp real):
```
día_de_semana = (getDay + 6) mod 7            (Lun = 0)
franja        = Madrugada[0–6) · Mañana[6–12) · Tarde[12–18) · Noche[18–24)
WR(grupo)     = wins(grupo) / n(grupo) × 100
```
**Hallazgo:** madrugada 0–6h ≈ 65% WR (+3.4 CSR) vs noche ≈ 41%; domingo mejor día, jueves peor (y el más jugado).

---

## 16. Tabla resumen de clasificación

| Bloque | Observada | Señal indirecta | Inferencia |
|---|:--:|:--:|:--:|
| Producción (per-min, por vida, por hit) | ✅ | | |
| Fórmula madre del daño | ✅ (identidad) | | |
| Conversión (kills/1000, damage_per_kill) | ✅ | | |
| Ratio de intercambio (damage/taken) | ✅ | | |
| Desviaciones estándar / volatilidad | ✅ | | |
| Regresión OLS, R², residuos ("casco sin kill") | ✅ | | |
| personal_score_share | ✅ | | |
| Análisis de horarios | ✅ | | |
| damage_exit / dilution / economía | | ✅ | ✅ |
| Impuesto / calidad de agresión | | | ✅ |
| Muerte prevenible | | ✅ | |
| Closing / last shot | | ✅ | ✅ |
| Bandit Center | | | ✅ |
| Presencia / MVP candidate | | ✅ | ✅ |
| ESR / PSR / Sandbox MMR | parcial (CSR) | ✅ | ✅ |

---

## 17. Limitaciones y datos faltantes

**No disponible hoy (no se inventa):**
- Coordenadas de tiro / impactos bala por bala → no hay heatmap espacial real.
- Estado de escudo/vida por duelo → "one-shot" y "casco sin kill" literales no se pueden confirmar.
- Scoreboard completo del lobby, breakdown por arma.
- MMR oficial de Halo (privado).

**Próximos datos que mejorarían el modelo:** duración real de partida · scoreboard completo del lobby · breakdown por arma · `damage_taken` por duelo (ya tenemos total) · VOD/Theater · coordenadas/eventos por API.

---

*Compendio generado para HALO MMR LAB. Toda fórmula etiquetada como inferencia o señal indirecta entrena, no sentencia: marca dónde revisar en Theater.*
