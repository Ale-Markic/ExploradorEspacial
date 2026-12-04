# Backlog Completo por Sprints y Milestones — Explorador Espacial

> **Fuente de verdad estructurada:** [`backlog.json`](./backlog.json) (`64 issues`, `7 milestones`, `17 sprints`, `30 labels`)  
> **Detalle operativo del arranque:** [`SPRINT_0_DETALLADO.md`](./SPRINT_0_DETALLADO.md)  
> **Estrategia de producto:** **"Dos Productos / Capítulo 1 primero"** — El **Producto 1.0** cierra el **Capítulo 1** completo (Vuelo Tierra–Luna–Tierra por Ascenso Directo + Polo Sur LOLA + VAB 12–15 piezas + Materiales Core + Economía) en **`1.244 h`** (rango endurecido del informe: `1.000–1.500 h`). El **Capítulo 2** (Docking/EVA + Base Lunar + ECLSS + Rovers + ISRU) queda congelado en épicas (`4.000 h` referenciales, rango `3.500–5.500+ h`) hasta aprobar el Gate **`Go/No-Go #3`**.

---

## 1. Resumen Ejecutivo por Milestone y Calendario Realista

| Milestone | Fase / Capítulo | Sprints | Issues | Horas Planificadas | Rango Informe | Part-Time Neto (~11 h/sem) | Full-Time (~35 h/sem) | Criterio de Salida (Gate) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **M0** | Fase 0 (Cap. 1) | Sprint 0 | 10 (`EE-001`..`EE-010`) | **124 h** | 100–150 h | ~2,6 meses | ~3,5 sem | **Go/No-Go #1:** `dotnet test` 1:1 y 1:5 OK + pivote Jolt + 3 rebases *Krakensbane* sin *jitter* |
| **M1A** | Fase 1A (Cap. 1) | Sprints 1–4 | 16 (`EE-011`..`EE-026`) | **376 h** | 300–450 h | ~7,9 meses | ~2,5 meses | **Go/No-Go #2:** Vuelo Tierra→Luna Procedural→Tierra con JSON, VRAM `< 4,5 GB`, jugabilidad validada |
| **M1B** | Fase 1B (Cap. 1) | Sprint 5 | 5 (`EE-027`..`EE-031`) | **124 h** | 100–150 h | ~2,6 meses | ~3,5 sem | Alunizaje estable en parche real LOLA 1:5 + *Horizon-Map* 8 acimuts + *Ground Clamps* |
| **M2** | Fase 2 (Cap. 1) | Sprints 6–10 | 20 (`EE-032`..`EE-051`) | **620 h** | 500–750 h | ~13,0 meses | ~4,1 meses | **Go/No-Go #3 / Release 1.0:** Campaña Cap. 1 completa, 60 FPS en RTX 3050, playtest externo |
| **🏆 CAPÍTULO 1** | **PRODUCTO 1.0** | **Sprints 0–10** | **51 issues** | **1.244 h** | **1.000–1.500 h** | **~2,2 años** | **~8,2 meses** | **Producto 1.0 publicable (Demo / Early Access / 1.0)** |
| **M3** | Fase 3 (Cap. 2) | Sprints 11–12 | 5 épicas (`EE-052`..`EE-056`) | **1.100 h** | 900–1.400 h | *(Post-1.0)* | ~7,3 meses | Docking en LLO (tensor 3×3) + EVA + 5 propelentes/5 ciclos + Banco de ensayos |
| **M4** | Fase 4 (Cap. 2) | Sprints 13–14 | 4 épicas (`EE-057`..`EE-060`) | **1.400 h** | 1.200–1.900 h | *(Post-1.0)* | ~9,2 meses | `LunarBaseCatchUpSim` + torres polares/FSP 40 kW + radiación GCR/SPE + ECLSS BVAD |
| **M5** | Fase 5 (Cap. 2) | Sprints 15–16 | 4 épicas (`EE-061`..`EE-064`) | **1.500 h** | 1.400–2.200+ h | *(Post-1.0)* | ~9,9 meses | Rovers/terramecánica + sinterización/Lunamer + ISRU PSR/FFC/MOE + Puerto Espacial |
| **CAPÍTULO 2** | **Expansión Post-1.0** | **Sprints 11–16** | **13 épicas** | **4.000 h** | **3.500–5.500+ h** | *(No recomendado solo de un tirón)* | **~2,2 años** | **Base lunar autosuficiente + bucle industrial cerrado** |
| **GRAN TOTAL** | **Visión Completa** | **Sprints 0–16** | **64 issues** | **5.244 h** | **4.500–7.000+ h** | — | **~2,9 años** | **Simulador Aeroespacial + Industria Lunar Completo** |

```mermaid
flowchart LR
    M0["M0: Fase 0\nSprint 0 (124 h)"] --> G1{"Go/No-Go #1\nEE-010"}
    G1 --> M1A["M1A: Fase 1A\nSprints 1-4 (376 h)"]
    M1A --> G2{"Go/No-Go #2\nEE-026"}
    G2 --> M1B["M1B: Fase 1B\nSprint 5 (124 h)"]
    M1B --> M2["M2: Fase 2\nSprints 6-10 (620 h)"]
    M2 --> G3{"Go/No-Go #3\nProducto 1.0 (EE-051)"}
    G3 --> M3["M3: Cap. 2 Fase 3\nSprints 11-12 (1.100 h)"]
    M3 --> M4["M4: Cap. 2 Fase 4\nSprints 13-14 (1.400 h)"]
    M4 --> M5["M5: Cap. 2 Fase 5\nSprints 15-16 (1.500 h)"]
```

---

## 2. Milestone `M0` — Fase 0: Fundamentos, `SimCore` `net8.0` y `Go/No-Go #1` (`124 h`)

> Ver guía operativa paso a paso, comandos de instalación, ADRs y esquemas JSON en [`SPRINT_0_DETALLADO.md`](./SPRINT_0_DETALLADO.md).

### Sprint 0 — Entorno, Arquitectura 100 % C#, `SimCore` 64-bit, Calibración 1:5 y Vertical Slice Jolt (`124 h`)

| ID | Título | Prio | Horas | SP | Estado | Dependencias | Criterios de Aceptación Clave |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- | :--- |
| `EE-001` | Instalar entorno local (`.NET 8.0 SDK`, `Godot 4.7.2 .NET`) y verificar debugging C# sin trampa `_console.exe` | P0 | 6 | 2 | Ready | — | `dotnet --list-sdks` muestra `8.0.x` y `10.0.401`; breakpoint frena en `Godot_v4.7.2-stable_mono_win64.exe`; cero herramientas Nivel 3. |
| `EE-002` | Inicializar solución `ExploradorEspacial.sln` (`SimCore` `net8.0`, `SimCore.Tests` `xUnit`, `GodotGame`), Git LFS y ADRs | P0 | 10 | 3 | Ready | `EE-001` | `SimCore` libre de Godot; `dotnet test` `< 1 s`; `GodotGame` abre limpio; `.gitattributes` LFS y `ADR-001`..`ADR-006`. |
| `EE-003` | Implementar `Atmosphere1976` (7 capas NASA) con compresión vertical escalable 1:5 y tests `xUnit` | P0 | 12 | 5 | Ready | `EE-002` | Error `< 0,1 %` en 1:1 (0–84,852 km); compresión `0,78×` en 1:5 (~65–75 km); cero asignaciones heap por consulta. |
| `EE-004` | Implementar `RocketMassSteiner` (CoM/inercia por Steiner), `DeLaval`/`Summerfield` y tests Tsiolkovski 1:1 | P0 | 16 | 5 | Ready | `EE-003` | Cohete 146 t (`8,74 -> 15,58 m`, caída inercia `~70 %`); Tsiolkovski 1:1 (`MR=19,99`, 2–4 etapas exactas); bandera Summerfield. |
| `EE-005` | Implementar `SimRulesConfig` (Leyes 1:5), `SuttonGravesScaled` ($S^{1,5}$) y suite `xUnit` de balance | P0 | 16 | 5 | Ready | `EE-004` | NASA `13,64 W/cm²`, Apollo `161,2 W/cm²`; en 1:5 ($\times 11,18$) LI-900 falla y Avcoat/PICA-X sobrevive; SSTO 301 imposible. |
| `EE-006` | Implementar `UniversalKeplerPropagator` (Stumpff) y detector de cruce SOI con Brent | P0 | 20 | 8 | Ready | `EE-002` | Cero `NaN` en $e=0, 0.7, 1.0, 1.4$; cifras Tierra–Luna 1:1 exactas; `100.000×` detecta SOI móvil `< 0,1 s` sin *tunneling*. |
| `EE-007` | Diseñar e implementar `PersistenceService` JSON v1 (`OrbitalState` vs `SurfaceState`) y esquema de naves JSON | P0 | 10 | 3 | Ready | `EE-002` | Round-trip `xUnit`; `SurfaceState` invariante ante rotación planetaria; cohete 2 etapas carga desde JSON. |
| `EE-008` | Spike Jolt Physics: pivote `center_of_mass`, $\Delta\mathbf{v} = \boldsymbol{\omega} \times \Delta\mathbf{r}_{\text{CoM}}$, `max_linear_velocity=5000`, PID TVC | P0 | 14 | 5 | Ready | `EE-004`, `EE-007` | Comportamiento de pivote documentado en ADR; `max_linear_velocity=5000`; PID usa solo $\boldsymbol{\omega}$ medida; colisionadores escala `(1,1,1)`. |
| `EE-009` | Escena Vertical Slice en Godot 4.7.2: cohete caja 2 etapas + `KrakensbaneManager` (3+ rebases sin *jitter*) | P0 | 14 | 5 | Ready | `EE-005`, `EE-006`, `EE-008` | Despegue JSON, separación `> 600 m/s` sin frenado fantasma, 3+ rebases sin *jitter*, telemetría básica 64-bit. |
| `EE-010` | **Gate `Go/No-Go #1`:** auditoría `dotnet test`, perfilado GC (VS 2026 / `dotnet-trace`) y cierre de Fase 0 | P0 | 6 | 2 | Ready | `EE-009` | 100 % tests en verde (`< 1 s`); perfilado GC limpio en `_IntegrateForces`; checklist de salida aprobado. |

**Criterio de salida de `M0` (`Go/No-Go #1`):** Todos los tests `xUnit` 1:1 NASA y calibración 1:5 en verde, pivote Jolt validado, 3+ rebases *Krakensbane* con 0 *jitter* y perfilado GC aprobado.

---

## 3. Milestone `M1A` — Fase 1A: Vertical Slice Tierra → Luna Procedural (`376 h`)

### Sprint 1 — Terreno Esférico *Cube-Sphere*, Viewport Único Reverse-Z y Colisiones Amortizadas (`96 h`)

| ID | Título | Prio | Horas | SP | Estado | Dependencias | Criterios de Aceptación Clave |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- | :--- |
| `EE-011` | Prototipo 4 h y arquitectura de Viewport Único Forward+ con Reverse-Z y *Earthshine* | P0 | 20 | 5 | Backlog | `EE-010` | Cohete 1:1 y astros a `10–50 km` sin Z-fighting; *Earthshine* visible; decisión documentada con métricas RenderDoc. |
| `EE-012` | `PlanetQuadtreeLOD`: *Cube-Sphere* con pool ~300 `MeshInstance3D`/`StaticBody3D` (Tierra + Luna procedural) | P0 | 32 | 8 | Backlog | `EE-011` | ~200–350 chunks activos con culling; transición continua órbita→superficie; función de altura determinista CPU/GPU. |
| `EE-013` | Colisionador `ConcavePolygonShape3D` (`< 3 km` AGL, `ThreadPool`, 1/frame, sin *skirts*) | P0 | 26 | 8 | Backlog | `EE-012` | Solo 4–9 hojas `< 3 km`; cero *skirts* en colisionador (*Visible Collision Shapes*); sin picos BVH `> 4 ms`. |
| `EE-014` | Shader atmosférico Rayleigh en caras traseras calibrado 1:5 + auditoría VRAM en RenderDoc | P1 | 18 | 5 | Backlog | `EE-011`, `EE-012` | Un solo material de plataforma a limbo orbital; `< 2,0 ms` en RTX 3050 (1080p); compatible Reverse-Z. |

### Sprint 2 — Aerodinámica 360°, Oclusión, Reentrada Térmica y FSM Física (`92 h`)

| ID | Título | Prio | Horas | SP | Estado | Dependencias | Criterios de Aceptación Clave |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- | :--- |
| `EE-015` | `AeroPropEngine`: arrastre transónico, Max-Q, Barrowman + *crossflow* 360° + presión newtoniana ($\sin^2\theta$) | P0 | 28 | 8 | Backlog | `EE-005` | Cápsula escudo-adelante estable a $\alpha \approx 180^\circ$; estabilidad Barrowman verificada en ascenso; pico Max-Q realista. |
| `EE-016` | Oclusión aerodinámica/térmica (cofias y cono de choque TPS) y modelo térmico `SuttonGravesScaled` | P0 | 24 | 8 | Backlog | `EE-015` | Piezas ocultas con ~0 arrastre/calor; ablación en Avcoat/PICA-X vs destrucción de LI-900 en retorno lunar 1:5. |
| `EE-017` | `VesselPhysicsController`: FSM de 2 modos (`Jolt Local + Krakensbane` ↔ `On-Rails`) con sync atómico | P0 | 24 | 8 | Backlog | `EE-009`, `EE-013` | 20 conmutaciones con deriva `< 1 m`; restos `> 2 km` o `> 400 m/s` pasan a *On-Rails*; transición estable `Grounded_Clamped`. |
| `EE-018` | Control de actitud completo: TVC con PID adaptativo, RCS en vacío y ruedas de reacción con saturación | P1 | 16 | 5 | Backlog | `EE-017` | Estabilidad con caída de inercia del 70 %; saturación real de ruedas + desaturación RCS; modos SAS `< 0,5°`. |

### Sprint 3 — Integradores RK4/RK45, Time Warp Sin Tunneling y Persistencia Integral (`92 h`)

| ID | Título | Prio | Horas | SP | Estado | Dependencias | Criterios de Aceptación Clave |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- | :--- |
| `EE-019` | Integrador `RK4` paso fijo (con *substeps* en reentrada) acoplado a `OrbitalEngine64` | P0 | 24 | 5 | Backlog | `EE-006`, `EE-015` | Validado en `xUnit` (masa variable y caída libre); estabilidad en reentrada `> 4 g`; 0 asignaciones por paso. |
| `EE-020` | Solver predictivo asíncrono `RK45` adaptativo para maniobras con `CancellationToken` en `_ExitTree()` | P0 | 24 | 8 | Backlog | `EE-019` | Recálculo en `< 50 ms` sin bloqueos; cancelación limpia sin fugas de `AssemblyLoadContext`; tiempo $t_b/2$ validado. |
| `EE-021` | `Time Warp` (`1×` a `100.000×`), cruce SOI sin *tunneling* y *boil-off*/baterías por cono de sombra analítico | P0 | 24 | 8 | Backlog | `EE-006`, `EE-017` | Frenado automático en borde SOI a `100.000×`; error `< 1 %` en 100 órbitas sin *aliasing* de eclipses cuando `dt > T/10`. |
| `EE-022` | Guardado/carga completo de misiones (tránsito orbital + superficie rotante) con `PersistenceService` JSON v1 | P1 | 20 | 5 | Backlog | `EE-007`, `EE-017`, `EE-021` | Recarga en TLI con `< 10 m` error en perilunio; nave alunizada sin enterrarse tras rotación; quicksave `< 500 ms`. |

### Sprint 4 — Instrumentación 100 % C#, `MapView` y `Go/No-Go #2` (`96 h`)

| ID | Título | Prio | Horas | SP | Estado | Dependencias | Criterios de Aceptación Clave |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- | :--- |
| `EE-023` | `Navball3D` en `SubViewport` (100 % C#) con vectores orbitales y conmutador Superficie/Órbita/Objetivo | P0 | 24 | 5 | Backlog | `EE-018` | Horizonte artificial fluido; todos los marcadores precisos con ocultamiento posterior; conmutador en vivo. |
| `EE-024` | `MapView` orbital 3D y planificador interactivo de nodos de maniobra (6 ejes + quemado centrado en $t_b/2$) | P0 | 34 | 8 | Backlog | `EE-020`, `EE-023` | Cónicas parcheadas Tierra–Luna + encuentro SOI en tiempo real; manejadores 6 ejes fluidos; cuenta atrás $T - t_b/2$. |
| `EE-025` | `TelemetryHUD`, alertas de ingeniería en vuelo y 3 naves prearmadas en JSON (LEO, Sonda, Ascenso Directo) | P1 | 22 | 5 | Backlog | `EE-016`, `EE-023`, `EE-024` | Alertas Max-Q/Summerfield/TPS en vivo; 3 naves JSON volables de punta a punta; HUD limpio sin basura GC. |
| `EE-026` | **Gate `Go/No-Go #2`:** misión completa Tierra → Luna Procedural → Tierra y evaluación de jugabilidad | P0 | 16 | 5 | Backlog | `EE-022`, `EE-025` | Viaje redondo completo sin *jitter* ni *tunneling*; VRAM `< 4,5 GB`, RAM `< 4 GB`; acta de jugabilidad aprobada. |

**Criterio de salida de `M1A` (`Go/No-Go #2`):** Misión completa de Ascenso Directo Tierra → Luna Procedural → Tierra ejecutada con naves JSON, cero *jitter*/*tunneling*, VRAM `< 4,5 GB` y confirmación de que volar, orbitar y alunizar resulta entretenido.

---

## 4. Milestone `M1B` — Fase 1B: Polo Sur Lunar Real (`LRO LOLA + Horizon-Map`) (`124 h`)

### Sprint 5 — Pipeline Python LOLA, *Horizon-Map* 8 Acimuts y Alunizaje Polar (`124 h`)

| ID | Título | Prio | Horas | SP | Estado | Dependencias | Criterios de Aceptación Clave |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- | :--- |
| `EE-027` | Pipeline Python 3.12 (`rasterio/pyproj/numpy/scipy`) para ingestar y escalar DEM LRO LOLA 1:5 en X/Y/Z | P0 | 28 | 8 | Backlog | `EE-026` | Corre en `tools/.venv` sin QGIS; pendientes conservadas `±0,5°`; manifiesto de equivalencia geométrica (`2 m = 10 m`). |
| `EE-028` | Horneado vectorizado de *Horizon-Map* de 8 acimuts (`2×RGBA8`, `20–25 m/px`, `~16–32 MB` BC7/KTX2) | P0 | 26 | 8 | Backlog | `EE-027` | 8 acimuts validados sobre Shackleton/C1; peso VRAM comprimido `<= 32 MB`; ejecución reproducible en 1 comando. |
| `EE-029` | Integrar parche polar LOLA 16-bit en `PlanetQuadtreeLOD` con *blending* sin costuras y `ConcavePolygonShape3D` | P0 | 28 | 8 | Backlog | `EE-027`, `EE-013` | Cero escalones en borde polar; altura CPU vs malla/colisionador `< 0,15 m`; 60 FPS en descenso a Shackleton. |
| `EE-030` | Shader `LunarHorizonTerrain` (*Self-Shadowing* 8 acimuts, penumbra solar `0,53°` y oscuridad PSR) | P0 | 24 | 8 | Backlog | `EE-028`, `EE-029` | Rotación solar 360° a `±1,54°` mantiene crestas iluminadas y PSR en negro profundo a `> 10 km`; verificado RenderDoc. |
| `EE-031` | *Ground Clamps* y asentamiento estable en pendientes polares LOLA + validación presupuesto VRAM | P1 | 18 | 5 | Backlog | `EE-029`, `EE-030`, `EE-017` | Sin deslizamiento en pendientes `10–15°` tras Time Warp; despegue limpio; escena polar completa `< 4,8 GB` VRAM. |

**Criterio de salida de `M1B`:** Alunizaje y despegue estables sobre el polo sur real LRO LOLA (Shackleton / Connecting Ridge C1) con sombras propias de horizonte a larga distancia dentro del límite de 6 GB VRAM.

---

## 5. Milestone `M2` — Fase 2: VAB 15 Piezas, Materiales Core y Producto 1.0 (`620 h`)

### Sprint 6 — Núcleo del VAB: Grafo, Editor 3D, *Undo/Redo* y Calculadora en Vivo (`124 h`)

| ID | Título | Prio | Horas | SP | Estado | Dependencias | Criterios de Aceptación Clave |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- | :--- |
| `EE-032` | `VabPartGraph` 100 % C# (grafo de piezas, anclajes axiales/radiales y serialización JSON v1 bidireccional) | P0 | 28 | 8 | Backlog | `EE-007`, `EE-031` | Tests `xUnit` de subgrafos/desacople; exporta el mismo JSON v1 de vuelo; reconstrucción `< 1 ms` (60 piezas). |
| `EE-033` | Editor 3D del VAB: colocación con *snap*, simetría radial (`2×–6×`), gestor de *staging* y cámara orbital | P0 | 38 | 13 | Backlog | `EE-032` | Ensamblado completo de lanzador 3–4 etapas con boosters `4×`; paso directo de VAB a plataforma con `RigidBody3D`. |
| `EE-034` | *Undo/Redo* completo, guardado/carga de planos y generador simple de cofias procedurales | P0 | 28 | 8 | Backlog | `EE-033` | 25 comandos mezclados reversibles exactos; cofias se eyectan en 2 valvas y activan oclusión en `AeroPropEngine`. |
| `EE-035` | Calculadora de ingeniería en vivo en el VAB (Δv SL/Vac, TWR Tierra/Luna, CG lleno/vacío, CP Barrowman y alertas) | P0 | 30 | 8 | Backlog | `EE-033`, `EE-015` | Recálculo `< 16 ms`; paridad 100 % con vuelo; alertas inmediatas de TWR, margen estático, Summerfield y TPS. |

### Sprint 7 — Catálogo 12–15 Piezas, Materiales Core, Propelentes y Economía (`124 h`)

| ID | Título | Prio | Horas | SP | Estado | Dependencias | Criterios de Aceptación Clave |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- | :--- |
| `EE-036` | Catálogo acotado de 12–15 piezas funcionales del Capítulo 1 en JSON | P0 | 32 | 8 | Backlog | `EE-032`, `EE-005` | 12–15 piezas cubren desde cohete sonda hasta Ascenso Directo lunar de 4 etapas; tests `xUnit` de integridad. |
| `EE-037` | 3 propelentes core (Sólido APCP, Kerolox, Hydrolox) con densidades reales, O/F y *boil-off* analítico | P0 | 30 | 8 | Backlog | `EE-036`, `EE-021` | Densidades reales impactan masa/tamaño; APCP no regulable; *boil-off* severo de LH₂ (20,4 K) en tránsito lunar. |
| `EE-038` | 4 aleaciones estructurales (`304L`, `301 FH`, `Al 2219`, `Al-Li 2195` + FSW) y 2 TPS (`LI-900` vs `Avcoat/PICA-X`) | P0 | 32 | 8 | Backlog | `EE-036`, `EE-016` | Al-Li 2195 reduce $\varepsilon$ y requiere FSW; LI-900 sobrevive LEO pero falla en retorno lunar frente a Avcoat/PICA-X. |
| `EE-039` | Economía de Plataforma, límite de masa en rampa y progresión por hitos del Capítulo 1 | P0 | 30 | 8 | Backlog | `EE-037`, `EE-038` | Bloqueo de lanzamiento por coste/masa; desbloqueo por hitos reales de vuelo; impide spam de 5.000 t de boosters. |

### Sprint 8 — Arte 3D (`.glb`), Texturas KTX2/BC7, VFX y Audio Dinámico (`136 h`)

| ID | Título | Prio | Horas | SP | Estado | Dependencias | Criterios de Aceptación Clave |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- | :--- |
| `EE-040` | Modelado 3D en Blender (`.glb` en Git LFS) de las 12–15 piezas del VAB y plataforma de lanzamiento | P1 | 52 | 13 | Backlog | `EE-036` | Reemplazo total de cajas placeholder; colisionadores escala `(1,1,1)` sin warnings Jolt; patas y paracaídas animados. |
| `EE-041` | Pipeline de texturas PBR (Material Maker / Krita) exportadas a KTX2/BC7 respetando 6 GB VRAM | P1 | 30 | 8 | Backlog | `EE-040`, `EE-038` | Diferenciación visual clara de las 4 aleaciones y 2 TPS; compresión KTX2/BC7; `< 350 MB` VRAM total de piezas. |
| `EE-042` | Shaders/VFX de plumas adaptativas a presión ambiente y plasma de reentrada ligado a Sutton-Graves | P1 | 30 | 8 | Backlog | `EE-040`, `EE-016` | Expansión de pluma SL→vacío diferenciada por propelente; plasma proporcional a $\dot{q}$; `>= 60 FPS` en RTX 3050. |
| `EE-043` | Audio dinámico (ignición, atenuación progresiva en vacío, Max-Q, staging y alarmas de ingeniería) | P2 | 24 | 5 | Backlog | `EE-042` | Atenuación ligada a densidad atmosférica; mezcla independiente en configuración; cero clics/distorsiones. |

### Sprint 9 — Misiones Tutorial, UX Completa, Balance Final y Optimización (`120 h`)

| ID | Título | Prio | Horas | SP | Estado | Dependencias | Criterios de Aceptación Clave |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- | :--- |
| `EE-044` | 3 misiones tutorial progresivas (Suborbital/Max-Q, Órbita LEO + LI-900, Ascenso Directo Lunar + Avcoat) | P0 | 40 | 13 | Backlog | `EE-035`, `EE-039`, `EE-042` | Verificación automática contra SimCore; onboarding claro sin manual externo; cierra en polo sur LOLA y retorno. |
| `EE-045` | UX/UI completa: menú, selector de escala (`1:5` defecto vs `1:1` realista), diagnóstico de fallos y Revertir 1 clic | P1 | 32 | 8 | Backlog | `EE-044`, `EE-022` | Causa física real en cada fallo; revertir a VAB/Plataforma en 1 clic; preset 1:1 funcional desde creación de campaña. |
| `EE-046` | Calibración fina de campaña 1:5 (economía, masas secas y progresión 3–4 etapas) | P0 | 26 | 8 | Backlog | `EE-039`, `EE-044` | Cero exploits triviales; Ascenso Directo 3–4 etapas + Al-Li 2195 + Hydrolox logra margen ~5–10 % Δv; tests congelados. |
| `EE-047` | Optimización CPU/GC `.NET` (VS 2026 Diagnostic Tools) y VRAM para 60 FPS estables en RTX 3050 / 16 GB RAM | P1 | 22 | 5 | Backlog | `EE-042`, `EE-045` | `>= 60 FPS` (`p99 < 20 ms`), 0 pausas GC Gen2 en 10 min de vuelo, VRAM `<= 4,8 GB` y RAM `<= 5 GB`. |

### Sprint 10 — QA, Empaquetado Windows x64, Playtesting Externo y Release Producto 1.0 (`116 h`)

| ID | Título | Prio | Horas | SP | Estado | Dependencias | Criterios de Aceptación Clave |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- | :--- |
| `EE-048` | Suite integral de QA y regresión (físicas, guardado/carga, VAB y 3 misiones en 1:5 y 1:1) | P0 | 34 | 8 | Backlog | `EE-046`, `EE-047` | 0 bugs P0/P1 abiertos; 100 % `SimCore.Tests` en verde; 60 min de sesión continua sin errores de consola. |
| `EE-049` | Exportación y empaquetado automatizado Windows x64 (`Godot 4.7.2 .NET` Release) | P1 | 20 | 5 | Backlog | `EE-048` | Build reproducible en 1 comando; arranca fuera del proyecto sin rutas locales ni assets fuente `.blend`/raw DEM. |
| `EE-050` | Ronda de *playtesting* con terceros (5+ sesiones) y parches críticos de usabilidad/bugs | P0 | 44 | 13 | Backlog | `EE-049` | 5+ sesiones documentadas; bugs bloqueantes/fricción severa corregidos; testers completan Misión 2 solos. |
| `EE-051` | **Release Producto 1.0 (Capítulo 1 Completo) + Gate `Go/No-Go #3`** | P0 | 18 | 5 | Backlog | `EE-050` | Tag `v1.0.0` publicado con paquete Windows x64; retrospectiva real de horas; decisión formal para Capítulo 2. |

**Criterio de salida de `M2` (`Go/No-Go #3` — Producto 1.0):** Capítulo 1 completo, estable a 60 FPS en RTX 3050, validado por terceros y publicado como `v1.0.0`. Solo si `Go/No-Go #3` es positivo se desbloquean las épicas de Capítulo 2.

---

## 6. Capítulo 2 (Post-1.0 — Fases 3 a 5, Épicas Congeladas Hasta `Go/No-Go #3`) (`4.000 h`)

> **Regla de alcance:** Todas las épicas siguientes (`EE-052`..`EE-064`) se mantienen en estado `Backlog` y **no se descomponen en tareas finas ni se tocan en código** hasta publicar el Producto 1.0 (`EE-051`).

### Milestone `M3` — Fase 3: Docking, EVA, Propulsión Avanzada y Banco de Ensayos (`1.100 h`)

| Sprint | ID | Épica | Prio | Horas | SP | Dependencias | Entregable de Salida |
| :---: | :--- | :--- | :-: | :-: | :-: | :--- | :--- |
| Sprint 11 | `EE-052` | *Rendezvous* orbital, *Docking* físico en Jolt y diagonalización de tensor de inercia $3\times 3$ | P2 | 260 | 21 | `EE-051` | Acoplamiento en LLO fusionando subgrafos + control estable de estaciones asimétricas y módulos de 15 t. |
| Sprint 11 | `EE-053` | Sistema de EVA (astronautas con jetpack RCS, transferencia y caminatas lunares) | P2 | 200 | 21 | `EE-052` | EVA en órbita y superficie lunar (1,625 m/s²), autonomía de traje y cambio de foco *Krakensbane*. |
| Sprint 12 | `EE-054` | Expansión a 5 propelentes (+Hipergólicos, +Methalox con criorefrigerador 90 K) y 5 ciclos de motor | P2 | 240 | 21 | `EE-051` | Presión, Eléctrico, GG, Expansor y FFSC (200–300 bar) integrados en `SimCore` y VAB. |
| Sprint 12 | `EE-055` | Materiales avanzados: Trampa del titanio (`Ti-6Al-4V`), `CFRP`, `316L`, refractarios y TPS `TUFROC`/`RCC` | P2 | 180 | 13 | `EE-054` | Fallos reales de hidruros/LOX/oxidación >400 °C (Niobio C-103) y escudos reutilizables de gama alta. |
| Sprint 12 | `EE-056` | Banco de ensayos estáticos y calificación física de materiales/motores | P2 | 220 | 21 | `EE-054`, `EE-055` | Calificación por ensayos criogénicos/estáticos/suborbitales con diagnósticos físicos en lugar de puntos abstractos. |

### Milestone `M4` — Fase 4: Base Lunar, Energía Polar/Nuclear, Radiación y ECLSS (`1.400 h`)

| Sprint | ID | Épica | Prio | Horas | SP | Dependencias | Entregable de Salida |
| :---: | :--- | :--- | :-: | :-: | :-: | :--- | :--- |
| Sprint 13 | `EE-057` | `LunarBaseCatchUpSim` (`SimCore` v2.0) con *load shedding* y hábitats inflables tipo TransHab | P2 | 360 | 21 | `EE-052`, `EE-053` | Avance de 30 días lunares en `< 20 ms` sin perder alertas; módulos inflables Kevlar/Nextel/MLI (>3× volumen). |
| Sprint 13 | `EE-058` | Red energética lunar: torres solares polares (2 m), wadis térmicos (~25 W/m²) y reactor FSP 40 kW | P2 | 320 | 21 | `EE-057`, `EE-030` | Generación solar acoplada al *Horizon-Map*; contraste real entre noche ecuatorial (13,44 MWh) y polo/FSP 40 kW. |
| Sprint 14 | `EE-059` | Dosimetría de radiación lunar (GCR `1.369 µSv/d`, alertas SPE 30 min) y blindaje de agua/regolito | P2 | 300 | 21 | `EE-057` | Refugio de camisa de agua 72 h + cobertura de 80 cm–2 m de regolito con física de radiación secundaria. |
| Sprint 14 | `EE-060` | Soporte vital cerrado (`ECLSS NASA BVAD`) Tiers 1–3: O₂, CO₂, H₂O 98 % BPA, Sabatier, Bosch y cultivos | P2 | 420 | 21 | `EE-057`, `EE-058` | Balances diarios exactos BVAD, migración de lazo abierto a BPA 98 % y Bosch (>75–100 % con cartuchos de carbono). |

### Milestone `M5` — Fase 5: Rovers, Terramecánica, Industria ISRU y Puerto Espacial Lunar (`1.500 h`)

| Sprint | ID | Épica | Prio | Horas | SP | Dependencias | Entregable de Salida |
| :---: | :--- | :--- | :-: | :-: | :-: | :--- | :--- |
| Sprint 15 | `EE-061` | Rovers lunares con terramecánica de regolito y degradación por polvo electrostático/abrasivo | P3 | 360 | 21 | `EE-058` | Densidad con profundidad, cohesión 0–0,34 kPa, fricción 35° ± 4°, operación PSR 30 K y daño por eyección de polvo. |
| Sprint 15 | `EE-062` | Excavación, sinterización solar 3D (`1.050–1.300 °C`) y hormigón geopolímero ("Lunamer" 98 % regolito) | P3 | 340 | 21 | `EE-059`, `EE-061` | Pistas antipolvo sinterizadas + bóvedas Lunamer (2 % activador importado) conectadas a blindaje radiológico. |
| Sprint 16 | `EE-063` | Cadenas químicas ISRU: hielo PSR (30 K, ~5,6 %), ilmenita, carbotérmica, FFC-Cambridge (~900 °C) y MOE (>1.500 °C) | P3 | 440 | 21 | `EE-060`, `EE-061` | Producción in situ de H₂O, O₂ y metales con consumo real de potencia (incluyendo licuefacción de H₂). |
| Sprint 16 | `EE-064` | Puerto Espacial Lunar autosuficiente: licuefacción, repostaje local y cierre logístico Tierra–Luna | P3 | 360 | 21 | `EE-062`, `EE-063` | Aterrizadores reutilizables repostando propelente lunar ISRU y rompiendo la barrera de 167 t/t desde Tierra. |
